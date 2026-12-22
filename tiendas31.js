(function(){
 'use strict';
 const inventory=[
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
  {id:'watch-rainbow',kind:'right',slot:5,name:'Reloj arcoíris',icon:'⌚',price:22,color:'#ed6888',spark:'♥'}
 ];
 const groups=[['👗 Ropa',['dress','top']],['👟 Zapatería',['shoes']],['🎀 Complementos',['head','bag']],['⌚ Relojes',['right']]];
 const has=id=>Array.isArray(S.shops31)&&S.shops31.includes(id);
 const item=(kind,slot)=>inventory.find(x=>x.kind===kind&&x.slot===slot&&has(x.id));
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
 window.dwShops31=function(back){
   let current=0,status='',pending=null;
   if(typeof back!=='function')back=()=>closePanel();
   function render(){
     show('🛍️ Tiendas de Diana','','Elige algo nuevo con tus monedas del juego.',[]);
     const sc=$('scene');sc.className='dwEnglish';sc.scrollTop=0;
     const root=make('div','','dwe shop31');sc.append(root);
     root.append(make('h3','🪙 '+S.coins+' monedas'));
     const nav=make('div','','dweRow');root.append(nav);
     groups.forEach(([label],i)=>{const b=button(nav,label,()=>{current=i;pending=null;status='';render()});b.setAttribute('aria-pressed',String(i===current));if(i===current)b.className='dwePrimary'});
     const note=make('p',status||'Las prendas de siempre siguen en tu vestidor.','dweFeedback');note.setAttribute('role','status');root.append(note);
     const items=make('div','','dweGrid');root.append(items);
     for(const x of inventory.filter(x=>groups[current][1].includes(x.kind))){
       const card=make('div','','dweFace');items.append(card);
       const pic=make('span',x.icon,'dwePic');pic.setAttribute('aria-hidden','true');card.append(pic,make('strong',x.name));
       const swatch=make('span','','shop31Swatch');swatch.style.cssText='display:block;width:52px;height:7px;border-radius:20px;margin:auto;background:'+x.color;swatch.setAttribute('aria-hidden','true');card.append(swatch);
       if(has(x.id)){card.append(make('small','✓ En tu vestidor'));continue;}
       if(pending===x.id){
         button(card,'Gastar '+x.price+' 🪙',()=>{status=buy(x);pending=null;render()});
         button(card,'Volver',()=>{status='';pending=null;render()});
       }else{
         const b=button(card,'🪙 '+x.price+' · Comprar',()=>{pending=x.id;status='';render()});b.setAttribute('aria-label','Comprar '+x.name+' por '+x.price+' monedas');
       }
     }
     button($('actions'),'👗 Ir a mi vestidor',()=>wardrobe());button($('actions'),'↩ Volver',back);
   }
   render();
 };
})();
