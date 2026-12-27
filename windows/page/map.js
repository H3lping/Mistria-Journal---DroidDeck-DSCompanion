// Original illustrated guide. Positions use the drawing's coordinates, not game pixels.
const districts={"0": [[[0, 510, 252, "Your Farm"]], [[1, 485, 43], [8, 102, 188]]], "2": [[[2, 572, 285, "Beach"]], [[8, 510, 41]]], "3": [[[3, 386, 224, "Eastern Road"], [28, 711, 380, "Well"]], [[1, 95, 215], [5, 486, 44]]], "4": [[[4, 366, 249, "Narrows"], [10, 435, 126, "Mines"], [23, 681, 146, "Museum"]], [[6, 95, 169], [1, 854, 237], [7, 486, 46], [8, 451, 460]]], "5": [[[5, 480, 214, "Deep Woods"]], [[3, 484, 456]]], "6": [[[6, 496, 226, "W. Ruins"]], [[4, 852, 251]]], "7": [[[7, 478, 176, "Summit"]], [[4, 485, 461]]], "8": [[[8, 531, 300, "Sweetwater"]], [[4, 486, 48], [0, 845, 235], [2, 480, 458]]]}
const buildings={
 11:[0,510,121,'Farmhouse','Your home on the farm.'],
 12:[1,180,340,'Stables','In Mistria, west of the Inn.'],
 34:[2,773,207,'Lighthouse','On the grassy headland at the east end of the Beach.'],
 13:[2,410,137,'Tackle Shop','Terithia’s house at the Beach.'],
 14:[3,303,114,'Carpenter’s Shop','Landen’s house on Eastern Road. Both floors share this marker.'],
 15:[4,570,282,'Errol’s Cabin','In the Narrows, south of the Museum.'],
 20:[8,338,188,'Barn','The barn at Sweetwater Farm.'],
 25:[8,600,188,'Hayden’s Shop','Hayden’s house at Sweetwater Farm.']
}
for(const [key,[area,x,y,name]] of Object.entries(buildings)){
 if(area===1)town[key]=[x,y,name]
 else districts[area][0].push([+key,x,y,name])
}
const districtOf=k=>k==null?-1:buildings[k]?buildings[k][0]:town[k]?1:k===10||k===23?4:k===28?3:districts[k]?k:-1
const mapUI={area:-1,follow:true,town:false,zoom:1,cx:.5,cy:.5,view:-1,hour:null,friend:-1,search:-1}
const placeName=i=>(valley[i]||town[i]||buildings[i]?.slice(1))?.[2]||''
function hour(){
 const c=saved6()?.clock?.find(r=>r[0]==='clock')?.[1]
 return mapUI.hour??(minutes51()!=null?Math.floor(minutes51()/60):c>=0&&c<86400?Math.floor(c/3600):12)
}
function timeLabel(){if(mapUI.hour===null&&clock51())return clock51();return (hour()%12||12)+(hour()<12?'am':'pm')}
function estimate(p){
 const rules=routines[p[0].toLowerCase()]||[]
 for(const [seasons,week,blocks] of rules){
  if(seasons.length&&!seasons.includes(season())||week.length&&!week.includes(day()%7))continue
  const now=mapUI.hour===null&&minutes51()!=null?minutes51():hour()*60
  const b=blocks.find(([a,z])=>a<=now&&now<z)
  if(b)return b[2]===20?3:b[2]
 }
 return -1
}
function findButton(n){
 const i=people.findIndex(p=>p[0]===n),id=where6(people[i])
 return btn('Map · '+label6(people[i])+' · '+timeLabel()+' ›','locateFriend('+i+')','full')
}
function itemMap(i){
 return (areas[names[i]]||[]).map(k=>btn('Map · '+placeName(k)+' ›','locateItem('+i+','+k+')','full panel')).join('')
}
function resetView(){Object.assign(mapUI,{zoom:1,cx:.5,cy:.5,view:-1})}
function setDistrict(area,follow=false){
 if(mapUI.area!==area)resetView()
 Object.assign(mapUI,{area,town:area===1,follow})
}
function followMe(){
 mapUI.friend=mapUI.search=-1
 mapUI.hour=null
 resetView()
 setDistrict(districtOf(playerLive?liveArea:saved6()?.area),true)
}
function browseArea(area){
 resetView()
 setDistrict(area)
 draw(true)
}
function jump(k){
 resetView()
 setDistrict(districtOf(k))
 go(3,true)
}
function locateItem(i,k){
 mapUI.search=i;mapUI.friend=-1;jump(k)
}
function locateFriend(i){
 mapUI.friend=i;mapUI.search=-1;jump(where6(people[i]))
}
function worldId(k){return mapUI.area===-1?(buildings[k]?.[0]??(town[k]?1:k)):k}
function switchMap(){browseArea(mapUI.area===-1?1:-1)}
function adjustHour(dir){
 mapUI.hour=(hour()+dir+24)%24
 draw(true)
}
function openMap(id){mapUI.view=id;detail='';draw(true)}
function atlasPins(){
 if(mapUI.town)return town
 const region=districts[mapUI.area]
 return region?Object.fromEntries(region[0].map(([k,x,y,n])=>[k,[x,y,n]])):valley
}
function exitPins(){
 const exits=mapUI.town?[[4,83,270],[3,871,186],[0,480,409]]:districts[mapUI.area]?.[1]||[]
 return exits.map(([k,x,y])=>'<button class="exitPin" style="left:'+x/9.6+'%;top:'+y/5.12+'%" onclick="browseArea('+k+')"><span>'+(x<140?'‹ ':y<80?'↑ ':'')+(mapUI.town&&k===0?'Farm ↓':placeName(k))+(x>800?' ›':y>420?' ↓':'')+'</span></button>').join('')
}
function mapMenu(){
 const c=saved6()?.clock?.find(r=>r[0]==='clock')?.[1]
 return '<div class=mapline>'+btn('‹ Map','openMap(-1)')+btn('− 1h','adjustHour(-1)')+'<b>'+timeLabel()+'</b>'+btn('+ 1h','adjustHour(1)')+'</div>'+
 '<div class=mapnote>'+['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][day()%7]+' · '+(mapUI.hour!==null?'Manual hour':minutes51()!=null?'Live clock':c>=0&&c<86400?'Saved hour':'Default hour')+' · Saved area · '+(placeName(saved6()?.area)||'Unknown')+'</div>'+
 '<div class=mapline>'+btn('Reset hour','mapUI.hour=null;draw()')+btn('Clear focus','mapUI.friend=mapUI.search=-1;openMap(-1)')+'</div>'+
 '<p class=mapnote>Illustrated guide. Live readings show the reported room. Est. uses a fair-weather schedule. Manual hours use estimates.</p>'+
 (state.destination>=0?btn('⚑ '+placeName(state.destination)+' ›','openMap(state.destination)','full panel'):'')+
 '<h2>Find a villager</h2>'+people.map((p,i)=>btn('<div class=row><strong>'+p[0]+'</strong><small>'+label6(p)+'</small></div>','locateFriend('+i+')','full panel')).join('')
}
const tips={32:'Celine’s cottage and garden, east of the farm path.',33:'Woodcrafting station west of the central green.',0:'Seasonal crops and fruit trees.',1:'Open the town map for shops and services.',2:'Tackle Shop on the upper path, pier to the west and lighthouse to the east.',3:'Visit the carpenter and look for pond fish.',4:'Look north for the museum and west for the mines.',5:'Look for woodland forage and pond fish.',6:'Search for artifact spots west of the Narrows.',7:'Reached via the Narrows after repairing the stairs.',8:'Hayden’s farm and animal supplies.',9:'Explore the gardens near the Manor.',10:'Open the Museum for floor ranges and underground finds.',16:'Adeline and Eiland’s home.',17:'Sleeping Dragon Inn · food and social gatherings.',18:'Seeds and supplies for the farm.',19:'Forge tools and visit March and Olric.',21:'Visit Juniper and Dozy.',22:'Valen’s clinic.',23:'Donate missing items to Errol.',24:'Process ingredients here once repaired.',27:'Check the changing stock for hard-to-find items.',28:'Look for the well on the Eastern Road.'}
function mapDetails(id){
 const local=people.filter(p=>where6(p)===id||(mapUI.area===-1&&worldId(where6(p))===id))
 const targets=names.filter(x=>areas[x]?.includes(id)&&catalog[x][1].includes(season())&&!donations().includes(x))
 return '<div class=mapline>'+btn('‹ Map','openMap(-1)')+'<strong>'+((id===1&&mapUI.town)?town[1][2]:placeName(id))+'</strong>'+btn(state.destination===id?'Clear flag':'⚑ Pin','state.destination=state.destination==='+id+'?-1:'+id+';draw()',state.destination===id?'active':'')+'</div>'+
 '<p class=mapnote>'+(id===1&&mapUI.town?'The fountain is south of the Manor. Villagers reported outdoors may be anywhere in town.':buildings[id]?.[4]??tips[id])+'</p>'+
 (districtOf(id)!==mapUI.area&&districtOf(id)>=0?btn('Open '+placeName(districtOf(id))+' map','browseArea('+districtOf(id)+')','full panel'):'')+
 (id===23?btn('Ready to donate ›','go(2);expand(-2)','ready full panel'):'')+
 (id===10?btn('Browse museum sets ›','go(2)','full panel'):'')+
 (local.length?'<h2>Villagers here · '+timeLabel()+'</h2>'+local.map(friend).join(''):'')+
 (targets.length?'<h2>'+seasons[season()]+' · missing here</h2>'+targets.map(item).join(''):'')
}
function mapPage(){
 const m=mapUI
 if(m.follow&&m.view===-1&&m.friend<0&&m.search<0){
  const k=playerLive?liveArea:saved6()?.area
  if(k!=null&&districtOf(k)!==m.area)setDistrict(districtOf(k),true)
 }
 if(m.view===-2)return mapMenu()
 if(m.view>=0)return mapDetails(m.view)
 const p=people[m.friend],where=p?where6(p):-1,x=names[m.search]
 const following=m.follow&&liveArea!=null&&districtOf(liveArea)===m.area
 const title=following?placeName(liveArea):m.area===-1?'Valley':placeName(m.area)
 let focus=p?p[0]+' · '+label6(p):x?x+' · spots':title+' · Find'
 if(!p&&!x&&state.destination>=0)focus='⚑ '+placeName(state.destination)
 const pins=Object.entries(atlasPins()).map(([key,[a,b,name]])=>{
  const k=+key,goal=worldId(state.destination)===k,here=worldId(playerLive?liveArea:saved6()?.area)===k,who=p&&worldId(where)===k,spot=x&&areas[x]?.some(q=>worldId(q)===k)
  const occupants=people.filter(v=>loc6(v)!=null&&where6(v)>=0&&worldId(where6(v))===k).length
  return '<button class="'+(goal||spot||who?'target ':'')+(here?'saved':'')+'" style="left:'+a/9.6+'%;top:'+b/5.12+'%" onclick="'+(m.area===-1&&districtOf(k)>=0?'browseArea('+districtOf(k)+')':'openMap('+k+')')+'">'+(who?'<em class=who>'+(loc6(p)==null?'~ ':'')+p[0]+'</em>':here?'<em>'+(playerLive?'You':'Saved')+'</em>':'')+'<span>'+(goal?'⚑ ':spot?'◆ ':'')+name+(occupants?' · '+occupants:'')+'</span></button>'
 }).join('')
 return '<div class=maptools>'+btn(m.area!==-1?'Valley':'Town','switchMap()')+btn(focus,'openMap(-2)','focus')+(liveArea!=null?btn('Find me','returnToPlayer()','findMe'):'')+btn('−','zoomMap(-1)')+btn('+','zoomMap(1)')+btn('Fit','resetView();draw()')+'</div><div id=atlasPort><div id=sheet style="background-image:url('+(m.town?'town':districts[m.area]?'area'+m.area:'valley')+'.png)">'+pins+exitPins()+'</div></div>'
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
