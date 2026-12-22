'use strict';
(()=>{
 const key='dianaCompositions33';
 const notes=['DO','RE','MI','FA','SOL','LA','SI','DO ↑'];
 const hz=[261.63,293.66,329.63,349.23,392,440,493.88,523.25];
 const colors=['#ffc5d4','#ffdea0','#f5eb9d','#ccebb0','#b6edf1','#bfd4ff','#ded0ff','#f4bfec'];
 const instruments={
   campana:{name:'🔔 Campanas',waves:[['sine',1,.84],['sine',3,.16]],life:.44},
   madera:{name:'🪵 Xilófono',waves:[['triangle',1,.88],['sine',4,.12]],life:.24},
   piano:{name:'🎹 Piano suave',waves:[['sine',1,.74],['triangle',2,.26]],life:.36},
   espacial:{name:'🛸 Teclado espacial',waves:[['triangle',1,.7],['sine',.5,.30]],life:.52},
 };
 const maxNotes=32;
 const hasInstrument=i=>Object.prototype.hasOwnProperty.call(instruments,i);
 let dispose=null;
 function stop(){const f=dispose;dispose=null;f?.()}
 const clock=()=>typeof performance!=='undefined'?performance.now():Date.now();
 function read(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}}
 function safeEvents(raw){
  if(!Array.isArray(raw))return [];
  return raw.slice(0,maxNotes).filter(e=>e&&Number.isInteger(e.n)&&e.n>=0&&e.n<notes.length&&hasInstrument(e.i)).map((e,j)=>({n:e.n,i:e.i,d:j===0?0:Math.min(1600,Math.max(120,Number(e.d)||390))}));
 }
 function write(x){try{localStorage.setItem(key,JSON.stringify(x));return true}catch{return false}}
 function start(back){
  stop();
  show('🎶 Academia de música','','Inventa tu propia canción. ¡Tú eres la compositora!',[]);
  const scene=$('scene');scene.className='playroom';
  scene.style.cssText='max-height:none;min-height:0;overflow:auto;width:min(760px,96vw)';
  const f=document.createElement('div');
  f.style.cssText='display:grid;align-content:start;gap:12px;width:100%;padding:14px;box-sizing:border-box;text-align:center;color:#513969';
  scene.replaceChildren(f);
  control($('actions'),'↩ Volver',typeof back==='function'?back:()=>closePanel());
  const get=(tag,copy,style,parent=f)=>{const el=document.createElement(tag);el.textContent=copy||'';if(style)el.style.cssText=style;parent.append(el);return el};
  const row=parent=>get('div','','display:flex;flex-wrap:wrap;justify-content:center;gap:8px;max-width:100%',parent);
  const old=read(key);
  const rawLibrary=Array.isArray(old?.songs)?old.songs:[];
  let library=rawLibrary.slice(0,4).map(s=>({events:safeEvents(s?.events)})).filter(s=>s.events.length);
  const rawLegacy=read('dianaSong');
  const legacy=Array.isArray(rawLegacy)?rawLegacy.slice(0,maxNotes).filter(n=>Number.isInteger(n)&&n>=0&&n<7).map((n,j)=>({n,i:'piano',d:j===0?0:420})):[];
  const audioNodes=new Set(), scheduled=new Set();
  let stamp=0,dead=false,playing=false,recording=false,events=[], last=0;
  let chosen=old?.instrument&&hasInstrument(old.instrument)?old.instrument:'piano';
  function remember(){return write({instrument:chosen,songs:library})}
  const board=row(f), instrument=get('select','','max-width:100%;font:inherit;padding:9px;border-radius:12px',board);
  instrument.setAttribute('aria-label','Instrumento');
  for(const [k,v] of Object.entries(instruments)){const el=get('option',v.name,'',instrument);el.value=k}
  instrument.value=chosen;instrument.onchange=()=>{chosen=hasInstrument(instrument.value)?instrument.value:'piano';remember()};
  const pads=get('div','','display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px');
  const strip=get('div','🎼 Tu canción empezará aquí','display:flex;flex-wrap:wrap;justify-content:center;gap:5px;border:2px dashed #d2b7ed;border-radius:15px;min-height:54px;padding:8px;align-items:center');
  strip.setAttribute('aria-label','Notas de la canción');
  const status=get('div','Toca libremente. Si te gusta algo, pulsa Grabar.','min-height:1.35em;line-height:1.35');
  status.setAttribute('role','status');
  const commands=row(f);
  const saved=get('div','','display:grid;gap:8px;justify-items:center');
  const keys=[];
  function later(fn,ms){const id=setTimeout(()=>{scheduled.delete(id);if(!dead)fn()},ms);scheduled.add(id)}
  function resetLights(){for(const b of keys)b.style.opacity='1'}
  function stopPlayback(){
   stamp++;
   playing=false;
   for(const id of scheduled)clearTimeout(id);
   scheduled.clear();resetLights();
   for(const n of audioNodes){try{n.osc.stop();n.osc.disconnect();n.gain.disconnect()}catch{}}
   audioNodes.clear();
  }
  function playSound(n,i){
   if(document.hidden||dead||typeof startAudio!=='function'||typeof muted!=='undefined'&&muted)return;
   startAudio();
   if(typeof ac==='undefined'||!ac||typeof master==='undefined'||!master)return;
   const epoch=stamp;
   function strike(){
    const volume=typeof musicVol==='number'?musicVol:.24;
    if(epoch!==stamp||dead||document.hidden||volume<=0||(typeof muted!=='undefined'&&muted)||ac.state!=='running')return;
    const voice=instruments[i], t=ac.currentTime;
    for(const [wave,ratio,share] of voice.waves)try{
     const osc=ac.createOscillator(),gain=ac.createGain(),pair={osc,gain};
     audioNodes.add(pair);
     osc.type=wave;osc.frequency.value=hz[n]*ratio;
     osc.connect(gain);gain.connect(master);
     gain.gain.setValueAtTime(.0001,t);
     gain.gain.linearRampToValueAtTime(Math.max(.0002,Math.min(.11,volume*.19)*share),t+.018);
     gain.gain.exponentialRampToValueAtTime(.0001,t+voice.life);
     osc.onended=()=>{audioNodes.delete(pair);try{osc.disconnect();gain.disconnect()}catch{}};
     osc.start(t);osc.stop(t+voice.life+.02);
    }catch{}
   }
   if(ac.state==='running')strike();else later(strike,100);
  }
  function showStrip(){
   strip.replaceChildren();
   if(!events.length){strip.textContent='🎼 Tu canción empezará aquí';return}
   for(const ev of events)get('span',notes[ev.n],'border-radius:8px;padding:4px 6px;font-size:13px;font-weight:bold;background:'+colors[ev.n],strip);
  }
  function flash(n){const b=keys[n];b.style.opacity='.58';later(()=>{b.style.opacity='1'},140)}
  for(let n=0;n<notes.length;n++){
   const b=control(pads,notes[n],()=>{
    if(playing)stopPlayback();
    playSound(n,chosen);flash(n);
    if(!recording)return;
    const time=clock();
    if(events.length<maxNotes){events.push({n,i:chosen,d:events.length?Math.min(1600,Math.max(120,Math.round(time-last))):0});last=time;showStrip()}
    refresh();
    if(events.length===maxNotes){recording=false;rec.textContent='🔴 Grabar';status.textContent='Tu canción ya tiene 32 notas. Puedes escucharla o guardarla.';refresh()}
   });
   b.type='button';
   b.style.cssText='touch-action:manipulation;min-height:58px;padding:7px;border-radius:13px;font-weight:bold;transition:opacity .11s;background:'+colors[n];
   keys.push(b);
  }
  const rec=control(commands,'🔴 Grabar',()=>{
   stopPlayback();
   if(recording){recording=false;status.textContent=events.length?'¡Ya está! Escúchala o guárdala.':'Todavía no hay notas. Pulsa Grabar cuando quieras.';}
   else{events=[];last=0;recording=true;status.textContent='Grabando… toca las notas que tú quieras.';showStrip()}
   rec.textContent=recording?'⏹ Terminar':'🔴 Grabar';refresh();
  });
  const listen=control(commands,'▶ Escuchar mi canción',()=>replay(events,'Escuchando tu canción…'));
  const cancel=control(commands,'⏹ Parar',()=>{stopPlayback();status.textContent='La música se ha parado.';refresh()});
  const undo=control(commands,'↶ Quitar última nota',()=>{if(!events.length)return;events.pop();showStrip();refresh()});
  const saveButton=control(commands,'💾 Guardar en mi álbum',()=>{
   if(!events.length||recording)return;
   if(library.length>=4){status.textContent='Tu álbum está lleno. Quita una canción si quieres guardar otra.';return}
   const candidate={events:safeEvents(events)};
   const signature=JSON.stringify(candidate.events);
   if(library.some(s=>JSON.stringify(s.events)===signature)){status.textContent='Esa canción ya está en tu álbum.';return}
   library.push(candidate);
   if(remember()){
    status.textContent='¡Guardada! La encontrarás en Tu álbum.';
    if(typeof S!=='undefined'&&typeof reward==='function'){
     const d=new Date(),date=[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-');
     if(S.music33RewardDay!==date&&S.music33RewardSong!==signature){
      S.music33RewardDay=date;S.music33RewardSong=signature;
      reward('Baile',5);
     }
    }
   }else{library.pop();status.textContent='Este navegador no pudo guardarla. Puedes seguir escuchándola aquí.'}
   showLibrary();
  });
  function replay(source,message){
   if(recording||!source.length)return;
   stopPlayback();playing=true;status.textContent=message;
   if(typeof startAudio==='function')startAudio();
   let delay=0;
   for(const ev of source){
    delay+=ev.d;
    later(()=>{playSound(ev.n,ev.i);flash(ev.n)},delay);
   }
   later(()=>{playing=false;status.textContent='¡Es tu música!';refresh()},delay+600);refresh();
  }
  function refresh(){listen.disabled=recording||!events.length;cancel.disabled=!playing;undo.disabled=!events.length||playing;saveButton.disabled=recording||playing||!events.length;}
  function showLibrary(){
   saved.replaceChildren();get('strong','🎼 Tu álbum', '',saved);
   if(!library.length)get('small','Tus canciones guardadas aparecerán aquí.','',saved);
   library.forEach((s,j)=>{
    const line=row(saved);
    const play=control(line,'▶ Canción '+(j+1)+' · '+s.events.length+' notas',()=>replay(s.events,'Escuchando tu canción '+(j+1)+'…'));
    play.type='button';
    control(line,'Quitar '+(j+1),()=>{
     if(!window.confirm('¿Quitar la canción '+(j+1)+' de este álbum?'))return;
     const removed=library.splice(j,1)[0];
     if(!remember()){library.splice(j,0,removed);status.textContent='No se pudo quitar la canción.'}
     else{stopPlayback();status.textContent='Canción quitada del álbum.'}
     refresh();showLibrary();
    });
   });
   if(legacy.length)control(saved,'▶ Mi canción de antes',()=>replay(legacy,'Escuchando tu canción de antes…'));
  }
  const idea=()=>{status.textContent='Idea: elige dos notas que te gusten. Júntalas rápido o deja un silencio entre ellas.';};
  control(row(f),'💡 Una idea para empezar',idea);
  const note=get('small','Juega con notas, instrumentos y silencios. No hay respuestas correctas.');note.style.lineHeight='1.3';
  const visible=()=>{if(document.hidden){stopPlayback();if(recording){recording=false;rec.textContent='🔴 Grabar';status.textContent='Grabación pausada. Puedes escuchar lo que tocaste.'}refresh()}};
  document.addEventListener('visibilitychange',visible);
  dispose=()=>{dead=true;stopPlayback();document.removeEventListener('visibilitychange',visible)};
  refresh();showLibrary();
 }
 start.cleanup=stop;
 window.dwMusic33=start;
})();
