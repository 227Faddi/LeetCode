class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        let cache = new Map()

        function dp(i){
            if(cache.has(i)) return cache.get(i)
            if(i >= nums.length) return 0
            
            cache.set(i, Math.max(dp(i + 1), nums[i] + dp(i + 2)))
            return cache.get(i)
        }

        return dp(0)
    }
}
