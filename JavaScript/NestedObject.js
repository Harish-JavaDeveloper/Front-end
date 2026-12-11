let employee={
    name : "Harry",
    designation : "Tester",
    address : {
        city : "Chennai",
        state : "Tamil Nadu",
        pincode : 50001
    }
};

console.log(employee);


let bugs = [
    { id: 101, title: "Login issue", status: "Open" },
    { id: 102, title: "Payment failure", status: "Open" },
    { id: 103, title: "Search issue", status: "Fixed" }
];

console.log(bugs)
console.log(`Title of first bug : ${bugs[0].title}`)
console.log(`status of second bug : ${bugs[1].status}`)
bugs[1].status="Fixed"
bugs.push({
 id: 104, 
 title: "Logout Issue", 
 status: "Open"})

bugs.splice(0,1)
console.log(bugs)
console.log(bugs.length)
console.log(bugs[1].id)