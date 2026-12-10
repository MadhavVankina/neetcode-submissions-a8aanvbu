class Solution {
    /**
     * @param {number[]} cost
     * @return {number}
     */
    minCostClimbingStairs(cost) {
        const n = cost.length;

        let one = cost[n - 1]; // min cost starting from index n - 1
        let two = 0;            // min cost at the top (past index n - 1)

        for (let i = n - 2; i >= 0; i--) {
            const current = cost[i] + Math.min(one, two);
            two = one;
            one = current;
        }

        return Math.min(one, two);
    }
}
