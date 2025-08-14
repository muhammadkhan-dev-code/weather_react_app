import React, { useState } from 'react'
import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
import './WeatherApp.css'
const WeatherApp = () => {
  let [weatherInfo,setWeatherInfo]=useState({
    city:"Karachi",
    temp: 24.05,
    minTemp: 28,
    maxTemp: 14.0,
    feels_like: 45.0,
    weather: "Haze",
    humidity:14
  })

  const updateInfo=(newInfo)=>{
    setWeatherInfo(newInfo);
  
     console.log(weatherInfo);

   
  }

  return (
    <div className='weather-app'>
    
      <SearchBox updateInfo={updateInfo}/>
      <InfoBox info={weatherInfo}/>

    </div>
  )
}

export default WeatherApp
