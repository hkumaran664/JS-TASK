function secondLargest(arr) {
  if (arr.length < 2) {
    return "Array must have at least two numbers";
  }

  let first = -Infinity;  
  let second = -Infinity;

  for (let num of arr) {
    if (num > first) {
      
      second = first;
      first = num;
    } else if (num > second && num < first) {
      
      second = num;
    }
  }

  return second;
}

console.log(secondLargest([10, 5, 8, 20, 15])); // Output: 15
