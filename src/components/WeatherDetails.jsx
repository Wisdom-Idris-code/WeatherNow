import React from 'react'
import { formatTemp, formatHumidity, formatWind, formatPressure, formatVisibility } from '../utils/formatters'

export default function WeatherDetails({data, unit='metric'}){
  if(!data) return null
  return (
    <div className="weather-details card" role="region" aria-label="Detailed weather information">
      <h3 style={{marginTop:0, marginBottom:'0.75rem'}}>Weather Details</h3>
      <div>
        <span>Feels like:</span>
        <span>{formatTemp(data.feels_like, unit)}</span>
      </div>
      <div>
        <span>Humidity:</span>
        <span>{formatHumidity(data.humidity)}</span>
      </div>
      <div>
        <span>Wind:</span>
        <span>{formatWind(data.wind, unit)}</span>
      </div>
      {data.pressure != null && (
        <div>
          <span>Pressure:</span>
          <span>{formatPressure(data.pressure)}</span>
        </div>
      )}
      {data.visibility != null && (
        <div>
          <span>Visibility:</span>
          <span>{formatVisibility(data.visibility)}</span>
        </div>
      )}
    </div>
  )
}
