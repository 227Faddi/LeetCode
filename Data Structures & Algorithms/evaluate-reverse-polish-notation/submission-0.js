class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        let stack = []

        for(const t of tokens){
            if(!Number.isNaN(Number(t))){
                stack.push(Number(t))
            } else {
                let result = 0
                let second = stack.pop()
                let first = stack.pop()

                switch(t){
                    case "+":
                        result = first + second
                        break;
                    case "-":
                        result = first - second
                        break;
                    case "*":
                        result = first * second
                        break;
                    case "/":
                        result = first / second
                        break;
                }

                stack.push(Math.trunc(result))
            }
        }  

        return stack[stack.length - 1]
    }
}
