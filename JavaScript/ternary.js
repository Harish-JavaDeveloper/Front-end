let totalTestCases = 100;
let passedTestCases = 90;
let criticalBugs = 0;
let responseTime = 450;
let isBuildSuccessful = true;

let passPercentage= passedTestCases/totalTestCases * 100
let quality = (passPercentage>=90) ? "Qualty Passed" : "Quality Failed"
let critcal=criticalBugs===0? "No critical bugs" : "Crtical bugs exist"
let performance1= responseTime<=500 ? "Performance Passed": "Performance Failed"
let build= isBuildSuccessful ? "Build Success" : "Buld failed"
let release =(
    passPercentage >= 90 &&
    criticalBugs === 0 &&
    responseTime < 500 &&
    isBuildSuccessful
) ? "release approved" : "Release rejected"

console.log(passPercentage)
console.log(`website quality : ${quality}`)
console.log(`Critcal issue count : ${critcal}`)
console.log(`Performance : ${performance1}`)
console.log(`Build staus : ${build}`)
console.log(`Realese Status : ${release}`)