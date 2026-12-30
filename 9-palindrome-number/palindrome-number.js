/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function(x) {
    let y= String(x);
    let reverse = y.split("").reverse().join("");
    if(x==reverse){
        return true;
    }
    else{
        return false;
    }

}
    
