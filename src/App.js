import { ReactComponent as Logo } from "./assets/logo.svg";
import { ReactComponent as IconX } from "./assets/icon-x.svg";
import { ReactComponent as IconO } from "./assets/icon-o.svg";
import { ReactComponent as IconRestart } from "./assets/icon-restart.svg";
import { useState } from "react";

export default function App() {
  const [page, setPage] = useState(``); // The empty state is temporary and will be replaced later to prevent losing the current page on refresh.
  const [chosenMark, setChosenMark] = useState(`x`); // state must be O by defalt..

  return (
    <>
      {page === `newGameMenu` ? (
        <NewGameMenu
          onClick={setPage}
          handleChoosingMark={setChosenMark}
          chosenMark={chosenMark}
        />
      ) : (
        <Game chosenMark={chosenMark} setChosenMark={setChosenMark} />
      )}
    </>
  );
}

function NewGameMenu({ onClick, handleChoosingMark, chosenMark }) {
  function chooseMark(mark) {
    handleChoosingMark(mark);
  }

  return (
    <div className="container--new-game-menu">
      <Logo className="logo" />

      <div className="container--pick-player-mark">
        <Paragraph content="PICK PLAYER 1’S MARK" />

        <div className="container--mark-btns">
          <Button
            onClick={() => chooseMark(`x`)}
            className={`btn--x ${chosenMark === `x` && `btn--active`}`}
            content={
              <IconX
                className={`icon--x-new-game ${chosenMark === `x` && `icon--active`}`}
              />
            }
          />
          <Button
            onClick={() => chooseMark(`o`)}
            className={`btn--o ${chosenMark === `o` && `btn--active`}`}
            content={
              <IconO
                className={`icon--o-new-game ${chosenMark === `o` && `icon--active`}`}
              />
            }
          />
        </div>

        <Paragraph content="REMEMBER : X GOES FIRST" />
      </div>

      <Button
        onClick={() => onClick(`cpu`)}
        className="btn--new-game btn--new-game-cpu"
        content="NEW GAME (VS CPU)"
      />
      <Button
        onClick={() => onClick(`player`)}
        className="btn--new-game btn--new-game-player"
        content="NEW GAME  (VS PLAYER)"
      />
    </div>
  );
}

function Game({ chosenMark, setChosenMark }) {
  return (
    <div className="container--game">
      <Nav />
      <GameBoard chosenMark={chosenMark} setChosenMark={setChosenMark} />
    </div>
  );
}

function Nav() {
  return (
    <nav className="navigation">
      <Logo className="logo" />
      <Paragraph className={`paragraph`} content={`X turn`} />
      <Button className="btn--restar-game" content={<IconRestart />} />
    </nav>
  );
}

function GameBoard({ chosenMark, setChosenMark }) {
  const [marksArray, setMarksArrat] = useState(Array(9).fill(``));

  function setChosenMarkX() {
    setChosenMark(`x`);
  }

  function setChosenMarkO() {
    setChosenMark(`o`);
  }

  function clickOnCell(k) {
    console.log(k);

    const arr = [...marksArray];

    arr[k] = chosenMark === `x` ? <IconX /> : <IconO />;

    if (chosenMark === `x`) {
      setChosenMarkO();
    }

    if (chosenMark === `o`) {
      setChosenMarkX();
    }

    setMarksArrat(arr);
    console.log(marksArray, arr);
  }

  return (
    <div className="game-board">
      {marksArray.map((el, i) => (
        <Button
          onClick={() => clickOnCell(i)}
          content={el}
          className={`mark-cell`}
          key={i}
        />
      ))}

      {Array(3)
        .fill(null)
        .map((el, i) => (
          <Button className="game-history--cell" key={i} />
        ))}
    </div>
  );
}

function Paragraph({ content, className }) {
  return <p className={className}>{content}</p>;
}

function Button({ content, className, onClick }) {
  return (
    <button onClick={onClick} className={`btn--gen ${className}`}>
      {content}
    </button>
  );
}
