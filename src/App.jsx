import React, { useState } from 'react';
import './App.css';

// Puzzle de ejemplo (hardcodeado)
const initialPuzzle = [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9]
];

function App() {
  const [board, setBoard] = useState(initialPuzzle);
  const [selected, setSelected] = useState(null);

  const handleCellClick = (row, col) => {
    if (initialPuzzle[row][col] === 0) {
      setSelected({ row, col });
    }
  };

  const handleNumberInput = (num) => {
    if (selected) {
      const newBoard = board.map(r => [...r]);
      newBoard[selected.row][selected.col] = num;
      setBoard(newBoard);
    }
  };

  const isValid = (row, col, num) => {
    // Validar fila
    for (let c = 0; c < 9; c++) {
      if (c !== col && board[row][c] === num) return false;
    }
    // Validar columna
    for (let r = 0; r < 9; r++) {
      if (r !== row && board[r][col] === num) return false;
    }
    return true;
  };

  return (
    <div className="app">
      <h1>Sudoku</h1>
      <div className="board">
        {board.map((row, rowIndex) => (
          <div key={rowIndex} className="row">
            {row.map((cell, colIndex) => (
              <div
                key={colIndex}
                className={`cell ${initialPuzzle[rowIndex][colIndex] !== 0 ? 'initial' : ''} ${selected?.row === rowIndex && selected?.col === colIndex ? 'selected' : ''}`}
                onClick={() => handleCellClick(rowIndex, colIndex)}
              >
                {cell !== 0 ? cell : ''}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="numbers">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
          <button key={num} onClick={() => handleNumberInput(num)}>
            {num}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
