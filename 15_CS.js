// 5 If else statement

let num = -10;
if (num >= 0) {
    console.log("Positive number");
} 
else {
    console.log("Negative number");
}

let age = 20;
if (age >= 18) {
    console.log("Eligible to vote");
}
else {
    console.log("Not eligible to vote");
}

let year = 2024;
if (year % 4 == 0) {
    console.log("Leap Year");
}
else {
    console.log("Not a Leap Year");
}
let temp = 35;
if (temp > 30) {
    console.log("It's Hot");
} 
else {
    console.log("It's Cool");
}

let password = "hello123";
if (password.length >= 8) {
    console.log("Strong Password");
} 
else {
    console.log("Password is too short");
}

//Else If

let marks = 75;

if (marks >= 90) {
    console.log("Grade A");
}
else if (marks >= 70) {
    console.log("Grade B");
} 
else if (marks >= 50) {
    console.log("Grade C");
} 
else {
    console.log("Fail");
}

let age = 15;

if (age >= 18) {
    console.log("Adult");
} 
else if (age >= 13) {
    console.log("Teenager");
}
else {
    console.log("Child");
}

let num = 0;

if (num > 0) {
    console.log("Positive");
} 
else if (num < 0) {
    console.log("Negative");
} 
else {
    console.log("Zero");
}

let day = 3;

if (day == 1) {
    console.log("Monday");
} 
else if (day == 2) {
    console.log("Tuesday");
} 
else if (day == 3) {
    console.log("Wednesday");
} 
else {
    console.log("Invalid Day");
}

let sal = prompt("Enter the salary");

if (sal >= 50000){
    console.log("High salary");
}
else if (sal <= 10000){
    console.log("Low salary");
    
}
else{
    console.log("Low salary");
    
}