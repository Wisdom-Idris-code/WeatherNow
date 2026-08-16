import React, { useState } from 'react'

export default function SearchBar({ onSearch }){
  const [value, setValue] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmedValue = value.trim()
    if(!trimmedValue){
      setSubmitted(true)
      setTimeout(()=> setSubmitted(false), 3000)
      return
    }
    if(onSearch) onSearch(trimmedValue)
    setValue('')
    setSubmitted(false)
  }

  return (
    <form 
      className="search-bar" 
      onSubmit={handleSubmit} 
      role="search" 
      aria-label="Search for weather by city"
    >
      <label className="visually-hidden" htmlFor="city-input">
        Search city
      </label>
      <input 
        id="city-input" 
        type="text"
        value={value} 
        onChange={e=>setValue(e.target.value)} 
        placeholder="Search city..." 
        aria-required="false"
        aria-describedby={submitted ? "search-error" : undefined}
      />
      <button type="submit" aria-label="Search for city weather">
        Search
      </button>
      {submitted && (
        <div 
          id="search-error" 
          role="alert" 
          style={{color:'#fca5a5',fontSize:'0.85rem',width:'100%',padding:'0.5rem'}}
        >
          Please enter a city name
        </div>
      )}
    </form>
  )
}
