'use strict';
(()=>{
 const catalog=window.dwHumanAudio36||[];
 let dispose=null;
 function cleanup(){const cancel=dispose;dispose=null;cancel?.()}
 function start(back){
  cleanup();
  const exit=typeof back==='function'?back:()=>closePanel();
  let selected='all',lastStory=null,favorites=new Set();
  try{const values=JSON.parse(localStorage.getItem('dianaStoryFav37')||'[]');if(Array.isArray(values))favorites=new Set(values.filter(x=>catalog.some(y=>y.source===x)))}catch{}
  function toggleFav(story){if(favorites.has(story.source))favorites.delete(story.source);else favorites.add(story.source);try{localStorage.setItem('dianaStoryFav37',JSON.stringify([...favorites]))}catch{}}

  function screen(title,desc,backs){
   show(title,'',desc,[]);
   if(typeof room!=='undefined')room='academy';
   const scene=$('scene');scene.className='playroom';
   scene.style.cssText='max-height:none;min-height:0;overflow:auto;width:min(760px,96vw)';
   const f=document.createElement('div');f.style.cssText='display:grid;align-content:start;justify-items:center;gap:12px;width:100%;padding:14px;box-sizing:border-box;text-align:center;color:#513969';
   scene.replaceChildren(f);
   control($('actions'),'↩ Volver',backs);
   return f;
  }
  function text(parent,tag,label,style){const n=document.createElement(tag);n.textContent=label;if(style)n.style.cssText=style;parent.append(n);return n}
  function link(parent,title,url){const a=text(parent,'a',title,'color:#52337e;text-decoration:underline');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
  const elapsed=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  function library(){
   const f=screen('🎧 Cuentos con voz real','Elige un cuento y escucha a Áurea, una narradora de verdad.',exit);
   const choices=text(f,'nav','','width:100%;display:flex;flex-wrap:wrap;justify-content:center;gap:7px');
   const groups=[['all','📚 Todos',catalog],['short','🐣 Cortitos',catalog.filter(x=>x.seconds<90)],['medium','🦋 Historias',catalog.filter(x=>x.seconds>=90&&x.seconds<180)],['long','🌙 Cuentos largos',catalog.filter(x=>x.seconds>=180)],['fav','⭐ Favoritos',catalog.filter(x=>favorites.has(x.source))]];
   for(const [id,label,stories] of groups){const btn=control(choices,label+' · '+stories.length,()=>{selected=id;library()});btn.style.cssText='min-height:44px;background:'+(id===selected?'#ffe5a0':'#fff9ff')+';padding:9px';btn.setAttribute('aria-pressed',String(id===selected))}
   const list=groups.find(g=>g[0]===selected)?.[2]||catalog;
   const mix=control(f,'🎁 ¡Sorpréndeme!',()=>{const pool=(list.length?list:catalog).filter(x=>x.source!==lastStory);const story=(pool.length?pool:list.length?list:catalog)[Math.floor(Math.random()*(pool.length||list.length||catalog.length))];if(story)openStory(story)});mix.style.cssText='min-height:44px;background:#d7f0df';
   const grid=text(f,'div','','width:100%;display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));min-width:0');
   for(const story of list){
    const b=control(grid,(favorites.has(story.source)?'⭐ ':'')+story.icon+' '+story.title+' · '+elapsed(story.seconds),()=>openStory(story));
    b.style.cssText='text-align:left;min-height:59px;font-weight:bold;white-space:normal;overflow-wrap:anywhere;border-radius:12px;background:#fcf1ff;padding:10px';
   }
   if(!list.length)text(f,'p','Marca cuentos con una estrella para escucharlos otra vez.');
   text(f,'small','Grabaciones de Storybooks Canada, con créditos individuales. '+catalog.length+' historias y lecturas para escuchar sin conexión una vez cargada esta versión.');
  }
  function openStory(story){
   const f=screen(story.icon+' '+story.title,'Narrado en español por Áurea Vericat · '+elapsed(story.seconds),library);
   lastStory=story.source;
   text(f,'span',story.icon,'font-size:clamp(50px,14vw,100px);line-height:1');
   text(f,'p',story.note,'margin:0;max-width:38ch;line-height:1.4');
   const favorite=control(f,favorites.has(story.source)?'★ En mis favoritos':'☆ Guardar en favoritos',()=>{toggleFav(story);favorite.textContent=favorites.has(story.source)?'★ En mis favoritos':'☆ Guardar en favoritos';favorite.setAttribute('aria-pressed',String(favorites.has(story.source)))});favorite.setAttribute('aria-pressed',String(favorites.has(story.source)));favorite.style.minHeight='44px';
   const a=document.createElement('audio');a.controls=true;a.preload='metadata';a.setAttribute('aria-label','Reproducir '+story.title);a.style.cssText='width:min(100%,520px)';
   a.src='data:audio/mpeg;base64,'+story.audio;
   f.append(a);
   const status=text(f,'small','Pulsa ▶ para empezar. Puedes pausar y seguir cuando quieras.');
   status.setAttribute('role','status');
   const mutedNow=()=>typeof muted!=='undefined'&&muted;
   function muteAudio(){a.muted=mutedNow();if(a.muted)status.textContent='El sonido del juego está silenciado.';}
   muteAudio();
   const play=control(f,'▶ Escuchar',()=>{
    muteAudio();if(a.muted)return;
    a.play().catch(()=>{status.textContent='No se pudo iniciar. Prueba el botón ▶ del reproductor.'});
   });
   a.onplay=()=>{muteAudio();if(!a.muted){status.textContent='Escuchando…';play.disabled=true}};
   a.onpause=()=>{play.disabled=false;if(!a.muted)status.textContent='En pausa. Puedes continuar.'};
   a.onended=()=>{play.disabled=false;status.textContent='¡Fin del cuento!';}
   a.onerror=()=>{play.disabled=false;status.textContent='Este navegador no pudo reproducir el archivo de audio.'};
   const credits=text(f,'details','','max-width:100%;font-size:13px;text-align:left;line-height:1.5;padding:6px;color:#604775');
   text(credits,'summary','Créditos del cuento');
   text(credits,'p','Autoría: '+story.author+'. Ilustraciones en el original: '+story.illustrator+'. Traducción: '+story.translator+'. Narración: Áurea Vericat. Grabación de Storybooks Canada, UBC Studios. Se ha comprimido el archivo de audio; la lectura es la original.');
   const p=text(credits,'p','');link(p,'Cuento original y créditos',story.source);p.append(document.createTextNode(' · '));const licenseKind=story.license_type==='by-nc'?'by-nc':'by';link(p,'Licencia CC '+licenseKind.toUpperCase()+' '+story.license,'https://creativecommons.org/licenses/'+licenseKind+'/'+story.license+'/');if(licenseKind==='by-nc')text(credits,'small','Esta grabación se ofrece para uso no comercial.');
   const hide=()=>{if(document.hidden)a.pause()};
   const sync=setInterval(()=>{if(a.muted!==mutedNow()){if(!mutedNow())status.textContent='Sonido activado.';muteAudio()}},300);
   document.addEventListener('visibilitychange',hide);
   dispose=()=>{clearInterval(sync);document.removeEventListener('visibilitychange',hide);a.onplay=a.onpause=a.onended=a.onerror=null;a.pause();a.removeAttribute('src');a.load?.()};
  }
  library();
 }
 start.cleanup=cleanup;
 window.dwHumanStories36=start;
})();
