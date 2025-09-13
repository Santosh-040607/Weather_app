import InfoBox from "./infoBox.jsx";
import SearchBox from "./SearchBox.jsx";
import { useState } from "react";

import "./Weatherapp.css";
export default function WeatherApp (){
  const [weatherInfo,setWeatherInfo]=useState({
    city:"Delhi",
    feelslike:24.84,
    temp:25.05,
    tempMin:25.05,
    tempMax:25.05,
    humidity:47,
    weather:"haze"
  
  });
  let updateInfo=(newInfo)=>{
    setWeatherInfo(newInfo);
  }
  return(
    <>
<div className="weather-app">
 <SearchBox updateInfo={updateInfo} />
  <InfoBox  info={weatherInfo}/>
</div>
</>
  ) ;
}