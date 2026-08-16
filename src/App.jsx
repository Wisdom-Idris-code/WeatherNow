import React, { useState, useEffect, useRef } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import Forecast from './components/Forecast'
import WeatherDetails from './components/WeatherDetails'
import mockData from './utils/mockData'
import weatherService from './services/weatherService'
import { saveCache, loadCache } from './utils/storage'
import ErrorBanner from './components/ErrorBanner'

export default function App(){
  const [current, setCurrent] = useState(mockData.current)
  const [forecast, setForecast] = useState(mockData.forecast)
  const [loading, setLoading] = useState(false)
  const [unit, setUnit] = useState('metric')
  const [error, setError] = useState(null)

  const handleSearch = (query) => {
    if(!query) return
    setLoading(true)
    // attempt geocoding -> fetch real weather when key present
    weatherService.geocodeCity(query).then(arr=>{
      if(arr && arr.length>0){
        const { lat, lon, name, country } = arr[0]
        return weatherService.fetchCurrentByCoords(lat, lon, unit).then(data=>({data, name, country}))
      }
      throw new Error('Location not found')
    }).then(res=>{
      const newCurrent = {
        location: `${res.name}, ${res.country}`,
        temp: Math.round(res.data.main.temp),
        description: res.data.weather?.[0]?.description || '',
        feels_like: Math.round(res.data.main.feels_like),
        humidity: res.data.main.humidity,
        wind: res.data.wind.speed
      }
      setCurrent(newCurrent)
      // attempt forecast
      weatherService.fetchForecastByCoords(res.data.coord.lat, res.data.coord.lon, unit).then(fres=>{
        // simple grouping: take midday entries
        const items = []
        const map = {}
        fres.list.forEach(it=>{
          const d = new Date(it.dt*1000)
          const day = d.toLocaleDateString(undefined,{weekday:'short'})
          if(!map[day]){
            map[day]=it
            items.push({day, icon:it.weather?.[0]?.main||'', min:Math.round(it.main.temp_min), max:Math.round(it.main.temp_max)})
          }
        })
        setForecast(items.slice(0,5))
      }).catch(()=>{})
    }).catch(err=>{
      // fallback: attempt to load cached data for this location
      const cached = loadCache(`weather:${query}`)
      if(cached){
        setCurrent(cached.current)
        setForecast(cached.forecast || mockData.forecast)
        setError(`Showing cached data for ${query}`)
      }else{
        setCurrent(prev => ({ ...prev, location: query }))
        setError(err.message || 'Search failed')
      }
      console.warn('Search failed', err.message)
    }).finally(()=>setLoading(false))
  }

  // keyboard shortcut to focus search
  const searchRef = useRef()
  useEffect(()=>{
    const handler = (e)=>{
      if(e.key === '/'){
        e.preventDefault()
        const el = document.getElementById('city-input')
        el && el.focus()
      }
    }
    window.addEventListener('keydown', handler)
    return ()=> window.removeEventListener('keydown', handler)
  }, [])

  const handleToggleUnit = (u)=>{
    if(u === unit) return
    setUnit(u)
  }

  const clearError = ()=> setError(null)

  return (
    <div className="app-root">
      <Header unit={unit} onToggleUnit={handleToggleUnit} />
      <ErrorBanner message={error} onClose={clearError} />
      <main className="app-main container" role="main" aria-label="Weather dashboard">
        <section className="left-pane" aria-label="Current weather and search">
          <SearchBar onSearch={handleSearch} />
          <CurrentWeather data={current} loading={loading} unit={unit} />
        </section>
        <aside className="right-pane" aria-label="Weather forecast and details">
          <Forecast items={forecast} unit={unit} />
          <WeatherDetails data={current} unit={unit} />
        </aside>
      </main>
    </div>
  )
}
