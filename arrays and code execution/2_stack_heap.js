console.log("hello stack & heap")

// const arr=[10,20,40]
// arr.push(102);
// console.log("arr",arr);

// const varName=20;
// console.log("varName")


//  let arr=[20,13.45,33]
// let arr2=[43,,55,43,22]
// arr=arr2;
//  console.log("arr",arr)


//  let a= 10;
//  console.log(a);
//   function  fn() {
//     console.log("i am fn");
//     function inner() {
//         console.log("i am inner");
//         }
//         console.log("i am fn 2");
//         inner();
//         console.log(" i am fn 3");
//     }
//    fn();
//    console.log(a);


// let a = 10; // Correct variable declaration
// console.log(a); // Prints: 10

// function fn() {
//     console.log("I am fn");
    
//     function inner() {
//         console.log("I am inner");
//     }

//     console.log("I am fn 2");
//     inner();
//     console.log("I am fn 3");
// }

// fn();
// console.log(a); 

// let a=10;
// console.log(a);
// real();
// function real(){
//     console.log("i am rael ,always run me");
// }
// function real(){
//     console.log("i am real one ");
// }
// function real(){
//     console.log("you both are wasted")
// }
// real();
// console.log(a);

// console.log(window)


const regularUser ={
    email:"vicky@gmail.com",
    fullname:{
        usrerfullname:{
           firstname:"vicky",
           lastname:"kumar"
        }
    }
}
console.log(regularUser.fullname.usrerfullname)
