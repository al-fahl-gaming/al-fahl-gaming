
/* ===== قوائم أسئلة ===== */
function deck(id,name,icon,desc,items,opt={}){
  add(id,name,icon,'ألعاب جماعية',desc,el=>{
    const seenKey='deckn_'+id;
    let order=shuffle(items),i=0,revealed=false,seen=store.get(seenKey,0)||0;
    const cur=()=>order[i]||'';
    const next=()=>{i++;if(i>=order.length){order=shuffle(items);i=0}revealed=false;draw()};
    const prev=()=>{if(i>0){i--;revealed=false;draw()}};
    const reveal=()=>{if(revealed)return false;revealed=true;seen++;store.set(seenKey,seen);beep(760,.07);draw();return true};
    const reshuffle=()=>{order=shuffle(items);i=0;revealed=false;seen=0;store.set(seenKey,0);beep(600,.08);draw()};
    const res=()=>name+' — '+cur();
    const draw=()=>{
      const who=opt.who&&players().length?`<div class="muted" style="text-align:center">الدور على</div><div class="big gold" style="text-align:center">${esc(pick(players()))}</div>`:'';
      el.innerHTML=`${who}
        <div class="panel" id="card" style="min-height:160px;display:flex;align-items:center;justify-content:center;text-align:center;padding:18px 14px;cursor:pointer;border:1px solid ${revealed?'#ffd54a55':'#ffffff14'}">
          ${revealed?`<div class="big reveal pop" style="line-height:1.75;font-size:19px">${esc(cur())}</div>`
                    :`<div><div class="muted" style="font-size:15px">اضغط الكارت لعرض ${opt.kind||'السؤال'}</div><div class="muted" style="font-size:12.5px;margin-top:6px">${i+1} من ${order.length}</div></div>`}
        </div>
        <div class="row" style="gap:6px;margin-top:8px">
          <button class="btn sm alt" id="pv" style="flex:1 1 0;white-space:nowrap;font-size:13.5px">السابق</button>
          <button class="btn sm" id="nx" style="flex:1 1 0;white-space:nowrap;font-size:13.5px">${opt.btn||'التالي'}</button>
        </div>
        <div class="row" style="gap:6px;margin-top:6px">
          <button class="btn sm alt" id="rs" style="flex:1 1 0;white-space:nowrap;font-size:13px">خلط جديد</button>
          <button class="btn sm alt" id="sh" style="flex:1 1 0;white-space:nowrap;font-size:13px">شارك</button>
        </div>
        <p class="muted" style="text-align:center;font-size:12.5px;margin-top:8px">شوفت <b class="gold">${seen}</b> كارت من ${order.length}</p>`;
      $('#card').onclick=reveal;
      $('#nx').onclick=next;
      $('#pv').onclick=prev;
      $('#rs').onclick=reshuffle;
      $('#sh').onclick=()=>shareResult(id,res());
    };
    window.__dk={id,cur:()=>cur(),idx:()=>i,total:()=>order.length,revealed:()=>revealed,seen:()=>seen,
      reveal:()=>reveal(),next:()=>next(),prev:()=>prev(),reshuffle:()=>reshuffle(),res:()=>res(),draw:()=>draw()};
    draw();
  });
}

const TRUTH=['إيه أكتر حاجة بتتكسف منها؟','مين آخر واحد فكرت فيه قبل ما تنام؟','إيه أغرب حاجة أكلتها؟','قول سر ماحدش يعرفه (خفيف)','إيه أسوأ هدية جاتلك؟','لو معاك مليون جنيه هتعمل بيهم إيه أول حاجة؟','مين أكتر واحد هنا بتحبه وليه؟','إيه أكتر كذبة بتقولها؟','إيه أكتر لعبة مدمن عليها؟','آخر مرة عيطت كانت إمتى؟','لو هتبدل مكانك مع حد هنا هتختار مين؟','إيه أغبى حاجة عملتها في المدرسة؟','إيه العادة اللي بتضايقك في نفسك؟','لو هتختفي يوم كامل هتعمل إيه؟','إيه أكتر أنمي أو فيلم عيطت عليه؟'];
const DARE=['قلّد صوت حيوان لحد ما حد يضحك','اتكلم بصوت بنت لمدة دقيقة','ارقص 20 ثانية من غير موسيقى','قول اسم 10 دول في 15 ثانية','اعمل 10 ضغط','اتكلم بدون ما تحرك شفايفك 30 ثانية','غنّي مقطع من أغنية بأعلى صوت','قلّد أي لاعب كورة مشهور','امشي زي البطريق لحد آخر الأوضة','قول الحروف الأبجدية بالعكس','اعمل أحسن وش ممكن وفضل ثابت 10 ثواني','قلّد شخصية أنمي بتحبها','اتكلم زي المذيع لمدة دقيقة'];
deck('truth','صراحة','🗣️','سؤال صريح',TRUTH,{who:1,btn:'سؤال تاني'});
deck('dare','جرأة','😈','تحدي ينفذه صاحبك',DARE,{who:1,btn:'تحدي تاني'});
deck('wyr','لو خيروك','🤔','اختار بين حاجتين',['تعيش من غير موبايل شهر ولا من غير أكل بره شهر؟','تكون أسرع واحد في العالم ولا أقوى واحد؟','تعرف تطير ولا تبقى مخفي؟','تاكل بيتزا كل يوم ولا برجر كل يوم؟','تلعب ببجي بس طول عمرك ولا ماين كرافت بس؟','تسافر للماضي ولا للمستقبل؟','تبقى مشهور ومحدش بيحبك ولا عادي ومحبوب؟','تنام 3 ساعات بس وتبقى نشيط ولا 12 ساعة؟','يبقى معاك قوة جوجو (اللانهاية) ولا قوة سوكونا؟','تعيش في الصحرا ولا في التلج؟','تفقد النت للأبد ولا الكهربا لمدة سنة؟','تقدر تتكلم كل اللغات ولا تكلم الحيوانات؟','تاخد مليون جنيه دلوقتي ولا 10 جنيه كل يوم طول عمرك؟','كل أكلك حلو بس مفيش سكر ولا كله مالح؟'],{btn:'سؤال تاني'});
deck('likely','مين الأكتر احتمالًا؟','👉','اشاروا على صاحبكم',['مين الأكتر احتمالًا إنه يتأخر على معاد؟','مين الأكتر احتمالًا إنه يبقى مليونير؟','مين الأكتر احتمالًا إنه ينسى عيد ميلاد صاحبه؟','مين الأكتر احتمالًا إنه يخسر في اللعبة وهو بيضحك؟','مين الأكتر احتمالًا إنه ينام في وسط الخروجة؟','مين الأكتر احتمالًا إنه يبقى مشهور على تيك توك؟','مين الأكتر احتمالًا إنه يتوه في الشارع؟','مين الأكتر احتمالًا إنه ياكل أكل غيره؟','مين الأكتر احتمالًا إنه يعيط في فيلم؟','مين الأكتر احتمالًا إنه يفضل صاحي لحد الفجر؟','مين الأكتر احتمالًا إنه يغضب بسرعة في اللعبة؟','مين الأكتر احتمالًا إنه يبقى أحسن لاعب ببجي؟'],{btn:'التالي (٣، ٢، ١ أشّر!)'});
deck('punish','عقاب الخسران','⚡','عقاب خفيف للي يخسر',['قول نكتة وإلا تتعاقب تاني','اعمل صوت الدجاجة 5 مرات','خلّي صاحبك يختار لك اسم جديد لمدة ساعة','ارفع إيدك وقول "أنا الخسران" بصوت عالي','اعمل مساج لصاحبك الفايز 30 ثانية','غنّي "سنة حلوة يا جميل" لأي حد','اتكلم بالفصحى لحد الدور الجاي','حط تاج وهمي على راسك وقول "أنا الملك"','اعمل 15 قفزة','اتصور سيلفي بأبشع وش'],{who:1,btn:'عقاب تاني'});
deck('fortune','حظك النهاردة','🔮','توقع مضحك',['النهاردة يومك حلو، بس بلاش تاكل آخر قطعة بيتزا 🍕','هتقابل حد هيضحكك قوي 😂','حظك في اللعب نار 🔥 كسّب كل الجولات','احذر: واحد صاحبك هيطلب منك فلوس 💸','هتاكل أكلة حلوة النهاردة 😋','نجمك لامع، بس نام بدري 😴','هتسمع خبر حلو قريب 📩','لو لعبت ببجي النهاردة هتجيب Chicken Dinner 🍗','حاجة غريبة هتحصل بعد الضهر 👀','الحظ معاك في الأرقام: جرّب لعبة تخمين 🎲'],{who:1,btn:'اقرا حظ تاني'});

/* ===== إنسان حيوان نبات جماد ===== */
add('ahnb','إنسان حيوان نبات','✍️','ألعاب جماعية','حرف عشوائي و60 ثانية: اكتبوا في الخمس خانات، وبعدين احسبوا نقاطكم',el=>{
  const CATS=['إنسان','حيوان','نبات','جماد','بلاد'];
  const LTR='ابتجحخدرسشصعفقكلمنهوي'.split('');
  const best0=store.get('ahnbbest',0)||0;
  let best=best0,letter='',remain=60,marks=[0,0,0,0,0],phase='idle',stop=null,winner='',prevBest=best0,lastLine='';
  const count=()=>marks.filter(m=>m).length;
  const res=()=>'إنسان حيوان نبات — حرف «'+letter+'»: '+count()+' من 5'+(winner?' — رقم قياسي جديد':'');
  const clear=()=>{if(stop){stop();stop=null}};
  const draw=()=>{
    if(phase==='idle'){
      el.innerHTML=`<div class="panel" style="text-align:center;padding:14px">
        <div class="big gold">حرف واحد · ٦٠ ثانية · ٥ خانات</div>
        <p class="muted" style="margin:6px 0 0">هات ورقة وقلم لكل لاعب. اللعبة بتديك حرف، وعندك ٦٠ ثانية تكتبوا: إنسان، حيوان، نبات، جماد، بلاد كلهم بيبدأوا بالحرف ده.</p></div>
        <button class="btn" id="st">ابدأ الجولة</button>
        <p class="muted" style="text-align:center;font-size:12.5px">أفضل نتيجة: <b class="gold">${best||'—'}</b> من 5</p>`;
      $('#st').onclick=start;
      return;
    }
    if(phase==='play'){
      el.innerHTML=`<div class="panel" style="text-align:center;padding:12px">
        <div class="muted">الحرف</div>
        <div class="huge gold" id="lt" style="font-size:64px;line-height:1.05">${letter}</div>
        <div class="big" id="tm" style="font-size:34px;margin-top:2px">${remain}</div>
        <div style="height:8px;border-radius:8px;background:#ffffff1a;overflow:hidden;margin:8px 0 2px"><div id="bar" style="height:100%;width:${Math.round(remain/60*100)}%;background:${remain<=10?'#ff6b6b':'#f0cf74'};transition:width .3s"></div></div></div>
      <div class="row" style="gap:6px;flex-wrap:wrap;margin:8px 0">
        ${CATS.map(c=>`<span class="chip" style="flex:1 1 28%;justify-content:center;font-size:13px;padding:8px 6px">${c}</span>`).join('')}
      </div>
      <button class="btn" id="fn">خلصت — احسب النقاط</button>`;
      $('#fn').onclick=finish;
      return;
    }
    if(phase==='score'){
      el.innerHTML=`<div class="panel" style="text-align:center;padding:10px"><div class="muted">حرف «${letter}» — علّم اللي كتبته صح</div><div class="big gold" style="font-size:30px">${count()} من 5</div></div>
      ${CATS.map((c,i)=>`<div class="panel" style="display:flex;align-items:center;gap:8px;padding:8px 12px;margin:6px 0">
        <div style="flex:1;font-size:17px;font-weight:700">${c}</div>
        <button class="btn sm ${marks[i]?'':'alt'}" data-m="${i}" style="flex:0 0 76px;padding:9px 0;font-size:14px">${marks[i]?'✓ صح':'✗ لا'}</button>
      </div>`).join('')}
      <button class="btn" id="cl">احسب</button>`;
      $$('button[data-m]').forEach(b=>b.onclick=()=>{const i=+b.dataset.m;marks[i]=marks[i]?0:1;beep(marks[i]?820:360,.05);draw()});
      $('#cl').onclick=calc;
      return;
    }
    const c=count();
    const rec=winner==='new';
    const plBox=n=>n===0?'ولا خانة':n===1?'خانة واحدة':n===2?'خانتين':(n<=10?n+' خانات':n+' خانة');
    const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
    const l1='علمت '+plBox(c)+' صح من 5';
    const l2='أحسن نتيجة عندك: '+plBox(best);
    const l3='الحرف اللي لعبت بيه: «'+letter+'»';
    lastLine='إنسان حيوان نبات · '+title+' · '+l1;
    el.innerHTML=`<div class="panel" id="ahCard" style="text-align:center;padding:12px 10px">
      <div class="big good" id="ahT" style="font-size:17px">${title}</div>
      <div class="muted" id="ahL" style="font-size:12.5px;margin-top:5px;line-height:1.75">${l1}<br>${l2}<br>${l3}</div>
      <div style="display:flex;gap:8px;margin-top:10px">
        <button class="btn" id="ahA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">جولة جديدة</button>
        <button class="btn alt" id="ahSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
      </div></div>`;
    $('#ahA').onclick=()=>{phase='idle';marks=[0,0,0,0,0];winner='';draw()};
    $('#ahSh').onclick=()=>shareResult('ahnb',lastLine);
  };
  const tick=()=>{
    if(phase!=='play')return;
    remain--;
    if(remain<=5&&remain>0)beep(520,.06);
    if(remain<=0){remain=0;clear();beep(240,.5);buzz(240);finish();return}
    draw();
  };
  const start=()=>{
    clear();
    letter=pick(LTR);remain=60;marks=[0,0,0,0,0];winner='';prevBest=+(store.get('ahnbbest',0)||0);phase='play';
    beep(760,.1);draw();
    stop=every(1000,tick);
  };
  const finish=()=>{clear();phase='score';beep(600,.1);draw()};
  const calc=()=>{
    const c=count();
    const rec=c>prevBest;
    winner=rec?'new':'';
    if(rec)store.set('ahnbbest',c);
    best=Math.max(+(store.get('ahnbbest',0)||0),c);
    phase='result';beep(c>=3?900:300,.18);if(c>=4)confetti();draw();
  };
  window.__ah={phase:()=>phase,letter:()=>letter,remain:()=>remain,marks:()=>marks.slice(),count:()=>count(),
    start:()=>start(),tick:(n)=>{for(let i=0;i<(n||1);i++)tick();return remain},finish:()=>finish(),
    toggle:i=>{marks[+i]=marks[+i]?0:1;draw()},calc:()=>calc(),res:()=>res(),best:()=>best,
    setMarks:a=>{marks=a.slice(0,5);draw()},setLetter:l=>{letter=l;draw()},
    card:()=>!!$('#ahCard'),cardText:()=>{const c=$('#ahCard');return c?c.innerText:''},
    cardFirst:()=>{const c=$('#ahCard');return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
    line:()=>lastLine,storedBest:()=>+(store.get('ahnbbest',0)||0),prevBest:()=>prevBest,
    finishNow:n=>{const k=Math.max(0,Math.min(5,n|0));marks=[0,1,2,3,4].map(i=>i<k?1:0);calc();return true}};
  draw();
});

/* ===== من أنا / تمثيل ===== */
const CH=['أسد','طبيب','لاعب كرة','سواق ميكروباص','بطيخة','نجار','ضفدعة','شرطي','جوجو ساتورو','ناروتو','لوفي','سبونج بوب','سبايدر مان','ميسي','رونالدو','محمد صلاح','طيارة','ديك','قرد','فيل','بائع متجول','مذيع أخبار','مصور','طباخ','حرامي','تمساح','بطريق','لاعب ملاكمة','عريس','جدّة بتطبخ','سوبرمان','باتمان','دلفين','حلاق','معلم'];
add('charades','تمثيل بدون كلام','🎭','ألعاب جماعية','٤ مجموعات كلمات · ٦٠ ثانية · عدّاد نقاط وأفضل نتيجة لكل مجموعة',el=>{
  const DECKS={
    mix:{n:'منوّع',w:['أسد','طبيب','لاعب كرة','سواق ميكروباص','بطيخة','نجار','ضفدعة','شرطي','جوجو ساتورو','ناروتو','لوفي','سبونج بوب','سبايدر مان','ميسي','رونالدو','محمد صلاح','طيارة','ديك','قرد','فيل','بائع متجول','مذيع أخبار','مصور','طباخ','حرامي','تمساح','بطريق','لاعب ملاكمة','عريس','جدّة بتطبخ','سوبرمان','باتمان','دلفين','حلاق','معلم']},
    animals:{n:'حيوانات',w:['قطة','كلب','دجاجة','حصان','جمل','فيل','قرد','تمساح','ثعبان','سلحفاة','أرنب','ضفدع','نحلة','فراشة','عقرب','زرافة','ديناصور','بطة','خروف','أسد','بطريق','كنغر']},
    jobs:{n:'وظائف',w:['طبيب أسنان','مهندس','طيار','سواق توك توك','طباخ','نجار','حلاق','ممرضة','شرطي مرور','مذيع','مصور','مبرمج','فلاح','صائغ','خباز','غواص','رجل إطفاء','ساعي بريد','مدرب جيم','عامل بناء']},
    acts:{n:'مواقف',w:['بيصطاد سمك','بيغسل العربية','بيتزحلق على التلج','بياكل شطة','بيصحى من النوم','بيتمرن في الجيم','بيغني في الحمام','بيسوق بسرعة','بيصور سيلفي','بيقع من السلم','بيحاول يفتح برطاقة','بيدور على المفتاح','بيطيّر طيارة ورق','بينام في المحاضرة','بيتشاجر مع جاره','بيشتري خضار','بيرقص في الفرح','بيخاف من فرخة']}
  };
  let deck=DECKS[store.get('chdeck','mix')]?store.get('chdeck','mix'):'mix';
  const best0=store.get('chbest_'+deck,0)||0;
  let best=best0,order=[],i=0,score=0,skips=3,remain=60,phase='idle',winner='',stop=null;
  const words=()=>DECKS[deck].w;
  const word=()=>order[i]||'—';
  const res=()=>'تمثيل بدون كلام ('+DECKS[deck].n+') — '+score+' كلمة صح في ٦٠ ثانية'+(winner?' — رقم قياسي جديد':'');
  const clear=()=>{if(stop){stop();stop=null}};
  const draw=()=>{
    if(phase==='idle'){
      el.innerHTML=`<div class="panel" style="text-align:center;padding:12px">
        <div class="big gold">مثّل والباقي يخمنوا</div>
        <p class="muted" style="margin:6px 0 0">ثبّت الموبايل قدام الباقي. اللاعب يمثل الكلمة من غير كلام، والباقي يخمنوا. ٦٠ ثانية.</p></div>
      <div class="row" style="gap:6px;flex-wrap:wrap;margin:6px 0">
        ${Object.keys(DECKS).map(k=>`<button class="btn sm ${deck===k?'':'alt'}" data-dk="${k}" style="flex:1 1 45%;white-space:nowrap;font-size:13.5px;padding:10px 0">${DECKS[k].n}</button>`).join('')}
      </div>
      <button class="btn" id="st">ابدأ ٦٠ ثانية</button>
      <p class="muted" style="text-align:center;font-size:12.5px">أفضل نتيجة (${DECKS[deck].n}): <b class="gold">${best||'—'}</b></p>`;
      $$('button[data-dk]').forEach(b=>b.onclick=()=>{store.set('chdeck',b.dataset.dk);openGame('charades')});
      $('#st').onclick=start;
      return;
    }
    if(phase==='play'){
      el.innerHTML=`<div class="panel" style="text-align:center;padding:12px">
        <div class="row" style="justify-content:space-between"><span class="muted">صح <b class="gold" id="sc">${score}</b></span><b class="big" id="tm">${remain}</b><span class="muted">تخطي <b>${skips}</b></span></div>
        <div style="height:8px;border-radius:8px;background:#ffffff1a;overflow:hidden;margin:8px 0 2px"><div id="bar" style="height:100%;width:${Math.round(remain/60*100)}%;background:${remain<=10?'#ff6b6b':'#f0cf74'};transition:width .3s"></div></div></div>
      <div class="reveal"><div class="huge" id="wd" style="font-size:34px;line-height:1.3">${esc(word())}</div></div>
      <div class="row" style="gap:6px;margin-top:8px">
        <button class="btn sm" id="ok" style="flex:1 1 0;white-space:nowrap;background:#2e9e5a;color:#fff">صح ✓</button>
        <button class="btn sm alt" id="sk" style="flex:1 1 0;white-space:nowrap">تخطي</button>
      </div>`;
      $('#ok').onclick=hit;$('#sk').onclick=skip;
      return;
    }
    el.innerHTML=`<div class="panel pop" style="text-align:center;padding:16px;border:1px solid #ffd54a">
      <div class="muted">خلص الوقت — ${DECKS[deck].n}</div>
      <div class="huge gold" style="font-size:52px;line-height:1.1">${score}</div>
      <div class="muted">كلمة صح</div>
      ${winner?`<div class="big" style="color:#4dff87">رقم قياسي جديد</div>`:`<div class="muted">أفضل نتيجة: <b class="gold">${best||'—'}</b></div>`}</div>
      <div class="row" style="gap:6px"><button class="btn sm" id="ag" style="flex:1 1 0;white-space:nowrap">العب تاني</button><button class="btn sm alt" id="sh" style="flex:1 1 0;white-space:nowrap">شارك</button></div>`;
    $('#ag').onclick=()=>{phase='idle';winner='';draw()};
    $('#sh').onclick=()=>shareResult('charades',res());
  };
  const nextWord=()=>{
    i++;
    if(i>=order.length){order=shuffle(words());i=0}
    const w=$('#wd');if(w)w.textContent=word();
  };
  const hit=()=>{if(phase!=='play')return false;score++;beep(880,.08);nextWord();
    const e=$('#sc');if(e)e.textContent=score;
    return true};
  const skip=()=>{if(phase!=='play'||skips<=0)return false;skips--;beep(380,.06);nextWord();draw();return true};
  const tick=()=>{
    if(phase!=='play')return;
    remain--;
    if(remain<=5&&remain>0)beep(520,.06);
    if(remain<=0){remain=0;finish();return}
    const tm=$('#tm');if(tm)tm.textContent=remain;
    const bar=$('#bar');if(bar){bar.style.width=Math.round(remain/60*100)+'%';bar.style.background=remain<=10?'#ff6b6b':'#f0cf74'}
  };
  const start=()=>{
    clear();
    order=shuffle(words());i=0;score=0;skips=3;remain=60;winner='';phase='play';
    beep(760,.1);draw();
    stop=every(1000,tick);
  };
  const finish=()=>{
    clear();phase='result';
    if(best0>0&&score>best0)winner='new';
    if(score>best){best=score;store.set('chbest_'+deck,score)}
    beep(score>=6?900:320,.2);if(score>=10)confetti();draw();
  };
  window.__ch={phase:()=>phase,deck:()=>deck,word:()=>word(),score:()=>score,skips:()=>skips,remain:()=>remain,
    start:()=>start(),hit:()=>hit(),skip:()=>skip(),tick:n=>{for(let k=0;k<(n||1);k++)tick();return remain},
    finish:()=>finish(),res:()=>res(),best:()=>best,setDeck:k=>{deck=k;store.set('chdeck',k)},count:()=>words().length};
  draw();
});

/* ===== القنبلة المتنقلة ===== */
add('potato','القنبلة المتنقلة','💣','ألعاب جماعية','مرّروا الموبايل بسرعة قبل ما تنفجر — ٣ مستويات وسجل مين بياخد أكتر قنابل',el=>{
  const DIF={calm:{n:'هادية',min:15000,max:35000},mid:{n:'عادية',min:8000,max:20000},mad:{n:'مجنونة',min:4000,max:10000}};
  let dif=DIF[store.get('ptdif','mid')]?store.get('ptdif','mid'):'mid';
  let round=store.get('ptround',1)||1;
  let losses=store.get('ptloss',{})||{};
  let phase='idle',ms=0,t=0,tick=700,loser='',stopT=null;
  if(!document.getElementById('ptcss')){
    const st=document.createElement('style');st.id='ptcss';
    st.textContent='@keyframes ptpulse{0%{transform:scale(1);box-shadow:0 0 0 0 #ff525288}55%{transform:scale(1.07);box-shadow:0 0 0 26px #ff525200}100%{transform:scale(1);box-shadow:0 0 0 0 #ff525200}}';
    document.head.appendChild(st);
  }
  const lossOf=p=>+losses[p]||0;
  const topLoser=()=>{let b='',m=0;players().forEach(p=>{if(lossOf(p)>m){m=lossOf(p);b=p}});return b};
  const clearT=()=>{if(stopT){stopT();stopT=null}};
  const res=()=>'القنبلة المتنقلة — الجولة '+round+(loser?' — الانفجار كان مع '+loser+' ('+lossOf(loser)+' مرة)':'')+(topLoser()?' — أكتر واحد خد قنابل: '+topLoser()+' ('+lossOf(topLoser())+')':'');
  const save=()=>{store.set('ptdif',dif);store.set('ptround',round);store.set('ptloss',losses)};
  const draw=()=>{
    if(phase==='idle'){
      const tl=topLoser();
      el.innerHTML=`<div class="panel" style="text-align:center;padding:14px">
        <div class="big gold">مرّروا الموبايل بسرعة</div>
        <p class="muted" style="margin:6px 0 0">الوقت مخفي — اللي تنفجر في إيده يخسر الجولة. جرّبوا المستوى اللي يناسبكم.</p></div>
        <div class="row" style="gap:6px;flex-wrap:wrap;margin:6px 0">
          ${Object.keys(DIF).map(k=>`<button class="btn sm ${dif===k?'':'alt'}" data-dif="${k}" style="flex:1 1 0;white-space:nowrap;font-size:13px;padding:9px 0">${DIF[k].n}</button>`).join('')}
        </div>
        <button class="btn" id="go">ابدأ الجولة</button>
        <div class="panel row" style="justify-content:space-between;margin-top:8px;padding:8px 12px">
          <span class="muted">الجولة <b class="gold">${round}</b></span>
          <span class="muted">${tl?'أكتر واحد: <b class="gold">'+esc(tl)+'</b> ('+lossOf(tl)+')':'مفيش سجل لسه'}</span></div>`;
      $$('button[data-dif]').forEach(b=>b.onclick=()=>{dif=b.dataset.dif;save();beep(600,.05);draw()});
      $('#go').onclick=start;
      return;
    }
    if(phase==='play'){
      el.innerHTML=`<div class="panel" style="text-align:center;padding:18px 12px">
        <div id="bp" style="width:148px;height:148px;border-radius:50%;margin:0 auto;background:radial-gradient(circle at 34% 28%,#ff9a9a,#a81f1f 72%);animation:ptpulse .9s infinite;display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:800;color:#fff;line-height:1">!</div>
        <div class="big gold" style="margin-top:12px">مرّر بسرعة</div>
        <div class="muted">متسيبهاش في إيدك</div></div>
        <p class="muted" style="text-align:center;font-size:12.5px">المستوى: ${DIF[dif].n} · الجولة ${round}</p>`;
      return;
    }
    if(phase==='boom'){
      const ps=players();
      el.innerHTML=`<div class="panel pop" style="text-align:center;padding:16px;border:1px solid #ff5252;background:#2a0f16">
        <div class="huge" style="color:#ff5252;font-size:52px;line-height:1.1">بوووم</div>
        <div class="muted">الجولة ${round} خلصت</div></div>
        ${ps.length&&!loser?`<div class="panel" style="padding:10px 12px"><div class="muted" style="text-align:center">مين اللي كانت في إيده؟</div>
          <div class="row" style="gap:6px;flex-wrap:wrap;justify-content:center;margin-top:6px">
            ${ps.map((p,i)=>`<button class="btn sm alt" data-lose="${i}" style="flex:0 0 auto;white-space:nowrap;font-size:13px">${esc(p)}</button>`).join('')}
          </div></div>`:''}
        ${loser?`<div class="panel" style="text-align:center;padding:12px"><div class="muted">الخسران</div>
          <div class="big gold" style="font-size:28px;line-height:1.2">${esc(loser)}</div>
          <div class="muted">خد ${lossOf(loser)} قنبلة</div></div>`:''}
        <div class="row" style="gap:6px"><button class="btn sm" id="ag" style="flex:1 1 0;white-space:nowrap">جولة تانية</button><button class="btn sm alt" id="sh" style="flex:1 1 0;white-space:nowrap">شارك</button></div>`;
      $$('button[data-lose]').forEach(b=>b.onclick=()=>pickLoser(+b.dataset.lose));
      $('#ag').onclick=()=>{phase='idle';loser='';draw()};
      $('#sh').onclick=()=>shareResult('potato',res());
      return;
    }
  };
  const go=()=>{
    if(phase!=='play')return;
    t+=tick;
    beep(400+t/70,.05,'square',.08);buzz(16);
    const pr=Math.min(1,t/ms);
    const bp=$('#bp');if(bp)bp.style.animationDuration=Math.max(.18,.9-pr*.7).toFixed(2)+'s';
    if(t>=ms){boom();return}
    tick=Math.max(110,700-pr*560);
    stopT=later(tick,go);
  };
  const start=()=>{
    clearT();
    phase='play';loser='';t=0;tick=700;
    const d=DIF[dif];ms=d.min+rand(d.max-d.min+1);
    beep(700,.09);draw();stopT=later(700,go);
  };
  const boom=()=>{clearT();phase='boom';round++;save();beep(120,.8,'sawtooth',.3);buzz(600);draw()};
  const pickLoser=i=>{
    const p=players()[i];if(!p)return false;
    losses[p]=(+losses[p]||0)+1;loser=p;save();beep(720,.12);draw();return true;
  };
  window.__pt={phase:()=>phase,round:()=>round,fuse:()=>ms,elapsed:()=>t,loser:()=>loser,
    start:()=>start(),boom:()=>boom(),pick:i=>pickLoser(i),res:()=>res(),setFuse:v=>{ms=+v||ms},
    losses:()=>({...losses}),top:()=>topLoser(),setDif:k=>{dif=k;save();draw()},dif:()=>dif};
  draw();
});

/* ===== زجاجة ===== */
add('bottle','لف الإزازة','🍾','ألعاب جماعية','الإزازة بتقف على اسم واحد فعلاً — أسماء الأصحاب حوالين الدايرة ومين تشاور عليه يبدأ',el=>needPlayers(2,()=>{
  const S=640,CX=320,CY=320,R=308;
  let ang=0,spinning=false,winner='',rounds=store.get('btround',0)||0,stopT=null;
  const names=()=>players().slice(0,12);
  const step=()=>2*Math.PI/Math.max(2,names().length);
  const norm=a=>((a%(2*Math.PI))+2*Math.PI)%(2*Math.PI);
  const idxAt=a=>Math.floor(norm(a)/step())%Math.max(2,names().length);
  const COL=['#2c2258','#241a4a'];
  const res=()=>winner?'لف الإزازة — الدور على '+winner:'لف الإزازة';
  el.innerHTML=`<canvas id="bw" width="${S}" height="${S}" style="width:100%;max-width:340px;display:block;margin:0 auto"></canvas>
    <div id="br" class="panel pop" style="display:none;text-align:center;margin-top:8px"></div>
    <button class="btn" id="sp">لف الإزازة</button>
    <p class="muted" style="text-align:center;font-size:12.5px">الإزازة بتشاور على اسم واحد بالظبط — مفيش لخبطة بين اللي بتشاور عليه واللي بيتقال</p>`;
  const cv=$('#bw'),g=cv.getContext('2d');
  const paint=()=>{
    const a=names(),n=a.length,st=step(),win=winner?idxAt(ang):-1;
    g.clearRect(0,0,S,S);
    const bg=g.createRadialGradient(CX,CY-120,60,CX,CY,R+40);
    bg.addColorStop(0,'#1d2750');bg.addColorStop(1,'#070b16');
    g.beginPath();g.arc(CX,CY,R+18,0,7);g.fillStyle=bg;g.fill();
    g.save();g.translate(CX,CY);
    for(let i=0;i<n;i++){
      const a0=-Math.PI/2+i*st,a1=a0+st;
      g.beginPath();g.moveTo(0,0);g.arc(0,0,R,a0,a1);g.closePath();
      g.fillStyle=i===win?'#4a3a12':COL[i%2];g.fill();
      g.strokeStyle='rgba(255,255,255,.07)';g.lineWidth=2;g.stroke();
    }
    g.strokeStyle='#0a1226';g.lineWidth=8;g.beginPath();g.arc(0,0,R,0,7);g.stroke();
    const fs=n<=6?27:n<=8?23:19,cut=n<=8?11:8;
    g.textAlign='center';g.textBaseline='middle';
    a.forEach((p,i)=>{
      const mid=-Math.PI/2+i*st+st/2;
      const x=Math.cos(mid)*R*0.70,y=Math.sin(mid)*R*0.70;
      g.fillStyle=i===win?'#ffd54a':'#e9e2ff';
      g.font='bold '+fs+'px system-ui,sans-serif';
      g.fillText(p.length>cut?p.slice(0,cut)+'…':p,x,y);
    });
    g.restore();
    // bottle
    g.save();g.translate(CX,CY);g.rotate(ang);
    const L=R*0.60;
    const bd=g.createLinearGradient(-16,0,16,0);
    bd.addColorStop(0,'#8a6a1c');bd.addColorStop(.35,'#ffe38a');bd.addColorStop(.62,'#f0cf74');bd.addColorStop(1,'#7a5a12');
    g.beginPath();
    g.moveTo(-15,14);g.lineTo(-15,-L*0.60);g.lineTo(-8,-L*0.80);g.lineTo(-8,-L);g.lineTo(8,-L);g.lineTo(8,-L*0.80);g.lineTo(15,-L*0.60);g.lineTo(15,14);g.closePath();
    g.fillStyle=bd;g.fill();
    g.strokeStyle='#0a1226';g.lineWidth=3;g.stroke();
    g.fillStyle='#2a1d06';g.fillRect(-9,-L-16,18,18);
    g.strokeStyle='#0a1226';g.lineWidth=3;g.strokeRect(-9,-L-16,18,18);
    g.beginPath();g.arc(0,0,20,0,7);g.fillStyle='#120a2a';g.fill();
    g.strokeStyle='#ffd54a';g.lineWidth=4;g.stroke();
    g.restore();
  };
  const showRes=()=>{
    const br=$('#br');if(!br)return;
    br.style.display='block';
    br.innerHTML=`<div class="muted">الدور على</div><div class="big gold" style="font-size:30px;line-height:1.2">${esc(winner)}</div>
      <div class="muted" style="margin-bottom:6px">الجولة ${rounds}</div>
      <div class="row" style="gap:6px"><button class="btn sm" id="bs" style="flex:1 1 0;white-space:nowrap">لف تاني</button><button class="btn sm alt" id="bsh" style="flex:1 1 0;white-space:nowrap">شارك</button></div>`;
    $('#bs').onclick=spin;$('#bsh').onclick=()=>shareResult('bottle',res());
    const mb=$('#sp');if(mb)mb.style.display='none';
  };
  const spin=()=>{
    const n=names().length;
    if(spinning||n<2)return false;
    spinning=true;winner='';
    const br=$('#br');if(br){br.style.display='none';br.innerHTML=''}
    const spb=$('#sp');if(spb){spb.disabled=true;spb.style.opacity='.5';spb.style.display='block'}
    const st=step(),k=rand(n);
    const target=k*st+st*(0.22+Math.random()*0.56);
    const from=ang,turns=3+rand(2);
    const delta=turns*2*Math.PI+norm(target-norm(ang));
    const T=2600,t0=performance.now();
    beep(520,.06);
    const frame=()=>{
      const p=Math.min(1,(performance.now()-t0)/T);
      const e=1-Math.pow(1-p,3);
      ang=from+delta*e;paint();
      if(p<1){stopT=later(16,frame);return}
      ang=target;spinning=false;
      winner=names()[idxAt(ang)];
      rounds++;store.set('btround',rounds);
      beep(880,.18);buzz(160);confetti();
      const b=$('#sp');if(b){b.disabled=false;b.style.opacity='1'}
      paint();showRes();
      return true;
    };
    stopT=later(16,frame);
    return true;
  };
  $('#sp').onclick=spin;
  window.__bt={spin:()=>spin(),spinning:()=>spinning,angle:()=>ang,winner:()=>winner,rounds:()=>rounds,
    names:()=>names(),idx:()=>idxAt(ang),step:()=>step(),res:()=>res(),
    jump:a=>{ang=a;winner=names()[idxAt(a)];rounds++;store.set('btround',rounds);paint();showRes();return winner}};
  paint();
}));

/* ===== من يبدأ؟ ===== */
add('picker','مين يبدأ؟','👆','ألعاب جماعية','اختار واحد يبدأ، أو فرّق الأصحاب فريقين بالعدل',el=>needPlayers(2,()=>{
  let mode=store.get('pkmode','one')||'one';
  let winner='',picking=false,teams=null;
  const lastNow=()=>store.get('pklast','')||'';
  const res=()=>mode==='one'
    ? 'مين يبدأ؟ — الدور على '+(winner||lastNow()||'—')
    : (teams?'فرّق فريقين — '+teams.t1.join(' · ')+' ضد '+teams.t2.join(' · '):'فرّق فريقين');
  const draw=()=>{
    const a=players();
    if(mode==='one'){
      el.innerHTML=`<div class="row" style="gap:6px;margin:4px 0">
        <button class="btn sm" id="m1" style="flex:1 1 0;white-space:nowrap;font-size:13px">مين يبدأ؟</button>
        <button class="btn sm alt" id="m2" style="flex:1 1 0;white-space:nowrap;font-size:13px">فرّق فريقين</button></div>
      <div class="panel" style="text-align:center;padding:16px">
        <div class="muted">الدور على</div>
        <div class="huge gold" id="pk" style="font-size:38px;line-height:1.25">${winner?esc(winner):(lastNow()?esc(lastNow()):'؟')}</div>
        ${winner?'<div class="big" style="color:#4dff87;margin-top:4px">ابدأ انت</div>':'<div class="muted">اضغط واختار</div>'}</div>
      <button class="btn" id="go">${picking?'بيدور...':'اختار'}</button>
      <p class="muted" style="text-align:center;font-size:12.5px">${a.length} لاعبين · آخر اختيار: <b class="gold">${lastNow()?esc(lastNow()):'—'}</b></p>`;
      $('#m1').onclick=()=>{mode='one';store.set('pkmode','one');draw()};
      $('#m2').onclick=()=>{mode='two';store.set('pkmode','two');draw()};
      $('#go').onclick=pickOne;
      if(winner){
        const sh=document.createElement('button');sh.className='btn alt';sh.textContent='شارك';sh.style.marginTop='6px';
        sh.onclick=()=>shareResult('picker',res());el.appendChild(sh);
      }
      return;
    }
    el.innerHTML=`<div class="row" style="gap:6px;margin:4px 0">
      <button class="btn sm alt" id="m1" style="flex:1 1 0;white-space:nowrap;font-size:13px">مين يبدأ؟</button>
      <button class="btn sm" id="m2" style="flex:1 1 0;white-space:nowrap;font-size:13px">فرّق فريقين</button></div>
      ${teams?`<div class="row" style="gap:8px;align-items:stretch">
        <div class="panel" style="flex:1 1 0;min-width:0;padding:10px">
          <div class="muted" style="text-align:center">الفريق الأول</div>
          ${teams.t1.map(p=>`<div class="big" style="font-size:17px;margin:4px 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(p)}</div>`).join('')}
        </div>
        <div class="panel" style="flex:1 1 0;min-width:0;padding:10px">
          <div class="muted" style="text-align:center">الفريق التاني</div>
          ${teams.t2.map(p=>`<div class="big" style="font-size:17px;margin:4px 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(p)}</div>`).join('')}
        </div></div>
      <p class="muted" style="text-align:center;font-size:12.5px">${teams.t1.length} ضد ${teams.t2.length}</p>`
      :`<div class="panel" style="text-align:center;padding:16px"><div class="muted">${a.length} لاعبين جاهزين</div><div class="big gold">اضغط «فرّق»</div></div>`}
      <button class="btn" id="go">${teams?'فرّق تاني':'فرّق فريقين'}</button>`;
    $('#m1').onclick=()=>{mode='one';store.set('pkmode','one');draw()};
    $('#m2').onclick=()=>{mode='two';store.set('pkmode','two');draw()};
    $('#go').onclick=split;
    if(teams){
      const sh=document.createElement('button');sh.className='btn alt';sh.textContent='شارك';sh.style.marginTop='6px';
      sh.onclick=()=>shareResult('picker',res());el.appendChild(sh);
    }
  };
  const pickOne=()=>{
    if(picking)return false;
    picking=true;winner='';
    const go=$('#go');if(go){go.disabled=true;go.textContent='بيدور...'}
    const a=players();
    let n=0;
    const step=()=>{
      const w=$('#pk');if(w)w.textContent=a[rand(a.length)];
      n++;beep(300+n*14,.03);
      if(n<18){later(50+n*9,step);return}
      winner=a[rand(a.length)];
      picking=false;
      store.set('pklast',winner);
      beep(920,.22);buzz(180);confetti();
      draw();
      return true;
    };
    later(60,step);
    return true;
  };
  const split=()=>{
    const a=shuffle(players().slice());
    const t1=[],t2=[];
    a.forEach((p,i)=>{(i%2?t2:t1).push(p)});
    teams={t1,t2};
    beep(720,.1);
    draw();
    return true;
  };
  window.__pk={mode:()=>mode,winner:()=>winner,picking:()=>picking,teams:()=>teams,last:()=>lastNow(),
    pick:()=>pickOne(),split:()=>split(),res:()=>res(),setMode:m=>{mode=m;store.set('pkmode',m);draw()},
    players:()=>players(),draw:()=>draw()};
  draw();
}));

/* ===== عداد النقاط ===== */
add('score','عداد النقاط','🏆','ألعاب جماعية','لوحة نتائج للكوتشينة والدومينو: نقرات سريعة، خطوة 1/5/10، تراجع، وهدف يعلن الفايز',el=>needPlayers(1,()=>{
  let sc=store.get('scores',{})||{},rnd=store.get('scround',1)||1,tgt=store.get('sctarget',0)||0,step=store.get('scstep',1)||1,hist=[],winner='';
  const save=()=>{store.set('scores',sc);store.set('scround',rnd);store.set('sctarget',tgt);store.set('scstep',step)};
  const L=()=>players();
  const val=p=>+sc[p]||0;
  const lead=()=>{const a=L();let b=null;a.forEach(p=>{if(b===null||val(p)>val(b))b=p});return b};
  const reached=()=>{if(!tgt)return '';const a=L();for(const p of a)if(val(p)>=tgt)return p;return ''};
  const res=()=>{
    const a=L().slice().sort((x,y)=>val(y)-val(x));
    return 'عداد النقاط — بعد '+rnd+' جولة: '+a.map(p=>p+' '+val(p)).join(' · ')+(winner?' — الفايز '+winner:'');
  };
  const hit=(i,d)=>{
    const p=L()[i];if(!p)return false;
    const delta=d*step;
    sc[p]=val(p)+delta;hist.push({p,d:delta});if(hist.length>40)hist.shift();
    beep(delta>0?820:380,.06);save();
    const w=reached();
    if(w&&w!==winner){winner=w;beep(940,.22);buzz(220);confetti()}
    draw();return true;
  };
  const undo=()=>{const h=hist.pop();if(!h)return false;sc[h.p]=val(h.p)-h.d;winner='';save();draw();return true};
  const newRound=()=>{L().forEach(p=>sc[p]=0);rnd++;hist=[];winner='';save();draw()};
  const setTgt=v=>{tgt=+v||0;winner=reached();save();draw()};
  const setStep=v=>{step=+v||1;save();draw()};
  const draw=()=>{
    const a=L(),ld=lead(),multi=a.length>1;
    el.innerHTML=`<div class="panel" style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:8px 12px">
      <span class="muted">الجولة <b class="gold">${rnd}</b></span>
      <span class="muted">الهدف <b class="gold">${tgt?tgt:'بلا'}</b></span>
      <span class="muted">الخطوة <b class="gold">${step}</b></span></div>
    <div class="row" style="gap:6px;flex-wrap:wrap;margin:6px 0">
      ${[1,5,10].map(v=>`<button class="btn sm ${step===v?'':'alt'}" data-step="${v}" style="flex:1 1 0;white-space:nowrap;font-size:13px;padding:8px 0">خطوة ${v}</button>`).join('')}
    </div>
    <div class="row" style="gap:6px;flex-wrap:wrap;margin:6px 0">
      ${[0,10,20,30,50].map(v=>`<button class="btn sm ${tgt===v?'':'alt'}" data-tgt="${v}" style="flex:1 1 0;white-space:nowrap;font-size:12.5px;padding:8px 0">${v||'بلا هدف'}</button>`).join('')}
    </div>
    ${winner?`<div class="panel pop" style="text-align:center;border:1px solid #ffd54a;padding:10px"><div class="muted">الفايز</div><div class="big gold" style="font-size:30px;line-height:1.2">${esc(winner)}</div></div>`:''}
    ${a.map((p,i)=>`<div class="panel" style="display:flex;align-items:center;gap:8px;padding:8px 10px;margin:6px 0">
      <div style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:17px;font-weight:700">${multi&&p===ld?'<span style="color:#ffd54a">● </span>':''}${esc(p)}</div>
      <b class="gold" style="font-size:26px;min-width:46px;text-align:center">${val(p)}</b>
      <button class="btn sm alt" data-i="${i}" data-d="-1" style="flex:0 0 48px;padding:9px 0;font-size:20px">−</button>
      <button class="btn sm" data-i="${i}" data-d="1" style="flex:0 0 48px;padding:9px 0;font-size:20px">+</button>
    </div>`).join('')}
    <div class="row" style="gap:6px;flex-wrap:wrap;margin:8px 0 4px">
      <button class="btn sm alt" id="scu" style="flex:1 1 0;white-space:nowrap;font-size:13px">تراجع</button>
      <button class="btn sm alt" id="scp" style="flex:1 1 0;white-space:nowrap;font-size:13px">ضيف لاعبين</button>
      <button class="btn sm alt" id="scz" style="flex:1 1 0;white-space:nowrap;font-size:13px">جولة جديدة</button>
    </div>
    ${winner?`<div class="row" style="margin-top:6px"><button class="btn" id="scs">شارك النتيجة</button></div>`:''}
    <p class="muted" style="text-align:center;font-size:12.5px;margin-top:8px">النقاط بتتحفظ لوحدها — ارجع للعبة تاني وهتلاقيها زي ما هي</p>`;
    $$('button[data-step]').forEach(b=>b.onclick=()=>setStep(b.dataset.step));
    $$('button[data-tgt]').forEach(b=>b.onclick=()=>setTgt(b.dataset.tgt));
    $$('button[data-i]').forEach(b=>b.onclick=()=>hit(+b.dataset.i,+b.dataset.d));
    $('#scu').onclick=()=>{if(!undo())beep(260,.08)};
    $('#scp').onclick=()=>openPlayers(()=>{hist=[];winner=reached();draw()});
    $('#scz').onclick=()=>newRound();
    const sb=$('#scs');if(sb)sb.onclick=()=>shareResult('score',res());
  };
  window.__sc={state:()=>({rnd,tgt,step,winner,sc:{...sc},names:L(),vals:L().map(val),res:res(),lead:lead()}),
    hit:(i,d)=>hit(+i,+d),undo:()=>undo(),newRound:()=>newRound(),setTgt:v=>setTgt(v),setStep:v=>setStep(v),res:()=>res(),draw:()=>draw()};
  draw();
}));
