// function and pervious are together


// "Even" if the number is even
// "Odd" if the number is odd

function evenOdd(num) {
    if (num % 2 === 0) 
        console.log("Even"); 
    else 
        console.log("Odd"); 
} 
let num = Number(prompt("enter number"));
evenOdd(num);

// P2: Calculate Square 
// Create a function square(n) that returns the square of a number.
function square(n) {
    console.log(`Square of ${n} is ${n * n}`);
}

let num = (prompt("Enter a number:"));
square(num);

// Create a function printTable(n) that prints the multiplication table of the number up to 10.  
function printTable(n) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${n} x ${i} = ${n * i}`);
    }
}

let num = (prompt("Enter a number:"));
printTable(num);
// Find the Maximum of Two Numbers
// Create a function findMax(a, b) that returns the larger of two numbers.
function findMax(a, b) {
    if (a > b) {
        console.log(`${a} is greater than ${b}`);
    } else if (b > a) {
        console.log(`${b} is greater than ${a}`);
    } else {
        console.log(`${a} and ${b} are equal`);
    }
}

let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));

findMax(num1, num2);
//Check if Number is Positive, Negative, or ZeroWrite a function checkNumber(num) that logs   
function checkNumber(num) {
       
    if (num > 0) {
        console.log(`${num} is Positive`);
    } else if (num < 0) {  
        console.log(`${num} is Negative`);
    } else {
        console.log(`${num} is Zero`);
    }
}    
let num1 = prompt("Enter a number:");
checkNumber(num1);





// P1: Print all even numbers from 1 to 10
console.log("P1: Even numbers from 1 to 10");
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// P2: Multiplication table
console.log("\nP2: Multiplication Table");
let num = Number(prompt("Enter a number"));
for (let i = 1; i <= 10; i++) {
    console.log(`${num} x ${i} = ${num * i}`);
}

// P3: Sum from a to b
console.log("\nP3: Sum from a to b");
let a = Number(prompt("Enter first number"));
let b = Number(prompt("Enter second number"));

if (a > b) {
    [a, b] = [b, a];
}

let sum = 0;
for (let i = a; i <= b; i++) {
    sum += i;
}
console.log("Sum = " + sum);

// P4: Print 10 to 1
console.log("\nP4: Numbers from 10 to 1");
for (let i = 10; i >= 1; i--) {
    console.log(i);
}

// P5: Square of a number
console.log("\nP5: Square of a number");
let squareNum = Number(prompt("Enter a number"));
console.log("Square = " + (squareNum * squareNum));

// P6: Count even and odd numbers
console.log("\nP6: Count Even and Odd");
let start = Number(prompt("Enter first number"));
let end = Number(prompt("Enter second number"));

if (start > end) {
    [start, end] = [end, start];
}

let even = 0;
let odd = 0;

for (let i = start; i <= end; i++) {
    if (i % 2 === 0) {
        even++;
    } else {
        odd++;
    }
}

console.log("Even = " + even);
console.log("Odd = " + odd);

// P7: Factorial
console.log("\nP7: Factorial");
let factNum = Number(prompt("Enter a number"));

if (factNum < 0) {
    console.log("Factorial is not defined for negative numbers.");
} else {
    let fact = 1;
    for (let i = 1; i <= factNum; i++) {
        fact *= i;
    }
    console.log("Factorial = " + fact);
}

// P8: Triangle of stars
console.log("\nP8: Triangle");
for (let i = 1; i <= 5; i++) {
    let stars = "";
    for (let j = 1; j <= i; j++) {
        stars += "*";
    }
    console.log(stars);
}

// P9: Prime numbers between two values
console.log("\nP9: Prime Numbers");
let primeStart = Number(prompt("Enter first number"));
let primeEnd = Number(prompt("Enter second number"));

if (primeStart > primeEnd) {
    [primeStart, primeEnd] = [primeEnd, primeStart];
}

for (let i = primeStart; i <= primeEnd; i++) {
    let prime = true;

    if (i < 2) {
        prime = false;
    }

    for (let j = 2; j <= Math.sqrt(i); j++) {
        if (i % j === 0) {
            prime = false;
            break;
        }
    }

    if (prime) {
        console.log(i);
    }
}

// P10: Odd numbers between two values
console.log("\nP10: Odd Numbers");
let oddStart = Number(prompt("Enter first number"));
let oddEnd = Number(prompt("Enter second number"));

if (oddStart > oddEnd) {
    [oddStart, oddEnd] = [oddEnd, oddStart];
}

for (let i = oddStart; i <= oddEnd; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}