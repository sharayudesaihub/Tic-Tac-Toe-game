let btns = document.querySelectorAll(".btn");
let newBtn = document.querySelector(".newbtn");
let resetBtn = document.querySelector(".resetbtn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let winpattern = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 4, 6],
  [2, 5, 8],
  [3, 4, 5],
  [6, 7, 8],
];

let turnO = true; // true => O's turn, false => X's turn

btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    let currentSymbol = turnO ? "O" : "X"; // store current player symbol
    btn.innerText = currentSymbol;
    btn.disabled = true;

    checkWinner(currentSymbol); // check winner for current player

    turnO = !turnO; // toggle turn *after* checking
  });
});

const disableAllBtns = () => {
  btns.forEach((btn) => {
    btn.disabled = true;
  });
};

const enableAllBtns = () => {
  btns.forEach((btn) => {
    btn.disabled = false;
    btn.innerText = "";
  });
};

const showWinner = (winner) => {
  msg.innerText = `🎉 Congratulations! Winner is ${winner}`;
  msgContainer.classList.remove("hide");
};

const checkWinner = (symbol) => {
  let isDraw = true;
  for (let pattern of winpattern) {
    let pos1val = btns[pattern[0]].innerText;
    let pos2val = btns[pattern[1]].innerText;
    let pos3val = btns[pattern[2]].innerText;

    if (pos1val !== "" && pos2val !== "" && pos3val !== "") {
      if (pos1val === pos2val && pos2val === pos3val) {
        showWinner(symbol);
        disableAllBtns();
        return;
      }
    }
  }

  // Check if all cells are filled (draw)
  btns.forEach((btn) => {
    if (btn.innerText === "") {
      isDraw = false;
    }
  });

  if (isDraw) {
    msg.innerText = "😐 It's a Draw!";
    msgContainer.classList.remove("hide");
  }
};

// New Game button
newBtn.addEventListener("click", () => {
  turnO = true;
  enableAllBtns();
  msgContainer.classList.add("hide");
});

// Reset button
resetBtn.addEventListener("click", () => {
  turnO = true;
  enableAllBtns();
  msgContainer.classList.add("hide");
});
