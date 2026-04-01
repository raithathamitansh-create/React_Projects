/* We are making a project using class component in which we are making a counter button */

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import React from 'react'
class App extends React.Component{
  constructor(){
    super()
    this.state = {count:0}
  }
  Increment=()=>{
    this.setState({count:this.state.count+1})
  }

  render(){
    return(
    <div>
      <h1>Welcome to class based state components</h1>
      <p>Clicked {this.state.count} times</p>
      <button onClick={this.Increment}>Click Me</button>
    </div>
    )
  }
}



export default App