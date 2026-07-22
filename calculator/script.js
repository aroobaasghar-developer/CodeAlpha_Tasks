/* ========== SIMPLE CALCULATOR ========== */

// --- Select Elements ---
const currentDisplay = document.getElementById('current');
const previousDisplay = document.getElementById('previous');
const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const equalsButton = document.getElementById('equals');
const clearButton = document.getElementById('clear');
const deleteButton = document.getElementById('delete');

// --- State Variables ---
let currentNumber = '0';
let previousNumber = '';
let operation = null;
let shouldResetScreen = false;

// --- Update Display ---
function updateDisplay() {
    currentDisplay.textContent = currentNumber;
    if (operation !== null) {
        const symbols = { 'add': '+', 'subtract': '−', 'multiply': '×', 'divide': '÷' };
        previousDisplay.textContent = `${previousNumber} ${symbols[operation]}`;
    } else {
        previousDisplay.textContent = previousNumber;
    }
}

// --- Append Number ---
function appendNumber(number) {
    if (shouldResetScreen) {
        currentNumber = '';
        shouldResetScreen = false;
    }
    if (number === '.' && currentNumber.includes('.')) return;
    if (currentNumber === '0' && number !== '.') {
        currentNumber = number;
    } else {
        currentNumber += number;
    }
    updateDisplay();
}

// --- Choose Operator ---
function chooseOperator(selectedOp) {
    if (operation !== null && !shouldResetScreen) calculate();
    operation = selectedOp;
    previousNumber = currentNumber;
    shouldResetScreen = true;
    operatorButtons.forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-action="${selectedOp}"]`).classList.add('active');
    updateDisplay();
}

// --- Calculate ---
function calculate() {
    if (operation === null || shouldResetScreen) return;
    const prev = parseFloat(previousNumber);
    const current = parseFloat(currentNumber);
    if (isNaN(prev) || isNaN(current)) return;

    let result;
    switch (operation) {
        case 'add': result = prev + current; break;
        case 'subtract': result = prev - current; break;
        case 'multiply': result = prev * current; break;
        case 'divide': result = current === 0 ? 'Error' : prev / current; break;
        default: return;
    }

    if (typeof result === 'number') {
        result = Math.round(result * 1000000000) / 1000000000;
    }

    currentNumber = result.toString();
    operation = null;
    previousNumber = '';
    shouldResetScreen = true;
    operatorButtons.forEach(btn => btn.classList.remove('active'));
    updateDisplay();
}

// --- Clear All ---
function clearAll() {
    currentNumber = '0';
    previousNumber = '';
    operation = null;
    shouldResetScreen = false;
    operatorButtons.forEach(btn => btn.classList.remove('active'));
    updateDisplay();
}

// --- Delete Last Digit ---
function deleteDigit() {
    if (shouldResetScreen) return;
    currentNumber = currentNumber.length === 1 ? '0' : currentNumber.slice(0, -1);
    updateDisplay();
}

// --- Animate Button ---
function animateButton(button) {
    button.classList.add('pressed');
    setTimeout(() => button.classList.remove('pressed'), 100);
}

// --- Click Handlers ---
numberButtons.forEach(btn => btn.addEventListener('click', () => {
    appendNumber(btn.dataset.number);
    animateButton(btn);
}));

operatorButtons.forEach(btn => btn.addEventListener('click', () => {
    chooseOperator(btn.dataset.action);
    animateButton(btn);
}));

equalsButton.addEventListener('click', () => { calculate(); animateButton(equalsButton); });
clearButton.addEventListener('click', () => { clearAll(); animateButton(clearButton); });
deleteButton.addEventListener('click', () => { deleteDigit(); animateButton(deleteButton); });

// --- Keyboard Support ---
document.addEventListener('keydown', (e) => {
    const key = e.key;
    if ((key >= '0' && key <= '9') || key === '.') {
        appendNumber(key);
        const btn = document.querySelector(`[data-number="${key}"]`);
        if (btn) animateButton(btn);
    }
    if (key === '+') { chooseOperator('add'); animateButton(document.querySelector('[data-action="add"]')); }
    if (key === '-') { chooseOperator('subtract'); animateButton(document.querySelector('[data-action="subtract"]')); }
    if (key === '*') { chooseOperator('multiply'); animateButton(document.querySelector('[data-action="multiply"]')); }
    if (key === '/') { e.preventDefault(); chooseOperator('divide'); animateButton(document.querySelector('[data-action="divide"]')); }
    if (key === 'Enter' || key === '=') { calculate(); animateButton(equalsButton); }
    if (key === 'Escape') { clearAll(); animateButton(clearButton); }
    if (key === 'Backspace') { deleteDigit(); animateButton(deleteButton); }
});