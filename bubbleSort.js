function generateRandomArray() {
  return Array.from({ length: 20 }, () => Math.floor(Math.random() * 100) + 1);
}

function bubbleSort(arr) {
  let count = arr.length - 1;
  while (count > 0) {
    let swapped = false;
    for (let i = 0; i < count; i++) {
      if (arr[i] > arr[i + 1]) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        swapped = true;
      }
    }
    if (!swapped) {
      return arr;
    }
    count--;
  }
  return arr;
}

const arr = generateRandomArray();
console.log(arr);
console.log(bubbleSort(arr));
