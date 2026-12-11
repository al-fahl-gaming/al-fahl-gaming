/* ===== رتّب الجملة ===== */
add('order','رتّب الجملة','🧩','ألعاب كلمات','كلمات الجملة مبعثرة — دوس عليها بالترتيب الصح وكوّن الجملة',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const SENT=[
    'الشمس تشرق من الشرق',
    'القمر يظهر في الليل',
    'الطالب يذهب إلى المدرسة كل صباح',
    'الأم تطبخ الطعام في المطبخ',
    'الفلاح يزرع القمح في الحقل',
    'السمكة تعيش في الماء',
    'الطائر يبني عشه فوق الشجرة',
    'الكتاب موضوع على الطاولة',
    'القطة تنام تحت الكرسي',
    'نحن نلعب الكرة في الحديقة',
    'أبي يعمل في المكتب كل يوم',
    'القطار يتحرك بسرعة كبيرة',
    'المطر ينزل بغزارة في الشتاء',
    'الأطفال يلعبون في الشارع',
    'المعلم يشرح الدرس للتلاميذ',
    'الفريق فاز بالمباراة أمس',
    'الطبيب يعالج المرضى في المستشفى',
    'أنا أحب قراءة الكتب',
    'الجو حار جداً في الصيف',
    'الشجرة الكبيرة في وسط الحديقة',
    'القهوة ساخنة على الطاولة',
    'السيارة الحمراء أمام البيت',
    'الحصان يجري في المزرعة',
    'النحلة تجمع الرحيق من الزهور',
    'الولد كسر الزجاج بالكرة',
    'البنت ترسم صورة جميلة',
    'المسلمون يصلون في المسجد',
    'البحر هادئ في هذا الصباح',
    'التلميذ كتب الواجب بخط جميل',
    'الهاتف يرن بصوت عال',
    'المدرسة قريبة من البيت',
    'الجدة تحكي حكاية جميلة',
    'العامل يبني البيت بالطوب',
    'الطالب ذاكر الدرس بجد',
    'الشاي باللبن مشروب مفضل',
    'النجوم تلمع في السماء',
    'المزارع يسقي الزرع كل يوم',
    'الحقيبة مليانة بالكتب',
    'الطفل يضحك من قلبه',
    'الطيارة تطير فوق السحاب',
    'المسافر وصل المحطة متأخر',
    'الشمس تغيب وراء الجبل',
    'الكتب مفيدة لكل واحد',
    'الماء بارد في الشتاء',
    'الأصدقاء يلعبون كرة القدم'
  ];
  const BANK=SENT.map(s=>s.split(' '));
  const ROUNDS=8;
  let qs=[],qi=0,placed=[],pool=[],ok=0,best=store.get('orderbest',0),over=false,locked=false,msg='',msgOk=false,missed=[],tries=0;

  const cur=()=>qs[qi]||BANK[0];
  const seq=w=>w.map((x,i)=>i).join(',');
  const isRight=()=>placed.map(p=>p.i).join(',')===seq(cur());
  const firstBad=()=>{for(let k=0;k<placed.length;k++)if(placed[k].i!==k)return k;return -1};

  function deal(){
    const w=cur();
    placed=[];locked=false;msg='';msgOk=false;tries=0;
    let ord=shuffle(w.map((x,i)=>i));
    if(ord.join(',')===w.map((x,i)=>i).join(','))ord=ord.slice().reverse();
    pool=ord.map(i=>({i,w:w[i]}));
  }

  const chip=(p,attrs,cls)=>'<button class="btn sm '+(cls||'alt')+'" '+attrs+' style="margin:0;padding:8px 12px;font-size:14.5px;line-height:1.25;max-width:100%">'+p.w+'</button>';

  function paint(){
    const wb=firstBad();
    const line=placed.length?placed.map((p,k)=>'<button class="btn sm" data-p="'+k+'" style="margin:0;padding:8px 12px;font-size:14.5px;line-height:1.25;'+(wb>=0&&k>=wb?'background:#e5484d;color:#fff;border:1px solid #ff8a8a':'background:#ffd54a;color:#1a1030;font-weight:800')+'">'+p.w+'</button>').join(''):'<span class="muted" style="font-size:12.5px">دوس على الكلمات اللي تحت بالترتيب الصح</span>';
    el.innerHTML='<div class="panel row" style="justify-content:space-around;gap:6px;padding:8px 10px"><span>جملة <b class="gold">'+ar(qi+1)+'</b> من '+ar(ROUNDS)+'</span><span>صح <b class="gold">'+ar(ok)+'</b></span><span>الأفضل <b class="gold">'+ar(best)+'</b></span></div>'+
      '<div class="panel" style="padding:12px 10px"><div id="odLine" style="min-height:58px;display:flex;flex-wrap:wrap;gap:7px;justify-content:flex-start;align-items:center;line-height:1.9">'+line+'</div>'+
      '<div style="height:1px;background:#ffffff1f;margin:10px 0"></div>'+
      '<div id="odPool" style="display:flex;flex-wrap:wrap;gap:7px;min-height:40px">'+(pool.length?pool.map((p,k)=>chip(p,'data-k="'+k+'"')).join(''):'<span class="muted" style="font-size:12.5px">—</span>')+'</div>'+
      '<div id="odMsg" style="min-height:36px;margin-top:8px;text-align:center;font-size:13px;color:'+(msgOk?'#69f0ae':'#ffb4b4')+'">'+msg+'</div>'+
      '<div class="row" style="margin-top:2px"><button class="btn sm alt" id="odClear" style="flex:1 1 0;white-space:nowrap">امسح الجملة</button><button class="btn sm alt" id="odSkip" style="flex:1 1 0;white-space:nowrap">جملة تانية</button></div></div>'+
      '<p class="muted" style="text-align:center;font-size:11.5px;margin:8px 0 0;line-height:1.7">دوس على الكلمة في مكانها فوق لو عايز تشيلها وترجعها تاني.</p>';
    const pl=document.querySelectorAll('#odPool button');
    pl.forEach((b,k)=>b.onclick=()=>{if(locked||over)return;placed.push(pool.splice(k,1)[0]);msg='';msgOk=false;if(placed.length===cur().length)check();else paint()});
    document.querySelectorAll('#odLine button[data-p]').forEach(b=>b.onclick=()=>{if(locked||over)return;const k=+b.dataset.p;pool.push(placed.splice(k,1)[0]);msg='';msgOk=false;paint()});
    const cl=$('#odClear');if(cl)cl.onclick=()=>{if(locked||over)return;deal();paint()};
    const sk=$('#odSkip');if(sk)sk.onclick=()=>{if(over)return;next()};
  }

  function check(){
    if(isRight()){
      locked=true;ok++;msgOk=true;msg='تمام! الجملة صح';
      if(tries>0)missed.push(cur().join(' '));
      try{beep(620,.1)}catch(e){}
      paint();later(850,()=>{if(!over)next()});
    }else{
      tries++;msgOk=false;msg='مش مظبوطة — شيل الكلمة الحمرا وجرّب تاني';
      try{beep(280,.12)}catch(e){}
      paint();
    }
  }

  function next(){
    if(!locked&&qi<qs.length&&cur()){const t=cur().join(' ');if(missed.indexOf(t)<0)missed.push(t)}
    qi++;
    if(qi>=qs.length){finish();return}
    deal();paint();
  }

  function finish(){
    over=true;
    best=Math.max(best,ok);store.set('orderbest',best);
    try{beep(320,.12);setTimeout(()=>beep(660,.14),130)}catch(e){}
    el.innerHTML='<div class="panel pop" style="text-align:center;padding:16px 12px"><div class="big" style="font-size:22px">خلصت الجولة</div>'+
      '<div style="font-size:16px;margin-top:8px">رتّبت <b class="gold" style="font-size:22px">'+ar(ok)+'</b> من '+ar(ROUNDS)+'</div>'+
      '<div class="muted" style="margin-top:6px">أحسن نتيجة '+ar(best)+'</div>'+
      '<div class="muted" style="margin-top:8px;font-size:12.5px;line-height:1.7">لو جملة غلطت فيها، اقراها بصوت عالي — هتلاقي الترتيب الصح طالع لوحده.</div></div>'+
      (missed.length?'<div class="panel" style="margin-top:10px;text-align:right"><div class="big" style="font-size:15px;margin-bottom:4px">راجع الجمل دي</div>'+missed.map(t=>'<div style="font-size:13.5px;line-height:1.9;border-bottom:1px solid #ffffff14;padding:5px 0">'+t+'</div>').join('')+'</div>':'')+
      '<div class="row" style="margin-top:10px"><button class="btn" id="odAgain" style="flex:1 1 0;white-space:nowrap">العب تاني</button><button class="btn alt" id="odShare" style="flex:1 1 0;white-space:nowrap">📤 شارك نتيجتك</button></div>';
    $('#odAgain').onclick=start;
    $('#odShare').onclick=()=>shareResult('order','رتّبت '+ar(ok)+' جمل من '+ar(ROUNDS)+' في «رتّب الجملة» على الفحل جيمنج');
  }

  function start(){
    qs=shuffle(BANK).slice(0,Math.min(ROUNDS,BANK.length));
    qi=0;ok=0;over=false;missed=[];tries=0;best=store.get('orderbest',0);
    deal();paint();
  }

  window.__ord={
    bank:BANK.length,rounds:ROUNDS,
    state:()=>({qi,ok,over,locked,msg,placed:placed.map(p=>p.i),pool:pool.map(p=>p.i),answer:cur().join(' '),wrongAt:firstBad(),missed:missed.slice(),tries}),
    nextIdx:()=>pool.findIndex(p=>p.i===placed.length),
    next,
    solve:()=>{while(pool.length&&!locked){const k=pool.findIndex(p=>p.i===placed.length);if(k<0)break;placed.push(pool.splice(k,1)[0]);if(placed.length===cur().length)check();else paint()}}
  };
  start();
});
