const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

let currentInput = "0";
let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;
let expression = "";

function updateDisplay() {
    display.value = expression || currentInput;
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (value >= "0" && value <= "9") {
            if (waitingForSecondNumber) {
                currentInput = value;
                waitingForSecondNumber = false;
            } else {
                currentInput = currentInput === "0"
                    ? value
                    : currentInput + value;
            }

            if (operator !== null) {
                expression = `${firstNumber} ${operator} ${currentInput}`;
            } else {
                expression = currentInput;
            }
        }

        else if (value === ".") {
            if (waitingForSecondNumber) {
                currentInput = "0.";
                waitingForSecondNumber = false;
            } else if (!currentInput.includes(".")) {
                currentInput += ".";
            }

            if (operator !== null) {
                expression = `${firstNumber} ${operator} ${currentInput}`;
            } else {
                expression = currentInput;
            }
        }

        else if (value === "C") {
            currentInput = "0";
            firstNumber = null;
            operator = null;
            waitingForSecondNumber = false;
            expression = "";
        }

        else if (value === "⌫") {
            if (!waitingForSecondNumber) {
                currentInput = currentInput.length > 1
                    ? currentInput.slice(0, -1)
                    : "0";

                if (operator !== null) {
                    expression = `${firstNumber} ${operator} ${currentInput}`;
                } else {
                    expression = currentInput;
                }
            }
        }

        else if (value === "%") {
            currentInput = String(Number(currentInput) / 100);
            expression = currentInput;
        }

        else if (["+", "−", "×", "÷"].includes(value)) {
            firstNumber = Number(currentInput);
            operator = value;
            expression = `${currentInput} ${value}`;
            waitingForSecondNumber = true;
        }

        else if (value === "=") {
            if (operator !== null && firstNumber !== null) {
                const secondNumber = Number(currentInput);
                let result;

                switch (operator) {
                    case "+":
                        result = firstNumber + secondNumber;
                        break;
                    case "−":
                        result = firstNumber - secondNumber;
                        break;
                    case "×":
                        result = firstNumber * secondNumber;
                        break;
                    case "÷":
                        result = secondNumber === 0
                            ? "Error"
                            : firstNumber / secondNumber;
                        break;
                }

                const answer = typeof result === "number"
                    ? String(Number(result.toPrecision(10)))
                    : result;

                expression = answer;
                currentInput = answer;

                firstNumber = null;
                operator = null;
                waitingForSecondNumber = true;
            }
        }

        updateDisplay();
    });
});

updateDisplay();
