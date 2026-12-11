/* ===== علامات الترقيم ===== */
add('punct','علامات الترقيم','؟','ألعاب كلمات','جملة ناقصة علامة — اختار العلامة الصح',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const MARKS=['؟','!','.','،',':'];
  const LAB={'؟':'استفهام','!':'تعجب','.':'نقطة','،':'فاصلة',':':'نقطتان'};
  const BANK=[
    {a:'ذهبت إلى المدرسة في الصباح',b:'',m:'.',why:'الجملة خبرية، فبتقف بنقطة.'},
    {a:'القاهرة عاصمة مصر',b:'',m:'.',why:'خبر تام، فالنقطة في الآخر.'},
    {a:'أحب قراءة القصص قبل النوم',b:'',m:'.',why:'جملة خبرية، تنتهي بنقطة.'},
    {a:'الماء يغلي عند مئة درجة',b:'',m:'.',why:'معلومة كاملة، تنتهي بنقطة.'},
    {a:'وصل القطار في موعده',b:'',m:'.',why:'خبر تام، تنتهي بنقطة.'},
    {a:'الكتاب على الطاولة',b:'',m:'.',why:'جملة اسمية خبرية، تنتهي بنقطة.'},
    {a:'السماء صافية اليوم',b:'',m:'.',why:'خبر، فالنقطة في الآخر.'},
    {a:'متى يبدأ الدرس',b:'',m:'؟',why:'«متى» أداة استفهام، فتحتاج علامة استفهام.'},
    {a:'هل تحب الشاي بالنعناع',b:'',m:'؟',why:'سؤال بـ«هل»، بينتهي بعلامة استفهام.'},
    {a:'كم عمرك',b:'',m:'؟',why:'سؤال عن العمر، فعلامة استفهام.'},
    {a:'أين وضعت مفاتيحي',b:'',m:'؟',why:'«أين» سؤال عن المكان.'},
    {a:'لماذا تأخرت اليوم',b:'',m:'؟',why:'«لماذا» سؤال عن السبب.'},
    {a:'من كتب هذا الخطاب',b:'',m:'؟',why:'«من» سؤال عن الشخص.'},
    {a:'هل أنهيت واجبك',b:'',m:'؟',why:'سؤال، فعلامة استفهام.'},
    {a:'أي الكتب تحب',b:'',m:'؟',why:'سؤال عن الاختيار.'},
    {a:'ما أجمل هذه الحديقة',b:'',m:'!',why:'تعجّب وإعجاب، فعلامة تعجب.'},
    {a:'يا لروعة المشهد',b:'',m:'!',why:'أسلوب تعجّب.'},
    {a:'احترس من السيارة',b:'',m:'!',why:'تحذير بحزم، فعلامة تعجب.'},
    {a:'ما أسرع القطار',b:'',m:'!',why:'تعجّب من السرعة.'},
    {a:'يا فرحتي بالنجاح',b:'',m:'!',why:'فرح شديد، فعلامة تعجب.'},
    {a:'ما أحلى صوت العصفور',b:'',m:'!',why:'إعجاب، فعلامة تعجب.'},
    {a:'اشتريت تفاحًا',b:' وموزًا وعنبًا.',m:'،',why:'الفاصلة بتفصل بين المعطوفات.'},
    {a:'قرأت الدرس',b:' ثم حللت التمارين.',m:'،',why:'الفاصلة بين جملتين مترابطتين.'},
    {a:'يا أحمد',b:' تعال هنا.',m:'،',why:'الفاصلة بعد النداء.'},
    {a:'في الصباح الباكر',b:' خرج الفلاحون إلى الحقل.',m:'،',why:'الفاصلة بعد الظرف في أول الجملة.'},
    {a:'أحب الفواكه',b:' مثل التفاح والموز والعنب.',m:'،',why:'الفاصلة قبل التوضيح.'},
    {a:'قال المعلم',b:' ابدأوا القراءة.',m:':',why:'النقطتان قبل الكلام المنقول.'},
    {a:'قالت أمي',b:' تناول فطورك.',m:':',why:'النقطتان قبل القول.'},
    {a:'عندي ثلاثة أهداف',b:' النجاح والصحة والسعادة.',m:':',why:'النقطتان قبل التفصيل.'},
    {a:'قال الشاعر',b:' العلم يرفع بيتًا لا عماد له.',m:':',why:'النقطتان قبل الاقتباس.'},
    {a:'الدرس ثلاثة أجزاء',b:' مقدمة وشرح وتمارين.',m:':',why:'النقطتان قبل التقسيم.'}
  ];
  const ROUNDS=14,TL=12;
  let qs=[],qi=0,lives=3,score=0,streak=0,correct=0,left=TL,over=false,locked=false,chosen=null,tick=null,best=store.get('punctbest',0);

  const shuffle=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=b[i];b[i]=b[j];b[j]=t}return b};
  const hearts=()=>'❤️'.repeat(Math.max(0,lives))+'🖤'.repeat(Math.max(0,3-lives));

  const hud=()=>{
    const s=$('#pnS2');if(s)s.textContent=ar(score);
    const l=$('#pnL');if(l)l.textContent=hearts();
    const b=$('#pnB2');if(b)b.textContent=ar(best);
  };

  const render=()=>{
    over=false;locked=false;chosen=null;left=TL;
    const q=qs[qi];
    el.innerHTML='<div class="panel row" style="justify-content:space-around;gap:6px;padding:8px 10px"><span>نقاط <b class="gold" id="pnS2">'+ar(score)+'</b></span><span>أرواح <b id="pnL">'+hearts()+'</b></span><span>الأفضل <b class="gold" id="pnB2">'+ar(best)+'</b></span></div>'+
      '<div class="panel" style="text-align:center;padding:12px 12px 10px"><div class="muted" style="font-size:11.5px">سؤال '+ar(qi+1)+' من '+ar(ROUNDS)+'</div>'+
      '<div id="pnSent" class="big" style="font-size:19px;line-height:2;margin-top:6px">'+q.a+'<span id="pnBlank" style="display:inline-block;min-width:30px;border-bottom:2px dashed #ffd54a;color:#ffd54a"> </span>'+(q.b||'')+'</div>'+
      '<div style="height:6px;background:#ffffff22;border-radius:4px;margin-top:12px;overflow:hidden"><div id="pnBar" style="height:6px;width:100%;background:linear-gradient(90deg,#ffd54a,#ff9800);border-radius:4px"></div></div></div>'+
      '<div id="pnTiles" style="display:flex;gap:7px;justify-content:center;width:min(94vw,360px);margin:0 auto;flex-wrap:nowrap">'+
      MARKS.map(m=>'<button class="btn pnm" data-m="'+m+'" style="flex:1;padding:11px 0 9px;margin:0;display:flex;flex-direction:column;gap:2px;align-items:center;justify-content:center"><span style="font-size:22px;font-weight:700;line-height:1.15">'+m+'</span><span style="font-size:10px;opacity:.85;font-weight:400">'+LAB[m]+'</span></button>').join('')+
      '</div><div id="pnF" style="min-height:70px;margin-top:10px"></div>'+
      '<p class="muted" style="text-align:center;font-size:11.5px;margin:10px 0 0;line-height:1.7">لو الوقت خلص بتخسر روح زي الإجابة الغلط — والعلامة الصح بتظهر في مكانها مع سبب بسيط.</p>';
    $('#pnTiles').querySelectorAll('.pnm').forEach(b=>b.onclick=()=>pick(b.dataset.m));
    hud();
    if(tick){tick();tick=null}
    tick=every(100,()=>{
      if(locked||over)return;
      left=Math.max(0,left-0.1);
      const bar=$('#pnBar');if(bar)bar.style.width=(left/TL*100)+'%';
      if(left<=0)pick(null);
    });
  };

  const feedback=(ok,head,why)=>{
    const f=$('#pnF');if(!f)return;
    const col=ok?'#66bb6a':'#ef5350';
    f.innerHTML='<div class="panel pop" style="text-align:center;padding:10px 12px;border-color:'+col+'"><div class="big" style="font-size:17px;color:'+col+'">'+head+'</div>'+
      '<div class="muted" style="font-size:12.5px;margin-top:4px;line-height:1.6">'+why+'</div></div>'+
      '<button class="btn" id="pnNext" style="margin-top:8px">'+((qi+1>=ROUNDS||lives<=0)?'النتيجة':'التالي')+'</button>';
    $('#pnNext').onclick=()=>{if(lives<=0||qi+1>=ROUNDS)finish();else{qi++;render()}};
  };

  const pick=(m)=>{
    if(locked||over)return;
    locked=true;chosen=m;
    const q=qs[qi],ok=m===q.m;
    const bl=$('#pnBlank');
    if(bl){bl.textContent=q.m;bl.style.color='#66bb6a';bl.style.borderBottomColor='#66bb6a';bl.style.fontWeight='700'}
    const tw=$('#pnTiles');
    if(tw)tw.querySelectorAll('.pnm').forEach(b=>{
      b.disabled=true;
      if(b.dataset.m===q.m){b.style.background='#1f7a3f';b.style.color='#fff';b.style.borderColor='#66bb6a'}
      else if(m&&b.dataset.m===m){b.style.background='#7a1f1f';b.style.color='#fff';b.style.borderColor='#ef5350'}
      else{b.style.opacity='.45'}
    });
    if(ok){
      const bonus=Math.ceil(left),chain=streak>=2?5:0;
      streak++;correct++;score+=10+bonus+chain;
      try{beep(760,.08);setTimeout(()=>beep(980,.09),90)}catch(e){}
      feedback(true,'صح! +'+ar(10+bonus+chain)+(chain?' (سلسلة +٥)':''),q.why);
    }else{
      streak=0;lives--;try{beep(200,.2)}catch(e){}
      feedback(false,(m?'غلط':'الوقت خلص')+' — الصح «'+q.m+'»',q.why);
    }
    hud();
  };

  const finish=()=>{
    over=true;if(tick){tick();tick=null}
    best=Math.max(best,score);store.set('punctbest',best);
    try{beep(300,.12);setTimeout(()=>beep(620,.14),120)}catch(e){}
    el.innerHTML='<div class="panel pop" style="text-align:center;padding:16px 12px"><div class="big" style="font-size:22px">خلصت الجولة</div>'+
      '<div style="font-size:16px;margin-top:8px">نقاطك <b class="gold" style="font-size:22px">'+ar(score)+'</b></div>'+
      '<div class="muted" style="margin-top:6px">صح '+ar(correct)+' من '+ar(ROUNDS)+' · أحسن نتيجة '+ar(best)+'</div>'+
      '<div class="muted" style="margin-top:8px;font-size:12.5px;line-height:1.7">قاعدة سريعة: النقطة للخبر · الاستفهام للسؤال · التعجب للانفعال · الفاصلة بتفصل · والنقطتين قبل الكلام المنقول أو التفصيل.</div></div>'+
      '<button class="btn" id="pnAgain" style="margin-top:10px">العب تاني</button>';
    $('#pnAgain').onclick=start;
  };

  const start=()=>{qs=shuffle(BANK).slice(0,Math.min(ROUNDS,BANK.length));qi=0;lives=3;score=0;streak=0;correct=0;best=store.get('punctbest',0);render()};
  window.__pn=()=>({qi,lives,score,correct,over,left,chosen,mark:qs[qi]&&qs[qi].m,bank:BANK.length,rounds:ROUNDS,scoreNow:()=>score,livesNow:()=>lives,correctNow:()=>correct,overNow:()=>over,markNow:()=>qs[qi]&&qs[qi].m,pick,next:()=>{const b=$('#pnNext');if(b)b.click()}});
  start();
});
