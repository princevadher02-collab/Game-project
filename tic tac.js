let boxs = document.querySelectorAll(".boxs");
let resertbtn = document.querySelector("#reset-btn");
let winBox = document.querySelector(".winer-box");
let msg = document.querySelector("#msg");
let Newbtn = document.querySelector("#new-btn");
let turnO = true;

let Winpattern = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [3, 4, 5],
  [6, 7, 8],
  [6, 4, 2],
  [1, 4, 7],
  [2, 5, 8],
];

boxs.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("box is click");
    if (turnO) {
      box.innerText = "o";
      box.style.backgroundColor = "red";
      turnO = false;
    } else {
      box.innerText = "x";
      box.style.backgroundColor = "green";
      turnO = true;
    }
    box.disabled = true;

    checkWinner();
  });
});

const disBtn = () => {
  for (let box of boxs) {
    box.disabled = true;
  }
};

const winmsg = (win) => {
  winBox.classList.remove("hide");
  msg.innerText = `Congratulation , Winner is ${win}`;
  disBtn();
};

const checkWinner = () => {
  for (let pattern of Winpattern) {
    let pos1 = boxs[pattern[0]].innerText;
    let pos2 = boxs[pattern[1]].innerText;
    let pos3 = boxs[pattern[2]].innerText;

    if (pos1 != "" && pos2 != "" && pos3 != "") {
      if (pos1 === pos2 && pos2 === pos3) {
        console.log("Congratulation , Winner", pos1);

        let win = pos1;
        winmsg(win);
      }
    }
  }
};

const NewGame = () => {
  for (let box of boxs) {
    turnO = true;
    winBox.classList.add("hide");
    box.innerText = "";
    box.style.backgroundColor = "bisque";
    box.disabled = false;
  }
};
Newbtn.addEventListener("click", () => {
  NewGame();
});

const Resetbtn = () => {
  for (let box of boxs) {
    box.innerText = "";
    box.style.backgroundColor = "bisque";
    winBox.classList.add("hide");
    turnO = true;
    box.disabled = false;
  }
};

resertbtn.addEventListener("click", () => {
  Resetbtn();
});
