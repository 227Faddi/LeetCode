class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        if(nums.length < 3) return Math.max(...nums)

        let memo = new Array(nums.length).fill(0)
        memo[0] = nums[0]
        memo[1] = Math.max(nums[1], nums[0])

        for(let i = 2; i < memo.length; i++){
            memo[i] = Math.max(nums[i] + memo[i - 2], memo[i - 1])
        }
        console.log(memo)
        return memo[nums.length - 1]
    }
}
