class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    minRemoveToMakeValid(s) {
        let stack = []
        let res = []

        for(const c of s){
            if(c === ")"){
                if(stack.length > 0){
                    res.push(c)
                    stack.pop(c)
                }
            } else if(c === "("){
                res.push(c)
                stack.push(res.length - 1)
            } else {
                res.push(c)
            }
        }

        if(stack.length > 0){
            for(const i of stack){
                res[i] = ""
            }
        }

        return res.join("")
    }
}
