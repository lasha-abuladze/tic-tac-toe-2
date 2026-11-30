import { ReactComponent as Logo } from "./assets/logo.svg";
import { ReactComponent as IconX } from "./assets/icon-x.svg";
import { ReactComponent as IconO } from "./assets/icon-o.svg";

export default function App() {
  return <NewGameMenu />;
}

function NewGameMenu() {
  return (
    <div className="container--new-game-menu">
      <Logo className="logo" />

      <div className="container--pick-player-mark">
        <Paragraph content="PICK PLAYER 1’S MARK" />

        <div className="container--mark-btns">
          <Button
            className="btn--x"
            content={<IconX className="icon--x-new-game" />}
          />
          <Button
            className="btn--o btn--active"
            content={<IconO className="icon--o-new-game icon--active" />}
          />
        </div>

        <Paragraph content="REMEMBER : X GOES FIRST" />
      </div>

      <Button
        className="btn--new-game btn--new-game-cpu"
        content="NEW GAME (VS CPU)"
      />
      <Button
        className="btn--new-game btn--new-game-player"
        content="NEW GAME  (VS PLAYER)"
      />
    </div>
  );
}

function Paragraph({ content }) {
  return <p>{content}</p>;
}

function Button({ content, className }) {
  return <button className={`btn--gen ${className}`}>{content}</button>;
}
