const LinkedList = require('./Linked-List')

class LinkedListQueue {
    constructor() {
        this.list = new LinkedList()
    }

    enqueue(value) {
        this.list.append(value)
    }
    dequeue() {
        return this.list.removeFromFront()
    }
    peek() {
        return this.list.head.value
    }
    print() {
        return this.list.print()
    }
    isEmpty() {
        return this.list.isEmpty()
    }
    getsize() {
        return this.list.getsize()
    }
}