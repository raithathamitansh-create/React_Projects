import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [city, setcity] = useState("");
  const [weather,setweather]=useState({
    temperature:"",
    windspeed:"",
    })

    const Api_key="5850c76638ec6dbd22426e5e20860b31"
    const Api=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${Api_key}`;
    
    function getweather(e){
      e.preventDefault();
      console.log("Function activated");

      fetch(
        Api
      ).then((res)=>res.json()).then((resp)=>{
        setweather({
          temperature:`${resp.main.temp}` - 273,
          windspeed:`${resp.wind.speed} m/s` ,
          weather:`${resp.weather[0].description}`
        })
      })
    }
  return (
    <>
      <form onSubmit={getweather}>
        <h1>Weather forecast</h1>

        <input 
           type="text"
           placeholder="Enter your city"
           onChange={(e)=> setcity(e.target.value)}
           />
  
          <button type="submit">Get weather</button> 
           <div>Temperature:{weather.temperature}</div>
           <div>Windspeed: {weather.windspeed}</div>
           <div>Weather:{weather.weather}</div>
          
      </form>
    </>
  )
}

export default App
