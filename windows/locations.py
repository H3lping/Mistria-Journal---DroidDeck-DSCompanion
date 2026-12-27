from pathlib import Path
import json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=__import__('os').getenv('CHROME'),args=['--disable-gpu'])
 data=json.load(open('/tmp/cases619.json'))
 for size in [(405,350),(538,405),(720,540)]:
  w=b.new_page(viewport=dict(zip(['width','height'],size)))
  errors=[]
  w.on('pageerror',lambda e:errors.append(str(e)))
  w.add_init_script('window.droiddeck={info:{appId:2142790},onMessage:f=>window.msg=f,onStatus:f=>window.stat=f}')
  w.goto(Path('windows/page/index.html').resolve().as_uri())
  w.evaluate("stat('connected');go(3);followMe()")
  results=w.evaluate("""({cases,aliases})=>{
   const keys=new Set([...Object.keys(town),...Object.keys(valley),...Object.keys(buildings)].map(Number))
   keys.delete(34) // lighthouse is a landmark, not a live room
   const missed=[],hits=new Set()
   for(const [id,f] of cases){
    msg(JSON.stringify(f))
    const pin=document.querySelector('#sheet .saved')
    if(liveArea!==id||mapUI.area!==districtOf(id)||!pin||pin.getAttribute('onclick')!=='openMap('+id+')'||pin.querySelector('em')?.innerText!=='You') {missed.push([id,liveArea,'marker']);continue}
    const r=pin.querySelector('span').getBoundingClientRect()
    if(!pin.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))missed.push([id,'touch'])
    pin.click()
    if(mapUI.view!==id||panel.innerText.includes('undefined'))missed.push([id,'details'])
    openMap(-1)
    hits.add(id)
   }
   for(const [id,f] of aliases){
    msg(JSON.stringify(f))
    if((liveArea??-1)!==id)missed.push([id,liveArea,f.seq])
   }
   return [keys.size,hits.size,[...keys].filter(k=>!hits.has(k)),missed.slice(0,6),aliases.length,aliases.filter(([i])=>i<0).length]
  }""",data)
  print(size,results,flush=True)
  assert results[0]==results[1] and not results[2] and not results[3] and not errors
  w.evaluate("updateLive('Live · Beach','Live link',true,2);followMe();go(3,true)")
  w.locator('button[onclick="openMap(34)"]').click(timeout=1800)
  assert w.evaluate('mapUI.view===34&&panel.innerText.includes("Lighthouse")')
  w.get_by_text('⚑ Pin',exact=True).click(timeout=1600)
  w.evaluate('openMap(-1)')
  assert w.evaluate('document.querySelector("#sheet .target").innerText.includes("Lighthouse")&&document.querySelector("#sheet .saved").innerText.includes("Beach")')
  assert not errors
  w.close()
 b.close()
