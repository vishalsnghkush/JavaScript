// reference date is jan 1 1970

const { comma } = require("postcss/lib/list")

//Date is an Object
let myDate= new Date() 
// this will make an instance of Date like an object
console.log(myDate)
console.log(myDate.toString())
console.log(myDate.toLocaleString())

let MyCreatedDate=new Date(2023,0,23)
console.log(MyCreatedDate.toDateString())

let myTimeStamp=Date.now()
console.log(myTimeStamp)
console.log(Date.now()/1000) // this will give sec