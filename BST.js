class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}
class BinarySearchTree {
  constructor() {
    this.root = null;
  }
  insertNode(value) {
    const newNode = new Node(value);

    if (!this.root) {
      this.root = newNode;
      return this;
    }

    let current = this.root;

    while (true) {
      if (value === current.value) return undefined;

      if (value < current.value) {
        if (!current.left) {
          current.left = newNode;
          return this;
        } else {
          current = current.left;
        }
      } else {
        if (!current.right) {
          current.right = newNode;
          return this;
        } else {
          current = current.right;
        }
      }
    }
  }

  findNode(value) {
    if (!this.root) return false;
    let current = this.root;

    while (true) {
      if (current.value === value) return true;
      if (value < current.value) {
        if (!current.left) return false;
        current = current.left;
      } else {
        if (!current.right) return false;
        current = current.right;
      }
    }
  }

  remove(value) {
    this.root = this._removeNode(this.root, value);
  }

  _removeNode(node, value) {
    if (!node) return null;

    if (value < node.value) {
      node.left = this._removeNode(node.left, value);
      return node;
    }

    if (value > node.value) {
      node.right = this._removeNode(node.right, value);
      return node;
    }

    if (!node.left && !node.right) {
      return null;
    }

    if (!node.left) {
      return node.right;
    }

    if (!node.right) {
      return node.left;
    }

    let minRight = node.right;
    while (minRight.left) {
      minRight = minRight.left;
    }

    node.value = minRight.value;
    node.right = this._removeNode(node.right, minRight.value);

    return node;
  }

  findMin() {
    if (!this.root) return false;
    let current = this.root;

    while (current.left) {
      current = current.left;
    }

    return current.value;
  }

  findMax() {
    if (!this.root) return false;
    let current = this.root;

    while (current.right) {
      current = current.right;
    }

    return current.value;
  }

  breadthFirstTraversal() {
    if (!this.root) return [];

    let result = [];
    const queue = [];
    queue.push(this.root);

    while (queue.length > 0) {
      const current = queue.shift();
      result.push(current.value);
      if (current.left) queue.push(current.left);
      if (current.right) queue.push(current.right);
    }

    return result;
  }

  inOrderTraversal(node = this.root, result = []) {
    if (node) {
      this.inOrderTraversal(node.left, result);
      result.push(node.value);
      this.inOrderTraversal(node.right, result);
    }
    return result;
  }

  preOrderTraversal(node = this.root, result = []) {
    if (node) {
      result.push(node.value);
      this.preOrderTraversal(node.left, result);
      this.preOrderTraversal(node.right, result);
    }
    return result;
  }

  postOrderTraversal(node = this.root, result = []) {
    if (node) {
      this.postOrderTraversal(node.right, result);
      result.push(node.value);
      this.postOrderTraversal(node.left, result);
    }
    return result;
  }
}

const bst = new BinarySearchTree();

bst.insertNode(10);
bst.insertNode(5);
bst.insertNode(15);
bst.insertNode(3);
bst.insertNode(7);
bst.insertNode(13);
bst.insertNode(17);

console.log(bst.breadthFirstTraversal());
console.log(bst.inOrderTraversal());
console.log(bst.preOrderTraversal());
console.log(bst.postOrderTraversal());

console.log(bst.findNode(7));
console.log(bst.findNode(100));

console.log("Min value: ", bst.findMin());
console.log("Max value: ", bst.findMax());
bst.remove(15);
console.log(bst.findNode(15));
