/* A small Christmas visitor. Does not steal touches, game focus or rewards. */
(()=>{
'use strict';
let next=0, hide=0, bubble=null, first=true, active=false, last=0;
const rand=(a,b)=>a+Math.random()*(b-a);
const on=()=>S.xmas!==false;
const phrases=['¡Ho, ho, ho!','¡Ho, ho, ho! ¡Feliz Navidad!','¡Ho, ho, ho! ¡Sigue jugando, Diana!'];
function remove(){
 clearTimeout(hide);hide=0;
 if(bubble){bubble.remove();bubble=null}
}
function quiet(){
 if(document.hidden||document.visibilityState==='hidden'||!on()||$('welcome')?.hidden===false)return true;
 return !!$('dwAudioDialog')
}
function voiceSafe(){
 if(typeof muted==='boolean'&&muted)return false;
 if(typeof fxVol==='number'&&fxVol<=0)return false;
 const title=$('panel')?.hidden?'':$('title')?.textContent||'';
 if(/cuento|hada|ingl[eé]s|escuela|m[uú]sica|melod[ií]a|chistes|escuchar|coreograf/i.test(title))return false;
 // Story playback/recording and English audio must never be interrupted.
 if(document.querySelector('#scene article')||Array.from(document.querySelectorAll('audio')).some(a=>!a.paused&&!a.ended))return false;
 return !window.speechSynthesis?.speaking&&!window.speechSynthesis?.pending;
}
function say(phrase){
 if(!voiceSafe())return;
 const synth=window.speechSynthesis;
 try{
  if(synth&&window.SpeechSynthesisUtterance){
   const u=new SpeechSynthesisUtterance(phrase);
   const voices=synth.getVoices().filter(v=>/^es(?:-|_)/i.test(v.lang));
   const score=v=>(/^es[-_]ES/i.test(v.lang)?50:0)+(/natural|enhanced|mejorad|premium|neural/i.test(v.name)?30:0)+(/diego|jorge|pablo|carlos|miguel|enrique|álvaro|alvaro|male|masculin/i.test(v.name)?45:0);
   voices.sort((a,b)=>score(b)-score(a));if(voices.length)u.voice=voices[0];u.lang=u.voice?.lang||'es-ES';u.rate=.83;u.pitch=.72;u.volume=typeof fxVol==='number'?Math.min(.8,fxVol):.55;
   // No call to cancel(): never interrupt existing narrations.
   synth.speak(u);
  }
 }catch{}
}
function ensureStyle(){
 if(document.getElementById('dwSanta34style'))return;
 const style=document.createElement('style');style.id='dwSanta34style';
 style.textContent=`
 .dwSanta34{position:fixed;z-index:20;bottom:max(15px,env(safe-area-inset-bottom,0px));max-width:min(36vw,180px);display:flex;align-items:center;gap:4px;padding:7px 10px;border:2px solid #fffaf3;border-radius:20px;background:#fff2cf;color:#693f60;pointer-events:none;box-shadow:0 6px 18px #3b285044;font:750 clamp(11px,2.7vw,16px)/1.2 system-ui;animation:dwSanta34visit 4.7s ease-in-out both}
 .dwSanta34 b{font-size:clamp(34px,8vw,58px);line-height:1;flex:0 0 auto}
 .dwSanta34 span{display:block}
 @keyframes dwSanta34visit{0%{opacity:0;transform:translateY(45px) scale(.8)}16%{opacity:1;transform:translateY(0) scale(1.05)}28%,82%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(30px) scale(.95)}}
 @media(prefers-reduced-motion:reduce){.dwSanta34{animation:none;opacity:1}}
 `;document.head.append(style)
}
function visit(manual=false){
 if(!on()||quiet())return false;
 if(!manual&&Date.now()-last<35000)return false;
 remove();ensureStyle();last=Date.now();
 const phrase=phrases[Math.floor(Math.random()*phrases.length)];
 bubble=document.createElement('aside');bubble.className='dwSanta34';bubble.style[Math.random()<.5?'left':'right']='max(10px,env(safe-area-inset-left,0px))';
 bubble.setAttribute('role','status');bubble.setAttribute('aria-live','polite');bubble.setAttribute('aria-atomic','true');
 const santa=document.createElement('b');santa.textContent='🎅';santa.setAttribute('aria-hidden','true');
 const words=document.createElement('span');words.textContent=phrase;bubble.append(santa,words);document.body.append(bubble);
 say(phrase);hide=setTimeout(remove,4750);return true;
}
function schedule(){
 clearTimeout(next);next=0;if(!active||document.hidden)return;
 const ms=first?rand(18000,26000):rand(95000,170000);
 next=setTimeout(()=>{
   next=0;
   if(visit()){first=false;schedule()}
   else if(active&&!document.hidden)next=setTimeout(()=>{if(visit())first=false;schedule()},22000)
 },ms)
}
function start(){if(active)return;active=true;schedule()}
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(next);next=0;remove()}else if(active)schedule()});
window.addEventListener('pagehide',()=>{clearTimeout(next);next=0;remove()});
window.addEventListener('pageshow',()=>{if(active)schedule()});
window.dwSanta34=()=>visit(true);
window.dwSanta34.start=start;
// Start on a genuine interaction, so an audio-capable browser may speak.
document.addEventListener('pointerup',function prime(){start()},{once:true,passive:true});
document.addEventListener('keydown',function prime(){start()},{once:true});
})();
/* Trineo: deliver each package to the correct house; different orders each round. */
(()=>{
'use strict';
let cancel=null;
function cleanup(){cancel?.();cancel=null}
function run(back=()=>christmasMenu()){
 cleanup();
 const gifts=['🧸 Oso','🚗 Coche','📕 Cuento','🎨 Pinturas','⚽ Pelota','🧩 Puzle','🎁 Caja','🪀 Yoyó'];
 const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const level=Math.max(1,Math.min(15,1+(S.done.Trineo||0))),count=Math.min(6,2+Math.floor((level+1)/2)),letters=shuffle(gifts).slice(0,count);
 const homes=shuffle(['🏡 Rosa','🏠 Azul','🏡 Verde','🏠 Lila','🏡 Amarilla','🏠 Naranja']).slice(0,count);
 let delivered=new Set(),current=-1,live=true,ended=false;
 show('🛷 Reparto de regalos · Nivel '+level,'Papá Noel necesita ayuda: elige una casa y entrega el regalo que pide su carta.',[]);
 const sc=$('scene');sc.className='playroom';sc.style.cssText='max-height:none;min-height:180px;flex:1;overflow:auto;background:linear-gradient(145deg,#d2e7fb,#faf6e9)';
 const root=document.createElement('div');root.style.cssText='width:min(100%,680px);display:grid;gap:12px;padding:12px;margin:auto;text-align:center';sc.append(root);
 cancel=()=>{live=false};
 const make=(tag,copy,css='')=>{let e=document.createElement(tag);e.textContent=copy;e.style.cssText=css;root.append(e);return e};
 const board=make('div','','display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px');
 const info=make('h3','Elige la primera casa','margin:4px;');
 const pack=make('div','','display:flex;flex-wrap:wrap;justify-content:center;gap:8px');
 const b=(p,label,fn)=>{const a=control(p,label,()=>{if(live&&root.isConnected&&!$('panel').hidden&&!ended)fn()});a.style.minHeight='44px';a.style.minWidth='44px';return a};
 function display(){
  board.replaceChildren();pack.replaceChildren();
  homes.forEach((v,i)=>{const house=b(board,(delivered.has(i)?'✅ ':'')+v,()=>{current=i;display()});house.disabled=delivered.has(i);house.setAttribute('aria-pressed',String(i===current))});
  if(ended){info.textContent='🎅 ¡Ho, ho, ho! ¡Regalos entregados!';return}
  if(current<0){info.textContent='Selecciona una casa para ver su carta. '+delivered.size+' / '+count;return}
  info.textContent='💌 '+homes[current]+' pide: '+letters[current]+' · '+delivered.size+' / '+count;
  let candidates=level<3?letters.filter((_,i)=>!delivered.has(i)):shuffle([...letters.filter((_,i)=>!delivered.has(i)),...gifts.filter(x=>!letters.includes(x)).slice(0,Math.min(3,level-2))]);
  const choiceHouse=current;
  candidates.forEach(v=>b(pack,v,()=>{
    if(current!==choiceHouse)return;
    if(v!==letters[current]){info.textContent='💌 Mira otra vez: '+homes[current]+' pide '+letters[current]+'.';return}
    delivered.add(current);current=-1;
    if(delivered.size===count){ended=true;reward('Trineo',25);display();control($('actions'),'➡️ Siguiente reparto',()=>run(back))}
    else{beep(660);display()}
  }))
 }
 control($('actions'),'↩ Pueblo de Navidad',()=>{cleanup();back()});display();
}
run.cleanup=cleanup;window.dwSleigh34=run;
})();
