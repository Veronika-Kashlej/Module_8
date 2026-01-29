function generateRandomArray() {
  return Array.from({ length: 10 }, () => Math.floor(Math.random() * 10) + 1);
}

function linearSearch(arr, value) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === value) {
      return i;
    }
  }
  return -1;
}

const arr = generateRandomArray();
console.log(arr);
console.log(linearSearch(arr, 5));
