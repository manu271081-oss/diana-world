/* A small Christmas visitor. Does not steal touches, game focus or rewards. */
(()=>{
'use strict';
let next=0, hide=0, bubble=null, first=true, active=false, last=0;
const rand=(a,b)=>a+Math.random()*(b-a);
const on=()=>S.xmas!==false;
// Original synthetic Christmas greeting, generated locally using Piper 1.3.0
// davefx (es_ES, medium, v1.0.0): public-domain CC0 dataset, MIT model collection.
// https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/es/es_ES/davefx/medium/MODEL_CARD
// Inline MP3, no requests to external hosts or an additional offline-cache entry.
const greeting='¡Ho, ho, ho! ¡Feliz Navidad!';
const recording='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';
let clip=null,decoder=null,decodeContext=null,source=null,visitId=0;
function stopVoice(){
 if(source){try{source.stop()}catch{}source=null}
}
function prepareClip(){
 const ctx=typeof ac!=='undefined'?ac:null;
 if(!ctx||typeof ctx.decodeAudioData!=='function')return Promise.resolve(null);
 if(decodeContext!==ctx){clip=null;decoder=null;decodeContext=ctx}
 if(clip)return Promise.resolve(clip);
 if(decoder)return decoder;
 try{
  const bytes=Uint8Array.from(atob(recording),c=>c.charCodeAt(0));
  decoder=new Promise((ok,fail)=>{
   const result=ctx.decodeAudioData(bytes.buffer,ok,fail);
   if(result?.then)result.then(ok,fail);
  }).then(buf=>{if(decodeContext===ctx)clip=buf;return buf},()=>null);
 }catch{decoder=Promise.resolve(null)}
 return decoder;
}
function remove(){
 clearTimeout(hide);hide=0;
 if(bubble){bubble.remove();bubble=null}
 stopVoice();visitId++;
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
 if(window.dwStoryNarrating28?.()||document.querySelector('#scene article')||Array.from(document.querySelectorAll('audio')).some(a=>!a.paused&&!a.ended))return false;
 return !window.speechSynthesis?.speaking&&!window.speechSynthesis?.pending;
}
function speechFallback(phrase){
 if(!voiceSafe()||quiet())return;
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
function say(phrase,manual,id){
 if(!voiceSafe()||quiet())return;
 // iOS accepts Web Audio scheduled outside a tap once our shared audio context
 // was resumed synchronously in the existing game gesture listener.
 if(manual&&typeof startAudio==='function')startAudio();
 const ctx=typeof ac!=='undefined'?ac:null;
 function play(buf){
  if(id!==visitId||quiet()||!voiceSafe())return;
  if(!buf||!ctx||ctx!==ac||ctx.state!=='running'||typeof master==='undefined'||!master){
   if(manual)speechFallback(phrase);
   return;
  }
  try{
   stopVoice();
   const current=ctx.createBufferSource(), gain=ctx.createGain();
   current.buffer=buf;
   gain.gain.value=typeof fxVol==='number'?Math.min(1,Math.max(0,fxVol)):0.65;
   current.connect(gain);gain.connect(master);
   current.onended=()=>{try{current.disconnect();gain.disconnect()}catch{}if(source===current)source=null};
   source=current;
   if(typeof duckUntil==='number')duckUntil=Math.max(duckUntil,ctx.currentTime+buf.duration+.1);
   if(typeof fxUntil==='number')fxUntil=Math.max(fxUntil,ctx.currentTime+buf.duration);
   current.start();
  }catch{stopVoice();if(manual)speechFallback(phrase)}
 }
 if(clip&&ctx?.state==='running')play(clip);
 else if(manual&&(!ctx||typeof ctx.decodeAudioData!=='function'))speechFallback(phrase);
 else prepareClip().then(play);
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
 const phrase=greeting,id=visitId;
 bubble=document.createElement('aside');bubble.className='dwSanta34';bubble.style[Math.random()<.5?'left':'right']='max(10px,env(safe-area-inset-left,0px))';
 bubble.setAttribute('role','status');bubble.setAttribute('aria-live','polite');bubble.setAttribute('aria-atomic','true');
 const santa=document.createElement('b');santa.textContent='🎅';santa.setAttribute('aria-hidden','true');
 const words=document.createElement('span');words.textContent=phrase;bubble.append(santa,words);document.body.append(bubble);
 say(phrase,manual,id);hide=setTimeout(remove,4750);return true;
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
// Decode during a real gesture, using the same context already unlocked by
// the game for music. Keep listeners: Safari may suspend audio when returning
// from other apps, and a later tap must be able to resume it.
function prime(e){
 if(!e.isTrusted||document.hidden)return;
 if(typeof startAudio==='function')startAudio();
 prepareClip();
 start();
}
for(const type of ['pointerup','touchend','click','keydown'])document.addEventListener(type,prime,{capture:true,passive:true});
// Never let Santa talk over a newly opened audio lesson/story.
if(window.MutationObserver&&$('panel')&&$('title')){
 const guard=new MutationObserver(()=>{if(source&&!voiceSafe())stopVoice()});
 guard.observe($('panel'),{attributes:true,attributeFilter:['hidden']});
 guard.observe($('title'),{childList:true,subtree:true,characterData:true});
}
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
