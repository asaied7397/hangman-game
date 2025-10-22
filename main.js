let letters = "abcdefghijklmnopqrstuvwxyz";
let lettersArray = Array.from(letters);
// console.log(lettersArray);
let lettersContainer = document.querySelector(".letters");
for (i = 0; i < lettersArray.length; i++) {
  let span = document.createElement("span");
  let theLetter = document.createTextNode(lettersArray[i]);
  span.appendChild(theLetter);
  lettersContainer.appendChild(span);
  span.classList.add("letter-box");
}
let container = document.querySelector(".container");
const words = {
  progrmming: ["php", "JS", "go", "scala", "fortran", "r", "mysql", "python"],
  mouvies: [
    "Prestige",
    "Inception",
    "Parasite",
    "Interstellar",
    "Whiplash",
    "Momento",
    "Coco",
    "Up",
  ],
  people: [
    "Albert Einstein",
    "Hitchcock",
    "Alexander",
    "Cleopatra",
    "Mahatma Ghandi",
  ],
  countries: [
    "Syria",
    "Palestine",
    "Yemen",
    "Egypt",
    "Bahrain",
    "Qatar",
    "Saudi Arabia",
  ],
};
let allKeys = Object.keys(words);
let keyRandomNumber = Math.floor(Math.random() * allKeys.length);
// Category String
let keyName = allKeys[keyRandomNumber];
// Category Array
let propertyArray = words[keyName];
let wordRandomNumber = Math.floor(Math.random() * propertyArray.length);
let word = propertyArray[wordRandomNumber];
console.log(word);
document.querySelector(".game-info .category >span").innerHTML = keyName;

let lettersGuessContainer = document.querySelector(".letters-guess");
let wordAllArray = Array.from(word);
// console.log(wordAllArray);
wordAllArray.forEach((e) => {
  let emptySpan = document.createElement("span");
  if (e === " ") {
    // emptySpan.className = "with-space";
    wordAllArray.splice(wordAllArray.indexOf(e), 1);
    console.log(wordAllArray);
  }
  lettersGuessContainer.appendChild(emptySpan);
});
let guessSpans = document.querySelectorAll(".letters-guess > span");
// console.log(guessSpans);
let spansArray = Array.from(guessSpans);

let wrongTurns = 0;
document.addEventListener("click", (tar) => {
  let status = false;
  let rightTurns = 0;
  let counter = 0;

  if (tar.target.className === "letter-box") {
    tar.target.classList.add("clicked");
    let clickedLetter = tar.target.innerHTML.toLowerCase();
    // console.log(clickedLetter);
    wordAllArray.forEach((wordLetter, wordIndex) => {
      if (clickedLetter === wordLetter.toLowerCase()) {
        status = true;
        rightTurns++;
        spansArray.forEach((span, spanIndex) => {
          if (wordIndex === spanIndex) {
            span.innerHTML = clickedLetter.toUpperCase();
            document.getElementById("success").play();
            // console.log(wordLetter, wordIndex, span, spanIndex);
          }
        });
      }
    });

    for (i = 0; i < spansArray.length; i++) {
      if (spansArray[i].innerHTML !== "") {
        counter++;
        // document.getElementById("success").play();
        // console.log(counter);

        if (wordAllArray[i] === " ") {
          counter++;
          console.log(counter);
        }

        if (counter === spansArray.length) {
          // console.log(counter);
          youWon();
          lettersContainer.classList.add("finished");
        }
      }
    }

    if (status !== true) {
      let theDraw = document.querySelector(".hangman-draw");
      wrongTurns++;
      theDraw.classList.add(`wrong-${wrongTurns}`);
      document.getElementById("fail").play();
      if (wrongTurns === 5) {
        endGame();
        lettersContainer.classList.add("finished");
      }
    }
    // else {
    //   youWon();
    //   document.getElementById("success").play();
    // }
  }
});

function youWon() {
  let finish = document.createElement("div");
  let finishText = document.createTextNode(
    `Congratulations You Won The Game as The Word Is 
    ${word}`
  );
  finish.className = "popup";
  finish.appendChild(finishText);
  container.appendChild(finish);
  document.getElementById("success").play();
}

function endGame() {
  let finish = document.createElement("div");
  let finishText = document.createTextNode(`Game Over , The Word Is ${word}`);
  finish.className = "popup";
  finish.appendChild(finishText);
  container.appendChild(finish);
  document.getElementById("fail").play();
}
