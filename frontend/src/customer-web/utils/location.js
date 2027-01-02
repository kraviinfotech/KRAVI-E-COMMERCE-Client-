/**
 * Detects user coordinates via browser Geolocation API and reverse-geocodes
 * them into street, city, state, and PIN code using OpenStreetMap Nominatim.
 */
export function detectCurrentLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Location is not supported by your browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
          );
          if (!res.ok) throw new Error('Lookup failed');
          const data = await res.json();
          const addr = data.address || {};
          const streetParts = [
            addr.house_number,
            addr.road,
            addr.suburb || addr.neighbourhood || addr.residential,
          ].filter(Boolean);

          resolve({
            street: streetParts.join(', ') || data.display_name?.split(',').slice(0, 2).join(',') || '',
            city: addr.city || addr.town || addr.village || addr.county || addr.state_district || '',
            state: addr.state || '',
            pin: addr.postcode || '',
            lat: latitude,
            lng: longitude,
          });
        } catch {
          reject(
            new Error(
              `GPS detected (${latitude.toFixed(3)}, ${longitude.toFixed(3)}), please enter street & PIN manually.`
            )
          );
        }
      },
      (err) => {
        if (err.code === 1) {
          reject(new Error('Location permission denied. Please allow location access or enter address manually.'));
        } else {
          reject(new Error('Unable to detect location. Please enter your address manually.'));
        }
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
}
