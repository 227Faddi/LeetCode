class Solution {
    /**
     * @param {number[]} cost
     * @return {number}
     */
    minCostClimbingStairs(cost) {
        let cache1 = new Map()
        let cache2 = new Map()

        function dp(i, cache){
            if(cache.has(i)) return cache.get(i)
            if(i >= cost.length) return 0
            

            cache.set(i, cost[i] + Math.min(dp(i + 1, cache), dp(i + 2, cache)))
            return cache.get(i)
        }

        return Math.min(dp(0, cache1), dp(1, cache2))
    }
}
