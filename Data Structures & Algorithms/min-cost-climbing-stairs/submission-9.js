class Solution {
    /**
     * @param {number[]} cost
     * @return {number}
     */
    minCostClimbingStairs(cost) {
        if(cost.length === 1) return cost[0]

        let memo = new Array(cost.length)
        memo[0] = cost[0]
        memo[1] = cost[1]

        for(let i = 2; i < cost.length; i++){
            memo[i] = cost[i] + Math.min(memo[i - 2], memo[i - 1])
        }

        return Math.min(memo[cost.length - 1], memo[cost.length - 2])
    }
}
