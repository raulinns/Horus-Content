// https://leetcode.com/problems/add-binary/?envType=daily-question&envId=2026-02-15

import java.util.Scanner;

class Solution {
    public String addBinary(String a, String b) {
        int lengthA = a.length();
        int lengthB = b.length();
        int carry = 0;
        String binary = "";

        while (lengthA > 0 || lengthB > 0 || carry > 0) {
            int sum = carry;

            if (lengthA > 0) {
                sum += a.charAt(lengthA - 1) - '0';
                lengthA--;
            }

            if (lengthB > 0) {
                sum += b.charAt(lengthB - 1) - '0';
                lengthB--;
            }

            binary = (sum % 2) + binary;   
            carry = sum / 2;
        }
        
        return binary;
    }

    public static void main(String[] args) {
        String a, b;
        Scanner scanner = new Scanner(System.in);
        a = scanner.nextLine();
        b = scanner.nextLine();

        scanner.close();

        Solution s = new Solution();
        String solution = s.addBinary(a, b);
        System.out.println(solution);
    }
}
