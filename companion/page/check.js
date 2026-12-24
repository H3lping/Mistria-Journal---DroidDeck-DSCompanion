const files=['Maybe.toml','asset_packs.toml','audio/Master.meta.toml','audio/Streamed.meta.toml']
let running=false,results=[],statusText='Ready'
function report(){
 const dd=window.droiddeck,app=Number(dd?.info?.appId)||'Unknown'
 return '<div class=row><h2>Journal 0.5 P1 · '+innerWidth+' × '+innerHeight+'</h2>'+btn('Run check','scan()')+'</div><section><div class=row>Steam app <b>'+app+'</b></div><div class=row>File access <b>'+(!dd?'No bridge':dd.info?.gameFiles?'Enabled':dd.info?.gameFiles===false?'Disabled':'Unknown')+'</b></div></section><div class=row><strong>'+statusText+'</strong><small>Read only</small></div><section>'+files.map((file,i)=>'<div class=row><span>'+file+'</span><b>'+ (results[i]||'—')+'</b></div>').join('')+'</section><p class=dim>'+launchCheck+'</p><small>Follows the newest file across all farms.</small>'
}
async function scan(){
 if(running)return
 let dd=window.droiddeck
 results=[]
 if(!dd?.readGameFile)statusText='Bridge unavailable'
 else if(dd.info?.gameFiles===false)statusText='Permission off'
 else if(dd.info?.appId && Number(dd.info.appId)!==2142790)statusText='Wrong game'
 else {
 poll();probeRuntime();inspectLaunch();running=true;statusText='Checking…'
 if(tab===4&&!cal)draw()
 for(let file of files){
 let timer
 try{
 const bytes=await Promise.race([dd.readGameFile(file),new Promise((_,reject)=>{timer=setTimeout(()=>reject('timeout'),3500)})])
 const text=new TextDecoder().decode(bytes)
 results.push(/^\s*(?:#|\[|[\w.-]+\s*=)/m.test(text)&&!/^\s*</.test(text)?bytes.byteLength+' B':'Unknown')
 }catch(err){results.push(err==='timeout'?'Timeout':'Unreadable')}finally{clearTimeout(timer)}
 }
 statusText=results.filter(x=>x.endsWith(' B')).length+' / 4 readable'
 running=false
 }
 if(tab===4&&!cal)draw()
}
