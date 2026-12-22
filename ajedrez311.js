/* Diana World: chess for Diana and family. Uses the locally bundled chess.js
 * 1.4.0 engine (BSD-2-Clause; see LICENCIA_CHESSJS.md).
 * Rules reference: FIDE Laws of Chess https://handbook.fide.com/chapter/e012023 */
'use strict';
(()=>{
 const names={p:'peón',n:'caballo',b:'alfil',r:'torre',q:'dama',k:'rey'};
 const glyph={w:{k:'♔',q:'♕',r:'♖',b:'♗',n:'♘',p:'♙'},b:{k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'}};
 const color=c=>c==='w'?'blancas':'negras';
 const pieceColor=c=>c==='w'?'blanco':'negro';
 const values={p:1,n:3,b:3,r:5,q:9,k:0};
 const advice={
  p:'El peón va hacia delante y captura en diagonal. Al principio puede avanzar dos casillas.',
  n:'El caballo hace una L y puede saltar sobre otras piezas.',
  b:'El alfil se mueve en diagonal por casillas libres.',
  r:'La torre avanza recto, sin saltar piezas.',
  q:'La dama avanza recto o en diagonal, sin saltar piezas.',
  k:'El rey da un paso y nunca puede ponerse en peligro.'
 };
 let active=null;
 const cleanup=()=>{if(active?.timer!=null)clearTimeout(active.timer);active=null};
 const node=(p,t,text='',cl='')=>{let e=document.createElement(t);if(text)e.textContent=text;if(cl)e.className=cl;p.append(e);return e};
 const button=(p,label,fn,primary=false)=>{const b=node(p,'button',label,'ch311Button'+(primary?' ch311Primary':''));b.type='button';b.onclick=fn;return b};
 const buttons=p=>node(p,'div','','ch311Buttons');
 const key=chess=>chess.fen().split(' ').slice(0,4).join(' ');
 // Fivefold repetition and 75 moves are automatic. Threefold and 50 moves
 // can be claimed by the side to move; this is a casual game without clocks.
 function outcome(chess,reps){
  if(chess.isCheckmate())return '¡Jaque mate! Ganan las '+color(chess.turn()==='w'?'b':'w')+'.';
  if(chess.isStalemate())return '¡Tablas! El rey está ahogado: no hay jugadas legales, pero no está en jaque.';
  if(chess.isInsufficientMaterial())return '¡Tablas! No quedan piezas suficientes para dar mate.';
  if((reps.get(key(chess))||0)>=5)return '¡Tablas! La misma posición se ha repetido cinco veces.';
  if(Number(chess.fen().split(' ')[4])>=150)return '¡Tablas! Se han jugado 75 movimientos por lado sin capturar ni mover peones.';
  return '';
 }
 const canClaim=chess=>chess.isThreefoldRepetition()||chess.isDrawByFiftyMoves();
 const legal=(game,square)=>game.moves(square?{square,verbose:true}:{verbose:true}).filter(m=>m.captured!=='k');
 const describe=m=>{
  if(m.isKingsideCastle?.()||m.isQueensideCastle?.())return 'Enroque: rey y torre se han movido juntos.';
  if(m.isEnPassant?.())return 'Captura al paso: el peón contrario ha sido capturado.';
  if(m.promotion)return '¡El peón se ha convertido en '+names[m.promotion]+'!';
  return 'Última jugada: '+names[m.piece]+' de '+m.from+' a '+m.to+(m.captured?' y captura '+names[m.captured]:'')+'.';
 };
 function start(back){
  cleanup();
  const exit=typeof back==='function'?back:()=>closePanel();
  const Engine=window.dwChessEngine311;
  function scene(title,desc){
   show(title,'',desc,[]);
   const sc=$('scene');sc.className='chess311Scene';sc.replaceChildren();sc.scrollTop=0;
   const f=node(sc,'div','','chess311');
   control($('actions'),'↩ Volver',exit);
   return f;
  }
  function lobby(){
   const f=scene('♟️ Ajedrez','Aprende a jugar o comparte una partida en familia.');
   node(f,'h3','¡Vamos a jugar al ajedrez!');
   node(f,'p','Las blancas empiezan. Toca una pieza y después una casilla marcada en verde.');
   const choices=node(f,'div','','ch311Mode');
   if(typeof Engine!=='function'){node(f,'p','El tablero todavía no se ha cargado. Vuelve a abrir el juego con internet una vez.');return;}
   button(choices,'🧒 1 jugador · contra el ordenador',()=>match(1),true);
   node(choices,'p','Diana lleva las blancas. El ordenador es de nivel principiante.');
   button(choices,'🤝 2 jugadores · en el mismo iPad',()=>match(2));
   node(choices,'p','Turnaos para mover las blancas y las negras. No hace falta internet.');
   const box=node(f,'div','', 'ch311Rules');
   ruleText(box);
  }
  function ruleText(box){
   node(box,'h3','Cómo se juega');
   node(box,'p','El objetivo es dar jaque mate: atacar al rey contrario sin que tenga ninguna jugada para escapar. Nunca se captura un rey.');
   const list=node(box,'ul');
   for(const p of ['p','n','b','r','q','k'])node(list,'li',glyph.b[p]+' '+advice[p]);
   node(list,'li','Enroque: mueve tu rey dos casillas hacia su torre cuando ninguno se haya movido, haya paso libre y el rey no atraviese una casilla atacada.');
   node(list,'li','Captura al paso: un peón puede capturar a otro que acaba de avanzar dos casillas y queda a su lado; solo en la jugada siguiente.');
   node(list,'li','Promoción: si un peón llega al otro extremo, elige dama, torre, alfil o caballo.');
   node(list,'li','Si no hay jugadas legales pero el rey no está en jaque, hay tablas: nadie gana.');
   const a=node(box,'a','Reglas oficiales de la FIDE (para mayores)');a.href='https://handbook.fide.com/chapter/e012023';a.target='_blank';a.rel='noopener noreferrer';
  }
  function match(mode){
   const f=scene(mode===1?'♟️ Ajedrez · 1 jugador':'♟️ Ajedrez · 2 jugadores','Selecciona tu pieza y toca una casilla marcada. ¡Protege a tu rey!');
   const state={mode,game:new Engine(),f,sel:null,last:null,flipped:false,timer:null,prompt:null,help:false,message:'Toca una pieza blanca para empezar.',result:'',reps:new Map()};
   active=state;state.reps.set(key(state.game),1);
   const live=node(f,'div','','ch311Status');live.setAttribute('role','status');live.setAttribute('aria-live','polite');
   const layout=node(f,'div','','ch311Layout'),board=node(layout,'div','','ch311Board');board.setAttribute('role','group');board.setAttribute('aria-label','Tablero de ajedrez de ocho por ocho casillas');
   const aside=node(layout,'div','','ch311Aside');
   const pendingAI=()=>state.mode===1&&state.game.turn()==='b'&&!state.result;
   const current=()=>active===state;
   function cancelAI(){if(state.timer!=null){clearTimeout(state.timer);state.timer=null}}
   function scheduleAI(){
    if(!current()||!pendingAI()||state.prompt||state.timer!=null)return;
    state.timer=setTimeout(()=>{
     state.timer=null;if(!current()||!pendingAI()||state.prompt||$('panel')?.hidden)return;
     // Friendly one-ply AI: often explores randomly; otherwise likes captures
     // and central squares. Never generates an illegal move.
     const list=legal(state.game);if(!list.length){state.result=outcome(state.game,state.reps);render();return;}
     if(canClaim(state.game)&&Math.random()<.5){state.result='¡Tablas! El ordenador ha reclamado un empate según las reglas.';render();return;}
     let m=list[Math.floor(Math.random()*list.length)];
     if(Math.random()<.55){let top=-Infinity;for(const x of list){let score=(x.captured?values[x.captured]*1.4:0)+(x.promotion?values[x.promotion]*.6:0)+(['d4','e4','d5','e5'].includes(x.to)?.7:0)+Math.random()*1.8;if(score>top){top=score;m=x}}}
     commit(m);
    },660);
   }
   function commit(m){
    if(!current()||state.result)return;
    try{
     state.last=state.game.move({from:m.from,to:m.to,...(m.promotion?{promotion:m.promotion}:{})});
    }catch{state.message='Esa jugada no está permitida. Prueba otra casilla.';state.sel=null;state.prompt=null;render();return;}
    state.sel=null;state.prompt=null;state.message=describe(state.last);
    const k=key(state.game);state.reps.set(k,(state.reps.get(k)||0)+1);
    state.result=outcome(state.game,state.reps);
    if(typeof beep==='function'){try{beep()}catch{}}
    render();
   }
   function select(square){
    if(!current()||state.result||state.prompt||pendingAI())return;
    if(state.sel===square){state.sel=null;state.message='Elige la pieza que quieras mover.';render();return;}
    const moves=state.sel?legal(state.game,state.sel).filter(m=>m.to===square):[];
    if(moves.length){
     if(moves.some(m=>m.promotion)){
      state.prompt={type:'promotion',moves};render();
     }else commit(moves[0]);
     return;
    }
    const p=state.game.get(square);
    if(p&&p.color===state.game.turn()){
     state.sel=square;
     state.message=legal(state.game,square).length?advice[p.type]:'Esta pieza no puede moverse ahora. Prueba otra.';
    }else{
     state.message=state.sel?'No se puede mover ahí. Toca una casilla marcada en verde.':'Toca una pieza de las '+color(state.game.turn())+'.';
    }
    render();
   }
   function confirm(type){
    cancelAI();
    if(!state.game.history().length||state.result){if(type==='restart')match(mode);else lobby();return;}
    state.prompt={type};render();
   }
   function render(){
    if(!current())return;
    const turn=state.game.turn();
    live.className='ch311Status'+(state.result?' ch311Win':state.game.isCheck()?' ch311Check':'');
    live.textContent=state.result||((pendingAI()?'🤖 El ordenador está pensando…':(turn==='w'?'⚪ Turno de las blancas':'⚫ Turno de las negras'))+(state.game.isCheck()?' · ¡Jaque!':''));
    board.replaceChildren();
    const ranks=state.flipped?[1,2,3,4,5,6,7,8]:[8,7,6,5,4,3,2,1];
    const files=(state.flipped?'hgfedcba':'abcdefgh').split('');
    const allowed=new Set(state.sel?legal(state.game,state.sel).map(m=>m.to):[]);
    for(let i=0;i<8;i++)for(let j=0;j<8;j++){
     const sq=files[j]+ranks[i],p=state.game.get(sq),checked=p?.type==='k'&&p.color===turn&&state.game.isCheck();
     let cl='ch311Square '+((i+j)%2?'ch311Dark':'ch311Light');
     if(state.last&&(state.last.from===sq||state.last.to===sq))cl+=' ch311Last';
     if(allowed.has(sq))cl+=' ch311Legal';
     if(p)cl+=' ch311Occupied';
     if(state.sel===sq)cl+=' ch311Selected';
     if(checked)cl+=' ch311Checked';
     const b=node(board,'button','',cl);b.type='button';b.onclick=()=>select(sq);b.setAttribute('aria-label',sq+': '+(p?names[p.type]+' '+pieceColor(p.color):'vacía')+(checked?', en jaque':'')+(allowed.has(sq)?', destino permitido':''));
     b.setAttribute('data-square',sq);b.setAttribute('aria-pressed',String(state.sel===sq));
     if(p)node(b,'span',glyph[p.color][p.type]+'\uFE0E','ch311Piece '+(p.color==='w'?'ch311White':'ch311Black')).setAttribute('aria-hidden','true');
     if(i===7)node(b,'span',files[j],'ch311Coord ch311File').setAttribute('aria-hidden','true');
     if(j===0)node(b,'span',String(ranks[i]),'ch311Coord ch311Rank').setAttribute('aria-hidden','true');
    }
    aside.replaceChildren();
    node(aside,'p',state.result?'Puedes empezar otra partida cuando quieras.':(state.game.isCheck()&&!pendingAI()?'Tu rey está en peligro; escapa del ataque.':state.message),'ch311Hint');
    if(state.prompt?.type==='promotion'){
     const p=node(aside,'div','','ch311Prompt');node(p,'h3','¡Tu peón ha llegado al final!');node(p,'p','Elige la nueva pieza.');const promotion=node(p,'div','','ch311Promotion');
     for(const t of ['q','r','b','n']){
      const m=state.prompt.moves.find(x=>x.promotion===t);if(!m)continue;
      const b=button(promotion,names[t][0].toUpperCase()+names[t].slice(1),()=>commit(m));node(b,'span',glyph[turn][t]+'\uFE0E','ch311PromSymbol').setAttribute('aria-hidden','true');
     }
     button(p,'Cancelar',()=>{state.prompt=null;render()});
    }else if(state.prompt){
     const p=node(aside,'div','','ch311Prompt');node(p,'h3','¿Terminar la partida actual?');node(p,'p','Se perderán las jugadas de esta partida.');
     const row=buttons(p),t=state.prompt.type;
     button(row,t==='restart'?'Sí, empezar de cero':'Sí, cambiar jugadores',()=>t==='restart'?match(mode):lobby(),true);
     button(row,'Seguir jugando',()=>{state.prompt=null;render()});
    }else{
     const row=buttons(aside);
     button(row,'🔁 Nueva partida',()=>confirm('restart'),true);
     button(row,'👥 Cambiar jugadores',()=>confirm('lobby'));
     if(mode===2)button(row,'🔄 Girar tablero',()=>{state.flipped=!state.flipped;render()});
     if(!state.result&&!pendingAI()&&canClaim(state.game))button(row,'🤝 Reclamar tablas',()=>{state.result='¡Tablas! Se ha reclamado un empate válido según las reglas.';cancelAI();render()});
     button(row,state.help?'📖 Ocultar reglas':'📖 Cómo se juega',()=>{state.help=!state.help;render()});
    }
    if(state.help){const box=node(aside,'div','','ch311Rules');ruleText(box)}
    const history=state.game.history();if(history.length)node(aside,'small','Jugadas (notación de ajedrez): '+history.slice(-12).join(' · '),'ch311History');
    scheduleAI();
   }
   render();
  }
  lobby();
 }
 window.dwChess311=start;
 window.dwChess311.cleanup=cleanup;
})();
