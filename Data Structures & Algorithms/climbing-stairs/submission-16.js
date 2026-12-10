class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        let one = 2;
        let two = 1;

        for(let i = 0; i < n - 1; i++){
            let current = one + two;
            two = one;
            one = current;
        }

        return two;
    }
}
