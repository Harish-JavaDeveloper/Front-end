let frontend=["HTML","CSS","Javascript"]
let backend=["Node.js","Mysql"]
let skills=frontend.concat(backend)
console.log(skills)

let product=["laptop","mouse","keyboard"]
console.log(product.join())
console.log(product.join(" "))
console.log(product.join(" - "))
console.log(product.join(" | "))

let manualTesting = ["Login", "Registration", "Search"];

let automationTesting = ["Payment", "Logout", "Dashboard"];

let test=manualTesting.concat(automationTesting)
console.log(test)
console.log(`Total test cases : ${test.length}`)

let joinArray=test.join(" | ")
console.log(joinArray)
console.log(typeof test)
console.log(typeof joinArray)
