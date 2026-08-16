import React from 'react'

export default function ErrorBanner({message, onClose}){
  if(!message) return null
  return (
    <div className="error-banner" role="alert" aria-live="assertive">
      <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:'1rem',flexWrap:'wrap'}}>
        <div>{message}</div>
        <button 
          onClick={onClose} 
          aria-label="Dismiss error message"
          title="Dismiss error"
        >
          ✕ Dismiss
        </button>
      </div>
    </div>
  )
}
