function reportBug(bugId, title, serverity = "Medium", priorty = "P3", status = "Open"){
    return (`${bugId} | ${title} | ${serverity} | ${priorty} | ${status}`)
}
let test1 =reportBug(101, "Login Failure");

let test2 =reportBug(102, "Payment Failure", "Critical", "P1");

let test3 =reportBug(103, "Search Issue", "Low", "P4", "Fixed");

let test4 =reportBug(104, "Logout Issue", "High");
console.log(test1)
console.log(test2)
console.log(test3)
console.log(test4)