/*

You are helping the bird build its nest. You are given an array forest, containing positive integers and zeros, and a non-negative integer bird, representing the bird's initial position. Each positive integer within the forest is considered to be a stick, where the forest[i] represents the length of the ith stick. Each zero within forest[i] represents that this place is empty.

Initially, the bird is located at forest[bird], which is guaranteed to be zero. The bird builds its nest, following the algorithm:

The bird flies to the right until it finds a stick;
The bird flies back to its initial position and attaches the found stick to the nest;
The bird repeats steps one and two, but changes the flight direction - it now flies to the left;
The bird will repeat steps one and two, changing to the opposite direction each time, until the total length of the sticks in the nest reaches 100.
It is guaranteed that the total length of all sticks in the forest is greater or equal to 100. More formally, it is guaranteed that sum(forest) ≥ 100.

The forest is large, so we can safely guarantee that the bird will never reach the end of the forest during the process. More formally, if you follow the algorithm, you will never meet any of these situations:

The bird flies to the right, but forest[i] = 0 for every i > bird;
The bird flies to the left, but forest[i] = 0 for every i < bird;
Follow the process and return the array containing 0-based indices within the initial forest array of every stick found by the bird, sorted in the order in which it found them.

Note: You are not expected to provide the most optimal solution, but a solution with time complexity not worse than O(forest.length2) will fit within the execution time limit.

Example

For forest = [25, 0, 50, 0, 0, 0, 0, 15, 0, 0, 45] and bird = 4, the output should be solution(forest, bird) = [7, 2, 10].

Explanation:

At the beginning, the bird is located at forest[bird] = forest[4] = 0.
Following the algorithm described above, the bird flies to the right, meaning it checks only indices i > bird, until it finds the first stick. The first stick to the right is forest[7] = 15. The bird takes this stick and returns it to the nest. The found stick positions are pos = [7]. The nest contains a single stick of length 15.
The bird changes its direction and flies to the left, meaning it checks only indices i < bird. It finds the second stick at forest[2] = 50. The found stick positions are pos = [7, 2]. The total length of sticks in the nest is 15 + 50 = 65.
The bird changes its direction again and flies to the right. The last stick it finds is forest[10] = 45. The found stick positions are pos = [7, 2, 10]. The total length of sticks in the nest is 15 + 50 + 45 = 110. Since the total length of the found sticks reached 100, the search stops. The answer is [7, 2, 10].
Input/Output

[execution time limit] 4 seconds (js)

[memory limit] 1 GB

[input] array.integer forest

An array of positive integers and zeros.

Guaranteed constraints:
3 ≤ forest.length ≤ 1000,
0 ≤ forest[i] ≤ 50.

[input] integer bird

The bird's initial position.

Guaranteed constraints:
0 ≤ bird < forest.length.

[output] array.integer

Positions of the found sticks.

[JavaScript] Syntax Tips
*/

/*
For forest = [25, 0, 50, 0, 0, 0, 0, 15, 0, 0, 45] and bird = 4, the output should be solution(forest, bird) = [7, 2, 10].

for forest = [50, 0, 0, 10, 20, 30, 40, 50] and bird = 1 the output
 
*/

// function solution(forest, bird) {
//   let resultsArray = [];
//   let resultsSum = 0;

//   // Move from the initial position to the right till you find first non-zero element
//   while (true) {
//     for (let i = bird; i < forest.length; i++) {
//       if (forest[i] !== 0) {
//         if (resultsArray.includes(i)) {
//           continue;
//         }
//         resultsArray.push(i);
//         resultsSum += forest[i];
//         if (resultsSum >= 100) return resultsArray;
//         break;
//       } else continue;
//     }

//     //   Move from the initial Position to the left till you find the first non-zero element
//     for (let i = bird; i >= 0; i--) {
//       if (forest[i] !== 0) {
//         if (resultsArray.includes(i)) {
//           continue;
//         }
//         resultsArray.push(i);
//         resultsSum += forest[i];
//         if (resultsSum >= 100) return resultsArray;
//         break;
//       } else continue;
//     }

//     if (resultsSum >= 100) return resultsArray;
//   }
// }

// function solution(forest, bird) {
//   let resultsArray = [];
//   let sum = 0;

//   let right = bird;
//   let left = bird;
//   while (true) {
//     while (right < forest.length) {
//       if (forest[right] !== 0) {
//         resultsArray.push(right);
//         sum += forest[right];
//         right++;
//         if (sum >= 100) return resultsArray;

//         break;
//       } else {
//         right++;
//         continue;
//       }
//     }
//     if (sum >= 100) return resultsArray;
//     while (left >= 0) {
//       if (forest[left] !== 0) {
//         resultsArray.push(left);
//         sum += forest[left];
//         left--;
//         if (sum >= 100) return resultsArray;

//         break;
//       } else {
//         left--;
//         continue;
//       }
//     }
//     if (sum >= 100) return resultsArray;
//   }
// }

// console.log(solution([50, 0, 0, 50, 0, 50], 4));

/* 
25 <--> 0 <--> 50 <--> 0 <--> 0 <--> 0 <--> 0 <--> 15 <--> 0 <--> 0 <--> 45

list = ['dog','goat', 'cow', 'hen','dog','goat']
*/

function getDuplicates(arr) {
  let freq1 = {};
  let results = [];

  for (let key of arr) {
    freq1[key] = (freq1[key] || 0) + 1;
  }

  for (let key in freq1) {
    if (freq1[key] > 1) {
      results.push(key);
    }
  }

  return results;
}

function firstUniqueChar(str) {
  let freq = {};

  for (const char of str) {
    freq[char] = (freq[char] || 0) + 1;
  }

  for (const char of str) {
    if (freq[char] === 1) {
      return key;
    }
  }

  return null;
}

function isAnagram(str1, str2) {
  if (str1.length !== str2.length) return false;
  let freq = {};

  for (const char of str1) {
    freq[char] = (freq[char] || 0) + 1;
  }

  for (let char of str2) {
    if (!freq[char]) {
      return false; // char doesn't exist or already used up
    }
    freq[char]--;
  }

  return true;
}

console.log(isAnagram('listena', 'silents'));

// console.log(getDuplicates(['dog', 'goat', 'cow', 'hen', 'dog', 'goat']));
