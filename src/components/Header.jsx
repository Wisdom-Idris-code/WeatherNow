import React from 'react'

export default function Header({unit='metric', onToggleUnit}){
  return (
    <header className="app-header">
      <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:'1rem'}}>
        <h1 className="logo" style={{margin:0}}>WeatherNow</h1>
        <div style={{display:'flex',gap:'1rem',alignItems:'center',flexWrap:'wrap'}}>
          <div style={{fontSize:'0.85rem',opacity:0.8}} aria-hidden="false">
            Press <kbd style={{padding:'0.2rem 0.4rem',border:'1px solid currentColor',borderRadius:'3px',fontFamily:'monospace'}}>/</kbd> to search
          </div>
          <div role="group" aria-label="Temperature unit toggle">
            <button 
              aria-pressed={unit==='metric'} 
              onClick={()=>onToggleUnit('metric')}
              title="Switch to Celsius"
              style={{marginRight:6}}
            >
              °C
            </button>
            <button 
              aria-pressed={unit==='imperial'} 
              onClick={()=>onToggleUnit('imperial')}
              title="Switch to Fahrenheit"
            >
              °F
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
