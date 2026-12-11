let attempt = 0
let maxAttempt=3

do{
    attempt++
    maxAttempt--
    console.log(`OTP Attempt : ${attempt} | Remaning attempt : ${maxAttempt}`)  
}while(attempt<3)

console.log("Maximum attempt reached")