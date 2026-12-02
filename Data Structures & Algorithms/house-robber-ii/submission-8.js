class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        if(nums.length === 1) return nums[0]
        if(nums.length === 2) return Math.max(nums[0], nums[1])

        let cache = new Map()
        let cache1 = new Map()

        function dp(i, n, cache){
            if(cache.has(i)) return cache.get(i)
            if(i > n) return 0
            
            cache.set(i, Math.max(dp(i + 1, n, cache), nums[i] + dp(i + 2, n, cache)))
            return cache.get(i)
        }

        return Math.max(dp(0, nums.length - 2, cache), dp(1, nums.length - 1, cache1))
    }
}
