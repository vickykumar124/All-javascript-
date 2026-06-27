// console.log("hello");


console.log("BEfore");
function a(){
    console.log("i am a");
}

function b(){
    console.log("i am b");
}
setTimeout(a,0);
console.log("After st 0sec call");
setTimeout(a,1000);
console.log("After st 1sec call");
setTimeout(b,2000);
console.log("After st 2sec call");
    console.log("After");


