class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        let [one, two] = [1, 1];

        for(let i = 2; i < n; i++){
            const temp = one;
            one = one + two;
            two = temp;
        }

        return two;
    }
}
