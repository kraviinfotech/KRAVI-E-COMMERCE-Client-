const EventEmitter = require('node:events');

class TaskQueue extends EventEmitter {
  enqueue(jobName, payload) {
    queueMicrotask(() => {
      this.emit(jobName, payload);
    });
    return { queued: true, jobName };
  }
}

module.exports = new TaskQueue();
