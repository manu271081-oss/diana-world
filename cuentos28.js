'use strict';
let dwStoryExit28=null;
function dwStopStory28(){const clean=dwStoryExit28;dwStoryExit28=null;clean?.()}
function dwStory28(index){
 const [emoji,who,title,obj,friend,lesson]=tales20[index];
 const f=activity(emoji+' '+title,'Un cuento de '+who);
 if(typeof room!=='undefined')room='academy'; // evita que la música normal tape el cuento
 const synth=window.speechSynthesis;
 let media=null,rec=null,stream=null,trial=null,url='',alive=true,nonce=0,pending=null;
 const id=String(index);
 let mode='', speechPaused=false, speechTimer=null, wakeSpeech=null, bed=null;
 const sample=mkLaterAudio();
 function mkLaterAudio(){return document.createElement('audio')}
 sample.controls=true;sample.preload='none';sample.hidden=true;
 sample.style.cssText='width:min(100%,520px);justify-self:center';
 const mk=(tag,copy='')=>{const el=document.createElement(tag);el.textContent=copy;return el};
 f.style.cssText='display:grid;align-content:start;gap:12px;width:100%;padding:14px';
 const tip=mk('p','Lo más natural: que lo cuente alguien de casa. Grabadlo aquí o elegid una grabación de Archivos. Solo se guarda en este dispositivo.');
 f.append(tip);
 const voices=mk('div');voices.style.cssText='display:flex;flex-wrap:wrap;justify-content:center;gap:8px';f.append(voices);
 const player=mk('audio');player.controls=true;player.preload='metadata';player.hidden=true;player.style.cssText='width:min(100%,520px);justify-self:center';f.append(player,sample);
 const status=mk('p');status.setAttribute('role','status');f.append(status);
 const fb=mk('div');fb.style.cssText='display:flex;flex-wrap:wrap;justify-content:center;gap:8px';f.append(fb);
 const story=mk('article');story.style.cssText='font-size:clamp(16px,2.4vw,21px);line-height:1.55;background:#fff9;padding:14px;border-radius:12px;text-align:left;width:min(100%,690px);justify-self:center';
 const paragraphs=DW_STORY_TEXT(index).replace(/\.\s+(?=(?:Juntos|Los dos amigos|Decidieron|Cuando apareció))/g,'.\n').split('\n');
 for(const p of paragraphs)story.append(mk('p',p));f.append(story);
 function db(){return new Promise((ok,no)=>{
  if(!window.indexedDB){no(Error('No disponible'));return}
  const op=indexedDB.open('dianaStoryVoice28',1);
  op.onupgradeneeded=()=>op.result.createObjectStore('voices');
  op.onsuccess=()=>ok(op.result);op.onerror=()=>no(op.error);
 })}
 async function exchange(mode,fn){
  const d=await db();
  try{return await new Promise((ok,no)=>{const tx=d.transaction('voices',mode);const q=fn(tx.objectStore('voices'));tx.oncomplete=()=>ok(q.result);tx.onerror=tx.onabort=()=>no(tx.error)})}
  finally{d.close()}
 }
 function stopBed(){
  const b=bed;bed=null;
  if(!b)return;
  clearInterval(b.timer);
  b.ctx.close().catch(()=>{});
 }
 function startBed(){
  const volume=typeof musicVol==='number'?musicVol:.24;
  if(!music.checked||bed||!alive||volume<=0||(typeof muted==='boolean'&&muted))return;
  const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;
  try{
   const ctx=new Ctx(),rhythm=[261.63,329.63,392,329.63,293.66,349.23,440,349.23];
   const gain=ctx.createGain(),echo=ctx.createDelay(), wet=ctx.createGain();
   gain.gain.value=Math.min(.042,volume*.06);echo.delayTime.value=.23;wet.gain.value=.13;
   gain.connect(ctx.destination);gain.connect(echo);echo.connect(wet);wet.connect(ctx.destination);
   let k=0;
   const beat=()=>{
    if(!alive||speechPaused||ctx.state!=='running')return;
    const t=ctx.currentTime, osc=ctx.createOscillator(), env=ctx.createGain();
    osc.type='sine';osc.frequency.value=rhythm[k++%rhythm.length];
    env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(.22,t+.09);
    env.gain.exponentialRampToValueAtTime(.0001,t+1.25);
    osc.connect(env);env.connect(gain);osc.start(t);osc.stop(t+1.3);
   };
   ctx.resume().catch(()=>{});
   bed={ctx,timer:setInterval(beat,1150)};
  }catch{}
 }
 function stopVoice(){
  nonce++;clearTimeout(speechTimer);speechTimer=null;wakeSpeech=null;speechPaused=false;
  mode='';synth?.cancel();player.pause();sample.pause();sample.hidden=true;
  sample.onended=null;sample.onerror=null;
  sample.removeAttribute('src');stopBed();
 }
 const musicLabel=mk('label'),music=mk('input');music.type='checkbox';
 musicLabel.append(music,document.createTextNode(' Música suave de fondo (opcional)'));
 f.insertBefore(musicLabel,story);
 music.onchange=()=>{if(!music.checked)stopBed();else if(mode&&!speechPaused)startBed()};
 function wireAudio(el,which){
  el.addEventListener('play',()=>{
   if(mode!==which){
    nonce++;clearTimeout(speechTimer);speechTimer=null;wakeSpeech=null;synth?.cancel();
    if(which==='family')sample.pause();else player.pause();
    mode=which;
   }
   speechPaused=false;startBed();
  });
  el.addEventListener('pause',()=>{if(mode===which){speechPaused=true;stopBed()}});
  el.addEventListener('ended',()=>{if(mode===which){mode='';speechPaused=false;stopBed()}});
 }
 wireAudio(player,'family');wireAudio(sample,'asset');
 function setAudio(blob){
  if(url)URL.revokeObjectURL(url);
  media=blob||null;url=media?URL.createObjectURL(media):'';
  if(media){player.src=url;player.hidden=false}else {player.removeAttribute('src');player.hidden=true}
  erase.disabled=!media;listen.disabled=!media;
 }
 async function storeAudio(blob){
  if(blob.size>36*1024*1024||!blob.size){status.textContent='El audio debe pesar menos de 36 MB y no estar vacío.';return}
  const supported=blob.type.startsWith('audio/') || /\.(m4a|mp3|wav|aac|ogg|webm|mp4)$/i.test(blob.name||'') || blob.type.startsWith('video/');
  if(!supported){status.textContent='Elige un archivo de audio M4A, MP3 o WAV.';return}
  const op=++selection;
  stopVoice();
  try{
   await exchange('readwrite',o=>o.put(blob,id));
   if(alive&&op===selection){setAudio(blob);status.textContent='Guardado. Ya podéis escuchar el cuento con vuestra voz.'}
  }catch{if(alive&&op===selection){setAudio(blob);status.textContent='No se pudo guardar; puedes escucharlo mientras esta pantalla siga abierta.'}}
 }
 let selection=0;
 const listen=control(voices,'▶ Voz de casa',()=>{stopVoice();player.currentTime=0;player.play().catch(()=>{if(alive)status.textContent='No se pudo reproducir. Prueba con M4A o MP3.'})});
 listen.disabled=true;
 const erase=control(voices,'Quitar grabación',async()=>{
  if(!window.confirm('¿Quitar de este dispositivo la grabación de este cuento?'))return;
  const op=++selection;stopVoice();
  try{await exchange('readwrite',o=>o.delete(id));if(alive&&op===selection){setAudio(null);status.textContent='Grabación quitada.'}}
  catch{if(alive)status.textContent='No se pudo quitar la grabación.'}
 });
 erase.disabled=true;
 const file=mk('input');file.type='file';file.accept='audio/*,.m4a,.mp3,.wav,.aac,.mp4';file.hidden=true;f.append(file);
 control(voices,'📁 Elegir grabación',()=>file.click());
 file.onchange=()=>{const blob=file.files[0];file.value='';if(blob)storeAudio(blob)};
 function stopMic(){if(stream){for(const track of stream.getTracks())track.stop();stream=null}}
 if(navigator.mediaDevices?.getUserMedia&&window.MediaRecorder){
  let start=control(voices,'🎙️ Grabar voz',async()=>{
   if(rec?.state==='recording'){rec.stop();return}
   if(trial){trial=null;keep.hidden=cancel.hidden=true}
   stopVoice();start.disabled=true;
   try{
    stream=await navigator.mediaDevices.getUserMedia({audio:true});
    if(!alive){stopMic();return}
    const formats=['audio/mp4','audio/webm;codecs=opus','audio/webm'];
    const type=formats.find(x=>MediaRecorder.isTypeSupported?.(x));
    rec=type?new MediaRecorder(stream,{mimeType:type}):new MediaRecorder(stream);
    const chunks=[];
    rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
    rec.onstop=()=>{stopMic();if(!alive)return;clearTimeout(pending);start.textContent='🎙️ Grabar voz';trial=new Blob(chunks,{type:rec.mimeType||type||'audio/webm'});keep.hidden=cancel.hidden=false;status.textContent='¿Guardamos esta grabación?';};
    rec.onerror=()=>{stopMic();if(alive){status.textContent='No se pudo grabar. Podéis importar una nota de voz.';start.textContent='🎙️ Grabar voz'}};
    rec.start();pending=setTimeout(()=>{if(rec?.state==='recording')rec.stop()},6*60*1000);start.textContent='⏹ Terminar grabación';status.textContent='Grabando… lee el cuento que aparece debajo.';
   }catch{stopMic();if(alive)status.textContent='El micrófono no está disponible. Podéis importar una grabación desde Archivos.'}
   finally{if(alive)start.disabled=false}
  });
  const keep=control(voices,'Guardar esta voz',()=>{const blob=trial;trial=null;keep.hidden=cancel.hidden=true;if(blob)storeAudio(blob)});
  const cancel=control(voices,'Descartar toma',()=>{trial=null;keep.hidden=cancel.hidden=true;status.textContent='Grabación descartada.'});
  keep.hidden=cancel.hidden=true;
 }
 let picked='',manualVoice=false, tts=()=>{status.textContent='No hay voz automática disponible. Puedes leer el cuento o grabar vuestra voz.'};
 let voiceCleanup=null;
 const originalRead=exchange('readonly',o=>o.get(id)).then(blob=>{if(alive&&!selection&&blob)setAudio(blob)},()=>{});
 if(synth&&window.SpeechSynthesisUtterance){
  const selector=mk('select');selector.setAttribute('aria-label','Voz alternativa del dispositivo');selector.style.cssText='max-width:100%;font:inherit;border-radius:12px;padding:8px;width:min(100%,480px);justify-self:center';
  const refresh=()=>{
   const all=synth.getVoices().filter(v=>/^es(?:[-_]|$)/i.test(v.lang)&&v.localService!==false);
   const score=v=>(/^es[-_]ES/i.test(v.lang)?32:0)+(/premium|enhanced|mejorada|natural|neural/i.test(v.name)?100:0)+(/mónica|monica|marisol|elvira|helena|paulina|luciana|female|mujer|sofia|sofía|lucía|lucia|isabel|maria|maría|laura/i.test(v.name)?75:0)-(/compact|espeak|male|jorge|pablo|diego/i.test(v.name.replace(/female/i,''))?45:0);
   all.sort((a,b)=>score(b)-score(a));selector.replaceChildren(new Option('Voz local · automática',''));
   for(const v of all)selector.add(new Option(v.name+' · '+v.lang,v.voiceURI));
   const previous=manualVoice?picked:S.storyVoice;
   if(previous&&all.some(v=>v.voiceURI===previous))selector.value=previous;
   return all;
  };
  refresh();f.insertBefore(selector,story);
  synth.addEventListener?.('voiceschanged',refresh);
  voiceCleanup=()=>synth.removeEventListener?.('voiceschanged',refresh);
  tts=()=>{
   stopVoice();
   const voices=refresh();const v=voices.find(v=>v.voiceURI===selector.value)||voices[0];
   if(!v){status.textContent='No hay una voz española local disponible. Podéis usar una grabación.';return}
   mode='tts';startBed();
   status.textContent='Narración con voz local del dispositivo.';
   const token=nonce;
   const units=paragraphs.flatMap(p=>(p.match(/[^.!?…]+[.!?…]*|[.!?…]+/g)||[]).map((text,i,a)=>({text:text.trim(),last:i===a.length-1}))).filter(unit=>unit.text);
   let j=0;
   const section=()=>{
    if(!alive||token!==nonce||mode!=='tts')return;
    if(speechPaused){wakeSpeech=section;return}
    if(j>=units.length){mode='';stopBed();status.textContent='Fin del cuento.';return}
    const current=units[j], position=j++;
    const phrase=new SpeechSynthesisUtterance(current.text);phrase.lang=v.lang||'es-ES';phrase.voice=v;
    const varied=[.92,.93,.91,.94,.90];
    phrase.rate=position===units.length-1?.89:varied[position%varied.length];
    phrase.pitch=/[!?]$/.test(current.text)?1.13:current.last?1.06:[1.08,1.10,1.07][position%3];
    phrase.onend=()=>{if(token===nonce&&alive)speechTimer=setTimeout(section,current.last?500:210)};
    phrase.onerror=e=>{if(token===nonce&&alive&&e.error!=='interrupted'&&e.error!=='canceled'){mode='';stopBed();status.textContent='No se pudo leer con la voz del dispositivo.'}};
    synth.speak(phrase);
   };section();
  };
  selector.onchange=()=>{manualVoice=true;picked=selector.value;S.storyVoice=picked;save()};
  control(fb,'▶ Voz del iPad',tts);
 }
 function chooseNarration(){
  stopVoice();
  const ticket=nonce;
  originalRead.then(()=>{
   if(!alive||ticket!==nonce)return;
   if(media){listen.onclick();return}
   const paths=['mp3','ogg'].filter(m=>!sample.canPlayType||sample.canPlayType(m==='mp3'?'audio/mpeg':'audio/ogg')!=='').map(m=>'audio/cuentos/'+id+'.'+m);
   let p=0;
   const attempt=()=>{
    if(!alive||ticket!==nonce)return;
    const path=paths[p++];
    if(!path){tts();return}
    mode='asset';sample.hidden=false;sample.src=path;
    let handled=false;
    const next=()=>{if(!handled&&alive&&ticket===nonce){handled=true;attempt()}};
    sample.onerror=next;
    sample.play().then(()=>{if(ticket===nonce&&alive)status.textContent='Narración pregrabada del cuento.'}).catch(e=>{
     if(e?.name==='NotAllowedError'){if(ticket===nonce&&alive)status.textContent='Pulsa el botón de reproducción del audio para escuchar.'}
     else next();
    });
   };attempt();
  });
 }
 control(voices,'▶ Escuchar cuento',chooseNarration);
 control(fb,'⏸ Pausa',()=>{
  if(!mode)return;
  speechPaused=true;
  if(mode==='tts')synth?.pause();else(mode==='family'?player:sample).pause();
  stopBed();
 });
 control(fb,'▶ Continuar',()=>{
  if(!mode)return;
  speechPaused=false;
  if(mode==='tts'){synth?.resume();startBed();const resume=wakeSpeech;wakeSpeech=null;resume?.()}
  else(mode==='family'?player:sample).play().catch(()=>{if(alive)status.textContent='Pulsa el botón de reproducción del audio.'});
 });
 control(fb,'⏹ Parar',stopVoice);
 control($('actions'),'🌳 Bosque',forest20);
 dwStoryExit28=()=>{alive=false;voiceCleanup?.();stopVoice();clearTimeout(pending);if(rec?.state==='recording')rec.stop();stopMic();if(url)URL.revokeObjectURL(url)};
}
function DW_STORY_TEXT(index){const [,n,,obj,friend,lesson]=tales20[index];return `En un rincón del bosque encantado, donde las hojas brillaban al amanecer, vivía ${n}. Cada mañana saludaba a los árboles y escuchaba el canto de los pájaros. Un día encontró ${obj}. Nunca había visto algo parecido y decidió descubrir su secreto. Caminó despacio por un sendero de piedras redondas hasta llegar a un puente de madera. Allí conoció a ${friend}, que parecía necesitar ayuda. Aunque tenía mucha curiosidad por seguir su aventura, se detuvo a escuchar. Juntos cruzaron el puente y encontraron un arroyo que cantaba entre las piedras. El agua les mostró el reflejo de un jardín escondido. Para llegar hasta él tuvieron que encontrar tres hojas de distintos colores. Buscaron debajo de los helechos, junto a las flores y cerca de un viejo roble. Cuando reunieron las hojas, el sendero se iluminó. Al otro lado había una puerta pequeña con una inscripción: solo quien sabe ayudar a los demás puede abrirla. Los dos amigos pensaron un momento. Recordaron cómo habían compartido el camino y se habían esperado cuando alguno se cansaba. Entonces la puerta se abrió sin que nadie la tocara. Dentro descubrieron un jardín lleno de pequeñas luces. Cada luz guardaba el recuerdo de una buena acción. Una pertenecía a quien había cuidado una planta; otra, a quien había consolado a un amigo. Comprendieron que la verdadera magia era ${lesson}. Decidieron regresar a casa y contar a todos lo que habían aprendido. Por el camino ayudaron a recoger unas ramas caídas y dejaron agua para los animales. Al llegar, los habitantes del bosque prepararon una fiesta con música y frutas. Nadie necesitó grandes poderes para disfrutar de aquella tarde. Cuando apareció la primera estrella, ${n} miró el cielo y sonrió. Sabía que al día siguiente habría nuevas aventuras, pero que ninguna sería tan bonita sin amigos con quienes compartirla. Y así, entre el susurro de los árboles y el brillo de las luciérnagas, el bosque se quedó dormido. Colorín colorado, este cuento se ha acabado.`}
