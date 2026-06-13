import { createContext, useState } from "react";

export const DateContext = createContext();

export function DateProvider({ children }) {
  const [dateInfo, setDateInfo] = useState({
    date: "",
    time: "",
    food: "",
  });

  return (
    <DateContext.Provider value={{ dateInfo, setDateInfo }}>
      {children}
    </DateContext.Provider>
  );
}