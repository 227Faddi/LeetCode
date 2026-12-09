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

        const ordered = [...map].sort((a, b) => {
            if (a[1] !== b[1]) {
                return a[1] - b[1]
            }
            return b[0] - a[0]
        })


        let res = []
        for(const [value, count] of ordered){
            for (let i = 0; i < count; i++) {
                res.push(value);
            }
        }

        return res
    }
}
