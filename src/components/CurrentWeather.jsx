import React from 'react'
import '../style/CurrentWeather.css';

function CurrentWeather({ city, temperature, wind }) {
  return (
    <div className="current-weather-card">
      <h2 className="current-weather-city">{city}</h2>
      <p className="current-weather-temp">{temperature}°C</p>
      <div className="current-weather-details">
        <span>Wind: {wind} km/h</span>
      </div>
    </div>
  );
}

export default CurrentWeather;
