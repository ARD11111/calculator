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
const numbers = document.querySelectorAll(".number");

function operate() {
  a = parseInt(num1);
  b = parseInt(num2);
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
  input.value = result;
  operator = "";
  num1 = "";
  num2 = "";
  value = "";
  equal = false;

}

let value;


const input = document.getElementById("textbox");

const numBtn = document.querySelectorAll(".number");
numBtn.forEach((button) => {
  button.addEventListener("click", () => {
    value = button.innerText;

    if (num1 === "" || operator === "") {
      result = 0;
      num1 += value;
      input.value = num1;
    }

    else if (num2 === "" || equal === false) {
      num2 += value;
      input.value = num2;
    }
    console.log(num1);
    console.log(num2);



  });
});


const operatorBtn = document.querySelectorAll(".operator");
operatorBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    let t = btn.innerText;
    input.value = t;
    console.log(t);
    if (t === "=") {
      equal = true;
      operate();

    }

    if (operator === "" & t != "=" & num1 === "") {
      num1 = JSON.stringify(result);
    }
    if (operator === "" & t != "=" & num1 != "") {
      operator = t;
      console.log(`operator:${operator}`);
    }


  });
});

const clearBtn = document.getElementById("clear");
clearBtn.addEventListener("click", () => {
  input.value = "";
  operator = "";
  num1 = "";
  num2 = "";
  value = "";
  equal = false;
});







