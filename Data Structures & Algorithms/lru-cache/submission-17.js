class ListNode {
    constructor(key = -1, value = -1, next = null, prev = null) {
        this.key = key
        this.value = value
        this.next = next
        this.prev = prev
    }
}

class LRUCache {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.capacity = capacity
        this.cache = new Map()
        this.head = new ListNode()
        this.tail = new ListNode()

        this.head.next = this.tail
        this.tail.prev = this.head
    }   

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        if(!this.cache.has(key)) return -1

        const node = this.cache.get(key)
        this.remove(node)
        this.insert(node)
        return node.value
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        if(this.cache.has(key)){
            const node = this.cache.get(key)
            node.value = value
            this.remove(node)
            this.insert(node)
            return 
        }

        const node = new ListNode(key, value)
        this.insert(node)
        this.cache.set(key, node)

        if(this.cache.size > this.capacity){
            const node = this.tail.prev
            this.remove(node)
            this.cache.delete(node.key)
        }
    }

    insert(node){
        let tmp = this.head.next
        this.head.next = node
        node.prev = this.head
        node.next = tmp
        tmp.prev = node
    }

    remove(node){
        node.next.prev = node.prev
        node.prev.next = node.next
    }
}
