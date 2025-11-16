function  hasDuplicate(arr) {
  for(let i = 0; i < arr.length; i++) {
    if(arr.indexOf(arr[i]) !== i) {
      return true
    }
  }
  return false;
}

function  hasDuplicateMap(arr) {
  const map = new Map();
  for(let value of arr) {
    if(map.has(value)) {
      return true;
    }
    map.set(value, true);
  }
  return false;
}


console.log(hasDuplicate([1,2,3,2]));
console.log(hasDuplicate([5,6,7]));


console.log(hasDuplicateMap([1,2,3,2]));
console.log(hasDuplicateMap([5,6,7]));


// Performance Testing
let start1 = performance.now();
let result1 = hasDuplicateMap([1,2,3,2])
let end1 = performance.now();
console.log("Result with Map: ", result1, " Time taken: ", (end1 - start1), "ms");

let start2 = performance.now();
let result2 = hasDuplicate([1,2,3,2])
let end2 = performance.now();
console.log("Result without Map: ", result2, " Time taken: ", (end2 - start2), "ms");
