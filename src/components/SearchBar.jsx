import React from 'react'

function SearchBar({ city, setCity , onSearch}) {

    function handleChange(e) {
        setCity(e.target.value)
    }

  return (
    <>
    <form onSubmit={onSearch}>
      <label htmlFor="city">Enter City:</label>
      <input 
        type="text" 
        id="city" 
        name="city" 
        value={city}
        onChange={(e) => handleChange(e)}
        placeholder="Enter city name"
      />
      <button type="submit">Search</button>
      </form>
    </>

  )
}

export default SearchBar
