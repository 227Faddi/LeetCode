class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    decodeString(s) {
        let stack = []

        for(const c of s){
            if(c !== "]"){
                stack.push(c)
            } else {
                let string = ""
                let num = ""

                while(stack[stack.length - 1] !== '['){
                    string = stack.pop() + string
                }
                stack.pop()

                while(stack.length > 0 && !isNaN(stack[stack.length - 1])){
                    num = stack.pop() + num
                }

                stack.push(string.repeat(parseInt(num)))
            }
        }

        return stack.join("")
    }
}
