const redLight = document.getElementById('red-light');
const yellowLight = document.getElementById('yellow-light');
const greenLight = document.getElementById('green-light');

const autoBtn = document.getElementById('auto-btn');
const redBtn = document.getElementById('red-btn');
const yellowBtn = document.getElementById('yellow-btn');
const greenBtn = document.getElementById('green-btn');

let autoInterval = null;
let currentState = 0; // 0: Red, 1: Yellow, 2: Green

function resetLights() {
    redLight.classList.remove('active');
    yellowLight.classList.remove('active');
    greenLight.classList.remove('active');
}

function resetButtons() {
    autoBtn.classList.remove('active-btn');
    redBtn.classList.remove('active-btn');
    yellowBtn.classList.remove('active-btn');
    greenBtn.classList.remove('active-btn');
}

function setLight(color) {
    resetLights();
    if (color === 'red') {
        redLight.classList.add('active');
    } else if (color === 'yellow') {
        yellowLight.classList.add('active');
    } else if (color === 'green') {
        greenLight.classList.add('active');
    }
}

function startAutoMode() {
    stopAutoMode();
    resetButtons();
    autoBtn.classList.add('active-btn');
    
    updateAutoSequence();
}

function updateAutoSequence() {
    if (currentState === 0) {
        setLight('red');
        autoInterval = setTimeout(() => {
            currentState = 2; // Next is Green
            updateAutoSequence();
        }, 3000);
    } else if (currentState === 2) {
        setLight('green');
        autoInterval = setTimeout(() => {
            currentState = 1; // Next is Yellow
            updateAutoSequence();
        }, 3000);
    } else if (currentState === 1) {
        setLight('yellow');
        autoInterval = setTimeout(() => {
            currentState = 0; // Next is Red
            updateAutoSequence();
        }, 1500);
    }
}

function stopAutoMode() {
    if (autoInterval) {
        clearTimeout(autoInterval);
        autoInterval = null;
    }
}

// Event Listeners
autoBtn.addEventListener('click', () => {
    currentState = 0;
    startAutoMode();
});

redBtn.addEventListener('click', () => {
    stopAutoMode();
    resetButtons();
    redBtn.classList.add('active-btn');
    setLight('red');
});

yellowBtn.addEventListener('click', () => {
    stopAutoMode();
    resetButtons();
    yellowBtn.classList.add('active-btn');
    setLight('yellow');
});

greenBtn.addEventListener('click', () => {
    stopAutoMode();
    resetButtons();
    greenBtn.classList.add('active-btn');
    setLight('green');
});

// Start auto mode by default
startAutoMode();
