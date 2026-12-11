/* ===== ألعاب إضافية ===== */

/* الكلمة الممنوعة */
const TABOO=[['بيتزا','جبنة','إيطاليا','عجين'],['موبايل','اتصال','شاشة','تليفون'],['كورة','ملعب','لاعب','هدف'],['مدرسة','طالب','مدرس','فصل'],['سيارة','سواق','عجل','بنزين'],['طيارة','مطار','جو','سفر'],['شمس','نهار','حر','سما'],['مطر','شتا','ميّه','سحاب'],['ببجي','لعبة','موبايل','حرب'],['ماين كرافت','مكعبات','لعبة','بناء'],['جوجو ساتورو','جوجتسو','أنمي','عيون'],['قهوة','كوباية','بن','صباح'],['سينما','فيلم','تذكرة','شاشة'],['بحر','شاطئ','ميّه','سباحة'],['نوم','سرير','تعب','حلم'],['ساعة','وقت','عقارب','يد'],['شاي','كوباية','سكر','سخن'],['نيل','نهر','مصر','ميّه'],['برجر','لحمة','عيش','ساندوتش'],['تيك توك','فيديو','رقص','موبايل'],['كمبيوتر','لابتوب','ماوس','شاشة'],['هدية','عيد ميلاد','لفة','فرحة'],['قطة','حيوان','مياو','شعر'],['أسد','غابة','ملك','زئير'],['شوكولاتة','حلو','بني','كاكاو'],['مصعد','طابق','زرار','عمارة'],['بطيخ','فاكهة','صيف','أحمر'],['مكتبة','كتب','قراءة','استعارة'],['مطعم','أكل','جرسون','قائمة'],['حديقة','شجر','ورد','نزهة'],['مستشفى','دكتور','مريض','علاج'],['شرطي','قانون','قسم','لص'],['ثلج','بارد','شتا','ذوبان'],['فرن','خبز','سخن','مطبخ'],['نظارة','عين','شمس','عدسة'],['تليفزيون','شاشة','ريموت','قنوات'],['دكتور','علاج','عيادة','روشتة'],['فرح','عروسة','زفة','فستان'],['مطبخ','أكل','طبخ','حلل'],['شباك','زجاج','فتح','هوا'],['قمر','ليل','نور','فلك'],['مفتاح','باب','قفل','شنطة'],['جزمة','رجل','لبس','مقاس'],['عيش','فرن','أكل','دقيق'],['ليمون','حامض','عصير','أصفر'],['ميكروباص','سواق','ركاب','خط'],['مترو','محطة','قطر','تذاكر'],['مولد','كهربا','صوت','بنزين'],['فلوس','جنيه','محفظة','دفع'],['مصيف','بحر','صيف','إجازة'],['فطار','صبح','أكل','بيض'],['شبشب','رجل','لبس','بيت'],['مروحة','هوا','حر','كهربا'],['تكييف','برد','حر','كهربا'],['ملعب','كورة','ماتش','جمهور'],['مدرس','فصل','درس','طلبة'],['امتحان','ورقة','درجات','خوف'],['عربية إسعاف','مستشفى','سرعة','سارينة'],['مطافي','حريق','مية','أحمر'],['مغسلة','هدوم','صابون','غسيل'],['حلاق','شعر','مقص','موس']];
add('taboo','الكلمة الممنوعة','🚫','ألعاب جماعية','وصّف من غير الكلمات الممنوعة',el=>{
  el.innerHTML=`<div class="panel"><div class="muted">وصّف الكلمة لفريقك من غير ما تقول الكلمة نفسها ولا الكلمات الممنوعة. دقيقة واحدة.</div></div><button class="btn" id="s">ابدأ 🚫</button>`;
  $('#s').onclick=()=>{const cards=shuffle(TABOO);let i=0,sc=0,t=60;
    const draw=()=>{const c=cards[i%cards.length];el.innerHTML=`<div class="panel row" style="justify-content:space-between"><span class="gold">✅ ${sc}</span><b id="t">${t}</b></div><div class="reveal"><div class="huge" style="font-size:46px">${c[0]}</div><div class="muted">ممنوع تقول:</div><div class="big bad" style="line-height:1.8">${c.slice(1).join(' · ')}</div></div><div class="row"><button class="btn sm" id="ok" style="background:#2e9e5a;color:#fff">اتخمنت ✅</button><button class="btn sm alt" id="sk">تخطي ⏭</button></div>`;
      $('#ok').onclick=()=>{sc++;i++;beep(900,.1);draw()};$('#sk').onclick=()=>{i++;draw()}};
    draw();countdown(60,x=>{t=x;const e=$('#t');if(e)e.textContent=x},()=>{beep(250,.6);const rec=+(store.get('tbb',0)||0);const nr=sc>rec;if(nr)store.set('tbb',sc);
      el.innerHTML=`<div class="panel"><div class="muted">خلص الوقت</div><div class="huge gold">${sc}</div><div class="muted">كلمات اتخمنت</div>${nr?'<div class="big good" style="margin-top:6px">🏆 رقم قياسي جديد</div>':'<div class="muted" style="font-size:13px;margin-top:4px">أفضل نتيجة: '+rec+' كلمة</div>'}</div><div class="row" style="justify-content:center"><button class="btn" id="a">تاني</button><button class="btn alt" id="shr2">📤 شارك نتيجتك</button></div>`;
      $('#a').onclick=()=>openGame('taboo');$('#shr2').onclick=()=>shareResult('taboo','خمّنوا '+sc+' كلمة في دقيقة في «الكلمة الممنوعة»')})};
});

/* صح ولا غلط */
const TF=[
['القاهرة هي عاصمة مصر',1,'القاهرة عاصمة مصر ومقر الحكومة'],
['الشمس كوكب',0,'الشمس نجم، والأرض هي اللي بتلف حواليها'],
['الحوت سمكة',0,'الحوت ثديي بيتنفس هوا ويرضع صغيره'],
['الماء بيغلي عند 100 درجة مئوية (عند مستوى البحر)',1,'عند ضغط سطح البحر، ودرجة الغليان بتقل مع الارتفاع'],
['العنكبوت حشرة',0,'العنكبوت عنده 8 رجلين، والحشرات 6'],
['القمر بيدور حوالين الأرض',1,'دورة كاملة بتاخد حوالي 27 يوم'],
['الأرض مسطحة',0,'الأرض كروية، والدليل إن السفينة بتختفي من تحت لفوق'],
['الفراشة بتبدأ حياتها يرقة',1,'بيضة ← يرقة ← عذراء ← فراشة'],
['آسيا أكبر قارة في العالم',1,'أكبر قارة في المساحة والسكان'],
['كوكب زحل له حلقات',1,'حلقاته من الجليد والغبار'],
['الأخطبوط له 8 أذرع',1,'وعنده 3 قلوب ودم أزرق'],
['الدلفين من الأسماك',0,'الدلفين ثديي بيرضع صغيره'],
['العسل ما بيفسدش بسهولة',1,'لقوا عسل سليم في مقابر مصرية عمرها آلاف السنين'],
['سور الصين العظيم بيتشاف بالعين المجردة من القمر',0,'عريض بس مش بالطول الكافي، ومحدش شافه من هناك'],
['الإنسان بيستخدم 10% بس من مخه',0,'خرافة، المخ شغال تقريبًا كله'],
['البرق أسخن من سطح الشمس',1,'البرق حوالي 30 ألف درجة، وسطح الشمس 5500'],
['مصر موجودة في قارة أوروبا',0,'مصر في أفريقيا، وسينا في آسيا'],
['الخفاش من الطيور',0,'الخفاش ثديي بيطير'],
['الحرباء بتغير لونها',1,'بتغيّر لونها للحرارة والتخفي والتواصل'],
['كوكب الزهرة أقرب كوكب للشمس',0,'عطارد هو الأقرب للشمس'],
['قوس قزح فيه 7 ألوان',1,'من الأحمر للبنفسجي'],
['الصوت بينتقل في الفراغ',0,'الصوت محتاج وسط، ومفيش صوت في الفضاء'],
['الألماس أصلب مادة طبيعية',1,'درجة 10 على مقياس موس'],
['الجمل بيخزن الماء في سنامه',0,'السنام دهون، والماء بيتخزن في جسمه'],
['السنة الكبيسة فيها 366 يوم',1,'بسبب ربع يوم زيادة كل سنة'],
['أهرامات الجيزة في مصر',1,'من عجائب الدنيا السبع القديمة'],
['الأسبوع فيه 8 أيام',0,'الأسبوع 7 أيام'],
['الرمز الكيميائي للذهب هو Au',1,'من الكلمة اللاتينية aurum'],
['القلب البشري فيه 4 غرف',1,'أذينين وبطينين'],
['نهر النيل من أطول أنهار العالم',1,'حوالي 6650 كم'],
['المريخ بيتسمى الكوكب الأحمر',1,'لونه من أكسيد الحديد'],
['البطريق بيطير',0,'بيسبح بسرعة، بس مش بيطير'],
['المحيط الهادي أكبر محيط في العالم',1,'أكبر وأعمق محيط'],
['الحوت الأزرق أكبر حيوان على وجه الأرض',1,'طوله بيوصل 30 متر'],
['المشتري أكبر كواكب المجموعة الشمسية',1,'أكبر من الأرض بحوالي 1300 مرة'],
['النحلة بتنتج الحليب',0,'بتنتج عسل وشمع'],
['الجليد بيطفو على الماء',1,'الجليد أخف من الماء السايل'],
['الضوء أسرع من الصوت',1,'الضوء 300 ألف كم/ث، والصوت 343 م/ث في الهوا'],
['الدببة القطبية بتعيش في القطب الجنوبي',0,'في القطب الشمالي، والبطاريق في الجنوبي'],
['روسيا أكبر دولة في العالم مساحة',1,'حوالي 17 مليون كم²'],
['الزرافة أطول حيوان بري',1,'طولها بيوصل 5.5 متر'],
['اللغة العربية بتتكتب من اليمين للشمال',1,'زي العبرية والفارسية'],
['عدد كواكب المجموعة الشمسية 9',0,'8 كواكب، وبلوتو اتشال سنة 2006'],
['الكنغر موطنه أستراليا',1,'وموجود كمان في جينيا الجديدة'],
['البرتقال غني بفيتامين سي',1,'وفيه مصادر تانية زي الجوافة والفلفل'],
['الحصان من آكلات اللحوم',0,'الحصان بيأكل نبات: عشب وحبوب'],
['الإنسان البالغ عنده أكتر من 300 عظمة',0,'البالغ عنده 206، والطفل بيبدأ بحوالي 300']];
add('tf','صح ولا غلط','✅','ألعاب كلمات','15 سؤال في الجولة، 10 ثواني لكل سؤال، وبعد كل إجابة تعرف ليه',el=>{
  const N=15,QT=10;
  let GEN=0;
  const start=()=>{
    const my=++GEN;
    const qs=shuffle(TF).slice(0,N);
    let i=0,sc=0,right=0,wrong=0,streak=0,bestStreak=0,done=false,answered=false,frozen=false,HOLD=false,left=QT,fb=null,tick=null,isNew=false,res=[];
    const guard=fn=>()=>{if(my!==GEN)return;fn()};
    const stopTick=()=>{if(tick){tick();tick=null}};
    const startTick=()=>{stopTick();left=QT;tick=every(100,()=>{
      if(my!==GEN||answered||done||frozen)return;
      left-=0.1;
      const e=$('#tfl');if(e)e.textContent=String(Math.max(0,Math.ceil(left)));
      if(left<=0){stopTick();ans(null)}
    })};
    const dot=i2=>{const v=res[i2];const col=v==='r'?'#2e9e5a':v==='w'?'#c62828':v==='t'?'#7a4a00':'rgba(255,255,255,.16)';return '<span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:'+col+'"></span>'};
    const dots=()=>'<div id="tfdots" style="display:flex;gap:4px;justify-content:center;flex-wrap:wrap;margin:8px 0 2px">'+Array.from({length:N},(_,k)=>dot(k)).join('')+'</div>';
    const endCard=()=>{
      const best=+(store.get('tfb',0)||0),bs=+(store.get('tfbs',0)||0);
      return '<div id="tfend" class="panel" style="text-align:center;padding:12px 10px;border:1px solid rgba(255,213,74,.35)">'+
        '<div class="muted" style="font-size:12.5px">خلصت الـ15 سؤال</div>'+
        '<div class="huge gold" style="font-size:44px;line-height:1.2"><span dir="ltr">'+sc+' / '+N+'</span></div>'+
        '<div class="muted" style="font-size:12.5px">أطول متتالي <b class="gold"><span dir="ltr">'+bestStreak+'</span></b> · أحسن نتيجة <b class="gold"><span dir="ltr">'+Math.max(best,sc)+' / '+N+'</span></b></div>'+
        (isNew?'<div class="big good" style="margin-top:6px">رقم قياسي جديد</div>':'')+
        '<button class="btn" id="tfa" style="margin-top:10px">العب تاني</button>'+
        '<button class="btn alt" id="tfshr" style="margin-top:8px">شارك نتيجتك</button>'+
      '</div>';
    };
    const draw=()=>{
      if(done){
        el.innerHTML=endCard()+dots();
        const a=$('#tfa');if(a)a.onclick=()=>start();
        const s2=$('#tfshr');if(s2)s2.onclick=()=>shareResult('tf','جبت '+sc+'/'+N+' في «صح ولا غلط»');
        return;
      }
      const q=qs[i];
      el.innerHTML=
        '<div class="panel" style="padding:10px 12px">'+
          '<div class="row" style="justify-content:space-between;font-size:12.5px;flex-wrap:wrap;gap:4px">'+
            '<span>سؤال <b class="gold"><span dir="ltr">'+(i+1)+' / '+N+'</span></b></span>'+
            '<span>صح <b class="gold"><span dir="ltr">'+sc+'</span></b></span>'+
            '<span>متتالي <b class="gold"><span dir="ltr">'+streak+'</span></b></span>'+
          '</div>'+
          '<div style="text-align:center;font-size:12.5px;margin-top:6px;color:#cfc6ff">فاضل <b class="gold" id="tfl">'+Math.ceil(left)+'</b> ثانية</div>'+
        '</div>'+
        dots()+
        '<div class="panel" style="text-align:center;padding:16px 12px"><div class="big" style="line-height:1.8">'+esc(q[0])+'</div></div>'+
        '<div class="row" style="gap:8px;margin-top:8px">'+
          '<button class="btn sm" id="y" style="flex:1 1 0;white-space:nowrap;background:#2e9e5a;color:#fff;font-size:19px;margin:0">صح</button>'+
          '<button class="btn sm" id="n" style="flex:1 1 0;white-space:nowrap;background:#c62828;color:#fff;font-size:19px;margin:0">غلط</button>'+
        '</div>';
      const y=$('#y'),n2=$('#n');
      if(y)y.onclick=()=>ans(true);
      if(n2)n2.onclick=()=>ans(false);
      if(!fb)startTick();
    };
    const showFb=(ok,q,to)=>{
      fb={ok,to};
      el.innerHTML=
        '<div class="panel pop" id="tffb" style="text-align:center;padding:12px 10px">'+
          '<div class="big '+(ok?'good':'bad')+'" style="font-size:26px">'+(to?'خلص الوقت':(ok?'إجابة صح':'إجابة غلط'))+'</div>'+
          '<div class="muted" style="font-size:13px;margin-top:4px">الإجابة الصح: <b class="gold">'+(q[1]?'صح':'غلط')+'</b></div>'+
          '<div class="muted" style="font-size:13px;margin-top:6px;line-height:1.7">'+esc(q[2]||'')+'</div>'+
        '</div>'+
        dots()+
        '<div class="panel" style="text-align:center;padding:12px"><div class="muted" style="font-size:12.5px">'+esc(q[0])+'</div></div>';
      const e=$('#tffb');if(e)e.style.opacity='1';
    };
    const ans=v=>{
      if(answered||done)return;
      answered=true;stopTick();
      const q=qs[i];
      const ok=v!==null&&!!q[1]===v;
      res[i]=v===null?'t':(ok?'r':'w');
      if(ok){sc++;right++;streak++;if(streak>bestStreak)bestStreak=streak;try{beep(900,.1)}catch(e){}}
      else{wrong++;streak=0;try{beep(200,.25)}catch(e){}}
      showFb(ok,q,v===null);
      later(ok?1100:1800,guard(()=>{
        if(HOLD)return;
        i++;answered=false;fb=null;
        if(i>=qs.length)finish();else draw();
      }));
    };
    const finish=()=>{
      if(done)return;
      done=true;stopTick();
      const best=+(store.get('tfb',0)||0);
      isNew=sc>best;
      if(isNew)store.set('tfb',sc);
      if(bestStreak>(+(store.get('tfbs',0)||0)))store.set('tfbs',bestStreak);
      try{beep(isNew?950:640,.24)}catch(e){}
      draw();
    };
    window.__tf={
      state:()=>({i,sc,right,wrong,streak,bestStreak,done,n:qs.length,left:Math.ceil(left),q:qs[i]?qs[i][0]:'',a:qs[i]?!!qs[i][1]:null,res:res.slice(),best:+(store.get('tfb',0)||0),bestStreakAll:+(store.get('tfbs',0)||0),answered,isNew}),
      ans:v=>{ans(v);return true},
      freeze:()=>{frozen=true;return true},
      hold:v=>{HOLD=!!v;return true},
      unfreeze:()=>{frozen=false;return true},
      restart:()=>{start();return true}
    };
    draw();
  };
  start();
});

/* أعلام */
const FLAGS=[['🇪🇬','مصر'],['🇸🇦','السعودية'],['🇦🇪','الإمارات'],['🇺🇸','أمريكا'],['🇬🇧','بريطانيا'],['🇫🇷','فرنسا'],['🇩🇪','ألمانيا'],['🇯🇵','اليابان'],['🇧🇷','البرازيل'],['🇹🇷','تركيا'],['🇮🇹','إيطاليا'],['🇪🇸','إسبانيا'],['🇲🇦','المغرب'],['🇶🇦','قطر'],['🇰🇷','كوريا الجنوبية'],['🇨🇦','كندا'],['🇮🇳','الهند'],['🇷🇺','روسيا'],['🇦🇷','الأرجنتين'],['🇵🇸','فلسطين'],['🇯🇴','الأردن'],['🇰🇼','الكويت'],['🇮🇶','العراق'],['🇱🇧','لبنان'],['🇸🇾','سوريا'],['🇩🇿','الجزائر'],['🇹🇳','تونس'],['🇱🇾','ليبيا'],['🇸🇩','السودان'],['🇴🇲','عُمان'],['🇧🇭','البحرين'],['🇾🇪','اليمن'],['🇬🇷','اليونان'],['🇲🇽','المكسيك'],['🇨🇳','الصين'],['🇦🇺','أستراليا']];
quiz('flags','علم أي دولة؟','🏳️','اعرف الدولة من علمها',FLAGS,(x,d)=>['<span style="font-size:90px">'+x[0]+'</span><br>علم أي دولة؟',x[1],shuffle(d.filter(y=>y!==x)).slice(0,3).map(y=>y[1])],'ألعاب كلمات');
const EMO=[['🦁👑','الأسد الملك'],['🕷️🧑','سبايدر مان'],['🐠🔍','البحث عن نيمو'],['❄️👸⛄','ملكة الثلج'],['🧙‍♂️⚡','هاري بوتر'],['🚢🧊','تيتانيك'],['🦇🌃','باتمان'],['🍫🏭','مصنع الشوكولاتة'],['🐼🥋','كونج فو باندا'],['🧽🍍','سبونج بوب'],['🤖🚗','ترانسفورمرز'],['🦖🌴','جراسيك بارك'],['🧞‍♂️🪔','علاء الدين'],['🐒🍌','قرد بيحب الموز']];
quiz('emoji','خمّن من الإيموجي','🤩','فيلم ولا شخصية؟',EMO,(x,d)=>['<span style="font-size:70px">'+x[0]+'</span><br>إيه ده؟',x[1],shuffle(d.filter(y=>y!==x)).slice(0,3).map(y=>y[1])],'ألعاب كلمات');

/* ضربات جزاء (نسخة محسّنة: ٦ زوايا، حارس بيتعلم من عادتك، ضربات ترجيح) */
add('penalty','ضربات الجزاء','⚽','ألعاب أركيد','شبكة جون حقيقية، حارس بيتعلم من عادتك، وضربات ترجيح لو تعادلتوا',el=>{
  const ZL=['فوق شمال','فوق نص','فوق يمين','تحت شمال','تحت نص','تحت يمين'];
  const ST=`<style>
#pnroot{max-width:336px;margin:0 auto}
#pngoal{position:relative;width:100%;aspect-ratio:3/2;margin:8px auto 6px;border:7px solid #f2f2f2;border-radius:8px 8px 3px 3px;background:repeating-linear-gradient(0deg,rgba(255,255,255,.14) 0 1px,transparent 1px 17px),repeating-linear-gradient(90deg,rgba(255,255,255,.14) 0 1px,transparent 1px 17px),linear-gradient(180deg,#1b2f4a,#0c1a2b);box-shadow:0 10px 24px #0008,inset 0 0 40px #0007;overflow:hidden}
#pngrid{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr);z-index:2;direction:ltr}
#pngrid button{border:1px dashed rgba(255,255,255,.20);background:transparent;color:#ffffffc0;font-family:inherit;font-size:11.5px;font-weight:600;padding:7px 0 0;line-height:1.1;display:flex;align-items:flex-start;justify-content:center;direction:rtl}
#pngrid button:active{background:rgba(255,213,74,.22)}
#pngrid.off button{color:#ffffff55;border-color:rgba(255,255,255,.10)}
#pnkeep{position:absolute;width:38px;height:50px;left:50%;bottom:5px;transform:translateX(-50%);transition:left .26s ease,bottom .26s ease;z-index:3;pointer-events:none}
#pnball{position:absolute;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 34% 30%,#fff,#e2e2e2 45%,#9a9a9a);box-shadow:0 3px 8px #000a;transform:translate(-50%,-50%);z-index:4;pointer-events:none}
#pndots{display:flex;flex-direction:column;gap:4px;align-items:center;margin-top:2px}
#pndots .r{display:flex;gap:4px}
#pndots i{display:block;width:13px;height:13px;border-radius:3px;background:rgba(255,255,255,.16)}
#pndots i.g{background:#2e9e5a}
#pndots i.m{background:#c62828}
#pndots i.n{background:rgba(255,255,255,.30)}
</style>`;
  const hist=Array(6).fill(1);
  const KEEPER='<svg viewBox="0 0 38 50" width="38" height="50"><g fill="none" stroke="#ffd54a" stroke-width="2.6" stroke-linecap="round"><circle cx="19" cy="9" r="5" fill="#ffd54a" stroke="none"/><path d="M19 14v15"/><path d="M19 18l-9-6"/><path d="M19 18l9-6"/><path d="M19 29l-7 12"/><path d="M19 29l7 12"/></g><circle cx="10" cy="11" r="3.2" fill="#7ecbff"/><circle cx="28" cy="11" r="3.2" fill="#7ecbff"/></svg>';
  const start=()=>{
    const ok=alive();
    let k=0,phase='shoot',me=0,pc=0,over=false,lock=false,msg='',dive=-1,ball=-1,saved2=false,isNew=false,HOLD=false;
    let myK=[],pcK=[];
    let streak=+(store.get('pnstreak',0)||0),best=+(store.get('pnbest',0)||0);
    const wpick=w=>{let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<w.length;i++){r-=w[i];if(r<=0)return i}return 5};
    const isSaved=(shot,dv)=>shot===dv||(shot%3===dv%3&&Math.random()<.2);
    const zonePos=z=>({left:((z%3)*33.333+16.667),bottom:(z<3?50:6)});
    const dots=()=>{
      const row=(arr,cur)=>'<div class="r">'+Array.from({length:Math.max(5,arr.length+(cur?1:0))},(_,i2)=>i2<arr.length?('<i class="'+(arr[i2]?'g':'m')+'"></i>'):(i2===arr.length&&cur?'<i class="n"></i>':'<i></i>')).join('')+'</div>';
      return '<div id="pndots">'+row(myK,phase==='shoot'&&!over)+row(pcK,phase==='save'&&!over)+'</div>';
    };
    const endCard=()=>{
      const win=me>pc;
      return '<div id="pnend" class="panel" style="text-align:center;padding:12px 10px;border:1px solid rgba(255,213,74,.35)">'+
        '<div class="muted" style="font-size:12.5px">النتيجة النهائية</div>'+
        '<div class="huge gold" style="font-size:46px;line-height:1.15"><span dir="ltr">'+me+' - '+pc+'</span></div>'+
        '<div class="big '+(win?'good':'bad')+'">'+(win?'كسبت الموبايل':'الموبايل كسب')+'</div>'+
        '<div class="muted" style="font-size:12.5px;margin-top:4px">سلسلة انتصاراتك <b class="gold"><span dir="ltr">'+streak+'</span></b> · أحسن سلسلة <b class="gold"><span dir="ltr">'+best+'</span></b></div>'+
        (isNew?'<div class="big good" style="margin-top:4px">أحسن سلسلة جديدة</div>':'')+
        '<button class="btn" id="pna" style="margin-top:10px">العب تاني</button>'+
        '<button class="btn alt" id="pnshr" style="margin-top:8px">شارك نتيجتك</button>'+
      '</div>';
    };
    const draw=()=>{
      if(over){
        el.innerHTML=ST+endCard()+dots();
        const a=$('#pna');if(a)a.onclick=()=>openGame('penalty');
        const s2=$('#pnshr');if(s2)s2.onclick=()=>shareResult('penalty','كسبت الموبايل '+me+'-'+pc+' في «ضربات الجزاء»');
        return;
      }
      const kp=zonePos(dive<0?4:dive);
      const bp=ball<0?null:zonePos(ball);
      const head=phase==='shoot'?'اختار زاوية التسديد':'اختار فين تحارس';
      const hint=msg||head;
      el.innerHTML=ST+
        '<div class="panel row" style="justify-content:space-around;padding:8px 6px;font-size:13px"><span>إنت <b class="gold">'+me+'</b></span><span class="muted" style="font-size:12px">'+(k<5?('الضربة '+(k+1)+' من 5'):('ترجيح '+(k-4)))+'</span><span>الموبايل <b class="gold">'+pc+'</b></span></div>'+
        '<div id="pnroot"><div id="pngoal">'+
          '<div id="pngrid" class="'+(lock?'off':'')+'">'+ZL.map((z,i2)=>'<button data-z="'+i2+'">'+z+'</button>').join('')+'</div>'+
          '<div id="pnkeep" style="left:'+kp.left+'%;bottom:'+kp.bottom+'%">'+KEEPER+'</div>'+
          (bp?'<div id="pnball" style="left:'+bp.left+'%;bottom:'+bp.bottom+'%"></div>':'')+
        '</div></div>'+
        '<div class="panel" style="text-align:center;padding:10px 12px;font-size:15px;min-height:24px">'+esc(hint)+'</div>'+
        dots();
      $$('#pngrid button',el).forEach(b=>listen(b,'click',()=>kick(+b.dataset.z)));
    };
    const kick=z=>{
      if(!ok()||lock||over)return;
      lock=true;
      let result;
      if(phase==='shoot'){
        const w=hist.map(h=>h*h);
        const dv=Math.random()<.62?wpick(w):Math.floor(Math.random()*6);
        hist[z]++;dive=dv;ball=z;saved2=isSaved(z,dv);
        myK.push(saved2?0:1);
        if(!saved2){me++;msg='جووول'}else msg='الحارس صدّها';
        result=!saved2;
      }else{
        const shot=wpick([1,1,1,1,1,1].map((_,i2)=>1+Math.random()*2));
        dive=z;ball=shot;saved2=isSaved(shot,z);
        pcK.push(saved2?0:1);
        if(!saved2){pc++;msg='الموبايل جاب جول'}else msg='صدّيتها';
        result=saved2;
      }
      try{beep(result?900:300,.2)}catch(e){}
      draw();
      later(950,()=>{
        if(!ok()||HOLD)return;
        msg='';ball=-1;dive=-1;lock=false;
        if(phase==='shoot'){phase='save'}
        else{
          phase='shoot';k++;
          if(k>=5&&me!==pc)over=true;
          else if(k<5&&(me>pc+(5-k)||pc>me+(5-k)))over=true;
          if(over){
            const win=me>pc;
            streak=win?streak+1:0;
            isNew=streak>best;
            if(isNew){best=streak;store.set('pnbest',best)}
            store.set('pnstreak',streak);
            try{beep(win?950:250,.28)}catch(e){}
          }
        }
        draw();
      });
    };
    window.__pn={
      state:()=>({k,phase,me,pc,over,lock,msg,dive,ball,saved:saved2,myK:myK.slice(),pcK:pcK.slice(),streak,best,isNew,hist:hist.slice()}),
      kick:z=>{kick(z);return true},
      hold:v=>{HOLD=!!v;return true}
    };
    draw();
  };
  start();
});

/* اصطد الفاكهة */
add('catch','اصطاد الفاكهة','🧺','ألعاب أركيد','حرّك السلة وتجنب القنابل',el=>{
  const W=360,H=500,BY=448;
  el.innerHTML=`<div class="panel row" style="justify-content:space-around;padding:8px 6px"><span style="font-size:13px;color:#cfc6ff">النقاط <b class="gold big" id="s">0</b></span><span id="lv" style="display:flex;gap:4px;align-items:center"></span><span style="font-size:13px;color:#cfc6ff">الأفضل <b class="gold big">${store.get('catchbest',0)}</b></span></div>
  <div style="position:relative;width:100%;max-width:400px;margin:0 auto;aspect-ratio:${W}/${H}"><canvas id="cv" width="${W}" height="${H}" style="position:absolute;inset:0;width:100%;height:100%;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas></div>
  <p class="muted" style="text-align:center;margin:6px 0 0;font-size:13px">اسحب صباعك يمين وشمال. النجمة = 5 نقط، القلب = حياة زيادة (لحد 5)، والمغناطيس بيجذب الفاكهة 6 ثواني</p>`;
  const cv=$('#cv'),c=cv.getContext('2d');let x=W/2,items=[],pops=[],sc=0,lives=3,t=0,dead=false,bounce=0,flash=0,paused=false,combo=0,mult=1,magT=0,comboFlash=0;
  const hearts=()=>{$('#lv').innerHTML=Array.from({length:Math.max(0,lives)},()=>'<svg width="18" height="16" viewBox="0 0 24 22"><path d="M12 21 3 12C-1 8 2 1 7.5 2.5 10 3.2 11.4 5 12 6.2 12.6 5 14 3.2 16.5 2.5 22 1 25 8 21 12Z" fill="#ff4d6d"/></svg>').join('')};hearts();
  const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
  (()=>{const b=bgc.getContext('2d');const s=b.createLinearGradient(0,0,0,H);s.addColorStop(0,'#59b6f0');s.addColorStop(.6,'#bfe8ff');s.addColorStop(1,'#e9f8ff');b.fillStyle=s;b.fillRect(0,0,W,H);
    b.fillStyle='rgba(255,255,255,.85)';[[70,70,1],[250,120,1.2],[160,220,.8]].forEach(p=>{b.beginPath();b.arc(p[0],p[1],20*p[2],0,7);b.arc(p[0]+24*p[2],p[1]-8,26*p[2],0,7);b.arc(p[0]+50*p[2],p[1],19*p[2],0,7);b.fill()});
    b.fillStyle='#78b957';b.beginPath();b.ellipse(80,H-40,260,110,0,0,7);b.fill();b.fillStyle='#5fa044';b.beginPath();b.ellipse(300,H-30,260,100,0,0,7);b.fill();
    for(const tx of[40,330]){b.fillStyle='#7a5230';b.fillRect(tx-7,H-170,14,110);b.fillStyle='#3f8f3a';[[0,-190,46],[-26,-165,34],[26,-165,34]].forEach(q=>{b.beginPath();b.arc(tx+q[0],H+q[1],q[2],0,7);b.fill()});b.fillStyle='#e53935';[[-14,-198],[12,-180],[-8,-160],[22,-205]].forEach(d=>{b.beginPath();b.arc(tx+d[0],H+d[1],5,0,7);b.fill()})}
    b.fillStyle='#4a8a35';b.fillRect(0,H-24,W,24)})();
  const mv=e=>{const r=cv.getBoundingClientRect();x=Math.max(34,Math.min(W-34,(e.clientX-r.left)*W/r.width))};
  listen(cv,'pointerdown',e=>{e.preventDefault();mv(e)});listen(cv,'pointermove',e=>{e.preventDefault();mv(e)});
  listen(document,'keydown',e=>{if(e.key==='ArrowLeft')x=Math.max(34,x-28);if(e.key==='ArrowRight')x=Math.min(W-34,x+28)});
  const circ=(px,py,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(px,py,r,0,7);c.fill()};
  const shine=(px,py)=>{c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(px-6,py-7,4,6,-.5,0,7);c.fill()};
  const draw=(i)=>{c.save();c.translate(i.x,i.y);c.rotate(i.r);
    if(i.k==='b'){const g=c.createRadialGradient(-8,-8,3,0,0,20);g.addColorStop(0,'#666');g.addColorStop(1,'#111');c.fillStyle=g;c.beginPath();c.arc(0,2,19,0,7);c.fill();c.fillStyle='#444';c.fillRect(-5,-22,10,7);c.strokeStyle='#c9a15a';c.lineWidth=2.5;c.beginPath();c.moveTo(0,-22);c.quadraticCurveTo(8,-30,14,-26);c.stroke();circ(15,-26,4,t%6<3?'#ffeb3b':'#ff7043');shine(0,2)}
    else if(i.k==='s'){c.fillStyle='#ffd54a';c.strokeStyle='#e0a100';c.lineWidth=2;c.beginPath();for(let n=0;n<10;n++){const a=n*Math.PI/5-Math.PI/2,r=n%2?9:21;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();c.stroke()}
    else if(i.k==='h'){c.fillStyle='#ff4d6d';c.beginPath();c.moveTo(0,16);c.bezierCurveTo(-26,-2,-14,-20,0,-8);c.bezierCurveTo(14,-20,26,-2,0,16);c.fill();c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(-8,-7,4,3,-.6,0,7);c.fill()}
    else if(i.k==='m'){c.lineWidth=10;c.strokeStyle='#e53935';c.beginPath();c.arc(0,0,12,Math.PI,Math.PI*1.5);c.stroke();c.beginPath();c.moveTo(-12,0);c.lineTo(-12,10);c.stroke();c.strokeStyle='#1e88e5';c.beginPath();c.arc(0,0,12,Math.PI*1.5,0);c.stroke();c.beginPath();c.moveTo(12,0);c.lineTo(12,10);c.stroke();c.fillStyle='#f2f6ff';c.fillRect(-17,10,10,5);c.fillRect(7,10,10,5);c.fillStyle='rgba(120,220,255,.22)';c.beginPath();c.arc(0,0,25,0,7);c.fill()}
    else if(i.f===0){circ(0,2,17,'#e53935');circ(-6,0,11,'#ef5350');c.strokeStyle='#5d4037';c.lineWidth=3;c.beginPath();c.moveTo(0,-12);c.lineTo(2,-20);c.stroke();c.fillStyle='#43a047';c.beginPath();c.ellipse(8,-16,8,4,-.5,0,7);c.fill();shine(0,2)}
    else if(i.f===1){c.strokeStyle='#f9a825';c.lineWidth=11;c.lineCap='round';c.beginPath();c.arc(0,-6,18,.4,2.7);c.stroke();c.strokeStyle='#ffe066';c.lineWidth=5;c.beginPath();c.arc(0,-8,17,.6,2.5);c.stroke();circ(-14,10,3,'#5d4037')}
    else if(i.f===2){[[-8,-8],[8,-8],[0,2],[-8,12],[8,12],[0,22]].forEach(p=>{circ(p[0],p[1]-6,8.5,'#7b1fa2');circ(p[0]-2,p[1]-9,2.5,'rgba(255,255,255,.6)')});c.strokeStyle='#5d4037';c.lineWidth=3;c.beginPath();c.moveTo(0,-14);c.lineTo(3,-22);c.stroke()}
    else if(i.f===3){c.fillStyle='#2e7d32';c.beginPath();c.arc(0,0,21,0,Math.PI);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(0,0,18,0,Math.PI);c.fill();c.fillStyle='#ef5350';c.beginPath();c.arc(0,0,15,0,Math.PI);c.fill();c.fillStyle='#3b1e1e';[[-8,5],[0,9],[8,5],[-3,3],[4,2]].forEach(p=>{c.beginPath();c.ellipse(p[0],p[1],1.6,2.6,0,0,7);c.fill()})}
    else{c.fillStyle='#e53935';c.beginPath();c.moveTo(-16,-8);c.quadraticCurveTo(0,-16,16,-8);c.quadraticCurveTo(10,16,0,22);c.quadraticCurveTo(-10,16,-16,-8);c.fill();c.fillStyle='#ffe082';[[-6,-2],[4,-3],[-2,6],[6,5],[-8,8]].forEach(p=>c.fillRect(p[0],p[1],2,3));c.fillStyle='#43a047';c.beginPath();c.moveTo(-10,-10);c.lineTo(0,-20);c.lineTo(10,-10);c.lineTo(0,-13);c.fill()}
    c.restore()};
  const basket=()=>{const bx=x,by=BY+bounce;
    if(magT>0){c.fillStyle='rgba(120,220,255,'+(0.1+0.05*Math.sin(t*0.18)).toFixed(3)+')';c.beginPath();c.ellipse(bx,by+10,88,42,0,0,7);c.fill();c.strokeStyle='rgba(160,240,255,.6)';c.lineWidth=2;c.beginPath();c.arc(bx,by+6,54,0,7);c.stroke()}c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(bx,BY+34,40,7,0,0,7);c.fill();
    const g=c.createLinearGradient(0,by-8,0,by+32);g.addColorStop(0,'#d9a35c');g.addColorStop(1,'#8a5a2b');c.fillStyle=g;c.beginPath();c.moveTo(bx-40,by-4);c.lineTo(bx+40,by-4);c.lineTo(bx+30,by+32);c.lineTo(bx-30,by+32);c.closePath();c.fill();
    c.strokeStyle='rgba(90,55,20,.55)';c.lineWidth=1.5;for(let k=0;k<4;k++){c.beginPath();c.moveTo(bx-38+k*3,by+4+k*8);c.lineTo(bx+38-k*3,by+4+k*8);c.stroke()}for(let k=-3;k<=3;k++){c.beginPath();c.moveTo(bx+k*11,by-3);c.lineTo(bx+k*8,by+32);c.stroke()}
    c.fillStyle='#b97c3a';c.beginPath();c.ellipse(bx,by-4,41,7,0,0,7);c.fill();c.fillStyle='#6b4423';c.beginPath();c.ellipse(bx,by-4,35,4.5,0,0,7);c.fill()};
  const step=()=>{t++;if(bounce>0)bounce=Math.max(0,bounce-1.2);if(flash>0)flash--;if(comboFlash>0)comboFlash--;if(magT>0)magT--;
    if(!dead){if(t%Math.max(20,52-Math.floor(sc/4)*2)===0){const r=Math.random();items.push({x:24+rand(W-48),y:-24,r:0,vr:(Math.random()-.5)*.08,b:r<.2,k:r<.2?'b':r<.26?'s':r<.30?'h':r<.355?'m':'f',f:rand(5)})}
      items.forEach(i=>{
        i.y+=3.1+sc/16;i.r+=i.vr;
        if(magT>0&&i.k!=='b'){const dx=x-i.x,dy=(BY-30)-i.y,dd=Math.hypot(dx,dy)||1;if(dd<195){i.x+=dx/dd*3.6;i.y+=dy/dd*2.2}}
      });
      items=items.filter(i=>{
        if(i.y>BY-16&&i.y<BY+14&&Math.abs(i.x-x)<42){
          if(i.k==='b'){lives--;combo=0;mult=1;beep(150,.3,'sawtooth');flash=12;pops.push({x:i.x,y:BY-34,s:'-1',c:'#ff5252',l:30})}
          else if(i.k==='m'){magT=380;combo++;if(combo%5===0){mult=Math.min(3,mult+1);comboFlash=45;beep(1300,.08)}beep(1000,.12);bounce=7;pops.push({x:i.x,y:BY-34,s:'مغناطيس',c:'#c9f6ff',l:44})}
          else{const p=(i.k==='s'?5:i.k==='h'?0:1)*mult;if(i.k==='h')lives=Math.min(5,lives+1);sc+=p;combo++;if(combo%5===0){mult=Math.min(3,mult+1);comboFlash=45;beep(1300,.08)}beep(i.k==='s'?1100:i.k==='h'?900:800,.06);bounce=7;pops.push({x:i.x,y:BY-34,s:i.k==='h'?'+1':'+'+p,c:i.k==='h'?'#ff8fa3':'#fff',l:30})}
          $('#s').textContent=sc;hearts();return false}
        if(i.y>H+6&&i.k!=='b'&&i.k!=='m'){combo=0;mult=1}
        return i.y<H+30});
      if(lives<=0){dead=true;if(sc>store.get('catchbest',0))store.set('catchbest',sc)}}
    pops.forEach(p=>{p.y-=1.2;p.l--});pops=pops.filter(p=>p.l>0)};
  const paint=()=>{c.drawImage(bgc,0,0);items.forEach(draw);basket();
    c.font='bold 20px sans-serif';c.textAlign='center';c.direction='rtl';pops.forEach(p=>{c.globalAlpha=Math.min(1,p.l/20);const tw=c.measureText(p.s).width+20,px0=p.x-tw/2,py0=p.y-20,ph=27,rd=9;c.fillStyle='rgba(8,14,24,.72)';c.beginPath();c.moveTo(px0+rd,py0);c.lineTo(px0+tw-rd,py0);c.quadraticCurveTo(px0+tw,py0,px0+tw,py0+rd);c.lineTo(px0+tw,py0+ph-rd);c.quadraticCurveTo(px0+tw,py0+ph,px0+tw-rd,py0+ph);c.lineTo(px0+rd,py0+ph);c.quadraticCurveTo(px0,py0+ph,px0,py0+ph-rd);c.lineTo(px0,py0+rd);c.quadraticCurveTo(px0,py0,px0+rd,py0);c.closePath();c.fill();c.fillStyle=p.c;c.fillText(p.s,p.x,p.y)});c.globalAlpha=1;c.direction='ltr';
    if(flash>0){c.fillStyle='rgba(255,40,30,'+flash*.025+')';c.fillRect(0,0,W,H)}
    if(combo>1){const pulse=comboFlash>0?1+comboFlash/90:1;c.textAlign='left';c.fillStyle='rgba(10,18,30,.72)';c.beginPath();c.moveTo(20,12);c.lineTo(104,12);c.quadraticCurveTo(114,12,114,22);c.lineTo(114,50);c.quadraticCurveTo(114,60,104,60);c.lineTo(20,60);c.quadraticCurveTo(10,60,10,50);c.lineTo(10,22);c.quadraticCurveTo(10,12,20,12);c.closePath();c.fill();c.font='bold '+Math.round(25*pulse)+'px sans-serif';c.fillStyle='#ffd23a';c.fillText('x'+mult,22,44);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(22,48,80,6);c.fillStyle='#ffd23a';c.fillRect(22,48,80*((combo%5)/5),6)}
    if(magT>0){const mw=110,mx=W-16-mw;c.fillStyle='rgba(0,0,0,.35)';c.fillRect(mx,26,mw,10);c.fillStyle='#8fe9ff';c.fillRect(mx,26,mw*Math.min(1,magT/380),10);c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.5;c.strokeRect(mx,26,mw,10)}
    if(dead){c.fillStyle='rgba(0,0,0,.6)';c.fillRect(0,190,W,130);c.fillStyle='#fff';c.font='bold 26px sans-serif';c.fillText('خلصت! '+sc+' نقطة',W/2,245);c.font='16px sans-serif';c.fillText('اضغط عشان تلعب تاني',W/2,285)}};
  every(16,()=>{if(!paused)step();paint()});
  window.__ct=()=>({items,sc:()=>sc,lives:()=>lives,setx:v=>{x=v},dead:()=>dead,pause:v=>{paused=v},mag:()=>magT,mult:()=>mult,combo:()=>combo,add:o=>{items.push(o)},clear:()=>{items.length=0},pos:()=>items.map(i=>({x:i.x,y:i.y,k:i.k})),steps:n=>{for(let i=0;i<n;i++)step()},step});
  listen(cv,'click',()=>{if(dead)openGame('catch')});
});

/* سرعة الكتابة */
const SENT=['الصبر مفتاح الفرج','العلم نور والجهل ظلام','الوقت من ذهب','من جد وجد ومن زرع حصد','اللعب مع الأصحاب أحلى','القاهرة مدينة لا تنام','الفحل جيمنج أحلى تطبيق ألعاب','كل يوم فرصة جديدة','الكلمة الطيبة صدقة','خير الكلام ما قل ودل','من طلب العلا سهر الليالي','الكتاب خير صديق','البيت بيتهيأ بأهله','الجار قبل الدار','العجلة من الشيطان','في التأني السلامة','الضحك بيطوّل العمر','مصر أم الدنيا','النيل شريان الحياة','الكورة متعة الشعب','الشمس تشرق من الشرق','القمر بيظهر في الليل','الطالب بيروح المدرسة كل صباح','الأم بتطبخ في المطبخ','الفلاح بيزرع القمح في الحقل','العصفور بيغني على الشجرة','البحر أزرق في الصيف','الجبل عالي وواقف في مكانه','القطة نايمة تحت الكرسي','القطار بيوصل بدري','المطر بينزل بشدة','الهوا بيلعب في الورق','السوق مليان ناس','الحكاية خلصت على خير','الصديق وقت الضيق','العمل الجاد بيوصل لحاجة','التوفير بيحمي من الشدة','القراية بتفتح العقل','الرياضة بتقوي الجسم','النوم بدري مفيد جدا'];
add('typing','سرعة الكتابة','⌨️','ألعاب سرعة','اختار 30 ثانية أو 60 ثانية أو 3 جمل — الكلمة اللي بتكتبها بتتلوّن وسرعتك ودقتك بيتحدّثوا وانت بتكتب',el=>{
  const MODES=[['30','30 ثانية'],['60','60 ثانية'],['3','3 جمل']];
  let mode=store.get('typemode','30');if(!MODES.some(m=>m[0]===mode))mode='30';
  const bkey=m=>'typebest_'+m;
  const bestOf=m=>{const v=+store.get(bkey(m),0);return isFinite(v)&&v>0?Math.round(v):0};
  let stop=null,GEN=0;
  const start=()=>{
    const my=++GEN;
    if(stop){stop();stop=null}
    const dur=mode==='3'?0:+mode*1000;
    let deck=shuffle([...SENT]),di=0;
    let target='',words=[],t0=0,running=false,done=false,leftMs=dur,finalMs=0,finReason='';
    let keys=0,mist=0,curBad=false,lastLen=0,good=0,goodDone=0,correct=0,correctDone=0,wrong=0,wrongDone=0,sCount=0;
    let finalWpm=0,finalAcc=100,isNew=false;
    const elapsed=()=>running?(dur?Math.min(dur,performance.now()-t0):performance.now()-t0):(dur?dur-leftMs:0);
    const speed=()=>{const ms=Math.max(600,done?finalMs:elapsed());return Math.round(((goodDone+good)/5)/(ms/60000))};
    const acc=()=>{if(!keys)return 100;return Math.max(0,Math.min(100,Math.round(((goodDone+good)/keys)*100)))};
    const nextSentence=()=>{
      if(di>=deck.length){deck=shuffle([...SENT]);di=0}
      target=deck[di++];words=target.split(' ');
      lastLen=0;curBad=false;good=0;correct=0;wrong=0;
    };
    const paintWords=v=>{
      const box=$('#tytx');if(!box)return;
      if(done){box.innerHTML=words.map(w=>'<span style="color:#8d85ad">'+esc(w)+'</span>').join(' ');return}
      const parts=String(v||'').split(' ');
      box.innerHTML=words.map((w,i)=>{
        let st='future';
        if(i<parts.length-1)st=parts[i]===w?'ok':'bad';
        else if(i===parts.length-1)st=parts[i]===''?'cur':(w.startsWith(parts[i])?'cur':'bad');
        const col=st==='ok'?'#7ee08a':st==='bad'?'#ff7b7b':st==='cur'?'#ffd54a':'#b3aad6';
        const bg=st==='cur'?'rgba(255,213,74,.14)':'transparent';
        const ul=st==='bad'?'text-decoration:underline wavy #ff7b7b;':'';
        return '<span style="color:'+col+';background:'+bg+';border-radius:6px;padding:1px 2px;'+ul+'">'+esc(w)+'</span>';
      }).join(' ');
    };
    const recompute=v=>{
      const parts=String(v||'').split(' ');
      let g=0,c=0,w2=0;
      for(let i=0;i<parts.length-1;i++){
        if(parts[i]===words[i]){g+=parts[i].length+1;c++}else w2++;
      }
      const cp=parts[parts.length-1];
      if(words[parts.length-1]&&words[parts.length-1].startsWith(cp))g+=cp.length;
      good=g;correct=c;wrong=w2;
    };
    const hud=()=>{
      const w=$('#tyw'),a=$('#tya'),l=$('#tyl');
      if(w)w.innerHTML='<span dir="ltr">'+speed()+'</span>';
      if(a)a.innerHTML='<span dir="ltr">'+acc()+'%</span>';
      if(l&&!done)l.innerHTML=dur?'<span dir="ltr">'+Math.ceil(leftMs/1000)+'</span>':'<span dir="ltr">'+Math.min(3,sCount+1)+' / 3</span>';
    };
    const finish=reason=>{
      if(done)return;
      done=true;finReason=reason;
      finalMs=reason==='time'?(dur||1000):Math.max(600,elapsed());
      running=false;
      if(stop){stop();stop=null}
      finalWpm=Math.round(((goodDone+good)/5)/(finalMs/60000));
      finalAcc=acc();
      const bm=bestOf(mode);
      isNew=finalWpm>bm;
      if(isNew)store.set(bkey(mode),finalWpm);
      draw();beep(isNew?950:640,.24);
    };
    const completeSentence=()=>{
      goodDone+=target.length+1;correctDone+=words.length;sCount++;
      beep(760,.06);
      if(mode==='3'&&sCount>=3){finish('sent');return}
      nextSentence();
      const inp=$('#tyi');if(inp)inp.value='';
      paintWords('');hud();
    };
    const onInput=()=>{
      if(done)return;
      const inp=$('#tyi');if(!inp)return;
      const v=inp.value;
      if(!running){running=true;t0=performance.now();if(dur)leftMs=dur}
      if(v.length>lastLen)keys+=v.length-lastLen;
      const parts=v.split(' '),wi=parts.length-1,cp=parts[wi];
      const okp=words[wi]!==undefined&&words[wi].startsWith(cp);
      if(!okp&&cp.length>0&&!curBad){mist++;curBad=true;beep(190,.05)}
      if(okp)curBad=false;
      lastLen=v.length;
      if(v===target){completeSentence();return}
      paintWords(v);recompute(v);hud();
    };
    const statCell=(id,label,val,unit)=>'<div><div>'+label+'</div><b id="'+id+'" style="display:block;font-size:19px;color:#ffd54a;font-weight:800;line-height:1.3" dir="ltr">'+val+'</b><div style="font-size:10.5px;opacity:.72">'+unit+'</div></div>';
    const draw=()=>{
      const bm=bestOf(mode);
      const res=done?('<div id="tyres" class="panel" style="text-align:center;padding:12px 10px;margin-bottom:8px;border:1px solid rgba(255,213,74,.35)">'+
          '<div class="muted" style="font-size:12.5px">'+(finReason==='time'?'خلص الوقت':'خلصت الـ3 جمل')+'</div>'+
          '<div style="font-size:46px;font-weight:800;line-height:1.15;color:#ffd54a" dir="ltr">'+finalWpm+'</div>'+
          '<div class="muted" style="font-size:12.5px;margin-bottom:8px">كلمة في الدقيقة</div>'+
          '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));text-align:center;font-size:12px;color:#cfc6ff">'+
            statCell('tyrA','الدقة',finalAcc+'%','في المية')+
            statCell('tyrC','كلمات صح',correctDone+correct,'كلمة')+
            statCell('tyrW','غلط',wrongDone+wrong,'كلمة')+
          '</div>'+
          '<div class="big" style="margin-top:8px">'+(isNew?'رقم قياسي جديد':'أحسن رقم '+(bm?'<span dir="ltr">'+bm+'</span> كلمة/دقيقة':'لسه مفيش'))+'</div>'+
          '<button class="btn" id="tyr" style="margin-top:10px">جرّب تاني</button>'+
        '</div>'):'';
      const chips=MODES.map(m=>'<button class="tab '+(mode===m[0]?'on':'')+'" data-m="'+m[0]+'" style="font-size:13px;padding:7px 13px;margin:0">'+m[1]+'</button>').join('');
      el.innerHTML=res+
        '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));text-align:center;font-size:12px;padding:8px 6px;border-radius:16px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);margin-bottom:8px;color:#cfc6ff">'+
          statCell('tyw','السرعة',speed(),'كلمة/دقيقة')+
          statCell('tya','الدقة',acc()+'%','في المية')+
          statCell('tyl',done?'الوقت':(dur?'فاضل':'جمل'),done?'خلص':(dur?Math.ceil(leftMs/1000):Math.min(3,sCount+1)+' / 3'),done?'':(dur?'ثانية':'من 3'))+
        '</div>'+
        '<div class="row" style="justify-content:center;gap:6px;margin:0 0 8px" dir="ltr">'+chips+'</div>'+
        '<div class="panel" id="tybox" dir="rtl" style="padding:12px 12px 10px;font-size:19px;line-height:2.1;text-align:right;min-height:92px">'+
          '<div id="tytx"></div>'+
          '<div class="muted" id="tyh" style="font-size:11.5px;margin-top:8px">'+(done?'دوس «جرّب تاني» فوق':'المؤقت بيبدأ مع أول حرف — اكتب الجملة زي ما هي')+'</div>'+
        '</div>'+
        '<input class="t" id="tyi" dir="rtl" placeholder="اكتب هنا..." autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" style="text-align:right"'+(done?' disabled':'')+'>'+
        '<div class="muted" style="text-align:center;font-size:11.5px;margin-top:8px">أحسن سرعة في الوضع ده <b class="gold">'+(bm?'<span dir="ltr">'+bm+'</span> كلمة/دقيقة':'لسه مفيش')+'</b></div>';
      paintWords(done?'':($('#tyi')?$('#tyi').value:''));
      $$('[data-m]',el).forEach(b=>b.onclick=()=>{store.set('typemode',b.dataset.m);mode=b.dataset.m;start()});
      const inp=$('#tyi');
      if(inp){
        listen(inp,'input',onInput);
        if(!done)try{inp.focus({preventScroll:true})}catch(e){}
      }
      const rb=$('#tyr');if(rb)rb.onclick=()=>start();
      hud();
    };
    if(dur){
      stop=every(200,()=>{
        if(!running||done||my!==GEN)return;
        leftMs=Math.max(0,dur-(performance.now()-t0));
        hud();
        if(leftMs<=0)finish('time');
      });
    }
    window.__ty={
      mode:()=>mode,
      state:()=>({mode,dur,done,running,leftMs:Math.round(leftMs),keys,mist,correct:correctDone+correct,wrong:wrongDone+wrong,good:goodDone+good,sCount,target,words:words.slice(),wpm:speed(),acc:acc(),best:bestOf(mode),wpmFinal:finalWpm,accFinal:finalAcc,isNew}),
      type:s=>{const inp=$('#tyi');if(inp){inp.value=String(s);onInput()}return true},
      force:sec=>{if(!running){running=true;t0=performance.now()}t0=performance.now()-sec*1000;if(dur)leftMs=Math.max(0,dur-sec*1000);hud();return true},
      finish:()=>{finish('time');return true},
      start:()=>start()
    };
    nextSentence();draw();
  };
  start();
});

/* عدّ بسرعة */
add('count','عدّ بسرعة','👀','ألعاب ذكاء','كام واحد شفت؟ ٣ فرص و٤ ثواني لكل سؤال',el=>{
  const E=['⭐','🍎','🐱','⚽','🚀','🎈','🐟'];
  const best=store.get('countbest',0);
  let lv=1,sc=0,lives=3,gen=0,over=false,n=0;
  const end=()=>{over=true;gen++;if(sc>best)store.set('countbest',sc);
    el.innerHTML=`<div class="panel pop"><div class="big good">خلصت الفرص</div><div class="huge gold">${sc}</div><div class="muted">نقاطك · الأفضل ${Math.max(best,sc)}</div></div><button class="btn" id="a">العب تاني</button>`;
    const a=$('#a');if(a)a.onclick=()=>openGame('count')};
  const round=async()=>{
    if(over)return;
    const g=++gen;
    n=3+lv+rand(3);
    const e=pick(E),oth=E.filter(x=>x!==e);
    el.innerHTML=`<div class="panel row" style="justify-content:space-around;font-size:13px"><span>نقاط <b class="gold big">${sc}</b></span><span>مستوى <b class="gold big">${lv}</b></span><span>فرص <b class="gold big">${'●'.repeat(lives)}${'○'.repeat(Math.max(0,3-lives))}</b></span><span>الأفضل <b class="gold big">${Math.max(best,sc)}</b></span></div><div class="panel"><div class="big">عدّ ${e} بسرعة!</div><div id="f" style="font-size:34px;line-height:1.6;min-height:130px">${Array.from({length:n},()=>e).concat(Array.from({length:rand(4)+3},()=>pick(oth))).sort(()=>Math.random()-.5).join(' ')}</div><div class="muted" id="cw" style="min-height:18px"></div></div>`;
    await sleep(Math.max(1000,2400-lv*110));
    if(!alive()||over||g!==gen)return;
    const f=$('#f');if(f)f.innerHTML='<div class="huge">❓</div>';
    const os=new Set([n]);while(os.size<4)os.add(Math.max(1,n+pick([-2,-1,1,2,3])));
    el.insertAdjacentHTML('beforeend',`<div class="opts" style="grid-template-columns:1fr 1fr;display:grid">${shuffle([...os]).map(v=>`<button class="opt" data-v="${v}">${v}</button>`).join('')}</div>`);
    let left=4;
    const tick=()=>{if(over||g!==gen)return;left=Math.round((left-.1)*10)/10;
      const w=$('#cw');if(w)w.textContent=left>0?('وقت '+left.toFixed(1)+' ث'):'';
      if(left<=0){answer(null);return}
      later(100,tick)};
    tick();
    $$('.opt').forEach(b=>b.onclick=()=>answer(+b.dataset.v));
  };
  const answer=v=>{
    if(over)return;
    gen++;const g=gen;
    const ok=v===n;
    if(ok){sc++;lv++;beep(900,.08)}else{lives--;beep(200,.3)}
    const w=$('#cw');
    const said=ok?'<b class="good">صح ✔</b> · عدّيت '+n:(v===null?'<b class="bad">خلص الوقت</b> · الصح كان '+n:'<b class="bad">غلط</b> · الصح كان '+n);
    el.innerHTML=`<div class="panel pop" style="text-align:center"><div class="big">${said}</div><div class="muted" style="margin-top:6px">نقاط ${sc} · فرص ${'●'.repeat(Math.max(0,lives))}${'○'.repeat(Math.max(0,3-lives))}</div></div>`;
    if(lives<=0){end();return}
    later(ok?550:900,()=>{if(!over&&g===gen)round()});
  };
  window.__ct=()=>({n:()=>n,sc:()=>sc,lv:()=>lv,lives:()=>lives,over:()=>over,answer:v=>answer(v),opts:()=>!!document.querySelector('.opt'),cw:()=>{const w=$('#cw');return w?w.textContent:''}});
  round();
});

/* ذاكرة الأرقام */
add('digits','ذاكرة الأرقام','🧮','ألعاب ذكاء','احفظ الرقم واكتبه على الكيباد (عادي أو بالعكس) — 3 فرص، ونقط أكتر لو كتبته بسرعة',el=>{
  const ok=alive();
  const md=store.get('digmode','fwd'),keyL='digbest'+(md==='fwd'?'':'_rev'),keyS='digscore'+(md==='fwd'?'':'_rev');
  let len=3,lives=3,score=0,phase='mem',seq='',entry='',t0=0,tries=0,right=0,msg='';
  let bestLen=store.get(keyL,0)||0,bestScore=store.get(keyS,0)||0;
  let frz=false;
  const bestInit=bestScore;
  const dots=n=>{let s='';for(let i=0;i<3;i++){const on=i<n;s+='<i style="display:inline-block;width:13px;height:13px;border-radius:50%;margin:0 3px;vertical-align:-1px;background:'+(on?'#ff5252':'#2a2a3a')+';border:1px solid '+(on?'#ff8a80':'#4a4a5e')+'"></i>'}return s};
  const target=()=>md==='rev'?seq.split('').reverse().join(''):seq;
  const memMs=()=>Math.max(600,1500-len*70);
  const tabs=`<div class="row">${[['fwd','عادي'],['rev','بالعكس']].map(([k,n])=>`<button class="tab ${md===k?'on':''}" data-md="${k}">${n}</button>`).join('')}</div>`;
  el.innerHTML=tabs+`<div id="dgbox"></div><div id="dgend" style="display:none"></div>`;
  $$('[data-md]',el).forEach(b=>b.onclick=()=>{store.set('digmode',b.dataset.md);openGame('digits')});
  const hud=()=>`<div class="panel row" style="justify-content:space-around;padding:7px 4px;font-size:12px;flex-wrap:nowrap"><span>نقط <b class="gold" id="ds" style="font-size:16px">${score}</b></span><span>أرقام <b class="gold" id="dl" style="font-size:16px">${len}</b></span><span>أطول <b class="gold" style="font-size:16px">${bestLen}</b></span><span>أحسن <b class="gold" id="db" style="font-size:16px">${bestScore}</b></span></div>`
    +`<div class="row" style="justify-content:space-between;align-items:center;padding:0 8px;margin:2px 0 6px"><span id="dgl">${dots(lives)}</span><span class="muted" style="font-size:11px">${md==='rev'?'اكتبه بالعكس':'اكتبه زي ما هو'}</span></div>`;
  const cell=(ch,bg)=>`<span style="display:inline-block;width:30px;height:38px;line-height:38px;text-align:center;font-size:23px;font-weight:800;background:${bg||'#ffffff14'};border-radius:8px;margin:0 3px">${ch||''}</span>`;
  const draw=()=>{
    const b=$('#dgbox');if(!b)return;
    if(phase==='mem'){
      b.innerHTML=hud()+`<div class="panel" style="text-align:center;padding:10px 8px"><div class="muted">احفظ الرقم</div><div dir="ltr" id="dgn" style="font-size:34px;font-weight:800;letter-spacing:5px;color:#ffd54f;font-variant-numeric:tabular-nums;margin:4px 0">${seq}</div><div style="height:8px;background:#ffffff22;border-radius:6px;overflow:hidden"><div id="dgbar" style="height:100%;width:100%;background:linear-gradient(90deg,#7ccf5b,#ffd54f)"></div></div></div>`;
    const bar=$('#dgbar');if(bar){bar.style.transition='width '+memMs()+'ms linear';later(30,()=>{const x=$('#dgbar');if(x)x.style.width='0%'})}
      return;
    }
    if(phase==='in'){
      const cells=Array.from({length:len},(_,i)=>cell(entry[i])).join('');
      const kp=[1,2,3,4,5,6,7,8,9].map(d=>`<button class="btn alt" data-k="${d}" style="font-size:19px;padding:9px 0">${d}</button>`).join('');
      b.innerHTML=hud()+`<div class="panel" style="text-align:center;padding:8px 6px"><div dir="ltr" id="dge" style="min-height:44px;font-variant-numeric:tabular-nums">${cells}</div><div class="muted" style="font-size:12px;margin-top:4px;min-height:16px">${msg||'اكتب الرقم من الكيباد'}</div></div>`
       +`<div dir="ltr" id="dgpad" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-width:330px;margin:0 auto">${kp}<button class="btn alt" data-k="c" style="font-size:14px;padding:9px 0">مسح</button><button class="btn alt" data-k="0" style="font-size:19px;padding:9px 0">0</button><button class="btn" data-k="ok" style="font-size:14px;padding:9px 0">تأكيد</button></div>`;
      $$('[data-k]',el).forEach(x=>x.onclick=()=>{const k=x.dataset.k;if(k==='c')back();else if(k==='ok')submit();else press(k)});
      return;
    }
    if(phase==='fb'){
      const t=target();
      const cells=Array.from({length:len},(_,i)=>cell(t[i],entry[i]===t[i]?'#1f7a3a':'#8f1f2a')).join('');
      b.innerHTML=hud()+`<div class="panel pop" style="text-align:center;padding:8px 6px"><div class="${msg&&msg.ok?'good':'bad'}" style="font-size:17px;font-weight:800">${msg&&msg.text||''}</div><div dir="ltr" style="margin-top:8px">${cells}</div>${msg&&msg.ok?'':`<div class="muted" style="font-size:12px;margin-top:6px">اللي كتبته: ${entry||'—'}</div>`}</div>`;
      return;
    }
  };
  const round=()=>{if(phase==='over')return;phase='mem';entry='';msg='';seq=Array.from({length:len},()=>rand(10)).join('');draw();later(memMs(),()=>{if(ok()&&!frz&&phase==='mem')toInput()})};
  const toInput=()=>{if(phase!=='mem')return;phase='in';entry='';msg='';t0=Date.now();draw()};
  const press=d=>{if(phase!=='in')return;if(entry.length>=len)return;entry+=d;msg='';beep(520,.04);draw()};
  const back=()=>{if(phase!=='in')return;entry=entry.slice(0,-1);msg='';draw()};
  const submit=()=>{
    if(phase!=='in')return;
    const t=target();
    if(entry.length<len){msg='لسه فاضل أرقام';draw();beep(200,.05,'square',.04);return}
    tries++;
    if(entry===t){
      right++;
      const secs=Math.max(.5,(Date.now()-t0)/1000),bonus=Math.max(0,Math.round((len*1.1-secs)*8)),pts=len*10+bonus;
      score+=pts;
      if(score>bestScore){bestScore=score;store.set(keyS,score)}
      if(len>bestLen){bestLen=len;store.set(keyL,len)}
      msg={ok:true,text:'صح! +'+pts+(bonus>0?' (سرعة +'+bonus+')':'')};
      phase='fb';draw();beep(900,.1);later(950,()=>{if(ok()&&!frz){len++;round()}});
    }else{
      lives--;msg={ok:false,text:'غلط — الصح:'};phase='fb';draw();beep(200,.25);buzz(60);
      if(lives<=0)later(1300,()=>{if(ok()&&!frz)fin()});else later(1700,()=>{if(ok()&&!frz)round()});
    }
  };
  const fin=()=>{
    phase='over';
    if(score>bestScore){bestScore=score;store.set(keyS,score)}
    if(len-1>bestLen){bestLen=len-1;store.set(keyL,len-1)}
    const b=$('#dgbox');if(b)b.style.display='none';
    const e=$('#dgend');if(!e)return;e.style.display='block';
    const acc=tries?Math.round(right*100/tries):0,nb=score>0&&score>bestInit;
    e.innerHTML=`<div class="panel pop" style="text-align:center"><div class="muted">خلصت الفرص</div><div class="huge gold" style="font-size:44px">${score}</div>${nb?'<div class="good">رقم قياسي جديد</div>':`<div class="muted">أحسن: ${bestScore}</div>`}`
     +`<div class="row" style="justify-content:space-around;margin-top:8px;font-size:13px;flex-wrap:wrap;gap:6px"><span>أطول رقم <b>${len-1}</b></span><span>صح <b>${right}</b></span><span>دقة <b>${acc}%</b></span></div>`
     +`<div class="row" style="justify-content:center;margin-top:10px"><button class="btn" id="dgagain">العب تاني</button></div></div>`;
    const g=$('#dgagain');if(g)g.onclick=()=>openGame('digits');
    beep(880,.25);
  };
  window.__dg=()=>({mode:()=>md,phase:()=>phase,seq:()=>seq,target:target,entry:()=>entry,len:()=>len,lives:()=>lives,score:()=>score,right:()=>right,tries:()=>tries,
    bestScore:()=>bestScore,bestLen:()=>bestLen,bestInit:()=>bestInit,freeze:v=>{frz=!!v},frz:()=>frz,msg:()=>msg&&msg.text||'',press:press,back:back,submit:submit,skip:toInput,round:round,fin:fin,
    setSeq:s=>{seq=String(s);len=seq.length;draw()},box:()=>$('#dgbox'),endEl:()=>$('#dgend'),pad:()=>$$('[data-k]',el).length});
  round();
});

/* تقسيم فرق */
add('teams','تقسيم الفرق','👥','ألعاب جماعية','وزّع الأصحاب على فرق',el=>needPlayers(2,()=>{
  const cfg={k:2};const maxK=Math.max(2,Math.min(6,Math.floor(players().length/1)));const C=['🔴','🔵','🟢','🟡','🟣','🟠'];
  const draw=()=>{const ps=shuffle(players()),teams=Array.from({length:cfg.k},()=>[]);ps.forEach((p,i)=>teams[i%cfg.k].push(p));
    el.innerHTML=`<div class="panel row" style="justify-content:space-between"><b>عدد الفرق</b><span>${stp('k',cfg.k)}</span></div>${teams.map((t,i)=>`<div class="panel"><div class="big">${C[i]} الفريق ${i+1}</div><div>${t.map(p=>`<span class="chip">${esc(p)}</span>`).join('')||'<span class="muted">فاضي</span>'}</div></div>`).join('')}<button class="btn" id="r">وزّع تاني 🔀</button>`;
    wireStp(el,cfg,{k:[2,Math.min(6,players().length)]},draw);$('#r').onclick=draw;beep(600,.1)};draw();
}));

/* حرب الكروت */
add('war','حرب الكروت','⚔️','ألعاب حظ','حرب الكروت: الكارت الأعلى يكسب، ولو تعادلتوا بتحطوا 3 كروت في النص وتكشفوا كارت تاني — اللي كروته تخلص يخسر',el=>{
  const ok=alive();
  const SU=['♠','♥','♦','♣'],RED=[0,1,1,0];
  const NM=v=>({11:'J',12:'Q',13:'K',14:'A'}[v]||String(v));
  let my=[],ai=[],pot=[],round=0,over=false,last=null,msg='',wars=0,streak=0,maxStreak=0;
  let bestS=store.get('warbest',0)||0;
  const bestInit=bestS;
  const card=(c,cls)=>{
    if(!c)return `<div style="width:62px;height:88px;border-radius:10px;border:2px dashed #ffffff2e;display:inline-block"></div>`;
    return `<div class="${cls||''}" style="width:62px;height:88px;border-radius:10px;background:#fff;border:2px solid #e2e2e2;box-shadow:0 4px 10px #00000055;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;color:${RED[c.s]?'#d6204a':'#14161f'};font-weight:800"><div style="font-size:19px;line-height:1.05">${NM(c.v)}</div><div style="font-size:25px;line-height:1.1">${SU[c.s]}</div></div>`};
  const paint=()=>{
    const b=$('#wabox');if(!b)return;
    if(over){
      const win=my.length>ai.length;
      b.innerHTML=`<div class="panel pop" style="text-align:center;padding:12px 8px"><div class="big ${win?'good':'bad'}" style="font-size:22px">${win?'كسبت الحرب':'الموبايل كسب'}</div>`
       +`<div class="muted" style="margin-top:4px">${win?'كروتك':'كروت الموبايل'}: ${win?my.length:ai.length} بعد ${round} جولة</div>`
       +`<div class="row" style="justify-content:space-around;margin-top:8px;font-size:13px;flex-wrap:wrap;gap:6px"><span>أطول سلسلة <b>${maxStreak}</b></span><span>حروب <b>${wars}</b></span><span>أحسن سلسلة <b>${bestS}</b></span></div>`
       +(win&&maxStreak>bestInit?'<div class="good" style="margin-top:6px">رقم قياسي جديد</div>':'')
       +`<div class="row" style="justify-content:center;margin-top:10px"><button class="btn" id="waAgain">العب تاني</button></div></div>`;
      const g=$('#waAgain');if(g)g.onclick=()=>openGame('war');
      return;
    }
    b.innerHTML=`<div class="panel row" style="justify-content:space-around;padding:7px 4px;font-size:12px;flex-wrap:nowrap"><span>كروتك <b class="gold" style="font-size:15px">${my.length}</b></span><span>جولة <b class="gold" style="font-size:15px">${round}</b></span><span>الموبايل <b class="gold" style="font-size:15px">${ai.length}</b></span><span>أحسن سلسلة <b class="gold" style="font-size:15px">${bestS}</b></span></div>`
     +`<div class="panel" style="padding:8px 6px;margin-top:6px"><div style="display:flex;flex-wrap:nowrap;direction:rtl;justify-content:space-between;align-items:flex-start;gap:6px">`
     +`<div style="text-align:center;width:42%"><div class="muted" style="font-size:12px;margin-bottom:4px">إنت</div>${card(last&&last.a,'pop')}</div>`
     +`<div style="text-align:center;width:16%;padding-top:28px"><div style="font-size:15px;color:#ffd54f;font-weight:800">${pot.length||''}</div><div class="muted" style="font-size:10px">${pot.length?'في النص':''}</div></div>`
     +`<div style="text-align:center;width:42%"><div class="muted" style="font-size:12px;margin-bottom:4px">الموبايل</div>${card(last&&last.b,'pop')}</div>`
     +`</div><div style="text-align:center;font-size:14px;margin-top:8px;min-height:20px">${msg||'دوس اسحب كارت'}</div></div>`
     +`<button class="btn" id="waPull" style="margin-top:8px">اسحب كارت</button>`;
    const p=$('#waPull');if(p)p.onclick=pull;
  };
  const fin=()=>{
    over=true;
    const win=my.length>ai.length;
    if(win&&maxStreak>bestS){bestS=maxStreak;store.set('warbest',bestS)}
    paint();beep(win?880:240,.25);
  };
  const pull=()=>{
    if(over)return;
    if(!my.length||!ai.length)return fin();
    const war=pot.length>0;
    if(war){
      if(my.length<4||ai.length<4){msg='مش معاك كروت كفاية للحرب';return fin()}
      for(let i=0;i<3;i++){pot.push(my.shift());pot.push(ai.shift())}
    }
    const a=my.shift(),b=ai.shift();round++;last={a:a,b:b};
    if(a.v>b.v){
      my.push(a,b);
      if(war){my.push.apply(my,pot);pot=[];msg='كسبت الحرب!';beep(950,.14)}
      else{msg='كسبت الجولة';beep(760,.07)}
      streak++;if(streak>maxStreak)maxStreak=streak;
    }else if(a.v<b.v){
      ai.push(a,b);
      if(war){ai.push.apply(ai,pot);pot=[];msg='الموبايل كسب الحرب';beep(230,.14)}
      else{msg='الموبايل كسب';beep(300,.07)}
      streak=0;
    }else{
      pot.push(a,b);wars++;streak=0;msg='حرب! 3 كروت في النص';beep(520,.1);buzz(40);
    }
    if(!my.length||!ai.length)return fin();
    paint();
  };
  const deal=()=>{
    const d=shuffle(Array.from({length:52},(_,i)=>({v:2+i%13,s:Math.floor(i/13)})));
    my=d.slice(0,26);ai=d.slice(26);pot=[];round=0;over=false;last=null;msg='';wars=0;streak=0;maxStreak=0;
    paint();
  };
  el.innerHTML=`<div id="wabox"></div>`;
  window.__war=()=>({my:()=>my.length,ai:()=>ai.length,round:()=>round,pot:()=>pot.length,over:()=>over,msg:()=>msg,wars:()=>wars,
    streak:()=>streak,maxStreak:()=>maxStreak,bestS:()=>bestS,bestInit:()=>bestInit,pull:pull,deal:deal,
    last:()=>last?{a:last.a.v,b:last.b.v,as:last.a.s,bs:last.b.s}:null,
    setDecks:(m,a)=>{my=m.slice();ai=a.slice();pot=[];round=0;over=false;last=null;msg='';wars=0;streak=0;maxStreak=0;paint()},
    box:()=>$('#wabox')});
  deal();
});

/* بونج */
add('pong','بونج','🏓','ألعاب أركيد','أول واحد يوصل 5 يكسب',el=>{
  const LV=[0,1,2].includes(store.get('pgLv',1))?store.get('pgLv',1):1;const BASE=[1.5,2.2,3][LV],CAP=[2.4,3.2,4.2][LV],ERR=[1.4,.9,.35][LV];
  el.innerHTML=`<div class="row" dir="ltr" style="justify-content:center;gap:6px;margin-bottom:6px">${['سهل','عادي','صعب'].map((n,k)=>`<button class="tab ${k===LV?'on':''}" data-lv="${k}">${n}</button>`).join('')}</div><div class="panel row" style="justify-content:space-around"><span>إنت <b class="gold big" id="a">0</b></span><span>الموبايل <b class="gold big" id="b">0</b></span><span>فوزك <b class="gold" id="pw">${store.get('pgw'+LV,0)}</b></span></div><div class="row"><canvas id="cv" width="300" height="420" style="width:100%;max-width:320px;display:block;margin:0 auto;border-radius:14px;touch-action:none;box-shadow:0 8px 22px #00000066"></canvas></div><p class="muted" style="text-align:center">اسحب إصبعك يمين وشمال</p>`;
  const cv=$('#cv'),c=cv.getContext('2d');let aerr=0,asp=BASE,px=150,ax=150,bx=150,by=210,vx=2.4,vy=3.2,me=0,pc=0,over=false,trail=[],parts=[],shk=0,pop=[],hitT=0;const PW=60,W=300,H=420;
  const ok=alive();
  const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const spark=(x,y,n,col)=>{for(let i=0;i<n;i++){const a=Math.random()*6.28,s=1+Math.random()*2.4;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:16+Math.random()*8,l0:24,r:1.2+Math.random()*1.6,c:col})}};
  const mv=e=>{const r=cv.getBoundingClientRect();px=Math.max(PW/2,Math.min(300-PW/2,(e.clientX-r.left)*300/r.width))};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();mv(e);if(over)openGame('pong')});cv.addEventListener('pointermove',e=>{e.preventDefault();mv(e)});
  listen(document,'keydown',e=>{if(e.key==='ArrowLeft')px=Math.max(PW/2,px-25);if(e.key==='ArrowRight')px=Math.min(300-PW/2,px+25)});
  const reset=d=>{bx=150;by=210;vx=(Math.random()<.5?-1:1)*2.4;vy=3.2*d;trail=[]};
  const draw=()=>{const t=performance.now();
    c.setTransform(1,0,0,1,0,0);
    const bg=c.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#132a4a');bg.addColorStop(.5,'#0c1b33');bg.addColorStop(1,'#08111f');
    c.fillStyle=bg;c.fillRect(0,0,W,H);
    c.save();
    if(shk>0){c.translate((Math.random()-.5)*shk,(Math.random()-.5)*shk);shk*=.85;if(shk<.5)shk=0}
    c.fillStyle='#ffffff10';c.fillRect(0,0,6,H);c.fillRect(W-6,0,6,H);
    c.strokeStyle='#ffffff30';c.lineWidth=2;c.setLineDash([9,9]);
    c.beginPath();c.moveTo(0,H/2);c.lineTo(W,H/2);c.stroke();c.setLineDash([]);
    c.strokeStyle='#ffffff18';c.lineWidth=1.5;c.beginPath();c.arc(W/2,H/2,44,0,7);c.stroke();
    trail.forEach((p,i)=>{const a=(i+1)/trail.length*.30;c.fillStyle='rgba(180,235,255,'+a.toFixed(2)+')';c.beginPath();c.arc(p[0],p[1],7*(i+1)/trail.length,0,7);c.fill()});
    c.save();c.shadowColor='#ff6d00';c.shadowBlur=12;
    const ag=c.createLinearGradient(ax-PW/2,14,ax+PW/2,24);
    ag.addColorStop(0,'#ffab40');ag.addColorStop(.5,'#ff6d00');ag.addColorStop(1,'#bf360c');
    c.fillStyle=ag;rr(ax-PW/2,14,PW,10,5);c.fill();c.restore();
    c.fillStyle='#ffffff55';rr(ax-PW/2+5,16,PW-10,2.6,1.3);c.fill();
    c.save();c.shadowColor='#ffd54a';c.shadowBlur=14;
    const pg2=c.createLinearGradient(px-PW/2,396,px+PW/2,406);
    pg2.addColorStop(0,'#fff59d');pg2.addColorStop(.5,'#ffd54a');pg2.addColorStop(1,'#f9a825');
    c.fillStyle=pg2;rr(px-PW/2,396,PW,10,5);c.fill();c.restore();
    c.fillStyle='#ffffff66';rr(px-PW/2+5,398,PW-10,2.6,1.3);c.fill();
    const bs=1+hitT*.5;
    c.save();c.shadowColor='#9fe8ff';c.shadowBlur=18;
    const bgr=c.createRadialGradient(bx-2,by-2,.6,bx,by,8);
    bgr.addColorStop(0,'#ffffff');bgr.addColorStop(.55,'#e1f5fe');bgr.addColorStop(1,'#4fc3f7');
    c.fillStyle=bgr;c.beginPath();c.arc(bx,by,7*bs,0,7);c.fill();c.restore();
    for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.x+=q.vx;q.y+=q.vy;q.vx*=.97;q.vy*=.97;q.l--;if(q.l<=0){parts.splice(i,1);continue}
      c.globalAlpha=Math.max(0,q.l/q.l0);c.fillStyle=q.c;c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill();c.globalAlpha=1}
    for(let i=pop.length-1;i>=0;i--){const q=pop[i];q.y+=q.vy;q.vy*=.96;q.l--;if(q.l<=0){pop.splice(i,1);continue}
      c.globalAlpha=Math.min(1,q.l/14);c.fillStyle=q.col;c.font='bold 26px sans-serif';c.textAlign='center';c.fillText(q.txt,q.x,q.y);c.globalAlpha=1}
    if(over){
      c.fillStyle='rgba(4,8,16,.76)';rr(36,150,228,116,18);c.fill();
      c.strokeStyle='#ffffff33';c.lineWidth=1.5;c.stroke();
      c.textAlign='center';c.fillStyle=me>pc?'#ffd54a':'#ff8a80';c.font='bold 23px sans-serif';
      c.fillText(me>pc?'كسبت! 🏆':'خسرت 😅',150,192);
      c.fillStyle='#e3f2fd';c.font='bold 16px sans-serif';c.fillText(me+' - '+pc,150,222);
      c.fillStyle='#90caf9';c.font='13px sans-serif';c.fillText('اضغط عشان تلعب تاني',150,248);
    }
    c.restore()};
  every(16,()=>{if(!ok())return;const t=performance.now();hitT*=.88;if(hitT<.02)hitT=0;
    if(!over){bx+=vx;by+=vy;if(bx<8||bx>292){vx=-vx;shk=Math.max(shk,3);spark(bx,by,3,'#b3e5fc')}{const tg=vy<0?bx+aerr:150;ax+=Math.max(-asp,Math.min(asp,tg-ax));ax=Math.max(PW/2,Math.min(300-PW/2,ax))}
    if(vy>0&&by>392&&by<406&&Math.abs(bx-px)<PW/2+6){vy=-Math.min(7.5,Math.abs(vy)*1.05);vx=Math.max(-5,Math.min(5,vx+(bx-px)/10));aerr=(Math.random()-.5)*(PW*ERR);asp=Math.min(CAP,asp+.1);beep(500,.04);hitT=1;shk=6;spark(bx,398,7,'#ffe082')}
    if(vy<0&&by<28&&by>14&&Math.abs(bx-ax)<PW/2+6){vy=-vy*1.03;beep(400,.04);hitT=1;spark(bx,22,5,'#ffab40')}
    if(by>430){pc++;asp=BASE;$('#b').textContent=pc;reset(-1);beep(200,.2);shk=8;pop.push({x:150,y:230,txt:'+1',vy:-1.2,l:26,col:'#ff8a80'})}
    if(by<-10){me++;$('#a').textContent=me;reset(1);beep(900,.2);shk=8;pop.push({x:150,y:230,txt:'+1',vy:-1.2,l:26,col:'#ffd54a'})}
    if((me>=5||pc>=5)&&!over){over=true;if(me>pc)store.set('pgw'+LV,store.get('pgw'+LV,0)+1)}}
    trail.push([bx,by]);if(trail.length>9)trail.shift();
    draw()});
  $$('.tab[data-lv]').forEach(b=>b.onclick=()=>{store.set('pgLv',+b.dataset.lv);openGame('pong')});
  window.__pg=()=>({LV,BASE,CAP,ERR,over:()=>over,me:()=>me,pc:()=>pc,bx:()=>bx,by:()=>by,setpx:v=>{px=v},parts:()=>parts.length});
});
