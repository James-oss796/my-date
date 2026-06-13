import { useNavigate } from "react-router-dom";

function Appreciation() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h1>💌 Thank You!</h1>

      <p>
        Thank you for accepting my invitation.
      </p>

      <p>
        You just made my day a little brighter ❤️
      </p>

      <button onClick={() => navigate("/datetime")}>
        Continue
      </button>
    </div>
  );
}

export default Appreciation;