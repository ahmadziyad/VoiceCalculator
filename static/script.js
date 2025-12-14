let currentOperand = '';
let previousOperand = '';
let operation = undefined;

const currentOperandTextElement = document.getElementById('current-operand');
const previousOperandTextElement = document.getElementById('previous-operand');

function clearDisplay() {
    currentOperand = '0';
    previousOperand = '';
    operation = undefined;
    updateDisplay();
}

function deleteNumber() {
    if (currentOperand === '0') return;
    currentOperand = currentOperand.toString().slice(0, -1);
    if (currentOperand === '') currentOperand = '0';
    updateDisplay();
}

function appendNumber(number) {
    if (number === '.' && currentOperand.includes('.')) return;
    if (currentOperand === '0' && number !== '.') {
        currentOperand = number.toString();
    } else {
        currentOperand = currentOperand.toString() + number.toString();
    }
    updateDisplay();
}

function chooseOperation(op) {
    if (currentOperand === '') return;
    if (previousOperand !== '') {
        compute();
    }
    operation = op;
    previousOperand = currentOperand;
    currentOperand = '';
    updateDisplay();
}

async function compute() {
    let computation;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    if (isNaN(prev) || isNaN(current)) return;

    try {
        const response = await fetch('/calculate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                num1: prev,
                num2: current,
                operator: operation
            }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            alert('Error: ' + errorData.detail);
            return;
        }

        const data = await response.json();
        currentOperand = data.result;
        operation = undefined;
        previousOperand = '';
        updateDisplay();
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to calculate');
    }
}

function updateDisplay() {
    currentOperandTextElement.innerText = currentOperand;
    if (operation != null) {
        previousOperandTextElement.innerText = `${previousOperand} ${operation}`;
    } else {
        previousOperandTextElement.innerText = '';
    }
}

// Chat Logic
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');

function handleChatEnter(event) {
    if (event.key === 'Enter') {
        sendChat();
    }
}

async function sendChat() {
    const message = chatInput.value;
    if (message.trim() === '') return;

    addMessage(message, 'user');
    chatInput.value = '';

    try {
        const response = await fetch('/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: message }),
        });

        const data = await response.json();
        addMessage(data.response, 'bot');

        if (data.result !== null) {
            currentOperand = data.result.toString();
            operation = undefined;
            previousOperand = '';
            updateDisplay();
        }
    } catch (error) {
        console.error('Error:', error);
        addMessage('Sorry, I encountered an error.', 'bot');
    }
}

function addMessage(text, sender) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', sender);
    messageElement.innerText = text;
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

clearDisplay();
