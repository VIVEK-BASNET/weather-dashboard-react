import { useState } from 'react'
import SearchBar from './components/SearchBar'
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

    </>
  
  )
}

export default App
