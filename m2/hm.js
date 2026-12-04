/* ================= رأس الرئيسية الجديد (المرحلة الأولى من الواجهة الجديدة) =================
   يحل محل صورة الرأس: صفحة هادئة بلا صورة خلف النص، وبجانبها صورة متحركة بلا أشخاص:
   كتاب الدليل مفتوح تصعد منه بطاقات الأسبوع، وعلامة الكتاب على الحصة المختارة في البطاقة.
   - إن كان للمعلم جدول في «إعدادي» فالبطاقات أيام الأسبوع الخمسة (ح ن ث ر خ): الممتلئة يوم فيه حصة لهذا الصف، والمنقّطة يوم بلا حصة.
   - وإلا فالبطاقات حصص الأسبوع بأرقام ترتيبها في وسط المروحة، ولون شريطها للمادة: بنفسجي للتربية الإسلامية، وأخضر للقرآن.
   لمس بطاقة يختار حصتها (data-alpick، ومعالجه في الصفحة)، وتنتقل العلامة معها.
   الحركة: تمهيد مرة واحدة في الجلسة، ثم حركة هادئة يوقفها زر صغير (dms:heroStill)، ولا حركة مع «تقليل الحركة».
   تُحقن بين علامتي hm بعد ct، وتلفّ alTodayHTML فتعيد كتابة قسم الرأس وحده. */
const HM=(()=>{
const O='stroke="var(--hw-out)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
const DAYL=['ح','ن','ث','ر','خ'];
const G0={
 w:{vb:'0 0 640 470',stage:'<path d="M30 124Q30 64 90 64H560Q620 64 620 124V400Q620 440 580 440H70Q30 440 30 400Z" fill="var(--hw-stage)"/>',
    book:[320,318,1.15],cw:100,ch:124,sw:2.5,fs:31,lift:10,pos:[[528,222,12],[424,176,6],[320,160,0],[216,176,-6],[112,222,-12]],
    rings:[[70,40,1.5,'var(--hw-acc)'],[598,34,1.1,'var(--hw-ring)'],[330,26,.8,'var(--hw-ring)']]},
 n:{vb:'0 12 390 214',stage:'<rect x="0" y="46" width="390" height="180" rx="28" fill="var(--hw-stage)"/>',
    book:[195,134,.62],cw:58,ch:72,sw:2,fs:18,lift:6,pos:[[331,96,12],[263,78,6],[195,71,0],[127,78,-6],[59,96,-12]],
    rings:[[22,34,.9,'var(--hw-acc)'],[370,30,.7,'var(--hw-ring)']]}};
const f1=n=>(Math.round(n*10)/10).toString();
const spark=(x,y,s,c)=>`<circle class="hw-tw" cx="${x}" cy="${y}" r="${f1(5*s)}" fill="none" stroke="${c}" stroke-width="${f1(2.4*s)}"/>`;
function geo(G,i){const [x,y,r]=G.pos[i],w=G.cw,h=G.ch,k=w/88,a=r*Math.PI/180,c=Math.cos(a),sn=Math.sin(a);
  const W=(lx,ly)=>[x+lx*c-ly*sn,y+lx*sn+ly*c],ax=-w/2+20*k,ay=-h/2-5*k;return {x,y,r,w,h,k,c,sn,ax,ay,bm:W(ax,ay),foot:W(0,h/2+7*k)}}
let introDone=false;
function svg(o){const G=o.compact?G0.n:G0.w,[bx,by,bs]=G.book,O2=`stroke="var(--hw-out)" stroke-width="${G.sw}" stroke-linejoin="round"`;
  const days=[0,1,2,3,4].map(i=>Object.assign({has:false,q:false,k:'',l:''},o.days[i]||{}));const on=days[o.on]&&days[o.on].has?o.on:-1;
  const cards=days.map((d,i)=>{if(o.skip&&!d.has)return '';const g=geo(G,i),{w,h,k}=g;const dx=bx-g.x,dy=by+30*bs-g.y,fx=dx*g.c+dy*g.sn,fy=-dx*g.sn+dy*g.c;
    const body=d.has
      ?`<rect class="hw-cd" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${f1(13*k)}" fill="var(--hw-card)" ${O2}/>
        <rect x="${f1(-w/2+8*k)}" y="${f1(-h/2+8*k)}" width="${f1(w-16*k)}" height="${f1(8*k)}" rx="${f1(4*k)}" fill="${d.q?'#047857':'#6D28D9'}"/>
        <text class="hw-l" y="${f1(-h/2+46*k)}" font-size="${G.fs}">${d.l}</text>
        <rect x="${f1(-w/2+12*k)}" y="${f1(12*k)}" width="${f1(w-24*k)}" height="${f1(7*k)}" rx="${f1(3.5*k)}" fill="var(--hw-line)"/>
        <rect x="${f1(w/2-12*k-(w-24*k)*.56)}" y="${f1(27*k)}" width="${f1((w-24*k)*.56)}" height="${f1(7*k)}" rx="${f1(3.5*k)}" fill="var(--hw-line)"/>
        <g transform="translate(${f1(-w/2+18*k)} ${f1(h/2-18*k)})"><g class="hw-ck"><circle r="${f1(9.5*k)}" fill="#34D399"/><path d="M${f1(-4.2*k)} ${f1(.4*k)}l${f1(3*k)} ${f1(3*k)} ${f1(5.4*k)}${f1(-6.4*k)}" fill="none" stroke="#0B3B2C" stroke-width="${f1(2.2*k)}" stroke-linecap="round" stroke-linejoin="round"/></g></g>
        <g transform="translate(${f1(g.ax)} ${f1(g.ay)})"><path class="hw-rb" d="M0 0H${f1(15*k)}V${f1(32*k)}L${f1(7.5*k)} ${f1(25.5*k)}L0 ${f1(32*k)}Z" fill="#34D399"/></g>`
      :`<rect class="hw-cd" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${f1(13*k)}" fill="none" stroke="var(--hw-dash)" stroke-width="${G.sw}" stroke-dasharray="${f1(6*k)} ${f1(7*k)}" stroke-linecap="round"/>${d.l?`<text class="hw-l" y="${f1(-h/2+46*k)}" font-size="${G.fs}">${d.l}</text>`:''}`;
    return `<g transform="translate(${g.x} ${g.y}) rotate(${g.r})"><g class="hw-c${d.has?'':' off'}${i%2?' b':''}${i===on?' on first':''}" style="--i:${i};--fx:${f1(fx)}px;--fy:${f1(fy)}px" data-day="${i}" data-b="${f1(g.bm[0])},${f1(g.bm[1])},${g.r}"${d.has?` data-alpick="${esc(d.k)}" data-k="${esc(d.k)}" role="button" tabindex="-1" aria-label="${esc(d.t||'')}"`:''}><g class="hw-lift"><g class="hw-bob">${body}</g></g></g></g>`}).join('');
  const trails=days.map((d,i)=>{if(!d.has)return '';const g=geo(G,i),e=g.foot,q=46*g.k;return `<path d="M${bx} ${f1(by-14*bs)}C${bx} ${f1(by-72*bs)} ${f1(e[0]-q*g.sn)} ${f1(e[1]+q*g.c)} ${f1(e[0])} ${f1(e[1])}"/>`}).join('');
  const tg=on>=0?geo(G,on):null,k=G.cw/88,PL='M-128 21C-98 15-54 17-22 29M-128 39C-98 33-54 35-22 47M-128 57C-98 51-54 53-22 65';
  const book=`<g transform="translate(${bx} ${by}) scale(${bs})"><g class="hw-book">
    <path d="M-160 15C-104 4-44 7 0 25C44 7 104 4 160 15V104C104 93 44 96 0 114C-44 96-104 93-160 104Z" fill="#6D28D9" ${O}/>
    <path d="M0 10C-40-8-100-10-150 0V88C-100 78-40 80 0 98Z" fill="#FFFFFF" ${O}/><path d="M0 10C40-8 100-10 150 0V88C100 78 40 80 0 98Z" fill="#FFFFFF" ${O}/>
    <path d="${PL}M22 29C54 17 98 15 128 21M22 47C54 35 98 33 128 39M22 65C54 53 98 51 128 57" fill="none" stroke="var(--hw-line)" stroke-width="5" stroke-linecap="round"/>
    <g class="hw-page"><path d="M0 10C-40-8-100-10-150 0V88C-100 78-40 80 0 98Z" fill="#FFFFFF" ${O}/><path d="${PL}" fill="none" stroke="var(--hw-line)" stroke-width="5" stroke-linecap="round"/></g></g></g>`;
  const sx=bx-7.5*k*1.35,sy=by-7*bs;
  return `<svg class="hw${o.intro?' is-intro':''}${on<0?' none':''}" viewBox="${G.vb}" role="img" aria-label="${o.label}" style="--lift:${G.lift}px;--sx:${f1(sx)}px;--sy:${f1(sy)}px;--bx:${tg?f1(tg.bm[0]):f1(sx)}px;--by:${tg?f1(tg.bm[1]):f1(sy)}px;--br:${tg?tg.r:0}deg">
  ${G.stage}${G.rings.map(r=>spark(r[0],r[1],r[2],r[3])).join('')}
  <g class="hw-tr" fill="none" stroke="var(--hw-dash)" stroke-width="${G.sw}" stroke-dasharray="2 9" stroke-linecap="round">${trails}</g>${trails?`<circle class="hw-src" cx="${bx}" cy="${f1(by-14*bs)}" r="${f1(4.2*bs+1)}" fill="var(--hw-dash)"/>`:''}
  ${book}${cards}<path class="hw-fly" d="M0 0H${f1(15*k)}V${f1(32*k)}L${f1(7.5*k)} ${f1(25.5*k)}L0 ${f1(32*k)}Z" fill="#34D399"/></svg>`}

/* بطاقات الأسبوع من بيانات الصفحة: الجدول إن وُجد، وإلا حصص الأسبوع بترتيبها */
function model(st){const ids=(st.Ls||[]).map(x=>x.id),sel=st.L?st.L.id:'';
  let byDay=null;try{tkLoad();if(typeof tdHasTT==='function'&&tdHasTT()&&st.w>=0){const D=[[],[],[],[],[]];let any=false;
    for(let d=0;d<5;d++)for(let p=0;p<7;p++){const x=tdLessonFor(d,p,st.w);if(x&&+x.g===+st.g&&x.L&&ids.includes(x.L.id)){D[d].push(x.L);any=true}}if(any)byDay=D}}catch(e){byDay=null}
  if(byDay){const days=byDay.map((Ls,i)=>Ls.length?{has:true,q:Ls.every(L=>L.subj==='quran'),k:(Ls.find(L=>L.id===sel)||Ls[0]).id,l:DAYL[i],t:'حصة يوم '+['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس'][i]}:{has:false,l:DAYL[i]});
    return {days,on:byDay.findIndex(Ls=>Ls.some(L=>L.id===sel)),label:'كتاب مفتوح تخرج منه بطاقات أيام الأسبوع، وعلامة الكتاب على حصتك'}}
  /* بلا جدول: بطاقة لكل حصة برقم ترتيبها، في وسط المروحة، ولون شريطها يدل على المادة */
  const Ls=(st.Ls||[]).slice(0,5),o0=Math.floor((5-Ls.length)/2),days=[];
  Ls.forEach((L,i)=>{days[o0+i]={has:true,q:L.subj==='quran',k:L.id,l:String(i+1),t:L.title}});
  const j=Ls.findIndex(L=>L.id===sel);
  return {days,skip:true,on:j<0?-1:o0+j,label:'كتاب مفتوح تخرج منه بطاقات حصص الأسبوع، وعلامة الكتاب على الحصة المختارة'}}
const still=()=>!!store.get('heroStill',false);
const PP=['أوقف حركة الصورة','شغّل حركة الصورة'];
function art(st){const m=model(st),intro=!introDone&&!still();introDone=true;
  const a=Object.assign({intro},m);
  return `<div class="hw-art${still()?' still':''}" id="hwArt"><div class="hw-w">${svg(Object.assign({compact:false},a))}</div><div class="hw-n">${svg(Object.assign({compact:true},a))}</div>
   <button type="button" class="hw-pp" data-hwpp aria-pressed="${still()}" aria-label="${still()?PP[1]:PP[0]}" title="${still()?PP[1]:PP[0]}"><svg viewBox="0 0 24 24" class="pp-pause" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg><svg viewBox="0 0 24 24" class="pp-play" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></button></div>`}
/* تنقل علامة الكتاب إلى البطاقة التي فيها الحصة المختارة */
function mark(){const R=document.getElementById('hwArt');if(!R)return;let st;try{st=alState()}catch(e){return}const sel=st.L?st.L.id:'';
  R.querySelectorAll('svg.hw').forEach(v=>{let hit=null;const m=model(st);
    v.querySelectorAll('.hw-c').forEach(c=>{const d=+c.dataset.day,is=d===m.on&&!c.classList.contains('off');c.classList.toggle('on',is);if(is)hit=c;
      const D=m.days[d];if(D&&D.has&&c.dataset.k!==D.k){c.dataset.k=D.k;c.dataset.alpick=D.k}});
    v.classList.toggle('none',!hit);if(hit){const b=hit.dataset.b.split(',');v.style.setProperty('--bx',b[0]+'px');v.style.setProperty('--by',b[1]+'px');v.style.setProperty('--br',b[2]+'deg')}})}
let io=null;
function wire(){const R=document.getElementById('hwArt');if(io){io.disconnect();io=null}if(!R||!('IntersectionObserver' in window))return;
  io=new IntersectionObserver(es=>es.forEach(e=>R.classList.toggle('off',!e.isIntersecting)),{threshold:.05});io.observe(R)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-hwpp]');
  if(b){const v=!still();store.set('heroStill',v);const R=document.getElementById('hwArt');if(R){R.classList.toggle('still',v);R.querySelectorAll('svg.hw').forEach(s=>s.classList.remove('is-intro'))}
    b.setAttribute('aria-pressed',v);b.setAttribute('aria-label',v?PP[1]:PP[0]);b.title=v?PP[1]:PP[0];return}
  if(e.target.closest&&e.target.closest('[data-alpick]'))setTimeout(mark,0)});
return {art,mark,wire,model};
})();
/* الرئيسية: يُستبدل قسم الرأس وحده، وبقية الصفحة كما هي */
{const AL0=alTodayHTML;alTodayHTML=function(){const h=AL0.apply(this,arguments);let st;try{st=alState()}catch(e){return h}
  const S0='<section class="al-hero al-bleed"',G='<div class="al-wrap al-hgrid">',i0=h.indexOf(S0),i1=h.indexOf(G,i0),i2=h.indexOf('<article class="al-card"',i1);
  if(i0<0||i1<0||i2<0)return h;
  const txt=h.slice(i1+G.length,i2).replace(/^\s*<div>/,'<div class="al-htx">');
  setTimeout(()=>{HM.wire();HM.mark()},0);
  return h.slice(0,i0)+'<section class="al-hero2" aria-labelledby="alH1">'+G+txt+HM.art(st)+h.slice(i2)}}
