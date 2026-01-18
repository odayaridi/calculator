let firstNumber = document.getElementsByClassName("fNumber")[0];
let lastNumber = document.getElementsByClassName("lNumber")[0];

let buttonPlus = document.getElementsByClassName("plus")[0];
let buttonMinus = document.getElementsByClassName("minus")[0];
let buttonMulti = document.getElementsByClassName("multi")[0];
let buttonDivide = document.getElementsByClassName("divide")[0];

let result = document.getElementsByClassName("result")[0];

buttonPlus.addEventListener("click", () => {
  calculate("plus");
      reset();
});
buttonMinus.addEventListener("click", () => {
  calculate("minus");
      reset();
});
buttonMulti.addEventListener("click", () => {
  calculate("multi");
      reset();
});
buttonDivide.addEventListener("click", () => {
  calculate("divide");
      reset();
});

function reset(){
    firstNumber.value="";
    lastNumber.value="";
}

function calculate(operation) {
  const fNumber = Number(firstNumber.value);
  const lNumber = Number(lastNumber.value);

  if (isNaN(fNumber) || isNaN(lNumber)) {
    result.textContent = "You should enter valid numbers!";
    return;
  }

  if (operation === "plus") {
    result.textContent = fNumber + lNumber;
  } else if (operation === "minus") {
    result.textContent = fNumber - lNumber;
  } else if (operation === "multi") {
    result.textContent = fNumber * lNumber;
  } else if (operation === "divide") {
    if (lNumber === 0 && fNumber!=0) {
      result.textContent = "You cannot divide by 0!";
    } else {
      result.textContent = fNumber / lNumber;
    }
  }
}
