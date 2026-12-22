(function(){
'use strict';
/* Juego de la Oca: variante tradicional de un dado del Ayuntamiento de Pamplona.
 https://www.pamplona.es/sites/default/files/2021-08/Reglas%20del%20Juego%20de%20la%20Oca%202021.pdf
 La última oca salta al jardín, pero no gana hasta una tirada exacta.
 Se usa un pozo con límite de tres turnos y liberación al llegar otro jugador. */
const geese=[5,9,14,18,23,27,32,36,41,45,50,54,59];
const specials={
 6:{icon:'🌉',name:'Puente',color:'#b8e3f7'},12:{icon:'🌉',name:'Puente',color:'#b8e3f7'},
 19:{icon:'🏡',name:'Posada',color:'#efd7bb'},26:{icon:'🎲',name:'Dados',color:'#f9e3a9'},
 31:{icon:'🪣',name:'Pozo',color:'#c7dce9'},42:{icon:'🌀',name:'Laberinto',color:'#ddc4f7'},
 52:{icon:'🔒',name:'Cárcel',color:'#d9d4e6'},53:{icon:'🎲',name:'Dados',color:'#f9e3a9'},
 58:{icon:'↩️',name:'Vuelta a la salida (calavera)',color:'#ffd0d0'},
 63:{icon:'🏆',name:'Jardín de la oca',color:'#ffe5a0'}
};
for(const n of geese)specials[n]={icon:'🪿',name:'Oca',color:'#fbcce4'};
const normalColors=['#ffefb9','#d9efce','#d7ecfb','#eee1ff','#fde1d5'];
const colors=['#b53780','#245faf','#318359','#b66a12'];
const faces=['⚀','⚁','⚂','⚃','⚄','⚅'];
let active=null;
function cleanup(){const cancel=active;active=null;cancel?.()}
const die=(random=Math.random)=>1+Math.min(5,Math.max(0,Math.floor(random()*6)));
function plan(players,index,value){
 const start=players[index].pos;
 let pos=start,dir=1,path=[],rebounded=false;
 for(let i=0;i<value;i++){
  if(pos===63){dir=-1;rebounded=true}
  pos+=dir;path.push(pos);
 }
 const landed=pos;
 const out={path,landed,pos,repeat:false,wait:0,reason:'',win:pos===63,release:[],message:rebounded?'Te pasaste. La ficha ha rebotado. ':''};
 if(out.win){out.message+='¡Llegaste justo al jardín de la oca!';return out}
 if(geese.includes(pos)){
  const next=geese.find(n=>n>pos)||63;out.pos=next;out.repeat=true;
  out.message+='🪿 ¡De oca a oca! Avanzas a '+next+' y vuelves a tirar.'+(next===63?' Desde aquí tu siguiente tiro va hacia atrás. Necesitas entrar con una tirada exacta para ganar.':'');
 }else if(pos===6||pos===12){
  out.pos=pos===6?12:6;out.repeat=true;out.message+='🌉 ¡De puente a puente! Vas a '+out.pos+' y tiras de nuevo.';
 }else if(pos===26||pos===53){
  out.pos=pos===26?53:26;out.repeat=true;out.message+='🎲 De dado a dado: saltas a '+out.pos+' y vuelves a tirar.';
 }else if(pos===19){
  out.wait=1;out.reason='posada';out.message+='🏡 Descansa en la posada durante un turno.';
 }else if(pos===31){
  out.wait=3;out.reason='pozo';
  out.release=players.flatMap((p,i)=>i!==index&&p.pos===31&&p.wait>0&&p.reason==='pozo'?[i]:[]);
  out.message+='🪣 ¡Al pozo! Espera hasta que llegue otra ficha o pasen tres turnos.'+(out.release.length?' ¡Has liberado a '+out.release.map(i=>players[i].name).join(' y ')+'!':'');
 }else if(pos===42){
  out.pos=30;out.message+='🌀 ¡Laberinto! Retrocedes a la casilla 30.';
 }else if(pos===52){
  out.wait=2;out.reason='cárcel';out.message+='🔒 Descansa dos turnos en la cárcel.';
 }else if(pos===58){
  out.pos=0;out.message+='↩️ Casilla de la calavera: vuelves a la salida, ¡a intentarlo otra vez!';
 }else out.message+='Casilla '+pos+'. Pasa el dado al siguiente jugador.';
 return out;
}
function apply(players,index,out){
 const p=players[index];p.pos=out.pos;p.wait=out.wait;p.reason=out.reason;
 for(const i of out.release){players[i].wait=0;players[i].reason=''}
}
const node=(tag,copy='',cls='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=copy;return e};
function add(parent,tag,copy='',cls=''){const e=node(tag,copy,cls);parent.append(e);return e}
function btn(parent,copy,fn,cls=''){const b=add(parent,'button',copy,cls);b.type='button';b.onclick=fn;return b}
function chip(p,big=false){const e=node('span',String(p.id+1),'oca311Token'+(big?' oca311TokenBig':''));e.style.setProperty('--token',p.color);e.setAttribute('aria-label',p.name);return e}
function page(title,desc,back){
 cleanup();show(title,'',desc,[]);
 const scene=$('scene');scene.className='oca311Scene';scene.scrollTop=0;
 const root=add(scene,'div','','oca311');
 btn($('actions'),'↩ Volver al menú',()=>{cleanup();back()});
 return root;
}
function rules(parent){
 const d=add(parent,'details','','oca311Rules');add(d,'summary','📜 Cómo se juega');
 const l=add(d,'ul');
 for(const s of [
 'Tira un dado. La ficha cuenta las casillas por ti. Gana quien llega justo a la número 63.',
 '🪿 Oca: salta a la siguiente oca y repite. Si la de 59 te lleva al jardín, vuelve a tirar y retrocede; esa llegada no cuenta como victoria.',
 '🌉 Puentes 6 y 12 y 🎲 dados 26 y 53: cambia a su pareja y repite.',
 '🏡 Posada (19): un turno de descanso. 🪣 Pozo (31): hasta tres turnos, o llega otra ficha y te libera.',
 '🌀 Laberinto (42): vuelve a 30. 🔒 Cárcel (52): dos turnos de descanso.',
 '↩️ Calavera (58): vuelve a la salida. Si te pasas de la meta, retrocede los puntos que sobren.'
 ])add(l,'li',s);
 add(d,'small','Variante tradicional de un dado, recorrido en zigzag, máximo de tres turnos en el pozo y sin apuestas. Las fichas pueden compartir casilla.');
}
function coords(n,w){const r=Math.floor((n-1)/w)+1,offset=(n-1)%w;return [r,r%2?offset+1:w-offset]}
function setup(back){
 const root=page('🪿 La Oca','¡De oca en oca hasta el jardín!',back);root.className='oca311 oca311Setup';
 add(root,'h3','¿Cuántas personas vamos a jugar?');
 add(root,'p','Si juegas sola, una oca amiga será tu rival. Si sois más, turnaos en la misma tablet.');
 const choices=add(root,'div','','oca311Choice');
 for(let n=1;n<=4;n++){
  const b=btn(choices,'',()=>start(n,back));
  add(b,'strong',n+' '+(n===1?'persona':'personas'));
  add(b,'small',n===1?'Diana contra la oca amiga':'Jugadores por turnos');
 }
 rules(root);
}
function start(humans,back){
 if(!Number.isInteger(humans)||humans<1||humans>4)return setup(back);
 const root=page('🪿 La Oca','Cuenta los pasos y llega justo a la casilla 63.',back);root.className='oca311 oca311Game';
 const players=Array.from({length:humans===1?2:humans},(_,i)=>({id:i,name:i===0?'Diana':humans===1?'Oca amiga':'Jugador '+(i+1),cpu:humans===1&&i===1,pos:0,wait:0,reason:'',color:colors[i]}));
 const side=add(root,'div','','oca311Side');
 const turnBox=add(side,'div','','oca311Turn');
 const dice=add(side,'div','🎲','oca311Dice');dice.setAttribute('aria-label','Dado');
 const status=add(side,'p','¡Vamos a jugar!','oca311Status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const rollBtn=btn(side,'🎲 Tirar el dado',()=>roll(false),'oca311RollBtn');
 const playersList=add(side,'div','','oca311PlayerList');
 rules(side);
 const main=add(root,'div','','oca311Main');
 const startBox=add(main,'div','','oca311Start');add(startBox,'span','🚩 Salida');const startTokens=add(startBox,'span','','oca311StartTokens');
 const board=add(main,'div','','oca311Board');board.setAttribute('role','list');board.setAttribute('aria-label','Tablero de la oca con 63 casillas');
 const cells=new Map();
 for(let n=1;n<=63;n++){
  const sp=specials[n],cell=add(board,'div','','oca311Cell'+(sp?' oca311Special':'')+(n===63?' oca311Goal':''));
  const [r9,c9]=coords(n,9),[r7,c7]=coords(n,7);
  for(const [k,v] of [['--r9',r9],['--c9',c9],['--r7',r7],['--c7',c7]])cell.style.setProperty(k,String(v));
  cell.style.setProperty('--cell',sp?.color||normalColors[n%normalColors.length]);cell.setAttribute('role','listitem');cell.setAttribute('data-turn9',n%9===0&&n<63?'↓':'');cell.setAttribute('data-turn7',n%7===0&&n<63?'↓':'');cell.setAttribute('aria-label','Casilla '+n+(sp?', '+sp.name:''));
  add(cell,'span',String(n),'oca311Number');add(cell,'span',sp?.icon||'','oca311Icon');
  const tokens=add(cell,'span','','oca311Chips');cells.set(n,{cell,tokens});
 }
 add(main,'div','🪿 Oca · 🌉 Puente · 🏡 Posada · 🎲 Dados · 🪣 Pozo · 🌀 Laberinto · 🔒 Cárcel · ↩️ Salida · 🏆 Meta','oca311Legend');
 btn($('actions'),'👥 Cambiar jugadores',()=>setup(back));
 let live=true,owner=null,turn=0,busy=true,finished=false,observer=null,awarded=false;
 const timers=new Set();
 const alive=()=>live&&root.isConnected&&!$('panel').hidden;
 const stop=()=>{live=false;for(const t of timers)clearTimeout(t);timers.clear();observer?.disconnect();if(active===stop)active=null};
 active=stop;
 if(typeof MutationObserver==='function'){observer=new MutationObserver(()=>{if(!alive())stop()});observer.observe($('scene'),{childList:true});observer.observe($('panel'),{attributes:true,attributeFilter:['hidden']})}
 function later(fn,ms){if(!alive())return;const t=setTimeout(()=>{timers.delete(t);if(!alive())return;if(document.hidden){later(fn,300);return}fn()},ms);timers.add(t)}
 function redraw(){
  if(!alive())return;
  startTokens.replaceChildren();
  for(const [n,{cell,tokens}] of cells){tokens.replaceChildren();cell.classList.toggle('oca311Here',players[turn].pos===n&&!finished)}
  playersList.replaceChildren();
  for(const p of players){
   const slot=p.pos===0?startTokens:cells.get(p.pos)?.tokens;slot?.append(chip(p));
   const row=add(playersList,'div','','oca311Player');row.setAttribute('aria-current',String(turn===p.id&&!finished));row.append(chip(p,true));
   add(row,'span',p.name+' · '+(p.pos===0?'Salida':p.pos===63?'Jardín':('Casilla '+p.pos))+(p.wait>0?' · descanso '+p.wait:''));
  }
  turnBox.replaceChildren(chip(players[turn],true),node('span',(finished?'Gana ':'Turno de ')+players[turn].name+(players[turn].cpu?' 🤖':'')));
  rollBtn.disabled=busy||finished||players[turn].cpu;
 }
 function next(){if(!alive()||finished)return;turn=(turn+1)%players.length;begin(false)}
 function begin(repeat){
  if(!alive()||finished)return;
  const p=players[turn];busy=true;owner=null;redraw();
  if(p.wait>0){
   const reason=p.reason;p.wait--;if(p.wait===0)p.reason='';
   status.textContent=p.name+' descansa por '+(reason==='pozo'?'el pozo':reason==='posada'?'la posada':'la cárcel')+'. '+(p.wait?'Queda '+p.wait+(p.wait===1?' turno.':' turnos.'):'Podrá tirar en su próxima vuelta.');
   redraw();later(next,1250);return;
  }
  busy=false;rollBtn.textContent=p.cpu?'🤖 La oca va a tirar…':repeat?'🎲 ¡Tira otra vez!':'🎲 Tirar el dado';
  if(!repeat)status.textContent=p.name+(p.cpu?' se prepara para tirar.':' tiene el dado. ¡Adelante!');
  redraw();if(p.cpu)later(()=>roll(true),1000);
 }
 function roll(cpu){
  if(!alive()||finished||busy||players[turn].cpu!==cpu)return;
  busy=true;owner=turn;const p=players[turn],n=die();const result=plan(players,turn,n);
  rollBtn.disabled=true;dice.textContent=faces[n-1]+' '+n;dice.classList.remove('oca311Rolling');void dice.offsetWidth;dice.classList.add('oca311Rolling');dice.setAttribute('aria-label','Ha salido '+n);
  status.textContent=p.name+' ha sacado '+n+'. Vamos a contar…';if(typeof beep==='function')beep(540);
  let i=0;
  function step(){
   if(!alive()||finished||owner!==turn)return;
   if(i<result.path.length){p.pos=result.path[i++];redraw();later(step,155);return}
   apply(players,turn,result);status.textContent=p.name+' sacó '+n+'. '+result.message;
   if(result.win){
    finished=true;busy=true;redraw();rollBtn.textContent='🏆 ¡Partida terminada!';
    const win=add(side,'div','¡'+p.name+' ha ganado!','oca311Win');win.setAttribute('role','status');
    if(humans===1&&!p.cpu&&!awarded){awarded=true;if(typeof reward==='function')reward('Oca311',15);add(win,'p','🪙 +15 monedas');}
    btn(side,'🔁 Otra partida',()=>start(humans,back));return;
   }
   redraw();
   if(result.repeat){later(()=>begin(true),1000)}
   else later(next,1150);
  }
  later(step,260);
 }
 begin(false);
}
function dwOca311(back=()=>adventures24()){setup(typeof back==='function'?back:()=>closePanel())}
dwOca311.cleanup=cleanup;
window.dwOca311=dwOca311;
})();
