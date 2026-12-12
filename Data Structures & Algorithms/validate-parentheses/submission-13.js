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

        for(let i = 0; i < s.length; i++){
            let p = s[i]
            let last = stack[stack.length - 1]

            if(!map.has(p)){
                stack.push(p)
            } else {
                if(map.get(p) === stack[stack.length - 1]){
                    stack.pop()
                } else {
                    return false
                }
            }
        }

        return stack.length === 0
    }
}
