function bubbleSort(arr) {
  let n = arr.length;
  for (i = 0; i < n; i++) {
    for (j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}

console.log(bubbleSort([29, 10, 14, 37, 14]));

// TIME COMPLEXITY
// O(n^2)

// SPACE COMPLEXITY
// O(1)
