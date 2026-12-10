class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        let res = new Array(temperatures.length).fill(0)
        let stack = []

        for(let i = 0; i < temperatures.length; i++){
            let temp = temperatures[i]

            while(stack.length > 0 && temp > stack[stack.length - 1].temp){
                let { temp, index } = stack.pop()
                res[index] = i - index
            }
            stack.push({ temp, index: i})
        }

        return res
    }
}