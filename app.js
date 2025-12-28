// const minNumber = 1;
// const maxNumber = 100;
// const secretNumber = Math.floor(Math.random() * (100 - 50)) + 50;

// console.log(secretNumber);

// let guess;
// let attempts = 0;
// let running = true;

// while (running) {
//   guess = window.prompt(`Guess a number from ${minNumber} - ${maxNumber}`);
//   guess = Number(guess);
//   attempts++;
//   if (isNaN(guess)) {
//     window.alert("Please enter a number");
//   } else if (guess < minNumber || guess > maxNumber) {
//     window.alert(`Please enter a number between ${minNumber} and ${maxNumber}`);
//   } else {
//     if (guess < secretNumber) {
//       window.alert("Too low");
//     } else if (guess > secretNumber) {
//       window.alert("Too high");
//     } else {
//       window.alert(
//         `You got it the number is ${secretNumber} in ${attempts} attempts`
//       );
//       running = false;
//     }
//   }

// }
let attempts = 0;
let gold = 1200000;
const area1 = document.getElementById("gold");

const img = document.createElement("img");
img.src = "gold.png";
img.alt = "Upgraded gear";
img.width = 150;
area1.innerHTML = `Your current gold is ${gold.toLocaleString()}`;
document.getElementById("container").appendChild(img);
function upgrade(successRate, field, goldSpent, btn) {
  const area = document.getElementById(field);
  attempts++;
  gold -= goldSpent;
  area1.innerHTML = `Your current gold is ${gold.toLocaleString()}`;
  if (Math.random() < successRate) {
    area.innerHTML = "Upgraded";
    window.alert(`Upgraded in ${attempts} attempts`);
    btn.disabled = true;
    attempts = 0;
    running = false;
  } else {
    area.innerHTML = "Not upgraded";
  }
  if (gold <= 0) {
    window.alert("You are out of gold");
    location.reload();
  }
}
