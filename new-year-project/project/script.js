const NAMES=''; // e.g. 'Name ❤ Name'
document.body.insertAdjacentHTML('beforeend','<div id="title"><b>2027</b><span></span></div>');document.querySelector('#title span').textContent=NAMES||'❤';
const T=THREE,$=s=>document.querySelector(s),R=(a,b)=>a+Math.random()*(b-a),V=(x,y,z)=>new T.Vector3(x,y,z);
const renderer=new T.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.shadowMap.enabled=true;document.body.prepend(renderer.domElement);
const scene=new T.Scene();scene.fog=new T.FogExp2(0xc9789f,.0038);
const camera=new T.PerspectiveCamera(60,1,.1,900);
const resize=()=>{renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()};onresize=resize;resize();
const add=(o,p=scene)=>(p.add(o),o);
const mat=(c,e=0)=>new T.MeshStandardMaterial({color:c,emissive:e,roughness:.6,metalness:.15});
function mesh(g,m,x=0,y=0,z=0,p=scene){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return add(o,p)}
const cyl=(a,b,h,n=24)=>new T.CylinderGeometry(a,b,h,n),ball=r=>new T.SphereGeometry(r,24,18),cube=(x,y,z)=>new T.BoxGeometry(x,y,z);
function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));return new T.CanvasTexture(c)}
const glow=tex(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.25,'#fffc');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64)});
const sprite=(c,s,o=1,p=scene)=>{const q=add(new T.Sprite(new T.SpriteMaterial({map:glow,color:c,opacity:o,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false})),p);q.scale.set(s,s,1);return q};

/* Sunset sky */
scene.background=tex(8,512,g=>{const l=g.createLinearGradient(0,0,0,512);[[0,'#17164a'],[.3,'#4b3a86'],[.55,'#b05f9e'],[.75,'#f29a8e'],[1,'#ffd3a1']].forEach(a=>l.addColorStop(...a));g.fillStyle=l;g.fillRect(0,0,8,512)});
/* Lights, sky, moon, clouds */
add(new T.HemisphereLight(0xc9b4ff,0x5a2a3a,.55));
const moonLight=add(new T.DirectionalLight(0xffc9a0,.55));moonLight.position.set(-30,50,20);moonLight.castShadow=true;Object.assign(moonLight.shadow.camera,{left:-35,right:35,top:35,bottom:-35});
for(const[c,x,z]of[[0xff5fae,-14,8],[0xffb347,0,-6],[0x8b5cff,15,6]]){const l=add(new T.PointLight(c,.3,30));l.position.set(x,6,z)}
const sp=[];for(let i=0;i<1800;i++){const v=V(R(-1,1),R(.02,1),R(-1,1)).setLength(420);sp.push(v.x,v.y,v.z)}
const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));add(new T.Points(sg,new T.PointsMaterial({size:1.6,map:glow,transparent:true,depthWrite:false,fog:false})));
mesh(ball(9),new T.MeshBasicMaterial({color:0xfff3d0,fog:false}),-90,110,-250);sprite(0x9fb4ff,70,.6).position.set(-90,110,-248);
const clouds=[];for(let i=0;i<70;i++){const c=sprite([0xff9ec4,0xffc59a,0xb18cff][i%3],R(30,70),.2);c.position.set(R(-250,250),R(-18,70),R(-250,60));c.scale.y*=.4;clouds.push(c)}

/* City far below, with reflective water */
mesh(new T.PlaneGeometry(900,900),new T.MeshStandardMaterial({color:0x0b1033,metalness:.8,roughness:.3}),0,-40,0).rotation.x=-Math.PI/2;
const win=tex(64,128,g=>{g.fillStyle='#0c0e24';g.fillRect(0,0,64,128);for(let y=4;y<124;y+=10)for(let x=4;x<60;x+=10)if(Math.random()<.45){g.fillStyle=Math.random()<.7?'#ffd27a':'#8fd0ff';g.fillRect(x,y,5,6)}});
const wm=new T.MeshBasicMaterial({map:win});
for(let i=0;i<220;i++){const a=R(0,6.28),d=R(45,190),h=R(8,42);mesh(cube(R(4,9),h,R(4,9)),wm,Math.cos(a)*d,-40+h/2,Math.sin(a)*d).castShadow=false}

/* Floating island plaza, railing, clock tower */
const stone=mat(0xa9877c),gold=mat(0xe8b85a,0x3a2405);
mesh(cyl(24,21,2,64),stone,0,-1);mesh(cyl(21,3,16,9),mat(0x4a3550),0,-10);
for(const r of[8,15,22]){mesh(new T.TorusGeometry(r,.12,8,90),gold,0,.05).rotation.x=Math.PI/2}
for(let i=0;i<40;i++){const a=i/40*6.283,x=Math.cos(a)*23,z=Math.sin(a)*23;mesh(cyl(.18,.25,1.4,8),stone,x,.7,z);if(i%2==0){mesh(ball(.22),mat(0xffd27a,0xffa030),x,1.7,z);sprite(0xffa640,2,.7).position.set(x,1.7,z)}}
mesh(cube(5,11,5),stone,0,5.5,-13);mesh(cube(6,1,6),gold,0,11.3,-13);mesh(cube(4,4,4),stone,0,13.8,-13);mesh(new T.ConeGeometry(3.8,5,4),mat(0x7a3f78),0,18.3,-13).rotation.y=.785;
let faceCtx;const face=tex(256,256,g=>faceCtx=g);mesh(new T.CircleGeometry(1.7,48),new T.MeshBasicMaterial({map:face}),0,13.8,-10.95);
function drawFace(d){const g=faceCtx;g.fillStyle='#fff4d6';g.fillRect(0,0,256,256);g.strokeStyle='#4a2a20';g.lineCap='round';const hand=(a,l,w)=>{g.lineWidth=w;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.sin(a)*l,128-Math.cos(a)*l);g.stroke()};
for(let i=0;i<12;i++){const a=i*.5236;g.lineWidth=6;g.beginPath();g.moveTo(128+Math.sin(a)*100,128-Math.cos(a)*100);g.lineTo(128+Math.sin(a)*118,128-Math.cos(a)*118);g.stroke()}
hand((d.getHours()%12+d.getMinutes()/60)*.5236,60,12);hand(d.getMinutes()*.1047,90,8);hand(d.getSeconds()*.1047,100,3);face.needsUpdate=true}

/* Tower lights, spire, arches */
for(let i=0;i<90;i++){const a=i*.55,y=i*.125;sprite(0xffd27a,.9,.9).position.set(Math.cos(a)*3.3,y,-13+Math.sin(a)*3.3)}
mesh(ball(.6),gold,0,21.2,-13);sprite(0xffd27a,5,.8).position.set(0,21.2,-13);
for(const y of[2,8])for(const x of[-1.2,1.2])mesh(cube(.9,1.8,.1),mat(0xffd27a,0xb87820),x,y,-10.45);
for(let i=0;i<10;i++){const a=i/10*6.283+.314,g=add(new T.Group());g.position.set(Math.cos(a)*22,0,Math.sin(a)*22);g.rotation.y=-a+1.5708;
for(const x of[-2,2])mesh(cyl(.22,.28,4,10),stone,x,2,0,g);mesh(new T.TorusGeometry(2,.22,8,24,Math.PI),gold,0,4,0,g)}

/* Couple */
function person(shirt,hair,dress){const g=new T.Group(),skin=mat(0xc98b68),legs=[];
mesh(cyl(.35,dress?.65:.42,1.3),mat(shirt),0,1.6,0,g);mesh(ball(.42),skin,0,2.7,0,g);mesh(ball(.45),mat(hair),0,2.85,-.1,g);
if(dress)mesh(cyl(.3,.45,1),mat(hair),0,2.35,-.28,g);
for(const s of[-1,1]){mesh(ball(.055),mat(0x140a08),s*.15,2.74,.39,g);mesh(cyl(.1,.09,1.1,8),skin,s*.5,1.65,0,g).rotation.z=s*.2;legs.push(mesh(cyl(.15,.13,1,8),mat(0x27304f),s*.2,.5,0,g))}
for(const s of[-1,1]){mesh(ball(.09),mat(0xe8808a),s*.26,2.6,.34,g).scale.z=.3;mesh(ball(.17),mat(0x2a1a18),s*.2,.05,.08,g).scale.set(1,.6,1.5);mesh(ball(.2),mat(shirt),s*.42,2.1,0,g)}
mesh(new T.TorusGeometry(.13,.025,6,16,Math.PI),mat(0x7a2430),0,2.57,.4,g).rotation.z=Math.PI;
mesh(ball(.3),mat(hair),.08,3.08,.14,g).scale.set(1.3,.55,1);
g.scale.setScalar(1.3);g.legs=legs;return add(g)}
const hero=person(0x6f8f72,0x17100d),love=person(0xd81b78,0x1c100c,true);

/* Hot air balloon */
const bal=new T.Group();add(bal);const cols=[0xff4f81,0xffc145,0x7b5cff,0x2ec4b6];
for(let i=0;i<16;i++){mesh(new T.SphereGeometry(4,6,32,i*.3927,.3927,0,2.6),mat(cols[i%4],new T.Color(cols[i%4]).multiplyScalar(.22)),0,9.5,0,bal).scale.y=1.15}
mesh(cyl(2.6,2.6,1.4),new T.MeshStandardMaterial({color:0x9a6330,side:2,roughness:1}),0,.7,0,bal).geometry=new T.CylinderGeometry(2,1.7,1.4,20,1,true);
mesh(cyl(1.7,1.7,.15),mat(0x5a3418),0,.08,0,bal);mesh(new T.TorusGeometry(2,.14,8,32),gold,0,1.42,0,bal).rotation.x=1.5708;
for(const[x,z]of[[1,1],[-1,1],[1,-1],[-1,-1]])mesh(cyl(.04,.04,4,6),gold,x*1.25,3.4,z*1.25,bal);
const flame=sprite(0xff9a30,2.5,1,bal);flame.position.y=4.6;const home=V(13,0,-2);bal.position.copy(home);

/* Sound: synthesised, plus optional assets/music/bg.mp3 */
let ac,on=false,wind,pad;const song=new Audio('assets/music/bg.mp3');song.loop=true;
function audio(){ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}
function tone(f,d=.5,v=.08,when=0,type='sine'){if(!on)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+when;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
function noise(d,v,f,loop){const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(loop?1:Math.pow(1-i/a.length,3));const s=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;s.loop=loop;l.frequency.value=f;g.gain.value=v;s.connect(l).connect(g).connect(ac.destination);s.start();return s}
const chime=()=>[523,659,784,1047].forEach((f,i)=>tone(f,.9,.05,i*.09));
function windSet(){if(on&&flying&&!wind)wind=noise(2,.12,380,true);if((!on||!flying)&&wind){wind.stop();wind=null}}
function music(v){audio();on=v;$('#music').textContent=v?'🔊 Music On':'🔇 Music Off';clearInterval(pad);song.pause();
if(v)song.play().catch(()=>{let n=0;const m=[262,330,392,494,440,392,330,294];pad=setInterval(()=>{tone(m[n%8]*2,1.2,.035,0,'triangle');if(n++%4==0)tone(m[n%8]/2,2,.05)},450)});windSet()}

/* Particles: fireworks, trails, sparkle */
const parts=[];function spark(p,v,c,life,s=.6,g=6){if(parts.length>2200)return;const q=sprite(c,s);q.position.copy(p);parts.push({q,v,life,max:life,g})}
const COL=[0xffc84a,0xff5fae,0xa66bff,0x4ac8ff,0x7dffb0];
function firework(heart,at){const p=at||V(R(-50,50),R(18,48),R(-90,-30)),c=COL[Math.random()*5|0];
for(let i=0;i<130;i++){let v;if(heart){const t=i/130*6.283;v=V(16*Math.sin(t)**3,13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t),0).multiplyScalar(.6)}else v=V(R(-1,1),R(-1,1),R(-1,1)).setLength(R(9,13));spark(p,v,heart?0xff4f81:c,R(1.6,2.4),1.1,heart?1:5)}
if(on){noise(1.4,.35,R(500,1400));tone(R(70,110),.6,.2)}}

/* 3D hearts */
const hs=new T.Shape();hs.moveTo(0,.5);hs.bezierCurveTo(0,.9,-1,1,-1,.3);hs.bezierCurveTo(-1,-.3,-.3,-.6,0,-1);hs.bezierCurveTo(.3,-.6,1,-.3,1,.3);hs.bezierCurveTo(1,1,0,.9,0,.5);
const hg=new T.ExtrudeGeometry(hs,{depth:.25,bevelThickness:.25,bevelSize:.18,bevelSegments:5,curveSegments:24});hg.center();
const hearts=[];function release(){for(let i=0;i<12;i++){const h=mesh(hg,new T.MeshStandardMaterial({color:0xff2f6d,emissive:0x8a0a35,roughness:.2,metalness:.5}));h.position.copy(hero.position).add(V(R(-6,6),R(0,3),R(-7,1)));h.scale.setScalar(.01);const s=R(.3,1);gsap.to(h.scale,{x:s,y:s,z:s,delay:i*.09,duration:.8,ease:'back.out'});hearts.push({h,v:R(1.5,3.5),p:R(0,6),age:0})}chime()}

/* Photos: framed cards that can morph into hearts */
const photos=[];let shown=false,party=false;
function card(img,heart){return tex(512,640,g=>{const s=Math.max(512/img.width,640/img.height),w=img.width*s,h=img.height*s;
const path=()=>{g.beginPath();if(heart){g.moveTo(256,190);g.bezierCurveTo(256,40,0,40,0,240);g.bezierCurveTo(0,390,180,480,256,600);g.bezierCurveTo(332,480,512,390,512,240);g.bezierCurveTo(512,40,256,40,256,190)}else g.rect(8,8,496,624)};
g.save();path();g.clip();g.drawImage(img,(512-w)/2,(640-h)/3,w,h);g.restore();path();g.strokeStyle='#ffd98a';g.lineWidth=16;g.shadowColor='#ff5fae';g.shadowBlur=30;g.stroke()})}
PHOTOS.forEach((src,i)=>{const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{const a=card(im),b=card(im,true),s=add(new T.Sprite(new T.SpriteMaterial({map:a,transparent:true,fog:false})));s.visible=false;s.userData={src,a,b,i,base:V(0,0,0)};photos.push(s);for(let k=1;k<3;k++){const c=add(s.clone());c.material=s.material.clone();c.userData={src,a,b,i:i+k*PHOTOS.length,base:V(0,0,0)};photos.push(c)}if(shown)showPhotos()};im.src=src});
function showPhotos(){shown=true;const n=photos.length;photos.sort((p,q)=>p.userData.i-q.userData.i);photos.forEach(s=>{const u=s.userData,a=u.i/n*6.283,narrow=camera.aspect<1;
const k=narrow?.34:.52;u.base.set(16*Math.sin(a)**3*k,12.5+(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*k,-8.5);s.material.map=party?u.b:u.a;
if(!s.visible){s.visible=true;s.position.copy(hero.position);s.scale.set(.01,.01,1);gsap.to(s.scale,{x:2.2,y:2.75,delay:u.i*.06,duration:1.2,ease:'back.out'});for(let k=0;k<10;k++)spark(u.base,V(R(-3,3),R(-3,3),R(-1,1)),0xffd98a,1.5,.5,0)}
gsap.to(s.position,{x:u.base.x,y:u.base.y,z:u.base.z,duration:2,delay:u.i*.06,ease:'power3.out'})})}

/* Controls */
const keys={};let yaw=0,pitch=.08,flying=false,cine=0,drag,moved=0,showT=0;
onkeydown=e=>{keys[e.key.toLowerCase()]=1;if(e.key.startsWith('Arrow'))e.preventDefault()};onkeyup=e=>keys[e.key.toLowerCase()]=0;onblur=()=>Object.keys(keys).forEach(k=>keys[k]=0);
document.querySelectorAll('#pad button').forEach(b=>{b.onpointerdown=()=>keys[b.dataset.k]=1;b.onpointerup=b.onpointerleave=b.onpointercancel=()=>keys[b.dataset.k]=0});
const cv=renderer.domElement,ray=new T.Raycaster();
cv.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY};moved=0;cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;moved+=Math.abs(dx)+Math.abs(dy);yaw-=dx*.005;pitch=Math.max(-.35,Math.min(1,pitch+dy*.004));drag={x:e.clientX,y:e.clientY}};
cv.onpointerup=e=>{drag=null;if(moved>8)return;ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},camera);const h=ray.intersectObjects(photos.filter(s=>s.visible))[0];if(h){$('#box img').src=h.object.userData.src;$('#box').style.display='grid';chime()}};
$('#box').onclick=()=>$('#box').style.display='none';
function setFly(v){flying=v;$('#balloon').textContent=v?'🪂 Land Balloon':'🎈 Board Balloon';
if(v)gsap.to(bal.position,{y:14,duration:5,ease:'power2.inOut'});else gsap.to(bal.position,{x:home.x,y:0,z:home.z,duration:4,ease:'power2.inOut',onComplete:()=>{if(!flying){hero.position.set(9,0,1);love.position.set(10.5,0,1)}}});windSet()}
let hideCall;
function celebrate(){party=true;cine=8;showT=45;showPhotos();release();chime();$('#year').textContent=Math.round(new Date(Date.now()+864e5*3).getFullYear());
gsap.fromTo('#hny',{opacity:0,scale:.3},{opacity:1,scale:1,duration:2,ease:'elastic.out(1,.6)'});for(let i=0;i<350;i++)spark(V(0,17,-14),V(R(-14,14),R(-8,10),R(-5,5)),0xffc84a,R(2,4),.7,2);
firework(true,V(0,32,-35));hideCall&&hideCall.kill();hideCall=gsap.delayedCall(20,()=>gsap.to('#hny',{opacity:0,duration:3}))}
function reset(){party=flying=false;shown=true;showT=cine=0;yaw=0;pitch=.08;hideCall&&hideCall.kill();gsap.killTweensOf([bal.position,'#hny']);gsap.set('#hny',{opacity:0});bal.position.copy(home);$('#balloon').textContent='🎈 Board Balloon';
photos.forEach(s=>{gsap.killTweensOf([s.position,s.scale]);s.visible=false});hearts.splice(0).forEach(o=>scene.remove(o.h));parts.splice(0).forEach(o=>scene.remove(o.q));hero.position.set(-1,0,8);love.position.set(1,0,8);windSet();showPhotos()}
const act={start(){music(true);showPhotos();release();for(let i=0;i<5;i++)gsap.delayedCall(i*.6,firework);gsap.fromTo(camera,{fov:90},{fov:60,duration:4,onUpdate:()=>camera.updateProjectionMatrix()})},
gallery(){if(shown){shown=false;photos.forEach(s=>s.visible=false)}else showPhotos()},hearts:release,balloon(){setFly(!flying)},fire(){for(let i=0;i<6;i++)gsap.delayedCall(i*.35,()=>firework(i==3))},music(){music(!on)},test(){if(!on)music(true);celebrate()},reset};
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{audio();tone(880,.15,.05);act[b.id]();b.blur()});

/* Real-time clock and countdown (your device's local time) */
const nextNY=()=>new Date(new Date().getFullYear()+1,0,1);let target=nextNY();
function clock(){const d=new Date();$('#time').textContent=d.toLocaleTimeString();drawFace(d);
if(d>=target){celebrate();target=nextNY()}
const s=Math.ceil((target-d)/1000);$('#count').textContent=`New Year ${target.getFullYear()} in ${s/86400|0}d ${s/3600%24|0}h ${s/60%60|0}m ${s%60}s`}
setInterval(clock,250);clock();

/* Main loop */
reset();const clk=new T.Clock(),look=V(0,3,0);let fw=0,time=0;camera.position.set(0,30,55);
renderer.setAnimationLoop(()=>{const dt=Math.min(clk.getDelta(),.05);time+=dt;
const f=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0),r=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0);
const move=V(r*Math.cos(yaw)-f*Math.sin(yaw),0,-r*Math.sin(yaw)-f*Math.cos(yaw));if(move.lengthSq()>1)move.normalize();
if(flying){bal.position.addScaledVector(move,dt*10);bal.position.y=Math.max(8,Math.min(45,bal.position.y+((keys.q?1:0)-(keys.e?1:0))*dt*8));bal.position.x+=Math.sin(time*.6)*dt*.6;bal.position.clampScalar(-70,70)}
const aboard=flying||bal.position.distanceTo(home)>.2;bal.rotation.z=aboard?Math.sin(time)*.03:0;
if(aboard){hero.position.copy(bal.position).add(V(-.6,.1,0));love.position.copy(bal.position).add(V(.6,.1,0));hero.rotation.y=love.rotation.y=yaw}
else{const n=hero.position.clone().addScaledVector(move,dt*7);if(Math.hypot(n.x,n.z)<21.5&&!(Math.abs(n.x)<3.5&&Math.abs(n.z+13)<3.5))hero.position.copy(n);
const walking=move.lengthSq()>0;if(walking)hero.rotation.y=Math.atan2(move.x,move.z);
const goal=hero.position.clone().add(V(Math.cos(hero.rotation.y)*1.4,0,-Math.sin(hero.rotation.y)*1.4));love.position.lerp(goal,dt*4);love.rotation.y=hero.rotation.y;
[hero,love].forEach(p=>p.legs.forEach((l,i)=>l.rotation.x=walking?Math.sin(time*10+i*3.14)*.6:0))}
flame.scale.setScalar(flying?R(2.5,3.5):1.2);
let dist=aboard?24:camera.aspect<1?20:14,a=yaw,p=pitch;if(cine>0){cine-=dt;dist=34;a=yaw+Math.sin(cine*.5)*.4;p=.02}
const focus=hero.position.clone().add(V(0,cine>0?14:aboard?4:5,0));look.lerp(focus,dt*3);
camera.position.lerp(focus.clone().add(V(Math.sin(a)*Math.cos(p)*dist,Math.sin(p)*dist+2,Math.cos(a)*Math.cos(p)*dist)),dt*2.5);camera.lookAt(look);
if(showT>0){showT-=dt;if((fw-=dt)<0){fw=R(.2,.6);firework(Math.random()<.15)}}
for(let i=parts.length;i--;){const o=parts[i];o.life-=dt;o.v.y-=o.g*dt;o.v.multiplyScalar(1-dt*.9);o.q.position.addScaledVector(o.v,dt);o.q.material.opacity=Math.max(0,o.life/o.max);if(o.life<0){scene.remove(o.q);o.q.material.dispose();parts.splice(i,1)}}
for(let i=hearts.length;i--;){const o=hearts[i];o.age+=dt;o.h.position.y+=o.v*dt;o.h.position.x+=Math.sin(time+o.p)*dt;o.h.rotation.y=Math.sin(time*1.5+o.p)*.7;if(Math.random()<.15)spark(o.h.position,V(R(-.3,.3),-1,0),0xff6fa8,1.2,.5,0);if(o.age>15){scene.remove(o.h);o.h.material.dispose();hearts.splice(i,1)}}
photos.forEach(s=>{if(!s.visible)return;const u=s.userData;s.material.rotation=Math.sin(time*.8+u.i)*.06;if(party&&!gsap.isTweening(s.position))s.position.y=u.base.y+Math.sin(time*.4+u.i)*1.2;else if(!gsap.isTweening(s.position))s.position.y=u.base.y+Math.sin(time+u.i)*.15});
clouds.forEach(c=>{c.position.x+=dt*1.2;if(c.position.x>260)c.position.x=-260});
renderer.render(scene,camera)});
