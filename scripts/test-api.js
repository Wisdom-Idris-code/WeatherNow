const fs = require('fs')
const https = require('https')

function readEnvKey(){
  try{
    const txt = fs.readFileSync('.env','utf8')
    const match = txt.match(/^VITE_OPENWEATHER_API_KEY=(.+)$/m)
    return match ? match[1].trim() : null
  }catch(e){
    return null
  }
}

function fetchJson(url){
  return new Promise((resolve,reject)=>{
    https.get(url,res=>{
      let data = ''
      res.on('data',chunk=>data+=chunk)
      res.on('end',()=>{
        try{resolve(JSON.parse(data))}catch(e){reject(e)}
      })
    }).on('error',reject)
  })
}

async function run(){
  const key = readEnvKey()
  if(!key){
    console.error('No API key found in .env')
    process.exit(2)
  }
  console.log('Using API key from .env')
  const q = 'London'
  const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(q)}&limit=1&appid=${key}`
  try{
    const geo = await fetchJson(geoUrl)
    console.log('Geocode result:', geo[0] && {name:geo[0].name, lat:geo[0].lat, lon:geo[0].lon, country:geo[0].country})
    if(!geo || !geo[0]) return
    const {lat, lon} = geo[0]
    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${key}`
    const weather = await fetchJson(weatherUrl)
    console.log('Weather summary:', {
      name: weather.name,
      temp: weather.main && Math.round(weather.main.temp),
      desc: weather.weather && weather.weather[0] && weather.weather[0].description
    })
  }catch(e){
    console.error('API test failed:', e && e.message)
    process.exit(3)
  }
}

run()
