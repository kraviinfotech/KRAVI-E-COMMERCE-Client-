/**
 * @typedef {Object} UserDTO
 * @property {string} id
 * @property {string} name
 * @property {string} mobile
 * @property {string} email
 * @property {'customer'|'vendor'|'admin'} role
 */

/**
 * @typedef {Object} OrderDTO
 * @property {string} orderNumber
 * @property {string} customerName
 * @property {string} vendorId
 * @property {string} productName
 * @property {number} qty
 * @property {number} price
 * @property {'Received'|'Accepted'|'Shipped'|'Delivered'|'Cancelled'} status
 */

module.exports = {};
