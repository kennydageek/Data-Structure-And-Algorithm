/*
stringSearch(wowomgzomg,omg) // 2

wowomgzomg
 omg
*/

// function stringSearch(long, short) {
//   let count = 0;
//   for (let i = 0; i < long.length; i++) {
//     for (let j = 0; j < short.length; j++) {
//       if (short[j] !== long[i + j]) {
//         break;
//       }
//       if (j === short.length - 1) {
//         count++;
//       }
//     }
//   }
//   return count;
// }

// console.log(stringSearch('wowomgzomg', 'omg'));

function stringSearch(long, short) {
  let k = short.length;
  let count = 0;
  if (k > long.length || k === 0) return 0;
  let window = '';
  for (let i = 0; i < k; i++) {
    window += long[i];
  }

  if (window === short) {
    count++;
  }

  for (let i = k; i < long.length; i++) {
    window = window.slice(1);
    window += long[i];

    if (window === short) {
      count++;
    }
  }

  return count;
}

console.log(stringSearch('wowomgzomg', 'omg'));
