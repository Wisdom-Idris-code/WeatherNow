import React from 'react'
import { formatTemp, formatDescription, getWeatherIcon } from '../utils/formatters'

export default function CurrentWeather({data, loading=false, unit='metric'}){
  if(!data) return null
  return (
    <div className="current-weather card" aria-live="polite" aria-busy={loading}>
      <h2>{data.location}</h2>
      {loading ? (
        <div className="loading" role="status" aria-label="Loading weather data">
          Loading…
        </div>
      ) : (
        <>
          <div className="temp" aria-label={`Current temperature: ${formatTemp(data.temp, unit)}`}>
            {formatTemp(data.temp, unit)}
          </div>
          <div className="cond" aria-label={`Weather condition: ${formatDescription(data.description)}`}>
            {getWeatherIcon(data.description || data.main)} {formatDescription(data.description)}
          </div>
        </>
      )}
    </div>
  )
}
