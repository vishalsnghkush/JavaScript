// all the premitive valus like number,boolean bigint,string 
// are premitive if we create a copy them then i got the change into new ones not in origional one
// whereas in case of Object / or non premitive condition the changes occurs
// in the orignial onee



// stack ke andar copy milta hai 
// heap me reference pass hota hai

let Values="Vishal"
let NewValues=Values
NewValues="Aaru"
console.log(Values)
console.log(NewValues)

let UserOne={
    email: "Vishal@",
    upi: "vishal@upi"
}
let UserTwo=UserOne
UserTwo.email="Aaru"
 // this will go to the heap and the value of email changes acctually
console.log(UserOne)
