let totalBugs = 50
let openBugs = 30
let fixedBugs = 20

totalBugs +=10
openBugs +=10
openBugs -=15
fixedBugs +=15

console.log(`Total bugs : ${totalBugs}`)
console.log(`Open Bugs : ${openBugs}`)
console.log(`Fixed Bugs : ${fixedBugs}`)
console.log(`Bug resolution percentage : ${(fixedBugs/totalBugs * 100).toFixed(2)}`)