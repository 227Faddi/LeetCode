class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        let one = 1
        let two = 1

        for(let i = 0; i < n - 1; i++){
            let tmp = two
            two = one + two
            one = tmp
        }

        return two
    }
}
