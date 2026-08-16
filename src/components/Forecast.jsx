import React from 'react'
import { formatTemp, getWeatherIcon } from '../utils/formatters'

function ForecastCard({item, unit='metric'}){
  return (
    <div 
      className="forecast-card"
      aria-label={`${item.day}: ${getWeatherIcon(item.icon)}, Low ${formatTemp(item.min, unit)}, High ${formatTemp(item.max, unit)}`}
    >
      <div className="day">{item.day}</div>
      <div className="icon" aria-hidden="true">{getWeatherIcon(item.icon)}</div>
      <div className="temps">{formatTemp(item.min, unit)} / {formatTemp(item.max, unit)}</div>
    </div>
  )
}

export default function Forecast({items=[], unit='metric'}){
  if(!items || items.length === 0){
    return (
      <div className="forecast-list card" role="region" aria-label="5-day weather forecast">
        <div style={{gridColumn:'1/-1', textAlign:'center', opacity:0.7}}>
          No forecast data available
        </div>
      </div>
    )
  }

  return (
    <div className="forecast-list card" role="region" aria-label="5-day weather forecast">
      {items.map((it, i)=> <ForecastCard key={i} item={it} unit={unit} />)}
    </div>
  )
}
