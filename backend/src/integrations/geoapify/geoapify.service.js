const GEOAPIFY_BASE = 'https://api.geoapify.com/v1/geocode/search';

const geocodeCache = new Map();

const PIN_PREFIX_COORDS = {
  '110': { lat: 28.6139, lng: 77.209, city: 'New Delhi' },
  '400': { lat: 19.076, lng: 72.8777, city: 'Mumbai' },
  '560': { lat: 12.9716, lng: 77.5946, city: 'Bengaluru' },
  '302': { lat: 26.9124, lng: 75.7873, city: 'Jaipur' },
  '500': { lat: 17.385, lng: 78.4867, city: 'Hyderabad' },
  '600': { lat: 13.0827, lng: 80.2707, city: 'Chennai' },
  '700': { lat: 22.5726, lng: 88.3639, city: 'Kolkata' },
  '411': { lat: 18.5204, lng: 73.8567, city: 'Pune' },
  '380': { lat: 23.0225, lng: 72.5714, city: 'Ahmedabad' },
};

function isConfigured() {
  return Boolean(process.env.GEOAPIFY_API_KEY);
}

function fallbackGeocode({ pin = '', city = '' }) {
  const prefix = String(pin).trim().slice(0, 3);
  if (PIN_PREFIX_COORDS[prefix]) {
    return { ...PIN_PREFIX_COORDS[prefix], source: 'pin-fallback' };
  }
  const cityLower = String(city).trim().toLowerCase();
  const byCity = Object.values(PIN_PREFIX_COORDS).find((c) =>
    cityLower.includes(c.city.toLowerCase()),
  );
  if (byCity) {
    return { ...byCity, source: 'city-fallback' };
  }
  return { lat: 28.6139, lng: 77.209, source: 'default-fallback' };
}

async function geocodeAddress({ street = '', city = '', state = '', pin = '' }) {
  const queryParts = [street, city, state, pin, 'India']
    .map((x) => String(x || '').trim())
    .filter(Boolean);
  if (queryParts.length <= 1) {
    return fallbackGeocode({ pin, city });
  }

  const cacheKey = `${String(pin).trim()}|${String(city).trim().toLowerCase()}|${String(street).trim().toLowerCase()}`;
  if (geocodeCache.has(cacheKey)) {
    return geocodeCache.get(cacheKey);
  }

  if (!isConfigured()) {
    const result = fallbackGeocode({ pin, city });
    geocodeCache.set(cacheKey, result);
    return result;
  }

  const url = `${GEOAPIFY_BASE}?text=${encodeURIComponent(queryParts.join(', '))}&filter=countrycode:in&limit=1&apiKey=${encodeURIComponent(process.env.GEOAPIFY_API_KEY)}`;
  const res = await fetch(url);
  if (!res.ok) {
    return fallbackGeocode({ pin, city });
  }

  const data = await res.json();
  const coords = data?.features?.[0]?.geometry?.coordinates;
  if (Array.isArray(coords) && coords.length >= 2) {
    const result = { lng: Number(coords[0]), lat: Number(coords[1]), source: 'geoapify' };
    geocodeCache.set(cacheKey, result);
    return result;
  }

  const fallback = fallbackGeocode({ pin, city });
  geocodeCache.set(cacheKey, fallback);
  return fallback;
}

function haversineKm([lng1, lat1], [lng2, lat2]) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return Number((2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(2));
}

module.exports = {
  isConfigured,
  geocodeAddress,
  haversineKm,
};
