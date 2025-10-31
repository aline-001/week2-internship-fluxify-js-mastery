// ===== COUNTDOWN TIMER =====
import { DEFAULT_TIMER_TEXT } from "../shared/constants.js";

// Timer state
let countdown;
let paused = false;
let remainingTime = 0;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const targetTimeInput = document.getElementById("targetTime");

// ===== EVENT LISTENERS =====
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

// ===== FUNCTIONS =====
function startTimer() {
  const target = new Date(targetTimeInput.value).getTime();
  if (isNaN(target)) return alert("Please choose a valid date/time!");
  
  const now = Date.now();
  remainingTime = paused ? remainingTime : target - now;
  paused = false;

  clearInterval(countdown);
  countdown = setInterval(() => {
    if (remainingTime <= 0) {
      clearInterval(countdown);
      display.textContent = "🎉 Time's up!";
      return;
    }
    remainingTime -= 1000;
    updateDisplay(remainingTime);
  }, 1000);
}

function updateDisplay(ms) {
  const days = Math.floor(ms / (1000 * 60 * 60 * 24));
  const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((ms / (1000 * 60)) % 60);
  const secs = Math.floor((ms / 1000) % 60);
  display.textContent = `${days}d : ${hours}h : ${mins}m : ${secs}s`;
}

function pauseTimer() {
  paused = true;
  clearInterval(countdown);
}

function resetTimer() {
  clearInterval(countdown);
  display.textContent = DEFAULT_TIMER_TEXT;
  paused = false;
  remainingTime = 0;
  targetTimeInput.value = "";
}
