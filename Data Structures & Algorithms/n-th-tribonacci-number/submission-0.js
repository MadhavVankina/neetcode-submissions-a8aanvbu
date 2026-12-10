class Solution {
    /**
     * @param {number} n
     * @return {number}
     */

    // n = 21
    // t21 = t18 + t19 + t20
    tribonacci(n) {
        const memo = Array(n + 1).fill(0);
        memo[0] = 0; 
        memo[2] = memo[1] = 1;

        const dfs = (i) => {
            if(i < 0) return 0;
            if(memo[i]) return memo[i];

            memo[i] = dfs(i - 3) + dfs(i - 2) + dfs(i - 1);

            return memo[i];
        }

        return dfs(n);

    }
}
