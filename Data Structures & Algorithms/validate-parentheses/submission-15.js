class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let map = new Map([
            [')','('], 
            ['}','{'],
            [']','['],
        ])

        let stack = []

        for(const c of s){
            if(map.has(c)){
                if(map.get(c) === stack[stack.length - 1]){
                    stack.pop()
                } else {
                    return false
                }
            } else{
                stack.push(c)
            }
        }

        return stack.length === 0
    }
}
