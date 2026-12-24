const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b;

function calculate(num1, num2, operator) {
  switch (operator) {
    case "+":
      return num1 + num2;
    case "-":
      return num1 - num2;
    case "*":
      return num1 * num2;
    case "/":
      return num2 === 0 ? "Error: Cannot divide by zero" : num1 / num2;
    case "%":
      return num1 % num2;
    default:
      return "Error: Invalid operator";
  }
}

const operations = ["+", "-", "*", "/"];

let currentInput = "0";
let expression = [];
let answer = 0;

const displayCurrent = document.querySelector(".display-current");
const displayHistory = document.querySelector(".display-history");
const keypad = document.querySelector(".keypad");

keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) return;

  let buttonDatasetKey = Object.keys(button.dataset)[0];
  let buttonDatasetValue = button.dataset[buttonDatasetKey];

  switch (buttonDatasetKey) {
    case "num":
      if (currentInput === "equals") {
        currentInput = "0";
        expression = [];
        answer = 0;
      }

      if (operations.includes(currentInput)) {
        if (buttonDatasetValue === "%") break;
        expression.push(currentInput);
        console.log("expression=", expression);
        currentInput = "0";
      }

      if (currentInput === "0") {
        if (buttonDatasetValue === "%") break;

        if (buttonDatasetValue !== ".") {
          currentInput = buttonDatasetValue;
          console.log(currentInput);
          break;
        }
      }

      if (buttonDatasetValue === "." && currentInput.includes(".")) break;
      if (currentInput.at(-1) === "%" && buttonDatasetValue === "%") break;

      currentInput += buttonDatasetValue;
      console.log(currentInput);
      break;

    case "op":
      if (currentInput === "equals") {
        currentInput = buttonDatasetValue;
      }

      if (operations.includes(currentInput)) {
        currentInput = buttonDatasetValue;
        console.log(currentInput);
        break;
      }

      expression.push(currentInput);
      currentInput = buttonDatasetValue;
      console.log("expression=", expression);
      console.log(currentInput);
      break;

    case "action":
      if (buttonDatasetValue === "clear") {
        currentInput = "0";
        expression = [];
        console.log("expression=", expression);
        console.log(currentInput);
        break;
      }

      if (buttonDatasetValue === "delete") {
        if (operations.includes(currentInput)) {
          currentInput = expression.at(-1);
          expression.pop();
          console.log("expression=", expression);
          console.log(currentInput);
          break;
        }

        if (currentInput.length > 1) {
          currentInput = currentInput.slice(0, -1);
          console.log(currentInput);
          break;
        }

        currentInput = "0";
        console.log(currentInput);
        break;
      }

      if (buttonDatasetValue === "equals") {
        if (currentInput === "equals") break;

        if (operations.includes(currentInput)) {
          break;
        }

        expression.push(currentInput);
        currentInput = buttonDatasetValue;
        console.log("expression=", expression);

        expression = expression.map((x) => {
          if (operations.includes(x)) return x;

          if (x.at(-1) === "%") {
            let decimalPlace = 2;

            if (x.includes(".")) {
              let xSplit = x.slice(0, -1).split(".");
              decimalPlace += xSplit[1].length;
              console.log(decimalPlace);
            }

            x = Number(x.slice(0, -1)) * 0.01;
            x = x.toFixed(decimalPlace);
          } else if (x.includes(".")) {
            let xSplit = x.slice(0, -1).split(".");
            decimalPlace += xSplit[1].length;
            console.log(decimalPlace);

            x = Number(x);
            x = x.toFixed(decimalPlace);
          } else {
            x = parseInt(x);
          }

          return x;
        });

        while (true) {
          if (!expression.includes("*") && !expression.includes("/")) break;

          let firstOccurence = expression.findIndex(
            (operation) => operation === "*" || operation === "/",
          );
          let num1 = expression.at(firstOccurence - 1);
          let num2 = expression.at(firstOccurence + 1);
          let operator = expression.at(firstOccurence);

          let answer = calculate(num1, num2, operator);
          console.log("answer=", answer);

          expression[firstOccurence - 1] = answer;
          expression.splice(firstOccurence, 1)[0];
          expression.splice(firstOccurence, 1)[0];
          console.log("expression=", expression);
        }

        while (true) {
          if (!expression.includes("+") && !expression.includes("-")) break;

          let firstOccurence = expression.findIndex(
            (operation) => operation === "+" || operation === "-",
          );
          let num1 = expression.at(firstOccurence - 1);
          let num2 = expression.at(firstOccurence + 1);
          let operator = expression.at(firstOccurence);

          answer = calculate(num1, num2, operator);
          console.log("answer=", answer);

          expression[firstOccurence - 1] = answer;
          expression.splice(firstOccurence, 1)[0];
          expression.splice(firstOccurence, 1)[0];
          console.log("expression=", expression);
        }

        expression[0] = String(expression.at(0));
        displayCurrent.textContent = expression[0];
        break;
      }

      break;
    default:
  }

  if (currentInput !== "equals") {
    let displayHistoryStr = "";

    expression.map((x) => {
      if (operations.includes(x)) {
        displayHistoryStr += ` ${x} `;
      } else {
        if (x) displayHistoryStr += x;
      }
    });

    if (operations.includes(currentInput)) {
      displayHistoryStr += ` ${currentInput} `;
    } else {
      displayHistoryStr += currentInput;
    }

    displayHistory.textContent = displayHistoryStr;
  }

  if (currentInput !== "equals") displayCurrent.textContent = currentInput;
});

displayHistory.textContent = currentInput;
displayCurrent.textContent = currentInput;
