import React from 'react'

function CurrentWeather( { city, temperature, wind }) {
  return (
    <>
      <h2>{city}</h2>
      <p>Temperature: {temperature}</p>
      <p>Wind: {wind}</p>
    </>
  )
}

export default CurrentWeather
