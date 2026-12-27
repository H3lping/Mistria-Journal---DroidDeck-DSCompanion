const fs=require('fs'),assert=require('assert')
const script=fs.readFileSync('windows/mod/mistria_journal/gml/Journal.gml','utf8')
const src=script.split('// 0 missing')[0]+script.slice(script.indexOf('function mj64_key'),script.indexOf('function mj65_name'))+script.slice(script.indexOf('function mistria_journal_sample'),script.indexOf('function mistria_journal_sample')+script.slice(script.indexOf('function mistria_journal_sample')).indexOf('\n}')+2).replaceAll(' mod ',' % ')
const sim=new Function('name','i',`
const room=()=>name,asset_to_string=x=>x,string_lower=x=>x.toLowerCase(),string_pos=(q,x)=>x.indexOf(q)+1,string_delete=(x,i,n)=>x.slice(n),is_string=x=>typeof x==='string',floor=Math.floor,global={__mistria_journal:{tick:12*(1+i),epoch:0,mapped:0,total:0,masks:Array(30).fill(0)}},mj52_snapshot=()=>true,mj51_read=k=>k===0?910:0;
${src}
return mistria_journal_sample(null)`)
let seq=0
const frame=name=>({v:1,playing:1,px:100,py:80,seq:1e13+(++seq)*536870912+sim(name,seq)})
const keys=['farm','town','beach','eastern_road','narrows','deep_woods','western_ruins','summit','haydens_farm','gardens','mines_entry','player_home','stables','terithias_house','landens_house_f1','errols_bedroom','manor_house_entry','inn','general_store_store','blacksmith_store','haydens_barn','bathhouse','clinic_f1','museum_entry','mill','haydens_house',null,'balors_wagon','well',null,null,null,'celines_room','bell_tower']
const cases=[]
for(const [k,name] of keys.entries()){
 if(!name)continue
 const parent=k<=8?k:[10,23,15].includes(k)?4:[14,28].includes(k)?3:k===11?0:k===13?2:[20,25].includes(k)?8:1
 const outside=k===parent?(k===1?3:1):parent
 for(const [id,n] of [[outside,keys[outside]],[k,name],[outside,keys[outside]]])cases.push([id,frame('rm_'+n)])
}
const groups=JSON.parse(fs.readFileSync('windows/page/lab6.js','utf8').split('\n')[2].split('=')[1])
const aliases=[]
for(const [line,name,r] of script.slice(script.indexOf('function mj64_key'),script.indexOf('function mj65_name')).matchAll(/case "([^"]+)":(?=[^\n]*return (\d+);)/g)){
 const key=groups[+r-1]
 for(const prefix of ['','rm_','ROOM_'])aliases.push([key,frame(prefix+name)])
}
fs.writeFileSync('/tmp/cases619.json',JSON.stringify({cases,aliases}))
