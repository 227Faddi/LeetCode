class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums) {
        const cache = new Map();

        function dp(i, prev) {
            if (i >= nums.length) return 0;

            const key = `${i},${prev}`;
            if (cache.has(key)) return cache.get(key);

            let best = dp(i + 1, prev);

            if (prev === -1 || nums[i] > nums[prev]) {
                best = Math.max(best, 1 + dp(i + 1, i));
            }

            cache.set(key, best);
            return best;
        }

        return dp(0, -1);
    }
}