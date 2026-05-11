class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {

        let index = 1
        for(let i = 0; i < nums.length; i++){
            for(let j = index; j < nums.length; j++){
                console.log(nums[i],i,'i')
                console.log(nums[j],j,'j')
                if(nums[i] === nums[j]) return true
            }
            index++;
        }
        return false
    }
}
