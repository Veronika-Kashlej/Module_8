function generateRandomArray() {
  return Array.from({ length: 20 }, () => Math.floor(Math.random() * 100) + 1);
}

function quickSort(arr, start = 0, end = arr.length - 1) {
  if (start >= end) return;

  const pivotIndex = partition(arr, start, end);

  quickSort(arr, start, pivotIndex - 1);
  quickSort(arr, pivotIndex + 1, end);

  return arr;
}

function partition(arr, start, end) {
  const mid = Math.floor((start + end) / 2);
  const pivot = arr[mid];

  [arr[mid], arr[end]] = [arr[end], arr[mid]];

  let i = start;

  for (let j = start; j < end; j++) {
    if (arr[j] < pivot) {
      [arr[i], arr[j]] = [arr[j], arr[i]];
      i++;
    }
  }

  [arr[i], arr[end]] = [arr[end], arr[i]];

  return i;
}

const arr = generateRandomArray();
console.log(arr);
console.log(quickSort(arr));
