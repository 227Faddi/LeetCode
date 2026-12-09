class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums) {
        let cache = new Map()

        function dp(i){
            if(cache.has(i)) return cache.get(i)
            if(i === nums.length) return 0

            let res = 1
            for(let j = i + 1; j < nums.length; j++){
                if(nums[j] > nums[i]){
                    res = Math.max(res, 1 + dp(j))
                }
            }

            cache.set(i, res)
            return res
        }

        let res = 0

        for(let i = 0; i < nums.length; i++){
            res = Math.max(res, dp(i))
        }

        return res
    }
}
