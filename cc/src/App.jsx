import { useState } from "react";
import "./App.css";
import CurrencyConverter from "./Currencyconverter";
import CurrencyDropdown from "./CurrencyDropdown";
import TodoApp from "./TOdoApp";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
      <CurrencyConverter />
      <CurrencyDropdown/> 
      {/* /* <TodoApp/> */}

    </div>
  );
}

export default App;
