/* ===== الإملاء ===== */
add('spelling','الإملاء','✍️','ألعاب معلومات','اختار الحرف الصح اللي يكمّل الكلمة. ١٠ كلمات في الجولة، وكل كلمة ليها قاعدة صغيرة تتعلمها (بنك ٥٠ كلمة)',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const KEY='fg_spelling_best';
  const BANK=[
    {b:'مدرس',a:'',o:['ة','ه'],k:'ة',w:'مدرسة',n:'التاء المربوطة (ة) في آخر الكلمة: مدرسة، مكتبة، حديقة'},
    {b:'مكتب',a:'',o:['ة','ه'],k:'ة',w:'مكتبة',n:'التاء المربوطة (ة) بتتقفل بـ(ه) لو الكلمة اتكملت'},
    {b:'حديق',a:'',o:['ة','ه'],k:'ة',w:'حديقة',n:'التاء المربوطة (ة) مش الهاء (ه)'},
    {b:'كلي',a:'',o:['ة','ه'],k:'ة',w:'كلية',n:'التاء المربوطة (ة) في الآخر'},
    {b:'وج',a:'',o:['ه','ة'],k:'ه',w:'وجه',n:'الهاء (ه) هنا أصلية، زي: وجه، شفاه، مياه'},
    {b:'شجر',a:'',o:['ة','ه'],k:'ة',w:'شجرة',n:'التاء المربوطة (ة): شجرة، ورقة، زهرة'},
    {b:'',a:'حمد',o:['أ','ا'],k:'أ',w:'أحمد',n:'همزة القطع (أ) بتتكتب دايماً في الأسماء زي: أحمد، أسرة، أمل'},
    {b:'',a:'سرة',o:['أ','ا'],k:'أ',w:'أسرة',n:'همزة القطع (أ) في أول الكلمة'},
    {b:'',a:'مل',o:['أ','ا'],k:'أ',w:'أمل',n:'همزة القطع (أ) — تُنطق دايماً'},
    {b:'',a:'حترام',o:['ا','أ'],k:'ا',w:'احترام',n:'همزة الوصل (ا) من غير همزة فوقها: احترام، اجتماع، انتصار'},
    {b:'',a:'جتماع',o:['ا','أ'],k:'ا',w:'اجتماع',n:'همزة الوصل (ا) بتتشال في النطق المتصل'},
    {b:'',a:'نتصار',o:['ا','أ'],k:'ا',w:'انتصار',n:'همزة الوصل (ا)'},
    {b:'عل',a:'',o:['ى','ي'],k:'ى',w:'على',n:'الألف المقصورة (ى) في الآخر: على، إلى، هدى'},
    {b:'مصطف',a:'',o:['ى','ي'],k:'ى',w:'مصطفى',n:'الألف المقصورة (ى) في الأسماء'},
    {b:'هد',a:'',o:['ى','ي'],k:'ى',w:'هدى',n:'الألف المقصورة (ى) مش الياء (ي)'},
    {b:'كرس',a:'',o:['ي','ى'],k:'ي',w:'كرسي',n:'الياء (ي) لما يكون قبلها كسر: كرسي، بيتي، مكتوب بالنقطة تحت'},
    {b:'',a:'روري',o:['ض','ظ'],k:'ض',w:'ضروري',n:'الضاد (ض) ليها نقطة واحدة، والظاء (ظ) ليها نقطة فوق السطر'},
    {b:'',a:'هر',o:['ظ','ض'],k:'ظ',w:'ظهر',n:'الظاء (ظ) في: ظهر، ظلام، نظافة'},
    {b:'',a:'عيف',o:['ض','ظ'],k:'ض',w:'ضعيف',n:'الضاد (ض): ضعيف، ضرس، أرض'},
    {b:'',a:'لام',o:['ظ','ض'],k:'ظ',w:'ظلام',n:'الظاء (ظ): ظلام، مظلوم، نظرة'},
    {b:'',a:'رس',o:['ض','ظ'],k:'ض',w:'ضرس',n:'الضاد (ض) في: ضرس، بيضة، أرض'},
    {b:'',a:'هب',o:['ذ','ز'],k:'ذ',w:'ذهب',n:'الذال (ذ) ليها نقطة فوق، والزاي (ز) ليها نقطة فوق برضه — بص على شكل الحرف'},
    {b:'',a:'كي',o:['ذ','ز'],k:'ذ',w:'ذكي',n:'الذال (ذ): ذكي، ذهب، ذراع'},
    {b:'',a:'راع',o:['ذ','ز'],k:'ذ',w:'ذراع',n:'الذال (ذ) في: ذراع، ذكر، ذيل'},
    {b:'',a:'يت',o:['ز','ذ'],k:'ز',w:'زيت',n:'الزاي (ز): زيت، زهرة، مزرعة'},
    {b:'',a:'علب',o:['ث','س'],k:'ث',w:'ثعلب',n:'الثاء (ث) بتلات نقط: ثعلب، ثلج، ثوب'},
    {b:'',a:'مكة',o:['س','ث'],k:'س',w:'سمكة',n:'السين (س) من غير نقط: سمكة، سماء، سلم'},
    {b:'',a:'لج',o:['ث','س'],k:'ث',w:'ثلج',n:'الثاء (ث): ثلج، ثلاجة، ثمن'},
    {b:'',a:'وب',o:['ث','س'],k:'ث',w:'ثوب',n:'الثاء (ث) — تلات نقط'},
    {b:'',a:'هرة',o:['ز','ذ'],k:'ز',w:'زهرة',n:'الزاي (ز): زهرة، زيت، زميل'},
    {b:'',a:'بابة',o:['ش','س'],k:'ش',w:'شبابة',n:'الشين (ش) تلات نقط فوق: شبابة، شمس، شجرة'},
    {b:'',a:'مس',o:['ش','س'],k:'ش',w:'شمس',n:'الشين (ش): شمس، شاطئ، شكراً'},
    {b:'',a:'اهرة',o:['ط','ت'],k:'ط',w:'طاهرة',n:'الطاء (ط) من غير نقط، والتاء (ت) ليها نقطتين'},
    {b:'',a:'بيب',o:['ط','ت'],k:'ط',w:'طبيب',n:'الطاء (ط): طبيب، طالب، طريق'},
    {b:'',a:'ريق',o:['ط','ت'],k:'ط',w:'طريق',n:'الطاء (ط) في: طريق، طويل، بطة'},
    {b:'بن',a:'',o:['ت','ة'],k:'ت',w:'بنت',n:'التاء المفتوحة (ت) في آخر الكلمة: بنت، بيت، أخوات'},
    {b:'بي',a:'',o:['ت','ة'],k:'ت',w:'بيت',n:'التاء المفتوحة (ت) — بنكتبها (ت) مش (ة)'},
    {b:'أخوا',a:'',o:['ت','ة'],k:'ت',w:'أخوات',n:'التاء المفتوحة (ت) في الآخر'},
    {b:'',a:'كل',o:['أ','ا'],k:'أ',w:'أكل',n:'همزة القطع (أ) في: أكل، أخذ، أب'},
    {b:'',a:'خذ',o:['أ','ا'],k:'أ',w:'أخذ',n:'همزة القطع (أ) — بتتكتب دايماً في الفعل ده'},
    {b:'',a:'بن',o:['ا','أ'],k:'ا',w:'ابن',n:'همزة الوصل (ا) من غير همزة فوقها: ابن، اسم، امرأة'},
    {b:'',a:'سم',o:['ا','أ'],k:'ا',w:'اسم',n:'همزة الوصل (ا) — بتتشال في النطق المتصل'},
    {b:'فت',a:'',o:['ى','ي'],k:'ى',w:'فتى',n:'الألف المقصورة (ى) في الآخر: فتى، مستشفى'},
    {b:'مستشف',a:'',o:['ى','ي'],k:'ى',w:'مستشفى',n:'الألف المقصورة (ى) في الآخر'},
    {b:'ناد',a:'',o:['ي','ى'],k:'ي',w:'نادي',n:'الياء (ي) في الآخر لما يكون قبلها كسر: نادي، ماضي'},
    {b:'ماض',a:'',o:['ي','ى'],k:'ي',w:'ماضي',n:'الياء (ي) في الآخر — بنقطتين تحتها'},
    {b:'',a:'من',o:['ث','س'],k:'ث',w:'ثمن',n:'الثاء (ث) تلات نقط: ثمن، ثلج، ثوب'},
    {b:'',a:'اطئ',o:['ش','س'],k:'ش',w:'شاطئ',n:'الشين (ش) تلات نقط فوق: شاطئ، شمس'},
    {b:'',a:'بر',o:['ص','س'],k:'ص',w:'صبر',n:'الصاد (ص) مفخمة من غير نقط: صبر، صيف، صباح'},
    {b:'شفا',a:'',o:['ه','ة'],k:'ه',w:'شفاه',n:'الهاء (ه) هنا أصلية زي: شفاه، مياه'}
  ];
  const NQ=10;
  const rnd=n=>(Math.random()*n)|0;
  const shuf=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=rnd(i+1);const t=b[i];b[i]=b[j];b[j]=t}return b};

  let qs=[],qi=0,score=0,done=false,lock=false,msg='',best=0;
  try{best=+(localStorage.getItem(KEY)||0)||0}catch(e){best=0}

  const paint=()=>{
    const q=qs[qi];
    if(!q)return;
    $('#spQ').innerHTML='<span style="font-size:34px;font-weight:800;letter-spacing:1px">'+q.b+'<span class="gold">؟</span>'+q.a+'</span>';
    $('#spO').innerHTML=q.opts.map(o=>'<div class="btn" data-o="'+o+'" style="font-size:26px;font-weight:800;padding:12px 0;width:76px;text-align:center">'+o+'</div>').join('');
    $$('[data-o]',el).forEach(b=>{b.onclick=()=>answer(b.dataset.o)});
    $('#spN').textContent=ar(qi+1);
    $('#spS').textContent=ar(score);
    $('#spB').textContent=ar(best);
    $('#spM').textContent=msg||'اختار الحرف الصح';
  };

  const end=()=>{
    done=true;
    if(score>best){best=score;try{localStorage.setItem(KEY,String(score))}catch(e){}}
    if(score>=8){beep(880,.16,'sine',.1);confetti()}else{beep(420,.14,'sine',.06)}
    el.innerHTML='<div style="display:flex;flex-direction:column;justify-content:center;min-height:56vh">'+
      '<div class="panel" style="padding:16px;text-align:center">'+
      '<div style="font-size:19px;font-weight:800">'+ar(score)+' من '+ar(NQ)+' صح</div>'+
      '<div class="muted" style="font-size:13.5px;margin-top:6px">أحسن نتيجة '+ar(best)+'</div>'+
      '<button class="btn" id="spA" style="margin-top:12px;font-size:16px;padding:11px;max-width:220px">العب تاني</button>'+
      '<button class="btn alt" id="spSh" style="margin-top:8px;font-size:16px;padding:11px;max-width:220px">📤 شارك نتيجتك</button></div></div>';
    $('#spA').onclick=()=>start();
    {const s2=$('#spSh');if(s2)s2.onclick=()=>shareResult('spelling','✍️ الإملاء: '+score+' من '+NQ+' صح')}
  };

  const next=()=>{
    qi++;
    if(qi>=qs.length){end();return}
    msg='';lock=false;paint();
  };

  const answer=(o)=>{
    if(lock||done)return false;
    const q=qs[qi];
    if(q.o.indexOf(o)<0)return false;
    lock=true;
    if(o===q.k){
      score++;msg='صح! '+q.w;beep(880,.1,'sine',.07);
      paint();
      setTimeout(()=>{if(!done)next()},1000);
      return true;
    }
    buzz(60);beep(200,.14,'square',.05);
    msg='لأ — الصح: '+q.w+' · '+q.n;
    paint();
    setTimeout(()=>{if(!done)next()},1800);
    return false;
  };

  const start=()=>{
    qs=shuf(BANK).slice(0,NQ).map(x=>({b:x.b,a:x.a,o:x.o,k:x.k,w:x.w,n:x.n,opts:shuf(x.o)}));
    qi=0;score=0;done=false;lock=false;msg='';
    el.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:74vh;padding:4px 0">'+
      '<div class="panel" style="display:flex;gap:12px;font-size:13px;padding:7px 12px;white-space:nowrap">'+
      '<span>كلمة <b class="gold" style="font-size:16px" id="spN">١</b> من ١٠</span>'+
      '<span>صح <b style="font-size:16px" id="spS">٠</b></span>'+
      '<span>أحسن <b style="font-size:16px" id="spB">'+ar(best)+'</b></span></div>'+
      '<div class="panel" id="spQ" style="padding:16px 22px;min-width:min(70vw,240px);text-align:center"></div>'+
      '<div id="spO" style="display:flex;gap:10px;justify-content:center"></div>'+
      '<div class="muted" style="font-size:12px;text-align:center;line-height:1.5;max-width:min(92vw,330px)">اختار الحرف اللي يكمّل الكلمة صح</div>'+
      '<div class="panel" id="spM" style="font-size:13px;padding:8px;min-height:36px;display:flex;align-items:center;justify-content:center;width:min(94vw,352px);box-sizing:border-box">اختار الحرف الصح</div></div>';
    paint();
    return true;
  };

  el.__sp={
    st:()=>({qi,score,done,best,lock,q:qs[qi]?{w:qs[qi].w,k:qs[qi].k,o:qs[qi].o}:null,bank:BANK.length}),
    answer:o=>answer(o),
    right:()=>qs[qi]?answer(qs[qi].k):false,
    wrong:()=>{const q=qs[qi];if(!q)return false;const w=q.o.find(x=>x!==q.k);return w?answer(w):false},
    reset:()=>start()
  };

  start();
});
