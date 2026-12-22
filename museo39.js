/* Museo de Diana: real art and historic sites in an offline, family-friendly gallery. */
'use strict';
(()=>{
 const oldFacts={
  mona:'Leonardo utilizó el sfumato: pasó muy suavemente de las luces a las sombras, sin dibujar contornos duros.',
  meninas:'Además de pintor, Velázquez se retrató dentro del cuadro. El espejo del fondo refleja a los reyes de España.',
  noche:'Las pinceladas curvas y la fuerza del color hacen que el paisaje transmita emoción, no solo una vista del cielo.',
  perla:'Vermeer concentró la luz en los ojos, los labios y el pendiente; el fondo oscuro da todo el protagonismo al rostro.',
  girasoles:'Van Gogh experimentaba con muchos amarillos en una misma pintura: las flores permiten comparar sus pinceladas de cerca.',
  impresion:'El título de esta obra está ligado al nombre del impresionismo, que buscaba captar la luz y las impresiones del momento.',
  quitasol:'El contraste entre el amarillo del vestido y el verde del quitasol es fundamental para la composición.',
  leche:'La pintura convierte un gesto cotidiano, servir leche, en una escena extraordinaria mediante la luz y la textura.',
  domingo:'La técnica de Seurat se conoce como puntillismo. El ojo mezcla visualmente los pequeños toques de color vistos desde lejos.',
  nenufares:'Monet pintó su jardín muchas veces; sus cuadros permiten observar cómo cambia un mismo motivo con la luz.',
  habitacion:'Van Gogh utilizó colores planos y perspectivas expresivas: los muebles parecen inclinarse para acentuar la sensación del espacio.',
  grito:'El paisaje y las líneas onduladas transmiten angustia. Es un ejemplo de cómo las formas y los colores expresan emociones.',
  baile:'Degas observó los ensayos y las posturas de las bailarinas, no solo las actuaciones sobre el escenario.',
  tigre:'Las distintas capas de hojas, trazos de lluvia y el tigre de colores intensos crean una escena de imaginación tropical.'
 };
 const unique=new Set();
 const catalog=(window.dwMuseumPictures39||[]).filter(x=>x&&x.id&&x.image&&x.title&&x.artist&&x.source&&!unique.has(x.id)&&unique.add(x.id)).map(x=>({...x,type:x.type||'Pintura',fact:x.fact||oldFacts[x.id]||'',credit:x.credit||'Reproducción digital: '+x.license}));
 const rooms=[['Todos','🗺️ Todos'],['Pintura','🎨 Pintura'],['Escultura','🗿 Esculturas'],['Monumento','🏛️ Monumentos'],['Arquitectura','🏰 Arquitectura'],['Favoritos','⭐ Favoritos']];
 const paintingRooms=['Todos los cuadros','Retratos','Paisajes','Vida cotidiana','Arte abstracto','Otros'];
 const PAGE=12,KEY='dianaMuseum310';
 let active=null,progress={seen:[],favorites:[]};
 const validIds=a=>Array.isArray(a)?[...new Set(a.filter(id=>typeof id==='string'&&catalog.some(x=>x.id===id)))]:[];
 try{let r=JSON.parse(localStorage.getItem(KEY)||'{}');if(r&&typeof r==='object'&&!Array.isArray(r))progress={seen:validIds(r.seen),favorites:validIds(r.favorites)}}catch{}
 const saveProgress=()=>{try{localStorage.setItem(KEY,JSON.stringify(progress))}catch{}};
 const markSeen=w=>{if(!progress.seen.includes(w.id)){progress.seen.push(w.id);saveProgress()}};
 const favorite=w=>progress.favorites.includes(w.id);
 const toggleFavorite=w=>{progress.favorites=favorite(w)?progress.favorites.filter(id=>id!==w.id):[...progress.favorites,w.id];saveProgress()};
 const cleanup=()=>{active=null};
 const shuffle=xs=>{const a=xs.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const node=(parent,tag,label='',className='')=>{const e=document.createElement(tag);if(label)e.textContent=label;if(className)e.className=className;parent.append(e);return e};
 const button=(parent,label,fn,primary=false)=>{const b=node(parent,'button',label,primary?'m39Primary':'');b.type='button';b.onclick=fn;return b};
 const image=(parent,w,cls='')=>{const im=node(parent,'img','',cls);im.src='data:image/jpeg;base64,'+w.image;im.alt=w.title+', '+w.artist;im.decoding='async';return im};
 const safeLink=(parent,label,href)=>{if(typeof href!=='string'||!/^https:\/\//i.test(href))return;const a=node(parent,'a',label);a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a};
 const original=(parent,w)=>{safeLink(parent,'Fuente de la imagen',w.source);if(w.licenseUrl)safeLink(parent,'Ver licencia '+w.license,w.licenseUrl);if(w.historySource||w.wikiSource)safeLink(parent,'Más información histórica',w.historySource||w.wikiSource)};
 const typeEmoji=t=>({Pintura:'🎨',Escultura:'🗿',Monumento:'🏛️',Arquitectura:'🏰'})[t]||'🖼️';
 function start(back){
  cleanup();const exit=typeof back==='function'?back:()=>closePanel();
  let selected='Todos',painting='Todos los cuadros',query='',page=0;
  const screen=(title,desc,backFn)=>{
   show(title,'',desc,[]);const sc=$('scene');sc.className='museum39Scene';sc.replaceChildren();sc.scrollTop=0;
   const f=node(sc,'div','','museum39');active=f;control($('actions'),'↩ Volver',backFn);return f;
  };
  const filter=(q=query)=>catalog.filter(w=>{
   if(selected==='Favoritos'&&!favorite(w))return false;
   if(selected!=='Todos'&&selected!=='Favoritos'&&w.type!==selected)return false;
   if(selected==='Pintura'&&painting!=='Todos los cuadros'&&(painting==='Otros'?paintingRooms.slice(1,-1).includes(w.category):w.category!==painting))return false;
   const needle=norm(q).trim();return !needle||needle.split(/\s+/).every(t=>norm([w.title,w.artist,w.museum,w.year,w.category,w.type].join(' ')).includes(t));
  });
  const featured=w=>{const entries=filter();return entries.includes(w)?entries:catalog};
  function gallery(){
   const f=screen('🏛️ Museo de Diana','Explora el arte y los lugares más increíbles del mundo.',exit);
   node(f,'h3','¡Bienvenida a tu museo!');
   const passport=node(f,'div','','m310Passport');
   const seen=node(passport,'strong','🎟️ Mi pasaporte: '+progress.seen.length+' de '+catalog.length+' descubiertos');
   const meter=node(passport,'progress');meter.value=progress.seen.length;meter.max=catalog.length||1;meter.setAttribute('aria-label','Obras descubiertas');
   const tabs=node(f,'div','','m39Nav m310Rooms');
   for(const [key,label] of rooms){
    let n=key==='Todos'?catalog.length:key==='Favoritos'?progress.favorites.length:catalog.filter(x=>x.type===key).length;
    const b=button(tabs,label+' · '+n,()=>{selected=key;painting='Todos los cuadros';page=0;query='';gallery()},key===selected);b.setAttribute('aria-pressed',String(key===selected));
   }
   if(selected==='Pintura'){const sub=node(f,'div','','m39Nav m310Sub');for(const k of paintingRooms){if(k!=='Todos los cuadros'&&k!=='Otros'&&!catalog.some(x=>x.type==='Pintura'&&x.category===k))continue;const b=button(sub,k,()=>{painting=k;page=0;gallery()},painting===k);b.setAttribute('aria-pressed',String(painting===k))}}
   const searchRow=node(f,'div','','m310Search');
   const inp=node(searchRow,'input');inp.type='search';inp.placeholder='Buscar obra, artista o país…';inp.setAttribute('aria-label','Buscar obra, artista, lugar o país');inp.value=query;
   button(searchRow,'Borrar',()=>{inp.value='';query='';page=0;drawCards()});
   const tools=node(f,'div','','m39Nav');
   button(tools,'🏅 Reto de esta sala',()=>quiz(filter()),true);
   button(tools,'🧠 Reto experto',()=>quiz(filter(),true));
   button(tools,'🎲 Sorpréndeme',()=>{let entries=filter();if(entries.length)detail(entries[Math.floor(Math.random()*entries.length)])});
   const result=node(f,'p','','m310Result');result.setAttribute('role','status');
   const grid=node(f,'div','','m39Grid'),pagination=node(f,'div','','m39Nav m310Page');
   function drawCards(){
    if(active!==f)return;
    const entries=filter(),total=Math.max(1,Math.ceil(entries.length/PAGE));page=Math.max(0,Math.min(page,total-1));
    grid.replaceChildren();pagination.replaceChildren();
    result.textContent=entries.length+(entries.length===1?' obra':' obras')+(entries.length?' · Mostrando '+(page*PAGE+1)+'–'+Math.min(entries.length,(page+1)*PAGE):' · Prueba otra búsqueda');
    for(const w of entries.slice(page*PAGE,(page+1)*PAGE)){
      const b=button(grid,'',()=>detail(w));b.className='m39Card';b.setAttribute('aria-label','Ver '+w.title+', '+w.artist);
      image(b,w);node(b,'strong',w.title);node(b,'small',w.artist+' · '+w.year);node(b,'span',(favorite(w)?'⭐ ':progress.seen.includes(w.id)?'✓ ':'')+typeEmoji(w.type)+' '+w.type,'m310Badge');
    }
    if(!entries.length)node(grid,'p',selected==='Favoritos'?'Abre una obra y toca su estrella para guardarla aquí.':'No se han encontrado resultados.');
    if(total>1){let prev=button(pagination,'⬅️ Anterior',()=>{page--;drawCards();$('scene').scrollTop=0});prev.disabled=page===0;node(pagination,'strong','Página '+(page+1)+' de '+total);let next=button(pagination,'Siguiente ➡️',()=>{page++;drawCards();$('scene').scrollTop=0},true);next.disabled=page===total-1}
   }
   inp.addEventListener('input',()=>{query=inp.value;page=0;drawCards()});drawCards();
  }
  function detail(w){
   markSeen(w);const entries=featured(w),i=entries.indexOf(w);
   const f=screen(typeEmoji(w.type)+' '+w.title,'Observa la imagen, descubre su historia y busca los detalles.',gallery);
   const layout=node(f,'div','','m39Detail'),frame=node(layout,'div','','m39BigFrame'),desc=node(layout,'div','','m39DetailText');
   image(frame,w);button(frame,'🔍 Ver imagen grande',()=>zoom(w));const fav=button(frame,favorite(w)?'★ Quitar de favoritos':'☆ Guardar en favoritos',()=>{toggleFavorite(w);fav.textContent=favorite(w)?'★ Quitar de favoritos':'☆ Guardar en favoritos';fav.setAttribute('aria-pressed',String(favorite(w)))});fav.setAttribute('aria-pressed',String(favorite(w)));
   node(desc,'h3',w.title);node(desc,'div',w.artist,'m39Artist');node(desc,'small',w.year+' · '+w.museum);
   node(desc,'p',w.summary);node(desc,'p','🔎 Busca: '+w.look,'m39Look');
   if(w.fact){const fact=node(desc,'div','','m310Fact');node(fact,'strong','💡 ¿Sabías que…?');node(fact,'p',w.fact)}
   const info=node(desc,'details');node(info,'summary','Créditos de la obra y fotografía');node(info,'p',w.title+' · '+w.artist+' · '+w.year+'. '+w.museum+'.');node(info,'p',w.credit+' · '+w.license);original(info,w);
   const nav=node(f,'div','','m39Nav');button(nav,'⬅️ Anterior',()=>detail(entries[(i-1+entries.length)%entries.length]));button(nav,'Siguiente ➡️',()=>detail(entries[(i+1)%entries.length]),true);button(nav,'🏅 Reto',()=>quiz(entries));
  }
  function zoom(w){const f=screen('🔍 '+w.title,'Mira los detalles de la obra completa.',()=>detail(w));const frame=node(f,'div','','m39Zoom');image(frame,w);node(f,'small',w.artist+' · '+w.year)}
  function quiz(entries,expert=false){
   if(entries.length<3){const f=screen('🏅 Reto del museo','Necesitamos al menos tres obras para jugar.',gallery);button(f,'Reto de todo el museo',()=>quiz(catalog,expert),true);return}
   const order=shuffle(entries).slice(0,Math.min(expert?12:8,entries.length));let at=0,firstTry=0;
   function round(){
    const w=order[at],f=screen(expert?'🧠 Reto experto':'🏅 Reto del museo','Mira bien la imagen y elige una respuesta.',gallery);
    node(f,'div','Pregunta '+(at+1)+' de '+order.length,'m39Progress');
    const place=w.type==='Monumento'||w.type==='Arquitectura';
    const field=expert?['title',place?'museum':'artist','year','museum'][at%4]:at%2?(place?'museum':'artist'):'title';
    const question=field==='artist'?'¿Quién creó esta obra?':field==='year'?'¿De qué época o año es?':field==='museum'?(place?'¿Dónde está este lugar?':'¿Dónde se conserva la obra?'):'¿Cómo se llama esta obra o lugar?';
    node(f,'h3',question);image(f,w,'m39QuizImg');
    const pool=shuffle(catalog.filter(x=>x.type===w.type&&x[field]!==w[field])).concat(shuffle(catalog.filter(x=>x[field]!==w[field])));
    const options=[...new Set(pool.map(x=>x[field]))].slice(0,2);
    const answers=shuffle([w[field],...options]);let tried=false,done=false;
    const choices=node(f,'div','','m39Answers'),feedback=node(f,'div','','m39Feedback');feedback.setAttribute('role','status');
    for(const answer of answers){
     const b=button(choices,answer,()=>{
      if(active!==f||done)return;
      if(answer!==w[field]){tried=true;b.classList.add('m39Wrong');b.disabled=true;feedback.textContent='¡Casi! Prueba otra vez. Pista: '+(field==='title'?w.look:'Empieza por '+w[field][0]+'.');return}
      done=true;if(!tried)firstTry++;markSeen(w);b.classList.add('m39Good');for(const opt of choices.children)opt.disabled=true;feedback.textContent='¡Bien! '+w.title+' · '+w.artist+' · '+w.museum+'.';
      button(f,at===order.length-1?'🏆 Ver mi resultado':'Siguiente ➡️',()=>{at++;if(at===order.length)finish();else round()},true);
     });
    }
   }
   function finish(){
    const f=screen('🏆 ¡Exploradora del museo!','Has terminado el reto. ¡Lo importante es aprender!',gallery);
    node(f,'h3','¡'+firstTry+' de '+order.length+' a la primera!');node(f,'p','Tu pasaporte lleva '+progress.seen.length+' de '+catalog.length+' obras descubiertas.');
    if(typeof S!=='undefined'&&typeof reward==='function'&&!S.done?.Museo){reward('Museo',10);node(f,'p','Has ganado 10 monedas por tu primer reto de arte.')}
    button(f,'🖼️ Volver al museo',gallery,true);button(f,'🔄 Otro reto',()=>quiz(entries,expert));
   }
   round();
  }
  gallery();
 }
 window.dwMuseum39=start;window.dwMuseum39.cleanup=cleanup;
})();
