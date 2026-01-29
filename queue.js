class Queue {
  constructor() {
    this.queue = [];
  }

  enqueue(value) {
    this.queue.push(value);
  }

  dequeue() {
    return this.queue.shift();
  }

  size() {
    return this.queue.length;
  }
}

const queue = new Queue();
queue.enqueue(1);
queue.enqueue(5);
queue.enqueue(2);
queue.enqueue(9);
queue.enqueue(8);
console.log(queue);
console.log("Queue size: " + queue.size());
console.log("Dequeued element: " + queue.dequeue());
console.log("Queue size: " + queue.size());
