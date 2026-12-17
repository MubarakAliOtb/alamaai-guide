/* ===== «سبورة العرض» (v154، m2/lxb.js): يكسو مخرج lsScrHTML الإخراج الجديد (m2/lxb.css) =====
   لا يغيّر نصًّا ولا تفاعلًا. يفعل أربعة أشياء في نص الشاشة قبل عرضها:
   1) يضيف أصناف الجذر: lxb، ونوع الشاشة lxb-k-<kind> وتفاعلها lxb-it-<type>، وlxb-bare حين يكفي المؤقت أو المفتاح بلا ورقة، وlxb-nu حين لا يصح خط تحت العنوان (لفظ الجلالة أو نص شرعي)، وlxb-all حين تكتمل مفاتيح الدرس في الختام.
   2) يضع مكان المشهد المرسوم المتكرر رمزًا بالطباشير من أيقونات الهوية يناسب الشاشة: بكلمات عنوانها ومهارتها أولًا، ثم بنوعها؛ ولا تتشابه شاشتان متتاليتان. شاشة الآيات بلا رسم.
   3) غلاف الحصة (أول تمهيد فيها) إن لم تكن له صورة: يأخذ صورة حقيقية بلا أشخاص من مكتبة ls/img (43 صورة) بحسب عنوانه وعنوان الدرس، وإلا بقي الرسم.
      والصورة التي فيها نص شريف (مصحف أو كسوة الكعبة) لا تُبسط تحت العنوان: تُعلَّق مطبوعةً بجانبه.
   4) ألوان قلم الشاشة طباشير تُرى على السبورة وحبر يُرى على الورقة.
   المطابقة بالكلمة لا بجزء منها (بعد حذف الشكل وتوحيد الهمزات)، فلا تُلتقط «آية» من «أيّها». */
const lxbN0=t=>String(t||'').replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
const lxbNorm=t=>' '+lxbN0(t).replace(/[^\u0621-\u064A]+/g,' ')+' ';
/* الجذوع تقبل لواحق الجمع والتأنيث والضمير، والصيغ التامة (بعد ‖) تُطابق كما هي: للكلمات القصيرة أو المشتركة («قبل» ليست «القبلة»، و«عمر» ليس «العمرة»). */
const LXB_PRE=' [وف]?[بلك]?(?:ال|لل)?',LXB_SUF='(?:ه|ات|ين|ون|ان|ها|هم|ي|نا|يه|تين)?';
const lxbRx=k=>{const[a,b]=String(k).split('‖');const A=lxbN0(a||''),B=lxbN0(b||'');return new RegExp((A?LXB_PRE+'(?:'+A+')'+LXB_SUF+'(?= )':'')+(A&&B?'|':'')+(B?' [وف]?[بل]?(?:'+B+')(?= )':''))};
/* الموضوع ← الرمز المرسوم بالطباشير. الأخصّ أولًا. */
const LXB_TOPIC=[
 ['اسراء|معراج‖القدس|بيت المقدس|الاقصي|المسجد الاقصي','mosque'],['كسوف|خسوف','sun'],['استسقاء|مطر|غيث|سحاب','dua'],
 ['خطب|منبر|خطيب','mosque'],['‖الجمعه|جمعه|الجماعه|جماعه','mosque'],['احتفال‖عيد|العيد|عيدين|العيدين|الاضحي','celebrate'],
 ['تجويد|ادغام|اظهار|اخفاء|اقلاب|مدود|قلقل|تفخيم|ترقيق|مخرج|مخارج|تنوين|ساكن‖غنه|الغنه|المد|مد|همزه|الهمزه|الوقف|الابتداء','tajweed'],
 ['تلاو|ترتيل|استماع|استمع|نبر','recitation'],['تسميع|استظهار|تحفيظ‖الحفظ|احفظ|حفظ القران|حفظ السوره|حفظ الايات|حفظ الحديث','memorize'],
 ['غار|حراء‖ثور|بعثه|البعثه','mountain-cave'],['قافل|سفر|قريش|تجار|مهاجر‖الهجره|هجره','journey-map'],['رحل|مسار|طريق|محط','journey-map'],
 ['رسال|رسائل|ختم|مختوم|صلح|وثيق|معاهد|عهد|ميثاق','letter'],['ضيف|ضياف|اكرام|جيران|زيار|مجلس|مجالس|قهو‖الجار|جار|جاره','cooperate'],
 ['نخل|نخيل|تمر|ثمار|زروع|بستان','palm'],['زرع|نبات|نبت|شجر|غرس|بذر|نمو|تربي','seedling'],
 ['ربيع|احياء|شكر‖النعم|نعمه|النعمه|نعم الله','seedling'],['ملعب|مبارا|منافس|سباق|لعب‖رياضه|الرياضه|رياضي','target'],
 ['هداي|نور|منار|بصير|قدو|داعي‖الدعوه|دعوه','lantern'],
 ['مسجد|مساجد','mosque'],['اذان|مؤذن‖الاقامه|اقامه','adhan'],['‖القبله|قبله الصلاه','qibla'],['مواقيت‖اوقات الصلاه|وقت الصلاه|اوقات الصلوات','prayer-times'],
 ['رمضان|صيام|صوم|هلال|تراويح|اعتكاف‖الوتر|وتر|ليله القدر|قيام الليل|قيام رمضان','crescent'],['مناسك|احرام‖الحج|حج|حاج|حجاج|العمره|عمره|الكعبه|كعبه|عرفه|عرفات','kaaba'],['طواف‖السعي بين','tawaf'],
 ['صلا|صلوات|ركوع|سجود|سنن|رواتب|نوافل|تطوع|خشوع','prayer-rug'],['وضوء|طهار|غسل|تيمم|نجاس|مياه|مسح','wudu'],
 ['زكا|انفاق|احسان|كرم|بذل|عطاء‖صدقه|الصدقه|صدقات|الصدقات','charity'],['تسبيح|استغفار|اذكار‖الذكر|ذكر الله','prayer-beads'],['دعاء|توب|استخار|تضرع','dua'],
 ['راوي|سند|اسناد|صحابي|صحاب‖رواه|الرواه','isnad'],['احاديث|نبوي‖الحديث|حديث|حديثا|الحديثين','manuscript'],
 ['سور|ايات|قران|مصحف|نزول|وحي|تفسير|تدبر‖ايه|الايه|ايتين|الايتين','mushaf-stand'],['مفرد|مفردات|معاني|معني|غريب','magnifier'],
 ['ايمان|عقيد|توحيد|يقين|قلب|قلوب|تقوي|محب|اخلاص|ملائك‖الغيب|غيب','heart-faith'],['حساب|جزاء|ميزان|عدل|حكم|احكام|قضاء|انصاف|حق|حقوق|وازن‖الاخره|اليوم الاخر|القيامه|البعث','scale'],
 ['غزو|بدر|خندق|فتح|نصر|جهاد|معرك‖غزوه احد|جبل احد','flag'],['سير|اقتداء|اتباع|خطوات|اثر','footsteps'],
 ['خطر|خطور|حذر|تحذير|وعيد|كبائر|عقوب|ضرر|محرم|نهي|نميم|كذب|غش|ظلم|حسد|حقد|ربا|خمر|مخدر|فتن|غضب‖افه|افات|الغيبه|غيبه|الكبر|التكبر','warning'],
 ['امان|اسرار|كتمان‖السر','lock'],['صبر|حلم|وقت|ساع|زمن|فراغ','hourglass'],['فضل|فضائل|ثواب|اجر|كنز|فوائد|برك','treasure'],
 ['اخلاق|ادب|اداب|تواضع|حياء|قيم|وفاء‖الصدق|صدق|حسن الخلق|خلق عظيم','gem'],['شوري|حوار|نقاش|راي|مناظر|اختلاف','dialogue'],
 ['تعاون|اخو|اسر|والدين|صحب|صديق‖البر|بر الوالدين|صله|الصله|الرحم|الارحام','cooperate'],['علم|تعلم|معرف|عالم|علماء','book-open'],['صياغ|قلم‖كتابه|الكتابه|اكتب|صغ','quill'],
 ['تخطيط|قرار|نظام|ترتيب|رتب|تصنيف|صنف‖خطه|الخطه','idea-to-plan'],['هدف|غاي|مقصد|مقاصد‖نيه|النيه|نيات|النيات','target'],['مفتاح|مفاتيح|شفر','key'],
 ['بحث|ابحث|استخرج|اكتشف|تحقق|استقصاء|دليل|ادل','binoculars'],['تذكر|استرجع|استرجاع|ذاكر','brain'],['وطن|كويت|مجتمع|مواطن|بيت|بيوت','home']
].map(r=>[lxbRx(r[0]),r[1]]);
const LXB_KIND={tamheed:['sunrise','lantern','eye','journey-map'],entry:['footsteps','brain','stairs'],question:['question','idea','question-answer','lantern'],challenge:['target','puzzle','summit','stairs-flag','binoculars'],dilemma:['scale','question-answer','focus'],task:['checklist','pencil','notepad','idea-to-plan','write'],close:['flag','treasure','award-shield','medal'],verse:['mushaf-stand'],mine:['notepad','pencil','idea','lantern']};
/* مكتبة صور الأغلفة (ls/img): الاسم ← [الوصف، المصدر]. كلها حقيقية وبلا أشخاص. */
const LXB_PH={aqsa:['المسجد الأقصى من بعيد','Cole Keister · Unsplash'],'ball-pitch':['كرة قدم على خط الملعب','Unsplash'],'cave-dark':['مدخل غار صخري وآثار أقدام على الرمل','Unsplash'],'dallah-dates':['دلة قهوة عربية وسلة تمر','Unsplash'],'desert-bloom':['صحراء مزهرة بعد المطر','Unsplash'],'desert-camels':['قافلة جمال في الصحراء','Unsplash'],'desert-storm':['سحب ممطرة فوق صحراء','Unsplash'],eclipse:['مراحل كسوف الشمس فوق صحراء','Abed Ismail · Unsplash'],'eid-hall':['قاعة احتفالات فارغة مجهزة','Justin Chien · Unsplash'],lighthouse:['منارة تضيء في الليل','Michael Krahn · Unsplash'],minbar:['منبر خشبي في مسجد','Omar Abozeid · Unsplash'],'mosque-hall':['قاعة صلاة في مسجد','Muhammad Uthman Muhammed Suhaimi · Unsplash'],'mosque-white':['مسجد أبيض','Unsplash'],'palm-grove':['بستان نخيل','Unsplash'],'quran-open':['مصحف مفتوح','Unsplash'],'quran-stand':['مصحف على حامل خشبي في ضوء النافذة','Anis Coquelet · Unsplash'],seedling:['نبتة خضراء تنبت من تربة داكنة','Unsplash'],'sound-wave':['موجات صوتية زرقاء على خلفية سوداء','Pawel Czerwinski · Unsplash'],'wax-stamp':['رسالة قديمة عليها ختم شمعي','Olha Vilkha · Unsplash'],
 'night-sky':['درب التبانة فوق تلال في الليل','Freepik'],fountain:['نافورة ماء بزخارف مغربية','Freepik'],'sunset-minaret':['مئذنة عند غروب الشمس','Freepik'],'quran-rug':['مصحف مفتوح على سجادة صلاة','Freepik'],'quran-rehal':['مصحف على حامل خشبي ومسبحة','Freepik'],kaaba:['ركن الكعبة المشرفة وكسوتها','Freepik'],'green-dome':['القبة الخضراء في المسجد النبوي','Freepik'],'desert-mountains':['جبال صخرية في صحراء واسعة','Freepik'],wheat:['سنابل قمح ذهبية مائلة','Freepik'],hourglass:['ساعة رملية على سطح داكن','Freepik'],'old-keys':['مفاتيح قديمة على خشب','Freepik'],'road-sunset':['طريق يمتد نحو الشمس عند الغروب','Freepik'],'desert-sunrise':['شروق الشمس على أرض قاحلة','Freepik'],'notebook-pen':['ورقة وقلم على طاولة خشبية','Freepik'],phone:['هاتف على طاولة خشبية قرب شمعة','Freepik'],scales:['كفّتا ميزان نحاسي','Freepik'],'coins-scale':['نقود في كفتي ميزان','Freepik'],'lone-tree':['شجرة وحيدة في حقل عند الغروب','Freepik'],stairs:['درج حجري بين الضوء والظل','Freepik'],'brick-wall':['جدار من الطوب','Freepik'],'mason-tools':['أدوات بنّاء مرتبة على سطح داكن','Freepik'],clockwork:['مسننات ساعة نحاسية','Freepik'],footprints:['آثار أقدام على كثيب رملي','Freepik'],'old-books':['كتب قديمة مجلدة على رف','Freepik']};
/* الموضوع ← صورة الغلاف (أو صور يُختار منها بحسب الحصة). تُطابق القاعدة عنوان شاشة التمهيد أو عنوان الدرس، والأخصّ أولًا والأعمّ آخرًا.
   والقاعدة الموسومة بـ1 عامة: في حصص القرآن الكريم يتقدم عليها المصحف. */
const LXB_SHOT=[
 ['اسراء|معراج‖القدس|بيت المقدس|الاقصي|المسجد الاقصي','aqsa'],['كسوف|خسوف','eclipse'],['استسقاء|مطر|غيث|سحاب|غضب|عاصف','desert-storm'],['خطب|منبر|خطيب','minbar'],
 ['مناسك|احرام|طواف‖الحج|حج|العمره|عمره|الكعبه|كعبه|مكه|عرفه','kaaba'],['ولاد|مولد|كفال|ارهاص|شمائل‖النبي|للنبي|نبينا|المدينه|المسجد النبوي','green-dome',1],
 ['اذان|مؤذن|مواقيت‖الاقامه|اقامه|البردين|الفجر|المغرب|العشاء','sunset-minaret'],['احتفال‖عيد|العيد|عيدين|العيدين|الاضحي','eid-hall'],
 ['تجويد|ادغام|اظهار|اخفاء|اقلاب|مدود|قلقل|تفخيم|ترقيق|مخرج|مخارج|تنوين|ساكن|مشدد‖غنه|الغنه|المد|مد|همزه|الهمزه','sound-wave'],
 ['غار|حراء‖ثور|بعثه|البعثه|نزول الوحي|بدء الوحي','cave-dark'],['قافل|سفر|قريش|تجار|مهاجر‖الهجره|هجره','desert-camels'],['غزو|بدر|خندق|جهاد|معرك|جبل|جبال‖غزوه احد|جبل احد','desert-mountains'],
 ['رسال|رسائل|ختم|مختوم|صلح|وثيق|معاهد|عهد|ميثاق|وفاء|وعد','wax-stamp'],['مفتاح|مفاتيح|قفل|ابواب‖الامانه|امانه|باب|الباب','old-keys'],
 ['ضيف|ضياف|اكرام|جيران|زيار|مجلس|مجالس|قهو‖الجار|جار','dallah-dates'],['زكا|انفاق|نصاب|اموال‖صدقه|الصدقه|صدقات','coins-scale'],
 ['نخل|نخيل|تمر|ثمار|زروع|بستان','palm-grove'],['تواضع|سنبل|سنابل|قمح|حصاد','wheat'],['صانع|مسنن','clockwork'],['اتقان|اتقن|حرف|مهن|صناع','mason-tools'],
 ['تقني|هاتف|شاش|رقمي|انترنت|تواصل','phone'],['برزخ|بعث|حشر|نفخ‖القيامه|الاخره|اليوم الاخر|الموت',['desert-sunrise','road-sunset']],
 ['اقتداء|اتباع|قدو|خطوات‖خطي|الخطي','footprints'],['مراتب|مرتب|درجات|سلم|ارتقاء|مراحل','stairs'],['لبن|جدار|بنيان‖بناء|البناء|بنائها|الشخصيه الاسلاميه|مفهوم الشخصيه','brick-wall'],
 ['محاسب|ميزان|موازين|عدل|مسؤولي|انصاف‖حساب|الحساب','scales'],['وضوء|طهار|غسل|تيمم|نجاس|مياه|نظاف‖الماء|ماء','fountain'],['وقت|زمن‖ساعه|الساعه|ساعات|يومك','hourglass'],
 ['صبر|حلم|عفو|ثبات','lone-tree'],['زرع|نبات|نبت|شجر|غرس|بذر|نمو|تربي','seedling'],['ربيع|احياء|شكر‖النعم|نعمه|النعمه|نعم الله','desert-bloom'],
 ['ملعب|مبارا|منافس|سباق|لعب‖رياضه|الرياضه','ball-pitch'],['هداي|نور|منار|بصير|داعي‖الدعوه|دعوه','lighthouse'],['رحل|محط|طريق|مسار','road-sunset'],
 ['‖الجمعه|جمعه|الجماعه|جماعه','mosque-hall',1],['مسجد|مساجد','mosque-white',1],['صلا|صلوات|ركوع|سجود|سنن|رواتب|نوافل|تطوع|خشوع','mosque-hall',1],
 ['ملائك|نجوم|نجم|سماء|سماوات|كون|عوالم‖الغيب|غيب|بالغيب|خالق|الخالق','night-sky'],
 ['سور|ايات|قران|مصحف|تفسير|تدبر|تلاو|ترتيل|تسميع|استظهار‖ايه|الايه|الحفظ|حفظ القران',['quran-open','quran-stand','quran-rehal','quran-rug']],
 ['مراجع|دفتر|تلخيص|ملخص','notebook-pen',1],['علم|تعلم|معرف|علماء|كتب|مكتب|تراث','old-books',1],['ايمان|عقيد|توحيد|يقين','night-sky',1]
].map(r=>[lxbRx(r[0]),r[1],r[2]]);
function lxbTopic(text,skip){const t=lxbNorm(text);for(const r of LXB_TOPIC){if(r[1]!==skip&&r[0].test(t))return r}return null}
const LXB_COVER=['sunrise','lantern','binoculars','journey-map','idea','book-open','summit','eye','road','paper-boat','bookshelf','stairs-flag'];
const lxbHash=t=>{let x=0;for(const c of String(t))x=(x*31+c.charCodeAt(0))>>>0;return x};
function lxbSketch(sc,n,skip,id,lt){let r=lxbTopic((sc.title||'')+' '+(sc.skill||''),skip);if(!r&&lt)r=lxbTopic(lt,skip);if(r)return r[1];
  if(id&&sc.kind==='tamheed')return LXB_COVER[lxbHash(id)%LXB_COVER.length];if(sc.kind==='entry')return (lxbHash(id||'')+n)%3?'exit-ticket':'brain';
  const L=LXB_KIND[sc.kind]||LXB_KIND.question;let ic=L[n%L.length];if(ic===skip)ic=L[(n+1)%L.length];return ic}
/* صورة الغلاف: أول قاعدة تطابق عنوان الشاشة أو عنوان الدرس؛ وحصص القرآن الكريم تأخذ مصحفًا إن لم يطابق شيء. */
function lxbPhoto(id,sc,M){const x=lxbNorm((sc.title||'')+' · '+((M&&M.title)||''));const qur=/(^|-)qur-/.test(id);const r=LXB_SHOT.find(k=>k[0].test(x));let k=r&&!(qur&&r[2])?r[1]:(qur?['quran-open','quran-stand','quran-rehal','quran-rug']:'');
  if(Array.isArray(k))k=k[lxbHash(id)%k.length];return k&&LXB_PH[k]?{src:'ls/img/'+k+'.jpg',alt:LXB_PH[k][0],credit:LXB_PH[k][1]}:null}
const LXB_PEN={'#FF7A1A':'#FFB627','#2563EB':'#9DB0FF','#14B8A6':'#3B55FF','#FFFFFF':'#F3EFE6','#0D1B3D':'#15161C'};
const lxbSacred=/الله|اللهم|ﷲ|ﷺ|[\uFD3E\uFD3F\u0671\u06E1\u00AB\u00BB]/;
const lxbKeyN={};
const lxbOld=lsScrHTML;
/* صور فيها نص شريف ظاهر (صفحات المصحف وكسوة الكعبة): لا تُبسط تحت العنوان ولا يعلوها ستر، بل تُعلَّق مطبوعةً بجانب السرد. */
const LXB_SACRED=new Set(['quran-open','quran-stand','quran-rehal','quran-rug','kaaba']);
const lxbEnd=/(<\/div>)(\s*<div class="lx-foot">)/;
/* غلاف ← لوحان: السرد، ثم الرسم أو المطبوعة فوق ورقة التفاعل، كي لا يغطي شيءٌ شيئًا */
function lxbSplitCover(h,inner,pic){const a=h.indexOf('<div class="lx-bg">'),sh='<i class="lx-shade"></i></div>',b=h.indexOf(sh,a);if(a<0||b<0||!h.includes('lx-body lx-b-cover'))return h;
  h=h.slice(0,a)+h.slice(b+sh.length);const W='<div class="lx-w lx-fit lx-glass">',hasW=h.includes(W),st=`<div class="lx-stage${pic?' lx-has-photo':''}"><div class="lx-bg">${inner}</div>`;
  h=h.replace('lx-body lx-b-cover','lx-body lx-b-split lxb-cover'+(hasW?'':' lx-noact'));return hasW?h.replace(W,st+W).replace(lxbEnd,'</div>$1$2'):h.replace(lxbEnd,st+'</div>$1$2')}
lsScrHTML=function(id){try{if(LXB_PEN[lxPenC])lxPenC=LXB_PEN[lxPenC]}catch(e){}let h=lxbOld(id);try{const s=lsView(id),L=lsL(id),n=L.screen,sc=s.screens[n-1],pv=s.screens[n-2];
  const prev=pv&&pv.kind!=='verse'?lxbSketch(pv,n-1,''):'';const keys=s.keys||[];const all=sc.kind==='close'&&keys.length>0&&keys.every(k=>L.keys.includes(k.name));
  const first=s.screens.findIndex(x=>x.kind==='tamheed')+1;let M=null;try{M=lsMeta(id)}catch(e){}
  const ic=all?'celebrate':lxbSketch(sc,n,prev,id,n===1||n===first?(M&&M.title):'');const verse=sc.kind==='verse',cover=n===1&&sc.kind==='tamheed';
  const lib=n===first&&!sc.img&&!sc.uimg?lxbPhoto(id,sc,M):null;const pic=!!(lib||sc.img||sc.uimg);
  const src=sc.img?sc.img.src:(lib?lib.src:'');const sacred=!sc.uimg&&LXB_SACRED.has(String(src).replace(/^.*\//,'').replace(/\.\w+$/,''));
  const ph=lib?`<img class="lx-photo" src="${esc(lib.src)}" alt="${esc(lib.alt)}" onerror="this.remove()">`:'',cr=lib?`<span class="lx-credit">صورة توضيحية · ${esc(lib.credit)}</span>`:'';
  /* الرمز حاضر دائمًا خلف الصورة: إن تعذّر تحميلها (بلا إنترنت ولم تُحفظ) ظهر مكانها */
  const sk=verse?'':`<div class="lxb-sk" aria-hidden="true">${mkI(ic)}</div>`;
  h=h.replace(/<svg class="lx-art"[\s\S]*?<\/svg>/,sk+ph);
  if(cover&&(!pic||sacred)){let inner=sk;if(pic){const im=(h.match(/<img class="lx-photo"[^>]*>/)||[''])[0],c0=(h.match(/<span class="lx-credit">[^<]*<\/span>/)||[''])[0];if(c0)h=h.replace(c0,'');inner=sk+im+(c0||cr)}h=lxbSplitCover(h,inner,pic)}
  else if(lib)h=cover?h.replace(lxbEnd,cr+'$1$2'):h.replace('<div class="lx-stage ','<div class="lx-stage lx-has-photo ').replace(/(<\/div><\/div>)(\s*<div class="lx-foot">)/,cr+'$1$2');
  h=h.replace(/onerror="this\.remove\(\)"/g,'onerror="var b=this.closest(\'.lx-stage\')||this.closest(\'.lx-body\');if(b)b.classList.add(\'lxb-noimg\');this.remove()"');
  const it=sc.interaction||{type:'none'};const bare=it.type==='timer'||(it.type==='key'&&!it.reveal&&sc.kind!=='close');
  h=h.replace('<div class="lx ',`<div class="lx lxb lxb-k-${sc.kind} lxb-it-${it.type||'none'} lxb-v${n%3}${bare?' lxb-bare':''}${lxbSacred.test(sc.title||'')?' lxb-nu':''}${all?' lxb-all':''} `);
  /* مفتاح مُنح للتو: يُختم وسمه في الشريط السفلي وشريطه في الورقة (مرة واحدة، لا عند كل رسم) */
  const kn=L.keys.length;if(lxbKeyN[id]!=null&&kn>lxbKeyN[id]){const nm=esc(L.keys[kn-1]);h=h.replace(`<span class="lx-on" title="مفتاح «${nm}»">`,`<span class="lx-on lxb-new" title="مفتاح «${nm}»">`).replace('<div class="lx lxb ','<div class="lx lxb lxb-keynew ')}lxbKeyN[id]=kn;
  h=h.replace(/(data-c="|--c:)(#[0-9A-Fa-f]{6})/g,(m,a,c)=>a+(LXB_PEN[c]||c));
  try{h=h.replace(`data-ls="penc" data-c="${lxPenC}" class=""`,`data-ls="penc" data-c="${lxPenC}" class="lx-cur"`)}catch(e){}
  }catch(e){}return h};

/* عرض PowerPoint الذي يصدّره «مخطط الحصة»: السبورة نفسها. لوح داكن، وعنوان بالطباشير تحته خط قلم، وما يُقرأ على ورقة، ووسم الزمن الكهرماني الأثر الوحيد.
   الخط Tahoma لأنه متاح في Windows وmacOS، وكل فقرة يمينية، والأرقام 0–9. بلا اسم الدليل ولا اسم معدّه. */
fdExportPptxM2=async function(PG,L,sv,gi){const p=new PG();p.layout='LAYOUT_WIDE';p.rtlMode=true;
  const F='Tahoma',BD='24262F',CH='F3EFE6',CH2='B9BCC9',CHP='C3CEFF',PP='FFFDF8',IK='15161C',AM='FFB627',AMI='1A1200';
  const D=x=>typeof x==='string'?m2Digits(x):Array.isArray(x)?x.map(o=>({...o,text:m2Digits(o.text)})):x;
  const T=(sl,t,o)=>sl.addText(D(t),{fontFace:F,rtlMode:true,lang:'ar-KW',align:'right',color:CH,...o});
  const box=(sl,x,y,w,h,fill)=>sl.addShape(p.ShapeType.rect,{x,y,w,h,fill:{color:fill},line:{color:fill,width:0}});
  const pen=(sl,x,y,w)=>sl.addShape(p.ShapeType.line,{x,y,w,h:.05,flipV:true,line:{color:CHP,width:2.5}});
  let sl=p.addSlide();sl.background={color:BD};
  T(sl,L[0]+' · '+L[1]+' · الصف '+FD_GRN[gi],{x:.9,y:1.75,w:11.5,h:.5,fontSize:18,color:CHP});
  T(sl,L[2],{x:.9,y:2.3,w:11.5,h:1.5,fontSize:46,valign:'top'});pen(sl,7.6,3.95,4.8);
  if(sv.q){box(sl,.9,4.5,11.5,1.4,PP);T(sl,sv.q,{x:1.2,y:4.55,w:10.9,h:1.3,fontSize:24,color:IK,valign:'middle'})}
  const TM=L[1]==='الحفظ والتدبر'?FD_TIME_Q:FD_TIME_I;
  TM.forEach(([n,m],i)=>{let b=fdPhaseBody(sv,n).filter(Boolean);if(!b.length&&fdPhHint(n))b=[fdPhHint(n)];const s2=p.addSlide();s2.background={color:BD};
    T(s2,n,{x:2.9,y:.5,w:9.5,h:.85,fontSize:32,valign:'middle'});pen(s2,8.6,1.4,3.8);
    box(s2,.9,.62,1.6,.56,AM);s2.addText(D(fdMin(m)),{x:.9,y:.62,w:1.6,h:.56,fontFace:F,fontSize:15,bold:true,color:AMI,align:'center',valign:'middle',rtlMode:true,lang:'ar-KW'});
    box(s2,.9,1.95,11.5,4.55,PP);
    T(s2,b.length?b.map(x=>({text:x,options:{breakLine:true,rtlMode:true,lang:'ar-KW'}})):[{text:'',options:{rtlMode:true,lang:'ar-KW'}}],{x:1.25,y:2.2,w:10.8,h:4.05,fontSize:28,color:IK,valign:'top',paraSpaceAfter:14});
    T(s2,(i+1)+' / '+TM.length,{x:.9,y:6.8,w:6,h:.35,fontSize:11,color:CH2,align:'left'})});
  const blob=await p.write({outputType:'blob'});fdSaveBlob(blob,'عرض_'+L[2].split('·')[0].trim().replace(/\s+/g,'-')+'.pptx','حُفظ العرض')};
