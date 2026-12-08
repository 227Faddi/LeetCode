class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums) {
        const sum = nums.reduce((tot, i) => tot + i, 0)
        if(sum % 2 !== 0) return false
        let cache = new Map()

        function dp(i, currSum){
            if(cache.has(`${i},${currSum}`)) return cache.get(`${i},${currSum}`)
            if(currSum === sum / 2) return true
            if(i >= nums.length) return false

            cache.set(`${i},${currSum}`, dp(i + 1, currSum + nums[i]) || dp(i + 1, currSum))
            return cache.get(`${i},${currSum}`)
        }

        return dp(0, 0)
    }
}
