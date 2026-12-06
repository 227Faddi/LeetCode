class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        // receive an array of numbers
        // return the max amount to rob
        // while avoiding neighbors houses
        // if rob first can't rob last
        if(nums.length < 2) return nums[0]
        if(nums.length < 3) return Math.max(nums[0], nums[1])

        function dp(arr){
            let memo = new Array(arr.length)
            memo[0] = arr[0]
            memo[1] = Math.max(arr[0], arr[1])

            for(let i = 2; i < arr.length; i++){
                memo[i] = Math.max(memo[i - 1], arr[i] + memo[i - 2])
            }
            
            return memo[arr.length - 1]
        }

        return Math.max(dp(nums.slice(1)), dp(nums.slice(0, nums.length - 1)))
    }
}
