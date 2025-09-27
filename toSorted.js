const numbers = [1, 30, 2, 40, 3, 5]
const ascNums = numbers.toSorted((a, b) => a - b) // creates a new sorted array
console.log("ORIGINAL", numbers)
console.log("ASC", ascNums)


const students = [
  { firstName: "John" },
  { firstName: "Anna" },
  { firstName: "Bernard" },
  { firstName: "Miguel" }
]

const sortedStudents = students.toSorted((a, b) => a.firstName.localeCompare(b.firstName))
console.log("ORIGINAL", students)
console.log("SORTED", sortedStudents)