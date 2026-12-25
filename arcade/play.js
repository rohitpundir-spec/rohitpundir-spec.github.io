(()=>{
const $=s=>document.querySelector(s), race=document.body.className==='race',T=window.THREE
let gl
try{gl=new T.WebGLRenderer({antialias:true,alpha:true})}catch{
 $('#help').textContent='This game needs WebGL. Try a browser with hardware acceleration enabled.'
 $('#go').hidden=true;return
}
document.body.prepend(gl.domElement)
const scene=new T.Scene(),cam=new T.PerspectiveCamera(58,1,.1,180),sky=document.createElement('canvas')
sky.width=1024;sky.height=1024
const c=sky.getContext('2d'),g=c.createLinearGradient(0,0,0,1024)
;(race?['#070925','#371964','#f94e91','#251547']:['#343aa0','#ee7798','#ffbd78','#8c68aa']).forEach((v,i)=>g.addColorStop([0,.27,.51,1][i],v))
c.fillStyle=g;c.fillRect(0,0,1024,1024)
for(let i=0;i<450;i++){c.fillStyle='#ffffff99';c.fillRect(Math.random()*1024,Math.random()*370,2,2)}
scene.background=new T.CanvasTexture(sky);scene.background.colorSpace=T.SRGBColorSpace
scene.fog=new T.FogExp2(race?0x743778:0xf39a98,.018)
scene.add(new T.HemisphereLight(0xfffaff,0x7a77bc,2))
const sun=new T.DirectionalLight(0xffdda8,2);sun.position.set(6,10,3);scene.add(sun)
const cube=new T.BoxGeometry(),orb=new T.SphereGeometry(1,24,16),mats={}
function mesh(parent,color,x,y,z,w,h,d,geo=cube,lit=true){
 const key=color+':'+lit
 const m=new T.Mesh(geo,mats[key]??=lit?new T.MeshLambertMaterial({color}):new T.MeshBasicMaterial({color}))
 m.scale.set(w,h,d);m.position.set(x,y,z);parent.add(m);return m
}
const glow=(p,col,x,y,z,w,h,d)=>mesh(p,col,x,y,z,w,h,d,cube,false)
const group=()=>{let p=new T.Group();scene.add(p);return p}
const disk=mesh(scene,0xffde95,0,14,-78,10,10,10,orb,false);disk.material.fog=false
const city=group(),buildings=[]
for(let i=0;i<68;i++){
 const side=i%2?1:-1,x=side*(9+Math.random()*22),z=8-i*1.58,y=Math.random()*20-6
 const p=new T.Group();city.add(p);p.position.set(x,y,z);buildings.push(p)
 mesh(p,race?0x151333:0x55437f,0,-20,0,4,40,5)
 glow(p,i%3?0xff86bb:0x61eaff,0,0,0,4.05,.13,5.05)
 for(let j=0;j<6;j++)glow(p,j%2?0xffc784:0x999bff,0,-1-j*1.75,2.51,2.9,.23,.03)
}
// Batch the skyline by material. Each building wraps independently.
const batches=new Map()
for(const p of buildings)for(const part of p.children){
 if(!batches.has(part.material))batches.set(part.material,[])
 batches.get(part.material).push(part)
}
city.visible=false
const skyline=[...batches].map(([material,parts])=>{
 const batch=new T.InstancedMesh(cube,material,parts.length)
 batch.frustumCulled=false
 scene.add(batch)
 return {batch,parts}
})
function syncCity(){
 city.updateMatrixWorld()
 for(const {batch,parts} of skyline){
  parts.forEach((part,i)=>batch.setMatrixAt(i,part.matrixWorld))
  batch.instanceMatrix.needsUpdate=true
 }
}
const lanes=[-3,0,3],pieces=[],cars=[],hero=group(),dark=0x10132b
function car(p,col){
 mesh(p,dark,0,.31,0,1.85,.38,3.6)
 mesh(p,col,0,.62,0,1.95,.5,3.72)
 mesh(p,0x1b203e,0,1,0,1.62,.52,2.12)
 mesh(p,col,0,1.28,0,1.66,.09,1.7)
 for(const s of [-1,1]){
  glow(p,0xff2857,s*.55,.68,1.87,.72,.18,.06)
  glow(p,0xffffff,s*.62,.65,-1.87,.54,.16,.06)
  for(const t of [-1,1])mesh(p,0x0a0c19,s*.94,.34,t*1.18,.22,.66,.71)
 }
 mesh(p,dark,0,1,1.65,2,.12,.34)
}
const gemGeo=new T.OctahedronGeometry(.42),gems=[]
if(race){
 car(hero,0x00cce9)
 mesh(scene,0x161529,0,-.15,-48,11,.3,114)
 for(let i=0;i<20;i++){
  const p=group();pieces.push(p)
  for(const s of [-1,1]){
   glow(p,0xe0e5ff,s*1.5,.01,0,.08,.02,2.6)
   glow(p,s<0?0x4ffaff:0xff499d,s*5,.18,0,.14,.26,6)
   if(i%2===0){
    mesh(p,dark,s*5.4,2.7,0,.12,5.4,.12)
    glow(p,0xbbefff,s*4.7,5.4,0,1.6,.12,.16)
   }
  }
 }
 for(let i=0;i<6;i++){let p=group();car(p,[0xf34565,0xf9a125,0x9261ff][i%3]);cars.push(p)}
}else{
 mesh(hero,0xffb52d,0,.64,0,.82,.91,.58)
 mesh(hero,0xfff2de,0,1.42,0,1.05,.92,.86)
 mesh(hero,dark,0,.69,.32,.62,.63,.25)
 glow(hero,0x72ffed,0,.76,.46,.41,.12,.02)
 for(const s of [-1,1]){
  mesh(hero,0xf97542,s*.54,.72,0,.23,.65,.38)
  mesh(hero,dark,s*.23,.19,0,.31,.38,.52)
  mesh(hero,0xff9842,s*.54,1.4,0,.13,.39,.5)
 }
 for(let i=0;i<10;i++){
  const p=group();pieces.push(p)
  mesh(p,0x363363,0,-8,0,9.6,15.9,9)
  mesh(p,0x8076b5,0,-.08,0,9.6,.16,9)
  for(const s of [-1,1]){
   glow(p,0xffd786,0,-.2,s*4.51,9.6,.23,.05)
   glow(p,0x61ffe0,s*4.67,.01,0,.17,.03,9)
   for(let j=0;j<3;j++)glow(p,0xdfb2ff,s*2.3,-1.5-j*2,4.51,3,.38,.03)
  }
  gems.push(mesh(p,0x55ffed,0,1,0,1,1.5,1,gemGeo,false))
 }
}
const key=document.title+' best',help=race?'Use ◀ ▶ or A / D to change lanes. Dodge traffic and tap Boost or Space for a burst of speed.':'Tap Jump or Space before each gap. Use ◀ ▶ or A / D to collect turquoise gems.'
let best=0,mode='ready',distance,lane,y,dy,charge,boost,count,last,grace,buffer,sound=true,audio
try{best=+localStorage.getItem(key)||0}catch{}
function fx(f){
 if(!sound)return
 try{
  audio??=new AudioContext();audio.resume()
  let o=audio.createOscillator(),a=audio.createGain(),t=audio.currentTime
  o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(f*1.6,t+.13)
  a.gain.value=.06;a.gain.exponentialRampToValueAtTime(.0001,t+.18)
  o.connect(a);a.connect(audio.destination);o.start();o.stop(t+.2)
 }catch{}
}
function hud(){
 $('#meters').textContent=Math.floor(distance)+' m'
 $('#value').textContent=race?Math.floor(charge)+'%':count
 $('#action').textContent=race?(boost>0?'RUSH':charge>=100?'BOOST':'•••'):'JUMP'
}
$('#stat').textContent=race?'Boost':'Gems'
function reset(){
 distance=lane=y=dy=count=boost=buffer=0;charge=100;grace=.1
 hero.position.set(0,0,0);hero.rotation.set(0,0,0)
 cars.forEach((p,i)=>p.position.set(lanes[(i+2)%3],0,-30-i*20))
 pieces.forEach((p,i)=>{
  p.position.z=-i*(race?6:12)
  if(!race){gems[i].visible=i>0;gems[i].position.x=lanes[(i+1)%3]}
 })
 hud()
}
function menu(m){
 mode=m;$('#panel').hidden=false
 $('h1').textContent=m==='paused'?'Paused':m==='end'?(race?'Collision':'Missed leap'):document.title
 $('#help').textContent=m==='end'?Math.floor(distance)+' metres'+(race?'':' • '+count+' gems')+'. '+help:help
 $('#go').textContent=m==='paused'?'RESUME':m==='end'?'TRY AGAIN':race?'START ENGINE':'START RUN'
 $('#record').textContent='Best distance • '+best+' m'
}
function finish(){
 best=Math.max(best,Math.floor(distance));try{localStorage.setItem(key,best)}catch{}
 fx(65);menu('end')
}
$('#go').onclick=()=>{
 if(mode!=='paused')reset()
 $('#panel').hidden=true;mode='play';last=performance.now();fx(270)
}
function pause(){if(mode==='play')menu('paused')}
$('#pause').onclick=pause
$('#audioBtn').onclick=()=>{sound=!sound;$('#audioBtn').textContent=sound?'FX':'OFF';fx(350)}
if(!document.fullscreenEnabled)$('#full').hidden=true
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
function control(n){
 if(mode!=='play')return
 if(n){lane=Math.max(-1,Math.min(1,lane+n));fx(185)}
 else if(race){if(charge>=100){charge=0;boost=1.6;fx(450)}}
 else buffer=.14
}
for(const [id,n] of [['left',-1],['right',1],['action',0]])$('#'+id).onclick=()=>control(n)
addEventListener('keydown',e=>{
 if(e.repeat)return
 const k=e.key.toLowerCase()
 if([' ','arrowleft','arrowright','arrowup'].includes(k))e.preventDefault()
 if(mode!=='play'){if(k==='enter'||k===' ')$('#go').click();return}
 if(k==='p'||k==='escape')pause()
 if(k==='a'||k==='arrowleft')control(-1)
 if(k==='d'||k==='arrowright')control(1)
 if(k===' '||k==='arrowup')control(0)
})
function step(dt){
 const speed=race?Math.min(39,21+distance/160)+(boost>0?13:0):Math.min(12,8.5+distance/180)
 const dz=speed*dt;distance+=dz
 const dx=lane*3-hero.position.x
 hero.position.x+=dx*(1-Math.exp(-13*dt))
 hero.rotation.z=-dx*.035
 buildings.forEach(p=>{p.position.z+=dz;if(p.position.z>10)p.position.z-=108})
 for(const p of pieces){
  p.position.z+=dz
  if(p.position.z>12){p.position.z-=120;if(!race){p.children.at(-1).visible=true;p.children.at(-1).position.x=lanes[Math.floor(Math.random()*3)]}}
 }
 if(race){
  boost=Math.max(0,boost-dt);charge=Math.min(100,charge+dt*12)
  for(const p of cars){
   p.position.z+=dz*.73
   if(p.position.z>9){p.position.z-=120;p.position.x=lanes[Math.floor(Math.random()*3)]}
   if(Math.abs(p.position.z)<3.35&&Math.abs(p.position.x-hero.position.x)<1.76)return finish()
  }
 }else{
  const ground=pieces.some(p=>Math.abs(p.position.z)<4.62)
  if(ground&&y===0)grace=.11
  if(buffer>0&&grace>0){dy=9.4;grace=buffer=0;fx(380)}
  grace-=dt;buffer-=dt
  const prev=y
  dy-=22*dt;y+=dy*dt
  if(ground&&prev>=0&&y<=0){y=dy=0;grace=.11}
  hero.position.y=y;hero.rotation.x=y>0?-.15:0
  if(y< -3.6)return finish()
  for(const gem of gems){
   gem.rotation.y+=dt*3
   if(gem.visible&&Math.abs(gem.parent.position.z)<1&&Math.abs(hero.position.x-gem.position.x)<1&&Math.abs(y)<1.5){gem.visible=false;count++;fx(890)}
  }
 }
 hud()
}
function resize(){
 cam.aspect=innerWidth/innerHeight
 gl.setPixelRatio(Math.min(1.4,devicePixelRatio));gl.setSize(innerWidth,innerHeight)
 const z=Math.max(7,4.8/cam.aspect)
 cam.position.set(0,race?4.1:5.8,z)
 cam.lookAt(0,race?.8:0,-7)
 cam.updateProjectionMatrix()
}
addEventListener('resize',resize)
resize();reset();menu('ready')
function render(t){
 if(mode!=='play'&&last!==undefined&&t-last<160){requestAnimationFrame(render);return}
 if(mode==='play'){
  let dt=Math.min(.09,Math.max(0,(t-last)/1000))
  while(dt>0&&mode==='play'){step(Math.min(dt,1/90));dt-=1/90}
 }
 last=t
 cam.position.x=hero.position.x*.42
 cam.fov+=( (boost>0?68:58)-cam.fov)*.08;cam.updateProjectionMatrix()
 syncCity();gl.render(scene,cam)
 requestAnimationFrame(render)
}
requestAnimationFrame(render)
})()
