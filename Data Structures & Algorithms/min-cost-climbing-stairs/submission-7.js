class Solution {
    /**
     * @param {number[]} cost
     * @return {number}
     */
    minCostClimbingStairs(cost) {
        /*  We can choose between starting from index 0 or index 1.
         And we are going to receive an array with integers numbers where each number represents the cost of being in that step. And at each step we can either do one more step or we can do two more steps.
         Then my goal is to return the minimum amount of cost to go from the first stairs and over the last one. So basically I have to start from a stair zero or from the stair one and then surpass the last stairs. and then find the minimum amount of cost. So kinda find all the paths to finish the staircase but only return the minimum amount of cost.
        */

        let cache = new Map()

        function dp(i){
            if(cache.has(i)) return cache.get(i)
            if(i >= cost.length) return 0
            
            cache.set(i, cost[i] + Math.min(dp(i + 1), dp(i + 2)))
            return cache.get(i)
        }

        return Math.min(dp(0), dp(1))
    }
}
