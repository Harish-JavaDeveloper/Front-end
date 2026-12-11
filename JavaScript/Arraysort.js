let products=["Mouse","Keyboard","Laptop"]
products.reverse()
console.log(products)

products.sort()
console.log(products)

products.sort().reverse()
console.log(products)
console.log("Practice:")

let product=["Monitor","Laptop","Keyboard","Mouse","GPU"];
let price=[15000, 500, 25000, 1200, 8000]
product.sort()
console.log(product)
product.sort().reverse()
console.log(product)

price.sort((a,b)=>a-b)
console.log(price)

price.sort((a,b)=>b-a)
console.log(price)
price.sort((a,b)=>a-b)
console.log(`Cheapest Price : ${price.slice(0,1)}`);
console.log(`Most Expensive price : ${price.slice(price.length-1,price.length)}`);
