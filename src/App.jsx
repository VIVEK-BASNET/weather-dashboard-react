import { useState } from 'react'
import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import './App.css'

function App() {
  
  const [city, setCity] = useState('')
  function onSearch(e) {
    e.preventDefault()
    console.log('Searching for city:', city)
  }

    


  return (
    <>
    <h1>Weather Dashboard</h1>
    <SearchBar city={city} setCity={setCity} onSearch={onSearch} />
   <CurrentWeather city="Chandigarh" temperature="24" wind="12"/>

    </>
  
  )
}

export default App
