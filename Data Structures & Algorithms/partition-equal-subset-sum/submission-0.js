class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums) {
        const sum = nums.reduce((tot, n) => tot + n, 0)
        if(sum % 2 !== 0) return false

        function dp(i, currSum){
            if(currSum === sum / 2) return true
            if(i >= nums.length) return false

            return dp(i + 1, currSum + nums[i]) || dp(i + 1, currSum)
        }

        return dp(0, 0)
    }
}
