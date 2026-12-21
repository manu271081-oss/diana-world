'use strict';
let dwStoryExit28=null;
function dwStopStory28(){const clean=dwStoryExit28;dwStoryExit28=null;clean?.()}
function dwStory28(index){
 const [emoji,who,title,obj,friend,lesson]=tales20[index];
 const f=activity(emoji+' '+title,'Un cuento de '+who);
 const synth=window.speechSynthesis;
 let media=null,rec=null,stream=null,trial=null,url='',alive=true,nonce=0,pending=null;
 const id=String(index);
 const mk=(tag,copy='')=>{const el=document.createElement(tag);el.textContent=copy;return el};
 f.style.cssText='display:grid;align-content:start;gap:12px;width:100%;padding:14px';
 const tip=mk('p','Lo más natural: que lo cuente alguien de casa. Grabadlo aquí o elegid una grabación de Archivos. Solo se guarda en este dispositivo.');
 f.append(tip);
 const voices=mk('div');voices.style.cssText='display:flex;flex-wrap:wrap;justify-content:center;gap:8px';f.append(voices);
 const player=mk('audio');player.controls=true;player.preload='metadata';player.hidden=true;player.style.cssText='width:min(100%,520px);justify-self:center';f.append(player);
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
 function stopVoice(){nonce++;synth?.cancel();player.pause()}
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
 const listen=control(voices,'▶ Voz de casa',()=>{stopVoice();player.currentTime=0;player.play().catch(()=>{status.textContent='No se pudo reproducir. Prueba con M4A o MP3.'})});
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
 let picked='';
 if(synth&&window.SpeechSynthesisUtterance){
  const selector=mk('select');selector.setAttribute('aria-label','Voz alternativa del dispositivo');selector.style.cssText='max-width:100%;font:inherit;border-radius:12px;padding:8px;width:min(100%,480px);justify-self:center';
  const refresh=()=>{
   const all=synth.getVoices().filter(v=>/^es(?:[-_]|$)/i.test(v.lang));
   const score=v=>(/^es[-_]ES/i.test(v.lang)?100:0)+(/premium|enhanced|mejorada|natural|neural/i.test(v.name)?70:0)+(/mónica|marisol|elvira|helena/i.test(v.name)?20:0);
   all.sort((a,b)=>score(b)-score(a));selector.replaceChildren(new Option('Voz del iPad · automática',''));
   for(const v of all)selector.add(new Option(v.name+' · '+v.lang,v.voiceURI));
   if(all.some(v=>v.voiceURI===(picked||S.storyVoice)))selector.value=picked||S.storyVoice;
   return all;
  };
  refresh();f.insertBefore(selector,story);
  function tts(){
   stopVoice();const voices=refresh();const v=voices.find(v=>v.voiceURI===selector.value)||voices[0];const token=nonce;
   let j=0;const section=()=>{
    if(!alive||token!==nonce||j>=paragraphs.length)return;
    const phrase=new SpeechSynthesisUtterance(paragraphs[j++]);phrase.lang=v?.lang||'es-ES';if(v)phrase.voice=v;phrase.rate=.91;phrase.pitch=1.02;
    phrase.onend=()=>{setTimeout(section,400)};phrase.onerror=e=>{if(token===nonce&&alive&&e.error!=='interrupted'&&e.error!=='canceled')status.textContent='No se pudo leer con la voz del dispositivo.'};synth.speak(phrase);
   };section();
  }
  selector.onchange=()=>{picked=selector.value;S.storyVoice=picked;save()};
  control(fb,'▶ Voz del iPad',tts);control(fb,'⏸ Pausa',()=>synth.pause());control(fb,'▶ Continuar',()=>synth.resume());control(fb,'⏹ Parar',stopVoice);
 }
 control($('actions'),'🌳 Bosque',forest20);
 exchange('readonly',o=>o.get(id)).then(blob=>{if(alive&&!selection&&blob)setAudio(blob)},()=>{});
 dwStoryExit28=()=>{alive=false;stopVoice();clearTimeout(pending);if(rec?.state==='recording')rec.stop();stopMic();if(url)URL.revokeObjectURL(url)};
}
function DW_STORY_TEXT(index){const [,n,,obj,friend,lesson]=tales20[index];return `En un rincón del bosque encantado, donde las hojas brillaban al amanecer, vivía ${n}. Cada mañana saludaba a los árboles y escuchaba el canto de los pájaros. Un día encontró ${obj}. Nunca había visto algo parecido y decidió descubrir su secreto. Caminó despacio por un sendero de piedras redondas hasta llegar a un puente de madera. Allí conoció a ${friend}, que parecía necesitar ayuda. Aunque tenía mucha curiosidad por seguir su aventura, se detuvo a escuchar. Juntos cruzaron el puente y encontraron un arroyo que cantaba entre las piedras. El agua les mostró el reflejo de un jardín escondido. Para llegar hasta él tuvieron que encontrar tres hojas de distintos colores. Buscaron debajo de los helechos, junto a las flores y cerca de un viejo roble. Cuando reunieron las hojas, el sendero se iluminó. Al otro lado había una puerta pequeña con una inscripción: solo quien sabe ayudar a los demás puede abrirla. Los dos amigos pensaron un momento. Recordaron cómo habían compartido el camino y se habían esperado cuando alguno se cansaba. Entonces la puerta se abrió sin que nadie la tocara. Dentro descubrieron un jardín lleno de pequeñas luces. Cada luz guardaba el recuerdo de una buena acción. Una pertenecía a quien había cuidado una planta; otra, a quien había consolado a un amigo. Comprendieron que la verdadera magia era ${lesson}. Decidieron regresar a casa y contar a todos lo que habían aprendido. Por el camino ayudaron a recoger unas ramas caídas y dejaron agua para los animales. Al llegar, los habitantes del bosque prepararon una fiesta con música y frutas. Nadie necesitó grandes poderes para disfrutar de aquella tarde. Cuando apareció la primera estrella, ${n} miró el cielo y sonrió. Sabía que al día siguiente habría nuevas aventuras, pero que ninguna sería tan bonita sin amigos con quienes compartirla. Y así, entre el susurro de los árboles y el brillo de las luciérnagas, el bosque se quedó dormido. Colorín colorado, este cuento se ha acabado.`}
