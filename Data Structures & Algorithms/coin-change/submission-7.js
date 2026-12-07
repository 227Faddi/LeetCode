class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins, amount) {
        let cache = new Map()

        function dp(target){
            if(cache.has(target)) return cache.get(target)
            if(target === 0) return 0

            let res = Infinity
            for(const c of coins){
                if(target - c >= 0){
                    res = Math.min(res, 1 + dp(target - c))
                }
            }

            cache.set(target, res)
            return res
        }

        const min = dp(amount)
        return min === Infinity ? -1 : min
    }
}
