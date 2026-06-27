console.log("jai shree ram")

// let a=10;

// console.log("console 1",a);
// function fn(){
//     let a=20;
//     console.log("console 2",a);
//     a++;
//     console.log("console 3",a);
// }
// fn();
// console.log("console 4",a);


// let a=10;
// console.log(a);

// if(true){
//     let a=20;
//     console.log(a)
// }
// console.log(a)

// <--what is bloclk --->block is a anything between two curley braces.
//function,loop,conditional;


// let a=10;
// console.log("console 1",a);
// function fn(){
//     let a=20;
//     console.log("console 2",a);
//     a++;
//     console.log("console 3",a);
//     if(a){
//         let a=30;
//         a++;
//         console.log("console 4",a);
//     }
//     console.log("console 5",a);
// }
// fn();
// console.log("console 6",a);



// for(let i=0;i<=100;i+=2){
//     console.log(i)
// }

{/* <script>
    function guessTheNumber() {
        const gameNumber = Math.floor(Math.random() * 100) + 1; // Random number between 1 and 100
        let guess = null;
        
        alert("Welcome to the Guess the Number game!\nI have chosen a number between 1 and 100. Try to guess it!");
        
        while (guess !== gameNumber) {
            guess = parseInt(prompt("Enter your guess:"), 10);
            
            if (isNaN(guess)) {
                alert("Please enter a valid number.");
            } else if (guess < gameNumber) {
                alert("Too low! Try again.");
            } else if (guess > gameNumber) {
                alert("Too high! Try again.");
            } else {
                alert(`Congratulations! You guessed the correct number: ${gameNumber}`);
                break;
            }
        }
    }
    
    guessTheNumber();
</script> */}


// let a=10;
// console.log("value in a global",a); 
// function outer(){
//  console.log("value in a in outer", a);

//     function inner(){
//         let a=20;
//         console.log("value of a in inner",a);
//     }
//     inner()
// }
// outer();

// console.log("value in a global",a)
    



let varName=10;
function a(){
    console.log("inside",varName);
}