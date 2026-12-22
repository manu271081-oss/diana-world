(function(){
 'use strict';
 const inventory=[
  {id:'band-petal',kind:'head',slot:9,name:'Diadema de flores rosas',icon:'🌸',price:12,color:'#e65799',band:true,spark:'✿'},
  {id:'band-starry',kind:'head',slot:10,name:'Diadema de estrellas',icon:'⭐',price:15,color:'#8580d5',band:true,spark:'★'},
  {id:'band-bow',kind:'head',slot:11,name:'Diadema con lazo rojo',icon:'🎀',price:13,color:'#d94661',band:true,spark:'bow'},
  {id:'band-pearl',kind:'head',slot:12,name:'Diadema de perlas',icon:'🤍',price:18,color:'#d5b9e8',band:true,spark:'pearl'},
  {id:'band-butterfly',kind:'head',slot:13,name:'Diadema de mariposa',icon:'🦋',price:16,color:'#5268c8',band:true,spark:'🦋'},
  {id:'skirt-rose',kind:'bottom',slot:8,name:'Falda rosa plisada',icon:'👗',price:12,color:'#df6f9a',style:'skirt',weave:'pleat'},
  {id:'skirt-starry',kind:'bottom',slot:9,name:'Falda azul de estrellas',icon:'👗',price:16,color:'#5373b9',style:'skirt',weave:'star'},
  {id:'skirt-check',kind:'bottom',slot:10,name:'Falda violeta de cuadros',icon:'👗',price:15,color:'#ae78c1',style:'skirt',weave:'check'},
  {id:'trouser-denim',kind:'bottom',slot:11,name:'Vaqueros de bolsillos',icon:'👖',price:16,color:'#406d9f',style:'trousers',weave:'denim'},
  {id:'trouser-lilac',kind:'bottom',slot:12,name:'Pantalón lila ancho',icon:'👖',price:14,color:'#a584ca',style:'wide'},
  {id:'trouser-green',kind:'bottom',slot:13,name:'Pantalón corto verde',icon:'🩳',price:13,color:'#69a98a',style:'shorts'},
  {id:'bag-cloud',kind:'bag',slot:8,name:'Bolso nube azul',icon:'☁️',price:15,color:'#699abb',spark:'☁'},
  {id:'bag-flower',kind:'bag',slot:9,name:'Bolso de florecita',icon:'🌼',price:16,color:'#df8c4a',spark:'✿'},
  {id:'dress-sunset',kind:'dress',slot:12,name:'Vestido de atardecer',icon:'👗',price:24,color:'#fa7b61',spark:'☀'},
  {id:'dress-emerald',kind:'dress',slot:13,name:'Vestido esmeralda',icon:'👗',price:28,color:'#217d69',spark:'✦'},
  {id:'top-lavender',kind:'top',slot:10,name:'Camiseta lavanda',icon:'👚',price:12,color:'#a787e9'},
  {id:'top-mint',kind:'top',slot:11,name:'Jersey menta',icon:'👕',price:16,color:'#31bb9a'},
  {id:'shoe-turquoise',kind:'shoes',slot:8,name:'Zapatillas turquesa',icon:'👟',price:16,color:'#26b8c5'},
  {id:'shoe-winter',kind:'shoes',slot:9,name:'Botas de invierno azules',icon:'🥾',price:22,color:'#3563c9',boot:true},
  {id:'shoe-peach',kind:'shoes',slot:10,name:'Bailarinas melocotón',icon:'🥿',price:18,color:'#ff9d87'},
  {id:'head-moon',kind:'head',slot:8,name:'Diadema con luna',icon:'🌙',price:12,color:'#cf9d39'},
  {id:'bag-star',kind:'bag',slot:7,name:'Bolso violeta de estrella',icon:'👜',price:18,color:'#8446ad',spark:'★'},
  {id:'watch-star',kind:'right',slot:4,name:'Reloj de estrellas',icon:'⌚',price:19,color:'#4e349d',spark:'★'},
  {id:'watch-rainbow',kind:'right',slot:5,name:'Reloj arcoíris',icon:'⌚',price:22,color:'#ed6888',spark:'♥'},
  ...(window.dwCostumeCatalog35||[])
 ];
 const groups=[['👗 Ropa',['dress','top','bottom']],['👟 Zapatería',['shoes']],['🎀 Complementos',['head','bag']],['⌚ Relojes',['right']],['🎭 Disfraces Disney',['costume'],x=>!x.id.startsWith('huntr-')],['🎤 HUNTR/X',['costume'],x=>x.id.startsWith('huntr-')]];
 const has=id=>Array.isArray(S.shops31)&&S.shops31.includes(id);
 let previewItem=null;
 const item=(kind,slot)=>previewItem?.kind===kind&&previewItem.slot===slot?previewItem:inventory.find(x=>x.kind===kind&&x.slot===slot&&has(x.id));
 function previewClothing(ctx,x){
   const oldFashion=S.fashion,oldCostume=S.costume23,oldItem=previewItem;
   try{const base={...fashion(),[x.kind]:x.slot};if(x.kind==='top'||x.kind==='bottom')base.dress=0;S.fashion=base;S.costume23=0;previewItem=x;paintDiana(ctx)}
   finally{previewItem=oldItem;if(oldFashion===undefined)delete S.fashion;else S.fashion=oldFashion;if(oldCostume===undefined)delete S.costume23;else S.costume23=oldCostume}
 }

 window.dwShopItem31=item;
 window.dwWardrobeItems31=function(all){
   const merged={};
   for(const [k,v] of Object.entries(all))merged[k]=v.slice();
   for(const x of inventory){
     if(!has(x.id))continue;
     const row=merged[x.kind];
     if(Array.isArray(row)&&row[x.slot]===undefined)row[x.slot]=x.name;
   }
   return merged;
 };
 function writeChange(value,next){
   const previous=S.shops31,previousCoins=S.coins;
   S.shops31=next;S.coins=value;
   try{localStorage.setItem('diana',JSON.stringify(S));}
   catch{
     S.coins=previousCoins;
     if(previous===undefined)delete S.shops31;else S.shops31=previous;
     return false;
   }
   save();
   return true;
 }
 function buy(x){
   if(has(x.id))return 'Ya tienes esta prenda en tu vestidor.';
   if(!Number.isFinite(S.coins)||S.coins<x.price)return 'Te faltan monedas. Puedes ganar más jugando en la escuela.';
   const old=Array.isArray(S.shops31)?S.shops31:[];
   if(!writeChange(S.coins-x.price,[...old,x.id]))return 'No se pudo guardar la compra. No has gastado monedas.';
   return '¡Es tuyo! Ya está en tu vestidor.';
 }
 function make(tag,txt='',cl=''){
   const e=document.createElement(tag);e.className=cl;e.textContent=txt;return e;
 }
 function button(el,caption,onClick){
   const b=make('button',caption);b.type='button';b.onclick=onClick;el.append(b);return b;
 }
 window.dwShops31=function(back,category){
   let current=Math.max(0,groups.findIndex(g=>g[1].includes(category))),status='',pending=null;
   if(typeof back!=='function')back=()=>closePanel();
   function render(resetScroll=false){
     const previousScene=$('scene');
     const previousScroll=!resetScroll&&previousScene.classList.contains('shop31Scene')?previousScene.scrollTop:0;
     show('🛍️ Tiendas de Diana','','Elige algo nuevo con tus monedas del juego.',[]);
     const sc=$('scene');sc.className='dwEnglish shop31Scene';
     const root=make('div','','dwe shop31');sc.append(root);
     root.append(make('h3','🪙 '+S.coins+' monedas'));
     const nav=make('div','','dweRow');root.append(nav);
     groups.forEach(([label],i)=>{const b=button(nav,label,()=>{current=i;pending=null;status='';render(true)});b.setAttribute('aria-pressed',String(i===current));if(i===current)b.className='dwePrimary'});
     const note=make('p',status||'Las prendas de siempre siguen en tu vestidor.','dweFeedback');note.setAttribute('role','status');root.append(note);
     const items=make('div','','dweGrid');root.append(items);
     for(const x of inventory.filter(x=>groups[current][1].includes(x.kind)&&(!groups[current][2]||groups[current][2](x)))){
       const card=make('div','','dweFace');items.append(card);
       if(x.kind==='costume'&&window.dwPreviewCostume35){const cv=document.createElement('canvas');cv.width=220;cv.height=300;cv.style.cssText='width:min(100%,140px);height:auto;max-height:160px;object-fit:contain;background:#fff2fb;border-radius:12px;margin:auto';cv.setAttribute('aria-label','Vista de '+x.name);card.append(cv);window.dwPreviewCostume35(cv.getContext('2d'),x.slot);}
       else{const cv=document.createElement('canvas');cv.width=220;cv.height=300;cv.style.cssText='width:min(100%,108px);height:auto;max-height:132px;object-fit:contain;background:#fff2fb;border-radius:12px;margin:auto';cv.setAttribute('aria-label','Vista de '+x.name);card.append(cv);previewClothing(cv.getContext('2d'),x)}
       const nameBox=make('div','','shop31Name');const [name,...subtitle]=x.name.split(' · ');nameBox.append(make('strong',name));if(subtitle.length)nameBox.append(make('small',subtitle.join(' · ')));card.append(nameBox);
       const swatch=make('span','','shop31Swatch');swatch.style.cssText='display:block;width:52px;height:7px;border-radius:20px;margin:auto;background:'+x.color;swatch.setAttribute('aria-hidden','true');card.append(swatch);
       if(has(x.id)){card.append(make('small','✓ En tu vestidor'));if(x.kind==='costume')button(card,'🎭 Ponérmelo',()=>{S.costume23=x.slot;save();costumes23()});continue;}
       if(pending===x.id){
         button(card,'Gastar '+x.price+' 🪙',()=>{status=buy(x);pending=null;render();toast(status)});
         button(card,'Volver',()=>{status='';pending=null;render()});
       }else{
         const b=button(card,'🪙 '+x.price+' · Comprar',()=>{pending=x.id;status='';render()});b.classList.add('shop31Buy');b.setAttribute('aria-label','Comprar '+x.name+' por '+x.price+' monedas');
       }
     }
     button($('actions'),'👗 Ir a mi vestidor',()=>wardrobe());if(groups[current][1].includes('costume'))button($('actions'),'🎭 Mis disfraces',()=>costumes23());button($('actions'),'↩ Volver',back);
     sc.scrollTop=previousScroll;
   }
   render(true);
 };
})();
