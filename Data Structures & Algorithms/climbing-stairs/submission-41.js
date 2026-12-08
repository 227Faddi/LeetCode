class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        if(n === 1) return 1
        if(n === 2) return 2

        let memo = new Array(n).fill(0)
        memo[0] = 1
        memo[1] = 2

        for(let i = 2; i < n; i++){
            memo[i] = memo[i - 1] + memo[i - 2]
        }

        return memo[n - 1]
    }
}
