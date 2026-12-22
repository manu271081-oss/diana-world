/* Hospital de muñecos — juego ficticio de observación y cuidado. */
(() => {
  'use strict';
  const patients = [
    {name:'Lola',icon:'🧸',note:'Lola viene con un raspón de juguete en la rodilla.',symptom:'Rodilla raspada',tag:'🩹',zone:'👖 Rodilla del muñeco',tool:'🩹 Tirita de juguete',care:'🤗 Una sonrisa y un abrazo'},
    {name:'Nico',icon:'🧑‍🚀',note:'Nico, el astronauta de juguete, dice que se siente cansado.',symptom:'Cansancio',tag:'💤',zone:'🧸 Sillón de descanso',tool:'🛏️ Camita de juguete',care:'📖 Leerle un cuento'},
    {name:'Alba',icon:'🧒',note:'Alba quiere que escuches cómo suena el corazón de su muñeca.',symptom:'Revisión de su muñeca',tag:'💓',zone:'💟 Pecho de la muñeca',tool:'🩺 Estetoscopio de juguete',care:'🎵 Cantarle una canción'},
    {name:'Leo',icon:'👦',note:'Leo trae un muñeco que perdió su venda de tela.',symptom:'Brazo sin su venda',tag:'🦾',zone:'👕 Brazo de su muñeco',tool:'🧣 Venda de tela',care:'🌟 Un diploma por su visita'},
    {name:'Mía',icon:'🧒',note:'Mía llega con una muñeca a la que le falta su manta.',symptom:'Muñeca sin manta',tag:'🧣',zone:'🛋️ Cama de la muñeca',tool:'🧣 Manta de juguete',care:'🧸 Prestarle un peluche'}
  ];
  let closeActive=null;
  function cleanup(){const exit=closeActive;closeActive=null;exit?.()}
  const node=(t,text,style)=>{const e=document.createElement(t);if(text)e.textContent=text;if(style)e.style.cssText=style;return e};
  function open(back){
    cleanup();
    if(typeof back!=='function')back=()=>closePanel();
    let index=Math.max(0,Math.floor(Number(S.done?.HospitalMuñecos33)||0))%patients.length,
        p=patients[index], stage=0, selected='', rewarded=false, current=null;
    const valid=()=>current&&current.isConnected&&!$('panel').hidden;
    const status=(msg)=>{if(valid())current.querySelector('[role=status]').textContent=msg};
    const disarm=()=>{if(current){current.querySelectorAll('button').forEach(b=>b.disabled=true);current=null}};
    function button(parent,label,fn){const owner=current;const b=control(parent,label,()=>{if(current===owner&&valid())fn(b)});b.style.minHeight='44px';b.style.minWidth='44px';b.setAttribute('aria-label',label);return b}
    function page(title,msg){
      // Release own closure before invoking show, which cancels other modules.
      if(closeActive===disarm)closeActive=null;
      show('🏥 '+title,'',msg,[]);
      const sc=$('scene');sc.className='playroom';
      sc.style.cssText='max-height:none;min-height:180px;flex:1;overflow:auto;background:linear-gradient(145deg,#dcf0fa,#f3e5ff)';
      const root=node('div','', 'width:100%;max-width:760px;margin:auto;padding:16px;display:grid;gap:12px;align-content:center;text-align:center');
      sc.append(root);current=root;closeActive=disarm;
      const progress=node('p','Consulta de juguete · '+Math.min(stage+1,4)+' de 4','margin:4px;color:#604875;font-size:16px');
      const badge=node('div',p.icon,'font-size:clamp(64px,18vw,115px);background:#fff;border-radius:22px;padding:12px');
      const note=node('p');note.setAttribute('role','status');note.style.minHeight='24px';
      root.append(progress,badge,note);
      control($('actions'),'↩ Grandes aventuras',()=>{cleanup();back()});
      return root;
    }
    const group=(r)=>{const g=node('div','', 'display:flex;flex-wrap:wrap;justify-content:center;gap:10px');r.append(g);return g};
    function choices(root,arr,correct,go){
      const g=group(root);
      [...arr].sort(()=>Math.random()-.5).forEach(v=>button(g,v,()=>{if(v===correct)go();else status('Mira la ficha del paciente y prueba otra opción.')}))
    }
    function admission(){
      stage=0;selected='';const root=page('Recepción de muñecos','Escucha lo que cuenta el paciente y prepara su ficha.');
      root.append(node('h3',p.name),node('p',p.note));
      choices(root,[p.symptom,...patients.filter(v=>v!==p).slice(0,2).map(v=>v.symptom)],p.symptom,()=>{stage=1;exam()});
    }
    function exam(){
      const root=page('Consulta',p.name+' trae esta ficha. ¿Qué necesitas preparar?');
      root.append(node('h3',p.tag+' '+p.symptom),node('small','Elige la herramienta de juguete y después el lugar en el que se usa.'));
      const g=group(root),h=group(root);
      const opts=[p.tool,...patients.filter(v=>v!==p).map(v=>v.tool)].filter((v,i,a)=>a.indexOf(v)===i).slice(0,4);
      opts.sort(()=>Math.random()-.5).forEach(v=>button(g,v,b=>{selected=v;g.querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',String(q===b)));status('Herramienta seleccionada: '+v)}));
      [p.zone,...patients.filter(v=>v!==p).slice(0,2).map(v=>v.zone)].sort(()=>Math.random()-.5).forEach(v=>button(h,v,()=>{
        if(v!==p.zone||selected!==p.tool){status('Elige la herramienta y el lugar que corresponde a su ficha.');return}
        stage=2;care();
      }));
    }
    function care(){
      const root=page('Rincón de confort','¡Buen trabajo! Ahora elige una forma de acompañar al paciente.');
      const g=group(root);
      [p.care,'💬 Hablar con cariño','🎨 Hacer un dibujo'].forEach(v=>button(g,v,()=>{stage=3;finish(v)}));
    }
    function finish(v){
      const root=page('Alta de juguete','La visita ha terminado. ¡Gracias por cuidar al paciente!');
      root.append(node('h3','🎉 '+p.name+' · Visita completada'),node('p',v));
      if(!rewarded){rewarded=true;reward('HospitalMuñecos33',9)}
      root.append(node('p','🪙 +9 monedas'),node('small','Esto es un juego de muñecos. Si una persona o animal necesita ayuda de verdad, avisa a un adulto.'));
      button(group(root),'👋 Siguiente paciente',()=>open(back));
    }
    admission();
  }
  window.dwHospital33=open;window.dwHospital33.cleanup=cleanup;
})();
