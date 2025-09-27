const fruits = ["apple", "banana", "orange", "mango"]

fruits.splice(1, 2, "blueberry")
console.log(fruits)

fruits.shift() // Removes the first element
fruits.pop() // Removes the last element
fruits.push("pineapple") // Adds a new element to the end
fruits.unshift("watermelon") // Adds a new element to the beginning

console.log(fruits)

const newFruits = [...fruits, "peach"]
console.log(newFruits)