import React from 'react'
import { useContext } from 'react'
import { ThemeContext } from '../themecontext'

function Home() {

  const {theme,toggletheme} = useContext(ThemeContext)
  return (
    <div>
      <h2>Current theme : {theme} </h2>
      <button onClick={toggletheme}>Switch to: {theme === "dark"?"light" : "dark"} mode</button>
    </div>
  )
}

export default Home
