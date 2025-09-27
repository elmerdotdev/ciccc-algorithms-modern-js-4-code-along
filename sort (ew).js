const numbers = [1, 30, 2, 3, 4, 5, 10, 22]

console.log(numbers.sort()) // [1, 10, 2, 22, 3, 4, 5]
console.log(numbers.sort((a, b) => a - b)) // ascending order
console.log(numbers.sort((a, b) => b - a)) // descending order


const copiedNumbers = [...numbers]
console.log(copiedNumbers.sort((a, b) => a - b))


const names = ["carlos", "Leonardo", "Igor", "andy", "Rai"]
console.log(names.sort((a, b) => a.localeCompare(b))) // asc order
console.log(names.sort((a, b) => b.localeCompare(a))) // desc order


const products = [
  { name: "apple", price: 2 },
  { name: "mango", price: 5 },
  { name: "banana", price: 1 },
  { name: "orange", price: 4 }
]

console.log(products.sort((a, b) => a.price - b.price)) // asc order
console.log(products.sort((a, b) => b.price - a.price)) // desc order


const employees = [
  { firstName: "John", lastName: "Smith"},
  { firstName: "Jane", lastName: "Doe"},
  { firstName: "Joe", lastName: "Woe"},
  { firstName: "Jack", lastName: "Black"}
]

console.log(employees.sort((a, b) => a.lastName.localeCompare(b.lastName)))
console.log(employees.sort((a, b) => b.lastName.localeCompare(a.lastName)))
