export const money = (value) => `₹${Number(value || 0).toLocaleString('en-IN')}`;

export const date = (value) =>
  new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value));
