export function saveCache(key, value){
  try{
    const payload = JSON.stringify({ts: Date.now(), value})
    localStorage.setItem(key, payload)
  }catch(e){
    console.warn('Cache save failed', e)
  }
}

export function loadCache(key, maxAgeMs = 1000*60*60*24){
  try{
    const raw = localStorage.getItem(key)
    if(!raw) return null
    const parsed = JSON.parse(raw)
    if(parsed && parsed.ts && (Date.now() - parsed.ts) > maxAgeMs) return null
    return parsed.value
  }catch(e){
    console.warn('Cache load failed', e)
    return null
  }
}
