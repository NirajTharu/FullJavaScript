// console.log(`Hello`);
// console.log(`I like Pizza`);

// const { use } = require("react");

// const { use } = require("react");

// This is alert
// window.alert(`This is an alert`);
// window.alert(`I like pizza`);

/*This is multiline comment*/

// document.getElementById("myH1").textContent = `Hello`;
// document.getElementById("myP").textContent = `I like You`;

// --------    Variables in js    --------
// Containers that stores values are variables.

// 1. Declaration:let x;
// 2. Assignment x = 100;

// ----  Number data type  ----
// let x;
// let y;
// x = 100;
// let price = 100;
// let age = 23;
// console.log(x);
// console.log(`The value of x is ${x}.`);
// console.log(`The average age is ${age}.`);
// console.log(`The price of the product is $ ${price}`);

// To check out the data type of the given varable

// ----  String data type  ----
// You can declare string with the (" ",' ' & ` `);

// let productName = `chopstick`;
// console.log(typeof productName);
// console.log(`The name of the product is ${productName}`);

// let favGame = `football`;
// console.log(typeof favGame);
// console.log(`Your fav. game name is ${favGame}`);

// ----  Boolean data type  ----
// let onLine = true;
// let forSale = false;
// let isStudent = true;
// console.log(typeof onLine, typeof forSale);
// console.log(`Niraj is student ${isStudent}`);
// console.log(`The persion is ${onLine}`);
// console.log(`The product is for sale ${forSale}`);

// let fullName = `Niraj Kumar chaudhary`;
// let age = 22;
// let student = true;

// document.getElementById("p1").textContent = `Your full name is ${fullName}`;
// document.getElementById("p2").textContent = `You are ${age} years old.`;
// document.getElementById("p3").textContent = `Enrolled: ${student}`;

// --------    Operators in js    ---------
// Arithematic Operators = operands(values, variables, etc)
// Operators = +, -, *, /
// Expression : x + y = 10;

// let totalStudents = 28;

// // ----  Addition Operator (+)  ----
// totalStudents = totalStudents + 1;
// console.log(`The total number of students in our class is ${totalStudents}.`);

// //  ----  Subtraction Operator (-) ----
// totalStudents = totalStudents - 1;
// console.log(`Total student after subtraction is ${totalStudents}.`);

// //  ---- Multiplication Operator (*) ----
// totalStudents = totalStudents * 2;
// console.log(`Total Students after multiplying by 2 is ${totalStudents}.`);

// // ----  Division Operator (/)  ----
// totalStudents = totalStudents / 2;
// console.log(
//   `Total Students after dividing them in to two groups is ${totalStudents}.`,
// );

// // ----  Exponent Operator (**)  ----
// totalStudents = totalStudents ** 2;
// console.log(`After exponent of the student the value is ${totalStudents}`);

// // ----  Modulous Operator (%)  ----
// totalStudents = totalStudents % 2;
// console.log(`The remainder is ${totalStudents}.`);

// // ----  Augumented Assignment Operator  ----
// // For the short Hand for the above expression
// // (This means we are adding the + 2 students in the total students)
// totalStudents += 2;
// console.log(`The total student is ${totalStudents}.`);

// // ----  In the same way others can be written in as follows:  ----
// // totalStudents -= 2;
// // totalStudents *= 2;
// // totalStudents /= 2;
// // totalStudents %= 2;
// // totalStudents **= 2;

// //  ----  Increment Operator  ----
// totalStudents++;
// console.log(totalStudents);

// //  ----  Decrement Operator  ----
// totalStudents--;
// console.log(totalStudents);

// ----  Operator Precedence  ----
/* 
1. parenthesis () 
2. exponents 
3. multiplication, division & modulo 
4. addition and subtraction
*/

// let result = 1 + 22 * 3 - 2 ** 3 - 3;
// console.log(result);

// let result1 = (12 % 5) + 8 / 2;
// console.log(result1);

// let result3 = 6 / 2 ** (2 + 5);
// console.log(result3);

// ----  Ways to accept the user Input  ----
// ---- EASY WAY = window prompt
// ---  PROFESSIONAL WAY =  HTML textbox

// EASY WAY
// let username;
// username = window.prompt(`What's your username?`);
// console.log(username);
// OR You can directly assign the username
// let username = window.prompt(`What's your username?`);

// Professional Way
// let username;
// document.getElementById("mySubmit").onclick = function () {
//   username = document.getElementById("myText").value;
//   document.getElementById("firstText").textContent = `Hello ${username}`;
//   console.log(username);
// };

//  Type conversion = change the datatype of a value to another(string, numbers, booleans)
// ----  String to Number  ----
// Here the input data is of String datatype

// let age = window.prompt(`How old are you?`);
// age += 1;
// console.log(age, typeof age);
// // so to change it to number
// age = Number(age);
// age += 5;
// console.log(age, typeof age);

// ----  Constants  ----
// const = variables that can't be changed once assigned
//  For the area of a circle
// const PI = 3.14159;
// let radius;
// let circumference;

// document.getElementById("mysubmit1").onclick = function () {
//   radius = document.getElementById("text").value;
//   radius = Number(radius);
//   circumference = 2 * PI * radius;
//   document.getElementById("myH3").textContent = circumference + " cm";
// };

// =====  COUNTER PROGRAM  ====

// const incbtn = document.getElementById("incbtn");
// const decbtn = document.getElementById("decbtn");
// const resetbtn = document.getElementById("resetbtn");
// const count = document.getElementById("count");
// let intialValue = 0;
// incbtn.onclick = function () {
//   intialValue++;
//   count.textContent = intialValue;
// };
// decbtn.onclick = function () {
//   intialValue--;
//   count.textContent = intialValue;
// };
// resetbtn.onclick = function () {
//   intialValue = 0;
//   count.textContent = intialValue;
// };

// =====  MATH  =====
// Math = a built in object that provides a collection of properties and methods
// let x = 3.21;
// let y = 2;
// let yy = 33;
// let z;

// z = Math.round(x);
// z = Math.floor(x);
// z = Math.ceil(x);
// z = Math.trunc(x);
// z = Math.pow(x, y);
// z = Math.sqrt(10);
// z = Math.log(x);
// z = Math.sin(x);
// z = Math.cos(x);
// z = Math.tan(x);
// z = Math.abs(x);
// z = Math.sign(x);
// let max = Math.max(x, y, yy);
// let min = Math.min(x, y, yy);

// console.log(z);
// console.log(max);
// console.log(min);

// =====  RandomNumberGenerator =====
// For the random number from 1 to 6 in console of the browser
// let randomNumber = Math.floor(Math.random() * 6) + 1;
// console.log(randomNumber);

// In the webpage

// const RandButton = document.getElementById("RandButton");
// const myLabel1 = document.getElementById("myLabel1");
// const myLabel2 = document.getElementById("myLabel2");
// const myLabel3 = document.getElementById("myLabel3");
// const min = 1;
// const max = 6;
// let randomNumber1;
// let randomNumber2;
// let randomNumber3;

// RandButton.onclick = function () {
//   randomNumber1 = Math.floor(Math.random() * max) + min;
//   randomNumber2 = Math.floor(Math.random() * max) + min;
//   randomNumber3 = Math.floor(Math.random() * max) + min;
//   myLabel1.textContent = randomNumber1;
//   myLabel2.textContent = randomNumber2;
//   myLabel3.textContent = randomNumber3;
// };

// ===== IF STATEMENTS =====
//IF-STATEMENTS if the condition is true, execute some code if not true then do something else

// let age = 25;
// if (age >= 18) {
//   console.log(`You are old enouth to enter this website.`);
// } else {
//   console.log(`You must be 18 years old to enter this website.`);
// }

// let time = 9;
// if (time < 12) {
//   console.log(`Good Morning!`);
// } else {
//   console.log(`Good afternoon!`);
// }

// ====== IF-STATEMENTS with boolean variables =====
// let isstudent = ture;
// if (isstudent) {
//   console.log(`You are a student!`);
// } else {
//   console.log(`You are not a student!`);
// }

// let age = 2;
// let haslicense = true;
// if (age >= 16) {
//   console.log(`You are old enough to deive!`);
//   if (haslicense) {
//     console.log(`You have your license! `);
//   } else {
//     console.log(`You don't have license!`);
//   }
// } else {
//   console.log(`You must be 16 years old to have driving license!`);
// }

// ====  ELSE-IF Statements  ====
// const mytext = document.getElementById("mytext");
// const mySubmit11 = document.getElementById("mySubmit11");
// const resultElement = document.getElementById("resultElement");
// let age;

// mySubmit11.onclick = function () {
//   age = mytext.value;
//   age = Number(age);

//   if (age >= 100) {
//     resultElement.textContent = `You are old enough to enter this website.`;
//   } else if (age == 0) {
//     resultElement.textContent = `You can't enter you are newborn.`;
//   } else if (age < 0) {
//     resultElement.textContent = `Your age can't be below 0.`;
//   } else if (age >= 18) {
//     resultElement.textContent = `You can enter this website.`;
//   } else if (age >= 100) {
//     resultElement.textContent = `You are TOO OLD to enter this website.`;
//   } else {
//     resultElement.textContent = `You must be 18+ years old to enter this website.`;
//   }
// };

// =====  Checked property  =====
// .checked -> property that determain the checked state of an HTML checkbox or radio buttion element

// const myCheckBox = document.getElementById("myCheckBox");
// const visaBtn = document.getElementById("visaBtn");
// const masterBtn = document.getElementById("masterBtn");
// const eSewaBtn = document.getElementById("eSewaBtn");
// const mySubmit111 = document.getElementById("mySubmit111");

// const subResult = document.getElementById("subResult");
// const paymentResult = document.getElementById("paymentResult");

// mySubmit111.onclick = function () {
//   if (myCheckBox.checked) {
//     subResult.textContent = `You are subscribed.`;
//   } else {
//     subResult.textContent = `You are not subscribed.`;
//   }
//   if (visaBtn.checked) {
//     paymentResult.textContent = `You are paying with visa.`;
//   } else if (masterBtn.checked) {
//     paymentResult.textContent = `You are paying with master card.`;
//   } else if (eSewaBtn.checked) {
//     paymentResult.textContent = `You are paying with e-Sewa. `;
//   } else {
//     paymentResult.textContent = `You must select a payment type.`;
//   }
// };

//  ==== Ternary Operator ====
/* Ternary Operator -> a shortcut to if{} else{} statements helps to assign a variable based on a condition.
condition ? codeifTrue : codeIfFalse;
*/
// let age = 99;
// let message = age >= 18 ? "You are an adult." : "You are a minor.";
// console.log(message);

// let time = 16;
// let greeting = time > 12 ? `Good AfterNoon!` : `Good Morning!`;
// console.log(greeting);

// let isStudent = true;
// let verifyMessage = isStudent
//   ? `You can enter this college!`
//   : `You can not enter the college!`;
// console.log(verifyMessage);

// let parchaseAmount = 109;
// let isgrater =
//   parchaseAmount >= 100 ? `You will get cashback!` : "Visit Again!";
// console.log(isgrater);

// let total = 100;
// let isTotal = total >= 100 ? 10 : 0;
// console.log(`Your total is ${total - total * (isTotal / 100)}`);

// =====   SWITCH   =====
// switch can be the efficient replacement of many else if statements
// let day = 7;

// switch (day) {
//   case 1:
//     console.log("It is Sunday!");
//     break;
//   case 2:
//     console.log(`It is Monday!`);
//     break;
//   case 3:
//     console.log(`It is Tuesday!`);
//     break;
//   case 4:
//     console.log(`It is Wednesday!`);
//     break;
//   case 5:
//     console.log(`It is Thrusday!`);
//     break;
//   case 6:
//     console.log(`It is Friday!`);
//     break;
//   case 7:
//     console.log(`It is Satarday!`);
//   default:
//     console.log(`${day} is not a day!`);
// }

//   ======  2nd Example   ======

// let testScore = 9;
// let letterGrade;
// switch (true) {
//   case testScore >= 90:
//     letterGrade = `A`;
//     break;
//   case testScore >= 80:
//     letterGrade = `B`;
//   case testScore >= 70:
//     letterGrade = `C`;
//   case testScore >= 60:
//     letterGrade = `D`;
//   default:
//     letterGrade = `F`;
// }
// console.log(letterGrade);

// ======    string Method    =====
// string method = allows you to manupulate and work with text(strings)

// Funtions:
// -----> to access a funtion first use the variable which stores the string and the '.' sign and then functions name.
// like StringVar.charAt('index which you want to find');
// the index starts with 0.

// charAt(): To find out what character is at a location
// indexOf(): To find out the index of first occuracnce of the character
// lastIndexOf(): To find out the index of last occuracne of the character
// trim(): To trim out the not wanted one like white space.
// toUpperCase(): To convert the strin in to upper case
// toLowerCase(): To convert the strin in to lower case
// startsWith(): To find out whether the string stats with or not and the result is in the boolen form
// endsWith(): To find out wheter the string ends with or not and the result is in the boolean form
// includes(): To find out the string contains the value you want to find
// replaceAll(): To replace the given string's character with any other one
// padStart(): To make the given string of desired length by adding any other character at the strting in the beginning of the string.
// padEnd(): To make the given string of desired length by adding any other character  at the string in then end of the string.

// repeat(3): To repeat the string as much time you want.
// 3 represents the number of time it will repeat.

// variable Name then '.' and name of the
// length : To find out the lenght of the given string

// let userName = `                 Niraj Chaudhary`;

// console.log(userName.charAt(1));
// console.log(userName.indexOf("C"));
// console.log(userName.lastIndexOf("r"));
// console.log(userName.length);
// console.log(userName.trim());
// console.log(userName.toUpperCase());
// console.log(userName.toLowerCase());
// console.log(userName.repeat(3));
// console.log(userName.startsWith(" "));
// console.log(userName.endsWith(" "));
// console.log(userName.includes(" "));
// console.log(userName.replaceAll(" ", ""));

// let phoneNumber = `123-456-7890`;
// phoneNumber = phoneNumber.replaceAll("-", "");
// console.log(phoneNumber);

// console.log(phoneNumber.padStart("16", "g"));
// console.log(phoneNumber.padEnd("33", "h"));

// =====     String Slicing    =====
// string slicing => creating a substring from the partition of another string
// string.slice(start, end);

// const fullName = "Niraj Kumar Chaudhary";
// let firstName = fullName.slice(0, 4);
// console.log(firstName);
// let middleName = fullName.slice(6, 11);
// console.log(middleName);
// let lastName = fullName.slice(12);
// console.log(lastName);

// let lastCharOfName = fullName.slice(-1);
// console.log(lastCharOfName);
// let lastTwoCharacterOfName = fullName.slice(-2);
// console.log(lastTwoCharacterOfName);
// // And so on

// // To find out the first name with the help of the space " "
// let FirstName = fullName.slice(0, fullName.indexOf(" "));
// console.log(FirstName);
// let MiddleName = fullName.slice(
//   fullName.indexOf(" ") + 1,
//   fullName.lastIndexOf(" "),
// );
// console.log(MiddleName);
// // Adding 1 to ignore the space
// let LastName = fullName.slice(fullName.indexOf(" ") + 1);
// console.log(LastName);

// const email = "niraj1@gmail.com";
// let username = email.slice(0, email.indexOf("@"));
// let extension = email.slice(email.indexOf("@") + 1);
// console.log(username);
// console.log(extension);

// ====  Method Chaining  =====
// Method Chaining => Calling one method after another in one continious line of code

// let userName = window.prompt("Enter your username:");

// =====   without Method Chaining   =====

// userName = userName.trim();
// let firstChar = userName.charAt(0);
// firstChar = firstChar.toUpperCase();

// let extraChar = userName.slice(1);
// extraChar = extraChar.toLowerCase();

// userName = firstChar + extraChar;
// console.log(userName);

// =====   With Method Chaining  =====
// userName =
//   userName.trim().charAt(0).toUpperCase() +
//   userName.trim().slice(1).toLowerCase();
// console.log(userName);

// ====  Logical Operaters  ====
// logical Operators = used to combine or manupulate boolean values(true or false)
//  AND = &&  => For this both the conditions should be ture.
//  OR = ||   => For this if one condition is true then
// NOT = !  => This will k

// const temp = 0;
// if (temp > 0 && temp <= 30) {
//   console.log("The weather is GOOD.");
// } else {
//   console.log("The weather is BAD.");
// }

// const isCold = true;
// if (!isCold) {
//   console.log("Today is cold!");
// } else {
//   console.log("It is not cold!");
// }

// =====   Other Operators  ====

// 1. =   Assignment Operator:
// 2. ==  Comparision Operator: compares if values are equal
// 3. === Strict equality Operator: compares if values & datatypes are equal
// 4. !=  inequality Operator: (This doesn't check the datatype)
// 5. !== strict inequality oprator: (This check both the datatype and values)

// const PI = 3.14;
// if (PI === "3.14") {
//   console.log("This is PI.");
// } else {
//   console.log("This is not PI.");
// }

//            ================= LOOPS ======================
// =====  While Loop  ====
// while Loop: Repeat some code WHILE some condition is true
// let usernaeme = "";
// while (usernaeme === "" || usernaeme === null) {
//   usernaeme = window.prompt(`Enter the username:`);
// }
// console.log(`Hello ${usernaeme}`);

// let loggdedIn = false;
// let userName;
// let password;

// while (!loggdedIn) {
//   userName = window.prompt(`Enter your username!:`);
//   password = window.prompt(`Enter your password`);
//   if (userName === "niraj" && password === "mypassword") {
//     loggdedIn = true;
//     console.log(`You are logged In!`);
//   } else {
//     console.log(`Invalid credientials! please try again`);
//   }
// }

// Do While loop
// do {
//   userName = window.prompt(`Enter your username!:`);
//   password = window.prompt(`Enter your password`);
//   if (userName === "niraj" && password === "mypassword") {
//     loggdedIn = true;
//     console.log(`You are logged In!`);
//   } else {
//     console.log(`Invalid credientials! please try again`);
//   }
// } while (!loggdedIn);

//        =====   for loop  =====
// for loop = repeat some code a LIMITED amount of time

// for (let i = 10; i > 0; i -= 2) {
//   console.log(i);
// }

//      ==== Continue and Break ====
// for (let i = 0; i < 20; i++) {
//   if (i == 13) {
//     continue;
//   } else {
//     console.log(i);
//   }
// }

//      ==== Number Guessing Game ====
// const minNum = 1;
// const maxNum = 100;
// const answer = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;

// let attempt = 0;
// let guess;
// let running = true;
// while (running) {
//   guess = window.prompt(`Guess the number betweent ${minNum} to ${maxNum}`);
//   guess = Number(guess);
//   if (isNaN(guess)) {
//     window.alert(`Please enter a valid number!`);
//   } else if (guess < minNum || guess > maxNum) {
//     running = false;
//   } else {
//     attempt++;
//     if (guess < answer) {
//       window.alert(`Nah! Higher`);
//     } else if (guess > answer) {
//       window.alert(`Nah! Lower`);
//     } else {
//       window.alert(
//         `CORRECT! Answer was ${answer}. It took you ${attempt} attempt to get the answer`,
//       );
//       running = false;
//     }
//   }
// }

// Function = A section of reusable code. Decalere code once and used it whenever you want. call the function to execute that code

// function happyBirthday(username, age) {
//   console.log(`Happy Birthday to you!`);
//   console.log(`Happy Birthday to you!`);
//   console.log(`Happy Birthday dear ${username}!`);
//   console.log(`Happy Birthday to you!`);
//   console.log(`You are ${age} years old!`);
// }
// happyBirthday("Niraj", 18);

//   ====  return keyword  ====
// function sub(x, y) {
//   return x - y;
// }
// function add(x, y) {
//   return x + y;
// }
// function mul(x, y) {
//   return x * y;
// }
// function div(x, y) {
//   return x / y;
// }
// function isEven(number) {
//   // if (number % 2 === 0) {
//   //   return true;
//   // } else {
//   //   return false;
//   // }

//   // using Ternary
//   return number % 2 === 0 ? true : false;
// }

// function isValidEmail(email) {
//   // if (email.includes("@")) {
//   //   return true;
//   // } else {
//   //   return false;
//   // }
//   // using ternary Opeartor
//   return email.includes("@") ? true : false;
// }
// let answerA = add(3, 5);
// let answerS = sub(5, 22);
// let answerM = mul(3, 6);
// let answerD = div(77, 3);

// console.log(answerA);
// console.log(answerS);
// console.log(answerM);
// console.log(answerD);
// console.log(isEven(32));
// console.log(isValidEmail("niarjc@gmail.com"));

// =====   Variable Scope  =====
// variable scope = where the variable is recognized and accessibe (local vs global)
// local scope variable means when the variable is declared inside a function and it can be only access by the function
// Global scope variables are those variables which are declared out side th function and can be used anywhere in that program
// let appName = "Helping Is My Nature!"; //Global Variable
// function function1() {
//   let x = 1; //Local variable
//   console.log(x);
//   console.log(appName);
// }
// function function2() {
//   let y = 2;
//   console.log(y);
//   console.log(appName);
// }
// function1();
// function2();

// =======  Temperature Conversion Program  =====

// const textBox = document.getElementById("textBox");
// const toFahrenheit = document.getElementById("toFahrenheit");
// const toCelsius = document.getElementById("toCelsius");
// const result = document.getElementById("result");
// let temp;

// function convert() {
//   if (toFahrenheit.checked) {
//     temp = Number(textBox.value);
//     temp = (temp * 9) / 5 + 32;
//     // For the degree symbol press :win = Alt + 0176, Mac= Option + shift + 8
//     result.textContent = temp.toFixed(1) + "°F";
//   } else if (toCelsius.checked) {
//     temp = Number(textBox.value);
//     temp = (temp - 32) * (5 / 9);
//     result.textContent = temp.toFixed(1) + "°C";
//   } else {
//     result.textContent = "Select a unit! ";
//   }
// }

// =====      Array       =======
// Array is a variable like strucutre that can hold more then 1 value;

// let fruits = ["Apple", "Banana", "Cherry"];
// console.log(fruits[0]);
// // To push an element in the array at the end of the array "push()" is used
// fruits.push("Date");
// console.log(fruits);
// // To remove the last element from the array use the "pop()"
// fruits.pop();
// console.log(fruits);
// // To add an element to the array use the method called the "unshift()"
// fruits.unshift("Avacado");
// console.log(fruits);
// // To remove an element from the begining use the method called "shift()"
// fruits.shift();
// console.log(fruits);
// // To get the length of an array "" is used
// let numOfFruits = fruits.length;
// console.log(numOfFruits);
// // To find the index of an element if there is match
// let index = fruits.indexOf("A pple");
// console.log(index);

// for (let i = 0; i < fruits.length; i++) {
//   console.log(fruits[i]);
// }
// fruits.sort();
// console.log(fruits);
// fruits.sort().reverse();
// console.log(fruits);

// =====    Spread Operator     ====
// spread operator =  '...' allows an iterable such as an array or string to be exapnaded into seprate elements(unpacks elements)
// let numbers = [1, 2, 3, 4, 5];
// console.log(numbers);
// let maxNum = Math.max(...numbers);
// let minNum = Math.min(...numbers);

// console.log(maxNum);
// console.log(minNum);

// let username = "NirajChaudhary";
// let letters = [...username].join("-");
// console.log(letters);

// let fruits = ["Apple", "Banana", "Cherry"];
// let vegitables = ["Cabbage", "Pumkin", "Carot"];
// let itemsToEat = [...fruits, ...vegitables, "eggs", "milk"];

// console.log(itemsToEat);

// ====   rest parameters   ====
// rest parameters = (...rest) allow a function work with a variable number of arguments by building them into array
// spread = expand an array into seprated elments
// rest = bundles seprate elements into an array

// function openFridge(...foods) {
//   console.log(...foods);
// }
// function getFood(...foods) {
//   return foods;
// }
// const food1 = "Fophee";
// const food2 = "Ramen";
// const food3 = "Chicken curry";
// const food4 = "Mutton curry";
// const food5 = "egg curry";
// const food6 = "Fish curry";

// openFridge(food1, food2, food3, food3, food4, food5, food6);
// const foods = getFood(food1, food2, food3, food4, food5, food6);
// console.log(foods);

// function sum(...numbers) {
//   let result = 0;
//   for (let number of numbers) {
//     result += number;
//   }
//   return result;
// }

// const total = sum(1, 2, 3, 4);
// console.log(`Your total is $${total}.`);

// function getAverage(...numbers) {
//   let result = 0;
//   for (let number of numbers) {
//     result += number;
//   }
//   return result / numbers.length;
// }
// const average = getAverage(11, 33, 11);
// console.log(`The average is ${average}.`);

// Combine Strings
// function combineStrings(...strings) {
//   return strings.join(" ")
// }
// const fullName = combineStrings("Mr.", "Niraj", "Chaudhary");
// console.log(fullName);

// =====    Dice Game      ======
// function rollDice() {
//   const numOfDice = document.getElementById("numOfDice").value;
//   const diceResult = document.getElementById("diceResult");
//   const diceImages = document.getElementById("diceImages");
//   const values = [];
//   const images = [];

//   for (let i = 0; i < numOfDice; i++) {
//     const value = Math.floor(Math.random() * 6) + 1;
//     values.push(value);
//     images.push(`<img src="Dice_images/${value}.png" alt ="Dice ${value}">`);
//   }
//   diceResult.textContent = `Dice:${values.join(", ")}`;
//   diceImages.innerHTML = images.join(" ");
// }

// =====        Random Password Generator       ======
// function generatePassword(
//   length,
//   includeLowerCase,
//   includeUpperCase,
//   includeNumbers,
//   includeSymbols,
// ) {
//   const lowerCaseChars = "abcdefghijklmnopqrstuvwxyz";
//   const upperCaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
//   const numberChars = "0123456789";
//   const symbolsChars = "!@#$%^&*()_+";

//   let allowedChars = "";
//   let password = "";
//   allowedChars += includeLowerCase ? lowerCaseChars : "";
//   allowedChars += includeUpperCase ? upperCaseChars : "";
//   allowedChars += includeNumbers ? numberChars : "";
//   allowedChars += includeSymbols ? symbolsChars : "";
//   console.log(allowedChars);
//   if (length <= 0) {
//     return `passwrod length must be at least 1.`;
//   }
//   if (allowedChars.length === 0) {
//     return "At least 1 set of characters should be selected! ";
//   }
//   for (let i = 0; i < length; i++) {
//     const randomIndex = Math.floor(Math.random() * allowedChars.length);
//     password += allowedChars[randomIndex];
//   }
//   return password;
// }
// const passwordLength = 12;
// const includeLowerCase = true;
// const includeUpperCase = true;
// const includeNumbers = true;
// const includeSymbols = false;

// const password = generatePassword(
//   passwordLength,
//   includeLowerCase,
//   includeUpperCase,
//   includeNumbers,
//   includeSymbols,
// );
// console.log(`Generated Password: ${password}`);

//      ======      callback        =====

// callback => a function that is passed as an argument to another function
// used to handle asynchronous operations:(Operations that may take variable amount of time)
// 1. Reading a file
// 2. Network requests
// 3. Interacting with database

// hello(wait);

// function hello(callback) {
//   console.log(`Hello!`);
//   callback();
// }
// function leave() {
//   console.log(`leave!`);
// }
// function wait() {
//   console.log(`wait!`);
// }
// function goodbye() {
//   console.log(`Good bye!`);
// }

// =====  Another Example of callback       =====
// sum(displayPage, 3, 5);
// function sum(callback, x, y) {
//   let result = x + y;
//   callback(result);
// }
// function displayConsole(result) {
//   console.log(result);
// }
// function displayPage(result) {
//   document.getElementById("callbackH1").textContent = result;
// }

//      ===     forEach()      ===
//  method is used to iterate over the elements of an array and apply a specific function(callback) to each element
// array.forEach(callback)
// element, index, array are provided
// let numbers = [1, 3, 5];
// numbers.forEach(display);
// function display(element) {
//   console.log(element);
// }

// let fruits = ["Apple", "Banana", "Cherry"];

// fruits.forEach(upperCase);
// fruits.forEach(lowerCase);
// fruits.forEach(capitalizefirstletter);
// fruits.forEach(display);

// function upperCase(elements, index, array) {
//   array[index] = elements.toUpperCase();
// }
// function lowerCase(elements, index, array) {
//   array[index] = elements.toLowerCase();
// }
// function capitalizefirstletter(elements, index, array) {
//   array[index] = elements.charAt(0).toUpperCase() + elements.slice(1);
// }
// function display(elements) {
//   console.log(elements);
// }

// =====    .map()    =====
// .map() = accepts a callback and applies a function to each element of an array, then return a new array
// Example 1
// const numbers = [1, 2, 3, 4, 5, 6, 7];
// const squares = numbers.map(square);
// const cubes = numbers.map(cube);
// console.log(`The square of the given numbers are ${squares}`);
// console.log(`The cube of the given numbers are ${cubes}`);

// function square(elements) {
//   return Math.pow(elements, 2);
// }
// function cube(elements) {
//   return Math.pow(elements, 3);
// }

// // Example 2
// const students = ["Niraj", "Nabin", "Nisha"];
// const studentsUpper = students.map(upperCase);
// const studentslower = students.map(lowerCase);
// console.log(`Name of the given students in the UpperCase ${studentsUpper}.`);
// console.log(`Name of the given students in the lowerCase ${studentslower}.`);

// function upperCase(elements) {
//   return elements.toUpperCase();
// }

// function lowerCase(elements) {
//   return elements.toLowerCase();
// }

// // Example 3
// const Dates = ["2023-01-12", "2024-02-11", "2025-03-19"];
// const FormatedDates = Dates.map(formatDates);
// console.log(FormatedDates);
// function formatDates(elements) {
//   const parts = elements.split("-");
//   return `${parts[2]}/${parts[1]}/${parts[0]}`;
// }

//    =====   .filter()   =====
// .filter() = creates a new array by filtering out elements

// let numbers = [1, 2, 3, 4, 5, 6, 7];
// let evenNums = numbers.filter(isEven);
// console.log(`Even Numbers in the array ${evenNums}`);

// let oddNums = numbers.filter(isOdd);
// console.log(`Odd Numbers in the array ${oddNums}`);

// function isEven(elements) {
//   return elements % 2 === 0;
// }
// function isOdd(elements) {
//   return elements % 2 === 1;
// }

// // Example 2
// const ages = [16, 17, 18, 18, 19, 20, 60];
// const Adults = ages.filter(isAdult);
// const childs = ages.filter(isChild);
// console.log(Adults);
// console.log(childs);
// function isAdult(elements) {
//   return elements >= 18;
// }
// function isChild(elements) {
//   return elements < 18;
// }

// // Example 3
// const words = [
//   "apple",
//   "ball",
//   "cat",
//   "coconut",
//   "Dog",
//   "Elephant",
//   "Fish",
//   "Grass",
// ];
// const shortWrods = words.filter(getShortWords);
// const longWords = words.filter(getLongWords);
// console.log(shortWrods);
// console.log(longWords);
// function getShortWords(elements) {
//   return elements.length < 5;
// }
// function getLongWords(elements) {
//   return elements.length > 5;
// }

//    ==== .reduce() ====
//  .reduce() = reduce the elements to a single value

// const prices = [10, 12, 7, 3, 16, 18, 20];
// const totalPrice = prices.reduce(totalIs);
// console.log(`$${totalPrice.toFixed(2)}`);
// function totalIs(previous, next) {
//   return previous + next;
// }

// // Example 2
// const grades = [75, 50, 90, 89, 80, 95];
// const maxValue = grades.reduce(getMax);
// const minValue = grades.reduce(getMin);
// console.log(maxValue);
// console.log(minValue);

// function getMax(previous, next) {
//   return Math.max(previous, next);
// }
// function getMin(previous, next) {
//   return Math.min(previous, next);
// }

//      ===== Function Expression =====

// function declaration = define a reusable block of a code that performs a  specific tasks
// function hello() {
//   console.log("Hi there!");
// }

// function expression = a way to define a functions as a values or a variables
// Are used In:
// 1.callbacks in asynchronous operations
// 2. Higher order functions
// 3. closures
// 4.Event listener

// const hello = function () {
//   console.log(`Hello!`);
// };
// hello();

// setTimeout(function () {
//   console.log(`Hi there!`);
// }, 3000);

// const numbers = [1, 2, 3, 4, 5];
// // const squares = numbers.map(square);
// // function square() {
// //   return Math.pow(numbers, 2);
// // }

// const squares = numbers.map(function (element) {
//   return Math.pow(element, 2);
// });

// console.log(squares);
// const cube = numbers.map(function (element) {
//   return Math.pow(element, 3);
// });
// console.log(cube);

// const evenNums = numbers.filter(function (element) {
//   return element % 2 === 0;
// });
// console.log(evenNums);
// const oddNums = numbers.filter(function (element) {
//   return element % 2 === 1;
// });
// console.log(oddNums);

// const total = numbers.reduce(function (previous, next) {
//   return previous + next;
// });
// console.log(total);

//      =====  Arrow Functions  =====
// arrow functions = a concise way to write function exrpession good for simple function that you use only once
// (parameters) => same code

// const hello = (name, age) => {
//   console.log(`Hello ${name}`);
//   console.log(`You are ${age} years old! `);
// };
// hello("Niraj", 17);

// setTimeout(function () {
//   console.log(`Hello Again!`);
// }, 3000);

// setTimeout(() => console.log("Good to see you again!"), 3000);

// const numbers = [1, 2, 3, 4, 5, 6];
// const squares = numbers.map((element) => Math.pow(element, 2));
// console.log(squares);

// const cube = numbers.map((element) => Math.pow(element, 3));
// console.log(cube);

// const evenNums = numbers.filter((element) => element % 2 === 0);
// console.log(evenNums);

// const oddNums = numbers.filter((element) => element % 2 === 1);
// console.log(oddNums);

// const total = numbers.reduce((previous, next) => previous + next);
// console.log(total);

// ===== Objects =====
// object = a collection of related properties and/or methods
// can represent realworld objects(peopel, place, products)
// object =  {key: value, function()}

// const person = {
//   firstName: "Niraj",
//   lastName: "Chaudhary",
//   age: 21,
//   isEmployee: false,
//   sayHello: function () {
//     console.log(`Hi, i am ${this.firstName}.`);
//   },
//   eat: function () {
//     console.log(`I am eating apple.`);
//   },
// };
// console.log(person.firstName);
// console.log(person.lastName);
// person.sayHello();
// person.eat();

// const person1 = {
//   firstName: "Nikita",
//   lastName: "chauhan",
//   age: 22,
//   isEmployee: false,
//   sayHello: function () {
//     console.log(`Hello I am ${person1.firstName}.`);
//   },
//   eat: () => {
//     console.log(`I am eating grapes.`);
//   },
// };
// console.log(person1.firstName);
// person1.sayHello();
// person1.eat();

// ===== this =====
// this = reference to the object where THIS is used(the object depends upon the immediate context)
// person.name = this.name
// const person1 = {
//   firstName: "Niraj",
//   favfood: "phophee",
//   sayHello: function () {
//     console.log(`Hi I am ${this.firstName}`);
//   },
//   eat: function () {
//     console.log(`${this.firstName} is eating ${this.favfood}.`);
//   },
// };
// person1.sayHello();
// person1.eat();

// const person2 = {
//   firstName: "Nikita",
//   favfood: "rice pudding",
//   sayHello: function () {
//     console.log(`Hi I am ${this.firstName}`);
//   },
//   eat: function () {
//     console.log(`${this.firstName} is eating ${this.favfood}.`);
//   },
// };
// person2.sayHello();
// person2.eat();

// ===== Constructor =====
// constructor : special method for defining the properties and methods of objects

// function Car(make, model, year, color) {
//   this.make = make;
//   this.model = model;
//   this.year = year;
//   this.color = color;
//   this.drive = function () {
//     console.log(`You drive the ${this.model}`);
//   };
// }
// const car1 = new Car("Ford", "Mustang", 2024, "Black");
// const car2 = new Car("chervolet", "Camero", 2025, "Blue");
// const car3 = new Car("Doge", "Charger", 2026, "Silver");

// console.log(car1.model);
// console.log(car2.model);
// console.log(car3.model);
// car3.drive();

// =====    class   =====
// class = (ES6 features) provides a more featured and cleaner way to work with objects compare to traditional constructor functions
// example: static keyword, inheritance, incapsulation

// class Product {
//   constructor(name, price) {
//     this.name = name;
//     this.price = price;
//   }
//   displayProduct() {
//     console.log(`The product name is ${this.name}`);
//     console.log(`The product price is $${this.price.toFixed(2)}`);
//   }
//   calculateTotal(salesTax) {
//     return this.price + this.price * salesTax;
//   }
// }
// const salesTax = 0.05;
// const product1 = new Product("Apple", 2);
// const product2 = new Product("Pants", 11.2);
// const product3 = new Product("Spices", 2.2);
// product1.displayProduct();
// product2.displayProduct();
// product3.displayProduct();

// const total = product1.calculateTotal(salesTax);
// console.log(`Total price (with tax) $${total.toFixed(3)}`);

// =====       Static       =====
// static = keyword that defines properties or methods that belong to a class itself rather than the objects created form that class (class owns anythign static, not the objects)

// class MathUtil {
//   static PI = 3.14159;
//   static getDiameter(radius) {
//     return radius * 2;
//   }
//   static getCircumfrance(radius) {
//     return 2 * this.PI * radius;
//   }
//   static getArea(radius) {
//     return 2 * this.PI * radius;
//   }
// }
// console.log(MathUtil.PI);
// console.log(MathUtil.getDiameter(10));
// console.log(MathUtil.getCircumfrance(2));
// console.log(MathUtil.getArea(3).toFixed(2));

// // Example 2
// class User {
//   static userCount = 0;
//   constructor(userName) {
//     this.userName = userName;
//     User.userCount++;
//   }
//   static getUserCount() {
//     console.log(`There are ${User.userCount} users onlines`);
//   }
//   sayHello(userName) {
//     console.log(`My user Name is ${this.userName}`);
//   }
// }
// const user1 = new User("Niraj");
// const user2 = new User("Nikita");
// const user3 = new User("Nikhil");
// console.log(user1.userName);
// console.log(User.userCount);
// user1.sayHello();
// User.getUserCount();

//  ===== Inheritance =====
// inheritance = allows a class to inherit properties and methods form existing class (parent -> child) helps with code reusability
// class Animals {
//   alive = true;
//   eat() {
//     console.log(`This ${this.name} is eating.`);
//   }
//   sleep() {
//     console.log(`This ${this.name} is sleeping`);
//   }
// }
// class Rabbit extends Animals {
//   name = "Rabbit";
//   Run() {
//     console.log(`This ${this.name} is running.`);
//   }
// }
// class Fish extends Animals {
//   name = "Fish";
//   Swim() {
//     console.log(`This ${this.name} is swimming.`);
//   }
// }
// class Hawk extends Animals {
//   name = "Hwak";
//   Fly() {
//     console.log(`This ${this.name} is flying.`);
//   }
// }
// const rabbit = new Rabbit();
// const fish = new Fish();
// const hawk = new Hawk();

// console.log(rabbit.alive);
// rabbit.eat();
// rabbit.sleep();
// hawk.Fly();

// ===== super =====
// super : a keyword is used in classes to call the constructor or access the properties and methods of a parent (superclass)
// this = this object
// super = the parent

// class Animals {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }
//   move(speed) {
//     console.log(`This ${this.name} moves at a speed of ${speed} mph.`);
//   }
// }
// class Rabbit extends Animals {
//   constructor(name, age, runSpeed) {
//     super(name, age);
//     this.runSpeed = runSpeed;
//   }
//   run() {
//     console.log(`This ${this.name} can run.`);
//     super.move(this.runSpeed);
//   }
// }
// class Fish extends Animals {
//   constructor(name, age, swimSpeed) {
//     super(name, age);
//     this.swimSpeed = swimSpeed;
//   }
//   swim() {
//     console.log(`This ${this.name} can swim.`);
//     super.move(this.swimSpeed);
//   }
// }
// class Hawk extends Animals {
//   constructor(name, age, flySpeed) {
//     super(name, age);
//     this.flySpeed = flySpeed;
//   }
//   fly() {
//     console.log(`This ${this.name} can fly.`);
//     super.move(this.flySpeed);
//   }
// }
// const rabbit = new Rabbit("rabbit", 1, 25);
// const fish = new Fish("fish", 2, 24);
// const hawk = new Hawk("hawk", 3, 29);

// console.log(rabbit.name);
// console.log(rabbit.age);
// console.log(rabbit.runSpeed);

// console.log(fish.name);
// console.log(fish.age);
// console.log(fish.swimSpeed);

// rabbit.run();
// fish.swim();
// hawk.fly();

// ===== Getters and Setters =====
// getter: special method that makes the property readable
// setter: special method taht makes the property writeable

// validate and modify the a vlaue when reading/writing a property

// class Rectangle {
//   constructor(width, height) {
//     this.width = width;
//     this.height = height;
//   }
//   set width(newWidth) {
//     if (newWidth > 0) {
//       this._width = newWidth;
//     } else {
//       console.error("Width must be a positive number.");
//     }
//   }
//   set height(newHeight) {
//     if (newHeight > 0) {
//       this._height = newHeight;
//     } else {
//       console.error("Height must be a positive number.");
//     }
//   }
//   get width() {
//     return `${this._width.toFixed(1)}cm`;
//   }
//   get height() {
//     return `${this._height.toFixed(1)}cm`;
//   }
//   get Area() {
//     return `${this._width * this._height.toFixed(1)}cm^2`;
//   }
// }
// const rectangle = new Rectangle(2, 3);
// console.log(rectangle.width);
// console.log(rectangle.height);
// console.log(rectangle.Area);

// Example 2
// class Person {
//   constructor(firstName, lastName, age) {
//     this.firstName = firstName;
//     this.lastName = lastName;
//     this.age = age;
//   }
//   set firstName(newFirstName) {
//     if (typeof newFirstName === "string" && newFirstName.length > 0) {
//       this._firstName = newFirstName;
//     } else {
//       console.error(`First Name must be a non-empty string.`);
//     }
//   }
//   set lastName(newLastName) {
//     if (typeof newLastName === "string" && newLastName.length > 0) {
//       this._lastName = newLastName;
//     } else {
//       console.error(`Last Name must be a non-empty string.`);
//     }
//   }
//   set age(newAge) {
//     if (typeof newAge === "number" && newAge >= 0) {
//       this._age = newAge;
//     } else {
//       console.error(`Age must a non negative number.`);
//     }
//   }
//   get firstName() {
//     return this._firstName;
//   }
//   get lastName() {
//     return this._lastName;
//   }
//   get fullName() {
//     return this._firstName + " " + this._lastName;
//   }
//   get age() {
//     return this._age;
//   }
// }
// const person = new Person("Niraj", "Chaudhary", 4);
// console.log(person.firstName);
// console.log(person.lastName);
// console.log(person.fullName);
// console.log(person.age);

// ===== Destructuring =====
// destructuring = extract values for the arrays and objects, then assigning then in convenient way
// [] = to perform array deconstructing
// {} = to perform object deconstructing

// ====== Example 1 =====
// swap the values of two variables
// let a = 1;
// let b = 2;
// [a, b] = [b, a];
// console.log(a);
// console.log(b);

// // Example 2
// // swap two elements in an array
// const colors = ["red", "green", "blue", "black", "white"];
// console.log(colors);
// [colors[0], colors[4]] = [colors[4], colors[0]];
// console.log(colors);

// // Assign array elements to variables
// const items = ["pen", "pencil", "sharpner", "spoon"];
// console.log(items);
// const [firstitem, seconditem, thriditem, fourthitem] = items;
// console.log(firstitem);
// console.log(seconditem);
// console.log(thriditem);
// console.log(fourthitem);

// // Example 4
// // extract values from the objects
// const person1 = {
//   firstName: "Niraj",
//   lastName: "chaudhary",
//   age: 22,
//   job: "student",
// };
// const person2 = {
//   firstName: "Nikita",
//   lastName: "chawhan",
//   age: 23,
//   job: "student",
// };
// // const { firstName, lastName, age, job } = person1;
// const { firstName, lastName, age, job } = person2;

// console.log(firstName);
// console.log(lastName);
// console.log(age);
// console.log(job);

// // Example 5
// // Destructure in function parameters
// function displayPerson({ firstName, lastName, age, job }) {
//   console.log(`name: ${firstName} ${lastName}`);
//   console.log(`age :${age}`);
//   console.log(`job: ${job}`);
// }
// displayPerson(person1);

// ===== Nested Objects =====
// nested Objects :Objects inside other objects. Allows you to represent more complex datastrucutres child object is inclosed by parent object
// person{Address{}, contactInfo{}}
// shoppingCart(keyboard{},mouse{},Monitor{})

// const person = {
//   fullName: "Niraj Kumar Chaudhary",
//   age: 22,
//   isStudent: true,
//   hobbies: ["singing", "reading", "writing", "cooking"],
//   address: {
//     street: "5th street",
//     city: "vice city",
//     country: "international",
//   },
// };
// console.log(person.fullName);
// console.log(person.age);
// console.log(person.isStudent);
// console.log(person.hobbies[3]);
// console.log(person.address.city);

// for (const property in person.address) {
//   console.log(person.address[property]);
// }

//Example 2
// class Person {
//   constructor(name, age, ...address) {
//     this.name = name;
//     this.age = age;
//     this.address = new Address(...address);
//   }
// }
// class Address {
//   constructor(street, city, country) {
//     this.street = street;
//     this.city = city;
//     this.country = country;
//   }
// }
// const Person1 = new Person(
//   "Niraj",
//   22,
//   "vice City street",
//   "vice city",
//   "International ",
// );
// const Person2 = new Person(
//   "Nikita",
//   23,
//   "smart street",
//   "smart city",
//   "International Water",
// );
// const Person3 = new Person(
//   "Nikhil",
//   18,
//   "smart street Pi",
//   "smart city dotch",
//   "International Water far",
// );

// console.log(Person1.name);
// console.log(Person1.age);
// console.log(Person1.address.city);
// console.log(Person1.address.country);

// console.log(Person2.name);
// console.log(Person2.age);
// console.log(Person2.address.city);
// console.log(Person2.address.street);

// console.log(Person3.name);
// console.log(Person3.age);
// console.log(Person3.address.city);
// console.log(Person3.address.street);

// ====== Array of Objects ======
// const fruits = [
//   { name: "Apple", color: "red", calories: 33 },
//   { name: "Peach", color: "red", calories: 44 },
//   { name: "Banana", color: "red", calories: 39 },
//   { name: "Grapes", color: "red", calories: 35 },
//   { name: "Orange", color: "orange", calories: 32 },
// ];

// console.log(fruits[0].name);
// console.log(fruits[0].color);
// console.log(fruits[0].calories);

// console.log(fruits[1].name);
// console.log(fruits[1].color);
// console.log(fruits[1].calories);

// console.log(fruits[2].name);
// console.log(fruits[2].color);
// console.log(fruits[2].calories);

// console.log(fruits[3].name);
// console.log(fruits[3].color);
// console.log(fruits[3].calories);

// console.log(fruits[4].name);
// console.log(fruits[4].color);
// console.log(fruits[4].calories);

// To add an objet in an array
// array_name.push(properties);
// fruits.push({ name: "Pinapple", color: "orange", calories: 55 });
// console.log(fruits[5].name);
// console.log(fruits[5].color);
// console.log(fruits[5].calories);

// To remove an element for an array
// array_name.pop();
// fruits.pop();
// console.log(fruits);

// To remove an element from the specific index
// fruits.splice(1, 3);
// console.log(fruits);

// ======= forEach() =======
// To loop through elements of the array
// fruits.forEach((fruits) => console.log(fruits.calories));

//===== map() =====
// const fruitsName = fruits.map((fruits) => fruits.name);
// const fruitsColor = fruits.map((fruits) => fruits.color);
// const fruitsCalories = fruits.map((fruits) => fruits.calories);

// console.log(fruitsName);
// console.log(fruitsColor);
// console.log(fruitsCalories);

// ===== filter() =====
// will return a new array after using each element and checking a condition
// const orangeFruits = fruits.filter((fruits) => fruits.color === "orange");
// const lowCalFruits = fruits.filter((fruits) => fruits.calories < 50);
// const highCalFruits = fruits.filter((fruits) => fruits.calories > 50);
// console.log(orangeFruits);
// console.log(lowCalFruits);
// console.log(highCalFruits);

// ======  reduce() ======
// this will return a single value

// const maxFuits = fruits.reduce((max, fruits) =>
//   fruits.calories > max.calories ? fruits : max,
// );
// console.log(maxFuits);

// const minFuits = fruits.reduce((min, fruits) =>
//   fruits.calories < min.calories ? fruits : min,
// );

// console.log(minFuits);

// ===== sort() =====
// sort(): method used to sort elements of an arry in place.
// sorts elements as String in lexicographical order, not alphabetical
// lexicographical:(alphabet + numbers + symbols) as strings

// let bedItems = [
//   "pilo",
//   "Bed sheet",
//   "table Lamp",
//   "carpet",
//   "shutters",
//   "mattress",
// ];
// bedItems.sort();
// console.log(bedItems);

// let numbers = [13, 4, 343, 434, 342, 343, 45, 454, 542];
// numbers.sort((a, b) => a - b); //for reverse order b-a
// console.log(numbers);

// const people = [
//   { naem: "Niraj", age: 22 },
//   { name: "Nikita", age: 23 },
//   { name: "Nikhil", age: 19 },
//   { name: "sandy", age: 27 },
// ];
// people.sort((a, b) => b.age - a.age); //sorting by age
// console.log(people);

// To sort with the "name" but it is in the object
// people.sort((a, b) => a.name.localeCompare(b.name)); //for ascending order
// console.log(people);
// people.sort((a, b) => b.name.localeCompare(a.name));
// console.log(people);

// shufle the elements of an  array
// Fisher-Yates algo
// const cards = ["A", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, "J", "Q", "K"];
// shuffle(cards);
// console.log(cards);
// function shuffle(array) {
//   for (let i = array.length - 1; i > 0; i--) {
//     const random = Math.floor(Math.random() * (i + 1));
//     [array[i], array[random]] = [array[random], array[i]];
//   }
// }

// ====== Date Objects =======
// Date Objects = objects that contains values the represent dates and times
// These date objects can be changed and formatted

// Date(year, month , day , hour, minutes, seconds, ms)
// const date = new Date();
// const year = date.getFullYear();
// const month = date.getMonth();
// const day = date.getDate();
// const hour = date.getHours();
// const minutes = date.getMinutes();
// const seconds = date.getSeconds();
// const dayOfWeek = date.getDay();

// console.log(date);
// console.log(year);
// console.log(month);
// console.log(day);
// console.log(hour);
// console.log(minutes);
// console.log(dayOfWeek);

// date.setFullYear(2020);
// date.setMonth(2);
// date.setHours(3);
// date.setMinutes(33);
// console.log(date);

// // comparing two dates
// const date1 = new Date("2023-1-11");
// const date2 = new Date("2022-1-11");
// if (date1 > date2) {
//   console.log("Hi this is 2020");
// } else {
//   console.log("Hi this is 2022");
// }

// ======= Closueres ======
// closures: A function defined inside another function, the inner function has access to the variables and scope of outer function
// Allow for private variables and state maintainance used frequently in JS frameworks: React , Vue and Angular

// function outer() {
//   let message = "hello";
//   function inner() {
//     console.log(message);
//   }
//   inner();
// }
// outer();

// function createACounter() {
//   let count = 0;
//   function increment() {
//     count++;
//     console.log(`Count incresed to ${count}`);
//   }
//   function getCount() {
//     return count;
//   }
//   return { increment, getCount };
// }
// const counter = createACounter();
// counter.increment();
// counter.increment();
// console.log(`The current count is ${counter.getCount()}`);

// Exmple 2
// function createGame() {
//   let score = 0;
//   function increaseScore(points) {
//     score += points;
//     console.log(`+ ${points} pts`);
//   }
//   function decreaseScore(points) {
//     score -= points;
//     console.log(`- ${points} pts`);
//   }
//   function getScore() {
//     return score;
//   }
//   return { increaseScore, decreaseScore, getScore };
// }

// const game = createGame();

// game.increaseScore(5);
// game.decreaseScore(5);
// game.decreaseScore(3);
// console.log(`The final score is ${game.getScore()} pts`);

// ====== setTimeout() ======
// setTimeout() : function in js that allows you to schedule the execution of a function after an amount of time (milliseconds)
// Time are aproximate(varies based on workload of the js runtime env.)

// setTimeout(callback, delay);

// clearTimeout(timeoutId) = can cancle a timeout before it triggers
// function hello() {
//   window.alert(`hello`);
// }
// setTimeout(function () {
//   window.alert(`Hello`);
// }, 3000);
// const timeoutId = setTimeout(() => {
//   window.alert(`Hi there `);
// }, 300);
// clearTimeout(timeoutId);

// ======= Program in Html =======
// let timeOutId;
// function startTimer() {
//   timeOutId = setTimeout(() => window.alert(`Hi there`, 30000));
//   console.log("started");
// }
// function clearTimer() {
//   clearTimeout(timeOutId);
//   console.log("Cleared");
// }

//======== Digital Clock =======

// function updateClock() {
//   const now = new Date();
//   let hours = now.getHours();
//   const meridiem = hours >= 12 ? "PM" : "AM";
//   hours = hours % 12 || 12;
//   hours = hours.toString().padStart(2, 0);
//   const minutes = now.getMinutes().toString().padStart(2, 0);
//   const seconds = now.getSeconds().toString().padStart(2, 0);

//   const timeString = `${hours}:${minutes}:${seconds} ${meridiem}`;
//   document.getElementById("clock").textContent = timeString;
// }
// updateClock();
// setInterval(updateClock, 1000);

// ======= STOP WATCH  =======
// const display = document.getElementById("display");
// let timer = null;
// let startTime = 0;
// let elapsedTime = 0;
// let isRunning = false;
// function start() {
//   if (!isRunning) {
//     startTime = Date.now() - elapsedTime;
//     timer = setInterval(update, 10);
//     isRunning = true;
//   }
// }
// function stop() {
//   if (isRunning) {
//     clearInterval(timer);
//     elapsedTime = Date.now() - startTime;
//     isRunning = false;
//   }
// }
// function reset() {
//   clearInterval(timer);
//   startTime = 0;
//   elapsedTime = 0;
//   isRunning = false;
//   display.textContent = "00:00:00:00";
// }
// function update() {
//   const currentTime = Date.now();
//   elapsedTime = currentTime - startTime;

//   let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
//   let minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
//   let seconds = Math.floor((elapsedTime / 1000) % 60);
//   let milliseconds = Math.floor((elapsedTime % 1000) / 10);

//   //   To have two digits in the strting
//   hours = String(hours).padStart(2, "0");
//   minutes = String(minutes).padStart(2, "0");
//   seconds = String(seconds).padStart(2, "0");
//   milliseconds = String(milliseconds).padStart(2, "0");

//   display.textContent = `${hours}:${minutes}:${seconds}:${milliseconds}`;
// }

// ======= ES6 Modules =======
// ES6 modules : An external file that contains reusable code that can be imported in other javascript files.
// Write reusable codes for many different apps.
// Can contains variables, classes, functions ... and more
// Introduced as part of ECMAScript 2015 update

// import { PI, getCircumfrance, getArea, getVolume } from "/mathUtil.js";
// console.log(PI);
// const circumfrence = getCircumfrance(10);
// const area = getArea(2);
// const volume = getVolume(3);

// console.log(`Circumfrence is ${circumfrence.toFixed(2)} cm`);
// console.log(`Area is ${area.toFixed(2)} cm^2`);
// console.log(`Volume is ${volume.toFixed(2)} cm^3`);

// ===== synchronous and asynchronous =====
// synchronous = Executes line by line consecutively in a seqential manner codes that wait for an operation to complete.

// asynchronous = Allows multiple operations to be performed concurently wihout waiting Does't block execution flow and allows the program to continue
// (I/O operations, network requests, fetching data)
// Handled with: callbacks, Promises, Async/Await

// function funcOne(callback) {
//   setTimeout(() => {
//     console.log(`Task 1`);
//     callback();
//   }, 3000);
// }
// function funcTwo(callback) {
//   console.log(`Task2`);
//   console.log(`Task3`);
//   console.log(`Task4`);
// }
// funcOne(funcTwo);

// ======  Error  ======

// Error : An object that is created to represent a problem that occurs.

// Often Occurs often with user input or establishing a connection

// Issus where the error occurs:
// NETWORK ISSUS
// PROMISE REJECTION
// SECURITY ERRORS

// try{}: Encloses code that might potentially cause an error
// catch{}:catch and handle thrown Errors from try{}
// finally{}:(optional) Always executes. Used mostly for clean up ex. close file ,close connections, release resources

// try {
//   console.log("Hi there!");
// } catch (error) {
//   console.error(error);
// } finally {
//   console.log(`This always executes`);
// }
// console.log(`You have reached to the end of the program!`);

// try {
//   const divident = Number(window.prompt(`Enter a divident:`));
//   const diviser = Number(window.prompt(`Enter a divisor:`));
//   if (diviser == 0) {
//     throw new Error("You can't divide by 0.");
//   }
//   if (isNaN(divident) || isNaN(diviser)) {
//     throw new Error(`Values must be a number.`);
//   }
//   const result = divident / diviser;
//   console.log(result);
// } catch (error) {
//   console.error(error);
// }
// console.log(`You have reached the end`);

// ====== Calculator Program ======
// const display = document.getElementById("display");
// function appendToDisplay(input) {
//   display.value += input;
// }
// function clearDisplay() {
//   display.value = "";
// }

// function calculate() {
//   try {
//     display.value = eval(display.value);
//   } catch (error) {
//     display.value = "Error";
//   }
// }

// ======= DOM =======
// DOM = Document Object Model
// Object{} that represents the page you see in the web browser and provides you with an API to interact with it.
// Web browsers constructs the DOM when it loads an HTML document, and structures all the element in the tree-like representation.
// JS can access the DOM to dinamically change the contenc, structure and style of the webpage.

// document.title = "My webstie";
// console.dir(document);
// document.body.style.backgroundColor = "hsl(0,0%,15%)";

// const username = "";
// const welcomeMsg = document.getElementById("welcome-msg");
// welcomeMsg.textContent += username === "" ? `Guest` : username;

// ====== DOM Navigation ======
// DOM navigation:The process of navigating through the strucutre of a HTML document using JS.
// .firstElementChild
// .lastElementChild
// .nextElementSibling
// .parentElement
// .children

// --------- .firstElementChild ----------
// const element = document.getElementById("desserts");
// const firstChild = element.firstElementChild;
// firstChild.style.backgroundColor = "blue";

// // -------  For selecting the ul first child  --------
// const ulElements = document.querySelectorAll("ul");
// ulElements.forEach((ulElements) => {
//   const firstChild = ulElements.firstElementChild;
//   firstChild.style.backgroundColor = "green";
// });

// ------- .lastElementChild -------
// const element = document.getElementById("desserts");
// const lastChild = element.lastElementChild;
// lastChild.style.backgroundColor = "black";

// // ------- For selecting the ul last child -------
// const ulElements = document.querySelectorAll("ul");
// ulElements.forEach((ulElements) => {
//   const lastChild = ulElements.lastElementChild;
//   lastChild.style.backgroundColor = "yellow";
// });

// ------- .nextElementSibling  -------
// const element = document.getElementById("Brownies");
// const nextSibling = element.nextElementSibling;
// nextSibling.style.backgroundColor = "yellow";

//  ------- .previousElementSibling -------
// const element = document.getElementById("carrots");
// const perviousSibling = element.previousElementSibling;
// perviousSibling.style.backgroundColor = "green";

// const element1 = document.getElementById("Apple pie");
// const perviousSibling1 = element1.previousElementSibling;
// perviousSibling1.style.backgroundColor = "yellow";

//  -------- .parent Element --------
// const element = document.getElementById("Apple pie");
// const parent = element.parentElement;
// parent.style.backgroundColor = "green";

// const element1 = document.getElementById("carrots");
// const parent1 = element1.parentElement;
// parent1.style.backgroundColor = "yellow";

// const element2 = document.getElementById("Pizza");
// const parent2 = element2.parentElement;
// parent2.style.backgroundColor = "blue";

// -------- .children --------
// const element = document.getElementById("vegitables");
// const childrens = element.children;
// // for one
// childrens[0].style.backgroundColor = "blue";
// childrens[1].style.backgroundColor = "yellow";

// for all
// Array.from(childrens).forEach((child) => {
//   child.style.backgroundColor = "pink";
// });

// ------ How to change and add the html element using js? ------
// Example 1
// ------ STEP 1: Create the element -----
// const newH1 = document.createElement("h1");
// newH1.id = "myH1";
// newH1.style.color = "blue";
// newH1.style.textAlign = "center";

// STEP 2: Add attributes/properties
// newH1.textContent = `I like swimming.`;

// -----  STEP 3: Append element to the DOM -----
// -- append: to be the last element of the DOM
// -- prepend: to be the first element of the DOM
// document.body.prepend(newH1);
// document.getElementById("box1").append(newH1);
// const box2 = document.getElementById("box2");
// document.body.insertBefore(newElement, currentElement);

// -- Without using the id of the boxes
// const boxes = document.querySelectorAll(".box");
// document.body.insertBefore(myH1, boxes[2]);

//------ Remove the HTML element --------
// document.getElementById("box1").removeChild(newH1);

// Example 2
// With ordered list
// const newListItem = document.createElement("li");
// newListItem.textContent = `Sunsari`;
// newListItem.id = "Sunsari";
// newListItem.style.fontWeight = "bold";
// newListItem.style.backgroundColor = "lightgreen";
// document.body.prepend(newListItem);
// document.getElementById("Madhesh_Pardesh_Districts").append(newListItem);
// document.getElementById("Madhesh_Pardesh_Districts").prepend(newListItem);
// const Dhanusha = document.getElementById("Dhanusha");
// document
//   .getElementById("Madhesh_Pardesh_Districts")
//   .insertBefore(newListItem, Dhanusha);

// ----- Without using the ids -----
// const districtList = document.querySelectorAll("#Madhesh_Pardesh_Districts li");
// document
//   .getElementById("Madhesh_Pardesh_Districts")
//   .insertBefore(newListItem, districtList[3]);
// // To remove the list item
// document.getElementById("Madhesh_Pardesh_Districts").removeChild(newListItem);

// ====== Element Selector ======
// element selector = Methods used to target and manupulate HTML elements They allow you to select one or multiple HTML elements from the DOM(Document Object Element)
// 1.document.getElementById()           //Element or null
// 2.document.getElementsClassName()     //HTML collection
// 3.document.getElementsByTagName()     //H TML collection
// 4.document.querySelector()            //Element or null
// 5.document.querySelectorAll()         //NodeList

// ======= getElementById =======
// const myHeading = document.getElementById("my-heading");
// myHeading.style.backgroundColor = "yellow";
// myHeading.style.color = "red";
// myHeading.style.textAlign = "center";

// ======= getElementByClassName() ========
// const fruits = document.getElementsByClassName("fruits");
// fruits[0].style.backgroundColor = "green";
// fruits[1].style.backgroundColor = "blue";
// fruits[2].style.backgroundColor = "brown";
// console.log(fruits);

// for (let fruit of fruits) {
//   fruit.style.backgroundColor = "green";
// }

// Array.from(fruits).forEach((fruit) => (fruit.style.backgroundColor = "blue"));

// ======= getElementByTagName() ========

// const h4Elements = document.getElementsByTagName("h4");
// console.log(h4Elements);

// // Method 1
// // h4Elements[0].style.backgroundColor = "orange";
// // h4Elements[1].style.backgroundColor = "orange";

// // Method 2
// for (let h4Element of h4Elements) {
//   h4Element.style.backgroundColor = "orange";
// }

// const listItems = document.getElementsByTagName("li");
// for (let listItem of listItems) {
//   listItem.style.backgroundColor = "lightgreen";
// }

// // using forEach() changing background
// Array.from(h4Elements).forEach((h4Element) => {
//   h4Element.style.backgroundColor = "wheat";
// });

// Array.from(listItems).forEach((listItem) => {
//   listItem.style.backgroundColor = "gray";
// });

// ===== Query Selector =====
// const element = document.querySelector(".fruits");
// const element1 = document.querySelector("h4");

// element.style.backgroundColor = "yellow";
// console.log(element);
// console.log(element1);

// // ====== Query Selector All ======
// const foods = document.querySelectorAll("li");
// foods[0].style.backgroundColor = "green";
// console.log(foods);
// foods.forEach((food) => (food.style.backgroundColor = "blue"));

// ====== ======= ======= EventsListeners ====== ====== ======
// eventlistener: Listen for the specifi events to create interactive web pages events
// .addEventListener(event,Callback)

// ------ MOUSE EVENTS IN JS -------
// events: click, mouseover, mouseout
// ===== CLICK ======
// const myBox = document.getElementById("myBox");
// function changeColor(event) {
//   event.target.style.backgroundColor = "tomato";
//   event.target.textContent = "OUCH! 🥶 ";
// }
// myBox.addEventListener("click", changeColor);

// 2nd Method using anonymous
// myBox.addEventListener("click", function (event) {
//   event.target.style.backgroundColor = "tomato";
//   event.target.textContent = "OUCH! 🥶 ";
// });

// 3rd Method using arrow function
// myBox.addEventListener("click", (event) => {
//   event.target.style.backgroundColor = "tomato";
//   event.target.textContent = "OUCH! 🥶 ";
// });

// // ====== MOUSE OVER =======
// myRectangle.addEventListener("mouseover", (event) => {
//   event.target.style.backgroundColor = "lightyellow";
//   event.target.textContent = "Hi there! 🫥";
// });
// myRectangle.addEventListener("mouseout", (event) => {
//   event.target.style.backgroundColor = "lightpink";
//   event.target.textContent = "Like Us! 🤗";
// });
// mybutton.addEventListener("click", (evnt) => {
//   event.target.style.backgroundColor = "pink";
//   event.target.textContent = "Submited";
// });

// ===== keydown & keyup =====
// keydown = when you press a key
// keyup = when you release a key
// const box = document.getElementById("box");
// document.addEventListener("keydown", (event) => {
//   box.textContent = "🍎";
//   box.style.backgroundColor = "lightpink";
// });
// document.addEventListener("keyup", (event) => {
//   box.textContent = "🍏";
//   box.style.backgroundColor = "lightgreen";
// });

// const box = document.getElementById("box");
// const moveAmount = 34;
// let x = 0;
// let y = 0;
// document.addEventListener("keydown", (event) => {
//   box.textContent = "🍎";
//   box.style.backgroundColor = "lightpink";
// });
// document.addEventListener("keyup", (event) => {
//   box.textContent = "🍏";
//   box.style.backgroundColor = "lightgreen";
// });
// document.addEventListener("keydown", (event) => {
//   if (event.key.startsWith("Arrow")) {
//     event.preventDefault();
//     switch (event.key) {
//       case "ArrowUp":
//         y -= moveAmount;
//         break;
//       case "ArrowDown":
//         y += moveAmount;
//         break;
//       case "ArrowLeft":
//         x -= moveAmount;
//         break;
//       case "ArrowRight":
//         x += moveAmount;
//         break;
//     }
//     box.style.top = `${y}px`;
//     box.style.left = `${x}px`;
//   }
// });

// ===== To hide an image =====
// const mybutton = document.getElementById("hidebtn");
// const image = document.getElementById("camimg");

// mybutton.addEventListener("click", (event) => {
//   if (image.style.visibility === "hidden") {
//     image.style.visibility = "visible";
//     mybutton.textContent = "Hide";
//   } else {
//     image.style.visibility = "hidden";
//     mybutton.textContent = "Show";
//   }
// });

// ======= Node List ========
// NodeList: Static collection of HTML elemements by(id, class, element),
// Can be created by QuerySelectorAll()
// Similar to an array, but no(map, filter, reduce)
// Nodes list won't reflect to automatically reflect changes

// let buttons = document.querySelectorAll(".btns");
// console.log(buttons);

// -- Add/Remove HTML and CSS properties
// buttons.forEach((button) => {
//   button.style.backgroundColor = "lightgreen";
//   button.textContent += "🥶";
// });

// -- click event listener
// buttons.forEach((button) => {
//   button.addEventListener("click", (event) => {
//     event.target.style.backgroundColor = "green";
//   });
// });

// -- mouse over and mouse out event listener
// buttons.forEach((button) => {
//   button.addEventListener("mouseover", (event) => {
//     event.target.style.backgroundColor = "hsl(205,100%,40%)";
//   });
// });
// buttons.forEach((button) => {
//   button.addEventListener("mouseout", (event) => {
//     event.target.style.backgroundColor = "hsl(205,100%,60%)";
//   });
// });

// -- Add an element to node list
// STEP 1 : create
// const newbtn = document.createElement("button");

// STEP 2 : add necessary attributes and properties
// newbtn.textContent = "Button 5";
// newbtn.classList = "btns";

// STEP 3 : append to the DOM
// document.body.appendChild(newbtn);

// -- To add to the node list
// buttons = document.querySelectorAll(".btns");

// -- To remove an element form the node list
// buttons.forEach((button) => {
//   button.addEventListener("click", (event) => {
//     event.target.remove();
//     buttons = document.querySelectorAll(".btns");
//     console.log(buttons);
//   });
// });

// ======== For the class List ========
// classList:Element property in js used to interact with an element's list of classes (CSS classes)
// Allows you to make resuable classes for many elements accross your web page

// add()
// remove()
// toggle(remove if present, add if not)
// replace(oldClass, newClass)
// contains()

// const classListButton = document.getElementById("classButton");

// classListButton.classList.add("enabled");

// -- To remove class
// classListButton.classList.remove("enabled");

// -- Adding hover class
// classListButton.addEventListener("mouseover", (event) => {
//   event.target.classList.add("hover");
// });
// classListButton.addEventListener("mouseout", (event) => {
//   event.target.classList.remove("hover");
// });

// -- Toogle
// classListButton.addEventListener("mouseover", (event) => {
//   event.target.classList.toggle("hover");
// });
// classListButton.addEventListener("mouseout", (event) => {
//   event.target.classList.toggle("hover");
// });

// const classListButton = document.getElementById("classButton");

// classListButton.classList.add("enabled");

// classListButton.addEventListener("click", (event) => {
//   if (event.target.classList.contains("disabled")) {
//     event.target.textContent += "🥸";
//   } else {
//     event.target.classList.replace("enabled", "disabled");
//   }
// });

// const classListH1 = document.getElementById("classListH1");
// classListH1.classList.add("enabled");

// classListH1.addEventListener("click", (event) => {
//   if (event.target.classList.contains("disabled")) {
//     event.target.textContent += "🥸";
//   } else {
//     event.target.classList.replace("enabled", "disabled");
//   }
// });

// ===== Class List challenge Round =====
// let buttons = document.querySelectorAll(".myButtons");
// buttons.forEach((button) => {
//   button.classList.add("enabled");
// });
// -- To remove class
// buttons.forEach((button) => {
//   button.classList.remove("enabled");
// });
// buttons.forEach((button) => {
//   button.addEventListener("mouseover", (event) => {
//     if (event.target.classList.contains("enabled")) {
//       event.target.classList.add("hover");
//     }
//   });
// });
// buttons.forEach((button) => {
//   button.addEventListener("mouseout", (event) => {
//     event.target.classList.remove("hover");
//   });
// });
// buttons.forEach((button) => {
//   button.addEventListener("click", (event) => {
//     if (event.target.classList.contains("disabled")) {
//       event.target.textContent += "🥰";
//     } else {
//       event.target.classList.replace("enabled", "disabled");
//     }
//   });
// });

// ===== Rock Paper Scissor Game =====
// const choices = ["Rock", "Paper", "Scissor"];
// const playerDisplay = document.getElementById("playerDisplay");
// const computerDisplay = document.getElementById("computerDisplay");
// const resultDisplay = document.getElementById("resultDisplay");
// const playerScoreDisplay = document.getElementById("playerScoreDisplay");
// let playerScore = 0;
// let computerScore = 0;

// function playGame(playerChoice) {
//   const computerChoice = choices[Math.floor(Math.random() * choices.length)];
//   let result = "";

//   if (playerChoice === computerChoice) {
//     result = "IT'S A TIE!";
//   } else {
//     switch (playerChoice) {
//       case "Rock":
//         result = computerChoice === "Scissor" ? "YOU WIN!" : "YOU LOSE!";
//         break;
//       case "Paper":
//         result = computerChoice === "Rock" ? "YOU WIN!" : "YOU LOSE!";
//         break;
//       case "Scissor":
//         result = computerChoice === "Paper" ? "YOU WIN!" : "YOU LOSE!";
//         break;
//     }
//   }

//   playerDisplay.textContent = `PLAYER: ${playerChoice}`;
//   computerDisplay.textContent = `COMPUTER: ${computerChoice}`;
//   resultDisplay.textContent = result;

//   resultDisplay.classList.remove("greenText", "redText");

//   switch (result) {
//     case "YOU WIN!":
//       resultDisplay.classList.add("greenText");
//       playerScore++;
//       playerScoreDisplay.textContent = playerScore;
//       break;
//     case "YOU LOSE!":
//       resultDisplay.classList.add("redText");
//       computerScore++;
//       computerScoreDisplay.textContent = computerScore;
//       break;
//   }
// }

// ========= For the Imgae Slider ==========
// const slides = document.querySelectorAll(".slides img");
// let slideIndex = 0;
// let intervalId = null;

// document.addEventListener("DOMContentLoaded", initializerSlider);

// function initializerSlider() {
//   if (slides.length > 0) {
//     slides[slideIndex].classList.add("displaySlide");
//     intervalId = setInterval(advanceSlide, 5000);
//   }
// }
// function showSlide(index) {
//   if (index >= slides.length) {
//     slideIndex = 0;
//   } else if (index < 0) {
//     slideIndex = slides.length - 1;
//   }
//   slides.forEach((slide) => {
//     slide.classList.remove("displaySlide");
//   });
//   slides[slideIndex].classList.add("displaySlide");
// }
// function prevSlide() {
//   clearInterval(intervalId);
//   slideIndex--;
//   showSlide(slideIndex);
// }
// function advanceSlide() {
//   slideIndex++;
//   showSlide(slideIndex);
// }
// function nextSlide() {
//   clearInterval(intervalId);
//   advanceSlide();
// }

// ======= Call Back Hell ========
// callback Hell = situation in js where callbacks are nested within other callbacks to the degree where the code is difficult to read.
// Old pattern to handel asynchronous functions
// Use promises + async await to avoid clallback Hell
// function task1(callback) {
//   setTimeout(() => {
//     console.log("Task 1 completed.");
//     callback();
//   }, 2000);
// }
// function task2(callback) {
//   setTimeout(() => {
//     console.log("Task 2 completed.");
//     callback();
//   }, 1000);
// }
// function task3(callback) {
//   setTimeout(() => {
//     console.log("Task 3 completed.");
//     callback();
//   }, 3000);
// }
// function task4(callback) {
//   setTimeout(() => {
//     console.log("Task 4 completed.");
//     callback();
//   }, 4000);
// }
// task1(() => {
//   task2(() => {
//     task3(() => {
//       task4(() => {
//         console.log("All task complete.");
//       });
//     });
//   });
// });
// ======= Promise ========
// Promise: An Object that manages asynchronous operations. Wrap a promise object around{asynchronous code}
// "I promise to return a value";
// PENDING => RESOLVED OR REJECTED
// new Pormise (resove , reject) =>{asynchronous code}
// DO THIS CHORES IN ORDER

// 1.WALK THE DOG
// 2.CLEAN THE KITCHEN
// 3.TAKE OUT THE TRASH

// function walkDog(callback) {
//   setTimeout(() => {
//     console.log(`You walk the dog.`);
//     callback();
//   }, 1000);
// }
// function cleantheKitchen(callback) {
//   setTimeout(() => {
//     console.log(`You have clean the kitchen.`);
//     callback();
//   }, 1500);
// }
// function takeOutTheTrash(callback) {
//   setTimeout(() => {
//     console.log(`You take out the trash`);
//     callback();
//   }, 500);
// }
// walkDog(() => {
//   cleantheKitchen(() => {
//     takeOutTheTrash(() => console.log(`You have completed all the tasks`));
//   });
// });

// --- Same code with promise
// function walkDog() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const dogWalked = true;
//       if (dogWalked) {
//         resolve(`You walk the dog.`);
//       } else {
//         reject(`You didn't walk the dog!`);
//       }
//     }, 1000);
//   });
// }
// function cleantheKitchen() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const kitchenCleaned = true;
//       if (kitchenCleaned) {
//         resolve(`You clean the kitchen.`);
//       } else {
//         reject("You have not clean the kitchen.");
//       }
//     }, 1500);
//   });
// }

// function takeOutTheTrash() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const trashIsOut = true;
//       if (trashIsOut) {
//         resolve(`You take out the trash.`);
//       } else {
//         reject(`You have not taken the trash out.`);
//       }
//     }, 500);
//   });
// }

// walkDog()
//   .then((value) => {
//     console.log(value);
//     return cleantheKitchen();
//   })
//   .then((value) => {
//     console.log(value);
//     return takeOutTheTrash();
//   })
//   .then((value) => {
//     console.log(value);
//     console.log("You have finished all the chores!");
//   })
//   .catch((eror) => console.error(error));

// ====== async and await =======
// Async and Await : Async => Makes a function to return a  promise
//  Await => Makes an async function wait for a Promise
// Allows you to write asynchronous code in a synchronous manner
// Async does not have resolve or reject parameters
// Everythign after Await is placed in an event queue

// Task to be completed
// 1. Wash Clothes
// 2.Go for  walk
// 3. Buy groceries

// function washClothes() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const clothesWashed = true;
//       if (clothesWashed) {
//         resolve(`You have washed the clothes.`);
//       } else {
//         reject(`You have not washed the clothes.`);
//       }
//     }, 1000);
//   });
// }
// function goForWalk() {
//   return new Promise((resolve, reject) => {
//     const walked = true;
//     if (walked) {
//       resolve(`You have gone for the walk!`);
//     } else {
//       reject(`You have not gone for the walk.`);
//     }
//   }, 500);
// }
// function buyGroceries() {
//   return new Promise((resolve, reject) => {
//     const groceriesBought = true;
//     if (groceriesBought) {
//       resolve(`You have bought the gloceries.`);
//     } else {
//       reject(`You have not bought the groceries.`);
//     }
//   }, 1500);
// }

// async function doChores() {
//   try {
//     const clothesWashedResult = await washClothes();
//     console.log(clothesWashedResult);

//     const goForWalkResult = await goForWalk();
//     console.log(goForWalkResult);

//     const buyGroceriesResult = await buyGroceries();
//     console.log(buyGroceriesResult);

//     console.log(`You have finished all the chores!`);
//   } catch (error) {
//     console.error(error);
//   }
// }
// doChores();

// ============= JSON ===============
// JSON = (Javascript Object Notation) data interchange format Used for exchanging data between a server and web application.
//  \ JSON file {Key: vlaue} or [value1, value2, value 3]
// JSON.stringify() = converts a JS object to a JSON string
// JSON.parse() = converts a JSON stirng as a JS object

// For the Stringify
// const names = ["Niraj", "Nikita", "Nikhil", "Nobita"];
// const person = {
//   name: "niraj",
//   age: "22",
//   isEmployed: "false",
//   hobbies: ["fishing", "watching movie", "playing football"],
// };
// const people = [
//   {
//     name: "Nikita",
//     age: "22",
//     address: "Lokhandwala",
//     isEmployed: "true",
//   },
//   {
//     name: "Namrata",
//     age: "21",
//     address: "chandani chowk",
//     isEmployed: "false",
//   },
//   {
//     name: "bibek",
//     age: "24",
//     address: "Biren Bajar",
//     isEmployed: "true",
//   },
//   {
//     name: "Nobita",
//     age: "Unknown",
//     address: "japan",
//     isEmployed: "false",
//   },
// ];

// console.log(names);
// console.log(person);
// console.log(people);

// const jsonString = JSON.stringify(names);
// const jsonStringPerson = JSON.stringify(person);
// const jsonStingPeople = JSON.stringify(people);

// console.log(jsonString);
// console.log(jsonStringPerson);
// console.log(jsonStingPeople);

// ------ For the Parse -----
// const jsonFirstNames = `["Niraj", "Nikita", "Nikhil", "Nobita"]`;
// const jsonSinglePersonDetail = `{
//   "name": "niraj",
//   "age": "30",
//   "isEmployed": "false",
//   "hobbies": ["fishing", "watching movie", "playing football"]
// }`;
// const jsonPeopleDetails = `[
//   {
//     "name": "Nikita",
//     "age": "22",
//     "address": "Lokhandwala",
//     "isEmployed": "true"
//   },
//   {
//     "name": "Namrata",
//     "age": "21",
//     "address": "chandani chowk",
//     "isEmployed": "false"
//   },
//   {
//     "name": "bibek",
//     "age": "24",
//     "address": "Biren Bajar",
//     "isEmployed": "true"
//   },
//   {
//     "name": "Nobita",
//     "age": "Unknown",
//     "address": "japan",
//     "isEmployed": "false"
//   }
// ]`;

// const parsedFirstName = JSON.parse(jsonFirstNames);
// const parsedSinglePersonDetail = JSON.parse(jsonSinglePersonDetail);
// const parsedjsonPeopleDetails = JSON.parse(jsonPeopleDetails);

// console.log(parsedFirstName);
// console.log(parsedSinglePersonDetail);
// console.log(parsedjsonPeopleDetails);

// ====== fetch =======
// fetch("person.json")
//   .then((response) => response.json())
//   .then((value) => console.log(value));

// fetch("names.json")
//   .then((response) => response.json())
//   .then((value) => console.log(value));

// fetch("people.json")
//   .then((response) => response.json())
//   .then((value) => console.log(value));

// fetch("people.json")
//   .then((response) => response.json())
//   .then((values) => values.forEach((value) => console.log(value.name)));

// -- fetch => Function used for making HTTP requests to fetch responses.(JSON style data, imgae, files)
// Simplifies asynchronous data fetching in javascript and used for interacting with APIs retrieve and send data asynchronusly over the web.
// fetch(url, {options})

// fetch("https://api.disneyapi.dev/character")
//   .then((response) => {
//     if (!response.ok) {
//       throw new Error("could not fetch resource");
//     }
//     return response.json();
//   })
//   .then((data) => console.log(data.data[3].name))
//   .catch((error) => console.error(error));

// ======== Async =========
// fetchData();
// async function fetchData() {
//   try {
//     const response = await fetch("https://api.disneyapi.dev/character");
//     if (!response.ok) {
//       throw new Error("Could not fetch the data");
//     }
//     const data = await response.json();
//     console.log(data);
//   } catch (error) {
//     console.error(error);
//   }
// }

//  ===== For the name of the pokemon and imgae
// async function fetchData() {
//   try {
//     const PokemonName = document
//       .getElementById("PokemonName")
//       .value.toLowerCase();
//     const response = await fetch(
//       `https://pokeapi.co/api/v2/pokemon/${PokemonName}`,
//     );
//     if (!response.ok) {
//       throw new Error("Could not fetch the data");
//     }
//     const data = await response.json();
//     const pokemonSprite = data.sprites.front_default;
//     const imgElement = document.getElementById("pokemonSprite");

//     imgElement.src = pokemonSprite;
//     imgElement.style.display = "block";
//   } catch (error) {
//     console.log(error);
//   }
// }

// ======== Weather Application =======
const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const apikey = "ca7464c1a20304a92249f9fc59b98544";

weatherForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = cityInput.value;
  if (city) {
    try {
      const weatherData = await getWeatherData(city);
      displayWeatherInfo(weatherData);
    } catch (error) {
      console.error(error);
      displayError(error);
    }
  } else {
    displayError("Please! Enter a City! Name");
  }
});

async function getWeatherData(city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;
  const response = await fetch(apiUrl);
  if (!response.ok) {
    throw new Error(`could not fetch weather data`);
  }
  return await response.json();
}
function displayWeatherInfo(data) {
  console.log(data);
  const {
    name: city,
    main: { temp, humidity },
    weather: [{ description, id }],
  } = data;
  card.textContent = "";
  card.style.display = "flex";

  const cityDisplay = document.createElement("h1");
  const tempDisplay = document.createElement("p");
  const humidityDisplay = document.createElement("p");
  const descDisplay = document.createElement("p");
  const GetweatherEmoji = document.createElement("p");

  cityDisplay.textContent = city;
  tempDisplay.textContent = `${(temp - 273.15).toFixed(1)}°C`;
  humidityDisplay.textContent = `Humidity: ${humidity}%`;
  descDisplay.textContent = description;
  GetweatherEmoji.textContent = GetWeatherEmoji(id);

  cityDisplay.classList.add("cityDisplay");
  tempDisplay.classList.add("tempDisplay");
  humidityDisplay.classList.add("humidityDisplay");
  descDisplay.classList.add("descDisplay");
  GetweatherEmoji.classList.add("weatherEmoji");

  card.appendChild(cityDisplay);
  card.appendChild(tempDisplay);
  card.appendChild(humidityDisplay);
  card.appendChild(descDisplay);
  card.appendChild(GetweatherEmoji);
}
function GetWeatherEmoji(weatherId) {
  switch (true) {
    case weatherId >= 200 && weatherId < 300:
      return "⛈";
    case weatherId >= 300 && weatherId < 400:
      return "☔︎";
    case weatherId >= 500 && weatherId < 600:
      return "⛈";
    case weatherId >= 600 && weatherId < 700:
      return "❅";
    case weatherId >= 700 && weatherId < 800:
      return "🌁";
    case weatherId === 800:
      return "☀";
    case weatherId >= 801 && weatherId < 810:
      return "☁";
    default:
      return "?";
  }
}
function displayError(message) {
  const errorDisplay = document.createElement("p");
  errorDisplay.textContent = message;
  errorDisplay.classList.add("errorDisplay");

  card.textContent = "";
  card.style.display = "flex";
  card.appendChild(errorDisplay);
}
