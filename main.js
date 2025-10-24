import {words} from "./words.js";

const titleEl = document.querySelector(".title");
const inputEl = document.querySelector(".input");
const scoreEl = document.querySelector(".score-inner");
const secundEl = document.querySelector(".time-secund");
const minuteEl = document.querySelector(".time-minute");
const overlayEl = document.querySelector(".overlay");
const restartBtn = overlayEl.querySelector("button");
const finalScore = document.querySelector(".final-score") 

let score = 0 
let time = 10;
let randomWord;
let intervalId;

function updateTimerDisplay() {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  minuteEl.textContent = minutes.toString().padStart(2, "0");
  secundEl.textContent = seconds.toString().padStart(2, "0");
}
updateTimerDisplay();

function randomWordFn() {
  randomWord = words[Math.floor(Math.random() * words.length)];
  titleEl.textContent = randomWord;
}
randomWordFn();

function inputEvent(status = "success") {
  if (status === "success") {
    inputEl.style.outline = "4px solid #123456";
    inputEl.style.color = "#123456";
  } else {
    inputEl.style.outline = "4px solid red";
    inputEl.style.color = "red";
  }
}

inputEl.addEventListener("input", () => {
  const inputValue = inputEl.value.trim();

  if (inputValue.length !== randomWord.length) return;

  if (inputValue === randomWord) {
    inputEvent("success");
    inputEl.value = "";
    score++;
      scoreEl.textContent = score;
    time += 3; 
    randomWordFn();
    updateTimerDisplay();
  } else {
    inputEvent("error");
  }
});

function startTimer() {
  clearInterval(intervalId);
  intervalId = setInterval(() => {
    if (time <= 0) {
        clearInterval(intervalId);
        finalScore.textContent = score;
      overlayEl.classList.remove("hidden");
    } else {
      time--;
      updateTimerDisplay();
    }
  }, 1000);
}

startTimer();

restartBtn.addEventListener("click", () => {
    overlayEl.classList.add("hidden");
    score = 0;
  time = 10;
  scoreEl.textContent = score;
  inputEl.value = "";
  randomWordFn();
  updateTimerDisplay();
  inputEl.focus();
  startTimer();
});
