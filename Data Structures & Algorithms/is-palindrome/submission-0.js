class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const remove = s.replace(/[^\w]/g, '').toLowerCase();

        const reverseNum = remove.split('').reverse().join('')

        if(remove === reverseNum) return true;
        return false
    }
}
