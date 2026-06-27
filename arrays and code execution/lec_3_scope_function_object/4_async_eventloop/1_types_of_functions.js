console.log("types of function");

//  1.function ->function statment

// function fn (a){
//     console.log("i am fn",a);
//     return 10;
// }
// const rval=fn("hello");
// console.log("rval",rval);


// 2.function expression

// const add=function(a,b){
//     return a+b;
// }
// console.log(4,7)

// const refFunction=function(){
//     console.log("i am function");
// }
//  refFunction();

// 3.    arrow function 
// const arrFunction=()=>{
//     console.log("i mam arr function")
//     }
//      arrFunction();

// 4.IIFE ->immediately invoked function expression
  
(function(helloparam){
    console.log("i am IIFE",helloparam);
}) ("helloparam ");
