const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const operator = document.getElementById("operator");
const buttons = document.querySelectorAll("button");

let correctAnswer;

function checkAnswer(e) {
  const chosenAnswer = e.target.textContent;
  if (chosenAnswer == correctAnswer) {
    console.log("You are correct!");
    initialize();
  } else {
    console.log("You are wrong!");
  }
}

buttons.forEach((button) => {
  button.addEventListener("click", checkAnswer);
});

function initialize() {
  // random 1-100
  let randomNumber1 = Math.floor(Math.random() * 50) + 1;
  let randomNumber2 = Math.floor(Math.random() * 50) + 1;

  //random 1-4
  let randomTwo = Math.floor(Math.random() * 2) + 1;
  let randomFour = Math.floor(Math.random() * 4);

  switch (randomTwo) {
    case 1: //add
      correctAnswer = randomNumber1 + randomNumber2;
      num1.textContent = randomNumber1;
      num2.textContent = randomNumber2;
      operator.textContent = "+";
      break;
    case 2: //minus
      correctAnswer = randomNumber1 - randomNumber2;
      num1.textContent = randomNumber1;
      num2.textContent = randomNumber2;
      operator.textContent = "-";
      break;
  }

  buttons.forEach((item, index, arr) => {
    if (index == randomFour) {
      item.textContent = correctAnswer;
    } else {
      item.textContent = Math.floor(Math.random() * 50) + 1;
    }
  });
}

initialize();
