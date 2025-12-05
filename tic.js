// let currentPlayer = "X";
// let game = ["", "", "", "", "", "", "", "", ""];
// let gameOver = false;


// function start(cell, index) {
//   if (game[index] === "" && !gameOver) {
//     game[index] = currentPlayer;
//     cell.innerText = currentPlayer;

//     // if (checkWinner()) {
//     //   document.getElementById("result").innerText = currentPlayer + " WINS";

//     //   gameOver = true;
//     //   return;
//     // }
//     let winningPattern = checkWinner();
//     if (winningPattern) {
//       document.getElementById("result").innerText = currentPlayer + " WINS!";
//       drawLine(winningPattern);
//       gameOver = true;
//       return;
//     }


//     let isDraw = true;
//     for (let i = 0; i < game.length; i++) {
//       if (game[i] === "") {
//         isDraw = false;
//         break;
//       }
//     }
//     if (isDraw) {
//       document.getElementById("result").innerText = "IT'S A DRAW";
//       gameOver = true;
//       return;
//     }
//     if (currentPlayer === "X") {
//       currentPlayer = "O";
//     } else {
//       currentPlayer = "X";
//     }
//   }
// }
// function drawLine(pattern) {
//   const line = document.getElementById("win-line");
//   const board = document.getElementById("board");
//   const pos = {
//     0: { top: 50, left: 0, rotate: 0, width: 300 }, // row 1
//     1: { top: 150, left: 0, rotate: 0, width: 300 }, // row 2
//     2: { top: 250, left: 0, rotate: 0, width: 300 }, // row 3
//     3: { top: 150, left: -100, rotate: 90, width: 300 }, // col 1
//     4: { top: 150, left: 0, rotate: 90, width: 300 }, // col 2
//     5: { top: 150, left: 100, rotate: 90, width: 300 }, // col 3
//     6: { top: 150, left: 0, rotate: 45, width: 420 }, // diag \
//     7: { top: 150, left: 0, rotate: -45, width: 420 } // diag /
//   };

//   const index = winPatterns.findIndex(p => p.join() === pattern.join());
//   const p = pos[index];

//   line.style.width = `${p.width}px`;
//   line.style.top = `${p.top}px`;
//   line.style.left = `${p.left + 150}px`;
//   line.style.transform = `translate(-50%, -50%) rotate(${p.rotate}deg)`;
// }



// function checkWinner() {
//   const winPatterns = [
//     [0, 1, 2],
//     [3, 4, 5],
//     [6, 7, 8],
//     [0, 3, 6],
//     [1, 4, 7],
//     [2, 5, 8],
//     [0, 4, 8],
//     [2, 4, 6]
//   ];

//   for (let pattern of winPatterns) {
//     let [a, b, c] = pattern;

//     if (game[a] !== "" && game[a] === game[b] && game[a] === game[c]) {
//       return true;
//     }
//   }

//   return false;
// }
// function resetGame() {

//   game = ["", "", "", "", "", "", "", "", ""];
//   currentPlayer = "X";
//   gameOver = false;
//   document.getElementById("result").innerText = "";
//   let cells = document.getElementsByClassName("cell");
//   for (let i = 0; i < cells.length; i++) {
//     cells[i].innerText = "";
//   }
// }


let currentPlayer = "X";
let game = ["", "", "", "", "", "", "", "", ""];
let gameOver = false;

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function start(cell, index) {
  if (game[index] === "" && !gameOver) {
    game[index] = currentPlayer;
    cell.innerText = currentPlayer;

    let winningPattern = checkWinner();
    if (winningPattern) {
      document.getElementById("result").innerText = currentPlayer + " WINS!";
      drawLine(winningPattern);
      gameOver = true;
      return;
    }

    if (!game.includes("")) {
      document.getElementById("result").innerText = "IT'S A DRAW!";
      gameOver = true;
      return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
  }
}

function checkWinner() {
  for (let pattern of winPatterns) {
    let [a, b, c] = pattern;
    if (game[a] !== "" && game[a] === game[b] && game[a] === game[c]) {
      return pattern;
    }
  }
  return null;
}

function drawLine(pattern) {
  const line = document.getElementById("win-line");
  const pos = {
    0: { top: 40, left: 150, rotate: 0, width: 320 },
    1: { top: 150, left: 150, rotate: 0, width: 320 },
    2: { top: 250, left: 150, rotate: 0, width: 320 },
    3: { top: 145, left: 40, rotate: 90, width: 290 },
    4: { top: 150, left: 150, rotate: 90, width: 290 },
    5: { top: 145, left: 260, rotate: 90, width: 290 },
    6: { top: 145, left: 140, rotate: 45, width: 410 },
    7: { top: 150, left: 150, rotate: -43.5, width: 418 }
  };

  const index = winPatterns.findIndex(p => p.join() === pattern.join());
  const p = pos[index];

  if (!p) return;

  line.style.width = `${p.width}px`;
  line.style.top = `${p.top}px`;
  line.style.left = `${p.left}px`;
  line.style.transform = `translate(-50%, -50%) rotate(${p.rotate}deg)`;
}





// function drawLine(pattern) {
//   const line = document.getElementById("win-line");
//   const board = document.getElementById("board");
//   const pos = {
//     0: { top: 130, left: 465, rotate: 0, width: 312 }, // row 1
//     1: { top: 220, left: 465, rotate: 0, width: 312 }, // row 2
//     2: { top: 310, left: 465, rotate: 0, width: 312 }, // row 3
//     3: { top: 90, left: 490, rotate: 90, width: 260 }, // col 1
//     4: { top: 90, left: 600, rotate: 90, width: 260 }, // col 2
//     5: { top: 90, left: 700, rotate: 90, width: 260 }, // col 3
//     6: { top: 70, left: 480, rotate: 45, width: 400 }, // diag \
//     7: { top: 70, left: 650, rotate: -45, width:420 } // diag /
//   };

//   const index = winPatterns.findIndex(p => p.join() === pattern.join());
//   const p = pos[index];

//   line.style.width = `${p.width}px`;
//   line.style.top = `${p.top}px`;
//   line.style.left = `${p.left + 150}px`;
//   line.style.transform = `translate(-50%, -50%) rotate(${p.rotate}deg)`;
// }

function resetGame() {
  game = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameOver = false;
  document.getElementById("result").innerText = "";
  const cells = document.getElementsByClassName("cell");
  for (let i = 0; i < cells.length; i++) {
    cells[i].innerText = "";
  }
  const line = document.getElementById("win-line");
  line.style.width = "0";
}

















