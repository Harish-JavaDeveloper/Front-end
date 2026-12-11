let testCases = [
    {id: 101, name: "Login", status: "Passed"},
    {id: 102, name: "Registration", status: "Skipped"},
    {id: 103, name: "Search", status: "Passed"},
    {id: 104, name: "Payment", status: "Critical"},
    {id: 105, name: "Logout", status: "Passed"}
];

let passed =0

for(let test of testCases){
    console.log(`${test.name} : ${test.status}`)
    if(test.status==="Skipped"){
        continue
    }
 
    if(test.status==="Critical"){
        
        console.log("Test execution stopped")
        break
    }
   
    if(test.status==="Passed"){
        passed++
    }
     
}
console.log(`Passed test case : ${passed}`)