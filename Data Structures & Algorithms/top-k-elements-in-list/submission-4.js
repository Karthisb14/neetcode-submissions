class Solution {
  /**
   * @param {number[]} nums
   * @param {number} k
   * @return {number[]}
   */
  topKFrequent(nums, k) {

    if(nums.length === 1) return nums
    const counts = {};
    for (const num of nums) {
      counts[num] = (counts[num] ?? 0) + 1 ;
    }

    const countMap = Object.entries(counts).sort((a, b)=> {
        if(a[1] < b[1]) return 1;
        if(a[1] > b[1]) return -1;
        return 0;
    });

    return countMap.slice(0, k).map(e => +e[0]);
  }
}

