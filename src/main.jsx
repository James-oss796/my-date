import "./index.css";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

import { DateProvider } from "../src/context/DateContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <DateProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </DateProvider>
);