(function(){
 'use strict';
 const designs={
   Construcciones:['🧱','🟦','🟨','🟥','🟩','🪟','🚪','🏠'],
   Acuario:['🐠','🐟','🐡','🪸','🐚','🫧','🌿'],
   Mariposario:['🦋','🌸','🌻','🌿','🌳','🍄']
 };
 const colors=[['Coral','#f89896'],['Azul','#8cbae5'],['Verde','#9dcf9d'],['Amarillo','#ffe090'],['Violeta','#cbb2ec']];
 function state(){
   if(!S.nature33||typeof S.nature33!=='object')S.nature33={};
   if(!S.nature33.earned||typeof S.nature33.earned!=='object')S.nature33.earned={};
   return S.nature33;
 }
 function make(tag,text='',css=''){
   const el=document.createElement(tag);el.textContent=text;el.style.cssText=css;return el;
 }
 function button(el,text,fn,disabled=false){
   const b=make('button',text,'min-height:44px;padding:8px 12px;white-space:normal');b.type='button';b.onclick=fn;b.disabled=disabled;el.append(b);return b;
 }
 function row(root){const r=make('div','','display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%;margin-block:3px');root.append(r);return r}
 function returnToGames(){adventures24()}
 function base(title,description,legacy,back=returnToGames){
   show(title,'',description,[]);
   const sc=$('scene');sc.className='dwEnglish';sc.style.cssText='max-height:none;min-height:0;overflow:auto;align-items:flex-start;justify-content:center';
   const wrap=make('div','','width:min(100%,760px);padding:10px;display:grid;gap:8px;text-align:center;margin:auto');sc.append(wrap);
   button($('actions'),'↩ Aventuras',back);
   if(legacy)button($('actions'),'📁 Mis diseños anteriores',()=>{
     build24(legacy,designs[legacy]);
     button($('actions'),'↩ Taller nuevo',legacy==='Construcciones'?dwBuild33:legacy==='Acuario'?dwAquarium33:dwButterfly33);
   });
   return wrap;
 }
 function announce(root,text){
   const p=make('p',text,'font-size:clamp(14px,3vw,19px);margin:2px;min-height:24px;color:#513866');
   p.setAttribute('role','status');root.append(p);return p;
 }
 function finish(id,caption,n){
   const st=state();
   if(st.earned[id])return false;
   st.earned[id]=true;reward(caption,n);return true;
 }

 const works=[['🏡 Casita azul',[1,1,1,0]],['🏫 Escuela amarilla',[0,3,3,4]],['🌿 Refugio verde',[3,2,2,1]],['📐 Plano simétrico',[null,null,null,null],'Las dos paredes son iguales. Base y tejado también coinciden, pero no con las paredes.',d=>d[1]===d[2]&&d[0]===d[3]&&d[0]!==d[1]],['🌈 Paredes de colores',[null,null,null,4],'Paredes de distinto color, base como la pared izquierda y tejado violeta.',d=>d[1]!==d[2]&&d[0]===d[1]&&d[3]===4],['🪟 Tu edificio de cuatro colores',[null,null,null,null],'Usa cuatro colores diferentes, uno para cada pieza.',d=>new Set(d).size===4]];
 const sections=['🧱 Base','▰ Pared izquierda','▰ Pared derecha','🔺 Tejado'];
 window.dwBuild33=function(){
   const st=state();const root=base('🧱 Construcciones','Construye por capas. Puedes seguir un plano o inventar el tuyo.','Construcciones');
   const modes=row(root);
   function build(index){
     const root=base(index<0?'🎨 Construcción libre':works[index][0],index<0?'Elige la pieza y el color. Prueba combinaciones sin reloj.':'Mira el plano de color y construye en orden.','Construcciones',dwBuild33);
     const spec=index<0?null:works[index][1];
     const k=index<0?'libre':'plano'+index;
     const all=st.build||(st.build={});
     const data=Array.isArray(all[k])&&all[k].length===4?all[k]:[null,null,null,null];
     let selected=data.findIndex(x=>x===null);if(selected<0)selected=0;
     const art=make('div','','position:relative;display:grid;grid-template-rows:80px 84px 30px;justify-content:center;background:linear-gradient(#d5f3ff 72%,#cbefcc 72%);padding:15px 4px;border-radius:20px;max-width:620px;width:100%;margin:auto');
     const roof=make('div','','width:210px;height:80px;clip-path:polygon(50% 0,100% 100%,0 100%);background:#ffffffa8;margin:auto');
     const walls=make('div','','display:grid;grid-template-columns:repeat(2,1fr);margin:auto;width:180px;height:84px;gap:2px;');
     const left=make('div','','display:grid;place-items:center;font-size:30px;background:#ffffffa8;border-radius:4px');
     const right=make('div','','display:grid;place-items:center;font-size:30px;background:#ffffffa8;border-radius:4px');
     walls.append(left,right);
     const floor=make('div','','width:200px;height:23px;border-radius:8px;background:#ffffffa8;margin:auto');
     art.append(roof,walls,floor);art.setAttribute('aria-hidden','true');root.append(art);
     if(spec)root.append(make('p',works[index][2]||spec.map((c,i)=>sections[i]+' '+colors[c][0]).join(' · '),'font-size:14px;margin:2px'));
     const controls=row(root), palette=row(root);
     const msg=announce(root,'');
     const choices=sections.map((s,i)=>button(controls,s,()=>{selected=i;sync()}));
     colors.forEach(([label,c],i)=>{
       const b=button(palette,label,()=>{
         if(spec&&selected>0&&data.slice(0,selected).includes(null)){msg.textContent='Empieza por la base y pon las piezas de abajo primero.';return}
         data[selected]=i;all[k]=data;save();sync();
       });
       b.style.background=c;
     });
     function sync(){
       [floor,left,right,roof].forEach((el,i)=>el.style.background=colors[data[i]]?.[1]||'#ffffffa8');
       left.textContent=data[1]===null?'':'🪟';right.textContent=data[2]===null?'':'🚪';
       choices.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===selected));b.style.outline=selected===i?'3px solid #6d3b86':''});
       msg.textContent='Ahora: '+sections[selected]+'. Elige el color.';
     }
     sync();
     const foot=row(root);
     if(spec)button(foot,'✅ Comprobar plano',()=>{
       const rule=works[index][3];
       if(rule&&(data.includes(null)||!rule(data))){msg.textContent=data.includes(null)?'Pon color en las cuatro piezas.':'Aún no cumple el plano. Vuelve a leer la pista y prueba otro color.';return}
       const miss=rule?-1:spec.findIndex((c,i)=>data[i]!==c);
       if(miss>=0){selected=miss;sync();msg.textContent='Mira el plano: '+sections[miss]+' lleva '+colors[spec[miss]][0].toLowerCase()+'.';return}
       const first=finish('build'+index,'Construcciones',6);
       msg.textContent=first?'¡Plano completado! Tu edificio está listo.':'¡El edificio sigue perfecto! Ya guardaste esta estrella.';
     });
     else button(foot,'Guardar mi construcción',()=>{all[k]=data;save();msg.textContent='Dibujo guardado en Construcción libre.'});
   }
   for(const [i,[name]] of works.entries())button(modes,name+(st.earned['build'+i]?' ⭐':''),()=>build(i));
   button(modes,'🎨 Construcción libre',()=>build(-1));
 };

 const fish=[['🐠','Pez tropical','🪸 Coral'],['🐟','Pez azul','🌿 Plantas'],['🐡','Pez globo','🐚 Escondite']];
 window.dwAquarium33=function(){
   const root=base('🐠 Acuario','Cuida el agua y prepara el refugio antes de dar de comer. Elige un pez.','Acuario');
   const picks=row(root), st=state();
   fish.forEach(([icon,name],i)=>button(picks,icon+' '+name+(st.earned['fish'+i]?' ⭐':''),()=>care(i)));
   button(picks,'🔬 Revisar el acuario',()=>diagnose(0));
   function diagnose(i){
     const drills=[
       ['Agua que necesita el filtro',1,0,0],
       ['Un pez con hambre y sin refugio',0,1,1],
       ['Revisión completa',2,1,1]
     ];
     const [label,dirt,hunger,needHome]=drills[i];
     const root=base('🔬 '+label,'Tú eliges el orden según las señales. Pulsa «Comprobar» cuando todo esté listo.','Acuario',dwAquarium33);
     let mud=dirt, hungry=hunger, hide=needHome;
     const read=make('p','','min-height:50px;border-radius:20px;padding:12px;background:#d6f1f8');root.append(read);
     const msg=announce(root,'Lee las señales antes de actuar.');
     const tools=row(root);
     function draw(){read.textContent=(mud?'💧 Agua turbia · '+mud:'💧 Agua limpia')+' | '+(hungry?'🐠 Tiene hambre':'🐠 Ya ha comido')+' | '+(hide?'❔ Sin refugio':'🪸 Con refugio')}
     button(tools,'💧 Pasar el filtro',()=>{if(mud)mud--;else msg.textContent='El agua ya está limpia.';draw()});
     button(tools,'🪸 Poner un refugio',()=>{hide=0;draw()});
     button(tools,'🥣 Dar una pizca',()=>{if(mud){msg.textContent='Primero limpia el agua.';return}if(!hungry){msg.textContent='Ya comió. No hace falta más.';return}hungry=0;draw()});
     button(tools,'✅ Comprobar',()=>{
       if(mud||hungry||hide){msg.textContent='Todavía hay alguna señal por atender.';return}
       finish('fish-diagnose'+i,'Acuario',7);
       msg.textContent='¡Acuario listo! Has atendido todas las señales.';
       for(const b of tools.children)b.disabled=true;
       button(tools,i<2?'Reto siguiente →':'Otra revisión',()=>diagnose((i+1)%3));
     });
     draw();
   }
   function care(i){
     const [icon,name,home]=fish[i];
     const root=base(icon+' '+name,'Mira qué necesita tu pez en cada paso.','Acuario',dwAquarium33);
     const art=make('div','','display:grid;place-items:center;min-height:150px;aspect-ratio:3/1;border:5px solid #7eaedb;border-radius:34px;background:linear-gradient(#9beee9,#5e9fe8);font-size:clamp(32px,10vw,62px);overflow:hidden');
     art.setAttribute('aria-hidden','true');root.append(art);
     const status=announce(root,'');
     const actions=row(root);
     let step=0;
     const tips=['1 / 3 · El filtro mantiene limpia el agua.','2 / 3 · Dale un refugio donde pueda esconderse.','3 / 3 · Dale solo una pizca de comida.','¡Agua limpia, escondite y comida!'];
     function draw(){art.textContent=(step?'🫧 ':'')+icon+(step>=2?' '+home.split(' ')[0]:'')+(step===3?' ✨':'');status.textContent=tips[step]}
     function doStep(n,label){
       if(n!==step){status.textContent=n<step?'Esa tarea ya está hecha.':tips[step];return}
       step++;draw();
       if(step===3){finish('fish'+i,'Acuario',6);for(const b of actions.children)b.disabled=true;button(actions,'Cuidar a otro pez',dwAquarium33)}
     }
     button(actions,'💧 Limpiar el agua',()=>doStep(0));button(actions,home,()=>doStep(1));button(actions,'🥣 Dar una pizca',()=>doStep(2));draw();
   }
 };

 const gardens=[['🌼 Flores del prado','🌼'],['🌻 Girasoles','🌻'],['🌸 Jardín rosado','🌸']];
 window.dwButterfly33=function(){
   const root=base('🦋 Mariposario','Cultiva flores y acompaña a la mariposa desde que es un huevo.','Mariposario');
   const picks=row(root), st=state();
   gardens.forEach(([name],i)=>button(picks,name+(st.earned['garden'+i]?' ⭐':''),()=>garden(i)));
   button(picks,'🔎 Ordena la metamorfosis',()=>order(0));
   button(picks,'🌺 Sendero de néctar',()=>nectar(0));
   function order(level){
     const root=base('🔎 Ordena la metamorfosis','Toca cada etapa en orden, de la primera a la última.','Mariposario',dwButterfly33);
     const signs=['🥚 Huevo','🐛 Oruga','🍂 Crisálida','🦋 Mariposa'];
     const orders=[[2,0,3,1],[1,3,0,2],[3,2,1,0]];
     const examples=['Primero aparece un huevo.','¿Qué va entre el huevo y la crisálida?','Completa el ciclo sin mirar el ejemplo.'];
     root.append(make('p',examples[level]));
     const result=announce(root,'Todavía no has colocado ninguna etapa.');
     const tap=row(root);let next=0;
     for(const i of orders[level])button(tap,signs[i],()=>{
       if(next!==i){result.textContent='Esa etapa va en otro lugar. Prueba otra.';return}
       next++;result.textContent=signs.slice(0,next).join(' → ');
       if(next===4){finish('garden-order'+level,'Mariposario',6);for(const b of tap.children)b.disabled=true;button(tap,level===2?'Volver al mariposario':'Otra mezcla →',level===2?dwButterfly33:()=>order(level+1))}
     });
   }
   function nectar(level){
     const trails=[[0,1],[1,2,0],[2,1,0,2]];
     const blossoms=['🌼 Margarita','🌻 Girasol','🌸 Flor rosa'];
     const route=trails[level];
     const root=base('🌺 Sendero de néctar','Guía a la mariposa de flor en flor, siguiendo la pista.','Mariposario',dwButterfly33);
     const trail=make('p',route.map(i=>blossoms[i]).join(' → '));root.append(trail);
     const status=announce(root,'Primera parada de '+route.length+'.');
     const taps=row(root);let stage=0;
     if(level>0)button(taps,'Mostrar / ocultar pista',()=>{trail.hidden=!trail.hidden});
     for(const [i,name] of blossoms.entries())button(taps,name,()=>{
       if(route[stage]!==i){status.textContent='La mariposa busca otra flor. Puedes mirar la pista.';return}
       stage++;
       if(stage===route.length){finish('garden-nectar'+level,'Mariposario',6);status.textContent='🦋 ¡Visitaste todas las flores!';for(const b of taps.children)b.disabled=true;button(taps,level===2?'Volver al mariposario':'Ruta más larga →',level===2?dwButterfly33:()=>nectar(level+1));return}
       status.textContent='🦋 '+stage+' de '+route.length+' flores visitadas.';
     });
   }
   function garden(i){
     const [title,flower]=gardens[i];
     const root=base(title,'¿Qué necesita ahora la mariposa? Toca la acción adecuada.','Mariposario',dwButterfly33);
     const art=make('div','','display:grid;place-items:center;min-height:150px;aspect-ratio:3/1;border:4px solid #9ed5a7;border-radius:26px;background:linear-gradient(#e9f4ff 64%,#c9efbc 64%);font-size:clamp(32px,10vw,62px)');
     art.setAttribute('aria-hidden','true');root.append(art);
     const stage=make('h3','','margin:0');root.append(stage);const status=announce(root,'');const actions=row(root);
     let step=0;
     const sequence=[
       ['🌱 Preparar el jardín','🌱 Planta flores','A las mariposas les gusta el néctar de las flores.','🌱'],
       ['🥚 Huevo sobre una hoja','🔍 Observar el huevo','Mira el huevito sin tocarlo.','🍃 🥚'],
       ['🐛 Oruga','🍃 Dar hojas','La oruga come hojas para crecer.','🐛 🍃'],
       ['🍂 Crisálida','⏳ Esperar con calma','La oruga se transforma dentro. En la naturaleza tarda varios días.','🍂'],
       ['🦋 Mariposa','🌼 Acercar a las flores','La mariposa adulta busca néctar.','🦋 '+flower],
       ['🌟 Ciclo completo','','Huevo → oruga → crisálida → mariposa.','🦋 '+flower+' ✨']
     ];
     function sync(){const [label,,tip,a]=sequence[step];stage.textContent=label;status.textContent=tip;art.textContent=a}
     sequence.slice(0,5).forEach(([,label],n)=>button(actions,label,()=>{
       if(step!==n){status.textContent=n<step?'Ese paso ya está hecho.':'Primero: '+sequence[step][1];return}
       step++;sync();
       if(step===5){finish('garden'+i,'Mariposario',6);for(const b of actions.children)b.disabled=true;button(actions,'Visitar otro jardín',dwButterfly33)}
     }));
     sync();
   }
 };
})();
