class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        let memo = Array(n).fill(0);
        memo[n] = 1;

        let dfs = (i) => {
            if(i > n) return 0;
            if(memo[i] !== 0) return memo[i];
            memo[i] = dfs(i + 1) + dfs(i + 2);
            return memo[i];
        }

        return dfs(0);
    }
}
