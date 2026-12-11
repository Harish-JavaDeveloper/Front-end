let products=["laptop","monitor","keyboard","mouse","mobile"]

let result= products.slice(1,3)

console.log(result)
console.log(products)

products.splice(1,2)
console.log(products)

products.splice(1,0,"GPU")
console.log(products)

products.splice(1,1)
console.log(products)

products.splice(1,1,"GPU")
console.log(products)

let testcase=["Login","Registation","search","Payment","Logout"];
console.log(testcase)

let result1=testcase.slice(1,3);
console.log(result1);

testcase.splice(3,1)
console.log(testcase)

testcase.splice(2,0,"Add to cart")
console.log(testcase)


testcase.splice(0,1,"Admin Login")
console.log(testcase)

console.log(`Testcase count : ${testcase.length}`)
