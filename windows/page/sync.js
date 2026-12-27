let snap=null,bridge='Waiting for save',expiry
function dateControls(){
 return btn('Auto date','dateMode(true)',state.autoDate?'active':'')+btn('Manual','dateMode(false)',state.autoDate?'':'active')
}
function sampleStock(list){
 return [...new Set([...Object.keys(giftIDs),...names])].filter(n=>matches(list,n)).slice(0,8).join(' · ')||'—'
}
function syncInfo(){
 const label=snap?.Slot||'No slot',d=snap?.Date
 const date=d==null?'Unavailable':seasons[Math.floor(d/28)]+' '+(d%28+1)
 const total=snap?.Crops?snap.Crops.length+'/409':'Unknown'
 const info=farmConflict6()?'Different farm ID · saved supplies ignored':(state.autoDate&&stream6.date!=null)?'Live calendar · save shown separately':(state.autoDate?(d==null?'Using manual date':'Auto date'):'Manual date')+(stream6.farm&&snap?.Slot?' · Farm ID matches save prefix.':' · Newest save across farms. Loaded farm unverified.')
 return '<section><div class=row><b>'+bridge+'</b><small style="overflow-wrap:anywhere">'+label+'</small></div><div class=row>Saved date · '+date+'<span>Museum · '+total+'</span></div><div class="row wrap">'+dateControls()+btn('Museum · '+(state.autoMuseum?'Auto':'Manual'),'toggleSync()',state.autoMuseum?'active':'')+'</div><small>'+info+'</small><div class=row><small>'+runtime+'</small><small>'+marker+'</small></div><small>'+transport+' · Saves '+(snap?.matched??0)+'/'+(snap?.seen??0)+' matched</small></section>'+ (!farmConflict6()&&snap?.Status==='Save read'?'<section><b>Saved gift and museum matches</b><p>'+stockInfo()+'</p><p><b>Saved pockets</b> ' +sampleStock(snap.bag)+'</p><p><b>Saved chests</b> '+sampleStock(snap.chest)+'</p><small>Tools appear in Live pockets above. Up to eight matches per source are shown. Chest coverage may be partial.</small><p class=dim>Chest tags · '+snap.scan[0]+'　Inventory groups · '+snap.scan[1]+'　Slot lists · '+snap.scan[2]+'</p><small>Counts cover scanned records, not individual chests.</small></section><section><b>Saved area · '+(placeName(snap.area)||'Unknown')+'</b><p></p><b>Date fields</b>'+(snap.clock.map(([k,v])=>'<div class=row><small>'+k+'</small><strong>'+v+'</strong></div>').join('')||'<p>No known clock fields</p>')+'</section>':'')
}
function toggleSync(){state.autoMuseum=!state.autoMuseum;draw()}
function donations(){return state.autoMuseum?(live52??saved6()?.Crops??state.donated):state.donated}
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
 const counts=(keys,values)=>Object.fromEntries((keys||[]).filter(k=>Number.isSafeInteger(values?.[k])&&values[k]>0).map(k=>[k,values[k]]))
 const next={qBag:counts(bag,obj.QuestBag),qChest:counts(chest,obj.QuestChest),area:Number.isInteger(obj.Area)&&placeName(obj.Area)?obj.Area:null,scan,bag,chest,clock,seen:Number(obj.Seen)||0,matched:Number(obj.Matched)||0,Date:date,Crops:crops,Slot:obj.Slot,Status:obj.Status}
 clearTimeout(expiry);expiry=setTimeout(()=>{bridge='Helper idle';snap=null;draw()},18000)
 if(JSON.stringify(next)===JSON.stringify(snap))return
 snap=next;bridge=obj.Status
 draw()
 }catch{}
}


let runtime='Awaiting launcher',marker='Read only',transport='Local TCP'
function bindReader(){bindLive(window.droiddeck)}
