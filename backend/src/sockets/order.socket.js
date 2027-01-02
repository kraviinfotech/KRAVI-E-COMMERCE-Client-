const EventEmitter = require('node:events');

const orderEvents = new EventEmitter();

function emitOrderUpdate(order) {
  orderEvents.emit('order:updated', order);
}

function onOrderUpdate(listener) {
  orderEvents.on('order:updated', listener);
  return () => orderEvents.off('order:updated', listener);
}

module.exports = {
  emitOrderUpdate,
  onOrderUpdate,
};
