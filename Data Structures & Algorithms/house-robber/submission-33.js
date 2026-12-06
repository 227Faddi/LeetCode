class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        let memo = new Array(nums.length)
        memo[0] = nums[0]
        memo[1] = Math.max(nums[0], nums[1]) 

        for(let i = 2; i < nums.length; i++){
            memo[i] = Math.max(memo[i - 1], nums[i] + memo[i - 2])
        }

        return memo[nums.length - 1]
    }
}
