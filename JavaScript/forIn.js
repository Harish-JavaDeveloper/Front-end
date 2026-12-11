let bug = {
    bugId: 101,
    title: "Payment Failure",
    severity: "High",
    priority: "P1",
    status: "Open",
    assignedTo: "Developer"
};

let counter =0;
let severity1;
for(let key in bug){
    console.log(`${key} : ${bug[key]}`)
   counter++
   if(bug[key]==="High"){
    severity1=true
   }
}
console.log(`Total roperty count : ${counter}`)
console.log(`High severity is exist : ${severity1}`)