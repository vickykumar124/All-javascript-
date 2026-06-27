console.log("object");

const mySym =Symbol("key1");
// const mySym =Symbol("key2");

const  jsUSer = {
   Name:"vicky kumar",
   FullName: "vicky kumar rabada",
// <--[]inside the bracket mysym  is used for the right syntax.
//    [mySym]:"myky1",  *this syntax cna br asked in interview**
     mySym:"myky1",
//    mySym:"myky2",

   age: 99,
   email: "rabada@gmail.com",
   isLoggedIn:false,
   lastLoggedIndays:["sunday","monday","tuesday"]
}

console.log(jsUSer.email);
console.log(jsUSer.isLoggedIn);
console.log(jsUSer.age);
console.log(jsUSer.FullName);
console.log(jsUSer.lastLoggedIndays);
console.log(jsUSer.Name);
// console.log(typeof jsUSer.mySym)
console.log(jsUSer[mySym]);


// jsUSer.email = "vicky@chatgpr.com"
// // console.log(jsUSer)

// Object.freeze("jsuser")
// jsUSer.email = "vicky@microsoft.com"
// // console.log(jsUSer);



jsUSer.greeting=function(){
    console.log("hello js user");
}
console.log(jsUSer.greeting());

jsUSer.greetingTwo = function(){
    console.log(`hello js user, ${this.lastLoggedIndays}`)
    // <here we are using backtick  which is under the esc key>
}
console.log(jsUSer.greeting());
console.log(jsUSer.greetingTwo());