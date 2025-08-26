import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [bgColor, setBgColor] = useState("white");

  return (
    <div className={`app-container ${bgColor}`}>
      <h1>COUNT</h1>

      <div>
        <button
          className="btn btn-success m-2"
          onClick={() => setCount((count) => count + 1)}
          onMouseEnter={() => setBgColor("bg-green")}
          onMouseLeave={() => setBgColor("white")}
        >
          SUMANDO
        </button>

        <button
          className="btn btn-danger m-2"
          onClick={() => setCount((count) => count - 1)}
          onMouseEnter={() => setBgColor("bg-red")}
          onMouseLeave={() => setBgColor("white")}
        >
          RESTANDO
        </button>
      </div>

      <div>
        <h3>EL CONTADOR ESTÁ: {count}</h3>
      </div>

      <div>
        <button
          className="btn btn-warning m-2"
          onClick={() => setCount(0)}
          onMouseEnter={() => setBgColor("bg-yellow")}
          onMouseLeave={() => setBgColor("white")}
        >
          REINICIAR
        </button>
      </div>
    </div>
  );
}

export default App;
