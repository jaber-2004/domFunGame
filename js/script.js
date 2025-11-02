let fastHeading = document.getElementById("fastHeading");
let fastInput = document.getElementById("fastInput");
let fastBtn = document.getElementById("fastBtn");
let fastErrorMsg = document.getElementById("fastErrorMsg");

let fastHidden = document.getElementById("fast");
let secondHidden = document.getElementById("second");
let thirdHidden = document.getElementById("third");
let fourthHidden = document.getElementById("fourth");

function fastFunction() {
  let inputValue = fastInput.value;
  if (inputValue === "") {
    fastErrorMsg.removeAttribute("hidden");
    fastInput.value = "";
    let lettersVoice = new SpeechSynthesisUtterance("Name Is Missing");
    speechSynthesis.speak(lettersVoice);
  } else {
    fastErrorMsg.setAttribute("hidden", true);
    fastHidden.setAttribute("hidden", true);
    secondHidden.removeAttribute("hidden");
    secondHeading.innerText = inputValue;
    fastInput.value = "";
  }
}
fastBtn.addEventListener("click", fastFunction);

fastInput.addEventListener("keydown", (event) => {
  if (event.key == "Enter") {
    fastFunction();
  }
});

let secondHeading = document.getElementById("secondHeading");
let secondInput = document.getElementById("secondInput");
let secondBtn = document.getElementById("secondBtn");
let secondErrorMsg = document.getElementById("secondErrorMsg");

function secondFunction() {
  let inputValue = secondInput.value;
  if (inputValue === "" || inputValue < 0 || inputValue > 10) {
    secondErrorMsg.removeAttribute("hidden");
    let lettersVoice = new SpeechSynthesisUtterance("Please give a number");
    speechSynthesis.speak(lettersVoice);
  } else {
    secondErrorMsg.setAttribute("hidden", true);
    secondHidden.setAttribute("hidden", true);
    thirdHidden.removeAttribute("hidden");
  }
}
secondBtn.addEventListener("click", secondFunction);

secondInput.addEventListener("keydown", (e) => {
  if (e.key == "Enter") {
    secondFunction();
  }
});

let thirdHeading = document.getElementById("thirdHeading");
let thirdInput = document.getElementById("thirdInput");
let thirdBtn = document.getElementById("thirdBtn");
let thirdErrorMsg = document.getElementById("thirdErrorMsg");

function thirdFunction() {
  let inputValue = thirdInput.value;
  if (inputValue === "") {
    thirdErrorMsg.removeAttribute("hidden");
    let lettersVoice = new SpeechSynthesisUtterance("Name Is Missing");
    speechSynthesis.speak(lettersVoice);
  } else {
    thirdErrorMsg.setAttribute("hidden", true);
    thirdHidden.setAttribute("hidden", true);
    fourthHidden.removeAttribute("hidden");
  }
}
thirdBtn.addEventListener("click", thirdFunction);

thirdInput.addEventListener("keydown", (e) => {
  if (e.key == "Enter") {
    thirdFunction();
  }
});

let fourthHeading = document.getElementById("fourthHeading");
let fourthInput = document.getElementById("fourthInput");
let fourthBtn = document.getElementById("fourthBtn");
let fourthErrorMsg = document.getElementById("fourthErrorMsg");

function fourthFunction() {
  let inputValue = fourthInput.value;
  if (inputValue === secondInput.value) {
    fourthErrorMsg.setAttribute("hidden", true);
    fourthHidden.setAttribute("hidden", true);
    gameOver.removeAttribute("hidden");
    gamecntOver.innerText = ` ${thirdInput.value} has  won the match.`;
    let lettersVoice = new SpeechSynthesisUtterance(
      ` ${thirdInput.value} has won the match.`
    );
    speechSynthesis.speak(lettersVoice);
  } else {
    fourthErrorMsg.removeAttribute("hidden");
    let lettersVoice = new SpeechSynthesisUtterance(
      " The numbers don't match."
    );
    speechSynthesis.speak(lettersVoice);
  }
}
fourthBtn.addEventListener("click", fourthFunction);

fourthInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    fourthFunction();
  }
});

let gameOver = document.getElementById("gameOver");
let gamecntOver = document.getElementById("gamecntOver");
let tryBtn = document.getElementById("tryBtn");

function gameOverFunction() {
  gameOver.setAttribute("hidden", true);
  fastHidden.removeAttribute("hidden");
}

tryBtn.addEventListener("click", gameOverFunction);
