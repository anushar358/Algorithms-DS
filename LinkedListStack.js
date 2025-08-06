const LinkedList = require('./Linked-List')

class LinkedListStack {
    constructor() {
        this.list = new LinkedList()
    }

    push(value) {
        this.list.prepend(value)
    }
    pop() {
        return this.list.removeFromEnd()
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