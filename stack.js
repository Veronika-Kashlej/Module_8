class Stack {
  constructor() {
    this.stack = [];
  }

  push(value) {
    this.stack.push(value);
  }

  pop() {
    return this.stack.pop();
  }

  peek() {
    return this.stack[this.stack.length - 1];
  }

  size() {
    return this.stack.length;
  }
}

const stack = new Stack();
stack.push(1);
stack.push(5);
stack.push(2);
stack.push(9);
stack.push(8);
console.log(stack);
console.log("Top of the stack: " + stack.peek());
console.log("Stack size: " + stack.size());
console.log("Popped element: " + stack.pop());
console.log("Top of the stack: " + stack.peek());
console.log("Stack size: " + stack.size());
