let totalBugs = 50;
let projectName = "E-Commerce";
let status = "Open";


const bugReport=()=>{
    let fixed= 35
    let pending =totalBugs - fixed
    console.log(`Project name : ${projectName}`)
    console.log(`Total Bugs : ${totalBugs}`)
    console.log(`Fixed Bugs : ${fixed}`)
    console.log(`Pesnding bugs : ${pending}`)
    if(pending>0){
        let message="Bugs Still pending"
        console.log(message)
    }
    let status = "In progress"
    console.log(`Staus : ${status}`)

}

bugReport();
console.log(`Global variable status : ${status}`)
