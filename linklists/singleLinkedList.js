class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  insertAtBeginning(data) {
    const newNode = new Node(data);
    newNode.next = this.head;
    this.head = newNode;
    this.size++;
  }

  insertAtEnd (data) {
    const newNode = new Node(data);
    if (this.isEmpty()) {
      this.head = newNode;
    } else {
      let current = this.head;
      while (current.next) {
        console.log({data: current.data, next: current.next})
        current = current.next;
      }
      current.next = newNode;
    }
    this.size++;
  }

  insertAtPosition(data, position) {
    if(position < 0 || position > this.size) {
      console.log('Invalid position');
      return;
    }
    if(position === 0) {
      this.insertAtBeginning(data)
    }

    const newNode = new Node(data);

    let current = this.head;
    for (let i = 0; i < position - 1; i++) {
      current = current.next;
    }

    newNode.next = current.next;
    current.next = newNode;

    this.size++;
  }

  deleteFromBegining() {
    if (this.isEmpty()) {
      console.log('List is empty');
      return;
    }
    const deletedData = this.head.data;
    this.head = this.head.next;
    this.size--;
    return deletedData;
  }

  deleteFromEnd() {
    if (this.isEmpty()) {
      console.log('List is empty');
      return;
    }
    if (this.size === 1) {
      const deletedData = this.head.data;
      this.head = null;
      this.size--;
      return deletedData;
    }
    let current = this.head;
    while (current.next.next) {
      current = current.next;
    }
    const deletedData = current.next.data;
    current.next = null;
    this.size--;
    return deletedData;
  }

  deleteAtPosition(position) {
    if(position < 0 || position > this.size) {
      console.log('Invalid position');
      return null;
    }
    if(position === 0) {
      return this.deleteFromBegining()
    }

    let current = this.head;
    for (let i = 0; i < position - 1; i++) {
      current = current.next;
    }

    const deletedData = current.next.data;
    current.next = current.next.next;
    this.size--;
    return deletedData;
  }

  getAtPosition(position) {
    if(position < 0 || position >= this.size) {
      console.log('Invalid position');
      return null;
    }
    let current = this.head;
    for (let i = 0; i < position; i++) {
      current = current.next;
    }
    return current.data;
  }

  reverse() {
    let prev = null;
    let current = this.head;
    let next = null;

    while (current) {
      next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }
    this.head = prev;
  }

  search(data) {
    let current = this.head;
    let position = 0;
    while (current) {
      if (current.data === data) {
        return position;
      }
      current = current.next;
      position++;
    }
    return -1;
  }

  print() {
    if(this.isEmpty()) {
      console.log('List is empty');
      return;
    }
    let current = this.head;
    let result = "";
    while (current) {
      result += current.data + " -> ";
      current = current.next;
    }
    result += "null";
    console.log(result);
  }

  getSize() {
    return this.size;
  }

  isEmpty() {
    return this.size === 0;
  }
}


const list = new LinkedList()

list.insertAtBeginning(10)
list.insertAtBeginning(20)
list.insertAtBeginning(30)
list.insertAtBeginning(40)
list.insertAtBeginning(50)
list.insertAtBeginning(60)
list.insertAtBeginning(70)
list.insertAtBeginning(80)
list.insertAtBeginning(90)
list.insertAtEnd(100)

list.insertAtPosition(25, 2)
