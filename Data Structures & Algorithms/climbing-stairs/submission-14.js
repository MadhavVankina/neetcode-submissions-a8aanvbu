class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        if (n <= 1) return n;
        let prevOne = 1;
        let prevTwo = 1;

        for (let i = 2; i <= n; i++) {
            const current = prevOne + prevTwo;
            prevTwo = prevOne;
            prevOne = current;
        }

        return prevOne;
    }
}
