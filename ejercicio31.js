'use strict';
(()=>{
 const paths={
  walk:'M65 47v34m0-31L43 65m22-15 25 7M65 81 48 109m17-28 25 20',
  reach:'M65 48v34m0-30L42 26m23 26 23-26M65 82 48 111m17-29 17 29',
  balance:'M64 48v36m0-30H29m35 0h35M64 84v27m0-27 21 9 10-13',
  wall:'M84 45 68 78 47 108m23-32 4 33M83 47 100 51 115 45m4-22v90',
  slow:'M65 47v35m0-30-26 20m26-20 26 20M65 82l-18 29m18-29 18 29',
 };
 const moves={
  walk:['Marcha suave','Anda en el sitio, despacio. Mueve los brazos como cuando paseas.',12,'walk','👟'],
  reach:['Toca las nubes','Estira los brazos hacia arriba sin forzar. Bájalos despacito y repite.',10,'reach','☁️'],
  balance:['El flamenco','Sujétate a una pared si quieres. Levanta un pie un poquito y luego prueba con el otro.',10,'balance','🦩'],
  wall:['Empuja la pared','Pon las palmas en una pared firme. Acércate un poquito doblando los codos y vuelve. Hazlo suave.',10,'wall','🧱'],
  clap:['Palmas suaves','Da dos palmas suaves. Haz una pausa y vuelve a empezar.',10,'reach','👏'],
  sway:['Lado a lado','Inclínate un poquito a un lado y al otro. Quédate en tu sitio.',12,'balance','🎵'],
  toes:['Talones y puntas','Toca el suelo con la punta de un pie. Cambia de pie cuando quieras.',10,'walk','👣'],
  slow:['Pausa de nubes','Relaja los hombros y respira con calma, sin aguantar el aire.',10,'slow','🍃'],
 };
 const games=[
  ['Despertar del bosque','🌳',['walk','reach','slow']],
  ['Paseo de animales','🦩',['walk','balance','slow']],
  ['Pequeña exploradora','🧭',['reach','wall','slow']],
 ];
 const dances=[
  ['Desfile de palmas','👏',['clap','walk','slow']],
  ['Baile de las nubes','☁️',['reach','sway','slow']],
  ['Pasos suaves','👣',['toes','clap','slow']],
 ];
 let dispose=null;
 function stop(){const old=dispose;dispose=null;old?.()}
 const svgNS='http://www.w3.org/2000/svg';
 function illustrate(code){
  const doc=document,svg=doc.createElementNS(svgNS,'svg');svg.setAttribute('viewBox','0 0 130 126');svg.setAttribute('aria-hidden','true');
  Object.assign(svg.style,{width:'min(145px,36vw)',height:'auto',display:'block',margin:'0 auto'});
  function shape(tag,attrs){const n=doc.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));svg.append(n)}
  shape('circle',{cx:65,cy:63,r:58,fill:'#fff6d8'});
  shape('path',{d:paths[code],fill:'none',stroke:'#63468a','stroke-width':6,'stroke-linecap':'round','stroke-linejoin':'round'});
  shape('circle',{cx:code==='wall'?88:65,cy:code==='wall'?33:34,r:9,fill:'#f7bf9c',stroke:'#63468a','stroke-width':3});
  return svg;
 }
 function start(back,dance=false){
  stop();
  const goBack=typeof back==='function'?back:()=>closePanel();
  // One short session can earn a few coins per local calendar day.
  function today(){const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')}
  function pane(title,desc,exit){
   show(title,'',desc,[]);
   const scene=$('scene');scene.className='playroom';
   const f=document.createElement('div');
   f.style.cssText='display:grid;align-content:start;justify-items:center;gap:12px;width:100%;padding:14px;box-sizing:border-box;text-align:center;color:#513969';
   scene.replaceChildren(f);
   control($('actions'),'↩ Volver',exit);
   return f;
  }
  function text(parent,tag,copy,style){const el=document.createElement(tag);el.textContent=copy;if(style)el.style.cssText=style;parent.append(el);return el}
  function row(parent){const x=document.createElement('div');x.style.cssText='display:flex;flex-wrap:wrap;justify-content:center;gap:8px;max-width:100%';parent.append(x);return x}
  let clock=false;
  function menu(){
   const f=pane(dance?'Baila con Diana':'Haz ejercicio, Diana',dance?'Juega con pasos y palmas. El ritmo lo pones tú.':'Tres juegos cortitos para moverte a tu aire.',goBack);
   text(f,'p','Pide permiso a un adulto y despeja un poquito el espacio. Si algo te molesta o no te apetece, para o sáltalo.','margin:0;max-width:34ch;line-height:1.4');
   const options=document.createElement('label'),cb=document.createElement('input');cb.type='checkbox';cb.checked=clock;cb.onchange=()=>{clock=cb.checked};
   options.append(cb,document.createTextNode(' Quiero un reloj que me acompañe'));f.append(options);
   const choices=row(f);for(const game of dance?dances:games)control(choices,game[1]+' '+game[0],()=>session(game,0,0));
   text(f,'small','Sin cámara. Tú decides cuándo empezar y cuándo has terminado.');
  }
  function finish(done){
   const f=pane('¡Bien hecho!','Gracias por tomarte un ratito para moverte.',menu);
   text(f,'p',done?'✨ Terminaste tu paseo. Descansa un poquito si te apetece.':'🍃 Puedes volver y probar otro paseo cuando quieras.');
   if(done&&typeof S!=='undefined'&&typeof save==='function'&&S.exercise31Day!==today()){
    S.exercise31Day=today();
    S.coins=(Number(S.coins)||0)+5;
    (S.done ||= {}).Ejercicio=(Number(S.done.Ejercicio)||0)+1;
    save();text(f,'strong','🪙 +5 monedas','background:#fff0a8;padding:8px 12px;border-radius:20px');
   }
   control(f,'Elegir otro paseo',menu);
  }
  function session(game,i,done){
   if(i>=game[2].length){finish(done);return}
   const [label,hint,seconds,key,icon]=moves[game[2][i]];
   const f=pane(game[1]+' '+game[0],'Paso '+(i+1)+' de '+game[2].length,menu);
   f.append(illustrate(key));
   text(f,'strong',icon+' '+label,'font-size:clamp(18px,4vw,25px)');
   text(f,'p',hint,'margin:0;max-width:34ch;line-height:1.4');
   let remaining=seconds,t=null,deadline=0,dead=false;
   function clear(){if(t!==null){clearInterval(t);t=null}}
   function renderClock(){clockText.textContent=remaining>0?'⏱️ '+remaining+' s':'✨ Reloj terminado. Sigue cuando quieras.';timerButton.textContent=t!==null?'⏸ Pausa':remaining===seconds?'▶ Iniciar reloj':remaining?'▶ Continuar':'↺ Repetir reloj'}
   function pause(){if(t!==null){remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));clear();renderClock()}}
   const clockText=text(f,'span','');
   clockText.hidden=!clock;
   const buttons=row(f);
   const timerButton=control(buttons,'▶ Iniciar reloj',()=>{
    if(dead||document.hidden)return;
    if(t!==null){pause();return}
    if(!remaining)remaining=seconds;
    deadline=Date.now()+1000*remaining;
    t=setInterval(()=>{
     remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));
     if(!remaining)clear();
     renderClock();
    },200);
    renderClock();
   });
   timerButton.hidden=!clock;if(clock)renderClock();
   control(buttons,'✅ Hecho',()=>{if(!dead)session(game,i+1,done+1)});
   control(buttons,'Saltar paso',()=>{if(!dead)session(game,i+1,done)});
   const visibility=()=>{if(document.hidden)pause()};
   document.addEventListener('visibilitychange',visibility);
   dispose=()=>{dead=true;clear();document.removeEventListener('visibilitychange',visibility)};
  }
  menu();
 }
 start.cleanup=stop;
 window.dwExercise31=start;
 window.dwDance31=(back)=>start(back,true);
})();
