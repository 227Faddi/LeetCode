class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        let one = 0
        let two = 1

        for(let i = 0; i < n; i++){
            let tmp = two
            two = one + two
            one = tmp
        }

        return two
    }
}
