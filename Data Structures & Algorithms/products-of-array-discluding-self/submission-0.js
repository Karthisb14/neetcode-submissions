class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
          const arr = [];
    for (let i = 0; i < nums.length; i++) {
      console.log("i", nums[i]);
      let k = 1;
      for (let j = nums.length - 1; j >= 0; j--) {
        if (j !== i) {
          k = k * nums[j];
        }
      }

      arr.push(k);
    }

    return arr;
      
    }
}
