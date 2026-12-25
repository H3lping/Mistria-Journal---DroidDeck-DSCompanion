// Original illustrated guide. Positions use the drawing's coordinates, not game pixels.
const mapUI={town:false,zoom:1,cx:.5,cy:.5,view:-1,hour:null,friend:-1,search:-1}
const placeName=i=>(valley[i]||town[i])?.[2]||''
function hour(){
 const c=snap?.clock?.find(r=>r[0]==='clock')?.[1]
 return mapUI.hour??(c>=0&&c<86400?Math.floor(c/3600):12)
}
function timeLabel(){return (hour()%12||12)+(hour()<12?'am':'pm')}
function estimate(p){
 const rules=routines[p[0].toLowerCase()]||[]
 for(const [seasons,week,blocks] of rules){
  if(seasons.length&&!seasons.includes(season())||week.length&&!week.includes(day()%7))continue
  const b=blocks.find(([a,z])=>a<=hour()*60&&hour()*60<z)
  if(b)return b[2]===20?3:b[2]
 }
 return -1
}
function findButton(n){
 const i=people.findIndex(p=>p[0]===n),id=estimate(people[i])
 return btn('Map · '+(placeName(id)||'No estimate')+' · '+timeLabel()+' ›','locateFriend('+i+')','full')
}
function itemMap(i){
 return (areas[names[i]]||[]).map(k=>btn('Map · '+placeName(k)+' ›','locateItem('+i+','+k+')','full panel')).join('')
}
function resetView(){Object.assign(mapUI,{zoom:1,cx:.5,cy:.5,view:-1})}
function jump(k){
 resetView()
 mapUI.town=!!town[k]&&k!==1
 go(3)
}
function locateItem(i,k){
 mapUI.search=i;mapUI.friend=-1;jump(k)
}
function locateFriend(i){
 mapUI.friend=i;mapUI.search=-1;jump(estimate(people[i]))
}
function worldId(k){return !mapUI.town&&town[k]?1:k}
function switchMap(){mapUI.town=!mapUI.town;resetView();draw(true)}
function adjustHour(dir){
 mapUI.hour=(hour()+dir+24)%24
 draw(true)
}
function openMap(id){mapUI.view=id;detail='';draw(true)}
function mapMenu(){
 const c=snap?.clock?.find(r=>r[0]==='clock')?.[1]
 return '<div class=mapline>'+btn('‹ Map','openMap(-1)')+btn('− 1h','adjustHour(-1)')+'<b>'+timeLabel()+'</b>'+btn('+ 1h','adjustHour(1)')+'</div>'+
 '<div class=mapnote>'+['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][day()%7]+' · '+(mapUI.hour!==null?'Manual hour':c>=0&&c<86400?'Saved hour':'Default hour')+' · Saved area · '+(placeName(snap?.area)||'Unknown')+'</div>'+
 '<div class=mapline>'+btn('Reset hour','mapUI.hour=null;draw()')+btn('Clear focus','mapUI.friend=mapUI.search=-1;openMap(-1)')+'</div>'+
 '<p class=mapnote>Illustrated guide. Locations below are fair-weather schedule estimates. Events, progress and weather can change them. No live movement feed.</p>'+
 (state.destination>=0?btn('⚑ '+placeName(state.destination)+' ›','openMap(state.destination)','full panel'):'')+
 '<h2>Find a friend</h2>'+people.map((p,i)=>btn('<div class=row><strong>'+p[0]+'</strong><small>'+(placeName(estimate(p))||'No estimate')+'</small></div>','locateFriend('+i+')','full panel')).join('')
}
const tips={0:'Seasonal crops and fruit trees.',1:'Open the town map for shops and services.',2:'Tackle Shop, ocean fishing and the fish trap.',3:'Visit the carpenter and look for pond fish.',4:'Look north for the museum and west for the mines.',5:'Look for woodland forage and pond fish.',6:'Search for artifact spots west of the Narrows.',7:'Reached via the Narrows after repairing the stairs.',8:'Hayden’s farm and animal supplies.',9:'Explore the gardens near the Manor.',10:'Open the Museum for floor ranges and underground finds.',16:'Adeline and Eiland’s home.',17:'Sleeping Dragon Inn · food and social gatherings.',18:'Seeds and supplies for the farm.',19:'Forge tools and visit March and Olric.',21:'Visit Juniper and Dozy.',22:'Valen’s clinic.',23:'Donate missing items to Errol.',24:'Process ingredients here once repaired.',27:'Check the changing stock for hard-to-find items.',28:'Look for the well on the Eastern Road.'}
function mapDetails(id){
 const local=people.filter(p=>estimate(p)===id)
 const targets=names.filter(x=>areas[x]?.includes(id)&&catalog[x][1].includes(season())&&!donations().includes(x))
 return '<div class=mapline>'+btn('‹ Map','openMap(-1)')+'<strong>'+placeName(id)+'</strong>'+btn(state.destination===id?'Clear flag':'⚑ Pin','state.destination=state.destination==='+id+'?-1:'+id+';draw()',state.destination===id?'active':'')+'</div>'+
 '<p class=mapnote>'+tips[id]+'</p>'+
 (id===1?btn(mapUI.town?'Valley map':'Town map','switchMap()','full panel'):'')+
 (id===23?btn('Ready to donate ›','go(2);expand(-2)','ready full panel'):'')+
 (id===10?btn('Browse museum sets ›','go(2)','full panel'):'')+
 (local.length?'<h2>Estimated here · '+timeLabel()+'</h2>'+local.map(friend).join(''):'')+
 (targets.length?'<h2>'+seasons[season()]+' · missing here</h2>'+targets.map(item).join(''):'')
}
function mapPage(){
 const m=mapUI
 if(m.view===-2)return mapMenu()
 if(m.view>=0)return mapDetails(m.view)
 const p=people[m.friend],where=p?estimate(p):-1,x=names[m.search]
 let focus=p?p[0]+' · '+(placeName(where)||'Unknown')+' ~'+timeLabel():x?x+' · spots':'Find · '+timeLabel()
 if(!p&&!x&&state.destination>=0)focus='⚑ '+placeName(state.destination)
 const pins=Object.entries(m.town?town:valley).map(([key,[a,b,name]])=>{
  const k=+key,goal=worldId(state.destination)===k,here=worldId(snap?.area)===k,who=p&&worldId(where)===k,spot=x&&areas[x]?.some(q=>worldId(q)===k)
  return '<button class="'+(goal||spot||who?'target ':'')+(here?'saved':'')+'" style="left:'+a/9.6+'%;top:'+b/5.12+'%" onclick="openMap('+k+')">'+(who?'<em class=who>~ '+p[0]+'</em>':here?'<em>Saved</em>':'')+'<span>'+(goal?'⚑ ':spot?'◆ ':'')+name+'</span></button>'
 }).join('')
 return '<div class=maptools>'+btn(m.town?'Valley':'Town','switchMap()')+btn(focus,'openMap(-2)','focus')+btn('−','zoomMap(-1)')+btn('+','zoomMap(1)')+btn('Fit','resetView();draw()')+'</div><div id=atlasPort><div id=sheet style="background-image:url('+(m.town?'town':'valley')+'.png)">'+pins+'</div></div>'
}
function zoomMap(n){mapUI.zoom=Math.min(3,Math.max(1,mapUI.zoom+n*.5));sizeMap()}
function sizeMap(){
 const port=el('atlasPort'),sheet=el('sheet')
 if(!port||!sheet||!port.clientWidth)return
 const w=Math.max(405,Math.min(port.clientWidth,port.clientHeight*960/512))*mapUI.zoom,h=w*512/960
 sheet.style.width=w+'px';sheet.style.height=h+'px'
 sheet.style.marginTop=Math.max(0,(port.clientHeight-h)/2)+'px'
 sheet.style.fontSize=Math.max(10.5,Math.min(17,w*.023))+'px'
 port.scrollLeft=mapUI.cx*w-port.clientWidth/2;port.scrollTop=mapUI.cy*h-port.clientHeight/2
 port.onscroll=()=>{if(port.isConnected){
  mapUI.cx=port.clientWidth>=w ? .5:(port.scrollLeft+port.clientWidth/2)/w
  mapUI.cy=port.clientHeight>=h ? .5:(port.scrollTop+port.clientHeight/2)/h
 }}
}
function mountMap(){
 const active=tab===3&&!cal&&person<0&&mapUI.view===-1
 panel.className=active?'atlas':''
 if(active)sizeMap()
}
window.addEventListener?.('resize',sizeMap)
