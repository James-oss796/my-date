import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Welcome() {
  const navigate = useNavigate();

  const [position, setPosition] = useState({
    left: 200,
    top: 200,
  });

  const moveButton = () => {
    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 100);

    setPosition({
      left: x,
      top: y,
    });
  };

  return (
    <div className="welcome-container">
      <h1>💖 Will You Go On A Date With Me? 💖</h1>

      <div className="buttons">
        <button
          className="yes-btn"
          onClick={() => navigate("/thanks")}
        >
          Yes 💕
        </button>

        <button
          className="no-btn"
          onMouseEnter={moveButton}
          style={{
            position: "absolute",
            left: position.left,
            top: position.top,
          }}
        >
          No 😭
        </button>
      </div>
    </div>
  );
}

export default Welcome;