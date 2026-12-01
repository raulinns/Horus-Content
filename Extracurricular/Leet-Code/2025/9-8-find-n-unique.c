// 1304. Find N Unique Integers Sum up to Zero || Easy
// https://leetcode.com/problems/find-n-unique-integers-sum-up-to-zero/

#include <stdio.h>
#include <stdlib.h>
/**
 * Note: The returned array must be malloced, assume caller calls free().
 */
int* sumZero(int n, int* returnSize) {
    int *returnArray = malloc(n  * sizeof(int));
    if (n == 1) {
        returnArray[0] = 0;

    } else if (n % 2 == 0) {
        int retElmt = 1;

        for (int i = 0; i < (n / 2); i++) {
            returnArray[i] = retElmt;
            returnArray[n / 2 + i] = -retElmt;
            retElmt++;
        }
        
    } else if (n % 2 == 1) {
        int retElmt = 1;

        for (int i = 0; i < ((n - 1)/2); i++) {
            returnArray[i] = retElmt;
            returnArray[(n - 1)/2 + i] = -retElmt;
            retElmt++;
        }

        returnArray[n - 1] = 0;
    }
    *returnSize = n;
    return returnArray;
}

int main() {
    int n, returnSize;

    printf("Input: ");
    scanf("%d", &n);
    
    int *returnArray = sumZero(n, &returnSize);

    printf("[");
    for (int i = 0; i < returnSize; i++) {
        printf("%d ", returnArray[i]);
    }
    printf("]");
    
    free(returnArray);
    return 0;
}
