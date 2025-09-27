const fruits = ["apple", "banana", "orange", "mango"]
const selectedFruits = fruits.slice(1, 3)
console.log(fruits)
console.log(selectedFruits)


const animals = ["cat", "dog", "parrot", "tardigrade", "owl"]
console.log(animals.slice(0, 3)) // [cat, dog, parrot]
console.log(animals.slice(0, 3).reverse().join(', ')) // [parrot, dog, cat]

// [Cat, Dog, Parrot]
console.log(
  animals.slice(0, 3)
    .map(animal => animal.includes('o')
      ? animal[0].toUpperCase() + animal.slice(1)
      : animal))

const firstname = "Jonathan"
console.log(firstname.slice(2)) // nathan



const products = [
  { name: "iPhone", price: 599, onSale: true },
  { name: "MacBook", price: 999, onSale: false },
  { name: "iPad", price: 799, onSale: true },
  { name: "iPod", price: 299, onSale: false },
  { name: "iAM", price: 99, onSale: true }
]

// 1398 - Expected
const totalPrice = products.slice(0, 3)
                  .filter(p => p.onSale)
                  .reduce((total, curr) => total + curr.price, 0)
                  
console.log(totalPrice)