import React, { useState } from "react";
import "./Tictactoe.css";

const Cross = () => (
  <svg width="60" height="60" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <line x1="20" y1="20" x2="80" y2="80" stroke="red" strokeWidth="10" strokeLinecap="round"/>
    <line x1="80" y1="20" x2="20" y2="80" stroke="red" strokeWidth="10" strokeLinecap="round"/>
  </svg>
);

const Circle = () => (
  <svg width="60" height="60" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="30" stroke="blue" strokeWidth="10" fill="none"/>
  </svg>
);

const winningPatterns = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

function TicTacToe() {

  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);
  const [winner, setWinner] = useState(null);

  const checkWinner = (newBoard) => {
    for (let pattern of winningPatterns) {
      const [a, b, c] = pattern;
      if (newBoard[a] && newBoard[a] === newBoard[b] && newBoard[a] === newBoard[c]) {
        return newBoard[a];
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";
    setBoard(newBoard);

    const win = checkWinner(newBoard);
    if (win) {
      setWinner(win);
    } else {
      setIsXTurn(!isXTurn);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setIsXTurn(true);
  };

  const isDraw = !winner && board.every(cell => cell !== null);

  return (
    <div className="game-container">
      <h1>Tic Tac Toe</h1>

      <div className="board">
        {board.map((value, index) => (
          <button
            key={index}
            className="square"
            onClick={() => handleClick(index)}
          >
            {value === "X" && <Cross />}
            {value === "O" && <Circle />}
          </button>
        ))}
      </div>

      {winner ? (
        <h2 style={{ color: "green" }}>🎉 Winner: {winner}</h2>
      ) : isDraw ? (
        <h2 style={{ color: "orange" }}>It's a Draw!</h2>
      ) : (
        <h2 style={{ color: "red", WebkitTextStroke: "1px black" }}>
          Next Player: {isXTurn ? "X" : "O"}
        </h2>
      )}

      <button className="reset-btn" onClick={resetGame}>
        Restart Game
      </button>
    </div>
  );
}

export default TicTacToe;