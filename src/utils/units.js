export function cToF(c){
  return Math.round((c * 9/5) + 32)
}

export function fToC(f){
  return Math.round((f - 32) * 5/9)
}
