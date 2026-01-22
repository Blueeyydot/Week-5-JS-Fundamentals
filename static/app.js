// =====================================================
// PART 1: JavaScript Practice Area (BLAND, TEACHING)
// =====================================================
//
// Goal of Part 1:
// Learn the patterns in a safe practice area first.
// You will reuse these exact patterns in Part 2 with GreenTech.
//
// Key patterns you will learn:
// - getElementById (connect JS to HTML)
// - addEventListener (respond to actions)
// - .value and .textContent (input and output)
// - basic validation (if + return)
// - Number() and Number.isNaN()
// - input event + .value.length for character counting

// -------------------------
// Practice example 1: Number checker (click event)
// -------------------------

const demoNumber = document.getElementById("demoNumber");
const demoBtn = document.getElementById("demoBtn");
const demoResult = document.getElementById("demoResult");

// This code runs when the user clicks the button
demoBtn.addEventListener("click", function () {
  // .value gets whatever the user typed in the input box
  const text = demoNumber.value;

  // Validation 1: blank input
  // .trim() removes spaces, so "   " becomes ""
  if (text.trim() === "") {
    demoResult.textContent = "Please enter a value.";
    return; // stop here if invalid
  }

  // Convert text to a number
  const number = Number(text);

  // Validation 2: not a number
  if (Number.isNaN(number)) {
    demoResult.textContent = "That is not a number.";
    return;
  }

  // Output result onto the page
  demoResult.textContent = "Double is: " + (number * 2);
});

// -------------------------
// Practice example 2: Character counter (input event)
// -------------------------

const demoText = document.getElementById("demoText");
const demoCharCount = document.getElementById("demoCharCount");

// "input" runs every time the user types or deletes text
demoText.addEventListener("input", function () {
  // .length counts characters in a string
  demoCharCount.textContent = demoText.value.length;
});


// =====================================================
// PART 2: Apply the same patterns to GreenTech (TASKS)
// =====================================================
//
// Rule: Do not invent new JavaScript.
// You must reuse the patterns from Part 1.
//
// You will work through these tasks in order.

// -----------------------------------------------------
// TASK 2A: GreenTech character counter (forumPost)
// -----------------------------------------------------

const forumPost = document.getElementById("forumPost");
const charCount = document.getElementById("charCount");

forumPost.addEventListener("input", () => {
  charCount.textContent = forumPost.value.length;
});


// -----------------------------------------------------
// TASK 2B: Clear form button (clearBtn)
// -----------------------------------------------------

const clearBtn = document.getElementById("clearBtn");
const fullName = document.getElementById("fullName");
const travelMode = document.getElementById("travelMode");
const carMiles = document.getElementById("carMiles");
const energyKwh = document.getElementById("energyKwh");
const recycled = document.getElementById("recycled");
const tipCategory = document.getElementById("tipCategory");
const messageArea = document.getElementById("messageArea");
const impactScore = document.getElementById("impactScore");
const ecoTip = document.getElementById("ecoTip");

travelMode.value = "";

clearBtn.addEventListener("click", () => {
  fullName.value = "";
  travelMode.value = "";
  tipCategory.value = "";
  forumPost.value = "";
  messageArea.textContent = "";
  impactScore.value = "";
  ecoTip.value = "";
  carMiles.value = 0;
  energyKwh.value = 0;
  charCount.value = 0;
  recycled.checked = false;
});

// TASK 2C:
// TASK 2D:
// ||

const calcBtn = document.getElementById("calcBtn");


calcBtn.addEventListener("click", () => {

  // Name validation
  if(fullName.value.trim() === ""){
    messageArea.textContent = "Please enter your name";
    event.preventDefault();
    return;
  }

  // Impact score calculator 
  let travel = travelMode.value || "None";

  messageArea.textContent = `Hello ${fullName.value}`;
  messageArea.textContent += `\n Travel mode selected: ${travel}`;
  event.preventDefault();

  let impact = parseFloat(carMiles.value) || 0;
  const kwh = parseFloat(energyKwh.value) || 0;

  if (travelMode.value == "Bus" && impact > 0) {
    impact /= 2;
  }

  impact += kwh * 2;

  if(recycled.checked == true && impact > 0){
    impact /= 2
  }
  
  if (!Number.isFinite(impact)) impact = 0;
  if (impact < 0) impact = 0; 
  const impactRounded = Math.round(impact * 100) / 100; 

  impactScore.textContent = impactRounded;

  // Eco tip creator
  const tips = {
    Travel: "Travelling by train is very eco‑friendly!",
    Energy: "Don't leave things on that you don't need!",
    Waste: "Recycling is very eco‑friendly!"
  };

  const selected = tipCategory.value;

  // If the category exists in tips, use it; otherwise show default
  ecoTip.textContent = tips[selected] || "No tip selected";

});
