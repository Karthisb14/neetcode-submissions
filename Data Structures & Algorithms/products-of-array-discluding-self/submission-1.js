class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        //       const arr = [];
        // for (let i = 0; i < nums.length; i++) {
        //   let k = 1;
        //   for (let j = nums.length - 1; j >= 0; j--) {
        //     if (j !== i) {
        //       k = k * nums[j];
        //     }
        //   }

        //   arr.push(k);
        // }

        // return arr;

        let prefix = Array(nums.length)
        let suffix = Array(nums.length)

        prefix[0] = 1

        for(let i = 1; i < nums.length; i++){
            prefix[i] = nums[i - 1] * prefix[i - 1]
        }

        suffix[nums.length - 1] = 1
        for(let j = nums.length - 2; j >= 0; j--){
            suffix[j] = suffix[j + 1] * nums[j + 1]
        }

        let result = []
        for(let i = 0; i < nums.length; i++){
            result[i] = prefix[i] * suffix[i]
        }
        console.log(prefix)
        console.log(result)

        return result;
      
    }
}
