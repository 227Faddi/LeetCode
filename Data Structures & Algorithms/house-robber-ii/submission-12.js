class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        if(nums.length === 1) return nums[0]
        if(nums.length === 2) return Math.max(nums[0], nums[1])

        function dp(nums){
            let memo = new Array(nums.length - 1)
            memo[0] = nums[0]
            memo[1] = Math.max(nums[1], nums[0])

            for(let i = 2; i < nums.length; i++){
                memo[i] = Math.max(nums[i] + memo[i - 2], memo[i - 1])
            }

            console.log(memo)
            return memo[nums.length - 1]
        }

        return Math.max(dp(nums.slice(1)), dp(nums.slice(0, nums.length - 1)))
    }
}
