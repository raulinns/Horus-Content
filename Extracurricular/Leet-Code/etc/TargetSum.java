
class Solution {
    public int findTargetSumWays(int[] nums, int target) {
        int totalSum = 0;
        for (int num : nums) totalSum += num;

        // Jika target + totalSum ganjil atau negatif, tidak mungkin
        if (totalSum + target < 0 || (totalSum + target) % 2 != 0) {
            return 0;
        }

        int subsetSum = (totalSum + target) / 2;
        return countSubsets(nums, subsetSum);
    }

    private int countSubsets(int[] nums, int target) {
        int[] dp = new int[target + 1];
        dp[0] = 1; // ada 1 cara membuat sum 0: tidak ambil apa-apa

        for (int num : nums) {
            for (int s = target; s >= num; s--) {
                dp[s] += dp[s - num];
            }
        }

        return dp[target];
    }
}
