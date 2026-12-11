/* ===== معلومات الكورة ===== */
add('footyquiz','معلومات الكورة','⚽','ألعاب معلومات','١٠ أسئلة في كل جولة عن الكورة المصرية والعالمية: كأس العالم، الأهلي والزمالك، ونجوم الملعب',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>(AR[+c]===undefined?c:AR[+c])).join('');
  const dec=v=>{const r=Math.round(v*10);return ar(Math.floor(r/10))+'٫'+ar(r%10)};
  const Q=[
    ['مين كسب كأس العالم ٢٠٢٢؟','الأرجنتين',['فرنسا','البرازيل','كرواتيا']],
    ['مين كان هداف كأس العالم ٢٠٢٢؟','كيليان مبابي',['ليونيل ميسي','أوليفييه جيرو','نيمار']],
    ['كام مرة كسبت مصر كأس الأمم الأفريقية؟','٧',['٥','٦','٨']],
    ['مين اللاعب المصري اللي لعب في ليفربول؟','محمد صلاح',['أحمد حسن','محمد أبو تريكة','عمرو زكي']],
    ['فين أقيمت كأس العالم ٢٠١٠؟','جنوب أفريقيا',['البرازيل','ألمانيا','روسيا']],
    ['مين المدرب اللي كسب كأس العالم ٢٠٠٦ مع إيطاليا؟','مارتشيلو ليبي',['فابيو كابيلو','كارلو أنشيلوتي','جوفاني تراباتوني']],
    ['أنهي فريق كسب الدوري الإنجليزي موسم ٢٠١٥-٢٠١٦؟','ليستر سيتي',['تشيلسي','مانشستر سيتي','أرسنال']],
    ['أنهي نادي مصري أكتر فريق كسب دوري أبطال أفريقيا؟','الأهلي',['الزمالك','الإسماعيلي','الترسانة']],
    ['مين كسب الكرة الذهبية ٢٠٢٣؟','ليونيل ميسي',['إيرلينج هالاند','كيليان مبابي','كريم بنزيمة']],
    ['كام لاعب في فريق الكورة جوه الملعب؟','١١',['١٠','١٢','٩']],
    ['أنهي منتخب كسب كأس العالم ٢٠١٤؟','ألمانيا',['الأرجنتين','هولندا','إسبانيا']],
    ['مين هداف الدوري المصري التاريخي؟','حسن الشاذلي',['حسام حسن','محمد أبو تريكة','أحمد حسن']],
    ['فين ملعب برشلونة؟','إسبانيا',['إيطاليا','فرنسا','البرتغال']],
    ['كام دقيقة الشوط الواحد؟','٤٥',['٣٠','٤٠','٥٠']],
    ['أنهي منتخب كسب يورو ٢٠٢٠؟','إيطاليا',['إنجلترا','إسبانيا','فرنسا']],
    ['مين أفضل لاعب في أفريقيا ٢٠٢٢؟','ساديو ماني',['محمد صلاح','رياض محرز','بيير أوباميانج']],
    ['أنهي نادي كسب دوري أبطال أوروبا ٢٠٢٣؟','مانشستر سيتي',['ريال مدريد','إنتر ميلان','بايرن ميونخ']],
    ['كام فريق بيتأهل من كل مجموعة في كأس العالم؟','٢',['١','٣','٤']],
    ['مين أكتر لاعب كسب كرات ذهبية؟','ليونيل ميسي',['كريستيانو رونالدو','بيليه','دييجو مارادونا']],
    ['أنهي منتخب معروف باسم «الفراعنة»؟','مصر',['المغرب','تونس','الجزائر']]
  ];
  const ROUNDS=10;
  let round=0,score=0,q=null,opts=[],locked=false,picked=-1;
  let prevBest=0,fastest=null,rec=false,t0=0,frozen=false,over=false;

  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=(Math.random()*(i+1))|0;const t=a[i];a[i]=a[j];a[j]=t}return a};

  const setup=()=>{
    q=Q[(Math.random()*Q.length)|0];
    opts=shuffle([q[1]].concat(q[2]));
    locked=false;picked=-1;over=false;
  };

  const shareLine=()=>'جبت '+ar(score)+' من '+ar(ROUNDS)+' في «معلومات الكورة» ⚽'+
    (fastest===null?'':(' · أسرع إجابة صح '+dec(fastest)+' ثانية'));

  const paint=()=>{
    el.innerHTML=`<div style="display:flex;flex-direction:column;align-items:center;gap:10px;padding-top:2px">
      <div class="panel" style="display:flex;gap:14px;font-size:13px;padding:7px 12px;white-space:nowrap">
        <span>سؤال <b class="gold" style="font-size:16px" id="fqR">١/١٠</b></span>
        <span>صح <b style="font-size:16px" id="fqS">٠</b></span></div>
      <div class="panel" style="padding:14px 12px;width:min(90vw,340px);box-sizing:border-box;text-align:center;font-size:16px;line-height:1.6">${q[0]}</div>
      <div id="fqO" style="display:flex;flex-direction:column;gap:8px;width:min(90vw,340px)"></div>
      <div class="panel" id="fqM" style="font-size:13px;padding:8px;min-height:40px;display:flex;align-items:center;justify-content:center;width:min(90vw,340px);box-sizing:border-box;text-align:center">اختار الإجابة</div>
      <div class="muted" style="font-size:11.5px">٢٠ سؤال في البنك · ١٠ كل جولة</div></div>`;
    const wrap=$('#fqO');
    opts.forEach((v,i)=>{
      const b=document.createElement('button');
      b.className='btn fqB';
      b.style.cssText='font-size:15px;padding:12px;margin:0;width:100%';
      b.textContent=v;
      b.onclick=()=>pick(i);
      wrap.appendChild(b);
    });
    $('#fqR').textContent=ar(round+1)+'/'+ar(ROUNDS);
    $('#fqS').textContent=ar(score);
    t0=Date.now();
  };

  const finish=()=>{
    over=true;
    if(score>prevBest){rec=true;store.set('fqbest',score)}else{rec=false}
    const title=score>=8?'محلل كورة بجد':(score>=5?'بتفهم في الكورة':'محتاج تتفرج أكتر');
    el.innerHTML='<div class="panel pop" id="fqEnd" style="text-align:center;padding:16px">'+
      '<div class="big good">'+title+'</div>'+
      '<div style="margin-top:6px;font-size:15px">'+ar(score)+' من '+ar(ROUNDS)+' صح</div>'+
      '<div class="muted" style="margin-top:4px">'+(fastest===null?'مفيش إجابة صح خالص':'أسرع إجابة صح: '+dec(fastest)+' ثانية')+'</div>'+
      '<div class="muted" style="margin-top:2px">'+(rec?'🏆 رقم جديد':(prevBest>0?('أحسن نتيجة قبل كده: '+ar(prevBest)+' من '+ar(ROUNDS)):'لسه مفيش رقم — جرّب تاني'))+'</div>'+
      '<div class="row" style="gap:8px;margin-top:12px"><button class="btn" id="fqA" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
      '<button class="btn alt" id="fqSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button></div></div>'+
      '<div class="panel" style="display:flex;gap:14px;font-size:13px;padding:7px 12px;white-space:nowrap;justify-content:center;margin-top:10px">'+
      '<span>سؤال <b class="gold" id="fqR">'+ar(ROUNDS)+'/'+ar(ROUNDS)+'</b></span><span>صح <b id="fqS">'+ar(score)+'</b></span></div>'+
      '<div class="muted" style="font-size:11.5px;text-align:center;margin-top:8px">٢٠ سؤال في البنك · ١٠ كل جولة</div>';
    if(score>=8)confetti();
    const a=$('#fqA');if(a)a.onclick=()=>start();
    const s2=$('#fqSh');if(s2)s2.onclick=()=>shareResult('footyquiz',shareLine());
  };

  const next=()=>{
    round++;
    if(round>=ROUNDS){finish();return false}
    setup();paint();return true;
  };

  const pick=i=>{
    if(locked||over)return false;
    locked=true;picked=i;
    const ok=opts[i]===q[1];
    const dt=(Date.now()-t0)/1000;
    if(ok){score++;if(fastest===null||dt<fastest)fastest=dt;beep(760,.09,'sine',.09)}else{buzz(30);beep(240,.13,'square',.06)}
    $$('.fqB',el).forEach((b,j)=>{
      if(opts[j]===q[1])b.style.background='rgba(109,255,176,.28)';
      else if(j===i)b.style.background='rgba(255,107,107,.26)';
    });
    const s1=$('#fqS');if(s1)s1.textContent=ar(score);
    const m=$('#fqM');if(m)m.textContent=ok?'صح ✓':`لأ، الصح ${q[1]}`;
    setTimeout(()=>{if(locked&&!frozen)next()},ok?700:1400);
    return ok;
  };

  const start=()=>{
    round=0;score=0;fastest=null;rec=false;over=false;frozen=false;
    prevBest=store.get('fqbest',0);
    setup();paint();return true
  };

  el.__fq={
    st:()=>({round,score,q:q.slice(),opts:opts.slice(),locked,picked}),
    pick:i=>pick(i),
    next:()=>next(),
    reset:()=>start(),
    skip:()=>{locked=false;next()}
  };

  window.__fq=()=>({
    st:()=>({round,score,q:q.slice(),opts:opts.slice(),locked,picked,over,best:prevBest,fastest,rec}),
    pick:i=>pick(i),
    right:()=>{const i=opts.indexOf(q[1]);return pick(i>=0?i:0)},
    wrong:()=>{const i=opts.findIndex(v=>v!==q[1]);return pick(i>=0?i:0)},
    next:()=>next(),
    reset:()=>start(),
    skip:()=>{locked=false;next()},
    advance:()=>{if(!locked)return false;next();return true},
    card:()=>!!$('#fqEnd'),
    cardText:()=>{const c=$('#fqEnd');return c?c.textContent:''},
    cardFirst:()=>{const c=$('#fqEnd');return !!c&&el.firstElementChild===c},
    hasShare:()=>!!$('#fqSh'),
    share:()=>{const b=$('#fqSh');if(b)b.click();return true},
    shareLine:()=>shareLine(),
    restart:()=>{start();return true},
    setFastest:v=>{fastest=v},
    freeze:b=>{frozen=!!b},
    hud:()=>{const h=$('#fqR');return h?h.textContent:''},
    hudScore:()=>{const h=$('#fqS');return h?h.textContent:''}
  });

  start();
});
