// 13- Roman to Integer
// https://leetcode.com/problems/roman-to-integer/

#include <stdio.h>

int romanToInt(char* s) {
    int sum = 0, length = 0;
    int i = 0;
    while (s[i] != '\0') {
        length++;
        i++;
    }
    printf("length: %d\n", length);

    i = 0;
    while (i < length) {
        int value;

        if (s[i] == 'I') value = 1;
        else if (s[i] == 'V') value = 5;
        else if (s[i] == 'X') value = 10;
        else if (s[i] == 'L') value = 50;
        else if (s[i] == 'C') value = 100;
        else if (s[i] == 'D') value = 500;
        else if (s[i] == 'M') value = 1000;

        printf("char: %c, value: %d\n", s[i], value);

        if (i < length - 1) {
            int valueNext;

            if (s[i + 1] == 'I') valueNext = 1;
            else if (s[i + 1] == 'V') valueNext = 5;
            else if (s[i + 1] == 'X') valueNext = 10;
            else if (s[i + 1] == 'L') valueNext = 50;
            else if (s[i + 1] == 'C') valueNext = 100;
            else if (s[i + 1] == 'D') valueNext = 500;
            else if (s[i + 1] == 'M') valueNext = 1000;

            printf("char: %c, valueNext: %d\n", s[i + 1], valueNext);

            if (value < valueNext) {
                sum += valueNext - value;
                i += 2;

            } else {
                sum += value;
                i++;
            }

            printf("sum: %d\n", sum);
        } else {

            sum += value;
            i++;
        }
    }

    return sum;
}

int main() {
    char s[100];
    printf("Input: ");
    scanf("%s", s);

    int sum = romanToInt(s);
    printf("%d\n", sum);
}
