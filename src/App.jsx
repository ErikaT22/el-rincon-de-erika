import { useState } from "react";
import reactLogo from "./assets/foto-erika.jpg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <img src={reactLogo} className="logo" alt="Vite logo" />
      </div>
      <h1>El rincon de Erika</h1>
    </>
  );
}

export default App;
