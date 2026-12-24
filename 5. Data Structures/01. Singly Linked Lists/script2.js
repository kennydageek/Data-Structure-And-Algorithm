class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

class SinglyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  push(val) {
    let newNode = new Node(val);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    }
    this.tail.next = newNode;
    this.tail = newNode;
    this.length++;

    return this;
  }

  unshift(val) {
    let newNode = new Node(val);
    if (!this.head) {
      this.head = newNode;
      this.tail = this.head;
    } else {
      let currentHead = this.head;
      this.head = newNode;
      this.head.next = currentHead;
    }
    this.length++;

    return this;
  }

  pop() {
    if (!this.head) return undefined;
    let current = this.head;
    let newTail = null;

    while (current.next) {
      newTail = current;
      current = current.next;
    }

    if (this.length === 1) {
      this.head = null;
      this.tail = null;
    } else {
      newTail.next = null;
      this.tail = newTail;
    }
    this.length--;
    return current;
  }

  get(index) {
    if (index > this.length - 1 || index < 0) return null;

    let current = this.head;

    for (let i = 0; i < index; i++) {
      current = current.next;
    }

    return current;
  }
  set(index, value) {
    if (index > this.length - 1 || index < 0) return false;
    let newValue = this.get(index);
    newValue.val = value;

    return true;
  }

  insert(index, value) {
    if (index > this.length || index < 0) return false;
    if (index === this.length) return !!this.push(value);
    if (index === 0) return !!this.unshift(value);
    let current = this.head;
    let previous = null;
    let newNode = new Node(value);
    for (let i = 0; i < index; i++) {
      previous = current;
      current = current.next;
    }

    previous.next = newNode;
    newNode.next = current;
    this.length++;

    return true;
  }

  shift() {
    if (!this.head) return undefined;
    let removedHead = this.head;
    let newHead = this.head.next;
    this.head = newHead;

    if (this.length === 1) {
      this.head = null;
      this.tail = null;
    }
    this.length--;

    return removedHead;
  }

  remove(index) {
    if (index > this.length || index < 0) return undefined;
    if (index === this.length - 1) return this.pop();
    if (index === 0) return this.shift();
    let current = this.head;
    let previous = null;
    for (let i = 0; i < index; i++) {
      previous = current;
      current = current.next;
    }
    previous.next = current.next;
    this.length--;

    return current;
  }

  rotate(index) {
    if (!this.head || this.length <= 1) return;

    if (index < 0) index = this.length + index;
    index = index % this.length;
    if (index === 0) return;

    let prev = this.head;
    for (let i = 0; i < index - 1; i++) {
      prev = prev.next;
    }

    let newHead = prev.next;
    prev.next = null;
    this.tail.next = this.head;
    this.head = newHead;
    this.tail = prev;
  }

  reverse() {
    let current = this.head;
    let prev = null;
    let next = this.head;
    this.tail = this.head;

    while (current !== null) {
      let next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }
    this.head = prev;
    return this;
  }

  zipperList(head1, head2) {
    let tail = head1;
    let current1 = head1.next;
    let current2 = head2;
    let count = 0;

    while (current1 !== null && current2 !== null) {
      if (count % 2 === 0) {
        tail.next = current2;
        current2 = current2.next;
      } else {
        tail.next = current1;
        current1 = current1.next;
      }
      tail = tail.next;
      count += 1;
    }

    if (current1 !== null) tail.next = current1;
    if (current2 !== null) tail.next = current2;
  }

  hasCycle() {
    let fast = this.head;
    let slow = this.head;

    while (fast && fast.next) {
      fast = fast.next.next;
      slow = slow.next;

      if (fast === slow) return true;
    }
    return false;
  }

  findMiddle() {
    let current = this.head;
    let middle = Math.floor(this.length / 2);

    for (let i = 0; i < middle; i++) {
      current = current.next;
    }

    return current;
  }
  isPalindrome() {
    // Reverse the list in a new list
    let newList = new SinglyLinkedList();

    let current = this.head;
    let prev = null;
    while (current) {
      let next = current.next;
      current.next = prev;
      prev = current;
      newList.push(current);
      current = next;
    }

    let currentNew = newList.head;

    while (currentNew) {
      if (this.currentNew) currentNew = currentNew.next;
    }
  }
}

let list = new SinglyLinkedList();

list.push(1);
list.push(2);
list.push(3);
list.push(4);
list.push(5);
list.push(4);
list.push(3);
list.push(2);
list.push(1);

/* 
s
1 --> 2 --> 3 --> 4 --> 5 --> 4 --> 3 --> 2 --> 1
f
*/
