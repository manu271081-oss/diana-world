function dwPaint28(){
 const $scene=document.getElementById('scene'),$actions=document.getElementById('actions');
 const palette=['#292039','#ffffff','#ff394e','#ff88be','#f5a429','#ffd947','#9cdb42','#24aa72','#55c8e5','#3867d5','#9a57dc','#8d583e'];
 const paths={
 '🐱 Gato': '<path d="M265 255Q255 213 270 145L352 190Q410 172 468 190L550 145Q565 211 553 255Q572 342 410 359Q248 343 265 255Z"/><ellipse cx="355" cy="266" rx="8" ry="12"/><ellipse cx="468" cy="266" rx="8" ry="12"/><path d="M396 286Q412 268 428 286L412 301Z M412 301Q397 324 381 307M412 301Q429 324 443 307 M293 277L222 258M295 295L219 301M527 277L598 258M525 295L601 301"/><path d="M321 348Q285 413 328 474H488Q530 414 492 348M486 463Q613 492 620 392Q602 353 584 397Q565 448 516 424"/>',
 '🐢 Tortuga':'<path d="M208 339Q199 221 370 209Q511 203 548 335Z"/><path d="M548 313Q589 243 653 281Q690 319 654 350Q620 370 549 337M211 322L151 307L204 350M256 337Q222 405 263 417Q300 413 315 337M448 336Q454 418 491 416Q527 403 506 336M208 338Q384 375 548 336"/><circle cx="640" cy="304" r="7"/><path d="M316 329L278 271L324 219M316 329L389 328L426 276L390 209M426 276L490 281L516 253 M278 271L226 280"/>',
 '🌻 Jardín':'<path d="M400 227Q308 181 358 135Q377 115 400 157Q426 94 470 123Q517 151 462 191Q549 185 536 241Q525 287 464 250Q502 321 457 341Q413 359 412 277Q354 343 314 307Q277 274 356 247Q267 241 289 194Q313 158 366 211Z"/><circle cx="415" cy="222" r="49"/><path d="M411 304L411 502H432V331M410 445Q288 431 280 363Q363 356 410 434M433 448Q543 424 555 364Q475 359 433 433M20 506Q240 481 400 506T800 506"/>',
 '🏔️ Paisaje':'<circle cx="630" cy="126" r="52"/><path d="M10 393L234 113L400 325L510 182L790 378V530H10Z"/><path d="M160 205L209 218L235 188L262 212L313 214M459 255L494 246L516 269L554 246 M10 404Q204 350 390 410Q616 460 790 381 M280 531Q356 476 265 451Q196 416 397 411Q487 421 386 448Q434 486 544 531"/><path d="M98 470L138 405L177 470Z M134 470V496H147V470 M656 488L690 423L730 488Z M683 488V515H697V488"/>',
 '🎀 Hello Kitty':'<path d="M247 263Q222 214 245 161Q260 134 330 178Q396 153 473 178Q528 134 551 160Q580 194 551 260Q586 379 399 387Q214 378 247 263Z"/><ellipse cx="347" cy="282" rx="8" ry="12"/><ellipse cx="461" cy="282" rx="8" ry="12"/><ellipse cx="403" cy="305" rx="13" ry="9"/><path d="M262 284L202 274M262 305L195 307M269 325L218 342M541 284L599 270M541 305L606 307M533 325L591 341"/><path d="M487 187Q444 127 413 167Q390 209 472 223M514 208Q578 239 591 190Q600 149 514 181"/><circle cx="495" cy="199" r="22"/><path d="M320 377L278 479H523L477 377M363 385L357 452H447L439 385M308 479Q289 511 326 516H382V479M419 479V516H474Q512 511 493 479"/>',
 '💜 Kuromi':'<path d="M248 251L188 96Q233 86 319 162Q401 128 484 162Q554 81 613 91L551 250Q605 359 522 405Q394 473 268 404Q193 354 248 251Z"/><circle cx="188" cy="96" r="18"/><circle cx="613" cy="91" r="18"/><path d="M265 322Q273 253 356 283L400 310L450 283Q527 255 542 322Q559 396 401 412Q244 396 265 322Z"/><path d="M336 341L363 328L365 353M460 328L485 343L459 353M386 373Q400 390 416 373 M371 222Q352 185 399 182Q446 183 431 220L419 231L417 250H383L382 232Z"/><circle cx="388" cy="213" r="5"/><circle cx="415" cy="213" r="5"/>',
 '🎤 Guerreras K-pop':'<path d="M63 474H737M63 505H737M110 445L173 342H253L305 445Z M300 445L359 325H445L502 445Z M494 445L551 343H633L690 445Z"/><path d="M158 269Q142 178 215 174Q273 177 281 251L259 357L235 325H188L157 364Z M341 248Q329 155 400 145Q470 154 472 245L454 311L437 287H362L347 322Z M529 267Q518 185 590 175Q670 175 659 265L685 363L632 334H555L507 362Z"/><path d="M171 251Q208 246 230 215Q247 244 264 249V278Q252 322 215 326Q177 322 171 281Z M353 228Q387 216 409 183Q421 206 453 230V268Q439 315 401 320Q364 309 353 266Z M550 246Q580 227 600 216Q624 233 641 253V287Q620 327 592 327Q558 314 550 282Z"/><path d="M393 149Q360 121 373 96Q409 98 419 145 M477 426L527 299L545 307L504 428Z M500 299Q514 266 536 273Q560 283 546 316Z M192 280L203 277M226 277L238 281M375 259L386 255M418 254L430 259M571 276L582 272M606 274L619 276"/>'
 };
 const arena='<path d="M0 465Q210 365 400 465T800 465V540H0 M0 355L136 205L255 355 M510 355L654 203L800 365 M50 120Q105 67 135 118Q173 80 216 120Q207 153 50 120Z"/><circle cx="680" cy="91" r="30"/>';
 const svg=p=>'<svg xmlns="http://www.w3.org/2000/svg" width="800" height="540" viewBox="0 0 800 540"><g fill="white" stroke="#382c42" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">'+p+'</g></svg>';
 const key='dwPainting28';let mode='',color=palette[2],tool='brush',size=15,undo=[],canvas,ctx,stamp='⭐',status,surface,base=null,drag=null;
 function button(box,label,action){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=action;box.append(b);return b}
 function row(root){const r=document.createElement('div');r.className='p28row';root.append(r);return r}
 function begin(t,d){show(t,'',d,[]);$scene.className='p28';return $scene}
 function menu(){
  const root=begin('🎨 Taller de pintura','Elige cómo quieres pintar.');const pane=row(root);
  button(pane,'🖍️ Hoja en blanco',()=>open('Hoja en blanco'));button(pane,'🌳 Al aire libre',()=>open('Al aire libre',arena));
  button(pane,'🖼️ Colorear dibujos',drawings);
  try{if(localStorage.getItem(key))button(pane,'📂 Abrir último dibujo',restore)}catch{}
  button(pane,'🎂 Pastelería de Diana',()=>typeof dwCake28==='function'?dwCake28(menu):toast('La pastelería aún no está disponible.'));
 }
 function drawings(){const root=begin('🖼️ Colorear dibujos','Elige un dibujo y ponle tus colores.');const list=row(root);for(const [n,p] of Object.entries(paths))button(list,n,()=>open(n,p));button($actions,'↩ Taller',menu)}
 function announce(t){status.textContent=t}
 function white(){ctx.fillStyle='#fff';ctx.fillRect(0,0,800,540)}
 function remember(){undo.push(ctx.getImageData(0,0,800,540));if(undo.length>12)undo.shift()}
 function paintBase(p){white();if(!p)return;const im=new Image();const own=canvas;own.style.pointerEvents='none';im.onload=()=>{if(canvas===own&&own.isConnected){ctx.drawImage(im,0,0);own.style.pointerEvents='';}};im.onerror=()=>own.style.pointerEvents='';im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(p))}
 function restore(){try{const data=JSON.parse(localStorage.getItem(key));if(!data||typeof data.img!=='string'||!data.img.startsWith('data:image/'))return;open(data.name,paths[data.name]||(data.name==='Al aire libre'?arena:null),true);const own=canvas,im=new Image();own.style.pointerEvents='none';im.onload=()=>{if(canvas===own&&own.isConnected){white();ctx.drawImage(im,0,0);own.style.pointerEvents='';announce('Dibujo recuperado.')}};im.src=data.img}catch{toast('No se pudo abrir el dibujo.')}}
 function choose(t){tool=t;announce({brush:'Pincel',eraser:'Goma de borrar',bucket:'Bote de color: toca una zona',stamp:'Sello: '+stamp}[t])}
 function point(e){const r=canvas.getBoundingClientRect();return [Math.max(0,Math.min(799,(e.clientX-r.left)*800/r.width)),Math.max(0,Math.min(539,(e.clientY-r.top)*540/r.height))]}
 function fill(x,y){
  const image=ctx.getImageData(0,0,800,540),a=image.data,w=800,h=540,idx=(Math.floor(y)*w+Math.floor(x)),start=idx*4;
  const before=Array.from(a.slice(start,start+3)),after=color.match(/[0-9a-f]{2}/ig).map(q=>parseInt(q,16));if(before.every((v,i)=>Math.abs(v-after[i])<3))return;
  const queue=new Int32Array(w*h),used=new Uint8Array(w*h);let b=0,n=0;
  function add(i){if(used[i])return;used[i]=1;const j=i*4;if(before.some((v,k)=>Math.abs(v-a[j+k])>43))return;queue[n++]=i}
  add(idx);while(b<n){const i=queue[b++],j=i*4;a[j]=after[0];a[j+1]=after[1];a[j+2]=after[2];if(i%w)add(i-1);if(i%w<w-1)add(i+1);if(i>=w)add(i-w);if(i<w*(h-1))add(i+w)}
  ctx.putImageData(image,0,0);
 }
 function stroke(a,b){
  ctx.strokeStyle=tool==='eraser'?'#ffffff':color;ctx.lineWidth=size;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0]+.01,b[1]);ctx.stroke();
 }
 function open(n,p,reopening=false){
  mode=n;base=p;undo=[];drag=null;tool=p?'bucket':'brush';
  const root=begin(n,'');
  const top=row(root);for(const [name,value] of [['🖌️ Pincel','brush'],['🪣 Rellenar','bucket'],['🧽 Goma','eraser']])button(top,name,()=>choose(value));
  for(const s of ['⭐','💜','🌸','🦋','✨','❤️','🌙','🌈'])button(top,s,()=>{stamp=s;choose('stamp')}).setAttribute('aria-label','Sello '+s);
  const bar=row(root);palette.forEach((c,i)=>{const b=button(bar,'',()=>{color=c;announce('Color elegido');if(tool==='eraser')choose('brush');bar.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true')});b.className='p28swatch';b.style.background=c;b.setAttribute('aria-label',['negro','blanco','rojo','rosa','naranja','amarillo','verde claro','verde','azul claro','azul','morado','marrón'][i]);b.setAttribute('aria-pressed',String(color===c))});
  const tools=row(root);for(const [label,s] of [['Fino',6],['Mediano',15],['Grueso',35]])button(tools,label,()=>{size=s;announce('Tamaño: '+label.toLowerCase())});
  button(tools,'↶ Deshacer',()=>{if(undo.length)ctx.putImageData(undo.pop(),0,0);announce('Último cambio eliminado.')});
  button(tools,'💾 Guardar',()=>{try{localStorage.setItem(key,JSON.stringify({name:mode,img:canvas.toDataURL('image/png')}));announce('¡Dibujo guardado! Puedes abrirlo desde el taller.')}catch{announce('No queda espacio para guardar este dibujo.')}});
  const frame=document.createElement('div');frame.className='p28frame';root.append(frame);canvas=document.createElement('canvas');canvas.width=800;canvas.height=540;canvas.setAttribute('aria-label','Lienzo para pintar');frame.append(canvas);ctx=canvas.getContext('2d',{willReadFrequently:true});paintBase(reopening?null:p);
  status=document.createElement('small');status.setAttribute('role','status');root.append(status);choose(tool);
  canvas.onpointerdown=e=>{if(drag!==null||e.button>0)return;e.preventDefault();const pt=point(e);remember();
   if(tool==='bucket')return fill(...pt);
   if(tool==='stamp'){ctx.font=Math.max(32,size*3)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(stamp,...pt);return}
   canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,pt};stroke(pt,pt)};
  canvas.onpointermove=e=>{if(drag&&drag.id===e.pointerId){const pt=point(e);stroke(drag.pt,pt);drag.pt=pt}};
  const stop=e=>{if(drag?.id===e.pointerId)drag=null};canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=stop;
  button($actions,'↩ Taller',menu);
 }
 menu();
}
