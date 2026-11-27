/*   1. Personalized Greeting

var name = prompt("Enter your name:");
var age = prompt("Enter your age:");
var birthYear = 2026 - Number(age);
console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);

/*   2. Currency Converter

var egp = Number(prompt("Enter amount in EGP:"));
var usd = egp / 47.22;
var eur = egp / 54.35;
var gbp = egp / 61.95;
console.log(
    egp + " EGP = $" + usd.toFixed(2) +
    " USD, €" + eur.toFixed(2) +
    " EUR, £" + gbp.toFixed(2) + " GBP"
);

/*    3. Even or Odd Checker

var num=prompt("enter a number")
if (num%2==0)
{
    console.log(num+" is an even number")
}
else{
    console.log(num+ " is an odd number")
}
 */

/*    4. Time of Day Greeting

var hour = Number(prompt("enter hour"));

if(hour >= 0 && hour <= 11)
{
    console.log("Good morning!");
}
else if(hour >= 12 && hour <= 17)
{
    console.log("Good afternoon!");
}
else if(hour >= 18 && hour <= 23)
{
    console.log("Good evening!");
}
 */

/*   5. Average Score Calculator

var subject1=Number(prompt("enter score first subject"))
var subject2=Number(prompt("enter score second subject"))
var subject3=Number(prompt("enter score third subject"))
var avg=(subject1+subject2+subject3)/3
if (avg>=50)
{
    console.log("Average: "+avg.toFixed(2)+", Status: Pass")
}
else
{
    console.log("Average: "+avg.toFixed(2)+", Status: Fail")
}
    */

/*   6. Simple Calculator

var num1=Number(prompt("enter first number"))
var num2=Number(prompt("enter second number"))
var operator=prompt("enter operator")
switch(operator){
    case '+':
        var sum=num1+num2
        console.log(num1+" + "+num2+" = "+sum)
        break
    case '-':
        var sub=num1-num2
        console.log(num1+" - "+num2+" = "+sub)
        break
    case '*':
        var mul=num1*num2
        console.log(num1+" * "+num2+" = "+mul)
        break
    case '/':
        var div=num1/num2
        console.log(num1+" / "+num2+" = "+div)
        break

}
 */

/*  7. Multiplication Table

var num=Number(prompt("enter number"))
for(var i=1; i<=10;i++)
{
    var mul=num*i
    console.log(num+" x "+i+" = "+mul+"\n")
}
*/


/*   8. Even Numbers Printer

for(var i=2; i<=10 ; i++){
    if(i%2==0)
    {
        console.log(i)
    }
} */

/*  9. Factorial Calculator

var fact=1
for(var i=5 ; i>=1; i--){
    
    fact=fact*i
}
console.log(fact) */

/*  10. Smallest Integer Finder

var n=1

while(n*n <=50){
    n++
  
}
console.log(n) */

/*  11. Value Swapper

var num1 = Number(prompt("Enter first number:"))
var num2 = Number(prompt("Enter second number:"))
num1 = num1 + num2
num2 = num1 - num2
num1 = num1 - num2 
console.log("After Swapping: num1="+num1+", num2="+num2) */


/*   12. Movie Access Checker

var age = Number(prompt("Enter your age"));
var ticket = prompt("Do you have a ticket? (yes/no)") === "yes";

if (age >= 18 || ticket === true) {
    console.log("Access granted: true");
}
else {
    console.log("Access granted: false");
} */

/*   13. Largest Number Finder

var num1=Number(prompt("enter first number"))
var num2=Number(prompt("enter second number"))
var num3=Number(prompt("enter third number"))
if(num1>num2){
    if(num1>num3){
        console.log("Largest number is: "+num1)
    }
    else{
        console.log("Largest number is: "+num3)
    }
}
else{
    if(num2>num3)
    {
        console.log("Largest number is: "+num2)
    }
    else{
   
    console.log("Largest number is: "+num3)
    
}
}
 */

/*  14. Salary Calculator

var hours = Number(prompt("Enter hours worked:"));
var rate = Number(prompt("Enter hourly rate:"));

var regular = 0;
var overtime = 0;
var total = 0;

if (hours > 40) {
    regular = 40 * rate;
    overtime = (hours - 40) * rate * 1.5;
}
else {
    regular = hours * rate;
    overtime = 0;
}

total = regular + overtime;

console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);*/

/*   15. BMI Calculator

var weight=Number(prompt("enter your weight"))
var height=Number(prompt("enter your height"))
var bmi=weight/(height*height)
if(bmi<18.5){
    console.log("BMI: "+bmi.toFixed(2)+ " - "+"Underweight")
}
else if(bmi>=18.5 && bmi<=24.9){
    console.log("BMI: "+bmi.toFixed(2)+ " - "+"Normal weight")
}
else if(bmi>=25 && bmi<=29.9){
    console.log("BMI: "+bmi.toFixed(2)+ " - "+"Overweight")
}
else{
    console.log("BMI: "+bmi.toFixed(2)+ " - "+"Obese")
}*/

/*  16. Shopping Cart Total

var amount = Number(prompt("Enter purchase amount:"));
var tax=amount*0.10
if (amount>100){
    var discount=amount*0.05
    final=amount+tax-discount
    console.log("Subtotal: $"+amount+", Tax: $"+tax+", Discount: $"+discount+", Final: $"+final);
}
else{
    discount=0
    final=amount+tax
    console.log("Subtotal: $"+amount+", Tax: $"+tax+", Discount: $"+discount+", Final: $"+final);
}*/

/*    17. ATM Simulator

var operation=Number(prompt("enter number of operation"))
switch(operation){
    case 1:
        var currentBalance = Number(prompt("Enter current balance"));
        console.log("Your balance is: $"+currentBalance);
        break
    case 2:
        var amount=Number(prompt("enter amount"))
        var currentBalance = Number(prompt("Enter current balance"));
        var withdrew= currentBalance-amount
        console.log("Withdrew $"+amount+". New balance: $"+withdrew);
        break
    case 3:
        var amount=Number(prompt("enter amount"))
        var currentBalance = Number(prompt("Enter current balance"));
        var deposit= currentBalance+amount
        console.log("Deposited $"+amount+". New balance: $"+deposit);
        break
    default:
        console.log("Invalid operation");
    
}

 */

/* 18. FizzBuzz
var result = "";

for (var i = 1; i <= 100; i++) {

    if (i > 1) {
        result += " ";
    }

    if (i % 3 == 0 && i % 5 == 0) {
        result += "FizzBuzz";
    }
    else if (i % 3 == 0) {
        result += "Fizz";
    }
    else if (i % 5 == 0) {
        result += "Buzz";
    }
    else {
        result += i;
    }
}

console.log(result);*/

/*  19. Star Pattern Printer

var rows = Number(prompt("Enter number of rows"));
var result = "";

for (var i = 1; i <= rows; i++) {
    for (var j = 1; j <= i; j++) {
        result += "*";
    }

    if (i < rows) {
        result += "\n";
    }
}

console.log(result); */

/*   20. Right Triangle Pattern Printer

var rows = Number(prompt("Enter number of rows"));
var result = "";

for (var i = 1; i <= rows; i++) {
    var line = "";

    for (var j = 1; j <= rows - i; j++) {
        line += " ";
    }

    for (var k = 1; k <= i; k++) {
        line += "*";
    }

    result += line;

    if (i < rows) {
        result += "\n";
    }
}

console.log(result); */