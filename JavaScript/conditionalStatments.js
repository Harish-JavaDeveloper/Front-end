let totalTestCases = 100;
let passedTestCases = 85;
let failedTestCases = 10;
let criticalBugs = 0;
let responseTime = 450;
let isBuildSuccessful = true;

let passPercentage= passedTestCases/totalTestCases * 100;

console.log("Pass percentage : "+passPercentage)
if(passPercentage === 100 ){
    console.log("Excellent");
}
else if(passPercentage >= 80){
    console.log("Good")
}
else {
    console.log("Need Improvement")
}

if(criticalBugs>0){
    console.log("Release Blocked")
}
else {
    console.log("No crtical Bugs")
}

if(responseTime <= 500){
    console.log("Performance Passed")
}
else{
    console.log("Performance Failed")
}

if(passPercentage >= 80 && criticalBugs ===0 && isBuildSuccessful == true){
    console.log("Release approved")
}
else{
    console.log("Release Rejected")
}