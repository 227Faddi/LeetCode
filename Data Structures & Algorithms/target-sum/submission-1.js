class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findTargetSumWays(nums, target) {
        let cache = new Map()

        function dp(i, currSum){
            if(cache.has(`${i},${currSum}`)) return cache.get(`${i},${currSum}`)
            if(i === nums.length && currSum === target) return 1
            if(i >= nums.length) return 0

            cache.set(`${i},${currSum}`, dp(i + 1, currSum + nums[i]) + dp(i + 1, currSum - nums[i]))
            return cache.get(`${i},${currSum}`)
        }

        return dp(0, 0)
    }
}
