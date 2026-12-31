const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");

const pieces = {
  r: "♜", n: "♞", b: "♝", q: "♛", k: "♚", p: "♟",
  R: "♖", N: "♘", B: "♗", Q: "♕", K: "♔", P: "♙"
};

let boardState = [];
let selectedSquare = null;
let currentTurn = "w"; // 'w' = White, 'b' = Black

function initBoard() {
  boardState = [
    ["r", "n", "b", "q", "k", "b", "n", "r"],
    ["p", "p", "p", "p", "p", "p", "p", "p"],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["P", "P", "P", "P", "P", "P", "P", "P"],
    ["R", "N", "B", "Q", "K", "B", "N", "R"]
  ];
  selectedSquare = null;
  currentTurn = "w";
  renderBoard();
}

function isWhitePiece(piece) {
  return piece !== "" && piece === piece.toUpperCase();
}

function renderBoard() {
  boardElement.innerHTML = "";
  statusElement.textContent = `Turn: ${currentTurn === "w" ? "White" : "Black"}`;

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const square = document.createElement("div");
      const isLight = (row + col) % 2 === 0;
      square.classList.add("square", isLight ? "light" : "dark");

      if (selectedSquare && selectedSquare.row === row && selectedSquare.col === col) {
        square.classList.add("selected");
      }

      const piece = boardState[row][col];
      if (piece) {
        square.textContent = pieces[piece];
      }

      square.addEventListener("click", () => handleSquareClick(row, col));
      boardElement.appendChild(square);
    }
  }
}

function handleSquareClick(row, col) {
  const clickedPiece = boardState[row][col];

  if (selectedSquare) {
    const { row: sRow, col: sCol } = selectedSquare;
    const movingPiece = boardState[sRow][sCol];

    if (sRow === row && sCol === col) {
      selectedSquare = null;
      renderBoard();
      return;
    }

    const isSameColor =
      clickedPiece !== "" &&
      isWhitePiece(clickedPiece) === isWhitePiece(movingPiece);

    if (isSameColor) {
      selectedSquare = { row, col };
    } else {
      boardState[row][col] = movingPiece;
      boardState[sRow][sCol] = "";
      selectedSquare = null;
      currentTurn = currentTurn === "w" ? "b" : "w";
    }
  } else if (clickedPiece !== "") {
    const pieceIsWhite = isWhitePiece(clickedPiece);
    if ((currentTurn === "w" && pieceIsWhite) || (currentTurn === "b" && !pieceIsWhite)) {
      selectedSquare = { row, col };
    }
  }

  renderBoard();
}

resetBtn.addEventListener("click", initBoard);
initBoard();
