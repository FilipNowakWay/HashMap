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

  checkCapacity() {
    if (this.#size >= this.capacity * this.loadFactor) {
      const oldEntries = this.entries();
      this.buckets = new Array(this.capacity);
      this.#size = 0;
      this.capacity *= 2;

      for (const [key, value] of oldEntries) {
        this.set(key, value);
      }
    }
  }

  //   reHash() {
  //     console.log("reHashing!");
  //   }

  set(key, value) {
    this.checkCapacity();
    const index = this.hash(key);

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
      for (let entry of item) {
        if (entry.key === key) {
          return true;
        }
      }
    }

    return false;
  }

  remove(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];

    if (!bucket) return false;

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket.splice(i, 1);
        this.#size--;
        return true;
      }
    }

    return false;
  }

  clear() {
    this.buckets = new Array(this.capacity);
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
test.set("moon", "silver");

console.log(test.length()); // 13
console.log(test.capacity); // 32
console.log(test.get("moon")); // "silver"
console.log(test.has("banana")); // true
console.log(test.has("nonexistent")); // false
