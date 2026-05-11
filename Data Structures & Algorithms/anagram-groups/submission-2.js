class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {

        const res = {}
        for(let i = 0; i < strs.length; i++){
            const word = strs[i]
            const char = []
            for(let j = 0; j < word.length;j++){
                char[j] = word[j]
            }
            for(let a = 0; a < char.length; a++){
                for(let b = a + 1; b < char.length; b++){
                    if(char[a] > char[b]){
                        const temp = char[a]
                        char[a] = char[b]
                        char[b] = temp
                    }
                }
            }
            let key = ""
            for(let c = 0; c < char.length; c++){
                key += char[c]
            }
            if(res[key] === undefined){
                res[key] = []
            }
            res[key][res[key].length] = word
        }
        const result = []
        let index = 0
        for(let item in res){
            result[index] = res[item]
            index++
        }      
        console.log(result)
        return result;
    }
}
