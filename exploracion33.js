'use strict';
;(()=>{
  const landmarks=[
    ['🌲','el pino','Pino'],['💧','la cascada','Cascada'],['🪨','la roca','Roca'],
    ['🌷','las flores','Flores'],['⛺','el campamento','Campamento'],['🌉','el puente','Puente'],
    ['🐚','la playa','Playa'],['🛶','el muelle','Muelle'],['🏮','el farol','Farol']
  ];
  const routes=[[5,8],[0,2,1],[6,3,4],[1,7,8],[2,5,4,0],[7,4,3,6]];
  const terrain=['Paseo por el valle','Orillas del río','Bosque tras la lluvia','Travesía de la costa','Caminos del farol','Ruta de los exploradores'];
  const fences=[[],['1-4'],['3-4','6-7'],['1-4','4-7'],['4-5','1-2','3-6'],['0-1','4-5','4-7']];
  const relics=['Concha brillante','Llave del río','Medalla del bosque','Brújula de la costa','Farol de oro','Cofre de las seis rutas'];
  const directions=[['⬆ Arriba',0,-1,'arriba'],['⬅ Izquierda',-1,0,'izquierda'],['➡ Derecha',1,0,'derecha'],['⬇ Abajo',0,1,'abajo']];
  function nextPosition(position,dx,dy,index){
    const x=position%3+dx,y=Math.floor(position/3)+dy;if(x<0||x>2||y<0||y>2)return -1;
    const dest=y*3+x,key=[position,dest].sort((a,b)=>a-b).join('-');
    return fences[index].includes(key)?-1:dest;
  }
  function way(start,end,index){
    const seen=new Set([start]),queue=[[start,null]];
    while(queue.length){
      const [pos,first]=queue.shift();if(pos===end)return first;
      for(const [,dx,dy,name] of directions){
        const next=nextPosition(pos,dx,dy,index);
        if(next<0||seen.has(next))continue;
        seen.add(next);queue.push([next,first||name]);
      }
    }
    return null;
  }
  const clue=['Crezco alto y tengo agujas verdes.','Caigo desde lo alto y hago mucho ruido.','Soy dura y no me lleva el viento.','En primavera puedes olernos.','Aquí puedes dormir bajo una lona.','Me cruzas para pasar por encima del río.','Aquí se juntan la arena y el mar.','Aquí se ata la barca para que no se vaya.','Al anochecer ayudo a ver el camino.'];
  const animals=[
    {name:'Dinosaurio de cuello largo',pieces:['cabeza','cuello','costillas','patas','cola'],fact:'Un cuello largo podía ayudarle a llegar a hojas altas.'},
    {name:'Dinosaurio de tres cuernos',pieces:['cabeza','costillas','patas delanteras','patas traseras','cola'],fact:'El triceratops tenía tres cuernos y un escudo detrás de la cabeza.'},
    {name:'Dinosaurio con placas',pieces:['cabeza','placas','costillas','patas','cola'],fact:'El estegosaurio tenía grandes placas en el lomo.'}
  ];
  let activeClose=null;
  const make=(tag,label='',cls='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=label;return el};
  const later=(key,count)=>Math.max(0,Number.isFinite(S.done?.[key])?Math.floor(S.done[key]):0)%count;
  function css(){
    if(document.getElementById('explore33-style'))return;
    const s=make('style');s.id='explore33-style';s.textContent=`
     #scene.explore33-panel{display:block;width:min(760px,96vw);max-height:none;min-height:0;overflow:auto;overscroll-behavior:contain;background:#fff2df}
     .explore33{width:100%;display:grid;gap:12px;padding:12px clamp(8px,2.4vw,20px) 20px;text-align:center;color:#4f352d}.explore33 h3,.explore33 p{margin:0}.explore33 p{font-size:clamp(14px,3vw,18px)}
     .explore33 button,#actions .explore33-back{min-width:44px;min-height:44px;touch-action:manipulation}.explore33 button{padding:9px 12px;font-size:clamp(14px,3.8vw,18px)}
     .explore33 button[aria-pressed=true]{color:#2c421e;background:#e7f2ce;outline:2px solid #688145}
     .explore33-main{color:white;background:#566e37;box-shadow:0 3px 0 #314524}.explore33 .explore33-row{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
     .explore33 .explore33-note{min-height:2em;color:#64362d}.explore33 .explore33-card{background:#fffaf0;border:2px dashed #bb8b69;border-radius:14px;padding:10px;width:min(100%,520px);margin:auto}
     .explore33 .explore33-map{width:min(420px,100%);margin:auto;padding:7px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;background:#d7be82;border-radius:16px;box-shadow:0 5px 0 #b29760}
     .explore33-map div{min-height:60px;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:3px;background:#d8e6a3;border:2px solid #e8d2a0;border-radius:11px;font-size:clamp(12px,2.6vw,16px);overflow-wrap:anywhere}
     .explore33-map div:nth-child(n+7){background:#b1dcdc}.explore33-map div:nth-child(5){background:#f4d7a4}.explore33-map div[aria-current=true]{outline:3px solid #a3492e;outline-offset:-3px}
     .explore33-map .explore33-spot{font-size:clamp(18px,5.4vw,30px)}.explore33 .explore33-brush{display:grid;justify-items:center;gap:5px;width:min(100%,450px);margin:auto;background:#b67d50;color:#fff4df;box-shadow:0 4px 0 #8e5938}
     .explore33 .explore33-brush span{font-size:clamp(22px,6vw,52px)}.explore33 progress{width:min(360px,100%);accent-color:#6f8638;margin:auto}
     .explore33 .explore33-sketch{width:min(360px,100%);margin:auto}.explore33-sketch svg{display:block;width:100%;height:auto}.explore33 .explore33-bones{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(126px,100%),1fr));gap:7px}
    `;document.head.append(s);
  }
  function host(back){
    activeClose?.();css();
    const exit=typeof back==='function'?back:()=>closePanel();
    let closed=false,v=null;
    function clear(){
      if(v){v.monitor?.disconnect();for(const b of v.buttons)b.onclick=null;v=null}
    }
    function dispose(){
      clear();closed=true;
      if(activeClose===dispose)activeClose=null;
    }
    function button(parent,label,fn,primary=false){
      const b=make('button',label,primary?'explore33-main':'');b.type='button';
      b.onclick=()=>{if(!closed)fn()};parent.append(b);v?.buttons.add(b);return b;
    }
    function row(parent,cls='explore33-row'){const e=make('div','',cls);parent.append(e);return e}
    function note(parent,label=''){const e=make('p',label,'explore33-note');e.setAttribute('role','status');e.setAttribute('aria-live','polite');parent.append(e);return e}
    function page(title,desc){
      clear();if(activeClose===dispose)activeClose=null;
      show(title,'',desc,[]);
      if(closed)return null;
      const scene=$('scene');scene.className='explore33-panel';scene.scrollTop=0;
      const root=make('div','','explore33');scene.append(root);
      const current={buttons:new Set(),monitor:null};v=current;activeClose=dispose;
      if(typeof MutationObserver==='function'){
        const panel=$('panel');
        current.monitor=new MutationObserver(()=>{
          if(v===current&&(!root.isConnected||panel?.hidden))dispose();
        });
        current.monitor.observe(scene,{childList:true});
        if(panel)current.monitor.observe(panel,{attributes:true,attributeFilter:['hidden']});
      }
      button($('actions'),'↩ Volver al menú',()=>{dispose();exit()}).className='explore33-back';
      return root;
    }
    return {button,row,note,page};
  }
  function dwTreasure33(back){
    const game=host(back), key='Tesoro';
    let index,route,turn,pos,complete,log,hint;
    const title='🏴‍☠️ Mapa del tesoro';
    function start(){index=later(key,routes.length);route=routes[index];turn=0;pos=4;complete=false;log='';hint=false;render()}
    function step(x,y){
      if(complete)return;
      const target=nextPosition(pos,x,y,index);if(target<0)return;
      pos=target;log='Estás en '+landmarks[pos][1]+'.';render();
    }
    function inspect(){
      if(complete)return;
      if(pos!==route[turn]){log='Aquí no está. Vuelve a leer la pista o pide ayuda.';render();return}
      if(++turn===route.length){complete=true;reward(key,5);render();return}
      log='¡Pista encontrada! Sigue la siguiente.';hint=false;render();
    }
    function help(){
      if(complete)return;
      hint=true;const dir=way(pos,route[turn],index);
      log=dir?'El camino abierto empieza hacia '+dir+'.':'¡Estás en el lugar! Pulsa Buscar aquí.';render();
    }
    function render(){
      const level=index+1;
      const root=game.page(title,complete?'¡Aventura completada!':('Expedición '+level+' · '+terrain[index]));
      if(!root)return;
      if(complete){
        root.append(make('h3','💎 ¡Has encontrado el tesoro! +5 monedas'));
        root.append(make('p','Hallazgo: '+relics[index]+'. Seguiste '+route.length+' pistas.','explore33-card'));
        game.button(root,'🗺️ Otra expedición',start,true);return;
      }
      const target=route[turn], guided=index<2||hint;
      root.append(make('p','🔍 '+(turn+1)+' de '+route.length+' · '+clue[target]+' '+(guided?'Busca '+landmarks[target][1]+'.':''),'explore33-card'));
      const map=game.row(root,'explore33-map');map.setAttribute('aria-label','Mapa de lugares');
      landmarks.forEach(([icon,,name],id)=>{
        const tile=make('div'); if(id===pos){tile.setAttribute('aria-current','true');tile.setAttribute('aria-label','Estás en '+name)}
        tile.append(make('span',id===pos?'🧭 '+icon:icon,'explore33-spot'),make('span',name));map.append(tile);
      });
      if(fences[index].length)root.append(make('p','🚧 Caminos cerrados por el agua: '+fences[index].map(pair=>pair.split('-').map(x=>landmarks[Number(x)][2]).join(' ↔ ')).join(' · ')));
      const row=game.row(root);
      for(const [label,x,y] of directions){
        const onMap=pos%3+x>=0&&pos%3+x<=2&&Math.floor(pos/3)+y>=0&&Math.floor(pos/3)+y<=2;
        const blocked=nextPosition(pos,x,y,index)<0;
        const b=game.button(row,onMap&&blocked?label+' 🚧':label,()=>step(x,y));b.disabled=blocked;
      }
      game.note(root,log||'Estás en '+landmarks[pos][1]+'.');
      const controls=game.row(root);
      game.button(controls,'🔎 Buscar aquí',inspect,true);
      game.button(controls,'💡 Ayuda',help);
    }
    start();
  }
  const skeleton=[
    '<ellipse cx="22" cy="27" rx="10" ry="6"/><circle cx="18" cy="26" r="1" fill="#60472d"/>',
    '<path d="M29 30 Q31 44 45 47"/>',
    '<path d="M42 46 Q56 40 72 49 M47 46q-2 17 10 17 M53 45q-1 18 10 18 M60 46q2 15 9 13"/>',
    '<path d="M48 53L42 73h-6 M66 52l5 22h7"/>',
    '<path d="M68 48 Q79 48 93 37"/>'
  ];
  const skTr=[
    '<path d="M13 31l9 1 4 5 5-7 11 5-2 15-12 5-14-6z"/><path d="M18 42l-7-8 M24 37l-4-10 M32 37l3-10"/>',
    '<path d="M39 43q21-12 34 3 M47 42q-3 15 8 16 M54 40q0 17 10 18 M62 41q2 14 9 12"/>',
    '<path d="M45 51l-4 18h-7 M49 53l2 19h6"/>',
    '<path d="M63 51l-3 18h-5 M70 53l5 18h7"/>',
    '<path d="M72 45 Q84 53 94 43"/>'
  ];
  const skSte=[
    '<ellipse cx="20" cy="41" rx="9" ry="5"/><path d="M25 42l13 7"/>',
    '<path d="M36 42l5-11 5 8 7-14 7 11 8-10 5 16z"/>',
    '<path d="M36 48q17-13 37 1 M43 46q1 14 8 14 M50 43q1 16 8 16 M58 44q1 15 9 13"/>',
    '<path d="M42 55l-4 16h-5 M61 55l4 15h8"/>',
    '<path d="M69 51l12 5 12-9 M82 54l2-7 M89 51l3-8"/>'
  ];
  function dwFossil33(back){
    const game=host(back),key='Fósiles', artSets=[skeleton,skTr,skSte];
    const strata=[
      [['spade','brush'],['spade','brush','brush'],['spade','brush'],['spade','brush'],['spade','brush','brush']],
      [['spade','pick','brush'],['spade','brush','brush'],['spade','pick','brush'],['spade','brush'],['spade','pick','brush']],
      [['spade','pick','brush','brush'],['spade','brush'],['spade','pick','brush'],['spade','brush','brush'],['spade','pick','brush']]
    ];
    const tools=[['spade','🥄 Pala','tierra suelta'],['pick','⛏️ Pico','roca dura'],['brush','🖌️ Pincel','polvo junto al hueso']];
    const fossilClue=[
      ['Aquí van los ojos y la boca.','Une la cabeza al cuerpo.','Protegen los órganos.','Le ayudan a ponerse de pie.','Se mueve detrás del cuerpo.'],
      ['Tiene la boca y los tres cuernos.','Forman una jaula para el pecho.','Están debajo de la cabeza.','Están cerca de la cola.','Sale detrás de las patas traseras.'],
      ['Tiene ojos y boca.','Están arriba, a lo largo del lomo.','Rodean el pecho.','Sostienen el cuerpo.','Es larga y tiene puntas.']
    ];
    let index,study,buried,found,depth,tool,slot,finished,log,tip;
    const layers=()=>strata[index][found.length];
    function start(){
      index=later(key,animals.length);study=animals[index];
      buried=study.pieces.map((_,i)=>((i*3+index*2)%5));
      found=[];depth=0;tool='spade';slot=0;finished=false;log='';tip=false;render();
    }
    function dig(){
      if(finished||found.length===buried.length)return;
      const plan=layers(),target=tools.find(x=>x[0]===plan[depth]);
      if(tool!==target[0]){log='Prueba con '+target[1]+' para quitar '+target[2]+'.';render();return}
      depth++;
      if(depth===plan.length){
        const id=buried[found.length];found.push(id);depth=0;tool='spade';
        log='¡Encontraste '+study.pieces[id]+'! '+(found.length===buried.length?'Vamos a montar el esqueleto.':'Busca el siguiente resto.');
      }else log=plan[depth]==='pick'?'Aquí hay roca dura. Cambia de herramienta.':'Ya asoma un resto. Quita el polvo con cuidado.';
      render();
    }
    function fit(id){
      if(finished)return;
      if(id!==slot){log='Esa pieza va en otro sitio. Lee el nombre de la que falta.';render();return}
      slot++;tip=false;log='¡La pieza encaja!';
      if(slot===study.pieces.length){finished=true;reward(key,5)}
      render();
    }
    function preview(root){
      const box=make('div','','explore33-sketch');root.append(box);
      const parts=artSets[index];
      box.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 82" role="img" aria-label="Esqueleto con ${slot} de ${parts.length} piezas colocadas">
      <rect x="2" y="2" width="96" height="78" rx="10" fill="#e1bb83" stroke="#ad8053"/>
      ${parts.map((p,i)=>`<g stroke="${i<slot?'#fdf2d9':i===slot?'#6a4e37':'#a5805d'}" opacity="${i<=slot?1:.55}" stroke-dasharray="${i<slot?'0':'2 2'}" fill="none" stroke-width="${i<slot?'2.6':'1.4'}" stroke-linecap="round" stroke-linejoin="round">${p}</g>`).join('')}
      </svg>`;
    }
    function render(){
      const assembly=found.length===buried.length;
      const root=game.page('🦴 Excavación de fósiles',finished?'¡Has montado el esqueleto!':assembly?'Coloca cada hueso en el lugar que corresponde.':'Quita la tierra con la pala y limpia los huesos con cuidado.');
      if(!root)return;
      if(finished){
        root.append(make('h3','✨ '+study.name+' · +5 monedas'));
        preview(root);root.append(make('p',study.fact,'explore33-card'));
        game.button(root,'🧭 Otra excavación',start,true);return;
      }
      if(assembly){
        root.append(make('h3',study.name));preview(root);
        root.append(make('p',index===0||tip?'Busca la pieza que falta: '+study.pieces[slot]+'.':fossilClue[index][slot],'explore33-card'));
        if(index>0&&!tip)game.button(root,'💡 Ver el nombre',()=>{tip=true;render()});
        const tray=game.row(root,'explore33-bones');
        for(const id of found.filter(id=>id>=slot))game.button(tray,'🦴 '+study.pieces[id],()=>fit(id));
        game.note(root,log);return;
      }
      root.append(make('p','Hallazgos: '+found.length+' de '+buried.length,'explore33-card'));
      const tray=game.row(root);
      const plan=layers(), current=tools.find(x=>x[0]===plan[depth]);
      for(const [id,label] of tools.filter(x=>index>0||x[0]!=='pick')){
        const b=game.button(tray,label,()=>{tool=id;log='';render()});b.setAttribute('aria-pressed',String(tool===id));
      }
      const ground=game.button(root,'',dig,true);
      ground.classList.add('explore33-brush');
      const labels={spade:'Apartar tierra',pick:'Retirar roca',brush:'Quitar polvo'};
      const icons={spade:'🟫 🟫 🟫',pick:'🪨 ◼️ 🪨',brush:'✨ 🦴 ✨'};
      const label='Excavar: '+labels[tool];
      ground.append(make('span',icons[plan[depth]]),make('strong',label),make('small','Capa visible: '+current[2]));
      ground.setAttribute('aria-label',label);
      const meter=make('progress');meter.max=plan.length;meter.value=depth;meter.setAttribute('aria-label','Limpieza del resto');root.append(meter);
      game.note(root,log||'Toca la zona de tierra para excavar.');
    }
    start();
  }
  window.dwTreasure33=dwTreasure33;
  window.dwFossil33=dwFossil33;
  dwTreasure33.cleanup=dwFossil33.cleanup=()=>activeClose?.();
})();
