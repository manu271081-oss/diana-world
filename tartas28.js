'use strict';
function dwCake28(back){
  const key='dianaTartas28', titles=['Diseña','Compra','Cocina','Foto'], old=typeof back==='function'?back:()=>closePanel();
  const recipes=[
    {name:'Vainilla',emoji:'🌼',fill:'#e8bb7e',shopping:['harina','huevos','leche','vainilla','crema']},
    {name:'Chocolate',emoji:'🍫',fill:'#995940',shopping:['harina','huevos','leche','cacao','crema']},
    {name:'Fresa',emoji:'🍓',fill:'#ed9cab',shopping:['harina','huevos','leche','fresas','crema']}
  ];
  const colorList=[['Rosa','#f8a6c4'],['Lila','#ba94e9'],['Azul','#8acbee'],['Menta','#9cdbbc'],['Vainilla','#f7dc9f'],['Chocolate','#b27a63'],['Frambuesa','#ec708a'],['Blanco','#fff4ea']];
  const deco=[['Estrellas','⭐'],['Fresas','🍓'],['Corazones','💖'],['Arándanos','🫐'],['Confeti','🌈'],['Cerezas','🍒']];
  const shelf={harina:'🌾',huevos:'🥚',leche:'🥛',vainilla:'🌼',cacao:'🍫',fresas:'🍓',crema:'🥣',manzanas:'🍎',zanahorias:'🥕',pan:'🍞',queso:'🧀',arroz:'🍚'};
  const blank=()=>({recipe:0,color:0,stamp:0,shape:0,decorations:[],phase:0,cart:[],cooked:0});
  let s=blank();
  try{
    const p=JSON.parse(localStorage.getItem(key)||'null');
    if(p&&Number.isInteger(p.recipe)&&recipes[p.recipe]&&Number.isInteger(p.color)&&colorList[p.color]&&Number.isInteger(p.stamp)&&deco[p.stamp]&&[0,1].includes(p.shape)&&[0,1,2,3].includes(p.phase)&&Array.isArray(p.cart)&&Array.isArray(p.decorations)&&[0,1,2,3].includes(p.cooked)){
      s={...p,cart:[...new Set(p.cart.filter(x=>recipes[p.recipe].shopping.includes(x)))],decorations:p.decorations.filter(x=>x&&Number.isFinite(x.x)&&x.x>=32&&x.x<=68&&Number.isFinite(x.y)&&x.y>=31&&x.y<=56&&Number.isInteger(x.type)&&deco[x.type]).slice(0,12)};
      if(s.phase>=2&&s.cart.length!==recipes[s.recipe].shopping.length){s.phase=1;s.cooked=0}
      if(s.phase===3&&s.cooked!==3)s.phase=2;
    }
  }catch{}
  const save=()=>{try{localStorage.setItem(key,JSON.stringify(s))}catch{}};
  const get=(t,x='',cls='')=>{const e=document.createElement(t);e.textContent=x;e.className=cls;return e};
  function button(parent,label,fn,primary=false){
    const b=get('button',label,primary?'cake28-primary':'');b.type='button';b.onclick=fn;parent.append(b);return b;
  }
  function selected(parent,label,fn,active){const b=button(parent,label,fn);b.setAttribute('aria-pressed',String(active));return b}
  function row(p){const e=get('div','','cake28-row');p.append(e);return e}
  if(!document.getElementById('cake28-css')){
    const style=get('style');style.id='cake28-css';style.textContent=`
     #scene.cake28-scene{height:auto;max-height:none;min-height:0;width:min(760px,96vw);align-items:flex-start;background:#fff8fc;overflow:auto;overscroll-behavior:contain}
     .cake28{width:100%;padding:12px clamp(8px,2.4vw,20px) 20px;display:grid;gap:12px;text-align:center;color:#573864}.cake28 h3,.cake28 p{margin:0}.cake28 p{font-size:clamp(14px,3vw,18px)}
     .cake28-row{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}.cake28 button{min-height:42px;font-size:clamp(13px,3.8vw,18px);padding:8px 10px}.cake28 button[aria-pressed=true]{background:#e5cff9;outline:2px solid #765093}
     .cake28 .cake28-primary{background:#734589;color:#fff;box-shadow:0 3px 0 #462251}.cake28 .cake28-preview{position:relative;width:min(100%,520px);margin:auto;aspect-ratio:1000/650;border-radius:20px;overflow:hidden;background:radial-gradient(#fff9f9,#f2d9ed)}
     .cake28 .cake28-preview.final{background:#ecd3ec;border:6px solid white;box-shadow:0 6px 19px #6138562b}.cake28 .cake28-preview svg{display:block;width:100%;height:100%;touch-action:manipulation}.cake28 .cake28-preview.tap svg{cursor:crosshair}
     .cake28 .cake28-status{min-height:1.35em;color:#664087}.cake28 .cake28-steps{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;font-size:13px}.cake28 .cake28-steps span{padding:5px 8px;border-radius:20px;background:#f2e7f6;color:#745483}.cake28 .cake28-steps .current{background:#734589;color:white}
     .cake28 .cake28-basket{max-width:560px;margin:auto;padding:9px;border-radius:12px;border:2px dashed #d1a9df}.cake28 .cake28-shelf{display:grid;grid-template-columns:repeat(auto-fit,minmax(104px,1fr));gap:7px}.cake28 .cake28-shelf button{min-height:50px}
    `;document.head.append(style);
  }
  function page(desc){
    show('🎂 Pastelería de Diana','',desc,[]);
    const scene=$('scene');scene.className='cake28-scene';scene.scrollTop=0;
    const root=get('div','','cake28');scene.append(root);
    const tracker=get('div','','cake28-steps');titles.forEach((v,i)=>{const a=get('span',(i+1)+'. '+v,s.phase===i?'current':'');if(s.phase===i)a.setAttribute('aria-current','step');tracker.append(a)});root.append(tracker);
    if(s.phase===1)control($('actions'),'↩ Diseño',()=>{s.phase=0;save();render()});
    control($('actions'),'↩ Volver al juego',old);
    return root;
  }
  const stampsDefault=[{x:38,y:37},{x:48,y:32},{x:61,y:37},{x:42,y:47},{x:55,y:45},{x:64,y:48}];
  const bakery=`<rect width="100" height="100" fill="#fae8ef"/>
    <path d="M0 0h8v68H0zM17 0h8v68h-8zM34 0h8v68h-8zM51 0h8v68h-8zM68 0h8v68h-8zM85 0h8v68h-8z" fill="#f3dbe9"/>
    <rect x="7" y="12" width="17" height="26" rx="3" fill="#c795a6"/>
    <rect x="8" y="13" width="15" height="24" rx="2.5" fill="#fff5ec"/>
    <path d="M15.5 13v24M8 25h15" stroke="#ebaabf" stroke-width=".7"/>
    <circle cx="87" cy="21" r="8" fill="#fffafd" stroke="#c58ab2" stroke-width=".6"/><path d="M87 16v5l3 2" fill="none" stroke="#99617f" stroke-width=".8" stroke-linecap="round"/>
    <path d="M0 66H100V100H0Z" fill="#ddb1c4"/><path d="M0 66H100V73H0Z" fill="#edc7d7"/>
    <path d="M0 80H100M0 90H100" stroke="#ba869f" stroke-width=".4" opacity=".65"/>
    <ellipse cx="50" cy="91" rx="20" ry="4" fill="#734359" opacity=".2"/>
    <path d="M47 75h6v11q2 3 12 4q0 3-15 3t-15-3q10-1 12-4z" fill="#f3c6b0" stroke="#a16479" stroke-width=".4"/>
    <ellipse cx="50" cy="75" rx="23" ry="5" fill="#e2a99d" stroke="#a16479" stroke-width=".45"/>
    <ellipse cx="50" cy="72" rx="23" ry="4" fill="#fff5eb" stroke="#a16479" stroke-width=".45"/>
    <path d="M14 48l2.5 6 5.5.8-4 4.5 .8 6.7-4.8-3.1-4.8 3.1.8-6.7-4-4.5 5.5-.8zM84 37l1.5 4 3.5.5-2.5 2.8.5 4-3-1.9-3 1.9.5-4-2.5-2.8 3.5-.5z" fill="#fff4b6"/>`;
  function cakeSVG(final){
    const icing=colorList[s.color][1],fill=recipes[s.recipe].fill;
    const top=s.shape===0?'M30 43 C30 34 39 30 50 30 S70 34 70 43 S61 55 50 55 S30 51 30 43 Z':'M31 40 Q31 34 38 32 L63 32 Q69 34 69 40 L69 51 L31 51 Z';
    const side=s.shape===0?'M30 43 C30 52 39 55 50 55 S70 52 70 43 V62 C70 80 30 80 30 62 Z':'M31 40 L31 64 Q31 70 38 71 H62 Q69 70 69 64 V40 Z';
    const stamps=s.decorations.length?s.decorations:stampsDefault.map(p=>({...p,type:s.stamp}));
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="650" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Tarta de ${recipes[s.recipe].name}, glaseado ${colorList[s.color][0]}">
    <defs><linearGradient id="cake28shade" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#4f2558" stop-opacity=".29"/></linearGradient></defs>
    ${final?bakery:''}
    <ellipse cx="50" cy="72" rx="22.5" ry="3" fill="#513647" opacity=".18"/>
    ${final?'':'<ellipse cx="50" cy="73" rx="24" ry="6" fill="#caa4d6"/><ellipse cx="50" cy="72" rx="23" ry="4" fill="#fff4fc" stroke="#925ca5" stroke-width=".55"/>'}
    <path d="${side}" fill="${fill}" stroke="#694452" stroke-width=".53"/><path d="${side}" fill="url(#cake28shade)"/>
    <path d="M32 54 Q38 65 50 64 Q62 65 68 54 M32 61 Q38 71 50 69 Q62 71 68 61" fill="none" stroke="#fff4eb" stroke-width="1.25" opacity=".8"/>
    <path d="${top}" fill="${icing}" stroke="#684351" stroke-width=".62"/>
    <path d="M31 44 Q34 55 43 54 Q45 59 47 54 Q54 55 57 53 Q60 57 62 52 Q67 51 69 45" fill="${icing}" stroke="#684351" stroke-width=".38"/>
    <path d="M35 41 Q40 34 49 34" fill="none" stroke="white" opacity=".48" stroke-width="1.15" stroke-linecap="round"/>
    ${stamps.map(a=>`<text x="${a.x}" y="${a.y}" transform="translate(${a.x} ${a.y}) scale(.72 1) translate(${-a.x} ${-a.y})" text-anchor="middle" dominant-baseline="central" font-size="5.1">${deco[a.type][1]}</text>`).join('')}
    </svg>`;
  }
  function preview(root,final=false,tap=false){
    const box=get('div','','cake28-preview'+(final?' final':'')+(tap?' tap':''));root.append(box);
    box.innerHTML=cakeSVG(final);
    if(tap)box.onpointerup=e=>{
      const r=box.getBoundingClientRect();
      let x=Math.round((e.clientX-r.left)/r.width*100), y=Math.round((e.clientY-r.top)/r.height*100);
      if(x<33||x>67||y<33||y>52||s.decorations.length>=12)return;
      s.decorations.push({x,y,type:s.stamp});save();box.innerHTML=cakeSVG(false);
    };
    return box;
  }
  function design(){
    const root=page('Elige el sabor, pinta la cobertura y toca la tarta para decorarla.');
    const b=preview(root,false,true);
    const update=()=>{save();b.innerHTML=cakeSVG(false)};
    function choices(label,items,stateKey){
      root.append(get('h3',label));const line=row(root);
      const buttons=[];
      items.forEach((label,i)=>{
        const btn=selected(line,label,()=>{
          if(stateKey==='recipe'&&s.recipe!==i){s.cart=[];s.cooked=0}
          s[stateKey]=i;buttons.forEach((v,j)=>v.setAttribute('aria-pressed',String(j===i)));update();
        },s[stateKey]===i);
        if(stateKey==='color'){btn.style.backgroundColor=colorList[i][1];btn.style.color='#322036'}
        buttons.push(btn);
      });
    }
    choices('Sabor',recipes.map(r=>r.emoji+' '+r.name),'recipe');
    choices('Forma',['⭕ Redonda','◼️ Cuadrada'],'shape');
    choices('Pintura de la cobertura',colorList.map(x=>x[0]),'color');
    choices('Sellos',deco.map(x=>x[1]+' '+x[0]),'stamp');
    const actions=row(root);button(actions,'↶ Quitar último sello',()=>{s.decorations.pop();update()});
    button(actions,'🛒 Ir al súper',()=>{s.phase=1;save();render()},true);
  }
  function shop(){
    const needed=recipes[s.recipe].shopping,root=page('Busca en los estantes los ingredientes de tu receta. No gastas monedas del juego.');
    root.append(get('h3','Lista para la tarta de '+recipes[s.recipe].name));
    const list=get('p','','cake28-basket');root.append(list);
    const grid=get('div','','cake28-shelf');root.append(grid);
    const names=['pan','harina','zanahorias','huevos','leche','arroz','vainilla','cacao','fresas','queso','crema','manzanas'];
    const status=get('p','','cake28-status');status.setAttribute('role','status');
    const buttons={};
    for(const n of names)buttons[n]=button(grid,shelf[n]+' '+n,()=>{
      if(!needed.includes(n)){status.textContent='Ese no está en la lista. ¡Sigue buscando!';return}
      if(s.cart.includes(n))return;
      s.cart.push(n);save();status.textContent='Añadido: '+n;sync();
    });
    root.append(status);
    const checkout=button(root,'🧾 Pasar por caja',()=>{if(s.cart.length!==needed.length)return;s.phase=2;save();render()},true);
    function sync(){
      list.textContent=needed.map(n=>(s.cart.includes(n)?'✓ ':shelf[n]+' ')+n).join(' · ');
      for(const n of names)buttons[n].disabled=s.cart.includes(n);
      checkout.disabled=s.cart.length!==needed.length;
    }
    sync();
  }
  function kitchen(){
    const actions=[['🥣 Mezclar','Primero junta los ingredientes en el bol.'],['♨️ Hornear','La mezcla ya está lista. Métela en el horno del juego.'],['🎨 Decorar','Ponle la cobertura y los sellos que elegiste.']];
    const idx=Math.min(s.cooked,2), root=page('🏡 En la cocina de casa · Paso '+(idx+1)+' de 3');
    root.append(get('h3',actions[idx][1]));
    if(idx===2)preview(root,false);
    else root.append(get('p',idx===0?'🌾 🥚 🥛 🥣':'🍰 ♨️','cake28-basket'));
    button(root,actions[idx][0],()=>{s.cooked=idx+1;if(s.cooked===3)s.phase=3;save();render()},true);
  }
  function photo(){
    const root=page('¡Tu tarta está lista! Así quedó en el escaparate de la pastelería.');
    preview(root,true);
    root.append(get('h3','🍰 Tarta de '+recipes[s.recipe].name+' · '+colorList[s.color][0]));
    root.append(get('p','El retrato reproduce tu forma, color y decoración.'));
    const actions=row(root);
    button(actions,'🖼️ Guardar retrato',()=>{
      const img=new Image();
      const svgURL=URL.createObjectURL(new Blob([cakeSVG(true)],{type:'image/svg+xml;charset=utf-8'}));
      const link=document.createElement('a');
      img.onload=()=>{
        try{
          const cv=document.createElement('canvas');cv.width=1000;cv.height=650;cv.getContext('2d').drawImage(img,0,0,1000,650);
          link.href=cv.toDataURL('image/png');link.download='Mi-tarta-dibujada.png';link.click();
          URL.revokeObjectURL(svgURL);
        }catch{
          link.href=svgURL;link.download='Mi-tarta-dibujada.svg';link.click();setTimeout(()=>URL.revokeObjectURL(svgURL),30000);
        }
      };
      img.onerror=()=>{link.href=svgURL;link.download='Mi-tarta-dibujada.svg';link.click();setTimeout(()=>URL.revokeObjectURL(svgURL),30000)};
      img.src=svgURL;
    });
    button(actions,'🔁 Otra tarta',()=>{
      s=blank();save();render();
    },true);
  }
  function render(){[design,shop,kitchen,photo][s.phase]()}
  render();
}
