// 1 to find uninterrupted subarray of numbers array the sum of the elements of which is max

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min
const numbers = Array.from({ length: randomInt(1, 10) }, () => randomInt(-100, 100))

Array.prototype.getMaxSubarray = function () {
  if (this.length === 0) return [];

  let maxSum = this[0];
  let currentSum = this[0];

  let start = 0;
  let end = 0;
  let tempStart = 0;

  for (let i = 1; i < this.length; i++) {
    if (this[i] > currentSum + this[i]) {
      currentSum = this[i];
      tempStart = i;
    } else {
      currentSum += this[i];
    }

    if (currentSum > maxSum) {
      maxSum = currentSum;
      start = tempStart;
      end = i;
    }
  }

  return this.slice(start, end + 1);
};

console.log(numbers)
console.log(numbers.getMaxSubarray())

// 2 adding to big number represented in strings

function addBigStrings(num1, num2) {
  let i = num1.length - 1;
  let j = num2.length - 1;
  let carry = 0;
  const result = [];

  while (i >= 0 || j >= 0 || carry > 0) {
    const digit1 = i >= 0 ? Number(num1[i]) : 0;
    const digit2 = j >= 0 ? Number(num2[j]) : 0;

    const sum = digit1 + digit2 + carry;
    result.push(sum % 10);
    carry = Math.floor(sum / 10);

    i--;
    j--;
  }

  return result.reverse().join("");
}

const a = "999999999999999999999999999999";
const b = "1";

console.log(addBigStrings(a, b));

// 3 array differences

function arrayDifference(arr1, arr2) {
  const result = [...arr1]

  for (const item of arr2) {
    const index = result.indexOf(item)
    if (index !== -1) {
      result.splice(index, 1)
    }
  }

  return result;
}

console.log(arrayDifference([1, 2, 2, 3, 2], [2, 2, 4]))
console.log(arrayDifference(["a", "b", "a"], ["a"]))
console.log(arrayDifference([1, 1], [1, 1, 1]))