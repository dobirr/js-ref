/*
* Node represents a single in the tree
* Each node has:
* - value: the value stored in the node
* - left: pointer to the left child node
* - right: pointer to the right child node
* */

class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

class BinarySearchTree {
  constructor(data) {
    this.root = null;
  }

  insert(data) {
    const newNode = new Node(data);
    if(this.root === null) {
      this.root = newNode;
      return this;
    }

    let current = this.root;
    while(true) {
      // No duplicate values allowed
      if(data === current.data) {
        return undefined;
      }

      // Go left if data is smaller
      if(data < current.data) {
        // if left is empty, insert here
        if(current.left === null) {
          current.left = newNode;
          return this
        }
        // Otherwise, keep traversing left
        current = current.left
      }
      else {
        if(current.right === null) {
          current.right = newNode;
          return this;
        }
        // Otherwise, keep traversing right
        current = current.right
      }
    }
  }
}

console.log("============ Binary Search Tree ============");

const bst = new BinarySearchTree();
bst.insert(10);
bst.insert(5);
bst.insert(3);
bst.insert(15);
bst.insert(12);

console.log(bst);
