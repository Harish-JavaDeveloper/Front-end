let testCases = [
    {id: 101, name: "Login", status: "Passed"},
    {id: 102, name: "Registration", status: "Failed"},
    {id: 103, name: "Search", status: "Passed"},
    {id: 104, name: "Payment", status: "Failed"},
    {id: 105, name: "Logout", status: "Passed"}
];

let passed = 0;
let failed = 0;

for(let test of testCases){
    console.log(`${test.id} | ${test.name} | ${test.status}`)
    if(test.status==="Passed"){
        passed++
    }
    else{
        failed++
    }
}
console.log(`Total Test case : ${testCases.length}`)
console.log(`Passed test case : ${passed}`)
console.log(`Failed test case : ${failed}`)
console.log(`Pass percentage : ${passed/testCases.length * 100}%`)