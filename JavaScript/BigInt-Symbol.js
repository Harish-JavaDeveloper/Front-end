console.log(Number.MAX_SAFE_INTEGER)

let largeNumber=123456789011n

console.log(largeNumber)

console.log(typeof largeNumber)

const a=100n
const b=100
console.log(Number(a)+b)
// console.log(a+BigInt(b))

let id1=Symbol("employee")
let id2=Symbol("Harish")

console.log(id1)
console.log(id2)
console.log(id1===id2)
console.log(typeof id1)

