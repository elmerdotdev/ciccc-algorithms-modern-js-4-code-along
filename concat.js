const numsA = [1, 2, 3]
const numsB = [4, 5, 6]

// Cool way
const spreadCombined = [...numsA, ...numsB]
console.log(spreadCombined)

// Concat way (boomer way)
const concatNumbers = numsA.concat(numsB)
console.log(concatNumbers)

const word1 = "Hello"
const word2 = "World"

// Cool way (template literal)
console.log(`${word1} ${word2} 100`)

// Ew way
console.log(word1 + " " + word2 + " " + 100)

// Eh way
console.log(word1.concat(" ", word2, " ", 100))