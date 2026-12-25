// Receive only. Coordinates are game pixels, not coordinates on the illustrated map.
let liveText='Waiting for game', lastSequence=-1, liveTimeout
function liveRow(){ return '<section><b id="livePosition">'+liveText+'</b></section>' }
function liveLabel(label){
 liveText=label
 const target=document.getElementById('livePosition')
 if(target)target.textContent=label
}
function bindLive(dd){
 if(!dd?.onMessage||!dd?.onStatus){liveLabel('Offline guide');return}
 let online=false
 dd.onStatus(status=>{
  clearTimeout(liveTimeout)
  online=status==='connected'
  if(!online){runtime='Disconnected'; clearTimeout(expiry); snap=null; bridge='Waiting for save';draw()}
  lastSequence=-1
  liveLabel(online?'Connected · waiting for player':status==='port_busy'?'Connection port busy':'Waiting for game')
 })
 dd.onMessage(line=>{
  if(!online||typeof line!=='string'||line.length>131072)return
  let m
  try{m=JSON.parse(line)}catch{return}
  if(m?.kind==='save' && m.data){
   const label=({starting:'Preparing live mod',active:'Waiting for game tick',fallback:'Save reader only'})[m.mode]
   if(typeof label==='string' && runtime!==label && !(m.mode==='active' && ['Live link','Position stale'].includes(runtime))){runtime=label;if(tab===4)draw()}
   receive(JSON.stringify(m.data));return
  }
  if(m?.v!==1||!Number.isSafeInteger(m.seq)||m.seq<=lastSequence||![0,1].includes(m.playing)||
     ![m.px,m.py].every(n=>Number.isSafeInteger(n)&&Math.abs(n)<10000000))return
  lastSequence=m.seq
  if(runtime!=='Live link'){runtime='Live link';if(tab===4)draw()}
  clearTimeout(liveTimeout)
  liveLabel(m.playing?'Live · X '+m.px+' · Y '+m.py:'No active player')
  liveTimeout=setTimeout(()=>{runtime='Position stale';liveLabel('No recent position');if(tab===4)draw()},4500)
 })
}
