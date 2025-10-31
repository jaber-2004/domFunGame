let fastHeading = document.getElementById("fastHeading");
let fastInput = document.getElementById("fastInput");
let fastBtn = document.getElementById("fastBtn");
let fastErrorMsg = document.getElementById("fastErrorMsg");

let fastHidden = document.getElementById("fast");
let secondHidden = document.getElementById("second");
let thirdHidden = document.getElementById("third");
let fourthHidden = document.getElementById("fourth");

fastBtn.addEventListener("click", () => {
  if (fastInput.value === "") {
    fastErrorMsg.removeAttribute("hidden");
  } else {
    fastErrorMsg.setAttribute("hidden", true);
    fastHidden.setAttribute("hidden", true);
    secondHidden.removeAttribute("hidden");
    secondHeading.innerText = fastInput.value;
  }
});

let secondHeading = document.getElementById("secondHeading");
let secondInput = document.getElementById("secondInput");
let secondBtn = document.getElementById("secondBtn");
let secondErrorMsg = document.getElementById("secondErrorMsg");

secondBtn.addEventListener("click", () => {
  if (secondInput.value === "") {
    secondErrorMsg.removeAttribute("hidden");
  } else {
    secondErrorMsg.setAttribute("hidden", true);
    secondHidden.setAttribute("hidden", true);
    thirdHidden.removeAttribute("hidden");
  }
});

let thirdHeading = document.getElementById("thirdHeading");
let thirdInput = document.getElementById("thirdInput");
let thirdBtn = document.getElementById("thirdBtn");
let thirdErrorMsg = document.getElementById("thirdErrorMsg");

thirdBtn.addEventListener("click", () => {
  if (thirdInput.value === "") {
    thirdErrorMsg.removeAttribute("hidden");
  } else {
    thirdErrorMsg.setAttribute("hidden", true);
    thirdHidden.setAttribute("hidden", true);
    fourthHidden.removeAttribute("hidden");
    fourthHeading.innerText = thirdInput.value;
  }
});

let fourthHeading = document.getElementById("fourthHeading");
let fourthInput = document.getElementById("fourthInput");
let fourthBtn = document.getElementById("fourthBtn");
let fourthErrorMsg = document.getElementById("fourthErrorMsg");

fourthBtn.addEventListener("click", () => {
  if (fourthInput.value === secondInput.value) {
    fourthErrorMsg.setAttribute("hidden", true);
    fourthHidden.setAttribute("hidden", true);
    gameOver.removeAttribute("hidden");
  } else {
    fourthErrorMsg.removeAttribute("hidden");
  }
});

let gameOver = document.getElementById("gameOver");
let gamecntOver = document.getElementById("gamecntOver");
