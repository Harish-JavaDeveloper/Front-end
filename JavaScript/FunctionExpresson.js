let totalTestCases = 100;
let passedTestCases = 92;
let criticalBugs = 0;
let responseTime = 350;
let isBuildSuccessful = true;

const calculatePercentage=function(total,pass){
    return (pass/total * 100)
}
const validateQualty=function(percentage){
    if(percentage >= 90){
        return true
    }
    else{
        return false
    }
}
const validatePerformance=function(responce){
    if(responce<500){
        return true
    }
    else{
        return false
    }
}

const validateCritcalBugs=function(criticalBug){
    if(criticalBug===0){
        return true
    }
    else{
        return false
    }
}

const validateRelease=function(quality,performance,criticalBug,isBuild){
    if(quality && performance && criticalBug && isBuild){
        return "Release Approve"
    }
    else{
        return "Release rejected"
    }
}

let percentage=calculatePercentage(totalTestCases,passedTestCases);
let quality = validateQualty(percentage);
let performance = validatePerformance(responseTime);
let criticalbug=validateCritcalBugs(criticalBugs);
let release = validateRelease(quality,performance,criticalbug,isBuildSuccessful);

console.log(`Pass Percentage : ${percentage}`)
console.log(`Quality Passed : ${quality}`)
console.log(`Performance Passed: ${performance}`)
console.log(`Critical Bug validaton: ${criticalbug}`)
console.log(`Build Success : ${isBuildSuccessful}`)
console.log(`Release Status : ${release}`)