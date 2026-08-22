// chapter FUNCTION

// answer1

// function displayDateTime() {
//     const now = new Date();
//     document.write(now);
// }

// displayDateTime();

// answer2

// function greetUser(firstName, lastName) {
//     var fullName = firstName + " " + lastName;
//     document.write("Hello, " + fullName + "!");
// }

// greetUser("Yousuf", "Rasheed");

// answer3

// function addNumbers() {
//     var num1 = Number(prompt("Enter first number:"));
//     var num2 = Number(prompt("Enter second number:"));

//     return num1 + num2;
// }

// document.write("Sum: " + addNumbers());

// answer4

// function calculator(num1, num2, operator) {
//     if (operator === "+") {
//         return num1 + num2;
//     } else if (operator === "-") {
//         return num1 - num2;
//     } else if (operator === "*") {
//         return num1 * num2;
//     } else if (operator === "/") {
//         return num1 / num2;
//     } else {
//         return "Invalid operator";
//     }
// }

// var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));
// var operator = prompt("Enter operator (+, -, *, /):");

// var result = calculator(num1, num2, operator);

// document.write("Result: " + result);

// answer5

// function square(num) {
//     return num * num;
// }

// var num = Number(prompt("Enter a number:"));
// document.write("Square: " + square(num));

// answer6

// function factorial(num) {
//     var result = 1;

//     for (var i = 1; i <= num; i++) {
//         result = result * i;
//     }

//     return result;
// }

// var num = Number(prompt("Enter a number:"));
// document.write("Factorial: " + factorial(num));

// // answer7

// function counting(start, end) {
//     for (var i = start; i <= end; i++) {
//         document.write(i + "<br>");
//     }
// }

// var start = Number(prompt("Enter start number:"));
// var end = Number(prompt("Enter end number:"));

// counting(start, end);

// answer8

// function calculateHypotenuse(base, perpendicular) {

//     function calculateSquare(num) {
//         return num * num;
//     }

//     var baseSquare = calculateSquare(base);
//     var perpendicularSquare = calculateSquare(perpendicular);

//     var hypotenuse = Math.sqrt(baseSquare + perpendicularSquare);

//     return hypotenuse;
// }

// var base = Number(prompt("Enter base:"));
// var perpendicular = Number(prompt("Enter perpendicular:"));

// document.write("Hypotenuse: " + calculateHypotenuse(base, perpendicular));

// answer9

// // i. Arguments as value
// function calculateArea(width, height) {
//     var area = width * height;
//     document.write("Area of rectangle: " + area);
// }

// calculateArea(10, 5);


// // ii. Arguments as variables
// var width = 10;
// var height = 5;

// function calculateArea2(width, height) {
//     var area = width * height;
//     document.write("<br>Area of rectangle: " + area);
// }

// calculateArea2(width, height);

// answer 10

// function checkPalindrome(str) {
//     var reverse = str.split("").reverse().join("");

//     if (str === reverse) {
//         document.write(str + " is a palindrome.");
//     } else {
//         document.write(str + " is not a palindrome.");
//     }
// }

// checkPalindrome("madam");

// answer11

// function titleCase(str) {
//     var words = str.split(" ");

//     for (var i = 0; i < words.length; i++) {
//         words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
//     }

//     return words.join(" ");
// }

// var string = "the quick brown fox";

// document.write(titleCase(string));

// answer12

// function findLongestWord(str) {
//     var words = str.split(" ");
//     var longestWord = "";

//     for (var i = 0; i < words.length; i++) {
//         if (words[i].length > longestWord.length) {
//             longestWord = words[i];
//         }
//     }

//     return longestWord;
// }

// var result = findLongestWord("Web Development Tutorial");
// document.write(result);

// answer13

// function countOccurrences(str, letter) {
//     var count = 0;

//     for (var i = 0; i < str.length; i++) {
//         if (str[i] === letter) {
//             count++;
//         }
//     }

//     return count;
// }

// var result = countOccurrences("JSResourceS.com", "o");

// document.write("Number of occurrences: " + result);

// // answer14

// function calcCircumference(radius) {
//     var circumference = 2 * Math.PI * radius;
//     document.write("The circumference is " + circumference);
// }

// function calcArea(radius) {
//     var area = Math.PI * radius * radius;
//     document.write("<br>The area is " + area);
// }

// var radius = 5;

// calcCircumference(radius);
// calcArea(radius);


// chapter FUNCTIONS, SWITCH
// STATEMENTS, WHILE... DO-
// WHILE LOOPS

// answer1


// function power(a, b) {
//     var result = 1;

//     for (var i = 1; i <= b; i++) {
//         result = result * a;
//     }

//     return result;
// }

// var a = 2;
// var b = 5;

// document.write("Answer: " + power(a, b));

// ANS TWO 

// function checkLeapYear(year) {
//     if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
//         return "Leap Year";
//     } else {
//         return "Not a Leap Year";
//     }
// }

// var year = +prompt("Enter a year:");

// document.write(checkLeapYear(year));

// ANS THREE 

// function calculateS(a, b, c) {
//     return (a + b + c) / 2;
// }

// function calculateArea(a, b, c) {
//     var S = calculateS(a, b, c);
//     var area = Math.sqrt(S * (S - a) * (S - b) * (S - c));
//     return area;
// }

// var a = +prompt("Enter side a:");
// var b = +prompt("Enter side b:");
// var c = +prompt("Enter side c:");

// document.write("Area of triangle = " + calculateArea(a, b, c));

// ANS FOUR 

// function average(marks1, marks2, marks3) {
//     return (marks1 + marks2 + marks3) / 3;
// }

// function percentage(marks1, marks2, marks3) {
//     var total = marks1 + marks2 + marks3;
//     return (total / 300) * 100;
// }

// function mainFunction() {
//     var marks1 = +prompt("Enter marks of Subject 1:");
//     var marks2 = +prompt("Enter marks of Subject 2:");
//     var marks3 = +prompt("Enter marks of Subject 3:");

//     var avg = average(marks1, marks2, marks3);
//     var percent = percentage(marks1, marks2, marks3);

//     document.write("Average Marks: " + avg + "<br>");
//     document.write("Percentage: " + percent + "%");
// }

// mainFunction();

// ANS FIVE 

// function myIndexOf(text, character) {
//     for (var i = 0; i < text.length; i++) {
//         if (text[i] === character) {
//             return i;
//         }
//     }

//     return -1;
// }

// var text = prompt("Enter a string:");
// var character = prompt("Enter a character:");

// var result = myIndexOf(text, character);

// document.write("Index of '" + character + "' is: " + result);

// ANS SIX 

// function removeVowels(sentence) {
//     var result = "";

//     for (var i = 0; i < sentence.length; i++) {
//         if (
//             sentence[i] !== "a" &&
//             sentence[i] !== "e" &&
//             sentence[i] !== "i" &&
//             sentence[i] !== "o" &&
//             sentence[i] !== "u" &&
//             sentence[i] !== "A" &&
//             sentence[i] !== "E" &&
//             sentence[i] !== "I" &&
//             sentence[i] !== "O" &&
//             sentence[i] !== "U"
//         ) {
//             result = result + sentence[i];
//         }
//     }

//     return result;
// }

// var sentence = prompt("Enter a sentence:");

// document.write("Sentence without vowels: " + removeVowels(sentence));


// ANS SEVEN 

// function countVowels(text) {
//     var count = 0;

//     for (var i = 0; i < text.length - 1; i++) {

//         var pair = text[i].toLowerCase() + text[i + 1].toLowerCase();

//         switch (pair) {
//             case "ae":
//             case "ai":
//             case "ao":
//             case "au":
//             case "ea":
//             case "ei":
//             case "eo":
//             case "eu":
//             case "ia":
//             case "ie":
//             case "io":
//             case "iu":
//             case "oa":
//             case "oe":
//             case "oi":
//             case "ou":
//             case "ua":
//             case "ue":
//             case "ui":
//             case "uo":
//                 document.write(pair + "<br>");
//                 count++;
//                 break;
//         }
//     }

//     document.write("Total occurrences: " + count);
// }

// var sentence = prompt("Enter a sentence:");

// countVowels(sentence);

// ANS EIGHT 

// function meter(km) {
//     return km * 1000;
// }

// function feet(km) {
//     return km * 3280.84;
// }

// function inches(km) {
//     return km * 39370.08;
// }

// function centimeters(km) {
//     return km * 100000;
// }

// var distance = +prompt("Enter distance between two cities in kilometers:");

// document.write("Distance in meters: " + meter(distance) + "<br>");
// document.write("Distance in feet: " + feet(distance) + "<br>");
// document.write("Distance in inches: " + inches(distance) + "<br>");
// document.write("Distance in centimeters: " + centimeters(distance));

// ANS NINE

// var hours = +prompt("Enter the number of hours worked:");

// if (hours > 40) {
//     var overtimeHours = hours - 40;
//     var overtimePay = overtimeHours * 12;

//     document.write("Overtime Pay: Rs. " + overtimePay);
// } else {
//     document.write("No overtime pay.");
// }

// ANS TEN 
// var amount = +prompt("Enter amount:");

// var notes100 = Math.floor(amount / 100);
// amount = amount % 100;

// var notes50 = Math.floor(amount / 50);
// amount = amount % 50;

// var notes10 = Math.floor(amount / 10);

// document.write("100 rupee notes: " + notes100 + "<br>");
// document.write("50 rupee notes: " + notes50 + "<br>");
// document.write("10 rupee notes: " + notes10);

// XXXXXXXXXXXXXXXXXXXXXCOMPLETE XXXXXXXXXXXXXXXXXXXXXXXXXX


// CHAPTER EVENTS 

// ANS THREE 
// function deleteRow(button) {
//     button.parentNode.parentNode.remove();
// }

// // ANS FOUR
// function changeImage() {
//     document.getElementById("myImage").src = "boot2.jpg";
// }

// function firstImage() {
//     document.getElementById("myImage").src = "boot.jpg";
// }

// // ANS FIVE 

// var count = 0;

// function increase() {
//     count++;
//     document.getElementById("counter").innerHTML = count;
// }

// function decrease() {
//     count--;
//     document.getElementById("counter").innerHTML = count;
// }