class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  add(value) {
    if (!this.head) {
      this.head = new Node(value);
    } else {
      let currentNode = this.head;
      while (currentNode.next) {
        currentNode = currentNode.next;
      }
      currentNode.next = new Node(value);
    }
  }

  prepend(value) {
    let currentHead = this.head;
    this.head = new Node(value);
    this.head.next = currentHead;
  }

  contains(value) {
    let currentNode = this.head;
    while (currentNode) {
      if (currentNode.value === value) {
        return true;
      }
      currentNode = currentNode.next;
    }
    return false;
  }

  remove(value) {
    if (!this.head) {
      return false;
    }
    if (this.head.value === value) {
      this.head = this.head.next;
      return true;
    }
    let currentNode = this.head;
    while (currentNode.next) {
      if (currentNode.next.value === value) {
        currentNode.next = currentNode.next.next;
        return true;
      }
      currentNode = currentNode.next;
    }
    return false;
  }

  traverse(fn) {
    if (!this.head) {
      return;
    }
    let currentNode = this.head;
    while (currentNode) {
      fn(currentNode.value);
      currentNode = currentNode.next;
    }
  }
}

const list = new LinkedList();

list.add(1);
list.add(2);
list.add(3);
list.add(4);
list.add(5);
list.add(6);

console.log("After add(1,2,3,4,5,6):", JSON.stringify(list));

list.prepend(0);
console.log("After prepend(0):", JSON.stringify(list));

console.log("contains(0):", list.contains(0));
console.log("contains(2):", list.contains(2));
console.log("contains(6):", list.contains(6));
console.log("contains(8):", list.contains(8));

list.remove(2);
console.log("After remove(2):", JSON.stringify(list));

list.remove(0);
console.log("After remove(0):", JSON.stringify(list));

list.traverse((value) => {
  console.log(`${value}`);
});

list.remove(999);
console.log("remove(999) (non-existent) List unchanged:", JSON.stringify(list));
