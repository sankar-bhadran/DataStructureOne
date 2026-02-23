class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class linkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  isEmpty() {
    return this.size === 0;
  }

  insertFirst(value) {
    const newNode = new Node(value);

    if (this.isEmpty()) {
      this.head = newNode;
    } else {
      newNode.next = this.head;
      this.head = newNode;
    }
    this.size++;
  }

  insertLast(value) {
    const newNode = new Node(value);

    if (this.isEmpty()) {
      this.head = newNode;
    } else {
      let current = this.head;
      while (current.next) {
        current = current.next;
      }
      current.next = newNode;
    }
    this.size++;
  }

  reverse() {
    let prev = null;
    let current = this.head;
    while (current !== null) {
      let nextnode = current.next;
      current.next = prev;
      prev = current;
      current = nextnode;
    }
    this.head = prev;
  }

  print() {
    let current = this.head;
    let list = "";
    while (current) {
      list += `${current.value} `;
      current = current.next;
    }
    console.log(list.trim());
  }
}

const list = new linkedList();
list.insertLast(30);
list.insertLast(50);
list.print();
