class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    frequencySort(nums) {
        let map = new Map()
        for(const n of nums){
            if(map.has(n)){
                map.set(n, map.get(n) + 1)
            } else {
                map.set(n, 1)
            }
        }

        nums.sort((a, b) => {
            if (map.get(a) !== map.get(b)) return map.get(a) - map.get(b)
            return b - a;
        });

        return nums;

    }
}
