let q7
function reset7(){q7={rev:-1,rows:[],count:null,err:0,selection:0}}
function read7(tag,v){
 if(tag===135){
  const change=q7.err!==v
  reset7();q7.err=v
  return change
 }
 const n=v%32,i=Math.floor(v/32)%32
 if(v>=2**38||i%2||i>=Math.max(1,n))return false
 const group=[]
 for(let k=0;k<2&&i+k<n;k++){
  const bits=Math.floor(v/2**(10+14*k))%16384,id=bits%512
  if(!guide7[id]&&id!==511)return false
  group.push([id,Math.floor(bits/512)-1])
 }
 let change=q7.rev!==tag||q7.count!==n
 if(change){const keep=q7.selection,prior=q7.rows.find(r=>r?.key===keep)||q7.prior;reset7();q7.prior=prior;q7.rev=tag;q7.count=n;q7.selection=keep}
 group.forEach(([id,step],j)=>{
  if(q7.rows[i+j]?.id!==id||q7.rows[i+j]?.step!==step)change=true
  q7.rows[i+j]={id,step,key:id===511?1000+i+j:id}
 })
 return change
}
const esc7=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const nice7=s=>esc7(s.replaceAll('_',' ').replace(/\b\w/g,a=>a.toUpperCase()))
function item7(id){return esc7(itemNames6[itemKeys6.indexOf(id)]||id.replaceAll('_',' ').replace(/\b\w/g,a=>a.toUpperCase()))}
// Inline guide totals are separate from progress on the active farm.
const story7={
1:['Talk to Luc about apiaries and terrariums.'],
2:['Forge the offerings for the Dragonsworn Tablet.','dragon_forged_fang dragon_forged_horn dragon_forged_core dragon_forged_powder'],
3:['Bring the offerings to the Fire Seal.','faceted_rock_gem rockroot ore_emerald sealing_scroll'],
4:['Take the four offerings to the Ruins Seal.','breath_of_fire smoke_moth firesail_fish obsidian'],
5:['Finish the museum collections. Check Museum for outstanding donations.'],
6:['Bring March the ore.','ore_copper:3'],
7:['Meet Ryis for a crafting lesson.'],
8:['Use the cauldron in the Void Seal room.','void_stone:5 void_powder:5 void_herb:5 void_pearl:5'],
9:['Follow up with Balor about the Sealing Scroll.'],
10:['Speak to Olric about getting a pickaxe.'],
11:['Explore the Priestess Quarters, light the forge and inspect the library. Offer the flowers, grow the Seed of Balance and unlock the door.','temple_flower marigold'],
12:['Recover Hayden’s weathervane and return it to him.','haydens_weathervane'],
13:['Visit Reina at the Inn on Friday after 6 PM.'],
14:['Ask Balor, Juniper and Dell for gossip, then report back to Elsie.'],
15:['Introduce yourself to 22 townsfolk, then speak with Adeline.'],
16:['Meet the Saturday Market vendors and return to Nora.'],
17:['Meet Josephine at the Inn for cooking class.'],
18:['Ask Adeline about the lost and found.'],
19:['Meet Stillwell and Zorel at the Saturday Market, then speak with Nora.'],
20:['Visit Errol at the Museum to discuss donations.'],
21:['When Balor contacts you, visit his room. Leave these materials by his wagon.','ore_ruby:10 ore_sapphire:10 ore_emerald:10 silver_ingot:10'],
31:['Deposit at Hayden’s barn. Bring Adeline 4,000t.','basic_wood:400 ore_stone:500 iron_ingot:8'],
32:['Deposit near Terithia’s house. Bring Terithia 1,000t.','fiber:50 basic_wood:300 ore_stone:150'],
33:['Meet Zorel, Adeline and Landen at the Bell Tower. Deposit materials there and speak with Adeline.','refined_stone:20 hard_wood:30 dragon_forged_fang dragon_forged_core'],
34:['Deposit by the Eastern Road bridge, then talk to Adeline.','basic_wood:60 ore_stone:60'],
35:['Deposit at the General Store. Bring Adeline 3,000t.','ore_stone:500 basic_wood:300 copper_ingot:5 iron_ingot:5'],
36:['Deposit at the Inn. Bring Adeline 6,000t.','silver_ingot:10 ore_stone:500 glass:25 basic_wood:600 peat:10'],
37:['Deposit at the Mill. Bring Adeline 1,000t.','basic_wood:150 copper_ingot:2 ore_stone:200'],
38:['Meet Adeline outside the Manor House.'],
39:['Ship 10 crops, then speak to Adeline.'],
40:['Deposit at the Inn and report back to Adeline.','egg:12 cheese:10'],
41:['Meet Luc to learn how to catch bugs.'],
42:['Deliver a lilac to Juniper.','lilac'],
43:['Meet Adeline at the Mines. Deposit supplies there and bring her 5,000t.','basic_wood:200 ore_stone:400 sap:20'],
44:['Visit Hayden at his home west of your farm.'],
45:['Attend the Animal Festival in town.','','Winter 10'],
46:['Inspect the tablet on floor 100. See the eight-heart events for Juniper and Eiland, speak with Juniper and read the tablet.'],
47:['Bring the offerings to the Earth Seal.','coral_mantis ore_sapphire archerfish cave_kelp'],
48:['Show Juniper the markings from floor 60.'],
49:['Gather Queen Berries before the Harvest Festival in town.','','Fall 10'],
50:['Head to the Summit after 8 PM for the Shooting Star Festival.','','Summer 28'],
51:['Collect Breath of Spring before the Spring Festival in town.','','Spring 17'],
52:['Bring the offerings to the Water Seal.','stone_loach upper_mines_mushroom ore_ruby lantern_moth'],
53:['Meet Eiland at the Museum about reopening the Mines.'],
54:['Meet Errol and Eiland at the Mines entrance.'],
55:['Deposit at the Carpenter’s Shop, then speak to Adeline.','crystal:30 glass:100 obsidian:30 refined_stone:100'],
56:['Deposit at the Manor House and report to Adeline.','crystal:20 gold_ingot:8 hard_wood:100 obsidian:20 refined_stone:50'],
57:['Meet Nora and Adeline at the Manor House. Deposit west of the Blacksmith and return to Adeline.','voidite:50 refined_stone:20 mistril_ingot:5 monster_core:10']
}
const crops7=["apple", "beet", "broccoli", "cabbage", "carrot", "cauliflower", "celosia", "cherry", "chili_pepper", "chrysanthemum", "corn", "cranberry", "cucumber", "daikon_radish", "lemon", "onion", "orange", "peach", "pear", "peas", "pomegranate", "potato", "pumpkin", "rice_stalk", "snow_peas", "strawberry", "sugar_cane", "sunflower", "sweet_potato", "tea", "tomato", "turnip", "watermelon", "wheat"]
function supplies7(id){
 const shipping=id===39,collect=id===49||id===51
 const group=shipping?crops7:id===49?['queen_berry']:id===51?['breath_of_spring']:null
 const spec=story7[id]?.[1]
 const items=group?[[group[0],shipping?10:1]]:spec?spec.split(' ').map(s=>{const [k,n]=s.split(':');return [k,Number(n||1)]}):guide7[id]?.[2]||[]
 if(!items.length)return null
 const save=saved6(),pockets=stream6.boxes.get(-1)
 const complete=pockets?.length>0&&pockets.filter(x=>x!=null&&x%4096!==4095).length===pockets.length
 const rows=items.map(([key,n])=>{
  // Match the same save names as Villagers, retaining the canonical quest ID.
  const alternatives=(group||[key]).map(k=>supplyKeys(itemNames6[itemKeys6.indexOf(k)]||k,k))
  const codes=new Set(alternatives.flat().map(k=>itemKeys6.indexOf(k)+1).filter(Boolean)),lines=[]
  let held=0,total=0,hint=false,unknown=false
  for(const [box,slots] of stream6.boxes){
   if(!codes.size||box===63&&[...stream6.boxes.keys()].some(i=>i>=0&&i<63))continue
   let qty=0,partial=false
   const parts=new Map()
   for(const x of slots)if(codes.has(x%4096)){
    const token=itemKeys6[x%4096-1]
    const amount=Math.floor(x/4096)-1
    if(amount<1)partial=true
    qty+=Math.max(1,amount);parts.set(token,(parts.get(token)||0)+Math.max(1,amount))
   }
   if(!qty)continue
   unknown||=partial
   total+=qty
   if(box<0)held=qty
   const room=stream6.rooms.get(box)
   const label=box<0?'Pockets':box===63?'Open chest':'Chest '+(box+1)+(room?' · '+esc7(room):'')
   lines.push(label+' ×'+qty+(partial?'+':''))
   if(shipping)lines.push([...parts].map(([k,v])=>item7(k)+' ×'+v).join(' · '))
  }
  if(!held)lines.unshift(complete?'Pockets ×0':'Pockets unconfirmed')
  let chestHint=false,savedQty=0,savedUnknown=false
  if(save&&total<n){
   function last(list,counts,name){
    const hits=alternatives.map(ids=>ids.find(k=>list?.includes(k))).filter(Boolean)
    if(!hits.length)return false
    hint=true
    const qty=hits.reduce((v,k)=>v+(counts?.[k]||0),0)
    savedQty=qty
    savedUnknown=hits.some(k=>!counts?.[k])
    lines.push('✓ '+name+' · last save'+(qty?' ×'+qty+(hits.some(k=>!counts?.[k])?'+':''):' · quantity unknown'))
    if(shipping)lines.push(hits.map(item7).join(' · '))
    return true
   }
   if(!complete&&!held)last(save.bag,save.qBag,'Pockets')
   if(total===held||total<n)chestHint=last(save.chest,save.qChest,'Chest')
   if(hint&&!stream6.farm)lines.push('Saved farm unverified')
  }
  const savedSource=chestHint?'Chest':'Pockets'
  const savedLabel='✓ '+savedSource+' · last save'
  const status=collect&&total?'Found ×'+total+(unknown?'+':''):
   held>=n?'✓ In pockets':total>=n?'Collect ×'+(n-held):
   hint?(savedUnknown&&!savedQty?'Item found · count unavailable':
    savedQty>=n?(collect?'Found in storage':'Enough in last save'):
    'Last save · '+savedQty+(savedUnknown?'+':'')+' of '+n):
   unknown?'Quantity incomplete':total?(n-total)+' still unconfirmed':
   !stream6.boxes.has(63)&&!save?.chest?'Chest data unavailable':'No match in scanned slots'
  const label=hint?savedLabel+(savedQty?' ×'+savedQty+(savedUnknown?'+':''):''):''
  const color=total>=n||hint?'qok':'qwarn'
  const html='<div class=qneed>'+(shipping?'Crops ×10':item7(key)+(collect?'':' ×'+n))+'<small>'+lines.join('<br>')+'</small><small class="'+color+'">'+status+'</small></div>'
  return {held:held>=n,enough:total>=n,hint,chestHint,label,found:total>0,html}
 })
 const packed=rows.every(r=>r.held),enough=rows.every(r=>r.enough),hint=rows.some(r=>r.hint)
 const label=collect&&enough?'Found in stock':packed?'✓ In pockets':enough?'Collect from chest':
  hint&&rows.length===1?rows[0].label:hint?'Saved items found':rows.some(r=>r.found)?'Partial stock':'No verified stock'
 return {badge:'<small class="'+(enough||hint?'qok':'qwarn')+'">'+label+'</small>',body:rows.map(r=>r.html).join('')+(hint?'<p>Saved counts can change during play.</p>':'')+(!enough&&!hint?'<p>Chest coverage may be partial.</p>':'')+(shipping?'<p>Stock only. Ship crops to advance the quest. Already shipped crops are excluded.</p>':'')+(spec?'<p>Full material list. Prior deposits and payment are excluded from this check.</p>':'')}
}
function questPage7(){
 const rows=q7.rows.filter(Boolean),count=q7.count
 const head='<div class=qhead><strong>Active quests</strong><small>'+(count===null?'':('Live · '+rows.length+(rows.length!==count?' of '+count:'')))+'</small></div>'
 if(count===null)return head+'<section><b>'+(q7.err?'Quest log unavailable · Q'+q7.err:playerLive?'Reading quest log…':'Waiting for a live game')+'</b><p>Load a farm to see active quests and requests.</p></section>'
 if(!count)return head+'<section>No active quests or requests.</section>'
 rows.sort((a,b)=> (guide7[a.id]?.[0]||"").localeCompare(guide7[b.id]?.[0]||"","en"))
 if(q7.selection&&rows.length<count&&!rows.some(r=>r.key===q7.selection)&&q7.prior?.key===q7.selection)rows.push(q7.prior)
 const pick=rows.find(r=>r.key===q7.selection)||rows[0]
 if(rows.length===count&&!rows.includes(q7.prior))q7.prior=null
 const title=r=>guide7[r.id]?.[0]||'Unidentified quest '+(r.key-999)
 const stock=new Map(rows.map(r=>[r.key,supplies7(r.id)]))
 const section=(name,subset)=>subset.length?'<h3>'+name+' · '+subset.length+'</h3>'+subset.map(r=>btn('<span>'+esc7(title(r))+'</span>'+(stock.get(r.key)?.badge||''),'q7.selection='+r.key+';draw()',pick===r?'qchosen':'')).join(''):''
 let menu=section('Story quests',rows.filter(r=>r.id<=57))+section('Requests',rows.filter(r=>r.id>57&&r.id!==511))+section('Other',rows.filter(r=>r.id===511))
 const [name,npc,items,renown,gold,rewards,key]=guide7[pick.id]||[null,null,[],null,null,[],'']
 const who=people.findIndex(p=>p[0].toLowerCase()===npc)
 const prizes=[renown&&renown+' renown',gold&&gold+' tesserae',...rewards.map(item7)].filter(Boolean)
 let detail='<strong>'+esc7(title(pick))+'</strong>'
 if(npc)detail+=who>=0?btn(nice7(npc)+' ›','go(1);person='+who+';draw(true)','qwho'):'<p>'+nice7(npc)+'</p>'
 const rank=key.match(/^reach_(.+)_star_town_rank$/)
 const food=key==='replenishing_mistrias_food_reserves_1'
 let objective=''
 if(food && (pick.step===0||pick.step===1)){
  objective='<div class="'+(pick.step===1?'qdone':'')+'">'+(pick.step===1?'✓ ':'')+'Meet Adeline at the Manor House.</div><div class=qstep>Ship <b>10 crops</b>, then speak to Adeline.</div>'
 }else if(rank) objective='Earn '+nice7(rank[1])+' Star by completing requests, donating to the Museum and shipping items for Tesserae.'
 else if(story7[pick.id])objective=story7[pick.id][0]
 else if(items.length) objective=npc?'Bring to '+nice7(npc)+'.':'Gather the requested items.'
 else objective='See the game journal for the next task.'
 if(pick.step>0&&!(food&&pick.step===1))detail+='<small class=qok>'+pick.step+' stage'+(pick.step===1?'':'s')+' finished · live</small>'
 detail+='<h3>Objective</h3>'+objective
 if(story7[pick.id]?.[2])detail+='<p class=qwarn>Festival · '+story7[pick.id][2]+'</p>'
 if(stock.get(pick.key))detail+='<h3>Items</h3>'+stock.get(pick.key).body
 if(prizes.length)detail+='<h3>Rewards</h3>'+prizes.join(' · ')
 detail+='<p class=dim>Guide details · Live quest status</p>'
 return head+'<div class=qsplit><div id=questlist7>'+menu+'</div><div id=qdetail7 data-quest="'+pick.key+'" class=qdetail>'+detail+'</div></div>'
}
