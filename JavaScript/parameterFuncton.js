function testReport(testid,testName,expectedResult,ActualResult){
    let test;
    if(expectedResult===ActualResult){
        test="Passed";
    }
    else{
        test="Failed";
    }
    console.log(`${testid} | ${testName} | ${test}`)
}

testReport(101, "Login", 200, 200);
testReport(102, "Registration", 201, 400);
testReport(103, "Search", 200, 200);
testReport(104, "Payment", 200, 500);