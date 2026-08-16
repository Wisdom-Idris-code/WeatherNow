const BASE = 'https://api.openweathermap.org/data/2.5'

function getKey(){
  return import.meta.env.VITE_OPENWEATHER_API_KEY || ''
}

async function fetchCurrentByCoords(lat, lon, units='metric'){
  const key = getKey()
  if(!key) throw new Error('Missing OpenWeather API key')
  const url = `${BASE}/weather?lat=${lat}&lon=${lon}&units=${units}&appid=${key}`
  const res = await fetch(url)
  if(!res.ok) throw new Error(`API ${res.status}`)
  return res.json()
}

async function fetchForecastByCoords(lat, lon, units='metric'){
  const key = getKey()
  if(!key) throw new Error('Missing OpenWeather API key')
  const url = `${BASE}/forecast?lat=${lat}&lon=${lon}&units=${units}&appid=${key}`
  const res = await fetch(url)
  if(!res.ok) throw new Error(`API ${res.status}`)
  return res.json()
}

async function geocodeCity(q){
  const key = getKey()
  if(!key) throw new Error('Missing OpenWeather API key')
  const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(q)}&limit=1&appid=${key}`
  const res = await fetch(url)
  if(!res.ok) throw new Error(`API ${res.status}`)
  return res.json()
}

export default {
  fetchCurrentByCoords,
  fetchForecastByCoords,
  geocodeCity
}
