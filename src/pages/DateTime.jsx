import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { DateContext } from "../context/DateContext";

function DateTime() {
  const navigate = useNavigate();
  const { dateInfo, setDateInfo } = useContext(DateContext);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setDateInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNext = () => {
    // basic validation (don’t skip this in real apps)
    if (!dateInfo.date || !dateInfo.time) {
      alert("Choose both date and time 😤");
      return;
    }

    navigate("/food");
  };

  return (
    <div className="page">
      <h1>📅 When are you free?</h1>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input
          type="date"
          name="date"
          value={dateInfo.date}
          onChange={handleChange}
        />

        <input
          type="time"
          name="time"
          value={dateInfo.time}
          onChange={handleChange}
        />
      </div>

      <button onClick={handleNext} style={{ marginTop: "20px" }}>
        Next 💕
      </button>
    </div>
  );
}

export default DateTime;