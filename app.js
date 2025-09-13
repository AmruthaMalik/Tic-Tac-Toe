let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".Reset-btn");
let newGameBtn = document.querySelector(".New-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let trunO = true;
let movesCount = 0; // Tracks total moves

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetGame = () => {
  trunO = true;
  movesCount = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (trunO === true) {
      box.innerText = "O";
      trunO = false;
    } else {
      box.innerText = "X";
      trunO = true;
    }
    box.disabled = true;
    movesCount++;

    checkWinner();

    // Check for draw case
    if (movesCount === 9 && msgContainer.classList.contains("hide")) {
      msg.innerText = "It's a draw!";
      msgContainer.classList.remove("hide");
    }
  });
});

const diableBoxes = () => {
  boxes.forEach((box) => {
    box.disabled = true;
  });
};

const enableBoxes = () => {
  boxes.forEach((box) => {
    box.disabled = false;
    box.innerText = "";
  });
};

const showWinner = (Winner) => {
  msg.innerText = "Congratulations, Winner is " + Winner;
  msgContainer.classList.remove("hide");
  diableBoxes();
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        showWinner(pos1Val);
        return;
      }
    }
  }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
