class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins, amount) {
        let cache = new Map()

        function dp(tot){
            if(cache.has(tot)) return cache.get(tot)
            if(tot === 0) return 0

            let res = Infinity
            for(const c of coins){
                if(tot - c >= 0){
                    res = Math.min(res, 1 + dp(tot - c))
                }
            }

            cache.set(tot, res)
            return res
        }

        let min = dp(amount)
        return min === Infinity ? -1 : min
    }
}
