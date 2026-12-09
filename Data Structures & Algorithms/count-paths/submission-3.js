class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m, n) {
        let array = Array.from({ length: m }, () => new Array(n).fill(0))

        for(let r = 0; r < m; r++){
            array[r][n - 1] = 1
        }

        for(let c = 0; c < n; c++){
            array[m - 1][c] = 1
        }

        for(let r = m - 2; r >= 0; r--){
            for(let c = n - 2; c >= 0; c--){
                array[r][c] = array[r + 1][c] + array[r][c + 1]
            }
        }

        return array[0][0]
    }
}
