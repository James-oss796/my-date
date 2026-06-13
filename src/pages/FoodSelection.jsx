import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { DateContext } from "../context/DateContext";

function FoodSelection() {
  const navigate = useNavigate();
  const { setDateInfo } = useContext(DateContext);

  const foods = [
    "Pizza 🍕",
    "Burger 🍔",
    "Chicken 🍗",
    "Ice Cream 🍨",
    "Coffee ☕",
    "Sushi 🍣",
  ];

  const selectFood = (food) => {
  setDateInfo((prev) => ({
    ...prev,
    food: food,
  }));

  navigate("/confirm");
};

  return (
    <div className="page">
      <h1>🍔 What would you like to eat?</h1>

      <div className="food-grid">
        {foods.map((food) => (
          <button
            key={food}
            type="button"
            onClick={() => selectFood(food)}
            className="food-card"
          >
            {food}
          </button>
        ))}
      </div>
    </div>
  );
}

export default FoodSelection;