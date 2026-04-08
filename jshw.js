// function fizzBuzz(n){
//     for(let i=0; i<=n; i++ ){
//         if(i%3 === 0 && i%5 === 0)  {
//             console.log("FizzBuzz")
//         }else if(i%5 === 0){
//             console.log("Buzz")
//         }else if(i%3 === 0){
//             console.log("Fizz")
//         }else{
//             console.log(i)
//         }
//     }

// }
// fizzBuzz(15);


// let Word = (str)=>{
//     let count =0;
//     let Words = "aeiouAEIOU";  
//     for(let char of str){
//         if(Words.includes(char)){
//             count++;
//         }

//     }return count;
// }
// console.log(Word("Amitaya"))


// function Calculator(n){
//     return n*n;
// }
// console.log("the square number is:" + Calculator(3))

// function Ctof(C){
//     let f =C*9/5+32;
//     return f;
// }
// console.log(Ctof(24))

// function Largest(n1, n2, n3){
//      if(n1>=n2 && n1>=n3){
//         return n1;
//      }else if(n2 >= n1 && n2 >= n3){
//         return n2;
//      }else{
//         return n3;
//      }
// }
// console.log("the largest numer is : " + Largest(1,2,3))

// function Sum(n){
//     let total =0;
//     for(i=0; i<=n; i++){
//         total += i;
//     }
//     return total;
// }
// console.log("the sum of the total numer is: " + Sum(3))

function length(L){
    let count = 0;
    for(let char of L){
        count++;
    }
    return count;
}
let word = "hello how are you";
console.log(length(word))