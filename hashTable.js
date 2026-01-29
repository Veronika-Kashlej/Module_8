class HashTable {
  constructor() {
    this.table = new Array(127);
    this.size = 0;
  }

  _hash(key) {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash += key.charCodeAt(i);
    }
    return hash % this.table.length;
  }

  add(key, value) {
    const index = this._hash(key);
    if (this.table[index]) {
      let found = false;
      for (let i = 0; i < this.table[index].length; i++) {
        if (this.table[index][i][0] === key) {
          this.table[index][i][1] = value;
          found = true;
        }
      }
      if (!found) {
        this.table[index].push([key, value]);
        this.size++;
      }
    } else {
      this.table[index] = [[key, value]];
      this.size++;
    }
  }

  remove(key) {
    const index = this._hash(key);
    if (this.table[index]) {
      for (let i = 0; i < this.table[index].length; i++) {
        if (this.table[index][i][0] === key) {
          this.table[index].splice(i, 1);
          this.size--;
          if (this.table[index].length === 0) {
            this.table[index] = undefined;
          }
          return true;
        }
      }
    }
    return false;
  }

  find(key) {
    const index = this._hash(key);
    if (!this.table[index]) {
      return undefined;
    }
    for (let i = 0; i < this.table[index].length; i++) {
      if (this.table[index][i][0] === key) {
        return this.table[index][i][1];
      }
    }
    return undefined;
  }
}

const hashTable = new HashTable();

hashTable.add("name", "Alice");
hashTable.add("age", 25);
hashTable.add("city", "NY");

console.log("Initial size:", hashTable.size);
console.log("Find name:", hashTable.find("name"));
console.log("Find age:", hashTable.find("age"));

hashTable.add("name", "Bob");
console.log("Updated name:", hashTable.find("name"));
console.log("Size after update:", hashTable.size);

console.log("Remove age:", hashTable.remove("age"));
console.log("Find age after remove:", hashTable.find("age"));
console.log("Size after remove:", hashTable.size);

console.log("Find country:", hashTable.find("country"));
console.log("Remove country:", hashTable.remove("country"));
