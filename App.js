
function showDateTime() {
  document.write("<h3>1. Date & Time:</h3>");
  document.write(new Date() + "<br><br>");
}
showDateTime();


function greetUser(firstName, lastName) {
  document.write("<h3>2. Greeting:</h3>");
  document.write("Hello " + firstName + " " + lastName + "<br><br>");
}
greetUser("Ali", "Khan");



function addNumbers(a, b) {
  return a + b;
}
document.write("<h3>3. Addition:</h3>");
document.write(addNumbers(5, 10) + "<br><br>");




function calculator(num1, num2, operator) {
  if (operator === "+") return num1 + num2;
  if (operator === "-") return num1 - num2;
  if (operator === "*") return num1 * num2;
  if (operator === "/") return num1 / num2;
}
document.write("<h3>4. Calculator:</h3>");
document.write(calculator(10, 5, "*") + "<br><br>");




function square(num) {
  return num * num;
}
document.write("<h3>5. Square:</h3>");
document.write(square(4) + "<br><br>");




function factorial(num) {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}
document.write("<h3>6. Factorial:</h3>");
document.write(factorial(5) + "<br><br>");




function counting(start, end) {
  document.write("<h3>7. Counting:</h3>");
  for (let i = start; i <= end; i++) {
    document.write(i + " ");
  }
  document.write("<br><br>");
}
counting(1, 10);




function calculateHypotenuse(base, perpendicular) {
  function calculateSquare(num) {
    return num * num;
  }
  return Math.sqrt(
    calculateSquare(base) + calculateSquare(perpendicular)
  );
}
document.write("<h3>8. Hypotenuse:</h3>");
document.write(calculateHypotenuse(3, 4) + "<br><br>");




function areaRectangle(width, height) {
  return width * height;
}
document.write("<h3>9. Area of Rectangle:</h3>");
document.write(areaRectangle(5, 10) + "<br><br>");



function isPalindrome(str) {
  let reverse = str.split("").reverse().join("");
  return str === reverse;
}
document.write("<h3>10. Palindrome:</h3>");
document.write(isPalindrome("madam") + "<br><br>");




function capitalizeWords(str) {
  let words = str.split(" ");
  for (let i = 0; i < words.length; i++) {
    words[i] = words[i][0].toUpperCase() + words[i].slice(1);
  }
  return words.join(" ");
}
document.write("<h3>11. Capitalize Words:</h3>");
document.write(capitalizeWords("the quick brown fox") + "<br><br>");



function longestWord(str) {
  let words = str.split(" ");
  let longest = "";
  for (let word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }
  return longest;
}
document.write("<h3>12. Longest Word:</h3>");
document.write(longestWord("Web Development Tutorial") + "<br><br>");




function countLetter(str, letter) {
  let count = 0;
  for (let char of str) {
    if (char === letter) count++;
  }
  return count;
}
document.write("<h3>13. Letter Count:</h3>");
document.write(countLetter("JSResourceS.com", "o") + "<br><br>");




function calcCircumference(radius) {
  return 2 * Math.PI * radius;
}
function calcArea(radius) {
  return Math.PI * radius * radius;
}
document.write("<h3>14. Circle:</h3>");
document.write("Circumference: " + calcCircumference(5) + "<br>");
document.write("Area: " + calcArea(5));