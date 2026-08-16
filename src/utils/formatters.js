const ICON_MAP = {
  Clear: '☀️',
  Clouds: '☁️',
  Rain: '🌧️',
  Drizzle: '🌦️',
  Thunderstorm: '⛈️',
  Snow: '❄️',
  Mist: '🌫️',
  Smoke: '🌫️',
  Haze: '🌫️',
  Fog: '🌫️'
}

export function formatTemp(value, unit='metric'){
  if(value == null) return '--'
  const rounded = Math.round(value)
  return unit === 'metric' ? `${rounded}°C` : `${rounded}°F`
}

export function formatDescription(desc){
  if(!desc) return ''
  return desc.charAt(0).toUpperCase() + desc.slice(1)
}

export function getWeatherIcon(main){
  return ICON_MAP[main] || '🌤️'
}

export function formatWind(speed, unit='metric'){
  if(speed == null) return '--'
  if(unit === 'metric') return `${Math.round(speed)} m/s`
  // convert m/s to mph
  const mph = Math.round(speed * 2.23694)
  return `${mph} mph`
}

export function formatHumidity(h){
  if(h == null) return '--'
  return `${h}%`
}

export function formatPressure(p){
  if(p == null) return '--'
  return `${p} hPa`
}

export function formatVisibility(m){
  if(m == null) return '--'
  if(m >= 1000) return `${(m/1000).toFixed(1)} km`
  return `${m} m`
}

export function groupForecastByDay(list=[]){
  const map = {}
  list.forEach(it=>{
    const d = new Date(it.dt*1000)
    const day = d.toLocaleDateString(undefined,{weekday:'short'})
    if(!map[day]) map[day] = {min:it.main.temp_min, max:it.main.temp_max, icon: it.weather?.[0]?.main}
    else{
      map[day].min = Math.min(map[day].min, it.main.temp_min)
      map[day].max = Math.max(map[day].max, it.main.temp_max)
    }
  })
  return Object.keys(map).map(day=>({day, icon: map[day].icon, min: Math.round(map[day].min), max: Math.round(map[day].max)}))
}

export function formatDateTime(ts){
  if(!ts) return ''
  const d = new Date(ts*1000)
  return d.toLocaleString()
}
