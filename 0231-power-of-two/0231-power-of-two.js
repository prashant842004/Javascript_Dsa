/**
 * @param {number} n
 * @return {boolean}
 */


var isPowerOfTwo = function(n) {
    return n > 0 && 1073741824 % n === 0;
};