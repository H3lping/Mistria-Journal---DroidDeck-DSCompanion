let snap=null,bridge='Waiting for Linux reader',expiry
function dateControls(){
 return btn('Auto date','dateMode(true)',state.autoDate?'active':'')+btn('Manual','dateMode(false)',state.autoDate?'':'active')
}
function sampleStock(list){
 return [...new Set([...Object.keys(giftIDs),...names])].filter(n=>matches(list,n)).slice(0,8).join(' · ')||'—'
}
let launchCheck=''
function launchNote(){
 if(snap)return ''
 const advice={
  'Reader missing':'Reader missing. Exit the game and re-enable the Linux package.',
  'No Python 3':'Python 3 unavailable. The manual journal still works.',
  'Starting Python':'Reader starting. If this persists, check the Linux installation.',
  'Installed · no start':'No reader start detected. Check Steam launch options and restart the game.',
  'Old marker':'No recent update. Fully restart the game with the companion enabled.',
  'Marker unreadable':'Cannot read the status file. Check game file access and re-enable the package.'
 }
 const note=advice[marker]
 return note?'<section><b>Manual journal</b><p>'+note+'</p></section>':''
}
async function inspectLaunch(){
 const dd=window.droiddeck
 if(!dd?.readGameFile)return
 const checks=[]
 for(const [file,tag] of [['mj-start.sh','game_pid=$$'],['mj-reader.py','def saved_room(g)']]){
  let result='unreadable'
  try{
   const bytes=await Promise.race([dd.readGameFile(file),new Promise((_,reject)=>setTimeout(reject,2500))])
   result=new TextDecoder().decode(bytes).includes(tag)?'OK':'check version'
  }catch{}
  checks.push(file+' · '+result)
 }
 launchCheck=checks.join('<br>')
 refresh()
}
function syncInfo(){
 const label=snap?.Slot||'No slot',d=snap?.Date
 const date=d==null?'Unavailable':seasons[Math.floor(d/28)]+' '+(d%28+1)
 const total=snap?.Crops?snap.Crops.length+'/409':'Unknown'
 const info=state.autoDate?(d==null?'Waiting for date · using manual date':'Following newest saved date'):'Manual date selected'
 return launchNote()+'<section><div class=row><b>'+bridge+'</b><small style="overflow-wrap:anywhere">'+label+'</small></div><div class=row>Saved date · '+date+'<span>Museum · '+total+'</span></div><div class="row wrap">'+dateControls()+btn('Museum · '+(state.autoMuseum?'Auto':'Manual'),'toggleSync()',state.autoMuseum?'active':'')+'</div><small>'+info+'</small><div class=row><small>'+runtime+'</small><small>'+marker+'</small></div><small>Linux · '+transport+' · Saves '+(snap?.matched??0)+'/'+(snap?.seen??0)+' matched</small></section>'+ (snap?.Status==='Save read'?'<section><b>Saved supplies · experimental</b><p>'+stockInfo()+'</p><p><b>Pockets</b> ' +sampleStock(snap.bag)+'</p><p><b>Chests</b> '+sampleStock(snap.chest)+'</p><small>Up to eight examples per source. Only recognized gifts and museum items are counted. Chest coverage may be partial.</small><p class=dim>Chest tags · '+snap.scan[0]+'　Inventory groups · '+snap.scan[1]+'　Slot lists · '+snap.scan[2]+'</p><small>Counts cover scanned records, not individual chests.</small></section><section><b>Saved area · '+(placeName(snap.area)||'Unknown')+'</b><p></p><b>Date fields</b>'+(snap.clock.map(([k,v])=>'<div class=row><small>'+k+'</small><strong>'+v+'</strong></div>').join('')||'<p>No known clock fields</p>')+'</section>':'')
}
function toggleSync(){state.autoMuseum=!state.autoMuseum;draw()}
function donations(){return state.autoMuseum&&snap?.Crops?snap.Crops:state.donated}
function savedDay(obj){
 if(obj.Status!=='Save read')return null
 const days=[obj.Clock?.date,obj.Clock?.['header.calendar_time']].filter(v=>Number.isFinite(v)&&v>=0&&v<=1e12).map(v=>Math.floor(v/86400)%112)
 return days.length&&days.every(v=>v===days[0])?days[0]:null
}
function receive(line){
 try{
 let obj=JSON.parse(line)
 if(!['No profile','No save folder','Save read','Unknown save format','Save unavailable','No matching save','No saves in folder'].includes(obj.Status)||typeof obj.Slot!=='string'||!/^(?:game-\d+(?:-(?:autosave|\d+))?\.sav)?$/i.test(obj.Slot))return
 const date=savedDay(obj)
 const crops=obj.Full&&Array.isArray(obj.Crops)?Object.keys(catalog).filter(n=>matches(obj.Crops,n)):null
 const stock=x=>Array.isArray(x)?x.filter(v=>typeof v==='string'&&/^[a-z0-9_]{1,90}$/.test(v)):null
 const bag=stock(obj.Pockets),chest=stock(obj.Chests)
 const clock=Object.entries(obj.Clock||{}).filter(([k,v])=>/^[a-z_.0-9]{1,70}$/.test(k)&&Number.isFinite(v)).slice(0,24)
 const scan=['tagged','groups','slots'].map(k=>Number.isSafeInteger(obj.Scan?.[k])?obj.Scan[k]:'—')
 const next={area:Number.isInteger(obj.Area)&&placeName(obj.Area)?obj.Area:null,scan,bag,chest,clock,seen:Number(obj.Seen)||0,matched:Number(obj.Matched)||0,Date:date,Crops:crops,Slot:obj.Slot,Status:obj.Status}
 clearTimeout(expiry);expiry=setTimeout(()=>{bridge='Helper idle';snap=null;draw()},18000)
 if(JSON.stringify(next)===JSON.stringify(snap))return
 snap=next;bridge=obj.Status
 draw()
 }catch{}
}

let marker='Checking marker',runtime='Runtime unchecked',link='Unknown',transport='No data',lastSocket=0,busy=false
function refresh(){if(tab===4&&!cal)draw()}
async function probeRuntime(){
 const read=window.droiddeck?.readGameFile
 if(!read)return
 async function probe(path,signature){
 try{const b=new Uint8Array(await window.droiddeck.readGameFile(path));return signature.every((n,i)=>b[i]===n)}catch{return false}
 }
 const win=await probe('steam_api64.dll',[77,90]),linux=await probe('libsteam_api.so',[127,69,76,70])
 runtime=win&&linux?'Both runtimes':win?'Windows files':linux?'Linux files':'Runtime unknown'
 refresh()
}
async function poll(){
 if(busy||!window.droiddeck?.readGameFile)return
 busy=true
 const before=marker
 try{
 const r=JSON.parse(new TextDecoder().decode(await window.droiddeck.readGameFile('MistriaJournal.status.json')))
 if(['Starting Python','No Python 3','Installed','Reader missing'].includes(r.stage))marker=r.stage==='Installed'?'Installed · no start':r.stage
 else if(!Number.isFinite(r.at)||Math.abs(Date.now()-r.at*1000)>15000)marker='Old marker'
 else if(['Linux reader'].includes(r.stage)){
 marker=r.stage
 if(r.data?.Status){transport='Local file';receive(JSON.stringify(r.data))}
 }else marker='Marker unknown'
 }catch{marker='Marker unreadable'}
 finally{busy=false;if(before!==marker)refresh()}
}
function bindReader(){
 poll();setInterval(()=>{if(!document.hidden)poll()},5000)
}
