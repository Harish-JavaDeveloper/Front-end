let products=["laptop","mouse","keyboard"]
console.log(products.includes("mouse"));
console.log(products.includes("monitor"));

console.log(products.includes("Mouse"));

console.log(products.indexOf("mouse"));
console.log(products.indexOf("laptop"));
console.log(products.indexOf("GPU"));


let testcase=["Login","Registeration","Search","Payment","Logout"];
console.log(`Check whether payment is exist : ${testcase.includes("Payment")}`);
console.log(`check whether admin logn is exist : ${testcase.includes("Admin Login")}`);
console.log(`findng index of search : ${testcase.indexOf("Search")}`);
console.log(`finding index of Logout : ${testcase.indexOf("Logout")}`);
console.log(`finding index of Dashboard : ${testcase.indexOf("Dashboard")}`)

