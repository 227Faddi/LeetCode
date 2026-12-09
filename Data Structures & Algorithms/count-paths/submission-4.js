class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m, n) {
        let array = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0))
        array[m - 1][n - 1] = 1

        for(let r = m - 1; r >= 0; r--){
            for(let c = n - 1; c >= 0; c--){
                array[r][c] += array[r + 1][c] + array[r][c + 1]
            }
        }

        return array[0][0]
    }
}
