// ======================================================
// 1. Check if a Number is Positive, Negative, or Zero
// ======================================================

let num = Number(prompt("Enter a number:"));

if (num > 0) {
    console.log("Positive");
} else if (num < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}

// ======================================================
// 2. Determine the Larger of Two Numbers
// ======================================================

let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));

if (num1 > num2) {
    console.log(num1 + " is larger");
} else if (num2 > num1) {
    console.log(num2 + " is larger");
} else {
    console.log("Both numbers are equal");
}

// ======================================================
// 3. Even or Odd
// ======================================================

let number = Number(prompt("Enter a number:"));

if (number % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}

// ======================================================
// 4. Age Group Identifier
// ======================================================

let age = Number(prompt("Enter your age:"));

if (age < 13) {
    console.log("Child");
} else if (age <= 19) {
    console.log("Teenager");
} else if (age <= 59) {
    console.log("Adult");
} else {
    console.log("Senior Citizen");
}

// ======================================================
// 5. Employee Bonus Calculator
// ======================================================

let salary = Number(prompt("Enter your salary:"));
let bonus = 0;

if (salary < 50000) {
    bonus = salary * 0.20;
} else if (salary <= 100000) {
    bonus = salary * 0.10;
} else {
    bonus = 0;
}

console.log("Your bonus is: $" + bonus.toFixed(2));

// ======================================================
// 6 & 7. Nested Condition for Discount
// ======================================================

let customerType = prompt("Enter customer type (member/non-member):").toLowerCase();
let purchase = Number(prompt("Enter purchase amount:"));
let discount = 0;

if (customerType === "member") {
    if (purchase < 100) {
        discount = purchase * 0.05;
    } else if (purchase <= 500) {
        discount = purchase * 0.10;
    } else {
        discount = purchase * 0.20;
    }
} else {
    if (purchase < 500) {
        discount = purchase * 0.02;
    } else {
        discount = purchase * 0.05;
    }
}

console.log("Discount: $" + discount.toFixed(2));
console.log("Final Price: $" + (purchase - discount).toFixed(2));

// ======================================================
// 8. Rock, Paper, Scissors Game
// ======================================================

let userChoice = prompt("Enter rock, paper, or scissors:").toLowerCase();

let choices = ["rock", "paper", "scissors"];
let computerChoice = choices[Math.floor(Math.random() * 3)];

console.log("You chose:", userChoice);
console.log("Computer chose:", computerChoice);

if (userChoice === computerChoice) {
    console.log("Result: It's a tie!");
} else if (
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "paper" && computerChoice === "rock") ||
    (userChoice === "scissors" && computerChoice === "paper")
) {
    console.log("Result: You win!");
} else {
    console.log("Result: Computer wins!");
}

// ======================================================
// 9. Traffic Signal Action (Ternary)
// ======================================================

let signal = prompt("Enter signal color:");

let action =
    signal === "Red" ? "Stop" :
    signal === "Yellow" ? "Get ready" :
    signal === "Green" ? "Go" :
    "Invalid signal";

console.log(action);

// ======================================================
// 10. Largest of Three Numbers (Nested Ternary)
// ======================================================

let a = Number(prompt("Enter first number:"));
let b = Number(prompt("Enter second number:"));
let c = Number(prompt("Enter third number:"));

let largest =
    (a >= b && a >= c) ? a :
    (b >= a && b >= c) ? b :
    c;

console.log("Largest number:", largest);

// ======================================================
// 11. Leap Year (Ternary)
// ======================================================

let year = Number(prompt("Enter year:"));

let leap =
    (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0))
    ? "Leap Year"
    : "Not a Leap Year";

console.log(leap);

// ======================================================
// 12. Validate User Input (Ternary)
// ======================================================

let input = prompt("Enter a number:");
let value = Number(input);

let result =
    isNaN(value) ? "Invalid input" :
    value > 0 ? "Positive number" :
    value === 0 ? "Zero" :
    "Negative number";

console.log(result);

// ======================================================
// 13. Password Validation (Ternary)
// ======================================================

let password = prompt("Enter password:");

let strength =
    password.length < 6 ? "Weak password" :
    password.length <= 10 ? "Moderate password" :
    "Strong password";

console.log(strength);

// ======================================================
// 14. Determine a Number Type (Ternary)
// ======================================================

let n = Number(prompt("Enter a number:"));

let type =
    (n % 2 === 0 && n % 3 === 0) ? "Divisible by both" :
    (n % 2 === 0) ? "Divisible by 2" :
    (n % 3 === 0) ? "Divisible by 3" :
    "Not divisible by 2 or 3";

console.log(type);

// ======================================================
// 15. Student Performance Evaluation (Ternary)
// ======================================================

let attendance = Number(prompt("Enter attendance percentage:"));
let marks = Number(prompt("Enter marks:"));

let performance =
    (attendance < 75 && marks < 40) ? "Fail due to both" :
    (attendance < 75) ? "Poor attendance" :
    (marks < 40) ? "Fail" :
    "Pass";

console.log(performance);