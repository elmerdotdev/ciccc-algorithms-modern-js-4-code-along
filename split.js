const greeting = "My name is John Smith"
console.log(greeting.split(""))

function isPalindrome(word) {
  const lowercased = word.toLowerCase() // racecar
  const letters = lowercased.split("") // [r, a, c, e, c, a, r]
  const reversed = letters.reverse() // [r, a, c, e, c, a, r]
  const joined = reversed.join("") // racecar
  
  if (lowercased === joined) {
    return true
  } else {
    return false
  }
}

console.log(isPalindrome("Racecar")) // true
console.log(isPalindrome("banana")) // false


const password = "ghw9-h912eouh-f2h39ow-2131f"
console.log(password.split("-", 2)) // break off by hyphen and limit to two elements