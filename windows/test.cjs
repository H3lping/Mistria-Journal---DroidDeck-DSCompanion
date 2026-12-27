const fs=require('fs'),assert=require('assert'),vm=require('vm'),get=x=>fs.readFileSync(__dirname+'/page/'+x,'utf8')
let status,msg,expire
const panel={}, nodes={panel},ctx={innerWidth:538,innerHeight:405,window:{droiddeck:{info:{appId:2142790},onMessage:f=>msg=f,onStatus:f=>status=f}},document:{getElementById:id=>nodes[id]??={}},setInterval(){},setTimeout(f,t){if(t===4500)expire=f},clearTimeout(){expire=null},TextDecoder}
vm.createContext(ctx)
const run=s=>vm.runInContext(s,ctx)
for(let s of ['check','guide7','quests','lab6','live','sync','data','places','routes','map'])run(get(s+'.js'))
run(get('index.html').split('<script>')[1].split('</script>')[0])
for(let i of [0,1,2,4,3])run('go('+i+')')
assert(panel.innerHTML.includes('Waiting for game'))
console.log('PASS all tabs and diagnostics rendered with mocked DOM')
const frame=(seq,px=14,playing=1)=>msg(JSON.stringify({v:1,seq,playing,px,py:12}))
function label(text){assert.equal(nodes.livePosition.textContent,text);console.log('PASS',text)}
status('connected');frame(1);label('Location unavailable')
frame(2,33);frame(1,0);msg('bad');frame(3,'html');label('Location unavailable')
run('go(4)');assert(panel.innerHTML.includes('Live · X 33'))
status('waiting');frame(3);label('Waiting for game')
status('port_busy');label('Connection port busy')
status('connected');frame(1,0,0);label('No active player')
frame(2,80);label('Live · X 80 · Y 12')
expire();label('No recent position')
msg(JSON.stringify({kind:'save',mode:'fallback',data:{Status:'Save read',Slot:'game-123-456.sav',Clock:{date:1209600},Crops:['cabbage','potato'],Pockets:['ore_copper'],Chests:['perfect_copper_ore'],Full:true}}))
assert(run("snap.Date===14 && snap.Crops.length===2 && snap.bag.length===1 && snap.chest.length===1"))
assert(panel.innerHTML.includes('Spring 15') && panel.innerHTML.includes('Save reader only'))
console.log('PASS save fallback, calendar, inventory and donations')
status('waiting')
assert(run('snap===null'))
console.log('PASS stale save removed on disconnect')
const packed=(n,id,c,b)=>frame(1e9+n*32768+(id==null?0:id+1)+(c==null?0:32*(c+1))+(b?16384:0))
status('connected')
run('go(3)')
msg(JSON.stringify({kind:'save',mode:'active',data:{Status:'Save read',Slot:'game-13.sav',Area:0,Full:true,Crops:['cabbage'],Clock:{date:1209600}}}))
assert(panel.innerHTML.includes('<em>Saved'))
packed(1,23,1,true)
assert(panel.innerHTML.includes('<em>You')&&panel.innerHTML.includes('Find me'))
packed(2,17,2,false)
assert(run('mapUI.town && probeCount===2 && donations().length===1'))
run('returnToPlayer()')
assert(run('mapUI.town')&&panel.innerHTML.includes('<em>You'))
packed(1,23,1)
assert(run('liveArea===17'))
run('go(2)')
assert(panel.innerHTML.includes('2 flagged'))
run('go(4)')
packed(3,null)
assert(run('liveArea==null && probeCount==null'))
status('waiting');status('connected')
run('go(3)')
packed(1,0,0)
assert(run('liveArea===0&&probeCount===0'))
expire()
assert(run('liveArea==null&&!playerLive&&probeCount==null'))
packed(1000000,0,510,true)
assert(run('liveArea===0&&probeCount===510&&bagFound'))
for(let i=0;i<5;i++)run('go('+i+')')
console.log('PASS area, probe changes, Find me, manual browsing, unknown room, saved check isolation, reconnect, expiry, long session')
packed(1000001,30,54,true)
assert(run('liveArea===null&&probeCount===54&&bagFound&&liveText.includes("Room error")'))
packed(1000002,29)
assert(run('liveArea===null&&liveText.includes("Probe error")&&liveText.includes("X 14")'))
frame(1e9+1000003*32768+29,0,0)
assert(run('!playerLive&&liveText.includes("player read error")'))
console.log('PASS isolated failure labels')
status('waiting');status('connected');run('go(4)')
let seq5=0
function send5(k,v,a=0){frame(1e12+(++seq5)*4194304+1024*v+32*k+a+1)}
const code=get('../mod/mistria_journal/gml/Journal.gml').split('function mj51_read')[1].split('function mj52_index')[0].replaceAll('[$ ','[').replaceAll(' mod ',' % ')
const globalData={__clock:{time:58800},__museum_progress_data:Array.from({length:2400},(_,i)=>i<54),__ari:{},__item_data:Array(3000),__npc_database:{},__museum_data:{}}
const read=new Function('global','is_real','floor','is_array','array_length','return function '+code)(globalData,Number.isFinite,Math.floor,Array.isArray,a=>a.length)
for(let i=0;i<8;i++)send5(i,read(i))
for(const t of ['6/6','4:20 PM','54 flagged','3000 entries'])assert(nodes.detail6.innerHTML.includes(t),t)
assert(run('hour()===16&&probeCount===54&&!snap'))
run('mapUI.hour=8');assert(run('hour()===8'));run('mapUI.hour=null')
globalData.__museum_progress_data[500]=true
send5(1,read(1),1);assert(run('probeCount===55&&!snap&&trail5.join(",")==="0,1"'))
globalData.__clock.time=87000;send5(0,read(0),1);assert(run('clock51()==="12:10 AM"'))
globalData.__clock.time=-1;send5(0,read(0));assert(run('minutes51()===null'))
delete globalData.__museum_progress_data;send5(1,read(1));assert(run('probeCount===null'))
expire();assert(run('!samples5.size&&!trail5.length'))
send5(0,10);status('waiting');assert(run('!samples5.size'))
console.log('PASS simulated field reads, live clock, rollover, manual override, museum flags, stale data')
const script=get('../mod/mistria_journal/gml/Journal.gml')
const js=script.slice(script.indexOf('function mj52_index'),script.indexOf('function mistria_journal_tick')).replaceAll('[$ ','[').replaceAll(' mod ',' % ')
const g={__mistria_journal:{epoch:0,total:-1,mapped:-1,masks:Array(30).fill(0)},__museum_progress_data:Array(2733).fill(false),__item_data:Array(2733).fill(null)}
const emit=new Function('global','is_array','array_length','is_struct','is_string','array_create','floor','mj3_area','mj51_read',js+';return mistria_journal_sample')(g,Array.isArray,a=>a.length,a=>!!a,x=>typeof x==='string',(n,x)=>Array(n).fill(x),Math.floor,()=>1,i=>i===0?912:read(i))
let step=0
function cycle(drop=-1){
 for(let i=0;i<45;i++){
  g.__mistria_journal.tick=12*(++step)
  const packed=emit()
  assert(packed>=0&&packed<536870912)
  if(i!==drop)frame(1e13+step*536870912+packed)
 }
}
const keys=run('names.map(n=>catalog[n][0])')
keys.forEach((k,i)=>g.__item_data[2*i]={recipe_key:k})
for(let i=0;i<54;i++)g.__museum_progress_data[2*i]=true
status('connected');run('go(4);state.autoMuseum=true')
cycle(5);assert(run('live52===null'))
cycle();assert(run('live52.length===54&&donations()[53]===names[53]&&clock51()==="3:00 PM"'))
g.__museum_progress_data[816]=true
cycle();assert(run('live52.length===55&&donations().includes(names[408])'))
run('go(2)');assert(panel.innerHTML.includes('Live checklist'))
run('state.autoMuseum=false');assert(run('donations()===state.donated'))
run('state.autoMuseum=true;snap={Crops:["Apple"]};go(4)')
g.__item_data[816]={recipe_key:'unknown'}
cycle();assert(run('!live52&&mapped52===54&&donations()[0]==="Apple"'))
g.__item_data[816]={recipe_key:keys[0]}
cycle();assert(run('!live52'))
g.__item_data[816]={recipe_key:keys[408]}
g.__museum_progress_data.fill(true,0,0)
keys.forEach((_,i)=>g.__museum_progress_data[i*2]=true)
cycle();assert(run('live52.length===409'))
expire();assert(run('!live52&&donations()[0]==="Apple"'))
console.log('PASS 2733 item fixture, dropped block, 54 to 55, unknown, duplicate, manual, 409, fallback')
const src=script.slice(script.indexOf('function mj61_lookup_0'),script.indexOf('function mistria_journal_tick')).replaceAll('[$ ','[').replaceAll(' mod ',' % ')
const slots=[{item:{item_id:0}},{item:{item_id:1}},{item:{item_id:2}},{item:{item_id:3},members:{__buffer:Array(5).fill({})}},...Array(6).fill(null)]
const data={__npc_database:Array.from({length:34},(_,i)=>({id:i,location_position:{location_id:i===0?3:74},heart_level:()=>0,heart_points:72,gift_flag:true,known_gift_preferences:{inner:{}}})),__calendar:{day:()=>14,season:()=>0,year:()=>0},__item_data:['salmon','net_worn','fishing_rod_worn','trail_mix'].map(recipe_key=>({recipe_key})),__ari:{inventory:{slots:{__buffer:slots}},held_item:()=>slots[2].item},__save_manager:{save_path:'folder/game-1654338803-91188747.sav'}}
const lib=new Function('is_method','array_create','variable_struct_get_names','string_length','try_location_id_to_string','room','asset_to_string','string_lower','string_delete','global','is_array','array_length','is_struct','is_string','is_real','floor','string','string_pos','string_char_at',src+';return {extra:mj6_extra,code:mj6_code,item:mj6_item,send:mj6_send}')( x=>typeof x==='function',(n,x)=>Array(n).fill(x),x=>{if(x.fail67)throw Error("unsupported");return Object.keys(x)},x=>x.length,id=>data.lookup(id),()=>data.room,x=>x,s=>s.toLowerCase(),(s,i,n)=>s.slice(i-1+n),data,Array.isArray,a=>a.length,x=>x!=null&&typeof x==='object'&&!Array.isArray(x),x=>typeof x==='string',Number.isFinite,Math.floor,String,(a,b)=>b.indexOf(a)+1,(a,i)=>a.charAt(i-1))
data.__location_id__=Array(100).fill(null)
Object.assign(data.__location_id__,{3:'adelines_office',38:'inn',56:'player_home',74:'town',84:'rm_beach'})
const rt={half67:0,talk67:[-1,-1,-1],scan66:0,open_sweep:0,tick:0,bagpos:0,boxpos:0,box:0,sendplace:true,knownpos:0,lastbag:Array(64).fill(-1),sweep:0},sim=[]
function pass(n){
 for(let i=0;i<n;i++){
  const m={px:808,py:311,v:1,playing:1}
  rt.tick+=12
  lib.extra(m,rt)
  const k=step%45
  m.seq=1e13+(++step)*536870912+1+32*(k<8?k:k===8?8:10+(k-9)%30)+2048*([1080,64,1,2743,44,0,0,1,64,16383,16383,16383,4095][k]||0)
  assert(m.px>-1e7&&m.py<1e7&&Number.isSafeInteger(m.py))
  sim.push(m);msg(JSON.stringify(m))
 }
}
run('itemKeys6').forEach((k,i)=>assert.equal(lib.code(k),i+1))
status('waiting');status('connected');run('go(4);state.autoDate=true;mapUI.hour=null')
data.__npc_database[1].location_position=null
data.__npc_database[2].location_position.location_id=99
pass(165)
console.log(run('summary6()+supplies6()'))
assert(run('day()===14&&stream6.farm===1654338803&&stream6.friends.filter(Boolean).length===34'))
for(let x of ['Salmon','Worn Net','Worn Fishing Rod','Trail Mix ×5','No position</b><br><small>Balor','Room ID 99</b><br><small>Caldarus'])assert(run('supplies6()').includes(x),x)
assert(run('item6(stream6.held)==="Worn Fishing Rod"'))
assert(run('where6(people[0])===16&&label6(people[1]).includes("Est.")'))
assert(run('relationship6(0).includes("72 pts")'))
assert(run('stream6.changes.length===0'))
data.__chest_menu={};data.__item_data.push({recipe_key:'perfect_copper_ore'});slots[4]={item:{item_id:4}};pass(50)
assert(run('coverage61().includes("#5 · — → Perfect Copper Ore") && stream6.storage===1 && !stream6.boxes.has(63)'))
data.__chest_menu.chest_slots=[slots[4]];pass(50);assert(run('stream6.boxes.has(63)'));delete data.__chest_menu
data.__npc_database[1].location_position={location_id:38}
data.__npc_database[2].location_position.location_id=10
data.__chests={__buffer:[{location_id:56,slots:[slots[0]]}]};slots[0]=null;slots[3].item.stack_size=4
pass(75)
assert(run('stock("Salmon")==="Chest 1 · live"&&supplies6().includes("Trail Mix ×4")&&stream6.loc[1]===38'))
delete data.__chests;data.__ari.current_chest={slots:[{item:{item_id:3},count:8}]}
pass(40)
assert(run('stock("Trail Mix",false)&&supplies6().includes("Open chest")&&supplies6().includes("Trail Mix ×8")'))
delete data.__ari.current_chest;pass(65);assert(run('!stream6.boxes.has(63)'))
data.__npc_database[0].location_position.location_id=84
data.__location_id__[74]='general_store_store'
data.__inventories={}
pass(80)
assert(run('stream6.loc[0]===10&&stream6.loc[3]===33&&stream6.id84==="Beach"&&stream6.storage===32&&!stream6.boxes.has(63)'))
data.__location_id__[84]='unknown'
pass(48)
assert(run('stream6.loc[0]===null&&stream6.id84===null'))
data.__location_id__[74]=null
pass(48)
assert(run('stream6.raw[3]===74&&stream6.raw[0]===84&&stream6.loc[1]===38'))
delete data.__location_id__
pass(48)
assert(run('stream6.table===4&&stream6.loc.every(x=>x==null)'))
data.__npc_database.forEach((n,i)=>n.location_position.location_id=[7,9].includes(i)?84:i)
data.room='rm_farm'
pass(90)
assert(run('summary6().includes("34/34 IDs")&&stream6.raw[0]===0&&stream6.raw.filter(x=>x===84).length===2&&stream6.loc.every(x=>x==null)'))
assert(run('coverage61().includes("Room ID 84")&&label6(people[7]).includes("ID 84")'))
data.__ari.location_position={location_id:30}
pass(90)
assert(run('stream6.loc[30]===30&&item6(stream6.held)==="Worn Fishing Rod"'))
data.room='rm_town';data.__ari.location_position.location_id=84
pass(90)
assert(run('stream6.loc[7]===74&&stream6.loc[9]===74'))
data.room='rm_beach';pass(90)
assert(run('stream6.loc[7]===null&&stream6.loc[9]===null'))
delete data.__ari.location_position;data.room='rm_farm';pass(50)
data.room='rm_inn';data.__npc_database[1].location_position.location_id=40
data.__locations=[];data.__locations[20]={room_name:'rm_clinic_f1'}
data.lookup=id=>({40:'inn',84:'town'})[id]
pass(90)
assert(run('stream6.loc[1]===38&&stream6.loc[7]===74&&stream6.loc[20]===18&&stream6.raw[0]===0'))
delete data.lookup;delete data.__locations
pass(90)
assert(run('label6(people[1]).includes("Likely · Inn")&&where6(people[1])===17&&loc6(people[1])===null'))
run('match65(40,38)');assert(run('label6(people[1]).startsWith("Matched")'))
run('match65(40,-1)');assert(run('!stream6.manual.size'))
run('mapUI.hour=9');assert(run('!label6(people[1]).includes("ID 40")'));run('mapUI.hour=null')
// Live data with the successful name lookup and no numeric player ID.
const npc=data.__npc_database[0]
npc.daily={talked_to_today:false}
npc.relationship={is_dating_player:true,married_to_player:false}
npc.talk_flag=true
data.__locations=Array(90).fill(null);data.__locations[40]={inventories:[]}
data.__ari.farm_name='not forwarded'
data.lookup=id=>id===84?'town':'inn'
data.__active_menu={chest_inventory:{members:{__buffer:[{item:{item_id:3},count:5},null]}}}
delete data.__save_manager.save_path;data.__save_filename='game-1654338803-91188747.sav'
pass(200)
assert(run('stream6.loc.filter(x=>x!=null).length===34&&stream6.id84==="Mistria"'))
assert(run('relationship6(0).includes("Not spoken")&&relationship6(0).includes("Dating")&&!relationship6(0).includes("Married")'))
assert(run('stream6.farm===1654338803&&stream6.farmSource===2&&stream6.boxes.get(63).length===2&&supplies6().includes("Trail Mix ×5")'))
assert(run('coverage61().includes("talk_flag")&&coverage61().includes("farm_name")&&coverage61().includes("inventories")&&!coverage61().includes("not forwarded")'))
npc.daily.talked_to_today=true;npc.talk_flag=false;npc.relationship.married_to_player=true
data.__active_menu.chest_inventory={slots:[null,{item:{item_id:4},count:2}]}
pass(160)
assert(run('relationship6(0).includes("Talked today")&&relationship6(0).includes("Married")&&stream6.signalChange.includes("off")'))
assert(run('stream6.boxes.get(63)[0]===0&&item6(stream6.boxes.get(63)[1])==="Perfect Copper Ore ×2"'))
data.__active_menu.chest_inventory.slots[1]=null;pass(35)
assert(run('stream6.boxes.get(63)[1]===0'))
delete data.__active_menu;delete data.__locations;delete data.lookup
delete data.__save_filename;data.__save_manager.save_path='game-1654338803-91188747.sav'
pass(70)
assert(run('!stream6.boxes.has(63)'))
console.log('PASS nested relationships, conversation signal, same-size chest swap, slot removal, save filename, schema privacy and 34 direct names')
const hay=run('people.findIndex(p=>p[0]==="Hayden")')
const hayden=data.__npc_database[hay]
hayden.talk_flag=true;hayden.heart_points=28;hayden.gift_flag=true
data.__ui={active_menu:{chest_inventory:{slots:[{item:{item_id:0},count:1}]}}}
pass(160)
assert(run('relationship6('+hay+').includes("Talk available*")&&stream6.boxes.has(63)'))
hayden.talk_flag=false;pass(16)
assert(run('relationship6('+hay+').includes("Talked today*")&&relationship6('+hay+').includes("Gift available")&&coverage61().includes("Hayden")'))
npc.fail67=true;pass(200)
assert(run('coverage61().includes("Villager · Unavailable")&&coverage61().includes("farm_name")'))
delete npc.fail67
hayden.talk_flag=true;pass(16)
assert(run('talk67('+hay+')==="Talk available*"'))
delete hayden.talk_flag;delete data.__ui;pass(45)
assert(run('!talk67('+hay+')&&!stream6.boxes.has(63)'))
console.log('PASS Hayden on/off, independent gift flag, reset, missing signal and nested menu')
for(const n of data.__npc_database)Object.assign(n,{times_spoken_today:0,is_partner:()=>false,is_dating:()=>false,talk_flag:false})
data.__ari.has_spouse=()=>false
pass(210)
assert(run('coverage61().includes("Daily counter · 34/34 direct")&&coverage61().includes("Inventory · slots")&&coverage61().includes("Spouse flag · No")&&people.every((_,i)=>talk67(i)==="Talk available")'))
const reina=run('people.findIndex(p=>p[0]==="Reina")'),celine=run('people.findIndex(p=>p[0]==="Celine")')
data.__npc_database[celine].times_spoken_today=1
Object.assign(data.__npc_database[reina],{times_spoken_today:()=>2,talk_flag:true,is_dating:()=>true})
hayden.is_partner=true
pass(16)
assert(run('talk67('+reina+')==="Talked today"&&talk67('+celine+')==="Talked today"'))
pass(190)
assert(run('relationship6('+reina+').includes("Dating")&&relationship6('+hay+').includes("Partner")&&!relationship6('+hay+').includes("Married")'))
for(const n of data.__npc_database)n.times_spoken_today=0
pass(16)
assert(run('people.every((_,i)=>talk67(i)==="Talk available")'))
hayden.times_spoken_today=()=>{throw Error('missing')}
pass(16)
assert(run('talk67('+hay+')==="Talked today*"'))
console.log('PASS all 34 counters, direct vs inferred, Celine, Reina, reset, failing getter, spouse, dating, partner')
function daySave(n){
 msg(JSON.stringify({kind:'save',mode:'active',data:{Status:'Save read',Slot:'game-1654338803-autosave.sav',Clock:{date:n*86400},Crops:['cabbage'],Full:true}}))
}
delete hayden.times_spoken_today
hayden.gift_flag=false;hayden.talk_flag=false
pass(160);daySave(14)
assert(run('day()===14&&relationship6('+hay+').includes("Gifted today*")&&talk67('+hay+')==="Talked today*"'))
function dayChange(n){
 data.__calendar.day=()=>n
 for(let j=0;j<45&&run('stream6.date')!==n;j++)pass(1)
 assert(run('stream6.date==='+n+'&&day()==='+n+'&&!relationship6('+hay+').includes("Gifted today")&&!talk67('+hay+')'))
}
hayden.gift_flag=true;hayden.talk_flag=true
dayChange(15)
assert(run('saved6().Date===14'))
daySave(15);pass(155)
assert(run('day()===15&&saved6().Date===15&&relationship6('+hay+').includes("Gift available")&&talk67('+hay+')==="Talk available*"'))
daySave(16);assert(run('day()===15&&saved6().Date===16'))
dayChange(16);pass(155)
assert(run('day()===16&&saved6().Date===16&&talk67('+hay+')==="Talk available*"'))
console.log("PASS live day first, save first, stale daily flags cleared, fresh daily availability")
data.__save_manager.save_path='game-456-123.sav'
msg(JSON.stringify({kind:'save',mode:'active',data:{Status:'Save read',Slot:'game-1654338803-91188747.sav',Clock:{date:1209600},Crops:['cabbage'],Pockets:['tulip'],Full:true}}))
pass(70);assert(run('farmConflict6()&&!saved6()'))
expire();assert(run('stream6.loc.length===0&&!stream6.boxes.size'))
console.log('PASS catalog, net, rod, stacks, transfer, missing and recovered rooms, open chest, farm swap, expiry')
run("stream6.friends[0]=1<<20;stream6.signals[0]=1")
assert(run('relationship6(0).includes("Gifted today*")&&relationship6(0).includes("Talked today*")'))
run("stream6.friends[0]=2<<20;stream6.signals[0]=2")
assert(run('relationship6(0).includes("Gift available")&&relationship6(0).includes("Talk available*")'))
console.log('PASS inferred gift and talk changes')
const getArea=new Function("name",`
const room=()=>name,asset_to_string=x=>x,string_lower=x=>x.toLowerCase(),string_pos=(q,x)=>x.indexOf(q)+1,string_delete=(x,i,n)=>x.slice(n),is_string=x=>typeof x==='string';
${script.split('// 0 missing')[0]}
${script.slice(script.indexOf("function mj64_key"),script.indexOf("function mj65_name"))}
return mj3_area()-1
`)
status('waiting');status('connected');run('go(3);followMe()')
let counter=0
for(const [roomName,key,area] of [['eastern_road',3,3],['landens_house_f1',14,3],['landens_house_f2',14,3],['carpenter',14,3],['eastern_road',3,3],['player_home',11,0],['stables',12,1],['terithias_house',13,2],['errols_bedroom',15,4],['haydens_barn',20,8],['haydens_house',25,8],['inn',17,1]]){
 const id=getArea('rm_'+roomName)
 assert.equal(id,key)
 frame(1e13+536870912*(++counter)+id+1)
 assert(run('liveArea==='+key+'&&mapUI.area==='+area+'&&liveText.includes(placeName(liveArea))'))
}
assert.equal(getArea('rm_small_barn'),0)
console.log('PASS encoded building entry and exit')
status('waiting');status('connected')
data.__location_id__=Array(120).fill(null)
const interiors=['player_home','stables','terithias_house','landens_house_f1','errols_bedroom','haydens_barn','haydens_house']
interiors.forEach((name,i)=>{data.__location_id__[i]=name;data.__npc_database[i].location_position={location_id:i}})
pass(95)
for(const [i,key] of [11,12,13,14,15,20,25].entries()){
 assert.equal(run('where6(people['+i+'])'),key)
 assert(run('mapDetails('+key+').includes(people['+i+'][0])'))
}
console.log('PASS all building occupants')
const net={members:{__buffer:[{item:{item_id:'net_worn'}}],__size:1}}
const rod={items:[{prototype:{recipe_key:'fishing_rod_copper'}}]}
assert.equal(lib.item({members:{__buffer:[{item_id:1}],__size:0}}),0)
assert.equal(lib.item({item:null}),0)
assert.equal(lib.item({item:{item_id:1}})%4096,lib.code('net_worn'))
slots.fill(null);slots[1]=net;slots[2]=rod
status('waiting');status('connected');run('go(4)')
pass(4)
assert(run('supplies6().includes("Reading")'))
pass(110)
assert(run('supplies6().includes("#2 Worn Net")&&supplies6().includes("#3 Copper Fishing Rod")&&!supplies6().includes("Reading")'))
slots[1]=null;data.__ari.current_chest={slots:[net]}
pass(90)
assert(run('stream6.boxes.get(-1)[1]===0&&stream6.boxes.get(-1)[2]>0&&stream6.boxes.get(63)[0]>0'))
console.log('PASS nested tools in sparse pockets, then transfer to chest')
run("go(5)")
let active7={reach_copper_star_town_rank:{current_stage:0},request_for_caterpillar:{current_stage:1}}
data.__quest_log={active:{keys:()=>Object.keys(active7),get:k=>active7[k]}}
rt.qerror7=0
pass(45)
assert(run("q7.count===2&&q7.rows[1].id===89"))
assert(panel.innerHTML.includes('Copper Star')&&panel.innerHTML.includes('Caterpillar'))
run('q7.selection=89;draw()')
assert(panel.innerHTML.includes('Hemlock')&&panel.innerHTML.includes('Caterpillar ×1'))
active7.request_for_caterpillar.current_stage=2
pass(44);assert(run("q7.rows[1].step===2"))
delete active7.request_for_caterpillar;pass(44);assert(!panel.innerHTML.includes('Caterpillar'))
active7={};pass(44);assert(panel.innerHTML.includes('No active quests'))
active7={unknown:{},quest_no_match:{},reach_copper_star_town_rank:{}}
pass(64);assert(run('q7.rows.filter(Boolean).length===3'))
data.__quest_log={};pass(44);assert(panel.innerHTML.includes('unavailable'))
status('disconnected');assert(run('q7.count===null'))
console.log('PASS active list, progress, completion, empty, missing, unknown, disconnect')
run('reset6();snap=null')
for(let i=1;i<=283;i++){
 run('q7.rows=[{id:'+i+',key:'+i+',step:0}];q7.count=1;go(5)')
 assert(!panel.innerHTML.includes("See the game"),i)
 const keys=run('story7['+i+']?.[1]?.split(" ").filter(Boolean).map(x=>x.split(":")[0])||guide7['+i+'][2].map(x=>x[0])')
 for(let k of keys)assert(run('itemKeys6.includes('+JSON.stringify(k)+')'),k)
 if(keys.length){
 run('stream6.boxes.set(-1,'+JSON.stringify(keys)+'.map(k=>itemKeys6.indexOf(k)+1+1001*4096))')
 assert(run('supplies7('+i+').badge.includes("In pockets")'),i)
 }
}
run(`reset6();const put7=(key,n)=>itemKeys6.indexOf(key)+1+4096*(n+1)
stream6.boxes.set(-1,Array(19).fill(0).concat(put7("caterpillar",1)))`)
assert(run('supplies7(89).badge.includes("In pockets")'))
run('stream6.boxes.set(-1,[put7("basic_wood",40)]);stream6.boxes.set(0,[put7("basic_wood",20),put7("ore_stone",59)]);stream6.rooms.set(0,"Farmhouse")')
assert(run('supplies7(34).badge.includes("Partial")&&supplies7(34).body.includes("Farmhouse")'))
run('stream6.boxes.set(1,[put7("ore_stone",1)])')
assert(run('supplies7(34).badge.includes("Collect")'))
run('stream6.boxes.clear();stream6.farm=1;snap={Status:"Save read",Slot:"game-1.sav",chest:["caterpillar"]}')
assert(run('supplies7(89).badge.includes("last save")'))
run('stream6.farm=2')
assert(!run('supplies7(89).badge.includes("last save")'))
run('stream6.boxes.set(63,[put7("caterpillar",1)])')
assert(run('supplies7(89).badge.includes("Collect")'))
console.log("PASS 283 quest pages, material IDs, full pockets, partial, split chests, open chest, mismatched farm")
run('reset6();stream6.boxes.set(-1,[put7("turnip",6)]);stream6.boxes.set(0,[put7("carrot",4)])')
assert(run('supplies7(39).badge.includes("Collect")&&supplies7(39).body.includes("Turnip ×6")'))
console.log("PASS crops in mixed stacks")
const saved74={"Status": "Save read", "Slot": "game-174.sav", "Date": null, "Crops": [], "Area": null, "Scan": {"tagged": 0, "groups": 1, "slots": 0}, "Pockets": ["hay"], "Chests": ["breath_of_spring", "hay"], "Full": true, "QuestBag": {"hay": 2}, "QuestChest": {"hay": 6, "breath_of_spring": 18}, "Clock": {}}
run('reset6();stream6.farm=174;receive('+JSON.stringify(JSON.stringify(saved74))+');const hay74=guide7.findIndex(r=>r?.[6]==="request_for_hay")')
assert(run('supplies7(hay74).body.includes("Chest · last save ×6")&&supplies7(51).body.includes("Chest · last save ×18")'))
run('stream6.boxes.set(63,[put7("hay",6),put7("breath_of_spring",18)])')
assert(run('supplies7(hay74).badge.includes("Collect")&&!supplies7(hay74).body.includes("last save")&&supplies7(51).body.includes("Found ×18")'))
console.log('PASS Hay and Breath of Spring from rebuilt save reader plus live override')
run('stream6.boxes.clear();snap.qChest={}')
assert(run('supplies7(hay74).badge.includes("✓ Chest")&&supplies7(51).badge.includes("✓ Chest")'))
run('snap.chest=["chicken_egg","tulip"];snap.qChest={chicken_egg:12}')
assert(run('stock("Chicken Egg").includes("Chest")&&supplies7(40).body.includes("Chest · last save ×12")'))
run('snap.chest=["hay"];snap.qChest={hay:3}')
assert(run('supplies7(hay74).body.includes("3 of 5")&&!supplies7(hay74).body.includes("Enough")'))
console.log('PASS same saved item aliases for Villagers and Quests, unknown counts and partial stacks')
