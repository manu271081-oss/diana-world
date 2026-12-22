'use strict';
;(()=>{
  const pantry=[['tomate','🍅','#eb4145'],['queso','🧀','#ffdf77'],['champiñones','🍄','#b7947f'],['aceitunas','🫒','#6b7546'],['pimiento','🫑','#539545'],['maíz','🌽','#ffd332'],['piña','🍍','#f4bd38']];
  // Each ticket: name, main ingredients, optional base, distinct right half and side.
  const menus=[
    [['Margarita',[0,1]],['Solo tomate',[0]]],
    [['Verde',[0,1,4],'fina'],['De champiñones',[0,1,2],'gruesa']],
    [['Del huerto',[0,1,2,4],'fina'],['Con aceitunas',[0,1,2,3],'gruesa']],
    [['Tropical',[0,1,5,6],'gruesa',null,'zumo'],['De colores',[0,1,4,5],'fina',null,'agua']],
    [['Mitad huerto y mitad aceitunas',[0,1,4],'fina',[0,1,3]],['Mitad setas y mitad tropical',[0,1,2],'gruesa',[0,1,6]]],
    [['Dúo arcoíris',[0,1,2,4],'fina',[0,1,3,5],'agua'],['Gran menú tropical',[0,1,5,6],'gruesa',[0,1,3,4],'ensalada']]
  ];
  const sides=[['agua','💧 Agua'],['zumo','🧃 Zumo'],['ensalada','🥗 Ensalada']];
  const bases=[['fina','🫓 Masa fina'],['gruesa','🍞 Masa gruesa']];
  const layerLabels=['Tomate','Queso','Champiñones','Aceitunas','Pimiento','Maíz','Piña'];
  const spots=[[46,27],[63,31],[71,44],[42,47],[58,52],[68,58],[49,67],[33,58],[29,40],[57,39],[39,34],[58,70]];
  let lastCleanup;
  function dwPizza31(back){
    lastCleanup?.();
    const exit=typeof back==='function'?back:()=>closePanel();
    let closed=false,view=null,stage=0,order=null,items=[],right=[],half=0,base=null,side=null,earned=false;
    const t=(tag,label='',cls='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=label;return el};
    const rank=()=>Math.min(menus.length,1+Math.max(0,Number.isFinite(S.done?.Pizzeria)?Math.floor(S.done.Pizzeria):0));
    let servingLevel=rank();
    const reset=()=>{stage=0;order=null;items=[];right=[];half=0;base=side=null;earned=false;servingLevel=rank();render()};
    function clear(){
      if(!view)return;
      const v=view;view=null;
      v.monitor?.disconnect();
      for(const b of v.buttons)b.onclick=null;
      v.buttons.clear();
    }
    function dispose(){
      closed=true;clear();
      if(lastCleanup===dispose)lastCleanup=null;
    }
    if(!document.getElementById('pizza31-css')){
      const css=t('style');css.id='pizza31-css';
      css.textContent=`
        #scene.pizza31-panel{display:block;width:min(760px,96vw);max-height:none;min-height:0;overflow:auto;overscroll-behavior:contain;background:#fff2df}
        .pizza31{width:100%;display:grid;gap:12px;padding:12px clamp(8px,2.4vw,20px) 20px;text-align:center;color:#5d352d}
        .pizza31 h3,.pizza31 p{margin:0}.pizza31 p{font-size:clamp(14px,3vw,18px)}
        .pizza31 .pizza31-row{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
        .pizza31 button,#actions .pizza31-back{min-width:44px;min-height:44px;touch-action:manipulation}
        .pizza31 button{padding:9px 13px;font-size:clamp(14px,3.8vw,18px)}
        .pizza31 button[aria-pressed=true]{background:#dfefc9;color:#463921;outline:2px solid #6c8549}
        .pizza31 .pizza31-main{background:#a3373f;color:white;box-shadow:0 3px 0 #763237}
        .pizza31 .pizza31-photo{width:min(235px,75vw);margin:auto}.pizza31 .pizza31-photo svg{display:block;width:100%;height:auto}
        .pizza31 .pizza31-ticket{background:#fffaf0;border:2px dashed #d79a74;border-radius:14px;padding:10px;width:min(100%,520px);margin:auto}
        .pizza31 .pizza31-live{min-height:1.35em;color:#774333}.pizza31 .pizza31-steps{font-size:13px;font-weight:650;color:#7e4938}
        .pizza31 .pizza31-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(126px,100%),1fr));gap:7px}
      `;document.head.append(css);
    }
    function button(parent,label,fn,primary=false){
      const b=t('button',label,primary?'pizza31-main':'');b.type='button';
      b.onclick=()=>{if(!closed)fn()};parent.append(b);view.buttons.add(b);return b;
    }
    function row(parent,cls='pizza31-row'){const e=t('div','',cls);parent.append(e);return e}
    function page(desc){
      clear();
      if(lastCleanup===dispose)lastCleanup=null;
      show('🍕 Pizzería · Nivel '+servingLevel,'',desc,[]);
      if(closed)return null;
      const scene=$('scene');scene.className='pizza31-panel';scene.scrollTop=0;
      const root=t('div','','pizza31');scene.append(root);
      const current={buttons:new Set(),monitor:null};view=current;lastCleanup=dispose;
      if(typeof MutationObserver==='function'){
        const panel=$('panel');
        current.monitor=new MutationObserver(()=>{
          if(view===current&&(!root.isConnected||panel?.hidden))dispose();
        });
        current.monitor.observe(scene,{childList:true});
        if(panel)current.monitor.observe(panel,{attributes:true,attributeFilter:['hidden']});
      }
      button($('actions'),'↩ Volver al menú',()=>{dispose();exit()}).className='pizza31-back';
      const steps=t('p',['1 de 4 · Elige un pedido','2 de 4 · Prepáralo','3 de 4 · Hornea y sirve','4 de 4 · ¡Pedido listo!'][stage],'pizza31-steps');
      root.append(steps);
      return root;
    }
    const names=(ingredients)=>ingredients.map(i=>pantry[i][1]+' '+pantry[i][0]).join(' · ');
    function ticket(parent,o){
      const lines=[o[0]+(o[2]?' · Masa '+o[2]:''),o[3]?'Izquierda: '+names(o[1]):names(o[1])];
      if(o[3])lines.push('Derecha: '+names(o[3]));
      if(o[4])lines.push('Acompañamiento: '+sides.find(x=>x[0]===o[4])[1]);
      const box=t('div','','pizza31-ticket');lines.forEach((v,i)=>box.append(t(i?'p':'strong',v)));parent.append(box);
    }
    function disk(parent){
      const el=t('div','','pizza31-photo');parent.append(el);paint(el);return el;
    }
    function paint(el){
      const baked=stage>=2;
      function toppings(list,part){
        return list.filter(i=>i>1).map((i,j)=>{
          const positions=[spots[j],spots[j+4],spots[(j+8)%12]];
          return positions.map(([x,y])=>`<circle cx="${part===null?x:part===0?22+x*.4:40+x*.4}" cy="${y}" r="3.7" fill="${pantry[i][2]}" stroke="#62452d" stroke-width=".5"/>`).join('');
        }).join('');
      }
      const split=Boolean(order?.[3]),scattered=toppings(items,split?0:null)+(split?toppings(right,1):'');
      const cheese=items.includes(1)||right.includes(1),tomato=items.includes(0)||right.includes(0);
      const description=(list)=>list.map(i=>layerLabels[i]).join(', ')||'masa sin ingredientes';
      el.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 94" role="img" aria-label="Pizza ${baked?'horneada':'en preparación'}: ${split?'mitad izquierda '+description(items)+'; mitad derecha '+description(right):description(items)}">
        <ellipse cx="50" cy="48" rx="45" ry="43" fill="#faf6ea" stroke="#dac5ae" stroke-width="2"/>
        <ellipse cx="50" cy="48" rx="38" ry="36" fill="${baked?'#d18a43':'#f1cb92'}" stroke="#c38956" stroke-width="1.5"/>
        <ellipse cx="50" cy="48" rx="32" ry="30" fill="${cheese?'#ffd67d':tomato?'#e96a57':'#f7d8ac'}" stroke="${tomato?'#e95c48':'#f8da9e'}" stroke-width="${base==='gruesa'?'4':cheese&&tomato?'2':'1'}"/>
        ${split?'<path d="M50 17v62" stroke="#855542" stroke-width=".8" stroke-dasharray="2 2"/>':''}
        ${scattered}
      </svg>`;
    }
    function pick(){
      const root=page('👩‍🍳 ¡Hola, Diana! ¿Qué pedido quieres preparar?');if(!root)return;
      menus[servingLevel-1].forEach(o=>{
        const zone=row(root);ticket(zone,o);
        button(zone,'Preparar '+o[0],()=>{order=o;items=[];right=[];half=0;base=side=null;stage=1;render()},true);
      });
    }
    function build(){
      const root=page('Toca los ingredientes del pedido. Si te equivocas, puedes quitarlos.');if(!root)return;
      ticket(root,order);
      const art=disk(root), all=[], baseButtons=[], halfButtons=[];
      const note=t('p','','pizza31-live');note.setAttribute('role','status');
      if(order[2]){
        root.append(t('strong','Elige la masa que indica el pedido'));
        const basesRow=row(root);
        for(const [id,label] of bases){const b=button(basesRow,label,()=>{base=id;sync()});baseButtons.push([id,b])}
      }
      if(order[3]){
        const halves=row(root);
        for(const label of ['⬅ Mitad izquierda','➡ Mitad derecha']){
          const i=halfButtons.length;halfButtons.push(button(halves,label,()=>{half=i;sync()}));
        }
      }
      const choices=row(root,'pizza31-grid');
      const mismatch=(actual,expected)=>actual.filter(i=>!expected.includes(i)).length+expected.filter(i=>!actual.includes(i)).length;
      const baseOK=()=>!order[2]||base===order[2];
      const ready=()=>baseOK()&&!mismatch(items,order[1])&&(!order[3]||!mismatch(right,order[3]));
      const bake=button(root,'🔥 Meter al horno',()=>{
        if(!ready())return;
        stage=2;render();
      },true);
      for(let i=0;i<pantry.length;i++){
        const [,emoji]=pantry[i];
        const b=button(choices,emoji+' '+layerLabels[i],()=>{
          if(half===0)items=items.includes(i)?items.filter(k=>k!==i):[...items,i];
          else right=right.includes(i)?right.filter(k=>k!==i):[...right,i];
          sync();
        });
        all.push(b);
      }
      root.insertBefore(note,bake);
      function sync(){
        const active=half?right:items, wanted=half?order[3]:order[1];
        all.forEach((b,i)=>b.setAttribute('aria-pressed',String(active.includes(i))));
        baseButtons.forEach(([id,b])=>b.setAttribute('aria-pressed',String(base===id)));
        halfButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===half)));
        const extras=active.filter(i=>!wanted.includes(i)).length,left=wanted.filter(i=>!active.includes(i)).length;
        bake.disabled=!ready();
        const summary=!baseOK()?'Revisa la masa del pedido.':extras?'Quita lo que no está en esta parte de la pizza.':left?'Faltan '+left+' ingredientes en '+(order[3]?'esta mitad.':'la pizza.'):!ready()?'¡Esta mitad está lista! Revisa la otra.':'¡Todo listo para el horno!';
        bake.setAttribute('aria-label','Meter al horno · '+summary);note.textContent=summary;paint(art);
      }
      sync();
    }
    function serve(){
      const root=page('¡Ding! La pizza ya está caliente. Llévasela a tu cliente.');if(!root)return;
      ticket(root,order);disk(root);
      let b;
      if(order[4]){
        root.append(t('strong','Completa la bandeja con el acompañamiento del pedido'));
        const line=row(root), buttons=[],note=t('p','','pizza31-live');note.setAttribute('role','status');root.append(note);
        for(const [id,label] of sides){
          const x=button(line,label,()=>{
            side=id;buttons.forEach(([key,option])=>option.setAttribute('aria-pressed',String(key===side)));
            b.disabled=side!==order[4];note.textContent=b.disabled?'Mira el acompañamiento en el pedido.':'¡Bandeja lista!';
          });
          x.setAttribute('aria-pressed','false');buttons.push([id,x]);
        }
      }
      b=button(root,'🍽️ Servir la pizza',()=>{
        if(earned||stage!==2||(order[4]&&side!==order[4]))return;
        earned=true;b.disabled=true;stage=3;
        reward('Pizzeria',5+servingLevel);
        render();
      },true);
      b.disabled=Boolean(order[4]&&side!==order[4]);
    }
    function finish(){
      const root=page('¡Buen trabajo! Tu cliente se lleva su pizza.');if(!root)return;
      root.append(t('h3','🎉 ¡Pedido servido! +'+(5+servingLevel)+' monedas'));
      ticket(root,order);disk(root);
      button(root,'➕ Preparar otro pedido',reset,true);
    }
    function render(){if(!closed)[pick,build,serve,finish][stage]()}
    render();
  }
  window.dwPizza31=dwPizza31;
  dwPizza31.cleanup=()=>lastCleanup?.();
})();
