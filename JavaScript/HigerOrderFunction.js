let expectedStatus = 200;
let actualStatus = 200;
let responseTime = 450;
let maximumTime = 500;
let criticalBugs = 0;
let passedPercentage = 95;

const validateStatus=(testName,expect,actual)=>{
    let status = expect===actual ? "Passed" : "Failed";
    console.log(`${testName} : ${status}`)
}

const validatePerformance= (testName,response,max)=>{
    let performnce = response <max ? "Pass" : "Failed";
    console.log(`${testName} :${performnce}`)
}

const valdateCriticalBug =(testName,criticalBug,count)=>{
    let critical = criticalBug === count ? "Pass" : "Failed";
    console.log(`${testName} : ${critical}`)
}

const validatePassPercentage=(testName,passed,RequiredPercent)=>{
    let percentage = passed >= RequiredPercent ? "Passed" : "Failed"
    console.log(`${testName} : ${percentage}`)
}

const executeValidation = (testName,value1,value2,validator)=>{
    return validator(testName,value1,value2)
}

executeValidation("Status Validation",expectedStatus,
    actualStatus,validateStatus);
executeValidation("Performance Validation",responseTime,
    maximumTime,validatePerformance);
executeValidation("Critical Bug Validation",criticalBugs,0,valdateCriticalBug)
executeValidation("Quality Validation",passedPercentage,90,validatePassPercentage)