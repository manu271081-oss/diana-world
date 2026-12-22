/* Parchís familiar, sin red ni monedas. Reglas contrastadas con Cayro P/0622 y
   el reglamento de Parchís de Federación de Peñas de El Puerto (modalidad parejas;
   aquí juego individual, con sus reglas de puentes, salida y tercera tirada). */
(()=>{
'use strict';
const COLORS=[
 {name:'Amarillo',hex:'#e6ab15',light:'#fff0af',dark:'#805503',symbol:'☀',home:[11,0],edge:'top'},
 {name:'Azul',hex:'#397cc8',light:'#c8e5fb',dark:'#204d87',symbol:'◆',home:[11,11],edge:'right'},
 {name:'Rojo',hex:'#d95854',light:'#ffd0ca',dark:'#9c292d',symbol:'♥',home:[0,11],edge:'bottom'},
 {name:'Verde',hex:'#379967',light:'#c7edd1',dark:'#21623e',symbol:'✿',home:[0,0],edge:'left'}
];
const RING_LAST=63,GOAL=71;
const mod=(n,m=68)=>(n%m+m)%m;
const startOf=c=>mod(c*17+13);
const safe=idx=>[3,9,13].includes(mod(idx,17));
const entryOf=c=>mod(c*17+8);
const coord=[],lane=[];
for(let i=7;i>=0;i--)coord.push([8,i]);coord.push([9,0]);for(let i=0;i<8;i++)coord.push([10,i]);
for(let i=11;i<19;i++)coord.push([i,8]);coord.push([18,9]);for(let i=18;i>=11;i--)coord.push([i,10]);
for(let i=11;i<19;i++)coord.push([10,i]);coord.push([9,18]);for(let i=18;i>=11;i--)coord.push([8,i]);
for(let i=7;i>=0;i--)coord.push([i,10]);coord.push([0,9]);for(let i=0;i<8;i++)coord.push([i,8]);
lane.push(Array.from({length:7},(_,i)=>[9,i+1]),Array.from({length:7},(_,i)=>[17-i,9]),Array.from({length:7},(_,i)=>[9,17-i]),Array.from({length:7},(_,i)=>[i+1,9]));
const boardIndex=(c,p)=>mod(startOf(c)+p);
const displaySquare=idx=>mod(idx-9)+1;
const key=(c,p)=>p<0||p===GOAL?null:p<=RING_LAST?'r'+boardIndex(c,p):'h'+c+'-'+p;
function create(players,human,rng=Math.random){
 return {players:[...players],human:[...human],turn:Math.floor(rng()*players.length),pieces:Array.from({length:4},()=>Array(4).fill(-1)),arrival:Array.from({length:4},()=>Array(4).fill(0)),clock:0,dice:0,phase:'roll',sixes:0,last:-1,rollAgain:false,queue:[],distance:0,legal:[],notice:'¡Empieza el sorteo! Tira el dado.',winner:null,rng};
}
function owner(s){return s.players[s.turn]}
function occ(s,k,c=null,i=null){
 if(!k)return [];
 const result=[];
 for(const a of s.players)for(let b=0;b<4;b++)if(!(a===c&&b===i)&&key(a,s.pieces[a][b])===k)result.push({c:a,i:b,stamp:s.arrival[a][b]});
 return result;
}
const barrier=arr=>arr.length===2&&arr[0].c===arr[1].c;
function ordinary(s,c,i,d){
 const from=s.pieces[c][i];if(from<0||from>=GOAL||from+d>GOAL||d<1)return null;
 const to=from+d;
 for(let p=from+1;p<=to;p++){
  if(p===GOAL)continue;
  const arr=occ(s,key(c,p),c,i);
  if(barrier(arr))return null;
  if(p===to&&arr.length>=2)return null;
 }
 const list=to===GOAL?[]:occ(s,key(c,to),c,i);
 const eaten=to<=RING_LAST&&!safe(boardIndex(c,to))&&list.length===1&&list[0].c!==c?list[0]:null;
 return {i,from,to,eaten,kind:'step',d};
}
function release(s,c,i){
 if(s.pieces[c][i]!==-1)return null;
 const a=occ(s,'r'+startOf(c),c,i);
 if(a.length>=2){
  const foes=a.filter(v=>v.c!==c).sort((a,b)=>b.stamp-a.stamp);
  if(!foes.length)return null;
  return {i,from:-1,to:0,eaten:foes[0],kind:'release',d:5};
 }
 return {i,from:-1,to:0,eaten:null,kind:'release',d:5};
}
function options(s,c,d,raw=0){
 if(raw===5){
  const exits=s.pieces[c].map((p,i)=>release(s,c,i)).filter(Boolean);
  if(exits.length)return exits;
 }
 let result=s.pieces[c].map((p,i)=>ordinary(s,c,i,d)).filter(Boolean);
 if(raw===6){
  const opens=result.filter(m=>barrier(occ(s,key(c,m.from))));
  if(opens.length)result=opens;
 }
 return result;
}
function next(s,notice=''){
 s.turn=(s.turn+1)%s.players.length;
 s.phase='roll';s.dice=0;s.distance=0;s.sixes=0;s.last=-1;s.rollAgain=false;s.queue=[];s.legal=[];
 s.notice=(notice?notice+' · ':'')+'Turno de '+COLORS[owner(s)].name+'.';
}
function finishTurn(s,notice=''){
 if(s.rollAgain){s.phase='roll';s.legal=[];s.notice=(notice?notice+' · ':'')+'¡Un seis! Repite tirada.';s.distance=0}
 else next(s,notice);
}
function advanceBonuses(s,notice=''){
 while(s.queue.length){
  const d=s.queue.shift(),moves=options(s,owner(s),d);
  if(moves.length){
   s.phase='bonus';s.distance=d;s.legal=moves;
   s.notice=(notice?notice+' · ':'')+'¡Premio de '+d+'! Elige una ficha que pueda avanzar.';
   return;
  }
  notice=(notice?notice+' · ':'')+'No hay movimiento de '+d+' disponible.';
 }
 finishTurn(s,notice);
}
function roll(s,forced){
 if(s.phase!=='roll'||s.winner!==null)return false;
 const c=owner(s),d=forced??(Math.floor(s.rng()*6)+1);
 if(!Number.isInteger(d)||d<1||d>6)return false;
 s.dice=d;s.rollAgain=d===6;
 if(d===6){s.sixes++;
  if(s.sixes===3){
   if(s.last>=0&&s.pieces[c][s.last]>=0&&s.pieces[c][s.last]<=RING_LAST){
    s.pieces[c][s.last]=-1;s.arrival[c][s.last]=0;
    next(s,'Tres seises: la última ficha vuelve a casa.');
   }else next(s,'Tres seises: se acaba la tirada.');
   return true;
  }
 }else s.sixes=0;
 const d2=d===6&&!s.pieces[c].includes(-1)?7:d;
 s.distance=d2;s.legal=options(s,c,d2,d);
 if(!s.legal.length){finishTurn(s,'Salió '+d+'; no hay movimiento disponible.');return true}
 s.phase='move';s.notice='Salió '+d+(d2!==d?' (avanza '+d2+')':'')+'. '+(s.legal[0].kind==='release'?'¡Saca una ficha de casa!':'Toca una ficha resaltada.');
 return true;
}
function choose(s,i){
 if(s.phase!=='move'&&s.phase!=='bonus')return false;
 const c=owner(s),m=s.legal.find(v=>v.i===i);if(!m)return false;
 s.pieces[c][i]=m.to;s.arrival[c][i]=++s.clock;s.last=i;
 let notice=m.kind==='release'?'¡Ficha en juego!':'';
 if(m.eaten){s.pieces[m.eaten.c][m.eaten.i]=-1;s.arrival[m.eaten.c][m.eaten.i]=0;s.queue.push(20);notice='¡Has capturado una ficha!'}
 if(m.to===GOAL){s.queue.push(10);notice='¡Una ficha ha llegado a la meta!'}
 if(s.pieces[c].every(p=>p===GOAL)){
  s.winner=c;s.phase='over';s.legal=[];s.queue=[];s.notice='¡'+COLORS[c].name+' ha ganado con sus cuatro fichas!';return true;
 }
 advanceBonuses(s,notice);
 return true;
}
function aiPick(s){
 const c=owner(s);
 const score=m=>(m.eaten?50:0)+(m.to===GOAL?75:0)+(m.kind==='release'?34:0)+(m.to<=RING_LAST&&safe(boardIndex(c,m.to))?9:0)+m.to*.12+s.rng()*2;
 return s.legal.map(m=>[m,score(m)]).sort((a,b)=>b[1]-a[1])[0]?.[0].i;
}
const NS='http://www.w3.org/2000/svg';
const elem=(p,t,cls='',copy='')=>{let e=document.createElement(t);if(cls)e.className=cls;if(copy)e.textContent=copy;p.append(e);return e};
const btn=(p,label,fn,cls='')=>{const b=elem(p,'button',cls,label);b.type='button';b.onclick=fn;return b};
const svg=(p,t,attrs={})=>{const e=document.createElementNS(NS,t);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));p.append(e);return e};
const stxt=(p,str,x,y,attrs={})=>{const e=svg(p,'text',{x,y,...attrs});e.textContent=str;return e};
let active=null,timer=null;
function cleanup(){
 if(timer!==null){clearTimeout(timer);timer=null}
 active=null;
}
function open(back=()=>closePanel()){
 cleanup();show('🎲 Parchís familiar','','Elige cuántas personas vais a jugar. No hacen falta monedas ni internet.',[]);
 const scene=$('scene');scene.className='dwParchis311';scene.scrollTop=0;
 const root=elem(scene,'div','pc311 setup');
 elem(root,'h3','','¿Cuántas personas jugáis?');
 elem(root,'p','pc311intro','Jugad juntos en la misma pantalla o contra la máquina.');
 const grid=elem(root,'div','pc311num');
 let count=1,fill=false;
 const choices=[];
 const extra=elem(root,'label','pc311fill');
 const cb=elem(extra,'input');cb.type='checkbox';cb.checked=false;cb.onchange=()=>{fill=cb.checked};
 elem(extra,'span','','Añadir robots hasta tener 4 jugadores');
 const note=elem(root,'p','pc311mode','1 persona contra 1 robot');
 function refresh(){
  choices.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===count-1));b.className=i===count-1?'pc311primary':''});
  cb.disabled=count===4;
  if(count===4){fill=false;cb.checked=false}
  note.textContent=count===1?(fill?'1 persona y 3 robots':'1 persona contra 1 robot'):count+' personas'+(fill&&count<4?' y '+(4-count)+' robots':' · por turnos');
 }
 for(let n=1;n<=4;n++){
  let b=btn(grid,n+' '+(n===1?'persona':'personas'),()=>{count=n;refresh()});choices.push(b);
 }
 refresh();btn(root,'▶ ¡Empezar partida!',()=>{
  const playing=fill?[0,1,2,3]:count<=2?[0,2]:count===3?[0,1,2]:[0,1,2,3];
  const human=playing.slice(0,count);
  game(back,playing,human);
 },'pc311primary pc311start');
 const details=elem(root,'details','pc311rules');
 elem(details,'summary','','📖 Cómo jugar');
 const rules=elem(details,'ul');
 [
 'Cada color tiene cuatro fichas. Para empezar una ficha debes sacar un 5, y si puedes salir, es obligatorio.',
 'Tira un solo dado, toca una ficha resaltada y avanza. Si sale un 6, repites; si no quedan fichas en casa, el 6 avanza 7.',
 'Los círculos señalan seguros: allí no se captura salvo al tener que sacar una ficha de una salida llena, si hay una rival.',
 'Dos fichas del mismo color en una casilla forman un puente que nadie puede cruzar. Si sacas 6 y es posible, debes abrir tu puente.',
 'Al caer sobre una ficha rival fuera de seguro, vuelve a su casa. Recibes 20 pasos con una ficha que pueda avanzar.',
 'Para llegar a la meta, necesitas el número exacto. Cada ficha que llega da 10 pasos extra con otra ficha que pueda avanzar.',
 'Si salen tres seises seguidos, termina el turno; la última ficha que moviste vuelve a casa salvo que ya esté en el pasillo de su color o haya llegado.',
 'Gana quien primero lleve sus cuatro fichas al centro. Dos fichas de colores distintos pueden compartir un seguro; no forman puente.',
 'Si la salida está ocupada por dos fichas, una rival vuelve a casa por orden de llegada (la última rival en entrar). Si no puedes mover un premio, se pierde.'
 ].forEach(x=>elem(rules,'li','',x));
 const source=elem(details,'p','pc311cite','Reglas familiares de parchís español según Cayro y reglamento de peñas, en modalidad individual. ');
 const a=elem(source,'a','','Manual de Cayro');a.href='https://cayro.es/wp-content/uploads/2025/01/074-1-074-6-095-096-097-100-118-160-608-632-752-843-860-1615-2631-t-131-a-t-134-t-134-a-t-135-t-136-t-138-6-t-138-6-a-t-138-a-t-139-t-155-ins-parchis-p-0622-es-en-fr-de-it-pt-el-pl-nl-af.pdf';a.target='_blank';a.rel='noopener noreferrer';
 control($('actions'),'↩ Volver',()=>{cleanup();back()});
}
function game(back,players,human){
 cleanup();show('🎲 Parchís familiar','','Elige la ficha que quieras mover cuando esté resaltada.',[]);
 const scene=$('scene');scene.className='dwParchis311';scene.scrollTop=0;
 const s=create(players,human),r=elem(scene,'div','pc311 play');
 const tray=elem(r,'div','pc311table');
 const panel=elem(r,'div','pc311panel');
 const title=elem(panel,'h3','pc311turn'),status=elem(panel,'div','pc311status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const dice=btn(panel,'🎲 Tirar dado',()=>{if(s.human.includes(owner(s))&&roll(s))render()},'pc311dice');
 const choosebox=elem(panel,'div','pc311tokens'),counts=elem(panel,'div','pc311counts');
 const rematch=btn(panel,'🔄 Otra partida',()=>open(back),'pc311restart');
 active={s,root:r};
 const held=active;
 function schedule(){
  if(timer!==null){clearTimeout(timer);timer=null}
  if(s.winner!==null||s.human.includes(owner(s)))return;
  timer=setTimeout(()=>{
   timer=null;if(active!==held||!r.isConnected||$('panel').hidden)return;
   if(s.phase==='roll')roll(s);
   else if(s.phase==='move'||s.phase==='bonus'){const i=aiPick(s);if(i!==undefined)choose(s,i)}
   render();
  },s.phase==='roll'?850:750);
 }
 function select(i){
  if(active!==held||!s.human.includes(owner(s)))return;
  if(choose(s,i)){try{if(typeof beep==='function')beep(540)}catch{}render()}
 }
 function render(){
  if(active!==held)return;
  const c=owner(s),col=COLORS[c],humanTurn=s.human.includes(c);
  title.textContent=s.winner===null?col.symbol+' Turno de '+col.name+(humanTurn?'':' · Robot'):'🏆 ¡Gana '+COLORS[s.winner].name+'!';
  title.style.setProperty('--pcColor',col.hex);
  title.style.setProperty('--pcLight',col.light);
  status.textContent=s.notice+(s.winner===null&&!humanTurn?' El robot está jugando…':'');
  dice.disabled=!humanTurn||s.phase!=='roll'||s.winner!==null;
  dice.textContent=s.phase==='bonus'?'🎁 +'+s.distance:s.dice?['','⚀','⚁','⚂','⚃','⚄','⚅'][s.dice]+' '+s.dice+(s.phase==='roll'&&humanTurn?' · Tirar otra vez':''):humanTurn?'🎲 Tirar dado':'🎲 Robot';
  dice.setAttribute('aria-label',dice.disabled?'Dado: '+(s.dice||'sin tirar'):'Tirar dado');
  choosebox.replaceChildren();counts.replaceChildren();
  for(let i=0;i<4;i++){
   const p=s.pieces[c][i],m=s.legal.find(v=>v.i===i),label=p<0?'Casa':p===GOAL?'Meta':p>RING_LAST?'Pasillo '+(p-RING_LAST):'Casilla '+displaySquare(boardIndex(c,p));
   const b=btn(choosebox,'Ficha '+(i+1)+' · '+label,()=>select(i),'pc311piece'+(m&&humanTurn?' legal':''));
   b.disabled=!humanTurn||!m||s.winner!==null;
   b.style.setProperty('--pcColor',col.hex);b.style.setProperty('--pcLight',col.light);
   if(m)b.setAttribute('aria-label','Ficha '+(i+1)+' '+label+'; '+(m.kind==='release'?'sacar de casa':'avanzar '+m.d));
  }
  for(const x of s.players){
   const t=elem(counts,'div','pc311score'+(x===c?' current':''));t.style.setProperty('--pcColor',COLORS[x].hex);t.style.setProperty('--pcLight',COLORS[x].light);
   elem(t,'span','',''+COLORS[x].symbol+' '+COLORS[x].name+(s.human.includes(x)?'':' 🤖'));
   elem(t,'strong','',s.pieces[x].filter(p=>p===GOAL).length+'/4');
  }
  rematch.textContent=s.winner===null?'↩ Cambiar jugadores':'🔄 Otra partida';
  drawBoard(tray,s,select,humanTurn);
  schedule();
 }
 control($('actions'),'↩ Volver',()=>{cleanup();back()});
 render();
}
function drawBoard(tray,s,onChoose,humanTurn){
 tray.replaceChildren();const B=svg(tray,'svg',{viewBox:'0 0 760 760',role:'img','aria-label':'Tablero de parchís, 68 casillas y cuatro colores',class:'pc311board'});
 const g=svg(B,'g');svg(g,'rect',{x:1,y:1,width:758,height:758,rx:14,fill:'#fffdf8',stroke:'#cdbdd1','stroke-width':2});
 function box(x,y,w,h,fill,stroke='#ad9bae',rw=1.6){
  return svg(g,'rect',{x:x*40+1,y:y*40+1,width:w*40-2,height:h*40-2,rx:3,fill,stroke,'stroke-width':rw});
 }
 for(let c=0;c<4;c++){
  const [x,y]=COLORS[c].home,col=COLORS[c],playing=s.players.includes(c);
  box(x,y,8,8,playing?col.light:'#eee8ed',playing?col.hex:'#ccc2ca',2.4);
  stxt(g,col.symbol+' '+col.name,x*40+160,y*40+40,{'font-size':26,'font-weight':800,'text-anchor':'middle',fill:playing?col.dark:'#8e8392'});
  if(!playing)stxt(g,'No participa',x*40+160,y*40+170,{'font-size':24,'text-anchor':'middle',fill:'#8e8392','font-weight':600});
  else for(let i=0;i<4;i++){const [px,py]=housePoint(c,i);svg(g,'circle',{cx:px,cy:py,r:40,fill:'#fff9f0',stroke:col.hex,'stroke-width':3,'stroke-dasharray':'4 4'});}
 }
 for(let i=0;i<68;i++){
  const [x,y]=coord[i],c=COLORS.findIndex((v,k)=>startOf(k)===i),isSafe=safe(i);
  box(x,y,1,1,c>=0?COLORS[c].light:isSafe?'#f2dfaf':'#fffaf4');
  if(isSafe)svg(g,'circle',{cx:x*40+20,cy:y*40+20,r:13,fill:'none',stroke:'#b98c35','stroke-width':1.7});
  stxt(g,displaySquare(i),x*40+20,y*40+11,{'font-size':11,'font-weight':600,fill:'#66576a','text-anchor':'middle'});
  if(c>=0)stxt(g,['↓','←','↑','→'][c],x*40+20,y*40+33,{'font-size':18,fill:COLORS[c].dark,'text-anchor':'middle'});
 }
 for(let c=0;c<4;c++)for(let j=0;j<7;j++){
  const [x,y]=lane[c][j],col=COLORS[c];box(x,y,1,1,col.light,col.hex);
  stxt(g,j+1,x*40+20,y*40+12,{'font-size':11,'font-weight':700,'text-anchor':'middle',fill:col.dark});
 }
 const pol=['320,320 440,320 380,380','440,320 440,440 380,380','440,440 320,440 380,380','320,440 320,320 380,380'];
 for(let c=0;c<4;c++)svg(g,'polygon',{points:pol[c],fill:COLORS[c].light,stroke:COLORS[c].hex,'stroke-width':2});
 stxt(g,'★',380,388,{'text-anchor':'middle','font-size':22,fill:'#7c5c37'});
 const tokens=[];
 for(const c of s.players)for(let i=0;i<4;i++){
  const p=s.pieces[c][i],k=key(c,p),legal=humanTurn&&owner(s)===c&&s.legal.some(m=>m.i===i)&&s.winner===null;
  let xx,yy,r;
  if(p<0){[xx,yy]=housePoint(c,i);r=32}
  else if(p===GOAL){[xx,yy]=goalPoint(c,i);r=10}
  else{const [x,y]=p<=RING_LAST?coord[boardIndex(c,p)]:lane[c][p-RING_LAST-1];const others=occ(s,k).sort((a,b)=>a.c-b.c||a.i-b.i);const j=others.findIndex(a=>a.c===c&&a.i===i);xx=x*40+20+(others.length===2?(j===0?-8:8):0);yy=y*40+23;r=others.length===2?10:15;}
  tokens.push({c,i,xx,yy,r,legal,p});
 }
 tokens.sort((a,b)=>Number(a.legal)-Number(b.legal));
 for(const t of tokens){
  const {c,i,xx,yy,r,legal,p}=t,col=COLORS[c];
  const a=svg(B,'g',{class:legal?'pc311selectable':'',role:legal?'button':'img','aria-label':col.name+' ficha '+(i+1)+(legal?', se puede mover':'')});
  if(legal){a.setAttribute('tabindex','0');a.onclick=()=>onChoose(i);a.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onChoose(i)}};svg(a,'circle',{cx:xx,cy:yy,r:r+5,fill:'none',stroke:'#5b3978','stroke-width':3,'stroke-dasharray':'4 2'});}
  svg(a,'circle',{cx:xx,cy:yy+2,r,fill:col.dark,stroke:'#fff8','stroke-width':1.7});
  svg(a,'circle',{cx:xx,cy:yy,r:r*.9,fill:col.hex,stroke:'#fffdfc','stroke-width':1.7});
  stxt(a,i+1,xx,yy+r*.29,{'font-size':r*.95,'font-weight':850,'text-anchor':'middle',fill:'white','pointer-events':'none'});
 }
}
function housePoint(c,i){const [x,y]=COLORS[c].home;return [x*40+95+(i%2)*130,y*40+118+Math.floor(i/2)*126]}
function goalPoint(c,i){
 const j=i%2,k=Math.floor(i/2);
 if(c===0)return [362+j*36,333+k*23];
 if(c===1)return [427-k*22,362+j*36];
 if(c===2)return [362+j*36,427-k*22];
 return [333+k*22,362+j*36];
}
open.cleanup=cleanup;
Object.defineProperty(open,'_test',{value:{COLORS,GOAL,RING_LAST,startOf,entryOf,coord,lane,safe,key,occ,create,owner,options,ordinary,release,roll,choose,aiPick}});
window.dwParchis311=open;
})();
