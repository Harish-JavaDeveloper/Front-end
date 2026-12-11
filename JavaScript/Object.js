let bug={
bugId : 101,
title : "Login button Not Working",
Severity : "High",
status : "Open"
};

console.log(bug)
console.log(`Bug ID: ${bug.bugId}`)
console.log(`Severity : ${bug["Severity"]}`)

bug.status="Fixed"
bug.priority="P1"
delete bug.Severity
console.log(bug)
console.log(typeof bug)