let totalTestCases = 100;
let passedTestCases = 95;
let criticalBugs = 0;
let highBugs = 2;
let responseTime = 450;
let isBuildSuccessful = true;
let isServerDown = false;

let passPercentage=passedTestCases/totalTestCases * 100


console.log(`Minimum realease criteria : ${passPercentage >= 90 && criticalBugs === 0}`)
console.log(`Critical or High - priority bug exist : ${criticalBugs > 0 || highBugs >0}`)
console.log(`Server is available : ${!isServerDown}`)
console.log(`performance and buld validaton : ${responseTime<500 
    && isBuildSuccessful === true}`)
console.log(`All test are passed and no critical bugs : ${passPercentage === totalTestCases 
    && criticalBugs ===0}`)
console.log(`ready to release : ${passPercentage >=90 && criticalBugs===0 
    && (!isServerDown)}`)