
class Solution {
    private static final int MOD = 1_000_000_007;

    // =====================================================
    // STEP 1: BRUTE FORCE REKURSIF
    // =====================================================
    public int numberOfWays(int n, int x) {
        // Siapkan array berisi i^x untuk i = 1, 2, 3, ... selama i^x <= n
        java.util.List<Integer> powersList = new java.util.ArrayList<>();
        for (int i = 1; ; i++) {
            int p = (int) Math.pow(i, x);
            if (p > n) break;
            powersList.add(p);
        }

        int[] powers = new int[powersList.size()];
        for (int i = 0; i < powersList.size(); i++) {
            powers[i] = powersList.get(i);
        }

        return bruteForce(powers, n, 0, 0);
    }

    private int bruteForce(int[] powers, int n, int index, int currentSum) {
        // Base case 1: sudah mencapai target
        if (currentSum == n) {
            return 1;
        }

        // Base case 2: melebihi target atau sudah habis angka
        if (currentSum > n || index == powers.length) {
            return 0;
        }

        // Pilihan 1: ambil powers[index]
        int take = bruteForce(powers, n, index + 1, currentSum + powers[index]);

        // Pilihan 2: lewati powers[index]
        int skip = bruteForce(powers, n, index + 1, currentSum);

        return (take + skip) % MOD;
    }

    // =====================================================
    // STEP 2: REKURSIF + MEMOIZATION (TOP-DOWN DP)
    // =====================================================
    public int numberOfWaysMemo(int n, int x) {
        java.util.List<Integer> powersList = new java.util.ArrayList<>();
        for (int i = 1; ; i++) {
            int p = (int) Math.pow(i, x);
            if (p > n) break;
            powersList.add(p);
        }

        int[] powers = new int[powersList.size()];
        for (int i = 0; i < powersList.size(); i++) {
            powers[i] = powersList.get(i);
        }

        int[][] memo = new int[powers.length][n + 1];
        for (int[] row : memo) {
            java.util.Arrays.fill(row, -1);
        }

        return helperMemo(powers, n, 0, 0, memo);
    }

    private int helperMemo(int[] powers, int n, int index, int currentSum, int[][] memo) {
        if (currentSum == n) return 1;
        if (currentSum > n || index == powers.length) return 0;
        if (memo[index][currentSum] != -1) return memo[index][currentSum];

        int take = helperMemo(powers, n, index + 1, currentSum + powers[index], memo);
        int skip = helperMemo(powers, n, index + 1, currentSum, memo);

        memo[index][currentSum] = (take + skip) % MOD;
        return memo[index][currentSum];
    }

    // =====================================================
    // STEP 3: TABULATION / BOTTOM-UP DP
    // =====================================================
    public int numberOfWaysDP(int n, int x) {
        java.util.List<Integer> powersList = new java.util.ArrayList<>();
        for (int i = 1; ; i++) {
            int p = (int) Math.pow(i, x);
            if (p > n) break;
            powersList.add(p);
        }

        int[] powers = new int[powersList.size()];
        for (int i = 0; i < powersList.size(); i++) {
            powers[i] = powersList.get(i);
        }

        // dp[s] = jumlah cara mencapai sum s
        int[] dp = new int[n + 1];
        dp[0] = 1; // ada 1 cara membuat sum 0: tidak ambil apa-apa

        for (int p : powers) {
            for (int s = n; s >= p; s--) {
                dp[s] = (dp[s] + dp[s - p]) % MOD;
            }
        }

        return dp[n];
    }
}
