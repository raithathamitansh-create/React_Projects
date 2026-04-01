import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [number, setNumber] = useState(null)

  function generatenum (){
    const randomValue = Math.ceil(Math.random()*100);
    setNumber(randomValue);
    
  }

  return (
    <>
      <h2>The random number project</h2>
      <button onClick={generatenum}>Generate</button>
      <p>The random number is :{number}</p>
    </>
  )
}

export default App
