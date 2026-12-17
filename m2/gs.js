/* ================= رفّ الألعاب: عرض على طريقة منصات الألعاب (m2/gs.js) =================
   في تبويب «الألعاب التفاعلية» من «أدواتي»: صف أغلفة أفقي على سبورة داكنة، والغلاف المختار يكبر وتظهر تحته تفاصيل لعبته:
   نوعها ومن يلعبها ووصفها، وزر «العب الآن» وزر التثبيت. الخلفية غلاف اللعبة المختارة مكبّرًا خافتًا.
   - لكل لعبة غلاف مرسوم بألوان مسطّحة (GS_ART)، بلا أشخاص ولا صور مولَّدة، واسمها مكتوب على الغلاف بخط الدليل.
   - لوحة المفاتيح: الأسهم تنقل الاختيار (يمين/يسار بحسب اتجاه الصفحة)، وEnter يفتح اللعبة. واللمس: لمسة تختار، ولمسة ثانية أو الزر تفتح.
   - البحث في «أدواتي» يصفّي الأغلفة (data-q)، والتثبيت بمعالج الصفحة نفسه (data-tkpin).
   البيانات من TK_T كما هي (الاسم والوصف والرابط)، والوسوم هنا مأخوذة من أوصافها. */
const GS=(()=>{
const R=(x,y,w,h,f,rx,ex)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${rx?` rx="${rx}"`:''}${ex||''}/>`;
const C=(x,y,r,f,ex)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${ex||''}/>`;
const P=(d,f,ex)=>`<path d="${d}" fill="${f}"${ex||''}/>`;
const L=(d,s,w,ex)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${ex||''}/>`;
const stars=(pts,f)=>pts.map(([x,y,r])=>C(x,y,r||1.6,f||'#F3EFE6')).join('');
const hex=(cx,cy,r,f,ex)=>{const p=[0,1,2,3,4,5].map(i=>{const a=Math.PI/3*i+Math.PI/6;return (cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1)}).join('L');return P('M'+p+'Z',f,ex)};
/* الأغلفة: لوح 300×400، ألوان مسطّحة، وعنصر واحد يقود العين. [لون شريط الاسم، الرسم] */
const GS_ART={
cup:['#101A4A',()=>R(0,0,300,400,'#1B2A6B')+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>P('M150 170L'+(150+420*Math.cos(i*Math.PI/6-.13)).toFixed(0)+' '+(170+420*Math.sin(i*Math.PI/6-.13)).toFixed(0)+'L'+(150+420*Math.cos(i*Math.PI/6+.13)).toFixed(0)+' '+(170+420*Math.sin(i*Math.PI/6+.13)).toFixed(0)+'Z','#24378A')).join('')
  +C(150,170,96,'#2A3F9E')+P('M100 104h100v46a50 50 0 0 1-100 0z','#FFB627')+P('M150 104h50v46a50 50 0 0 1-50 50z','#E09A0B')
  +L('M100 116H74a24 24 0 0 0 30 38M200 116h26a24 24 0 0 1-30 38','#FFB627',10)+R(139,198,22,34,'#E09A0B')+R(112,230,76,16,'#FFB627',4)+R(100,244,100,14,'#E09A0B',4)
  +P('M150 124l7 14 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z','#FFF6DC')+R(0,300,300,100,'#101A4A')+R(40,286,70,114,'#16225C')+R(190,300,70,100,'#16225C')+R(110,270,80,130,'#1D2C74')],
manarat:['#0A1226',()=>R(0,0,300,400,'#0E1B3A')+stars([[40,40],[88,70,2],[250,36,2.2],[214,88],[130,30],[30,120],[272,130,1.4],[176,60,1.2]])+C(226,74,26,'#F3EFE6')+C(236,66,24,'#0E1B3A')
  +P('M156 150L-40 86V238z','#FFB627',' opacity=".34"')+P('M156 150L-40 118V196z','#FFCB66',' opacity=".4"')
  +R(0,286,300,114,'#14306B')+P('M0 300c40-10 60 10 100 0s60-10 100 0 60 10 100 0v100H0z','#1B4A8C')+P('M0 330c40-10 60 10 100 0s60-10 100 0 60 10 100 0v70H0z','#10264F')
  +P('M96 300c20-26 96-30 132 0z','#0A1226')+P('M140 296l8-128h20l8 128z','#F3EFE6')+P('M144 232h28l1 20h-30zM146 190h24l1 16h-26z','#D9442E')+R(140,140,36,28,'#FFB627',3)+P('M134 140l24-22 24 22z','#D9442E')+R(132,166,52,8,'#0A1226',2)],
diwan:['#7A1D17',()=>R(0,0,300,400,'#EAD9B5')+R(0,0,300,64,'#15161C')+[0,1,2,3,4,5,6,7,8,9].map(i=>P('M'+(i*30)+' 64l15-34 15 34z','#B3261E')+P('M'+(i*30+8)+' 64l7-16 7 16z','#F3EFE6')).join('')+R(0,64,300,10,'#B3261E')
  +R(0,330,300,70,'#B3261E')+[0,1,2,3,4,5,6,7,8,9].map(i=>P('M'+(i*30)+' 330l15 30 15-30z','#15161C')).join('')+R(0,360,300,8,'#F3EFE6')
  +P('M112 318c-26-44-16-98 38-124 54 26 64 80 38 124z','#D99A1C')+P('M150 194c54 26 64 80 38 124h-38z','#B87F10')+P('M132 196l18-58 18 58z','#D99A1C')+C(150,134,8,'#B87F10')
  +P('M184 232l58-36-10 30-38 26z','#D99A1C')+L('M116 226c-40 8-40 70 0 78','#B87F10',12)+R(104,314,92,12,'#B87F10',4)
  +L('M236 168c0-22 26-22 26-40 0-14-14-22-26-14','#7A1D17',7)+C(236,186,5,'#7A1D17')],
feud:['#0B3B36',()=>R(0,0,300,400,'#0F5C54')+R(40,56,220,170,'#0B3B36',10)+[0,1,2,3].map(i=>R(58,76+i*36,184,26,i===1?'#FFB627':'#14786E',6)+C(74,89+i*36,7,i===1?'#0B3B36':'#0F5C54')).join('')+R(96,84+36-2,96,10,'#0B3B36',4)
  +R(140,226,20,40,'#0B3B36')+P('M34 400V300h92v100z','#1E33D8')+P('M174 400V300h92v100z','#FFB627')+R(26,286,108,20,'#3B55FF',6)+R(166,286,108,20,'#FFCB66',6)
  +C(80,270,16,'#D9442E')+C(220,270,16,'#D9442E')+R(66,274,28,14,'#15161C',4)+R(206,274,28,14,'#15161C',4)],
hive:['#8A5A00',()=>{let s=R(0,0,300,400,'#FFB627');const on=[[2,0],[2,1],[1,2],[1,3],[2,4],[2,5],[1,6]];for(let r=0;r<7;r++)for(let c=0;c<5;c++){const x=30+c*60+(r%2?30:0),y=40+r*52,hit=on.some(o=>o[0]===c&&o[1]===r);s+=hex(x,y,31,hit?'#15161C':((r+c)%3?'#F5A609':'#FFCB66'))}
  return s+L('M'+on.map(o=>(30+o[0]*60+(o[1]%2?30:0))+' '+(40+o[1]*52)).join('L'),'#FFB627',5)+on.map(o=>C(30+o[0]*60+(o[1]%2?30:0),40+o[1]*52,6,'#FFB627')).join('')}],
summit:['#12208F',()=>R(0,0,300,400,'#FAD9A0')+C(214,96,44,'#FF8A3D')+P('M-20 400L96 190l70 96 40-52 114 166z','#3B55FF')+P('M-20 400L150 120l190 280z','#1E33D8')+P('M150 120l34 50-22-8-12 18-14-20-20 8z','#F3EFE6')
  +P('M150 120l190 280H150z','#12208F')+L('M150 122V84','#15161C',4)+P('M150 84l34 12-34 12z','#FFB627')
  +L('M58 382l34-52-24-34 40-50-20-40 40-52','#F3EFE6',5,' stroke-dasharray="2 13"')+P('M84 330l14-22 14 22z','#FFB627')+P('M104 246l14-22 14 22z','#FFB627')],
pairs:['#0C3532',()=>{let s=R(0,0,300,400,'#134E4A');const up={1:1,7:1};for(let i=0;i<12;i++){const x=28+(i%3)*84,y=24+Math.floor(i/3)*88;
    s+=up[i]?R(x,y,76,80,'#F3EFE6',8)+C(x+38,y+40,20,'#FFB627')+C(x+46,y+34,18,'#F3EFE6'):R(x,y,76,80,'#1B6B65',8)+P('M'+(x+38)+' '+(y+22)+'l14 18-14 18-14-18z','#134E4A')}
  return s}],
arena:['#4A0F1C',()=>R(0,0,300,400,'#7C1D2E')+P('M60 0h50L200 400H-40z','#93293C')+P('M190 0h50l100 400H100z','#93293C')+P('M0 320c80-30 220-30 300 0v80H0z','#4A0F1C')
  +R(60,120,180,150,'#15161C',10)+[0,1,2,3].map(i=>R(82+i*40,238-(i+1)*24,26,(i+1)*24,i===3?'#FFB627':'#F3EFE6',4)).join('')+L('M82 150h60M82 168h36','#565A6B',6)
  +C(48,60,12,'#FFCB66')+C(252,60,12,'#FFCB66')],
grid:['#12208F',()=>{let s=R(0,0,300,400,'#1E33D8');for(let i=0;i<6;i++){const x=36+(i%2)*120,y=30+Math.floor(i/2)*98;s+=i===3?R(x,y,108,86,'#FFB627',8)+L('M'+(x+34)+' '+(y+46)+'l14 14 28-32','#15161C',8):R(x,y,108,86,'#F3EFE6',8)+L('M'+(x+18)+' '+(y+28)+'h72M'+(x+18)+' '+(y+48)+'h46','#B4BCDA',7)}
  return s+C(236,330,34,'#12208F')+L('M236 330V308M236 330l16 10','#F3EFE6',6)}],
duel:['#15161C',()=>R(0,0,300,400,'#1E33D8')+P('M190 0h110v400H110z','#FFB627')+P('M178 0L118 190h44L112 400l92-230h-44L206 0z','#F3EFE6')
  +L('M40 110h52M40 136h30','#9DB0FF',8)+L('M214 270h52M236 296h30','#8A5A00',8)+C(60,300,22,'#3B55FF')+C(240,96,22,'#FFCB66')],
spot:['#15161C',()=>R(0,0,300,400,'#F5F2EB')+L('M40 70h220M40 104h180M40 138h220M40 172h140M40 206h200M40 240h120','#C4C0B6',12)+L('M120 172h60','#D9442E',12)
  +C(150,180,74,'none',' stroke="#15161C" stroke-width="14"')+C(150,180,66,'#FFFDF8',' opacity=".72"')+L('M104 172h92','#D9442E',14)+L('M128 152l44 40M172 152l-44 40','#1E33D8',8)
  +L('M204 234l56 62','#15161C',22)],
meteor:['#070B1C',()=>R(0,0,300,400,'#0B1026')+stars([[30,50],[70,120,2],[120,40],[170,90,1.3],[250,60,2],[280,150],[40,210,1.2],[210,200],[150,170,1.8],[96,260]])
  +P('M236 40L96 196l14 12z','#FFB627',' opacity=".5"')+C(102,204,16,'#FFB627')+P('M286 150L176 268l10 10z','#FFCB66',' opacity=".5"')+C(180,274,11,'#FFCB66')+P('M150 10L60 100l8 8z','#F3EFE6',' opacity=".45"')+C(64,104,8,'#F3EFE6')
  +P('M0 400V340c60-30 120-30 170-6s90 24 130 0v66z','#131A3D')+P('M0 400v-34c70-20 130-16 180 0s80 14 120 0v34z','#070B1C')+R(210,306,8,50,'#070B1C')+P('M206 306l8-14 8 14z','#070B1C')],
boat:['#0E3E63',()=>R(0,0,300,400,'#BFE3F2')+C(64,80,30,'#FFCB66')+P('M0 270c40-12 60 12 100 0s60-12 100 0 60 12 100 0v130H0z','#1D6FA5')
  +P('M146 60v176h-84c10-70 40-130 84-176z','#FFFDF8')+P('M156 96v140h70c-6-56-30-104-70-140z','#F3EFE6')+R(146,52,8,196,'#5A3414')+P('M154 52l34 12-34 12z','#D9442E')
  +P('M44 244h212c-6 34-30 52-58 52H98c-26 0-48-18-54-52z','#7A4A21')+R(44,244,212,10,'#5A3414')
  +P('M0 300c40-12 60 12 100 0s60-12 100 0 60 12 100 0v100H0z','#155A8A')+P('M0 340c40-12 60 12 100 0s60-12 100 0 60 12 100 0v60H0z','#0E3E63')+C(40,330,7,'#F3EFE6')+C(262,352,7,'#F3EFE6')+C(150,370,6,'#F3EFE6')],
fort:['#5C3A12',()=>R(0,0,300,400,'#F4DDA6')+C(232,78,30,'#FF8A3D')+P('M20 400V190h36v-30h30v30h30v-30h34v30h30v-30h30v30h34v-30h36v240z','#C68A3C')
  +P('M150 160v240h130V160h-36v30h-34v-30h-30v30h-30z','#A86B25')+P('M118 400V300a32 32 0 0 1 64 0v100z','#5C3A12')+R(60,236,22,34,'#5C3A12',4)+R(218,236,22,34,'#5C3A12',4)
  +R(147,96,6,66,'#5C3A12')+P('M153 96l40 14-40 14z','#1E33D8')+R(0,384,300,16,'#A86B25')],
tug:['#15161C',()=>R(0,0,300,400,'#3B55FF')+R(150,0,150,400,'#FFB627')+R(146,0,8,400,'#F3EFE6')+L('M-10 206c50-14 110 14 160 0s110-14 160 0','#7A4A21',16)+L('M-10 206c50-14 110 14 160 0s110-14 160 0','#A86B25',6,' stroke-dasharray="4 14"')
  +P('M150 150l-22 44h44z','#D9442E')+R(147,150,6,70,'#15161C')+C(60,206,20,'#1E33D8')+C(240,206,20,'#E09A0B')+L('M34 120l20 14M246 290l20 14M40 300l22-12M240 110l22-12','#F3EFE6',6)],
fgroup:['#1B4D36',()=>{let s=R(0,0,300,400,'#2F855A')+C(150,152,104,'none',' stroke="#F3EFE6" stroke-width="5" stroke-dasharray="3 14" stroke-linecap="round"');const cs=['#FFB627','#F3EFE6','#3B55FF','#D9442E','#FFCB66','#9DB0FF','#F3EFE6','#FFB627'];
  cs.forEach((c,i)=>{const a=i*Math.PI/4-.3;s+=C(150+104*Math.cos(a),152+104*Math.sin(a),19,c)});return s+C(150,152,32,'#F3EFE6')+P('M150 130l10 16-10 30-10-30z','#1B4D36')+L('M128 152h44','#1B4D36',5)+R(0,350,300,50,'#1B4D36')}],
fbrain:['#15161C',()=>R(0,0,300,400,'#2D303B')+`<g transform="translate(0 -44)">`+P('M150 96c-18-22-58-16-64 14-28 6-36 44-14 62-10 26 10 52 38 48 10 22 30 24 40 10z','#FF8FA3')+P('M150 96c18-22 58-16 64 14 28 6 36 44 14 62 10 26-10 52-38 48-10 22-30 24-40 10z','#FF6B86')
  +L('M150 100v130M116 130c16 0 22 12 22 26M104 176c18-4 30 4 34 18M186 128c-14 2-22 12-22 26M198 178c-16-4-28 4-32 18','#2D303B',6)
  +P('M166 240l-34 46h26l-10 40 44-56h-28z','#FFB627')+'</g>'+stars([[40,60,3],[262,90,3],[52,300,2.4],[250,320,2.4]],'#9DB0FF')],
friddle:['#241752',()=>R(0,0,300,400,'#3D2A7A')+C(150,150,130,'#4A3590')+L('M104 132c0-34 26-56 54-56 30 0 52 22 52 50 0 40-50 44-50 86','#F3EFE6',30)+C(160,270,19,'#F3EFE6')+P('M160 262a7 7 0 1 1 0 .1zM156 270h8l3 14h-14z','#3D2A7A')
  +P('M36 300h34a12 12 0 1 1 24 0h34v34a12 12 0 1 0 0 24v34H36z','#FFB627')+C(252,60,10,'#FFCB66')+C(40,60,6,'#9DB0FF')]
};
/* وسوم كل لعبة من وصفها: النوع، ثم من يلعبها */
const GS_TAG={cup:['مسابقة مراحل','على دروس الصف كلها'],manarat:['مغامرة ثلاثية الأبعاد','يلعبها المتعلم على جهازه'],diwan:['مسابقة فئات','فريقان'],feud:['سباق تعداد','فريقان'],hive:['وصل الخلايا','فريقان'],
  summit:['سلّم أسئلة','الصف كله أو متسابق'],pairs:['ذاكرة ومطابقة','الكلمة ومعناها'],arena:['أسئلة مفتوحة','بتحكيم المعلم'],grid:['ختام الحصة','خمس دقائق'],duel:['مبارزة','طالبان على الشاشة'],
  spot:['تفكير ناقد','الصف كله'],meteor:['آركيد','سريعة'],boat:['آركيد','سريعة'],fort:['آركيد','سريعة'],tug:['آركيد','فريقان'],fgroup:['ألعاب للصف كله','أكثر من مئة لعبة'],fbrain:['ألعاب قصيرة','أربع عشرة لعبة'],friddle:['ألغاز','مئة لغز']};
/* غلاف من صورة: [الغلاف 3:4، الخلفية العريضة]. «نداء المنارات» لقطة حقيقية من اللعبة */
const GS_IMG={manarat:['m2/img/gs-manarat.webp','m2/img/gs-manarat-w.webp']};
const art=(id,wide)=>{const g=GS_IMG[id];if(g)return `<img class="gs-art" src="${g[wide?1:0]}" alt="" decoding="async">`;const a=GS_ART[id];return `<svg class="gs-art" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${a?a[1]():R(0,0,300,400,'#2D303B')}</svg>`};
let cur=store.get('gsCur','');
function info(t,pins){const on=pins.includes(t.id),tg=GS_TAG[t.id]||[];
  return `<p class="gs-tags">${tg.map(x=>`<span>${esc(x)}</span>`).join('')}</p><h3 class="gs-title">${esc(t.name)}</h3><p class="gs-desc">${esc(t.desc)}</p>
   ${t.by?`<p class="gs-by">${esc(TK_FUN.name)}، إعداد وتطوير: <bdi>${esc(t.by)}</bdi></p>`:''}
   <div class="gs-acts"><a class="gs-play" href="${t.href}">${tkSvg('M8 5l11 7-11 7z')}<span>${typeof gzF==='function'?gzF('العب الآن','العبي الآن'):'العب الآن'}</span></a>
   <button type="button" class="gs-pin" data-tkpin="${t.id}" aria-pressed="${on}">${tkSvg(TK_P.star)}<span>${on?'مثبّتة':'ثبّتها'}</span></button></div>`}
function html(games,pins){if(!games.length)return '';if(!games.some(t=>t.id===cur))cur=games[0].id;const sel=games.find(t=>t.id===cur);
  return `<div class="gs" data-gs>
   <div class="gs-bg" aria-hidden="true">${art(cur,1)}</div>
   <div class="gs-top"><b>الألعاب التفاعلية</b><span>تعلّم باللعب على شاشة الصف</span><i class="mk-num">${games.length}</i></div>
   <div class="gs-row" role="listbox" aria-label="الألعاب التفاعلية" aria-orientation="horizontal">${games.map(t=>`<button type="button" class="gs-c" role="option" data-gsid="${t.id}" data-gq="${esc(fdNorm(t.name+' '+t.desc+' '+(t.by||'')))}" aria-selected="${t.id===cur}" tabindex="${t.id===cur?0:-1}" style="--cb:${(GS_ART[t.id]||['#15161C'])[0]}"><span class="gs-cv">${art(t.id)}<span class="gs-ct">${esc(t.name)}</span></span></button>`).join('')}</div>
   <div class="gs-info" aria-live="polite">${info(sel,pins)}</div>
   <p class="gs-fun"><a href="${TK_FUN.href}">${esc(TK_FUN.go)}</a></p></div>`}
function pick(id,focus){const G=document.querySelector('[data-gs]');if(!G)return;const all=TK_T.map(tkTool),t=all.find(x=>x.id===id);if(!t)return;cur=id;store.set('gsCur',id);
  G.querySelectorAll('.gs-c').forEach(b=>{const on=b.dataset.gsid===id;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on){if(focus)b.focus({preventScroll:true});try{b.scrollIntoView({block:'nearest',inline:'center',behavior:MK.still()?'auto':'smooth'})}catch(e){}}});
  const bg=G.querySelector('.gs-bg');if(bg)bg.innerHTML=art(id,1);const I=G.querySelector('.gs-info');if(I)I.innerHTML=info(t,tkPins())}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.gs-c');if(!b)return;const id=b.dataset.gsid;
  if(id===cur&&b.getAttribute('aria-selected')==='true'&&b.dataset.armed){const a=document.querySelector('.gs-play');if(a){if(a.getAttribute('href').charAt(0)==='#')location.hash=a.getAttribute('href');else location.href=a.getAttribute('href')}return}
  pick(id,false);document.querySelectorAll('.gs-c').forEach(x=>delete x.dataset.armed);b.dataset.armed='1'});
document.addEventListener('keydown',e=>{const b=e.target.closest&&e.target.closest('.gs-c');if(!b)return;const vis=[...document.querySelectorAll('.gs-c')].filter(x=>!x.hidden),i=vis.indexOf(b);let j=-1;
  const rtl=getComputedStyle(b).direction==='rtl';
  if(e.key==='ArrowLeft')j=i+(rtl?1:-1);else if(e.key==='ArrowRight')j=i+(rtl?-1:1);else if(e.key==='Home')j=0;else if(e.key==='End')j=vis.length-1;
  else if(e.key==='Enter'||e.key===' '){e.preventDefault();const a=document.querySelector('.gs-play');if(a)a.click();return}
  if(j<0||j>=vis.length||j===i)return;e.preventDefault();pick(vis[j].dataset.gsid,true)});
/* البحث: تُخفى الأغلفة التي لا تطابق، ويُختار أول ظاهر */
function filter(n){const G=document.querySelector('[data-gs]');if(!G)return 0;let k=0,first=null,keep=false;
  G.querySelectorAll('.gs-c').forEach(b=>{const ok=!n||b.dataset.gq.includes(n);b.hidden=!ok;if(ok){k++;if(!first)first=b;if(b.dataset.gsid===cur)keep=true}});
  if(k&&!keep&&first)pick(first.dataset.gsid,false);G.hidden=!k;return k}
return {html,pick,filter,art};
})();
window.ALM_GS=GS;
