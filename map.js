class HashMap {
  #size = null;

  constructor(loadFactor = 0.75, capacity = 16) {
    this.loadFactor = loadFactor;
    this.capacity = capacity;
    this.bucket = new Array(this.capacity);
  }

  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  checkOutOfBounds(index) {
    if (index < 0 || index >= this.bucket.length) {
      throw new Error("Trying to access index out of bounds");
    }
  }

  //   checkCapacity() {
  //     if (this.#size > this.capacity * this.loadFactor) {
  //       console.log("bucket too big!!");
  //     }
  //   }

  //   reHash() {
  //     console.log("reHashing!");
  //   }

  set(key, value) {
    const index = this.hash(key);
    this.checkOutOfBounds(index);

    if (!this.bucket[index]) {
      this.bucket[index] = [];
    }

    for (let entry of this.bucket[index]) {
      if (entry.key === key) {
        entry.value = value;
        return;
      }
    }

    this.bucket[index].push({ key, value });
    this.#size++;
  }

  size() {
    return this.#size;
  }
}

const test = new HashMap();

test.set("banana", "yellow");
console.log(test.size());
console.log(test.bucket);
