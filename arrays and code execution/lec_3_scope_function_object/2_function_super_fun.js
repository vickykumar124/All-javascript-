console . log("function");

// let arr=[10,20,30];
// let arr2=arr;

// // let a=10;
// // let b=a;


// function fn(params){
//     console.log("hello params",params);
// }
// fn(20);
// fn("hello");
// fn(arr2);



// ***function heap me banta hai***//
/**
 * you can treat a function as a variable
 * ** */

// function fn(){
//     console.log("hello");
// }
// fn();
// console.log(fn);

function bigger(paramsFN){
    console.log("inside bigger");
    paramsFN();
}
function smaller(){
    console.log("i am smaller")
}
bigger(smaller);