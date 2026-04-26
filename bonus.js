/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function(strs) {

  let firstWord = strs[0]

  for(let i= 1; i < strs.length; i++){
    while (strs[i].indexOf(firstWord) != 0){
      firstWord = firstWord.slice(0, -1)
      if (firstWord == 0) return ""
    }
  }
  
  return firstWord
};