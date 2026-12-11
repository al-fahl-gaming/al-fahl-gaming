/* ===== همزة قطع ولا وصل ===== */
add('hamza','همزة قطع ولا وصل','ء','ألعاب كلمات','كلمة بتظهرلك — قرّر همزتها قطع (أ) ولا وصل (ا) واعرف السبب بعد كل إجابة',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const BANK=[
    {w:'أحمد',h:'أ',why:'اسم علم، وهمزة الأسماء قطع.'},
    {w:'إبراهيم',h:'أ',why:'اسم علم، وهمزة الأسماء قطع.'},
    {w:'أسد',h:'أ',why:'اسم، وهمزة الأسماء قطع.'},
    {w:'أرض',h:'أ',why:'اسم، فـهمزتها قطع.'},
    {w:'أب',h:'أ',why:'اسم، وهمزته قطع.'},
    {w:'أم',h:'أ',why:'اسم، وهمزتها قطع.'},
    {w:'أخ',h:'أ',why:'اسم، وهمزته قطع.'},
    {w:'أخت',h:'أ',why:'اسم، وهمزتها قطع.'},
    {w:'إنسان',h:'أ',why:'اسم، فـهمزته قطع.'},
    {w:'أستاذ',h:'أ',why:'اسم، وهمزته قطع.'},
    {w:'أرنب',h:'أ',why:'اسم، وهمزته قطع.'},
    {w:'إبرة',h:'أ',why:'اسم، فـهمزتها قطع.'},
    {w:'أمل',h:'أ',why:'اسم، وهمزته قطع.'},
    {w:'إنجاز',h:'أ',why:'مصدر فعل رباعي (أنجز)، فـهمزته قطع.'},
    {w:'إعلان',h:'أ',why:'مصدر فعل رباعي (أعلن)، فـهمزته قطع.'},
    {w:'إكرام',h:'أ',why:'مصدر فعل رباعي (أكرم)، فـهمزته قطع.'},
    {w:'إسلام',h:'أ',why:'مصدر فعل رباعي (أسلم)، فـهمزته قطع.'},
    {w:'إلى',h:'أ',why:'حرف، وهمزة الحروف قطع.'},
    {w:'أو',h:'أ',why:'حرف، وهمزته قطع.'},
    {w:'إنّ',h:'أ',why:'حرف، وهمزته قطع.'},
    {w:'أنا',h:'أ',why:'ضمير، وهمزته قطع.'},
    {w:'أنت',h:'أ',why:'ضمير، وهمزته قطع.'},
    {w:'أمس',h:'أ',why:'اسم، وهمزته قطع.'},
    {w:'أذن',h:'أ',why:'اسم، وهمزتها قطع.'},
    {w:'استقبال',h:'ا',why:'مصدر فعل خماسي (استقبل)، فـهمزته وصل.'},
    {w:'اجتماع',h:'ا',why:'مصدر فعل خماسي (اجتمع)، فـهمزته وصل.'},
    {w:'انتصار',h:'ا',why:'مصدر فعل خماسي (انتصر)، فـهمزته وصل.'},
    {w:'احترام',h:'ا',why:'مصدر فعل خماسي (احترم)، فـهمزته وصل.'},
    {w:'امتحان',h:'ا',why:'مصدر فعل خماسي (امتحن)، فـهمزته وصل.'},
    {w:'ابتسامة',h:'ا',why:'مصدر فعل خماسي (ابتسم)، فـهمزته وصل.'},
    {w:'اكتشاف',h:'ا',why:'مصدر فعل خماسي (اكتشف)، فـهمزته وصل.'},
    {w:'ارتفاع',h:'ا',why:'مصدر فعل خماسي (ارتفع)، فـهمزته وصل.'},
    {w:'ازدحام',h:'ا',why:'مصدر فعل خماسي (ازدحم)، فـهمزته وصل.'},
    {w:'اتحاد',h:'ا',why:'مصدر فعل خماسي (اتحد)، فـهمزته وصل.'},
    {w:'انطلاق',h:'ا',why:'مصدر فعل خماسي (انطلق)، فـهمزته وصل.'},
    {w:'اشتراك',h:'ا',why:'مصدر فعل خماسي (اشترك)، فـهمزته وصل.'},
    {w:'اعتراف',h:'ا',why:'مصدر فعل خماسي (اعترف)، فـهمزته وصل.'},
    {w:'اسم',h:'ا',why:'من الأسماء المخصوصة اللي همزتها وصل.'},
    {w:'ابن',h:'ا',why:'من الأسماء المخصوصة اللي همزتها وصل.'},
    {w:'امرأة',h:'ا',why:'من الأسماء المخصوصة اللي همزتها وصل.'},
    {w:'اثنان',h:'ا',why:'من الأسماء المخصوصة اللي همزتها وصل.'},
    {w:'اكتب',h:'ا',why:'أمر الفعل الثلاثي، وهمزته وصل.'},
    {w:'اجلس',h:'ا',why:'أمر الفعل الثلاثي، وهمزته وصل.'},
    {w:'افتح',h:'ا',why:'أمر الفعل الثلاثي، وهمزته وصل.'}
  ];
  const ROUNDS=12,TL=9;
  let qs=[],qi=0,lives=3,score=0,streak=0,correct=0,left=TL,over=false,locked=false,chosen=null,tick=null,best=store.get('hamzabest',0);

  const shuffle=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=b[i];b[i]=b[j];b[j]=t}return b};
  const hearts=()=>'❤️'.repeat(Math.max(0,lives))+'🖤'.repeat(Math.max(0,3-lives));
  const name=h=>h==='أ'?'قطع (أ)':'وصل (ا)';

  const hud=()=>{
    const s=$('#hzS');if(s)s.textContent=ar(score);
    const l=$('#hzL');if(l)l.textContent=hearts();
    const b=$('#hzB');if(b)b.textContent=ar(best);
  };

  const feedback=(ok,head,why)=>{
    const f=$('#hzF');if(!f)return;
    const col=ok?'#66bb6a':'#ef5350';
    f.innerHTML='<div class="panel pop" style="text-align:center;padding:10px 12px;border-color:'+col+'"><div class="big" style="font-size:17px;color:'+col+'">'+head+'</div>'+
      '<div class="muted" style="font-size:12.5px;margin-top:4px;line-height:1.6">'+why+'</div></div>'+
      '<button class="btn" id="hzNext" style="margin-top:8px">'+((qi+1>=ROUNDS||lives<=0)?'النتيجة':'التالي')+'</button>';
    $('#hzNext').onclick=()=>{if(lives<=0||qi+1>=ROUNDS)finish();else{qi++;render()}};
  };

  const pick=(h)=>{
    if(locked||over)return;
    locked=true;chosen=h;
    const q=qs[qi],ok=h===q.h;
    document.querySelectorAll('.hzb').forEach(b=>{
      b.disabled=true;
      if(b.dataset.h===q.h){b.style.background='#1f7a3f';b.style.color='#fff';b.style.borderColor='#66bb6a'}
      else if(h&&b.dataset.h===h){b.style.background='#7a1f1f';b.style.color='#fff';b.style.borderColor='#ef5350'}
      else{b.style.opacity='.45'}
    });
    if(ok){
      const bonus=Math.ceil(left),chain=streak>=2?5:0;
      streak++;correct++;score+=10+bonus+chain;
      try{beep(760,.08);setTimeout(()=>beep(980,.09),90)}catch(e){}
      feedback(true,'صح! +'+ar(10+bonus+chain)+(chain?' (سلسلة +٥)':''),'«'+q.w+'» — همزة '+name(q.h)+'. '+q.why);
    }else{
      streak=0;lives--;try{beep(200,.2)}catch(e){}
      feedback(false,(h?'غلط':'الوقت خلص')+' — الصح '+name(q.h),'«'+q.w+'» — همزة '+name(q.h)+'. '+q.why);
    }
    hud();
  };

  const render=()=>{
    over=false;locked=false;chosen=null;left=TL;
    const q=qs[qi];
    el.innerHTML='<div class="panel row" style="justify-content:space-around;gap:6px;padding:8px 10px"><span>نقاط <b class="gold" id="hzS">'+ar(score)+'</b></span><span>أرواح <b id="hzL">'+hearts()+'</b></span><span>الأفضل <b class="gold" id="hzB">'+ar(best)+'</b></span></div>'+
      '<div class="panel" style="text-align:center;padding:14px 12px 12px"><div class="muted" style="font-size:11.5px">سؤال '+ar(qi+1)+' من '+ar(ROUNDS)+'</div>'+
      '<div class="big" style="font-size:34px;line-height:1.5;margin:8px 0 4px">'+q.w+'</div>'+
      '<div class="muted" style="font-size:12.5px">همزة الكلمة دي قطع (أ) ولا وصل (ا)؟</div>'+
      '<div style="height:6px;background:#ffffff22;border-radius:4px;margin-top:12px;overflow:hidden"><div id="hzBar" style="height:6px;width:100%;background:linear-gradient(90deg,#ffd54a,#ff9800);border-radius:4px"></div></div></div>'+
      '<div style="display:flex;gap:9px;justify-content:center;width:min(94vw,340px);margin:0 auto">'+
        '<button class="btn hzb" data-h="أ" style="flex:1;padding:16px 0;font-size:19px;font-weight:800;margin:0">قطع (أ)</button>'+
        '<button class="btn hzb" data-h="ا" style="flex:1;padding:16px 0;font-size:19px;font-weight:800;margin:0">وصل (ا)</button></div>'+
      '<div id="hzF" style="min-height:70px;margin-top:10px"></div>'+
      '<p class="muted" style="text-align:center;font-size:11.5px;margin:8px 0 0;line-height:1.7">قطع: الأسماء عامة والحروف والضمائر ومصادر الرباعي · وصل: «ال» واسم وابن وامرأة واثنان وأمر الثلاثي ومصادر الخماسي والسداسي.</p>';
    document.querySelectorAll('.hzb').forEach(b=>b.onclick=()=>pick(b.dataset.h));
    hud();
    if(tick){tick();tick=null}
    tick=every(100,()=>{
      if(locked||over)return;
      left=Math.max(0,left-0.1);
      const bar=$('#hzBar');if(bar)bar.style.width=(left/TL*100)+'%';
      if(left<=0)pick(null);
    });
  };

  const finish=()=>{
    over=true;if(tick){tick();tick=null}
    best=Math.max(best,score);store.set('hamzabest',best);
    try{beep(300,.12);setTimeout(()=>beep(620,.14),120)}catch(e){}
    el.innerHTML='<div class="panel pop" style="text-align:center;padding:16px 12px"><div class="big" style="font-size:22px">خلصت الجولة</div>'+
      '<div style="font-size:16px;margin-top:8px">نقاطك <b class="gold" style="font-size:22px">'+ar(score)+'</b></div>'+
      '<div class="muted" style="margin-top:6px">صح '+ar(correct)+' من '+ar(ROUNDS)+' · أحسن نتيجة '+ar(best)+'</div>'+
      '<div class="muted" style="margin-top:8px;font-size:12.5px;line-height:1.7">افتكر: همزة الوصل بتسقط لما توصل الكلام، وهمزة القطع بتتلفظ دايماً.</div></div>'+
      '<button class="btn" id="hzAgain" style="margin-top:10px">العب تاني</button>';
    $('#hzAgain').onclick=start;
  };

  const start=()=>{qs=shuffle(BANK).slice(0,Math.min(ROUNDS,BANK.length));qi=0;lives=3;score=0;streak=0;correct=0;best=store.get('hamzabest',0);render()};
  window.__hz=()=>({bank:BANK.length,rounds:ROUNDS,qiNow:()=>qi,livesNow:()=>lives,scoreNow:()=>score,correctNow:()=>correct,overNow:()=>over,markNow:()=>qs[qi]&&qs[qi].h,wordNow:()=>qs[qi]&&qs[qi].w,pick,next:()=>{const b=$('#hzNext');if(b)b.click()}});
  start();
});
