import {Routes, Route} from "react-router-dom";
import Welcome from "./pages/Welcome";
import Appreciation from "./pages/Appreciation";
import DateTime from "./pages/DateTime";
import FoodSelection from "./pages/FoodSelection";
import Confirmation from "./pages/Confirmation";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/thanks" element={<Appreciation />} />
      <Route path="/dateTime" element={<DateTime />} />
      <Route path = "/food" element={<FoodSelection />} />
      <Route path = "/confirm" element={<Confirmation />} />
    </Routes>
  );
}

export default App;