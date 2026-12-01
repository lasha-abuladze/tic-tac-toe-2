import { ReactComponent as Logo } from "./assets/logo.svg";
import { ReactComponent as IconX } from "./assets/icon-x.svg";
import { ReactComponent as IconO } from "./assets/icon-o.svg";
import { useState } from "react";

export default function App() {
  const [page, setPage] = useState(`newGameMenu`);

  function ChooseOpponent(opponent) {
    setPage(opponent);
  }

  return (
    <>{page === `newGameMenu` && <NewGameMenu onClick={ChooseOpponent} />}</>
  );
}

function NewGameMenu({ onClick, setPage }) {
  const [chosenMark, setChosenMark] = useState(`o`);

  function chooseMark(mark) {
    setChosenMark(mark);
  }

  // function chooseMarkO() {
  //   setChosenMark(`o`);
  // }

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

function Paragraph({ content }) {
  return <p>{content}</p>;
}

function Button({ content, className, onClick }) {
  return (
    <button onClick={onClick} className={`btn--gen ${className}`}>
      {content}
    </button>
  );
}
