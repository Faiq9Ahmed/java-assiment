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
    console.log(num + " x " + i + " = " + (num * i));
}

// P3: Sum from a to b
console.log("\nP3: Sum from a to b");
let a = Number(prompt("Enter first number"));
let b = Number(prompt("Enter second number"));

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

let fact = 1;
for (let i = 1; i <= factNum; i++) {
    fact *= i;
}
console.log("Factorial = " + fact);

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

for (let i = primeStart; i <= primeEnd; i++) {
    let prime = true;

    if (i < 2) {
        prime = false;
    }

    for (let j = 2; j < i; j++) {
        if (i % j === 0) {
            prime = false;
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

for (let i = oddStart; i <= oddEnd; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}