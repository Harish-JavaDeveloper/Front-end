let totalTestCases = 100;
let passedTestCases = 85;
let failedTestCases = 10;
let responseTime = 450;
let criticalBugs = 0;

const calculatePending=(total,passed,failed)=>{
    return (total-passed-failed)
}
const calculatePassPercentage=(total,pass)=>{
    return pass/total *100
}
const calculateFailPercentage=(total,fail)=>{
    return fail/total * 100
}
const validatePerformance=(responce)=>{
    if(responce<500){
        return true
    }
    else{
        return false
    }
}

const validateCriticalBugs=(critical)=>{
    if(critical===0){
        return true
    }
    else{
        return false
    }
}
const validateQuality=(percentage)=>{
    if(percentage>=90){
        return true
    }
    else{
        return false
    }
}
const validateRelease=(quality,performance,criticalbug)=>{
    if(quality && performance && criticalbug ){
        return "Release Approved"
    }
    else{
        return "release rejected"
    }
}

let pending=calculatePending(totalTestCases,passedTestCases,failedTestCases);
let pass=calculatePassPercentage(totalTestCases,passedTestCases);
let fail=calculateFailPercentage(totalTestCases,failedTestCases);
let performance=validatePerformance(responseTime);
let critical=validateCriticalBugs(criticalBugs);
let  quality=validateQuality(pass);
let release=validateRelease(quality,performance,critical);

console.log(`Total test case : ${totalTestCases}`);
console.log(`Passed Test case : ${passedTestCases}`)
console.log(`Failed test case : ${failedTestCases}`)
console.log(`Pending Test case : ${pending}`)
console.log(`Pass percentage : ${pass}%`)
console.log(`Fail percentage : ${fail}%`)
console.log(`Performance pass : ${performance}`)
console.log(`Critical valdation : ${critical}`)
console.log(`Release status : ${release}`)