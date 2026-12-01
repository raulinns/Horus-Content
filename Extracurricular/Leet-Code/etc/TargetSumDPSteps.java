
import java.util.*;

class TargetSumDPSteps {

    // =====================================================
    // STEP 1: BRUTE FORCE REKURSIF
    // =====================================================
    public int bruteForce(int[] nums, int target) {
        return helper(nums, target, 0, 0);
    }

    private int helper(int[] nums, int target, int index, int currentSum) {
        // Base case: sudah habis memproses semua angka
        if (index == nums.length) {
            return currentSum == target ? 1 : 0;
        }

        // Pilih + atau -
        int plus = helper(nums, target, index + 1, currentSum + nums[index]);
        int minus = helper(nums, target, index + 1, currentSum - nums[index]);

        return plus + minus;
    }

    // =====================================================
    // STEP 2: REKURSIF + MEMOIZATION (TOP-DOWN DP)
    // =====================================================
    public int memoization(int[] nums, int target) {
        int totalSum = 0;
        for (int num : nums) totalSum += num;

        // currentSum bisa dari -totalSum sampai +totalSum
        // Kita perlu offset agar index tidak negatif
        // Map: (index, currentSum) -> jumlah cara
        int[][] memo = new int[nums.length][2 * totalSum + 1];
        for (int[] row : memo) {
            Arrays.fill(row, Integer.MIN_VALUE); // nilai sentinel
        }

        return helperMemo(nums, target, 0, 0, totalSum, memo);
    }

    private int helperMemo(int[] nums, int target, int index, int currentSum,
                           int totalSum, int[][] memo) {
        if (index == nums.length) {
            return currentSum == target ? 1 : 0;
        }

        // Offset: currentSum negatif di-shift ke index positif
        int memoIndex = currentSum + totalSum;

        // Cek cache
        if (memo[index][memoIndex] != Integer.MIN_VALUE) {
            return memo[index][memoIndex];
        }

        int plus = helperMemo(nums, target, index + 1, currentSum + nums[index], totalSum, memo);
        int minus = helperMemo(nums, target, index + 1, currentSum - nums[index], totalSum, memo);

        // Simpan ke cache
        memo[index][memoIndex] = plus + minus;
        return memo[index][memoIndex];
    }

    // =====================================================
    // STEP 3: TABULATION / BOTTOM-UP DP
    // =====================================================
    public int tabulation(int[] nums, int target) {
        int totalSum = 0;
        for (int num : nums) totalSum += num;

        // Jika target di luar jangkauan, langsung 0
        if (Math.abs(target) > totalSum) return 0;

        int offset = totalSum;
        int n = nums.length;

        // dp[i][s] = jumlah cara mencapai sum s setelah memproses nums[0..i-1]
        // s di-shift dengan offset
        int[][] dp = new int[n + 1][2 * totalSum + 1];
        dp[0][0 + offset] = 1; // sebelum proses apa pun, sum 0 ada 1 cara

        for (int i = 0; i < n; i++) {
            for (int s = -totalSum; s <= totalSum; s++) {
                int currentIndex = s + offset;
                if (dp[i][currentIndex] == 0) continue;

                // Pilih +
                int nextPlus = s + nums[i];
                if (nextPlus <= totalSum) {
                    dp[i + 1][nextPlus + offset] += dp[i][currentIndex];
                }

                // Pilih -
                int nextMinus = s - nums[i];
                if (nextMinus >= -totalSum) {
                    dp[i + 1][nextMinus + offset] += dp[i][currentIndex];
                }
            }
        }

        return dp[n][target + offset];
    }

    // =====================================================
    // STEP 4: SUBSET SUM TRANSFORMATION (PALING EFEKTIF)
    // =====================================================
    public int subsetSumTransform(int[] nums, int target) {
        int totalSum = 0;
        for (int num : nums) totalSum += num;

        // sum(P) = (target + totalSum) / 2
        if (totalSum + target < 0 || (totalSum + target) % 2 != 0) {
            return 0;
        }

        int subsetSum = (totalSum + target) / 2;
        int[] dp = new int[subsetSum + 1];
        dp[0] = 1;

        for (int num : nums) {
            for (int s = subsetSum; s >= num; s--) {
                dp[s] += dp[s - num];
            }
        }

        return dp[subsetSum];
    }
}
