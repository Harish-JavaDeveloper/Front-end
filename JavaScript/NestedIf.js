let pin = 1234;
let enteredPin = 1234;
let balance = 10000;
let withdrawalAmount = 3000;

if(enteredPin === pin){
    if(withdrawalAmount <= balance){
        console.log("Withdrawal success.")
        console.log(`balance : ${balance-withdrawalAmount}`)
    }
    else{
        console.log("Insufficient Balance")
    }
}
else{
    console.log("ncorrect PIN")
}