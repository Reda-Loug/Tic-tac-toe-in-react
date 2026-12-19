import { useState } from "react";

/*function Square({ value }) {
  const [status, setStatus] = useState(null);
  function handleclick() {
    console.log('Clicked')
      setStatus('X');
    
  }
  return (
    <button className="square" onClick={handleclick}>
      {status}
    </button>
  );
}*/

function Square({ value, SquareClicked }){
  return <button className="square" onClick={SquareClicked}>
    {value}
    </button>
}

function Board({ xIsNext, squares, onplay}) {

  function handleclick(i){
    if (calculateWinner(squares) || squares[i]  ){
      return;
    }
    const nextSquares = squares.slice()
    if (xIsNext == true){
    nextSquares[i] = 'X'
    }else {
      nextSquares[i] = 'O'
    }
    onplay(nextSquares)
  }

  const winner = calculateWinner(squares)
  let status;
  if(winner){
    status = winner +" a gagne la partie"
  }else{
    status = 'Le tour de: ' + (xIsNext ? 'X' : 'O')
  }

  return (
    <>
      <div className="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} SquareClicked={() => handleclick(0)}/>
        <Square value={squares[1]} SquareClicked={() => handleclick(1)}/>
        <Square value={squares[2]} SquareClicked={() => handleclick(2)}/>
      </div>
      <div className="board-row">
        <Square value={squares[3]} SquareClicked={() => handleclick(3)}/>
        <Square value={squares[4]} SquareClicked={() => handleclick(4)}/>
        <Square value={squares[5]} SquareClicked={() => handleclick(5)}/>
      </div>
      <div className="board-row">
        <Square value={squares[6]} SquareClicked={() => handleclick(6)}/>
        <Square value={squares[7]} SquareClicked={() => handleclick(7)}/>
        <Square value={squares[8]} SquareClicked={() => handleclick(8)}/>
      </div>
    </>
  );
}

export default function Game(){
  const [history, setHistory] = useState([Array(9).fill(null)])
  const [currentMove, setcurrentMove] = useState(0)
  const xIsNext = currentMove%2 == 0
  const currentSquares = history[currentMove]
  
  function handlePlay(nextSquares){
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory)
    setcurrentMove(nextHistory.length - 1)
  }

  function jumpTo(nextMove){
    setcurrentMove(nextMove);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0){
      description = 'Go to move '+ move
    }else{
      description = 'Go to start of the game'
    }
    return(
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    )
  })
  
  return(
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onplay={handlePlay}/>
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  )
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
