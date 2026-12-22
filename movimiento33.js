/* Three independent mechanics: steering, plotting a flight, and timing a catch. */
(()=>{
'use strict';
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const level=(k)=>Math.max(1,1+(Number.isSafeInteger(S.done[k])?S.done[k]:0));
let exit=()=>{};
function screen(title,instructions,back){
  exit();
  const host=activity(title,instructions), actions=$('actions'), panel=$('panel');
  host.style.cssText='display:flex;flex-direction:column;justify-content:center;align-items:center;width:100%;min-height:100%;padding:8px;gap:8px;overflow:auto';
  const sc=$('scene');sc.style.minHeight='180px';sc.style.maxHeight='none';
  if(typeof back==='function')control(actions,'↩ Volver',back);
  let live=true,frame=0,last=0;
  const observer=new MutationObserver(()=>{if(!host.isConnected||panel.hidden)close()});
  observer.observe(sc,{childList:true});
  observer.observe(panel,{attributes:true,attributeFilter:['hidden']});
  const cleanup=[];
  function close(){if(!live)return;live=false;cancelAnimationFrame(frame);observer.disconnect();cleanup.forEach(fn=>fn());}
  exit=close;
  const msg=document.createElement('p');msg.setAttribute('role','status');
  msg.style.cssText='font-size:clamp(15px,3vw,20px);margin:3px;color:#4f315d;text-align:center';
  host.append(msg);
  const say=t=>{if(msg.textContent!==t)msg.textContent=t};
  function loop(tick){
    if(!live||!host.isConnected||panel.hidden)return close();
    const update=ts=>{
      if(!live||panel.hidden||!host.isConnected)return close();
      const dt=document.hidden?0:Math.min(.038,last?(ts-last)/1000:0);last=ts;
      if(tick(dt)!==false)frame=requestAnimationFrame(update);
    }; frame=requestAnimationFrame(update)
  }
  const button=(p,label,fn)=>{
    const b=control(p,label,fn);
    b.style.minWidth=b.style.minHeight='44px';
    b.style.touchAction='manipulation';return b
  };
  return {host,say,loop,button,cleanup,progress:(value)=>{$('bar').style.width=100*clamp(value,0,1)+'%'}};
}
function canvas(view,w,h,label){
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;
 cv.setAttribute('role','img');cv.setAttribute('aria-label',label);
 cv.style.cssText='width:min(100%,650px);height:auto;max-height:42dvh;object-fit:contain;touch-action:manipulation;border-radius:16px;border:2px solid #fff;background:#fff';
 view.host.append(cv);return [cv,cv.getContext('2d')]
}
const text=(d,t,x,y,size,color='#442b62')=>{d.fillStyle=color;d.textAlign='center';d.font='bold '+size+'px system-ui';d.fillText(t,x,y)};
function key(view,fn){const handler=e=>{if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&fn(e.key,e)){e.preventDefault()}};window.addEventListener('keydown',handler);view.cleanup.push(()=>window.removeEventListener('keydown',handler))}
function row(view){const r=document.createElement('div');r.style.cssText='display:flex;flex-wrap:wrap;justify-content:center;gap:8px;font-size:clamp(14px,3vw,20px)';view.host.append(r);return r}
function done(view,k,value,message,again){
  view.progress(1);reward(k,value);view.say(message);
  view.button($('actions'),'➡️ Siguiente nivel',again)
}
function dwRace33(back){
 const k='Garaje',n=level(k), lanes=['izquierda','centro','derecha'];
 const tracks=[
  {name:'Paseo del Prado',land:'#b8e3b2',curves:.45,gates:[1,0,1,2]},
  {name:'Circuito de la playa',land:'#f4deaa',curves:.60,gates:[0,1,2,2,1]},
  {name:'Curvas del bosque',land:'#a5cea4',curves:1.05,gates:[2,1,2,0,1,0]},
  {name:'Carrera al atardecer',land:'#f2b9b1',curves:.85,gates:[1,2,1,0,0,2,1]},
  {name:'Paso de montaña',land:'#c7d7df',curves:1.25,gates:[0,2,1,2,0,1,2,0]},
  {name:'Luces de la ciudad',land:'#bcb4de',curves:1.10,gates:[1,0,2,1,0,2,2,1,0]}
 ];
 const track=tracks[(n-1)%tracks.length],gates=n<=6?track.gates:Array.from({length:Math.min(14,8+Math.floor(n/2))},(_,i)=>(track.gates[i%track.gates.length]+Math.floor(i/track.gates.length)+(n%3))%3);
 const V=screen('🏁 '+track.name+' · Nivel '+n,'Mira la señal y cambia de carril para pasar los controles. Si fallas, puedes volver a intentarlo sin perder monedas.',back);
 const [cv,d]=canvas(V,520,290,'Circuito con tres carriles y puestos de control');
 let lane=1,x=260,gate=0,travel=0,ended=false,started=false;
 const color=typeof S.carColor==='string'&&/^#[a-f\d]{6}$/i.test(S.carColor)?S.carColor:'#ec76a7';
 const R=row(V);
 const move=i=>{if(!ended){lane=clamp(i,0,2);started=true;announce()}};
 const announce=()=>!ended&&V.say('Control '+(gate+1)+' de '+gates.length+' · '+lanes[gates[gate]]+' · Tu carril: '+lanes[lane]);
 ['⬅ Izquierda','↑ Centro','➡ Derecha'].forEach((label,i)=>V.button(R,label,()=>move(i)));
 key(V,k=>{if(k==='ArrowLeft')move(lane-1);else if(k==='ArrowRight')move(lane+1);else if(k==='ArrowUp')move(1);else return false;return true});
 cv.onclick=e=>{const box=cv.getBoundingClientRect();if(box.width)move(Math.floor(3*(e.clientX-box.left)/box.width))};
 function draw(){
  d.fillStyle=track.land;d.fillRect(0,0,520,290);
  const bend=Math.sin(gate*.9+travel*1.7)*50*track.curves;
  for(let y=0;y<290;y+=4){
    const t=y/290, mid=260+bend*(1-t)*(1-t), width=72+t*155;
    d.fillStyle='#f8edd3';d.fillRect(mid-width-5,y,2*width+10,4);
    d.fillStyle='#696177';d.fillRect(mid-width,y,2*width,4);
    if((y+travel*130)%45<20){d.fillStyle='#fff7e2';d.fillRect(mid-width/3,y,3,4);d.fillRect(mid+width/3,y,3,4)}
    if(y>=36+travel*174&&y<44+travel*174){d.fillStyle='#66dc91';d.fillRect(mid-width+2*width*gates[gate]/3,y,2*width/3,4)}
  }
  d.fillStyle='#342849';d.fillRect(x-25,232,50,45);d.fillStyle=color;d.fillRect(x-20,228,40,52);d.fillStyle='#d5efff';d.fillRect(x-14,236,28,12);
  if(!ended)text(d,['⬅','↑','➡'][gates[gate]],260,35,28,'#fff');
  else text(d,'🏁 ¡Meta!',260,45,34,'#fff');
 }
 V.say('Toca un carril para arrancar. La primera señal dice: '+lanes[gates[0]]+'.');
 V.loop(dt=>{
  x+=clamp((104+lane*156-x)*dt*8,-23,23);
  if(started&&!ended){
   travel+=dt*(.37+Math.min(.29,.027*n));
   if(travel>=1){
    if(lane===gates[gate]){
      gate++;V.progress(gate/gates.length);travel=0;
      if(gate===gates.length){ended=true;done(V,k,25,'🏆 ¡Circuito completado!',()=>dwRace33(back));}
      else announce();
    }else{travel=.15;V.say('Mira la señal: cambia a '+lanes[gates[gate]]+' y vuelve a intentarlo.');}
   }
  }
  draw();return !ended
 });
}
function spaceMission(n){
 const size=n<4?3:n<9?4:5;
 const demo=[[4,[0,3]],[4,[2,3,0]],[3,[0,1,1,2]]];
 if(n<=3)return {size,start:demo[n-1][0],directions:demo[n-1][1]};
 const count=Math.min(size*size-3,4+Math.floor(n*.72));
 const start=Math.floor(Math.random()*size*size), visited=new Set([start]),route=[];
 const available=p=>[p>=size?p-size:-1,p%size<size-1?p+1:-1,p<size*(size-1)?p+size:-1,p%size>0?p-1:-1];
 let tries=0;
 function build(p){
  if(route.length===count)return true;
  if(++tries>650)return false;
  const offset=Math.floor(Math.random()*4);
  const neighbors=available(p);
  for(let i=0;i<4;i++){const d=(i+offset)%4,q=neighbors[d];if(q<0||visited.has(q))continue;
    visited.add(q);route.push(d);
    if(build(q))return true;
    route.pop();visited.delete(q);
  }
  return false
 }
 if(build(start))return {size,start,directions:route};
 const snake=Array.from({length:size*size},(_,i)=>Math.floor(i/size)*size+(Math.floor(i/size)%2?size-1-i%size:i%size));
 const path=(n%2?snake:snake.reverse()).slice(0,count+1);
 return {size,start:path[0],directions:path.slice(1).map((p,i)=>available(path[i]).indexOf(p))}
}
function dwSpace33(back){
 const k='Espacio23',n=level(k),{size,start,directions}=spaceMission(n);
 const V=screen('🚀 Viaje espacial · Nivel '+n,'Navega casilla a casilla por la ruta de estrellas hasta el planeta. Aquí no hay prisa.',back);
 const world=document.createElement('div');world.style.cssText='display:grid;grid-template-columns:repeat('+size+',minmax(32px,1fr));gap:4px;width:min(100%,290px);background:#51456d;border:4px solid #51456d;border-radius:14px';
 V.host.append(world);
 const tiles=Array.from({length:size*size},(_,i)=>{const a=document.createElement('div');a.style.cssText='min-height:clamp(27px,5vh,48px);text-align:center;display:grid;place-items:center;background:#e8e2fc;font-size:clamp(16px,4vw,30px);border-radius:8px';world.append(a);return a});
 const moveStep=(p,d)=>[p>=size?p-size:p,p%size<size-1?p+1:p,p<size*(size-1)?p+size:p,p%size>0?p-1:p][d];
 let route=[start],q=start;for(const turn of directions){q=moveStep(q,turn);route.push(q)}
 const destination=q;
 let position=start,step=0,ended=false;
 const R=row(V);const names=['↑ Arriba','→ Derecha','↓ Abajo','← Izquierda'];
 function render(){
  tiles.forEach((t,i)=>{t.textContent=i===position?'🚀':i===destination?'🪐':i===route[step+1]?'⭐':'·';t.style.background=i===position?'#f9d99d':i===route[step+1]?'#f3d9fa':'#e8e2fc'});
  V.progress(step/directions.length)
 }
 function move(d){
  if(ended)return;
  if(d!==directions[step]){V.say('Busca la estrella y prueba '+names[directions[step]].toLowerCase()+'.');return}
  position=moveStep(position,d);step++;
  if(step===directions.length){ended=true;done(V,k,20,'🪐 ¡Llegaste al planeta!',()=>dwSpace33(back))}
  else V.say('Tramo '+(step+1)+' de '+directions.length+' · Sigue la estrella '+names[directions[step]].toLowerCase()+'.');
  render();
 }
 names.forEach((v,i)=>V.button(R,v,()=>move(i)));
 key(V,k=>{const i=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(k);if(i<0)return false;move(i);return true});
 V.say('Sigue la primera estrella: '+names[directions[0]].toLowerCase()+'.');render()
}
function dwCatch33(back){
 const k='Feria21 catch',n=level(k),goal=5+Math.min(7,Math.floor((n-1)/2));
 const pattern=n<3?'Lluvia tranquila':n<5?'Brisa de estrellas':n<7?'Estrellas arcoíris':n%2?'Viento cambiante':'Noche de cometas';
 const V=screen('⭐ Atrapa estrellas · Nivel '+n+' · '+pattern,
  'Desliza la cesta con el dedo o elige un lado con los botones. Atrapa las estrellas antes de que toquen el suelo.',back);
 const W=490,H=285,bottom=H-24, half=n<3?48:44;
 const [cv,d]=canvas(V,W,H,'Mueve la cesta para recoger estrellas que caen por distintas trayectorias');
 const R=row(V), columns=[72,158,245,332,418], lowColumns=[72,245,418];
 let caught=0,basket=W/2,spawned=0,lastX=-1,star=null,gap=0,ended=false,drag=null,flash=0;
 const setBasket=x=>{if(!ended)basket=clamp(x,half,W-half)};
 const side=x=>x<174?'por la izquierda':x>316?'por la derecha':'por el centro';
 function spawn(){
  let options=(n<3?lowColumns:columns).filter(x=>x!==lastX);
  if(spawned===0)options=options.filter(x=>x!==basket);
  const x=options[Math.floor(Math.random()*options.length)];
  lastX=x;spawned++;
  const bonus=n>=4&&spawned%4===0, comet=n>=8&&!bonus&&spawned%5===0;
  const mode=n<3?0:n<5?(spawned%3===0?1:0):n<7?spawned%3:n%2?spawned%4:(spawned+1)%4;
  const outward=x<=W/2?1:-1,direction=x===W/2?(Math.random()<.5?1:-1):outward;
  star={x,y:8,drift:direction*(n<6?53:73),mode,bonus,comet,age:0,
    speed:(65+Math.min(73,n*7)+Math.random()*18)*(bonus?.84:comet?1.19:1)};
  V.say((bonus?'🌈 Vale por dos: ':comet?'☄️ Cometa veloz: ':'⭐ Sale una estrella ')+side(x)+'.');
 }
 function place(e){const r=cv.getBoundingClientRect();if(r.width)setBasket((e.clientX-r.left)*W/r.width)}
 cv.style.touchAction='none';
 cv.onpointerdown=e=>{if(e.button!==undefined&&e.button!==0)return;drag=e.pointerId;cv.setPointerCapture?.(drag);place(e)};
 cv.onpointermove=e=>{if(e.pointerId===drag)place(e)};
 const release=e=>{if(e.pointerId===drag){drag=null}};
 cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=release;
 V.cleanup.push(()=>{if(drag!==null&&cv.hasPointerCapture?.(drag))cv.releasePointerCapture?.(drag);drag=null;
   cv.onpointerdown=cv.onpointermove=cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=null});
 const controls=[['⬅','Izquierda'],['↖','Centro izquierda'],['↑','Centro'],['↗','Centro derecha'],['➡','Derecha']];
 controls.forEach(([icon,label],i)=>{const b=V.button(R,icon,()=>setBasket(columns[i]));b.setAttribute('aria-label','Mover la cesta: '+label);b.title=label});
 cv.style.maxWidth='72dvh';
 cv.style.objectFit='fill';
 key(V,k=>{if(k==='ArrowLeft')setBasket(basket-42);else if(k==='ArrowRight')setBasket(basket+42);else if(k==='ArrowUp')setBasket(245);else return false;return true});
 const sx=o=>clamp(o.x+(o.mode===1?o.drift*Math.min(1,o.y/210):o.mode===2?o.drift*Math.sin(o.age*2.35):o.mode===3?o.drift*Math.sin(o.age*1.72)*Math.min(1,o.age):0),28,W-28);
 V.say('Prepara la cesta. ¡La primera estrella llega enseguida!');
 gap=.72;
 V.loop(dt=>{
  if(!ended){
   flash=Math.max(0,flash-dt);
   if(star){
    const from=star.y;star.y+=dt*star.speed;star.age+=dt;
    if(from<bottom&&star.y>=bottom){
     if(Math.abs(sx(star)-basket)<=half+12){
      caught=Math.min(goal,caught+(star.bonus?2:1));V.progress(caught/goal);flash=.4;
      if(caught>=goal){ended=true;done(V,k,20,'🎉 ¡Llenaste la cesta de estrellas!',()=>dwCatch33(back))}
      else V.say('¡Dentro! '+caught+' de '+goal+' estrellas.');
     }else V.say('No pasa nada. Mira por dónde sale la siguiente.');
     star=null;gap=.42;
    }
   }else if((gap-=dt)<=0)spawn();
  }
  d.fillStyle=n<5?'#dbecfc':n<8?'#e1ddfa':'#d6cff5';d.fillRect(0,0,W,H);
  d.fillStyle=flash?'#ffe195':'#f3c9df';d.fillRect(0,bottom-13,W,37);
  for(const x of columns){d.fillStyle='#77578922';d.fillRect(x-1,31,2,bottom-53);}
  if(star)text(d,star.bonus?'🌟':star.comet?'☄️':'⭐',sx(star),star.y,34);
  text(d,'🧺',basket,bottom+16,49);
  text(d,caught+' / '+goal,440,29,23);
  return !ended
 });
}
for(const fn of [dwRace33,dwSpace33,dwCatch33])fn.cleanup=()=>exit();
Object.assign(window,{dwRace33,dwSpace33,dwCatch33,stopMovement33:()=>exit()});
})();
