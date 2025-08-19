function add(a, b) {

  result = a + b;
  return result;
}

function substract(a, b) {
  result = a - b;
  return result;
}

function multiply(a, b) {
  return result = a * b;
}
function divide(a, b) {
  if (b === 0) {

    alert("It's 0 you dumb potato");
    return result;
  }
  return result = a / b;
}

let num1 = "";
let num2 = "";
let operator = "";
let equal = false;
let a = 0;
let b = 0;
let result = 0;
let value = "";
const numbers = document.querySelectorAll(".number");


//store the input numbers in variables
function getNum(value) {
  if (num1 === "" || operator === "") {
    result = 0;
    num1 += value;
    console.log(`num1:${num1}`);
    input.value = num1;
  }

  else if (num2 === "" || equal === false) {
    num2 += value;
    input.value = num2;
    console.log(`num2:${num2}`);
  }
}

const numBtn = document.querySelectorAll(".number");
numBtn.forEach((button) => {
  button.addEventListener("click", (e) => {
    value = e.target.innerText;
    getNum(value);
  });
});


//for calculation including a decimal number
const decimal = document.getElementById("decimal");
decimal.addEventListener("click", makeDecimal);
function makeDecimal() {
  if (value != "") {

    if (parseFloat(input.value) % 1 === 0) {
      getNum(".");
      console.log(`decimal clicked: vlaue = ${value}`);

    }
  }
  console.log(`value:${value} .pressed`)
}

function operate() {
  a = parseFloat(num1);
  b = parseFloat(num2);
  switch (operator) {
    case "+":
      console.log(add(a, b));
      break;
    case "-":
      console.log(substract(a, b));
      break;
    case "*":
      console.log(multiply(a, b));
      break;
    case "/":
      console.log(divide(a, b));
  }
  console.log(`Result:${result}`)
  if (result % 1 != 0) {

    result = Math.round(result * 100) / 100;
  }
  input.value = result;
  operator = "";
  num1 = "";
  num2 = "";
  value = "";
  equal = false;

}




const input = document.getElementById("textbox");






const operatorBtn = document.querySelectorAll(".operator");
operatorBtn.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    let placeholder = e.target.innerText;
    assignOperator(placeholder);
  });
});

//assign operator and call operate function
function assignOperator(placeholder) {
  if (placeholder === "=" || placeholder ==="Enter") {
    equal = true;
    operate();

  }

  if (operator === "" && placeholder != "=" && num1 === "") {
    num1 = JSON.stringify(result);
  }
  if (operator === "" && placeholder != "=" && num1 != "") {
    operator = placeholder;
    console.log(`operator:${operator}`);
  }
  if (operator != "" && num1 != "" && num2 != "") {
    operate();
    num1 = JSON.stringify(result);
    operator = placeholder;
  }
}

const clearBtn = document.getElementById("clear");
clearBtn.addEventListener("click", clear);
function clear(){
  input.value = "";
  operator = "";
  num1 = "";
  num2 = "";
  value = "";
  equal = false;
  result = 0;
  a = 0;
  b = 0;
}

const backspace = document.getElementById("backspace");
backspace.addEventListener("click", backFun);

function backFun() {
  if (input.value === num1) {
    num1 = num1.slice(0, -1);
    console.log(`num1: ${num1}`);
  }
  if (input.value === num2) {
    num2 = num2.slice(0, -1);
    console.log(`num2: ${num2}`);
  }
  input.value = input.value.slice(0, -1);
}


//keyboard support
document.addEventListener("keydown", (e) => {
  if (e.key === "Backspace") {
    backFun();
  }
  if (e.key >= "0" && e.key <= "9") {
    getNum(e.key);
  }
  if (e.key === ".") {
    makeDecimal();
    console.log(`. pressed`)
  }
  if(e.key === "+" || e.key === "-"  || e.key === "*"  || e.key === "/"  || e.key === "=" || e.key==="Enter"){
    assignOperator(e.key);
  }
  if(e.key === "Delete"){
    clear();
  }
});





