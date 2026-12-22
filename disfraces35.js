/* Original vector costume illustrations inspired by fairy-tale films.
   They decorate the existing Diana avatar; no photos or studio artwork. */
(()=>{
'use strict';
const catalog=[
 {id:'film-elsa',slot:13,name:'Elsa · Reina del hielo',icon:'❄️',price:38,color:'#8ce0f7',top:'#39a6dd',light:'#e6faff',style:'ice'},
 {id:'film-anna',slot:14,name:'Anna · Aventura en la nieve',icon:'🌷',price:34,color:'#2457a5',top:'#263b61',light:'#c8559b',style:'anna'},
 {id:'film-belle',slot:15,name:'Bella · Vestido dorado',icon:'🌹',price:36,color:'#f9c84e',top:'#daa53a',light:'#fff1ad',style:'rose'},
 {id:'film-cinderella',slot:16,name:'Cenicienta · Baile de palacio',icon:'✨',price:35,color:'#a2c6fc',top:'#6c94e8',light:'#e2efff',style:'glass'},
 {id:'film-rapunzel',slot:17,name:'Rapunzel · Flores mágicas',icon:'🌸',price:36,color:'#c58ce7',top:'#9758bb',light:'#fbd6ef',style:'flowers'},
 {id:'film-ariel',slot:18,name:'Ariel · Princesa del mar',icon:'🐚',price:34,color:'#42c1b4',top:'#8274d8',light:'#b8fff0',style:'sea'},
 {id:'film-moana',slot:19,name:'Vaiana · Exploradora del mar',icon:'🌺',price:32,color:'#edca94',top:'#d9684c',light:'#fff0cc',style:'island'},
 {id:'film-jasmine',slot:20,name:'Jasmín · Estrellas de palacio',icon:'💎',price:36,color:'#59cfcd',top:'#2096a1',light:'#ffe5a0',style:'jewel'},
 {id:'film-snowwhite',slot:21,name:'Blancanieves · Bosque encantado',icon:'🍎',price:30,color:'#f8d757',top:'#345ba9',light:'#f56e77',style:'apple'},
 {id:'film-aurora',slot:22,name:'Aurora · Rosa de cuento',icon:'🎀',price:32,color:'#f194c4',top:'#d864a0',light:'#ffe2f2',style:'pink'},
 {id:'film-tinker',slot:23,name:'Campanilla · Hada del jardín',icon:'🧚',price:32,color:'#7acb64',top:'#4aa64a',light:'#e1f7b8',style:'fairy'},
 {id:'film-minnie',slot:24,name:'Minnie · Fiesta de lunares',icon:'🎀',price:30,color:'#e94c6f',top:'#d5385c',light:'#fff6ed',style:'bow'},
 {id:'film-mirabel',slot:25,name:'Mirabel · Encanto',icon:'🦋',price:32,color:'#28a8ad',top:'#166d7e',light:'#fef6eb',style:'mirabel'},
 {id:'film-isabela',slot:26,name:'Isabela · Encanto',icon:'🌺',price:34,color:'#b276d2',top:'#8351af',light:'#f2d6f4',style:'isabela'},
 {id:'film-mulan',slot:27,name:'Mulán · Jardín de magnolias',icon:'🌸',price:34,color:'#3b709a',top:'#78a65c',light:'#eff5c6',style:'mulan'},
 {id:'film-pocahontas',slot:28,name:'Pocahontas · Colores del viento',icon:'🍂',price:31,color:'#d7aa69',top:'#a57742',light:'#f6dca5',style:'pocahontas'},
 {id:'film-tiana',slot:29,name:'Tiana · Princesa del pantano',icon:'🪷',price:36,color:'#a9c761',top:'#5f983c',light:'#f4f3af',style:'tiana'},
 {id:'film-merida',slot:30,name:'Mérida · Brave',icon:'🏹',price:34,color:'#187a78',top:'#205968',light:'#9ad3b7',style:'merida'},
 {id:'film-raya',slot:31,name:'Raya · Último dragón',icon:'🐉',price:34,color:'#728445',top:'#805f38',light:'#f6d581',style:'raya'},
 {id:'film-asha',slot:32,name:'Asha · Wish',icon:'⭐',price:34,color:'#9770c3',top:'#674293',light:'#e6b7ef',style:'asha'},
 {id:'film-lilo',slot:33,name:'Lilo · Lilo y Stitch',icon:'🌺',price:29,color:'#e74254',top:'#bb2745',light:'#fca790',style:'lilo'},
 {id:'film-alice',slot:34,name:'Alicia · País de las Maravillas',icon:'🫖',price:32,color:'#62a4df',top:'#4685bd',light:'#d9effc',style:'alice'},
 {id:'huntr-rumi',slot:35,name:'Rumi · HUNTR/X',icon:'🎤',price:36,color:'#f7cc48',top:'#28283c',light:'#ffe695',style:'rumi'},
 {id:'huntr-mira',slot:36,name:'Mira · HUNTR/X',icon:'🎵',price:36,color:'#ffca4f',top:'#362b46',light:'#ef83b3',style:'mira'},
 {id:'huntr-zoey',slot:37,name:'Zoey · HUNTR/X',icon:'🎧',price:36,color:'#45c8ea',top:'#2367b4',light:'#d6faff',style:'zoey'}
].map(x=>({...x,kind:'costume'}));
window.dwCostumeCatalog35=catalog;
const owned=x=>Array.isArray(S.shops31)&&S.shops31.includes(x.id);
window.dwCostumeList35=()=>catalog.filter(owned).map(x=>[x.slot,x.icon+' '+x.name]);
let preview=null;
window.dwPreviewCostume35=(ctx,slot)=>{const prior=preview;preview=slot;try{paintDiana(ctx)}finally{preview=prior}};
window.dwPaintCostume35=(d,slot)=>{
 const x=catalog.find(c=>c.slot===(preview??slot));
 if(!x||preview===null&&!owned(x))return false;
 const st=x.style;
 const path=(color,draw,stroke=null,w=1)=>{d.beginPath();draw(d);if(color){d.fillStyle=color;d.fill()}if(stroke){d.strokeStyle=stroke;d.lineWidth=w;d.lineJoin='round';d.lineCap='round';d.stroke()}};
 const ellipse=(X,Y,rx,ry,c,angle=0)=>path(c,q=>q.ellipse(X,Y,rx,ry,angle,0,Math.PI*2));
 const line=(x1,y1,x2,y2,c,w=1)=>path(null,q=>{q.moveTo(x1,y1);q.lineTo(x2,y2)},c,w);
 const poly=(c,pts,stroke=null,w=1)=>path(c,q=>{q.moveTo(...pts[0]);pts.slice(1).forEach(p=>q.lineTo(...p));q.closePath()},stroke,w);
 const gradient=(c1,c2,y=116,Y=246)=>{const g=d.createLinearGradient(0,y,0,Y);g.addColorStop(0,c1);g.addColorStop(1,c2);return g};
 const star=(X,Y,r,c)=>{const pts=[];for(let i=0;i<10;i++){let a=-Math.PI/2+i*Math.PI/5,k=i%2?r*.42:r;pts.push([X+Math.cos(a)*k,Y+Math.sin(a)*k])}poly(c,pts)};
 const bow=(X,Y,c)=>{ellipse(X-9,Y,12,8,c,-.4);ellipse(X+9,Y,12,8,c,.4);ellipse(X,Y,5,6,'#ffd5e4')};
 const crown=(c='#ffd875')=>{poly(c,[[92,32],[92,20],[101,25],[110,12],[118,24],[129,20],[128,32]],'#ae8151',1);ellipse(110,25,3,4,'#fff7f9')};
 d.save();
 // Concert stage looks and adventurer trousers use a distinct silhouette.
 const boot=(left,right,shade,trim='')=>{for(const pos of [left,right]){poly(shade,[[pos-11,229],[pos+11,229],[pos+11,258],[pos+16,267],[pos+16,277],[pos-15,277],[pos-15,268],[pos-11,259]],'#211a37',1.15);if(trim){line(pos-10,230,pos+10,230,trim,3);for(let y=237;y<261;y+=6)line(pos-4,y,pos+4,y,trim,1.3)}}};
 const mic=(X,Y,c)=>{line(X,Y,X+6,Y-19,c,4);ellipse(X+7,Y-20,5,6,c,.3);line(X+2,Y-20,X+11,Y-18,'#fff9',1)};
 const sleeve=(side,c)=>{const a=110+side*31,b=110+side*43,e=110+side*51;poly(c,[[a,118],[b,119],[e,142],[e-6*side,149],[a+6*side,138]],'#51394d77',1.1)};
 if(st==='rumi'){
   // Jacket, black shorts, lace-up boots, and purple side braid.
   poly('#28283c',[[80,166],[139,166],[144,190],[141,210],[113,210],[110,201],[106,210],[79,210],[76,192]]);
   poly('#f7f3ed',[[93,119],[125,119],[132,170],[89,170]],'#c5bac3',1);
   sleeve(-1,'#f7cc48');sleeve(1,'#f7cc48');
   poly(gradient('#ffe484','#eab531'),[[78,117],[96,116],[103,145],[101,169],[74,169]],'#a6804b',1.2);
   poly(gradient('#ffe484','#eab531'),[[124,116],[142,117],[146,169],[119,169],[117,145]],'#a6804b',1.2);
   line(77,160,91,160,'#5d4057',2);line(132,159,144,159,'#5d4057',2);line(81,172,140,172,'#8e64ba',3);ellipse(110,172,4,3,'#f7d775');
   path(null,q=>{q.moveTo(83,27);q.bezierCurveTo(102,13,134,14,145,30)},'#8851c6',5);
   for(let j=0;j<12;j++){const X=151+(j>4?(j-4)*1.5:0),Y=43+j*7;ellipse(X+(j%2?2:-2),Y,8-j*.28,6.6-j*.2,j%2?'#8e50b0':'#ad76da',j%2?.32:-.32)}
   line(161,117,166,118,'#f4ca59',3);star(126,127,4,'#fff7dd');boot(94,126,'#322840','#ecdaf3');mic(165,188,'#b52f9b');
   d.restore();return true;
 }
 if(st==='mira'){
   // T-shirt, gold pleated skirt, vivid pink side locks and tall boots.
   sleeve(-1,'#362b46');sleeve(1,'#362b46');
   poly(gradient('#59445d','#362b46'),[[78,118],[141,118],[142,168],[78,168]],'#292039',1.2);
   star(110,140,13,'#ed85af');star(110,140,6,'#ffd85c');
   path(gradient('#ffe394','#e4a927',166,218),q=>{q.moveTo(81,166);q.lineTo(139,166);q.lineTo(156,216);q.quadraticCurveTo(110,223,64,216);q.closePath()},'#9a713b',1.4);
   for(const dx of [-24,-16,-8,0,8,16,24])line(110+dx,172,110+dx*1.52,214,dx%16?'#fff5b4a0':'#a66e5270',1.5);
   line(81,168,139,168,'#333046',4);ellipse(111,168,4,3,'#f2a4c0');
   for(const a of [-1,1])path('#dc528b',q=>{q.moveTo(110+a*37,35);q.quadraticCurveTo(110+a*55,77,110+a*61,119);q.quadraticCurveTo(110+a*51,131,110+a*44,109);q.lineTo(110+a*43,70);q.closePath()},'#a64b78',1);
   line(146,41,151,49,'#ffd4e7',2.1);boot(93,126,'#302838','#f278a4');mic(166,190,'#e26f99');
   d.restore();return true;
 }
 if(st==='zoey'||st==='raya'){
   const pop=st==='zoey', main=pop?'#48beed':'#768956', accent=pop?'#bef6ff':'#ffe6a3';
   if(!pop)path('#b45b49',q=>{q.moveTo(83,120);q.lineTo(141,120);q.lineTo(165,192);q.lineTo(123,183);q.lineTo(63,194);q.closePath()},'#82372f',1.25);
   poly(gradient(accent,main),[[88,126],[130,126],[142,168],[78,168]],'#42506b',1.25);
   line(86,120,93,136,pop?'#266fde':'#cab38a',4);line(135,120,128,136,pop?'#266fde':'#cab38a',4);
   poly(pop?'#407bbe':'#68784e',[[80,169],[141,169],[146,242],[138,260],[115,260],[110,206],[106,260],[81,260],[75,242]],'#3c4a62',1.25);
   if(pop){
     for(const [x,y,c] of [[88,184,'#feb491'],[125,207,'#ad72d8'],[92,228,'#c8f49f'],[131,243,'#f2adba'],[120,181,'#ffd594']])poly(c,[[x-5,y],[x,y-6],[x+5,y],[x,y+8]]);
     ellipse(78,28,12,10,'#40324b');ellipse(139,27,12,10,'#40324b');line(68,28,80,21,'#78d8ea',2.2);line(139,20,149,27,'#f99ebd',2.2);
     line(145,148,158,143,'#7867c7',5);line(83,170,137,170,accent,3);star(110,146,5,'#fff6b8');mic(167,189,'#4489df');boot(93,126,'#353252','#9ce6ef');
     // Keep the patterned legs visible above the sneakers.
     poly('#407bbe',[[81,229],[104,229],[103,253],[84,253]]);poly('#407bbe',[[116,229],[140,229],[137,253],[118,253]]);star(128,242,5,'#f2adba');
   }else{poly('#dbad68',[[67,40],[104,10],[117,11],[153,39],[146,45],[74,45]],'#8e603c',1.5);line(73,40,148,40,'#fbdf9e',2);line(82,170,140,170,'#916843',5);line(90,198,92,245,'#bcbd77',2);line(130,198,129,245,'#bcbd77',2);boot(93,126,'#674c40','#d5a77d')}
   d.restore();return true;
 }
 // Outer costume details, with uncovered hands/face and separate skirts.
 if(st==='ice'||st==='anna'){
   path(st==='ice'?'#b9eff7c4':'#ae3d79',q=>{q.moveTo(81,117);q.quadraticCurveTo(58,156,46,242);q.quadraticCurveTo(110,260,173,241);q.quadraticCurveTo(158,156,139,117);q.closePath()},st==='ice'?'#66bed76b':'#82366f',1.3);
   if(st==='ice')for(let k=0;k<12;k++)star(55+(k%4)*35,172+Math.floor(k/4)*24,3,'#f8ffff');
 }
 if(st==='fairy'){for(let a of [-1,1]){ellipse(110+a*48,146,27,42,'#d7f0ffb3',a*.54);ellipse(110+a*43,180,22,28,'#fff7ffb0',a*.65)}}
 const skirtBottom=({mirabel:239,isabela:247,mulan:246,pocahontas:221,tiana:242,merida:250,asha:243,lilo:219,alice:223})[st]||(st==='island'||st==='bow'||st==='fairy'?222:245);
 const topColor=gradient(x.light,x.top,115,176);
 path(topColor,q=>{q.moveTo(77,119);q.quadraticCurveTo(110,130,143,119);q.lineTo(140,167);q.quadraticCurveTo(110,178,80,167);q.closePath()},x.top,1.3);
 if(st==='glass'||st==='apple'||st==='rose'){for(let a of [-1,1])ellipse(110+a*35,128,14,15,st==='apple'?'#4168bb':x.light)}
 if(st==='anna'){ellipse(110,129,34,11,'#bd4b93');ellipse(110,136,4,4,'#f1cc6e')}
 path(gradient(x.light,x.color,160,skirtBottom),q=>{q.moveTo(80,164);q.lineTo(140,164);q.quadraticCurveTo(151,200,164,skirtBottom);q.quadraticCurveTo(110,skirtBottom+8,56,skirtBottom);q.quadraticCurveTo(65,201,80,164);q.closePath()},x.top,1.25);
 for(let k=0;k<5;k++)line(89+10*k,174,73+18*k,skirtBottom-4,x.top+'60',1.3);
 if(st==='jewel'){line(62,222,158,222,x.light,5);ellipse(94,247,16,19,x.color);ellipse(126,247,16,19,x.color);line(82,179,138,179,'#ffe2a0',5);ellipse(110,180,6,6,'#fce8a0')}
 if(st==='ice'){for(let i=0;i<16;i++)star(68+(i*19)%88,176+(i*13)%62,2.4+i%3,'#f5ffff');line(80,167,140,167,'#e1f9ff',4);crown('#d5faff')}
 if(st==='anna'){for(let k=0;k<5;k++){ellipse(78+k*16,229,4,5,'#eb79a1');line(78+k*16,225,78+k*16,216,'#81ce8b',1.5)}line(80,164,140,164,'#d8b27e',3);bow(136,35,'#c84d8e')}
 if(st==='rose'){for(let k=0;k<3;k++)path(null,q=>{q.moveTo(70+k*8,193+k*9);q.quadraticCurveTo(110,219+k*8,150-k*8,193+k*9)},'#fff2a1',2.4);ellipse(110,158,7,5,'#e45c73');crown()}
 if(st==='glass'){for(let k=0;k<8;k++)star(72+(k*19)%76,187+(k*11)%48,3,'#fff8e9');line(81,165,139,165,'#dceaff',5);line(93,27,127,27,'#ddeaff',5)}
 if(st==='flowers'){for(let k=0;k<5;k++){let X=73+k*18,Y=210+(k%2)*14;for(let j=0;j<5;j++)ellipse(X+Math.cos(j*1.257)*3,Y+Math.sin(j*1.257)*3,2.4,2.4,'#ffe5ee');ellipse(X,Y,2,2,'#ffd36a')}for(let k=0;k<4;k++)line(103,125+k*9,117,129+k*9,'#f5d2f3',2);for(let k=0;k<3;k++)ellipse(137+k*4,32+k*5,4,4,['#fde5a4','#f39dc9','#d6f1ad'][k])}
 if(st==='sea'){for(let k=0;k<12;k++){let X=74+(k%4)*22,Y=181+Math.floor(k/4)*18;path(null,q=>{q.arc(X,Y,8,0,Math.PI)},'#dcfff3',1.4)}ellipse(110,141,8,6,'#fff2dc');ellipse(135,29,6,4,'#fff9ed')}
 if(st==='island'){for(let k=0;k<7;k++)line(64+k*15,204,64+k*15,219,'#bd884d',3);line(79,170,141,170,'#fff0c8',5);ellipse(110,134,5,7,'#68cfd0');ellipse(134,35,7,6,'#e96767')}
 if(st==='jewel'){star(110,132,7,'#ffecaa');poly('#ffeeba',[[90,29],[110,23],[130,29],[110,33]]);ellipse(110,28,5,7,'#5bcfcf')}
 if(st==='apple'){line(80,164,140,164,'#f58b68',3);ellipse(110,130,7,5,'#fff0ba');bow(108,20,'#ec4055')}
 if(st==='pink'){poly('#ffe1f6',[[74,123],[110,138],[146,123],[139,138],[110,149],[81,138]]);line(80,165,140,165,'#ffe5f0',3);crown()}
 if(st==='fairy'){for(let k=0;k<5;k++)poly(k%2?'#8fda6a':'#5fb45a',[[75+k*14,183],[91+k*14,183],[83+k*14,225]]);star(166,169,8,'#ffe5a0');line(166,178,166,194,'#ebce8f',3);ellipse(136,34,6,5,'#d3ed88')}
 if(st==='mirabel'){
   for(const a of [-1,1])ellipse(110+a*34,127,15,12,'#fff6ed');
   poly('#fff8eb',[[79,119],[141,119],[140,166],[80,166]],'#d9a8b2',1);
   for(let i=0;i<8;i++){const X=75+i*10,Y=229-(i%3)*9;star(X,Y,4,['#f5df5f','#fe98a6','#a5edb0'][i%3]);line(X,Y+3,X,Y+8,'#87d2a4',1.2)}
   for(const X of [96,124])path(null,q=>q.arc(X,66,9,0,Math.PI*2),'#5f843d',2.8);
   line(105,65,115,65,'#5f843d',2);line(82,124,138,124,'#db517c',2);line(79,170,141,170,'#f7d285',2.7);
 }
 if(st==='isabela'){
   for(let i=0;i<4;i++){const Y=179+i*17;path(null,q=>{q.moveTo(75-i*4,Y);q.bezierCurveTo(95,197+i*14,123,193+i*17,146+i*4,Y)},'#fcd6f1',2.4)}
   for(let i=0;i<8;i++){const X=82+(i*19)%58,Y=132+(i*12)%98;for(const a of [0,2.1,4.2])ellipse(X+3*Math.cos(a),Y+3*Math.sin(a),2.6,2.6,'#f4adcf');ellipse(X,Y,1.7,1.7,'#ffec9b')}
   for(const a of [0,1.26,2.52,3.78,5.04])ellipse(139+5*Math.cos(a),36+5*Math.sin(a),4.3,4.3,'#ed91c2');ellipse(139,36,3,3,'#ffe28e');
 }
 if(st==='mulan'){
   for(const a of [-1,1])sleeve(a,'#9cc17d');
   poly('#9fbe79',[[78,119],[140,119],[137,167],[83,167]],'#54794b',1);
   poly('#4b7f9b',[[82,120],[124,162],[114,169],[78,134]]);poly('#f7e4c4',[[140,121],[102,165],[92,165],[130,122]]);
   line(78,169,141,169,'#bd3c64',7);line(110,174,128,232,'#dc567b',4);
   for(const a of [0,1.26,2.52,3.78,5.04])ellipse(137+5*Math.cos(a),32+5*Math.sin(a),4.3,4.3,'#f987a0');
 }
 if(st==='pocahontas'){
   poly('#dbb375',[[80,118],[137,132],[140,166],[78,166]],'#a87749',1.35);
   for(let k=0;k<8;k++)line(76+k*9,205,70+k*10,219,'#8e614039',2.2);
   line(80,166,139,166,'#9a6548',3);path(null,q=>{q.moveTo(92,117);q.quadraticCurveTo(111,143,130,117)},'#39b9b8',3.1);ellipse(111,133,4,7,'#8ff5e3');
 }
 if(st==='tiana'){
   for(let i=0;i<5;i++){const X=72+i*19;path(gradient('#f2f7b7','#78ad55',174,245),q=>{q.moveTo(X+5,168);q.quadraticCurveTo(X+17,205,X+8,246);q.quadraticCurveTo(X-9,216,X+5,168);q.closePath()},'#689a49',1)}
   poly('#88b85e',[[78,120],[110,138],[141,120],[135,166],[84,166]],'#5c883f',1);
   for(let i=0;i<5;i++)ellipse(137+4*Math.cos(i*1.26),29+3*Math.sin(i*1.26),4.5,4,'#fff1c7');ellipse(137,29,2.4,2.1,'#abe07c');
 }
 if(st==='merida'){
   for(const a of [-1,1])sleeve(a,'#2c726c');
   line(78,166,141,166,'#d4ab72',4);line(67,238,153,238,'#92c4aa',2.7);
   for(let j=0;j<7;j++){const Y=37+j*11;for(const a of [-1,1])path(null,q=>{q.moveTo(110+a*40,Y);q.quadraticCurveTo(110+a*54,Y+2,110+a*40,Y+13)},j%2?'#bb573c':'#db6e43',3.3)}
 }
 if(st==='asha'){
   for(const a of [-1,1])sleeve(a,'#9c7bc5');
   poly('#b088cf',[[80,121],[141,121],[137,167],[81,167]],'#674293',1);line(83,126,133,166,'#d9b3e4',2.1);line(80,168,140,168,'#e79dbf',5);
   for(let i=0;i<4;i++)line(82+i*16,177,70+i*26,237,'#eed1f8a0',2);
   star(165,179,9,'#ffde65');line(165,188,165,200,'#ad783e',2);
 }
 if(st==='lilo'){
   path('#eb4e5e',q=>{q.moveTo(76,120);q.lineTo(143,120);q.quadraticCurveTo(145,173,158,218);q.quadraticCurveTo(108,229,61,218);q.quadraticCurveTo(76,162,76,120);q.closePath()},'#a93346',1.2);
   for(const [X,Y,ang] of [[98,140,.6],[128,162,-.65],[80,193,.8],[109,213,-.6],[136,205,-.7]]){ellipse(X,Y,7,14,'#fff8e4',ang);line(X-3,Y+9,X+3,Y-9,'#e5787d',1)}
   for(let i=0;i<5;i++)ellipse(135+5*Math.cos(i*1.26),35+5*Math.sin(i*1.26),4.2,4.2,'#ff8795');ellipse(135,35,3,3,'#ffe775');
 }
 if(st==='alice'){
   for(const a of [-1,1])ellipse(110+a*34,128,13,15,'#99c9ed');
   poly('#fffaf1',[[97,127],[123,127],[121,165],[137,214],[84,214],[100,165]],'#c8d2dc',1);
   line(81,165,140,165,'#fff8ef',5);path(null,q=>{q.moveTo(79,43);q.quadraticCurveTo(101,12,139,34)},'#3a3243',5);bow(126,32,'#393241');line(86,219,135,219,'#fcf7ed',3);
 }
 if(st==='bow'){for(let k=0;k<12;k++)ellipse(70+(k%5)*20,178+Math.floor(k/5)*17,3.8,3.8,'#fff8f6');ellipse(84,17,12,12,'#332832');ellipse(136,17,12,12,'#332832');bow(110,24,'#ed4e72');line(80,165,140,165,'#332832',4)}
 d.restore();return true;
};
})();
