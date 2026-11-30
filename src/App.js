import { ReactComponent as Logo } from "./assets/logo.svg";
import { ReactComponent as IconX } from "./assets/icon-x.svg";
import { ReactComponent as IconO } from "./assets/icon-o.svg";

export default function App() {
  return <NewGameMenu />;
}

function NewGameMenu() {
  return (
    <div className="container--new-game-menu">
      <Logo />

      <div className="container--pick-player-mark">
        <Paragraph content="PICK PLAYER 1’S MARK" />

        <div className="container--mark-btns">
          <Button content={<IconX />} />
          <Button content={<IconO />} />
        </div>

        <Paragraph content="REMEMBER : X GOES FIRST" />
      </div>

      <Button content="NEW GAME (VS CPU)" />
      <Button content="NEW GAME  (VS PLAYER)" />
    </div>
  );
}

function Paragraph({ content }) {
  return <p>{content}</p>;
}

function Button({ content }) {
  return <button className="btn--gen">{content}</button>;
}
