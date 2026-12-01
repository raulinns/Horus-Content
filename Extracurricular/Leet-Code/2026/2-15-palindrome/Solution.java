// https://leetcode.com/problems/palindrome-number/description/

import java.util.Scanner;

class Solution {
    public boolean isPalindrome(int x) {
        int n = (x == 0) ? 1 : (int) Math.log10(x) + 1;
        int[] digits = new int[n];

        int xCopy = x;
        int i = n - 1;

        if (x < 0) return false;

        while (i >= 0) {
            digits[i] = xCopy % 10;
            xCopy /= 10;
            i--;
        }

        int idx = 0;
        while (idx < (n / 2)) {
            if (digits[idx] != digits[n - idx - 1]) {
                return false;
            } else {
                idx++;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        Solution s = new Solution();
        Scanner scanner = new Scanner(System.in);
        int x = scanner.nextInt();
        scanner.close();

        boolean b = s.isPalindrome(x);
        if (b) {
            System.out.println("True");
        } else {
            System.out.println("False");
        }
    }
}
