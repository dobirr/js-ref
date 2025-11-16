class Stack {
  constructor() {
    this.items = []
  }

  // add element to the stack
  push(element) {
    this.items.push(element)
  }
  // remove element from the stack
  pop() {
    if (this.isEmpty()) {
      return "Stack is empty"
    }
    return this.items.pop()
  }
  // find the top element of the stack
  peek() {
    if (this.isEmpty()) {
      return "Stack is empty"
    }
    return this.items[this.items.length - 1].toString()
  }
  // check if the stack is empty
  isEmpty() {
    return this.items.length === 0
  }
  // return the size of the stack
  size() {
    return this.items.length
  }
  // clear the stack
  clear() {
    this.items = []
  }
  // print the stack elements
  print() {
    console.log(this.items.toString())
  }
}


const stack = new Stack()
stack.push(10)
stack.push(20)
stack.push(30)
stack.print()
stack.pop()
stack.print()
stack.peek()
stack.print()
