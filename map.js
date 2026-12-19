class HashMap {
  #size = 0;

  constructor(loadFactor = 0.75, capacity = 16) {
    this.loadFactor = loadFactor;
    this.capacity = capacity;
    this.buckets = new Array(this.capacity);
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
    if (index < 0 || index >= this.buckets.length) {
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

    if (!this.buckets[index]) {
      this.buckets[index] = [];
    }

    for (let entry of this.buckets[index]) {
      if (entry.key === key) {
        entry.value = value;
        return;
      }
    }

    this.buckets[index].push({ key, value });
    this.#size++;
  }

  length() {
    return this.#size;
  }

  get(key) {
    const index = this.hash(key);
    const item = this.buckets[index];

    if (item !== undefined) {
      for (let entry of item) {
        if (entry.key === key) {
          return entry.value;
        }
      }
    } else {
      return;
    }
  }

  has(key) {
    const index = this.hash(key);
    const item = this.buckets[index];

    if (item !== undefined) {
      for (let entry of this.buckets[index]) {
        if (entry.key === key) {
          return true;
        } else {
          return false;
        }
      }
    } else {
      return false;
    }
  }

  remove(key) {
    const index = this.hash(key);
    const item = this.buckets[index];

    if (item === undefined) {
      return false;
    } else {
      this.buckets.splice(index, 1);
      this.#size--;
    }
  }

  clear() {
    this.buckets.length = 0;
    this.#size = 0;
  }

  keys() {
    const arrayOfKeys = [];

    this.buckets.forEach((currBucket) => {
      currBucket.forEach((element) => {
        arrayOfKeys.push(element.key);
      });
    });

    return arrayOfKeys;
  }

  values() {
    const arrayOfValues = [];

    this.buckets.forEach((currBucket) => {
      currBucket.forEach((element) => {
        arrayOfValues.push(element.value);
      });
    });

    return arrayOfValues;
  }

  entries() {
    const pairs = [];

    this.buckets.forEach((currBucket) => {
      currBucket.forEach((element) => {
        pairs.push([element.key, element.value]);
      });
    });

    return pairs;
  }
}

const test = new HashMap();

test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");
// console.log(test.length());
// console.log(test.bucket);
// console.log(test.get("banana"));
// console.log(test.get("bana"));
// console.log(test.has("banana"));
// // console.log(test.has("bana"));
// test.remove("banana");
// console.log(test.length());
// console.log(test.keys());
console.log(test.values());
console.log(test.entries());
