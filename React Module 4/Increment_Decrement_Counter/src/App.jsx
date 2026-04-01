import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import React from 'react'
function App() {
  const [count, setCount] = useState(0)

  function inc()
  {
    //increment logic
    setCount(count+1)
  }

  function dec()
  {
  //decrement logic
  setCount(count-1)
  }
  return(
    <div>
       <button onClick= {inc}>Increment</button>
       <button onClick = {dec}>Decrement</button>
       <h2>{count}</h2>
    </div>
  )
}

export default App;