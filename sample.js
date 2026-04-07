class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList{
    constructor(){
        this.head = null;
    }

    insertAtBeginning(data) {
        const newNode = new Node(data);
        newNode.next = this.head;
        this.head = newNode;
    }

    insertAtEnd(data) {
        const newNode = new Node(data);
        if(!this.head) {
            newNode.head = newNode;
            return;
        }

        let current = this.head;
        while(current.next != null) {
            current = current.next;
        }
        current.next = newNode;
    }
}

