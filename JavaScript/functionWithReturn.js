let totalTestCases = 100;
let passedTestCases = 95;
let criticalBugs = 0;
let responseTime = 450;
let isBuildSuccessful = true;

function calculatePercentage(total,passed){
    let passPercentage = passed/total * 100
    return passPercentage
}

function validateQuality(percentage){
    if(percentage >= 90){
        return true
    }
    else {
        return false
    }
}
function validatePerformance(responceTime){   
    if(responceTime<500){
        return true
    }
    else{
        return false
    }
}

function validateRelease(quality, performance, criticalBugs, isBuildSuccessful){
    if(quality && performance && criticalBugs === 0 && isBuildSuccessful){
        return "Release Approved"
    }
    else{
        return "Release Rejected"
    }

}


let percentage = calculatePercentage(totalTestCases, passedTestCases)
let quality=validateQuality(percentage)
let performance = validatePerformance(responseTime)
let release= validateRelease(
    quality,performance, criticalBugs,isBuildSuccessful)

console.log(`Pass percentage : ${percentage}`)
console.log(`Quality Passed : ${quality}`)
console.log(`performance passed : ${performance}`)
console.log(`Crical Bugs : ${criticalBugs}`)
console.log(`Build Success : ${isBuildSuccessful}`)
console.log(`Release status : ${release}`)