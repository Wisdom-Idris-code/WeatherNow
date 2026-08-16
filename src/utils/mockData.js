const mockData = {
  current: {
    location: 'San Francisco, US',
    temp: 18,
    description: 'Partly cloudy',
    feels_like: 17,
    humidity: 72,
    wind: 3.5
  },
  forecast: [
    {day:'Mon',icon:'☀️',min:12,max:20},
    {day:'Tue',icon:'🌧️',min:11,max:17},
    {day:'Wed',icon:'⛅',min:13,max:19},
    {day:'Thu',icon:'🌦️',min:12,max:18},
    {day:'Fri',icon:'☁️',min:14,max:21}
  ]
}

export default mockData
