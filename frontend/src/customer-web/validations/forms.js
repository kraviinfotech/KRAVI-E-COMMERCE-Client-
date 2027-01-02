export const required = (value, label) =>
  value?.trim() ? null : `${label} is required`;

export const validateCheckout = (form) =>
  ['name', 'address', 'city', 'pin']
    .map((k) => required(form[k], k))
    .find(Boolean) || null;
