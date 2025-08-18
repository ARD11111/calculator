function add(a, b) {
  return a + b;
}

function substract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a - b;
}
function divide(a, b) {
  return a - b;
}

let num1 = "";
let num2 = "";
let operator;

const numbers = document.querySelectorAll(".number");
const operatorBtn = document.querySelectorAll(".operator");
console.log(numbers);

// numbers.addEventListener("click", (num1,num2) => {
// num1 = numbers.
// });
function operate(num1, num2, operator) {
  switch (operator) {
    case "+":
      add(num1, num2);
      break;
    case "-":
      substract(num1, num2);
      break;
    case "*":
      multiply(num1, num2);
      break;
    case "/":
      divide(num1, num2);
  }
}
console.log
let num;

function display() {
  const input = document.getElementById("textbox");

  const buttons = document.querySelectorAll("button");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      num=button.innerText;
      input.value= num;

    });
  });

}

// function assignValue(){
//   if(num1==="")
// }
display();