import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  function handleCelsiusChange(e) {
    const value = e.target.value;
    setCelsius(value);

    if (value === "") {
      setFahrenheit("");
    } else {
      setFahrenheit(((value * 9) / 5 + 32));
    }
  }

  function handleFahrenheitChange(e) {
    const value = e.target.value;
    setFahrenheit(value);

    if (value === "") {
      setCelsius("");
    } else {
      setCelsius((((value - 32) * 5) / 9));
    }
  }

  return (
    <div>
      <h2>Temperature Converter</h2>

       <label>C:</label>
      <input
        type="number"
        placeholder="Celsius"
        value={celsius}
        onChange={handleCelsiusChange}
      />

       <label>F:</label>
      <input
        type="number"
        placeholder="Fahrenheit"
        value={fahrenheit}
        onChange={handleFahrenheitChange}
      />
    </div>
  );
}

export default App;