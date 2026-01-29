function generateRandomArray() {
  return Array.from({ length: 20 }, () => Math.floor(Math.random() * 100) + 1);
}

function selectionSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    let min = arr[i];
    let minIndex = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < min) {
        min = arr[j];
        minIndex = j;
      }
    }
    [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
  }
  return arr;
}

const arr = generateRandomArray();
console.log(arr);
console.log(selectionSort(arr));
