let browsers = ["Chrome", "Firefox", "Edge"];

let testCases = [
    "Login",
    "Registration",
    "Search",
    "Payment"
];

let counter = 0
for(let browser of browsers){
    for(let test of testCases){
        console.log(`${browser} : ${test}`)
        counter++
    }
}
console.log(`total test count : ${counter}`)
console.log(`Total browser : ${browsers.length}`)
console.log(`Total Test case : ${testCases.length}`)