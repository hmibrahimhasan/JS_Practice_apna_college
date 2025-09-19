document.getElementById("Head").innerHTML = "Hello JavaScript!";
document.getElementById("Head").style.color = "navy";

// function vowelCheacker(input) {

//     let vowels = "aeiouAEIOU";
//     let count = 0;
//     for (let letter of input) {
//         if (vowels.includes(letter)) {
//             count++;
//         }  
//     }
// alert("Number of vowels: " + count);
// }
// let input = prompt("Enter a word");
// vowelCheacker(input);

//same work doing with arrow function

// const vowelCheacker2 = (input) => {

//     let vowels = "aeiouAEIOU";
//     let count = 0;
//     for (let letter of input) {
//         if (vowels.includes(letter)) {
//             count++;
//         }   
//     }
//     alert("Number of vowels: " + count);
// }  

// let input = prompt("Enter a word");
// vowelCheacker2(input);

// Qs. For a give array of numbers, print the square of each value using the forEach loop.

let arr = [1, 2, 3, 4];

arr.forEach((num)=>{
    console.log(num*num);
});

//Another way

let arr2 = [1, 2, 3, 4]
let calculator = (num)=>{
    console.log(num*num);
}

arr2.forEach(calculator);

// Some more mathods like:- map, filter, reduce


// Qs. We are given array of marks of students, Filter out of the marks of student that scored 90.

// let marks = [93, 98, 90, 89, 52]

// let plusMarks = marks.filter((val) => {
//     return val > 90}
// )
// console.log(plusMarks);

//Qs. Take a number n as input form user. Create an array of nmbers from 1 to n. 
// Use the reduce method to calculate sum of all numbers in the array.
// Use the reduce method to calculate product (factorial) of all numbers in the array.

// let n = prompt("Enter a number: ");

// let arr5 = [];
// for (let index = 1; index <= n; index++) {
//     arr5 [index - 1] = index;
// }
// console.log(arr5);

// let sum = arr5.reduce((result, current) => {
//     return result + current;
// })
// console.log("The sum is: ", sum);

// let factorial = arr5.reduce ((result , current)=> {
//     return result * current;
// })

// console.log("The factorial is: ", factorial);


// Table of Numebrs

let table = number (prompt("Enter a number: "));

for (let index = 1; index <= 10; index++) {
    let result = table * index;
    console.log(table, "x", index, "=", result);
}

