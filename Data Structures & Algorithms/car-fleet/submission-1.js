class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        let stack = []
        let array = position.map((v, i) => [v, speed[i]]).sort((a, b) => b[0] - a[0])

        for(let i = 0; i < array.length; i++){
            let p = array[i][0]
            let s = array[i][1]
            let count = (target - p) / s

            if(stack.length === 0 || count > stack[stack.length - 1]){
                stack.push(count)
            }
        }


        return stack.length
    }
}
