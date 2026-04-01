/* In this project we are going to make a character counter */

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import React from 'react'
import './App.css'

class App extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      text: ''
    }
  }

  handleChange = (e) => {
    this.setState({ text: e.target.value })
  }

  render() {
     const text = this.state.text
     const charcount = text.length


    return (
      <div>
        <h2>Text Counter Project</h2>

        <textarea
          placeholder="Write something..."
          value={text}
          onChange={this.handleChange}
        ></textarea>
        <p>Character count: {charcount}</p>
      </div>
    )
  }
}

export default App
