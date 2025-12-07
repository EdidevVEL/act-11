
const { useState } = React;

// All winning line combinations
const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function Square({ value, onClick }) {
  return (
    <button className="square" onClick={onClick} disabled={!!value}>
      {value}
    </button>
  );
}

function Board({ squares, onSquareClick }) {
  return (
    <>
      <div className="board-row">
        <Square value={squares[0]} onClick={() => onSquareClick(0)} />
        <Square value={squares[1]} onClick={() => onSquareClick(1)} />
        <Square value={squares[2]} onClick={() => onSquareClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onClick={() => onSquareClick(3)} />
        <Square value={squares[4]} onClick={() => onSquareClick(4)} />
        <Square value={squares[5]} onClick={() => onSquareClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onClick={() => onSquareClick(6)} />
        <Square value={squares[7]} onClick={() => onSquareClick(7)} />
        <Square value={squares[8]} onClick={() => onSquareClick(8)} />
      </div>
    </>
  );
}

function Game() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = calculateWinner(squares);
  const isFull = squares.every((sq) => sq !== null);

  let statusText;
  if (winner) {
    statusText = `Winner: ${winner}`;
  } else if (isFull) {
    statusText = "Draw: no more moves";
  } else {
    statusText = `Next player: ${xIsNext ? "X" : "O"}`;
  }

  function handleSquareClick(i) {
    // Ignore clicks if square taken or game finished
    if (squares[i] || winner) return;

    const next = squares.slice();
    next[i] = xIsNext ? "X" : "O";
    setSquares(next);
    setXIsNext(!xIsNext);
  }

  function handleReset() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  return (
    <div>
      <h1>Activity 11: React Tic-Tac-Toe</h1>
      <p>Minimal React version: components, state, and re-render.</p>

      <div className="game">
        <div className="status">{statusText}</div>

        <Board squares={squares} onSquareClick={handleSquareClick} />

        <div className="controls">
          <button onClick={handleReset}>New Game</button>
        </div>
      </div>
    </div>
  );
}

function calculateWinner(squares) {
  for (const [a, b, c] of WIN_LINES) {
    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return squares[a];
    }
  }
  return null;
}

// Render root component
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Game />);
