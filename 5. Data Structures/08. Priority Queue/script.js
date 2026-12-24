class Node {
  constructor(val, priority) {
    this.val = val;
    this.priority = priority;
  }
}

class PriorityQueue {
  constructor() {
    this.values = [];
  }

  enqueue(val, priority) {
    let newNode = new Node(val, priority);
    this.values.push(newNode);
    let index = this.values.length - 1;
    let parentIndex = Math.floor((index - 1) / 2);

    while (
      index > 0 &&
      this.values[parentIndex].priority > this.values[index].priority
    ) {
      let temp = this.values[parentIndex];
      this.values[parentIndex] = this.values[index];
      this.values[index] = temp;

      index = parentIndex;
      parentIndex = Math.floor((index - 1) / 2);
    }
  }

  dequeue() {
    const min = this.values[0];
    const end = this.values.pop();
    if (this.values.length > 0) {
      this.values[0] = end;
      this.sinkDown();
    }
    return min;
  }

  sinkDown() {
    let idx = 0;
    const length = this.values.length;
    const element = this.values[0];

    while (true) {
      let leftIdx = 2 * idx + 1;
      let rightIdx = 2 * idx + 2;
      let swap = null;

      if (leftIdx < length) {
        if (this.values[leftIdx].priority < element.priority) {
          swap = leftIdx;
        }
      }

      if (rightIdx < length) {
        if (
          (swap === null &&
            this.values[rightIdx].priority < element.priority) ||
          (swap !== null &&
            this.values[rightIdx].priority < this.values[leftIdx].priority)
        ) {
          swap = rightIdx;
        }
      }

      if (swap === null) break;

      this.values[idx] = this.values[swap];
      this.values[swap] = element;
      idx = swap;
    }
  }
}

let er = new PriorityQueue();
er.enqueue('cold', 5);
er.enqueue('gunshot', 1);
er.enqueue('fever', 4);
er.enqueue('broken arm', 2);
er.enqueue('glass in foot', 3);

console.log(er.dequeue()); // Node { val: 'gunshot', priority: 1 }
console.log(er.dequeue()); // Node { val: 'broken arm', priority: 2 }
console.log(er.dequeue()); // Node { val: 'glass in foot', priority: 3 }
