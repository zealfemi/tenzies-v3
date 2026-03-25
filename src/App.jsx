import { useState, useRef, useEffect } from "react";
import Die from "./components/Die";
import { nanoid } from "nanoid";
import Confetti from "react-confetti";

function App() {
  const [dice, setDice] = useState(generateNewDice);
  const gameWon =
    dice.every((item) => item.isHeld) &&
    dice.every((item) => item.value === dice[0].value);
  const newGameFocus = useRef(null);

  useEffect(() => {
    if (gameWon && newGameFocus != null) {
      newGameFocus.current.focus();
    }
  }, [gameWon]);

  function generateNewDice() {
    return new Array(10).fill(0).map(() => {
      return {
        id: nanoid(),
        value: Math.ceil(Math.random() * 6),
        isHeld: false,
      };
    });
  }

  function holdDie(id) {
    setDice((prevDice) => {
      return prevDice.map((item) =>
        item.id === id ? { ...item, isHeld: !item.isHeld } : item,
      );
    });
  }

  function rollDice() {
    if (!gameWon) {
      setDice((prevDice) => {
        return prevDice.map((item) => {
          return item.isHeld
            ? item
            : { ...item, value: Math.ceil(Math.random() * 6) };
        });
      });
    } else {
      setDice(generateNewDice);
    }
  }

  const diceEl = dice.map((die) => {
    return (
      <Die
        key={die.id}
        id={die.id}
        value={die.value}
        hold={() => {
          holdDie(die.id);
        }}
        isHeld={die.isHeld}
      />
    );
  });

  return (
    <main>
      {gameWon && <Confetti />}
      <div>
        <h1>{gameWon ? "Game won!" : "Tenzies"}</h1>
        <p>
          Roll until all dice are the same. Click each die to freeze it at its
          current value between rolls.
        </p>
      </div>
      <div className="dice-container">{diceEl}</div>
      <button className="rollBtn" onClick={rollDice} ref={newGameFocus}>
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  );
}

export default App;
