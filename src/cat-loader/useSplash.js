import {useEffect,useState} from 'react';
const KEY='melodybee-seen',FIRST_VISIT_MS=30000;
// Returns true while the loader should be shown.
// First visit ever (in this browser): at least 30 seconds, and until `ready` is true.
// Every visit after that: only until `ready` is true.
export function useSplash(ready){
 const [first]=useState(()=>{try{return !localStorage.getItem(KEY)}catch{return false}});
 const [timeUp,setTimeUp]=useState(!first);
 useEffect(()=>{
  if(!first)return;
  try{localStorage.setItem(KEY,'1')}catch{}
  const t=setTimeout(()=>setTimeUp(true),FIRST_VISIT_MS);
  return()=>clearTimeout(t);
 },[first]);
 return !(ready&&timeUp);
}
