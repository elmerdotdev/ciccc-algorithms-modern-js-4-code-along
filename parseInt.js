const age = "30"

console.log(parseInt(age)) // "30" -> 30


function add(num1, num2) {
  return parseInt(num1) + parseInt(num2)
}

console.log(add("5", "10"))


const birthYear = "1992"
console.log(parseInt(birthYear))


const binary = "10111101"
console.log(parseInt(binary, 2)) // converts binary to decimal (base 2)


const price = "195.99"
console.log(parseInt(price)) // 195
console.log(parseFloat(price)) // 195.99
console.log(Number(price)) // 195.99


const randomNum = "123.456789"
console.log(Number(parseFloat(randomNum).toFixed(2))) // 123.46



const octal = "156"
console.log(parseInt(octal, 8)) // 110


const hex = "BA3"
console.log(parseInt(hex, 16)) // 2979