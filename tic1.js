let currentPlayer = "X";
  let board = ["", "", "", "", "", "", "", "", ""];
  let gameOver = false;

  // function play(cell, index) {
  //   if (board[index] === "" && !gameOver) {
  //     board[index] = currentPlayer;
  //     cell.innerText = currentPlayer;

  //     if (checkWinner()) {
  //       document.getElementById("result").innerText = currentPlayer + " wins!";
  //       gameOver = true;
  //     } else if (!board.includes("")) {
  //       document.getElementById("result").innerText = "It's a Draw!";
  //       gameOver = true;
  //     } else {
  //       currentPlayer = currentPlayer === "X" ? "O" : "X";
  //     }
  //   }
  // }
function play(cell, index) {
  if (board[index] === "" && !gameOver) {
    board[index] = currentPlayer;      
        cell.innerText = currentPlayer;     
    if (checkWinner()) {
      document.getElementById("result").innerText = currentPlayer + " wins!";
      gameOver = true;
      return;
    }

    let isDraw = true;
    for (let i = 0; i < board.length; i++) {
      if (board[i] === "") {
        isDraw = false;
        break;
      }
    }
    if (isDraw) {
      document.getElementById("result").innerText = "It's a Draw!";
      gameOver = true;
      return;
    }

    if (currentPlayer === "X") {
      currentPlayer = "O";
    } else {
      currentPlayer = "X";
    }
  }
}

  function checkWinner() {
    const wins = [
      [0,1,2], [3,4,5], [6,7,8],  // rows
      [0,3,6], [1,4,7], [2,5,8],  // cols
      [0,4,8], [2,4,6]            // diagonals
    ];

    for (let combo of wins) {
      let [a,b,c] = combo;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return true;
      }
    }
    function checkWinner() {
        for (let i = 0; i < win.length; i++) {
            let a = win[i][0];
            let b = win[i][1];
            let c = win[i][2];

            if (game[a] !== "" && game[a] === game[b] && game[a] === game[c]) {
                return true;
            }
        }

        return false;
    }
    return false;
  }

  function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameOver = false;
    document.getElementById("result").innerText = "";
    let cells = document.getElementsByClassName("cell");
    for (let cell of cells) {
      cell.innerText = "";
    }
  }