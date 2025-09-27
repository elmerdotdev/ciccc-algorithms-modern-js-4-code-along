const numbers = [1, 2, 3, 4, 5]
console.log(numbers.reverse())

const reversedNumbers = [...numbers].reverse()
console.log(reversedNumbers)

function reverseWords(phrase) {
  return phrase.split(' ').reverse().join(' ')
}

console.log(reverseWords("Hello world!"))