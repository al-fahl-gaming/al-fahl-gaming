/* ===== رتّب الخطوات ===== */
add('steps','رتّب الخطوات','🪜','ألعاب ذكاء','١٢ حاجة بنعملها كل يوم متلخبطة — دوس على الخطوات بالترتيب الصح من الأول للآخر، عندك ٣ أرواح',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const S=[
    {t:'كوباية شاي ☕',s:['تحط الماية على النار','تستنى الماية تغلي','تحط الشاي في الكوباية','تصب الماية المغلية','تحط سكر وتحريك']},
    {t:'أومليت 🍳',s:['تكسر البيض في طبق','تضرب البيض بشوكة','تحط زيت في الطاسة','تصب البيض وتستنى','تقلب وتقدم']},
    {t:'غسل السنان 🪥',s:['تحط المعجون على الفرشاة','تفتح الماية','تفرش سنانك','تشطف بقك','تنشف بقك بالفوطة']},
    {t:'طبق كشري 🍛',s:['تسلق الرز','تسلق المكرونة','تطبخ العدس','تحمر البصل','تخلط كل حاجة في طبق']},
    {t:'زرع شتلة 🪴',s:['تحفر حفرة صغيرة','تحط الشتلة','تردم عليها التراب','تسقيها مية','تحطها في الشمس']},
    {t:'غسيل الهدوم 🧺',s:['تجمع الهدوم','تحطها في الغسالة','تحط المسحوق','تشغل الغسالة','تنشر الهدوم']},
    {t:'رحلة بالطيارة ✈️',s:['تحجز التذكرة','تعمل الشيك إن','تربط الحزام','تقلع الطيارة','تهبط في البلد']},
    {t:'مكالمة تليفون 📞',s:['تفتح التليفون','تدور على الرقم','تدوس اتصال','تتكلم','تقفل']},
    {t:'الاستعداد للمدرسة 🎒',s:['تصحى من النوم','تغسل وشك','تفطر','تلبس الهدوم','تاخد الشنطة وتنزل']},
    {t:'طبق سلطة 🥗',s:['تغسل الخيار والطماطم','تقطعهم','تحطهم في طبق','تحط زيت وليمون','تحرك وتقدم']},
    {t:'شحن الموبايل 🔌',s:['تجيب الشاحن','توصله في الكهربا','توصل الكابل بالموبايل','تستنى لحد ما يشحن','تشيله لما يكمل']},
    {t:'تنزيل تطبيق 📱',s:['تفتح المتجر','تدور على التطبيق','تدوس تنزيل','تستنى التنزيل يخلص','تفتح التطبيق']}
  ];
  let si=0,pos=0,lives=3,score=0,over=false,msg='',order=[],best=store.get('stbest',0);
  let best0=best;

  const shuffleOrder=n=>{const a=[...Array(n).keys()];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};

  const paint=()=>{
    const sc=$('#stS');if(sc)sc.textContent=ar(score);
    for(let k=0;k<3;k++){const p=$('#stP'+k);if(p)p.style.background=(k<lives?'#6ee7a8':'#33465f')}
    const tot=S[si].s.length,pc=Math.round(pos/tot*100);
    const f=$('#stFill');if(f)f.style.width=pc+'%';
    const pl=$('#stPl');if(pl)pl.textContent='خطوة '+ar(pos)+' من '+ar(tot);
    const bs=$('#stB');if(bs)bs.textContent=ar(best);
    const mg=$('#stM');if(mg)mg.textContent=msg||'دوس على الخطوة اللي بعدها';
  };

  const render=()=>{
    const sc=S[si];
    el.innerHTML='<div class="panel row" style="justify-content:space-around;gap:6px;padding:8px 10px"><span>نقاط <b class="gold" id="stS">'+ar(score)+'</b></span><span>أرواح <span style="display:inline-flex;gap:4px;vertical-align:middle;margin-inline-start:2px"><i id="stP0" style="width:10px;height:10px;border-radius:50%;background:#6ee7a8;display:inline-block"></i><i id="stP1" style="width:10px;height:10px;border-radius:50%;background:#6ee7a8;display:inline-block"></i><i id="stP2" style="width:10px;height:10px;border-radius:50%;background:#6ee7a8;display:inline-block"></i></span></span><span>الأفضل <b class="gold" id="stB">'+ar(best)+'</b></span></div>'+
      '<div class="panel" style="text-align:center;padding:10px 12px"><div class="muted" style="font-size:11.5px">حاجة '+ar(si+1)+' من '+ar(S.length)+'</div><div class="big" style="font-size:20px;margin-top:3px">'+sc.t+'</div></div>'+
      '<div style="width:min(94vw,360px);margin:8px auto 0"><div style="height:8px;border-radius:5px;background:#241a3d;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);overflow:hidden"><div id="stFill" style="height:100%;width:0%;border-radius:5px;background:#6dffb0"></div></div><div id="stPl" style="font-size:11.5px;text-align:center;margin-top:3px;opacity:.85">خطوة ٠ من ٥</div></div>'+
      '<div id="stO" style="display:flex;flex-direction:column;gap:8px;width:min(94vw,360px);margin:0 auto"></div>'+
      '<p class="muted" id="stM" style="text-align:center;min-height:20px;margin:8px 0 0">دوس على الخطوة اللي بعدها</p>';
    const box=$('#stO');
    box.innerHTML=order.map((oi,k)=>'<button class="btn stb" data-o="'+oi+'" style="font-size:15px;padding:13px 10px;text-align:right">'+sc.s[oi]+'</button>').join('');
    box.querySelectorAll('.stb').forEach(b=>b.onclick=()=>tap(+b.dataset.o));
    paint();
  };

  const nextScene=()=>{
    si++;pos=0;
    if(si>=S.length){si=0;score+=5;msg='لفّيت كل الحاجات! +٥';}
    order=shuffleOrder(S[si].s.length);
    render();
  };

  const tap=oi=>{
    if(over)return false;
    if(oi===pos){
      pos++;
      const b=el.querySelector('.stb[data-o="'+oi+'"]');
      if(b){b.style.background='linear-gradient(180deg,#2e7d32,#1b5e20)';b.style.color='#fff';b.style.boxShadow='0 4px 0 #0d3d12';b.disabled=true;b.textContent=ar(pos)+' · '+S[si].s[oi]}
      beep(620,.05);
      if(pos>=S[si].s.length){score++;msg='تمام!';beep(880,.1);nextScene();return true}
      paint();return true;
    }
    lives--;msg='لأ — الخطوة اللي بعدها هي: '+S[si].s[pos];
    const b=el.querySelector('.stb[data-o="'+oi+'"]');
    if(b){b.style.borderColor='#ff5252';b.style.boxShadow='0 0 0 2px #ff5252 inset'}
    buzz(50);beep(200,.1);
    paint();
    if(lives<=0)end();
    return false;
  };

  const cardEl=()=>document.getElementById('stEnd');
  const end=()=>{
    over=true;
    if(score>best){best=score;store.set('stbest',score)}
    paint();
    const old=cardEl();if(old)old.remove();
    const rec=(score>best0)?'🏆 رقم جديد':('لسه مش أحسن من '+ar(best0));
    el.insertAdjacentHTML('afterbegin','<div class="panel" id="stEnd" style="text-align:center;margin:0 auto 8px;max-width:400px">'+
      '<div style="font-size:18px;font-weight:800">خلصت</div>'+
      '<div class="muted" style="font-size:13px;margin-top:4px">جبت '+ar(score)+' من '+ar(S.length)+' · أحسن '+ar(best)+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+rec+'</div>'+
      '<button class="btn" id="stR" style="margin-top:10px;font-size:15px;padding:10px;max-width:200px">العب تاني</button>'+
      '<button class="btn alt" id="stS2" style="margin-top:8px;font-size:15px;padding:10px;max-width:200px">شارك نتيجتك</button></div>');
    const rb=$('#stR');if(rb)rb.onclick=()=>start();
    const sb=$('#stS2');if(sb)sb.onclick=()=>{try{shareResult('steps','رتّبت '+score+' حاجة من '+S.length+' في «رتّب الخطوات» 🪜')}catch(e){}};
  };

  const start=()=>{
    const old=cardEl();if(old)old.remove();
    si=0;pos=0;lives=3;score=0;over=false;msg='';best0=best;
    order=shuffleOrder(S[0].s.length);
    render();
  };

  el.__st={tap,state:()=>({si,pos,lives,score,over,msg,need:S[si].s[pos],title:S[si].t,steps:S[si].s.length,order:order.slice()}),
    all:()=>S.length,reset:()=>start(),best:()=>best};

  window.__st={
    st:()=>({si,pos,lives,score,over,msg,best,best0,need:S[si].s[pos],title:S[si].t,steps:S[si].s.length,
      order:order.slice(),total:S.length,
      pips:(()=>{const r=[];for(let k=0;k<3;k++){const p=$('#stP'+k);r.push(p?p.style.background:'')}return r})(),
      fillWidth:($('#stFill')?$('#stFill').style.width:''),progText:($('#stPl')?$('#stPl').textContent:''),
      cardText:(cardEl()?cardEl().textContent:''),cardFirst:(cardEl()?el.firstElementChild===cardEl():false),
      hasShare:!!document.getElementById('stS2')}),
    tap:o=>tap(o),
    tapNeed:()=>tap(pos),
    tapWrong:()=>{for(let k=0;k<order.length;k++){if(order[k]!==pos)return tap(order[k])}return false},
    end:()=>{end();return true},
    reset:()=>{start();return true},
    share:()=>{const b=document.getElementById('stS2');if(!b)return false;b.click();return true},
    cardText:()=>{const c=cardEl();return c?c.textContent:''},
    freeze:()=>{}
  };
  start();
});
