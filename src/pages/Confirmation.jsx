import { useContext } from "react";
import { DateContext } from "../context/DateContext";
import Confetti from "react-confetti";

function Confirmation() {
  const { dateInfo } = useContext(DateContext);

  return (
    <div className="page">
      <Confetti />

      <h1>💖 It's a Date! 💖</h1>

      <div className="card">
        <p>
          📅 <b>Date:</b> {dateInfo.date}
        </p>

        <p>
          ⏰ <b>Time:</b> {dateInfo.time}
        </p>

        <p>
          🍔 <b>Food:</b> {dateInfo.food}
        </p>
      </div>

      <h2>Get ready pookie 💕</h2>

      <p>
        I’ll pick you up at the selected time. Don’t be late 😌
      </p>
    </div>
  );
}

export default Confirmation;