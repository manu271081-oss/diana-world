/* Diana World: a child-friendly collection of real public-domain artworks.
 * See CREDITOS_MUSEO.md and the individual artwork cards for sources. */
'use strict';
(()=>{
 const catalog=(window.dwMuseumPictures39||[]).filter(x=>x&&x.id&&x.image&&x.title&&x.artist&&x.source);
 let active=null;
 const cleanup=()=>{active=null};
 const shuffle=xs=>{const a=xs.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const node=(parent,tag,label='',className='')=>{const e=document.createElement(tag);if(label)e.textContent=label;if(className)e.className=className;parent.append(e);return e};
 const button=(parent,label,fn,primary=false)=>{const b=node(parent,'button',label,primary?'m39Primary':'');b.type='button';b.onclick=fn;return b};
 const image=(parent,w,cls='')=>{const im=node(parent,'img','',cls);im.src='data:image/jpeg;base64,'+w.image;im.alt=w.title+', de '+w.artist;im.decoding='async';return im};
 const original=(parent,w)=>{const a=node(parent,'a','Ficha original en Wikimedia Commons');a.href=w.source;a.target='_blank';a.rel='noopener noreferrer';return a};
 function start(back){
  cleanup();
  const exit=typeof back==='function'?back:()=>closePanel();
  let selected='Todos';
  function screen(title,description,backFn){
   show(title,'',description,[]);
   const sc=$('scene');sc.className='museum39Scene';sc.replaceChildren();sc.scrollTop=0;
   const f=node(sc,'div','','museum39');
   active=f;
   control($('actions'),'↩ Volver',backFn);
   return f;
  }
  function gallery(){
   const f=screen('🖼️ Museo de Diana','Visita cuadros de artistas famosos. Mira, descubre y juega.',exit);
   node(f,'h3','¡Bienvenida a tu museo!');
   node(f,'p','Cada cuadro cuenta una historia. Pulsa uno para descubrir quién lo pintó.');
   const nav=node(f,'div','','m39Nav');
   for(const g of ['Todos','Retratos','Paisajes','Vida cotidiana']){
    const b=button(nav,g,()=>{selected=g;gallery()},g===selected);b.setAttribute('aria-pressed',String(g===selected));
   }
   button(nav,'🏅 Reto de arte',quiz,true);
   const artworks=selected==='Todos'?catalog:catalog.filter(w=>w.category===selected);
   node(f,'small',artworks.length+' cuadros · Imágenes de las obras originales');
   const grid=node(f,'div','','m39Grid');
   for(const w of artworks){const b=button(grid,'',()=>detail(w));b.className='m39Card';b.setAttribute('aria-label','Ver '+w.title+', de '+w.artist);image(b,w);node(b,'strong',w.title);node(b,'small',w.artist+' · '+w.year)}
   if(!artworks.length)node(f,'p','No se han cargado cuadros de esta sala. Vuelve a Todos.');
  }
  function detail(w){
   const f=screen('🖼️ '+w.title,'Observa el cuadro y conoce al artista.',gallery);
   const layout=node(f,'div','','m39Detail'),frame=node(layout,'div','','m39BigFrame'),desc=node(layout,'div','','m39DetailText');
   image(frame,w);button(frame,'🔍 Ver cuadro grande',()=>zoom(w));
   node(desc,'h3',w.title);node(desc,'div',w.artist,'m39Artist');node(desc,'small',w.year+' · '+w.museum);
   node(desc,'p',w.summary);node(desc,'p','🔎 Busca: '+w.look,'m39Look');
   const info=node(desc,'details');node(info,'summary','Créditos de la obra');
   node(info,'p',w.title+' · '+w.artist+' · '+w.year+'. '+w.museum+'. Reproducción digital en '+w.license.toLowerCase()+'.');
   original(info,w);
   const nav=node(f,'div','','m39Nav'),i=catalog.indexOf(w);
   button(nav,'⬅️ Anterior',()=>detail(catalog[(i-1+catalog.length)%catalog.length]));button(nav,'Siguiente ➡️',()=>detail(catalog[(i+1)%catalog.length]),true);
   button(nav,'🏅 Reto de arte',quiz);
  }
  function zoom(w){
   const f=screen('🔍 '+w.title,'Mira los detalles de la obra. No está recortada.',()=>detail(w));
   const frame=node(f,'div','','m39Zoom');image(frame,w);node(f,'small',w.artist+' · '+w.year);
  }
  function quiz(){
   if(catalog.length<3){const f=screen('🏅 Reto de arte','Necesitamos más cuadros para jugar.',gallery);button(f,'Volver al museo',gallery,true);return;}
   const order=shuffle(catalog).slice(0,Math.min(8,catalog.length));
   let at=0,firstTry=0;
   function round(){
    const w=order[at],f=screen('🏅 Reto de arte','Mira bien el cuadro y elige una respuesta.',gallery);
    node(f,'div','Pregunta '+(at+1)+' de '+order.length,'m39Progress');
    const field=at%2?'artist':'title',question=field==='artist'?'¿Quién pintó este cuadro?':'¿Cómo se llama este cuadro?';
    node(f,'h3',question);image(f,w,'m39QuizImg');
    const options=shuffle([...new Set(catalog.filter(x=>x[field]!==w[field]).map(x=>x[field]))]).slice(0,2);
    const answers=shuffle([w[field],...options]);
    let tried=false,done=false;
    const choices=node(f,'div','','m39Answers'),feedback=node(f,'div','','m39Feedback');
    feedback.setAttribute('role','status');
    for(const answer of answers){
     const b=button(choices,answer,()=>{
      if(active!==f||done)return;
      if(answer!==w[field]){tried=true;b.classList.add('m39Wrong');b.disabled=true;feedback.textContent='¡Casi! Prueba otra vez. Pista: '+(field==='artist'?'su nombre empieza por '+w.artist[0]+'.':w.look);return;}
      done=true;if(!tried)firstTry++;
      b.classList.add('m39Good');for(const opt of choices.children)opt.disabled=true;
      feedback.textContent='¡Bien! '+w.title+' es de '+w.artist+'.';
      button(f,at===order.length-1?'🏆 Ver mi resultado':'Siguiente ➡️',()=>{at++;if(at===order.length)finish();else round()},true);
     });
    }
   }
   function finish(){
    const f=screen('🏆 ¡Artista del museo!','Has terminado el reto. ¡Lo importante es aprender!',gallery);
    node(f,'h3','¡'+firstTry+' de '+order.length+' a la primera!');
    node(f,'p','Ya conoces un poquito mejor estas obras. Visítalas otra vez cuando quieras.');
    if(typeof S!=='undefined'&&typeof reward==='function'&&!S.done?.Museo){reward('Museo',10);node(f,'p','Has ganado 10 monedas por tu primer reto de arte.')}
    button(f,'🖼️ Volver a los cuadros',gallery,true);button(f,'🔄 Otro reto',quiz);
   }
   round();
  }
  gallery();
 }
 window.dwMuseum39=start;
 window.dwMuseum39.cleanup=cleanup;
})();
