/*
Valid Palindrome

Determine if a string is a palindrome using multiple pointers.

Ignore:

spaces
punctuation
capitalization
validPalindrome("racecar") // true
validPalindrome("A man, a plan, a canal: Panama") // true
validPalindrome("hello") // false
*/

// function validPalindrome(str) {
//   const cleanedStr = str.replace(/[^a-z0-9]/gi, '').toLowerCase();
//   let i = 0;
//   let j = cleanedStr.length - 1;
//   while (i < j) {
//     if (cleanedStr[i] !== cleanedStr[j]) {
//       return false;
//     }
//     i++;
//     j--;
//   }

//   return true;
// }

// const alphabet = [
//   'a',
//   'b',
//   'c',
//   'd',
//   'e',
//   'f',
//   'g',
//   'h',
//   'i',
//   'j',
//   'k',
//   'l',
//   'm',
//   'n',
//   'o',
//   'p',
//   'q',
//   'r',
//   's',
//   't',
//   'u',
//   'v',
//   'w',
//   'x',
//   'y',
//   'z',
// ];

// function validPalindrome(str) {
//   const cleanedStr = str.split(' ').join('').toLowerCase();

//   let newStr = '';

//   for (let i = 0; i < cleanedStr.length; i++) {
//     if (alphabet.includes(cleanedStr[i])) newStr += cleanedStr[i];
//   }
//   console.log(newStr);

//   let i = 0;
//   let j = newStr.length - 1;
//   while (i < j) {
//     if (newStr[i] !== newStr[j]) return false;
//     else {
//       i++;
//       j--;
//     }
//   }

//   return true;
// }
// console.log(validPalindrome('hello'));

// const alphabet2 = {
//   a: 1,
//   b: 1,
//   c: 1,
//   d: 1,
//   e: 1,
//   f: 1,
//   g: 1,
//   h: 1,
//   i: 1,
//   j: 1,
//   k: 1,
//   l: 1,
//   m: 1,
//   n: 1,
//   o: 1,
//   p: 1,
//   q: 1,
//   r: 1,
//   s: 1,
//   t: 1,
//   u: 1,
//   v: 1,
//   w: 1,
//   x: 1,
//   y: 1,
//   z: 1,
// };
// function validPalindrome(str) {
//   const cleanedStr = str.split(' ').join('').toLowerCase();

//   let newStr = '';

//   for (let i = 0; i < cleanedStr.length; i++) {
//     if (alphabet2.hasOwnProperty(cleanedStr[i])) newStr += cleanedStr[i];
//   }
//   console.log(newStr);

//   let i = 0;
//   let j = newStr.length - 1;
//   while (i < j) {
//     if (newStr[i] !== newStr[j]) return false;
//     else {
//       i++;
//       j--;
//     }
//   }

//   return true;
// }

// console.log(validPalindrome('A man, a plan, a canal: Panama"'));

// function removeDuplicates(arr) {
//   let i = 0;
//   let j = 1;
//   while (j < arr.length) {
//     if (arr[i] === arr[j]) {
//       j++;
//     } else {
//       i++;
//       arr[i] = arr[j];
//       // i++
//     }
//   }

//   return i + 1;
// }

/*
             i
 0  1  2  3  4  2  2  3  3  4
                            j



*/

// console.log(removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]));

/*
Question 4 — Move Zeroes
LeetCode #283 — Easy
The Problem

Given an array, move all zeroes to the end while keeping the order of non-zero elements.

Input:  [0, 1, 0, 3, 12]
Output: [1, 3, 12, 0, 0]

    i
1   3   0
        j

Input:  [0, 0, 1]
Output: [1, 0, 0]
*/

// function moveZeroes(arr) {
//   let i = 0;
//   let j = 0;

//   while (j < arr.length) {
//     if (arr[j] !== 0) {
//       let temp = arr[i];
//       arr[i] = arr[j];
//       arr[j] = temp;
//       i++;
//     }
//     j++;
//   }
//   return arr;
// }

// console.log(moveZeroes([1, 0, 3]));

// function moveZeroes(arr) {
//   let sortedArray = arr.sort((a, b) => a - b);

//   let sliceIndex;

//   for (let i = 0; i < sortedArray.length; i++) {
//     if (arr[i] !== 0) {
//       sliceIndex = i;
//       break;
//     }
//   }

//   let newArray = sortedArray.slice(0, sliceIndex);
//   let anotherArray = sortedArray.slice(sliceIndex);

//   let result = [...anotherArray, ...newArray];

//   return result;
// }
// console.log(moveZeroes([0, 5, 0, 2, 8]));

// function moveZeroes(arr) {
//   let nonZeroes = arr.filter(num => num !== 0);
//   let zeroCount = arr.length - nonZeroes.length;
//   let zeroes = new Array(zeroCount).fill(0);
//   return [...nonZeroes, ...zeroes];
// }

/*
Question 5 — Squares of a Sorted Array
LeetCode #977 — Easy
The Problem

Given a sorted array of integers, return an array of the squares of each number, also in sorted order.

Input:  [-4, -1, 0, 3, 10]
Output: [0, 1, 9, 16, 100]
            i
-4    -1    0   3   10
            j

                    [0 1 9 16 100]

Input:  [-7, -3, 2, 3, 11]
Output: [4, 9, 9, 49, 121]
*/

// function squareSortedArray(arr) {
//   let result = new Array(arr.length);
//   let i = 0;
//   let j = arr.length - 1;
//   let k = arr.length - 1;

//   while (i <= j) {
//     if (Math.abs(arr[i] > Math.abs(arr[j]))) {
//       result[k] = arr[i] ** 2;
//       i++;
//     } else {
//       result[k] = arr[j] ** 2;
//       j--;
//     }
//     k--;
//   }

//   return result;
// }

// console.log(squareSortedArray([-7, -3, 2, 3, 11]));

// function validAnagram(str1, str2) {
//   if (str1.length !== str2.length) return false;
//   let lookup = {};

//   for (let char of str1) {
//     lookup[char] = (lookup[char] || 0) + 1;
//   }

//   for (let char of str2) {
//     lookup[char] = (lookup[char] || 0) - 1;
//     if (lookup[char] < 0) return false;
//   }

//   return true;
// }

// console.log(validAnagram('silent', 'lentsid'));

function longestSubStr(str) {
  let left = 0;
  let maxLength = 0;
  let map = new Map();

  for (let right = 0; right < str.length; right++) {
    let char = str[right];
    if (map.has(char) && map.get(char) >= left) {
      left = map.get(char) + 1;
    }

    map.set(char, right);
    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}

console.log(longestSubStr('abcabcbb'));
