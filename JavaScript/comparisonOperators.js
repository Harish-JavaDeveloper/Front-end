let expectedStatus = 200;
let actualStatus = "200";
let responseTime = 450;
let maximumTime = 500;
let totalTestCases = 100;
let passedTestCases = 85;
let minimumPassPercentage = 80;
let passPercentage =passedTestCases/totalTestCases * 100
console.log(`expected is equl to actual with loose euality : ${expectedStatus==actualStatus}`)
console.log(`expected is equl to actual with strict euality : ${expectedStatus===actualStatus}`)
console.log(`expected unequal to actual with strict uneuality : ${expectedStatus !== actualStatus}`)
console.log(`check whether response time is lower than max time : ${maximumTime > responseTime}`)
console.log(`check whether response time exceeds max time : ${maximumTime < responseTime}`)
console.log(`Pass percntage : ${passPercentage}`)
console.log(`check whether pass percentage is greater than minimum Pass Percentage: ${passPercentage>=minimumPassPercentage}`)
console.log(`Check whether all test cases have passed : ${passedTestCases==totalTestCases}`)