let employees=["Harry","klee","alice","paimon"]

console.log(employees)
console.log(employees[0])
console.log(employees[1])
console.log(employees[2])
console.log(employees[3])
console.log(employees[4])

console.log(typeof employees)
console.log(employees.length)

// let test={
//     firstTest:["login","regstration","search","add to cart","logout"],
//     secondTest:["login","regstration","search","add to cart","logout"],
//     thirdTest:["login","regstration","search","add to cart","logout"]
// }
// console.log(test)
// console.log(test.length)
// console.log(typeof test)

let testCases=["Login","Regstration","Search","Add to cart","Logout"]
console.log(testCases)
console.log(`First Test Case : ${testCases[0]}, Last Test case : ${testCases[4]},  TotalNumber Of testCases : ${testCases.length}`)

testCases[2]="Payment"
console.log(testCases)

testCases.push("Forgot Password")

console.log(testCases)

testCases.pop()
console.log(testCases)

testCases.unshift("signup")

console.log(testCases)

testCases.shift()
console.log(testCases)