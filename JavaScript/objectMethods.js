let employee={
    id : 101,
    name : "Harry",
    desgnation : "Software tester",
    salary : 25000
};
console.log(Object.keys(employee))
console.log(Object.values(employee))
console.log(Object.entries(employee))
console.log(Object.entries(employee).length)

let bug = {
    id: 101,
    title: "Payment failure",
    severity: "High",
    priority: "P1",
    status: "Open"
};

console.log(`propertes name : ${Object.keys(bug)}`)
console.log(`Properties Values : ${Object.values(bug)}`)
console.log(Object.entries(bug))
console.log(`Total number of Property : ${Object.keys(bug).length}`)
console.log(`Severity is exist : ${Object.keys(bug).includes("severity")}`)
console.log(`Developer is exist : ${Object.keys(bug).includes("developer")}`)
console.log(`High value is exist : ${Object.values(bug).includes("High")}`)
console.log(`Fixed value exist : ${Object.values(bug).includes("Fixed")}`)