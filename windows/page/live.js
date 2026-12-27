let epoch52=null,mapped52=null,live52=null,parts52=new Map(),last52=0
function reset52(){
 epoch52=null;mapped52=null;live52=null;parts52.clear();last52=0;samples5.delete('Donations')
}
function status52(){
 if(mapped52===-1)return 'Mapping unavailable'
 if(mapped52==null||museum51()==null)return 'Reading items…'
 const n=mapped52+'/'+museum51()+' identified'
 return n+(live52?' · Complete':mapped52!==museum51()?' · Partial':' · '+parts52.size+'/30 blocks')
}
function accept52(epoch,k,v,step){
 if(epoch!==epoch52||step-last52>100){reset52();epoch52=epoch}
 last52=step
 if(k===8)mapped52=v>=10&&v<=419?v-10:-1
 if(k>=10&&k<40)parts52.set(k-10,v)
 if(k<8)samples5.set(paths5[k],v)
 if(mapped52==null||mapped52<0||mapped52!==museum51()||parts52.size!==30){live52=null;return}
 if(live52&&live52.length===mapped52)return
 const list=names.filter((_,i)=>parts52.get(Math.floor(i/14))&(1<<(i%14)))
 live52=list.length===mapped52?list:null
}
const paths5=['Clock','Donations','Player','Item catalog','Villager database','Inventory','Storage','Museum catalog']
let samples5=new Map(), trail5=[], lastRoom5=null
function minutes51(){
 const n=samples5.get('Clock')
 return n>=10&&n<1450?n-10:null
}
function museum51(){
 const n=samples5.get('Donations')
 return n>=10&&n<=4090?n-10:null
}
function clock51(){
 const t=minutes51()===null?null:Math.floor(minutes51()/10)*10
 if(t===null)return ''
 return (Math.floor(t/60)%12||12)+':'+String(t%60).padStart(2,'0')+(t<720?' AM':' PM')
}
function report5(){return summary6()}
function details6(){
 const rows=paths5.filter((_,i)=>i!==5&&i!==6).map((name,i)=>{
  const n=samples5.get(name)
  const value=n==null?'Waiting':n===0?'Missing':n===6?'Read error':n===1?'Present':n<10?'Unexpected type':i===0?clock51()||'Invalid':i===1?(n-10)+' flagged':(n-10)+' entries'
  return '<div style="display:flex;justify-content:space-between"><b>'+name+'</b><span>'+value+'</span></div>'
 }).join('')
 return '<div class=row><b>Source checks</b><span>'+paths5.filter((k,i)=>i!==5&&i!==6&&samples5.has(k)).length+'/6</span></div>'+rows+'<div class=row><b>Donation IDs</b><span>'+status52()+'</span></div><small>'+mode()+' · See supply labels</small><div><small>Recent areas · '+(trail5.map(k=>placeName(k)).join(' → ')||'—')+'</small></div>'
}
function refresh5(){
 if(tab===4){const n=el('scan5');if(n)n.innerHTML=report5();const z=el('detail6');if(z)z.innerHTML=details6();const q=el('coverage61');if(q){const html=coverage61();if(q.lastCoverage!==html){q.innerHTML=html;q.lastCoverage=html}}}
}
// V1 relay. A Lab 3 frame reserves a 15-bit sample below a monotonic counter.
let liveText='Waiting for game',lastSequence=-1,liveTimeout
let liveArea=null,playerLive=false,probeCount=null,bagFound=null
function returnToPlayer(){
 if(liveArea==null)return
 followMe()
 go(3,true)
}
function positionText(){
 if(tab!==3||!playerLive)return liveText
 return liveArea==null?'Location unavailable':placeName(liveArea)
}
function liveRow(){
 if(tab===3&&mapUI.view===-1&&liveArea!=null)return ''

 const detail=''
 return '<div class="livebar'+(tab===3?' mapStatus':'')+'"><div class=row><b id="livePosition">'+positionText()+'</b>'+(tab===3&&liveArea!=null?btn('Find me','returnToPlayer()'):'')+'</div>'+detail+'</div>'
}
function updateLive(label,mode,active=false,area=null,count=null,bag=null){
 if(!active){reset6();reset52();samples5.clear();lastRoom5=null;trail5=[]}
 else if(area!=null&&area!==lastRoom5){lastRoom5=area;trail5.push(area);trail5=trail5.slice(-4)}
 const change=playerLive!==active||liveArea!==area||runtime!==mode
 const probes=probeCount!==count||bagFound!==bag
 playerLive=active;liveArea=area;probeCount=count;bagFound=bag
 liveText=label;runtime=mode
 if(!cal&&((!active&&change)||(change&&tab===1)||(change&&(tab===3||tab===4))||(probes&&(tab===2||tab===4))))draw()
 const node=el('livePosition')
 if(node)node.textContent=positionText()
 refresh5()
}
function bindLive(dd){
 if(!dd?.onMessage||!dd?.onStatus){updateLive('Offline guide','Offline');return}
 let online=false,source=''
 dd.onStatus(status=>{
  if(online&&status==='connected')return
  online=status==='connected'
  clearTimeout(liveTimeout);clearTimeout(expiry)
  lastSequence=-1;source='';snap=null;bridge='Waiting for save'
  updateLive(online?'Connected · waiting for player':status==='port_busy'?'Connection port busy':'Waiting for game',online?'Connected':'Disconnected')
  draw()
 })
 dd.onMessage(line=>{
  if(!online||typeof line!=='string'||line.length>131072)return
  let m
  try{m=JSON.parse(line)}catch{return}
  if(m?.kind==='save'&&m.data&&['starting','active','fallback'].includes(m.mode)){
   if(source!==m.mode){
    source=m.mode
    if(source!=='active'||lastSequence<0){
     clearTimeout(liveTimeout)
     const label={starting:'Preparing live mod',active:'Waiting for game tick',fallback:'Save reader only'}[source]
     updateLive(label,label)
    }
   }
   receive(JSON.stringify(m.data));return
  }
  if(source==='fallback'||m?.v!==1||!Number.isSafeInteger(m.seq)||m.seq<=lastSequence||![0,1].includes(m.playing)||
    ![m.px,m.py].every(n=>Number.isSafeInteger(n)&&Math.abs(n)<10000000))return
  lastSequence=m.seq
  if(m.seq>=1e13+536870912){
   const data=(m.seq-1e13)%536870912,id=(data&31)-1,k=(data>>5)&63,v=(data>>11)&16383
   clearTimeout(liveTimeout)
   if(!m.playing){updateLive(id===28?'Tick received · player read error':'No active player','Game connected');return}
   const before=live52,oldClock=clock51(),changed6=read6(m)
   const coords=stream6.pos?' · X '+stream6.pos[0]+' · Y '+stream6.pos[1]:''
   if(data!==30)accept52(data>>25,k,v,Math.floor((m.seq-1e13)/536870912))
   const pin=id===26?32:id===29&&data!==30?33:id
   const area=placeName(pin)?pin:null
   updateLive('Live · '+(clock51()?clock51()+' · ':'')+(placeName(area)||'Unmapped')+coords,'Live link',true,area,museum51())
   if(!cal&&((changed6&&(tab!==3||mapUI.view!==-1||m.px>=-1458752||m.px< -6242880))||(before!==live52&&tab<3)||(oldClock!==clock51()&&(tab===3||tab===1)&&mapUI.hour===null)))draw()
   liveTimeout=setTimeout(()=>updateLive('No recent position','Position stale'),4500)
   return
  }
  if(m.seq>=1e12+4194304){
   const oldTime=minutes51()
   const data=(m.seq-1e12)%4194304,id=(data&31)-1,key=(data>>5)&31,v=data>>10
   if(!m.playing){updateLive(id===28?'Tick received · player read error':'No active player','Game connected');return}
   if(key<paths5.length&&id!==29)samples5.set(paths5[key],v)
   const area=placeName(id)?id:null
   updateLive('Live · '+(clock51()?clock51()+' · ':'')+(placeName(area)||(id===30?'Room error':id===29?'Probe error':'Unmapped'))+' · X '+m.px+' · Y '+m.py,'Live link',true,area,museum51())
   if(oldTime!==minutes51()&&!cal&&(tab===3||tab===1)&&mapUI.hour===null)draw()
   clearTimeout(liveTimeout)
   liveTimeout=setTimeout(()=>updateLive('No recent position','Position stale'),4500)
   return
  }
  const packed=m.seq>=1000032768, bits=packed?(m.seq-1000000000)%32768:0
  const id=(bits&31)-1,area=placeName(id)?id:null
  const count=((bits>>5)&511)-1
  clearTimeout(liveTimeout)
  if(m.playing){
   const location=packed?(placeName(area)||(id===30?'Room error':id===29?'Probe error':'Unmapped'))+' · ':''
   updateLive('Live · '+location+'X '+m.px+' · Y '+m.py,'Live link',true,area,count<0?null:count,packed?!!(bits&16384):null)
  }else updateLive(packed&&id===28?'Tick received · player read error':'No active player','Game connected')
  liveTimeout=setTimeout(()=>updateLive('No recent position','Position stale'),4500)
 })
}
