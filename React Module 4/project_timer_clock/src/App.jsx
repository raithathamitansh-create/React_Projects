import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Timer from './Component/Timer';

 function App() {
  const [timers, setTimers] = useState([]);
  const [timerId, setTimerId] = useState(0);

  function addTimer() {
    setTimers((prev) => [...prev, timerId]);
    setTimerId((prev) => prev + 1);
  }

  const removeTimer = (id) =>{
    setTimers((prev)=>prev.filter((timerId)=> timerId !== id))
  }

  return (
    <div>
      <button onClick={addTimer}>Start Timer</button>

      {timers.map((id) => (
        <Timer key={id} id={id} fxn={removeTimer} />
      ))}
    </div>
  );
}

export default App;
