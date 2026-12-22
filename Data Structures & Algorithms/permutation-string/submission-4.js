class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        let freq = new Map()

        for(const c of s1){
            freq.has(c) ? freq.set(c, freq.get(c) + 1) : freq.set(c, 1)
        }

        let l = 0
        let r = s1.length

        while(r <= s2.length){
            const sub = s2.slice(l, r)
            let freq2 = new Map()

            for(const c of sub){
                freq2.has(c) ? freq2.set(c, freq2.get(c) + 1) : freq2.set(c, 1)
            }

let matches = 0
for (let [k, v] of freq) {
    if (freq2.get(k) === v) {
        matches++
    }
}
if (matches === freq.size) {
    return true
}

            r++
            l++
        }


        return false
    }
}
