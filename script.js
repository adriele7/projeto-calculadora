const calculator = document.querySelector('.calculator');
const keys = calculator.querySelector('.calculator-keys');
const display = document.getElementById('calculator-screen');
let firstValue = null;
let operator = null;
let waitingForSecondValue = false;
keys.addEventListener('click', e => {
    if (e.target.matches('button')) {
        const key = e.target;
        const action = key.dataset.action;
        const keyContent = key.textContent;
        const displayedNum = display.value;
        if (!action) {
            if (displayedNum === '0' || waitingForSecondValue) {
                display.value = keyContent;
                waitingForSecondValue = false;
            } else {
                display.value = displayedNum + keyContent;
            }
        }
        if (action === 'decimal') {
            if (!displayedNum.includes('.')) {
                display.value = displayedNum + '.';
            }
            if (waitingForSecondValue) {
                display.value = '0.';
                waitingForSecondValue = false;
            }
        }
        if (
            action === 'add' ||
            action === 'subtract' ||
            action === 'multiply' ||
            action === 'divide'
        ) {
            const result = calculate(firstValue, displayedNum, operator);
            firstValue = result;
            display.value = result;
            operator = action;
            waitingForSecondValue = true;
        }
        if (action === 'calculate') {
            const result = calculate(firstValue, displayedNum, operator);
            display.value = result;
            firstValue = result;
            operator = null;
            waitingForSecondValue = true;
        }
        if (action === 'clear') {
            display.value = '0';
            firstValue = null;
            operator = null;
            waitingForSecondValue = false;
        }
    }
});
function calculate(n1, n2, op) {
    const num1 = parseFloat(n1);
    const num2 = parseFloat(n2);
    if (!op) return num2;
    if (op === 'add') return num1 + num2;
    if (op === 'subtract') return num1 - num2;
    if (op === 'multiply') return num1 * num2;
    if (op === 'divide') return num1 / num2;
}