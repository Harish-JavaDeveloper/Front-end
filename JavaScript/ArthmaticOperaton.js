let totalTestCases=100;
let passed=75
let failed=15
let pending=totalTestCases-passed-failed

console.log(`Pending Test case : ${pending}`)
console.log(`Passed test case percentage : ${passed/totalTestCases * 100}`)
console.log(`Failed test case percentage : ${failed/totalTestCases * 100}`)
console.log(`Pending test case percentage : ${pending/totalTestCases * 100}`)
passed++
pending--

console.log(`updated passed test case : ${passed}`)
console.log(`updated pending : ${pending}`)