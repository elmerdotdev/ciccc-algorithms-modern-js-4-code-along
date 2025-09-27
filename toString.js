const age = 40
console.log(age.toString()) // "40"

const numbers = [1, 2, 3, 4, 5]
console.log(numbers.toString()) // "1,2,3,4,5"
console.log(numbers.join()) // "1,2,3,4,5"

const year = 2025
console.log(String(year)) // "2025"

const student = {
  firstName: "Leonardo",
  lastName: "DiCaprio",
  age: 60
}
student.toString = function() {
  return `My name is ${this.firstName} ${this.lastName}. I am ${this.age} years old.`
}
console.log(student.toString())
