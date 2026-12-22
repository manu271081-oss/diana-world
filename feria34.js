/* Feria: progressively different directional challenges; no countdown penalty. */
(()=>{
'use strict';
let active=null;
const dirs=[[-1,0,'⬅️',8],[0,-1,'⬆️',1],[1,0,'➡️',2],[0,1,'⬇️',4]];
const opp={1:4,2:8,4:1,8:2};
const rnd=n=>Math.floor(Math.random()*n);
function shuffled(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function cleanup(){active?.();active=null}
function screen(title,instructions,back){
 cleanup();show(title,'',instructions,[]);
 const sc=$('scene');sc.className='playroom';
 sc.style.cssText='max-height:none;min-height:180px;flex:1;overflow:auto;background:linear-gradient(145deg,#f9e3f3,#dcedd4)';
 const root=document.createElement('div');root.className='fair34Screen';root.style.cssText='width:min(100%,740px);min-width:0;display:grid;gap:10px;padding:12px;margin:auto;align-content:center;text-align:center';
 sc.append(root);
 let live=true;active=()=>{live=false};
 const button=(p,label,fn)=>{const b=control(p,label,()=>{if(live&&root.isConnected&&!$('panel').hidden)fn(b)});b.style.minHeight='44px';b.style.minWidth='44px';b.style.touchAction='manipulation';return b};
 const mak=(tag,copy,css,p=root)=>{let e=document.createElement(tag);e.textContent=copy||'';e.style.cssText=css||'';p.append(e);return e}
 const row=()=>mak('div','','display:flex;flex-wrap:wrap;justify-content:center;gap:8px');
 const say=mak('p',instructions,'margin:3px;min-height:24px;color:#56396d;');say.setAttribute('role','status');say.className='fair34Message';
 control($('actions'),'↩ Volver',back);
 return {root,button,row,mak,message:t=>say.textContent=t,live:()=>live};
}
function generateMaze(n){
 const visited=new Set([0]),bits=Array(n*n).fill(0),stack=[0];
 while(stack.length){
  const cur=stack.at(-1),x=cur%n,y=Math.floor(cur/n);
  const choices=shuffled(dirs).filter(([dx,dy])=>x+dx>=0&&x+dx<n&&y+dy>=0&&y+dy<n&&!visited.has(cur+dx+n*dy));
  if(!choices.length){stack.pop();continue}
  const [dx,dy,,mask]=choices[0],next=cur+dx+n*dy;
  bits[cur]|=mask;bits[next]|=opp[mask];visited.add(next);stack.push(next);
 }
 // Breadth-first parent chain is guaranteed to reach the goal.
 const parents=Array(n*n).fill(-1),q=[0];parents[0]=0;
 for(let j=0;j<q.length;j++){let i=q[j];for(const [dx,dy,,mask]of dirs)if(bits[i]&mask){let k=i+dx+n*dy;if(parents[k]<0){parents[k]=i;q.push(k)}}}
 let route=[],k=n*n-1;while(k!==0){route.unshift(k);k=parents[k]}route.unshift(0);
 return {bits,route};
}
function dwMaze34(back=()=>fair()){
 const key='Feria21 maze',level=Math.max(1,Math.min(15,1+(S.done[key]||0))),n=Math.min(8,4+Math.floor((level-1)/2));
 let {bits,route}=generateMaze(n),pos=0,ended=false,steps=0,hint=false,goal=n*n-1;
 const task=level<3?[]:level<6?[route[Math.floor(route.length*.45)]]:[route[Math.floor(route.length*.3)],route[Math.floor(route.length*.65)]];
 const required=new Set(task.filter(x=>x!==0&&x!==goal));let got=new Set();
 const V=screen('🐰 Laberinto · Nivel '+level,'Lleva al conejo hasta la zanahoria. Los laberintos cambian en cada partida.',back);
 V.root.className='fair34Screen maze34Screen';
 const grid=V.mak('div','','display:grid;aspect-ratio:1;margin:auto;grid-template-columns:repeat('+n+',minmax(0,1fr));grid-auto-rows:minmax(0,1fr);background:#8aa962;border:2px solid #637b43;border-radius:12px;overflow:hidden');
 grid.className='maze34Grid';
 const status=V.mak('p','','margin:0;color:#694978;');status.className='maze34Status';
 function draw(){
  grid.replaceChildren();
  for(let i=0;i<n*n;i++){
   const label=i===pos?'🐰':i===goal?'🥕':required.has(i)&&!got.has(i)?'🌼':hint&&route.includes(i)?'·':'';
   const b=V.button(grid,label,()=>{let x=i%n-pos%n,y=Math.floor(i/n)-Math.floor(pos/n);const step=dirs.find(d=>d[0]===x&&d[1]===y);if(step)move(step[3]);});
   b.setAttribute('aria-label',i===pos?'Conejo':i===goal?'Zanahoria':required.has(i)&&!got.has(i)?'Flor':'Casilla '+(i+1));
   b.style.cssText='min-width:0;min-height:0;padding:0;box-shadow:none;border-radius:0;font:700 clamp(13px,3vmin,25px)/1 system-ui;display:grid;place-items:center;overflow:hidden;aspect-ratio:1;background:'+(i===pos?'#ffe9a4':hint&&route.includes(i)?'#fff3c8':'#d7e9ae')+';color:#50723d;touch-action:manipulation;border-top:'+(bits[i]&1?'0':'3px solid #638048')+';border-right:'+(bits[i]&2?'0':'3px solid #638048')+';border-bottom:'+(bits[i]&4?'0':'3px solid #638048')+';border-left:'+(bits[i]&8?'0':'3px solid #638048');
  }
  status.textContent='Pasos: '+steps+(required.size?' · Flores: '+got.size+' / '+required.size:'');
 }
 function move(mask){
  if(ended)return;
  if(!(bits[pos]&mask)){V.message('Hay una valla. Prueba otro camino.');return}
  const d=dirs.find(v=>v[3]===mask);pos+=d[0]+n*d[1];steps++;if(required.has(pos))got.add(pos);
  draw();
  if(pos===goal&&got.size===required.size){ended=true;reward(key,20);S.done.Feria=(S.done.Feria||0)+1;save();V.message('¡Conejo feliz! Has completado un laberinto nuevo.');const next=V.row();next.className='maze34Next';V.button(next,'➡️ Siguiente laberinto',()=>dwMaze34(back))}
  else V.message(pos===goal?'Recoge las flores que faltan antes de llegar.':'¡Sigue por el camino!');
 }
 const ctrl=V.row();ctrl.className='maze34Controls';for(const d of dirs)V.button(ctrl,d[2],()=>move(d[3])).setAttribute('aria-label',['Arriba','Derecha','Abajo','Izquierda'][Math.log2(d[3])]);
 const hintRow=V.row();hintRow.className='maze34Hints';V.button(hintRow,'💡 Ver camino',()=>{hint=!hint;draw();V.message(hint?'El camino está iluminado.':'Ahora prueba sin pista.')});
 draw();
 if(required.size)V.message('Recoge '+required.size+' flores amarillas y lleva el conejo hasta la zanahoria.');
}
const turn=m=>((m<<1)&15)|(m>>3),glyph={3:'└',5:'│',6:'┌',9:'┘',10:'─',12:'┐'};
function makeRoute(cols,rows,moves){
 let y=rnd(rows),x=0,path=[[0,y]],change=0;const chosen=new Set(shuffled(Array.from({length:cols-2},(_,i)=>i+1)).slice(0,moves));
 for(x=0;x<cols-1;x++){
  if(chosen.has(x)&&change<moves){let ny=y===0?1:y===rows-1?y-1:y+(Math.random()<.5?1:-1);path.push([x,ny]);y=ny;change++}
  path.push([x+1,y]);
 }
 return path;
}
function dwTrain34(back=()=>adventures24()){
 const key='Trenes',level=Math.max(1,Math.min(15,1+(S.done[key]||0))),cols=Math.min(7,4+Math.floor(level/3)),rows=level<5?2:3,moves=Math.min(cols-2,1+Math.floor(level/2));
 let path=makeRoute(cols,rows,moves),tiles=Array(cols*rows).fill(0),solved=false,rotations=0;
 const index=([x,y])=>y*cols+x;const bit=(a,b)=>{let dx=b[0]-a[0],dy=b[1]-a[1];return dirs.find(d=>d[0]===dx&&d[1]===dy)?.[3]||0};
 path.forEach((v,i)=>{const prev=i?path[i-1]:[-1,v[1]],next=i===path.length-1?[cols,v[1]]:path[i+1];let correct=bit(v,prev)|bit(v,next);let t=correct;for(let j=0;j<1+rnd(3);j++)t=turn(t);tiles[index(v)]=t});
 const starting=path[0][1],ending=path.at(-1)[1];
 const V=screen('🚂 Circuito de tren · Nivel '+level,'Toca una vía para girarla. Conecta las dos estaciones antes de arrancar.',back);
 const board=V.mak('div','','display:grid;grid-template-columns:minmax(22px,.5fr) repeat('+cols+',minmax(44px,1fr)) minmax(22px,.5fr);gap:4px;width:min(100%,620px);min-width:0;margin:auto;overflow-x:auto');board.className='train34Board';
 const status=V.mak('p','','margin:0');
 function draw(){
  board.replaceChildren();
  for(let y=0;y<rows;y++){
   V.mak('div',y===starting?'🚉':'','display:grid;place-items:center;font-size:clamp(16px,5vw,36px)',board);
   for(let x=0;x<cols;x++){
    let i=y*cols+x,t=tiles[i];
    if(!t){V.mak('div','🌿','aspect-ratio:1;background:#cceab9;border-radius:6px;display:grid;place-items:center;font-size:clamp(16px,3.8vw,26px)',board);continue}
    const b=V.button(board,glyph[t],()=>{if(solved)return;tiles[i]=turn(t);rotations++;draw()});
    b.style.cssText='aspect-ratio:1;min-width:44px;min-height:44px;padding:0;background:#ffe5a7;border:2px solid #ddbd77;border-radius:8px;font:900 clamp(24px,6vw,48px)/1 monospace;color:#715d55';
    b.setAttribute('aria-label','Girar vía de fila '+(y+1)+', columna '+(x+1));
   }
   V.mak('div',y===ending?'🏁':'','display:grid;place-items:center;font-size:clamp(16px,5vw,36px)',board);
  }
  status.textContent='Giros: '+rotations;
 }
 function connected(){
  let x=0,y=starting,incoming=8;const visited=new Set();
  for(let i=0;i<cols*rows+1;i++){
   if(x===cols)return y===ending&&incoming===8;
   if(x<0||y<0||y>=rows)return false;
   let k=y*cols+x,m=tiles[k];if(visited.has(k)||!(m&incoming))return false;visited.add(k);
   let exit=m&~incoming,dir=dirs.find(d=>d[3]===exit);if(!dir)return false;
   x+=dir[0];y+=dir[1];incoming=opp[exit];
  }return false;
 }
 V.button(V.row(),'🚂 Arrancar tren',()=>{if(solved)return;if(!connected()){V.message('Hay una vía que todavía no enlaza. Gírala y vuelve a probar.');return}solved=true;reward(key,12);V.message('¡Chucu chucu! El tren llegó a su estación.');V.button(V.row(),'➡️ Otro circuito',()=>dwTrain34(back))});
 draw();
}
dwMaze34.cleanup=dwTrain34.cleanup=cleanup;
Object.assign(window,{dwMaze34,dwTrain34});
})();
