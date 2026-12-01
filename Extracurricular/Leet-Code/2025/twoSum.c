#include <stdio.h>
#include <stdlib.h>

int* twoSum(int* nums, int numsSize, int target, int* returnSize) {
    for (int i = 0; i < numsSize; i++) {
        for (int j = i + 1; j < numsSize; j++) {
            if (nums[i] + nums[j] == target) {
                int *returnNums = malloc(2 * sizeof(int));
                returnNums[0] = i;
                returnNums[1] = j;

                *returnSize = 2;
                return returnNums;
            }
        }
    }
    *returnSize = 0;
    return malloc(0 * sizeof(int));
}

int main() {
    int numsSize, target, returnSize;
    
    printf("Array size: ");
    scanf("%d", &numsSize);
    int nums[numsSize];

    for (int i = 0; i < numsSize; i++) {
        printf("Input elemen ke-%d: ", i + 1);
        scanf("%d", &nums[i]);
    }

    printf("Input target: ");
    scanf("%d", &target);
    
    int *returnNums = twoSum(nums, numsSize, target, &returnSize);
    printf("Output: [%d, %d]", returnNums[0], returnNums[1]);
    free(returnNums);

    return 0;
}
