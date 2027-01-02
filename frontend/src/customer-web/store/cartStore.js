export const cartTotal = (cart) =>
  cart.reduce((sum, item) => sum + Number(item[2] || 0), 0);

export const addToCart = (cart, item, quantity = 1) => [
  ...cart,
  ...Array.from({ length: quantity }, () => item),
];
