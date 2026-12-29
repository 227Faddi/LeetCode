class MyStack {
    constructor() {
        this.q1 = new Queue() 
        this.q2 = new Queue() 
    }

    /**
     * @param {number} x
     * @return {void}
     */
    push(x) {
        this.q2.enqueue(x)
        
        while(!this.q1.isEmpty()){
            this.q2.enqueue(this.q1.dequeue())
        }

        let tmp = this.q1
        this.q1 = this.q2
        this.q2 = tmp
    }

    /**
     * @return {number}
     */
    pop() {
        return this.q1.dequeue()
    }

    /**
     * @return {number}
     */
    top() {
        return this.q1.front()
    }

    /**
     * @return {boolean}
     */
    empty() {
        return this.q1.isEmpty()
    }
}

/**
 * Your MyStack object will be instantiated and called as such:
 * var obj = new MyStack()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.empty()
 */
