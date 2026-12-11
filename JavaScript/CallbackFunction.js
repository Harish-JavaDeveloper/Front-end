let testCases = [
    { id: 101, name: "Login", expected: 200, actual: 200 },
    { id: 102, name: "Registration", expected: 201, actual: 400 },
    { id: 103, name: "Search", expected: 200, actual: 200 },
    { id: 104, name: "Payment", expected: 200, actual: 500 },
    { id: 105, name: "Logout", expected: 200, actual: 200 }
];

const displayResult=(id,name,status)=>{
    console.log(`${id} | ${name} | ${status}`)
}

const validateResult=(id,name,actual,expected,callback)=>{
        let status = expected === actual ? "passed":"failed";
        callback(id,name,status);
}

for(let test of testCases){
    validateResult(test.id,test.name,test.actual,test.expected,displayResult)
}