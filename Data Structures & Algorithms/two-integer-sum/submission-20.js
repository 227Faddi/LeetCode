class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let map = new Map()

        for(const [i, n] of nums.entries()){
            let miss = target - n

            if(map.has(miss)){
                return [map.get(miss), i]
            } else {
                map.set(n, i)
            }
        }
    }
}
