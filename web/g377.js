/* ===== صنّف بسرعة ===== */
add('classify','صنّف بسرعة','🗂️','ألعاب سرعة','كلمة بتظهر وانت تختار تصنيفها الصح بسرعة: فاكهة ولا خضار؟ حيوان ولا طير؟ ٤٥ ثانية وأحسن نتيجة بتتحفظ',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const PAIRS=[
    {a:'فاكهة',b:'خضار',A:['تفاح','موز','عنب','فراولة','مانجو','بطيخ','برتقال','خوخ'],B:['جزر','بصل','طماطم','خيار','بطاطس','باذنجان','فلفل','بقدونس']},
    {a:'حيوان',b:'طير',A:['أسد','قطة','فيل','حصان','كلب','تيس','جمل','أرنب'],B:['حمامة','نسر','بطة','دجاجة','بغبغان','غراب','صقر','وزة']},
    {a:'أرض',b:'بحر',A:['عربية','قطر','طيارة','عجلة','أتوبيس','موتوسيكل'],B:['سمكة','قارب','مركب','حوت','لنش','أخطبوط']},
    {a:'مشروب',b:'أكل',A:['شاي','قهوة','عصير','لبن','سوبيا','كركديه'],B:['رز','فول','كشري','ملوخية','مكرونة','شوربة']},
    {a:'صيف',b:'شتا',A:['شمس','بحر','مصيف','فانلة','مروحة','عرق'],B:['مطر','برد','بطانيا','دفاية','شال','كوفية']},
    {a:'مدرسة',b:'مطبخ',A:['كتاب','قلم','سبورة','فصل','كشكول','شنطة'],B:['طنجرة','معلقة','بوتاجاز','سكينة','صينية','كوباية']}
  ];
  let pi=-1,word='',side='a',score=0,streak=0,bestStreak=0,left=45,over=false,best=0,msg='',timer=0,tries=0,best0=0,busy=false;
  try{best=+(localStorage.getItem('clbest')||0)||0}catch(e){best=0}

  const flashBtn=(n,col)=>{
    const b=$(n===1?'#clA1':'#clA2');if(!b)return;
    b.style.boxShadow='0 0 0 3px '+col;
    b.style.background=col==='#43a047'?'#1f4d2e':'#4a1c1c';
  };
  const clearBtns=()=>{
    [1,2].forEach(n=>{const b=$(n===1?'#clA1':'#clA2');if(b){b.style.boxShadow='';b.style.background=''}});
  };
  const flashMsg=col=>{
    const m=$('#clM');if(!m)return;
    m.style.boxShadow='0 0 0 2px '+col;
    setTimeout(()=>{const m2=$('#clM');if(m2)m2.style.boxShadow=''},260);
  };

  const paint=()=>{
    const sc=$('#clS');if(sc)sc.textContent=ar(score);
    const st=$('#clK');if(st)st.textContent=ar(streak);
    const tm=$('#clT');if(tm){tm.textContent=ar(Math.max(0,left));tm.style.color=left<=10?'#ff8a80':'#ffd54a'}
    const bs=$('#clB');if(bs)bs.textContent=ar(best);
    const mg=$('#clM');if(mg)mg.textContent=msg||'اختار التصنيف الصح';
  };

  const next=()=>{
    let n=pi;
    while(n===pi)n=rand(PAIRS.length);
    pi=n;
    const P=PAIRS[pi];
    side=rand(2)?'a':'b';
    const list=side==='a'?P.A:P.B;
    word=list[rand(list.length)];
    const w=$('#clW');if(w)w.textContent=word;
    const b1=$('#clA1');if(b1)b1.textContent=P.a;
    const b2=$('#clA2');if(b2)b2.textContent=P.b;
    paint();
  };

  const end=()=>{
    over=true;clearInterval(timer);
    const rl=(score>best0)?'🏆 رقم جديد':(best0>0?('لسه مش أحسن من '+ar(best0)):'لسه مفيش رقم');
    if(score>best){best=score;try{localStorage.setItem('clbest',String(best))}catch(e){}}
    buzz(90);beep(180,.2,'square',.07);
    el.insertAdjacentHTML('afterbegin','<div class="panel" id="clC" style="padding:14px;text-align:center;margin-bottom:10px">'+
      '<div style="font-size:19px;font-weight:800">خلص الوقت</div>'+
      '<div class="muted" style="font-size:13px;margin-top:5px">جبت '+ar(score)+' صح وأطول سلسلة '+ar(bestStreak)+'</div>'+
      '<div class="muted" style="font-size:12.5px;margin-top:3px">أحسن نتيجة: '+ar(best)+'</div>'+
      '<div style="margin-top:6px;font-weight:800">'+rl+'</div>'+
      '<button class="btn" id="clN" style="margin-top:10px;font-size:15px;padding:10px;max-width:200px">العب تاني</button>'+
      '<button class="btn alt" id="clSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:200px">شارك نتيجتك</button></div>');
    const b=$('#clN');if(b)b.onclick=()=>start();
    const sb=$('#clSh');if(sb)sb.onclick=()=>{try{shareResult('classify','جبت '+ar(score)+' صح في «صنّف بسرعة» بأطول سلسلة '+ar(bestStreak)+' 🗂️')}catch(e){}};
    paint();
  };

  const pick=s=>{
    if(over||busy)return false;
    tries++;
    if(s===side){
      score++;streak++;if(streak>bestStreak)bestStreak=streak;
      msg=streak>=3?'سلسلة '+ar(streak)+'!':'صح';
      beep(620+Math.min(streak,10)*25,.05,'sine',.05);
      flashMsg('#43a047');
      paint();next();
      return true;
    }
    score=Math.max(0,score-1);streak=0;
    const right=PAIRS[pi][side==='a'?'a':'b'];
    msg='غلط — '+word+' دي '+right;
    buzz(45);beep(160,.12,'square',.05);
    flashBtn(s==='a'?1:2,'#e53935');
    flashBtn(side==='a'?1:2,'#43a047');
    paint();
    busy=true;
    setTimeout(()=>{busy=false;clearBtns();next()},520);
    return false;
  };

  const start=()=>{
    clearInterval(timer);
    score=0;streak=0;bestStreak=0;left=45;over=false;msg='';pi=-1;tries=0;best0=best;busy=false;
    el.innerHTML='<div style="display:flex;flex-direction:column;gap:10px;align-items:center;padding:2px 0">'+
      '<div class="panel" style="display:flex;gap:11px;font-size:12.5px;padding:7px 11px;white-space:nowrap">'+
      '<span>وقت <b class="gold" style="font-size:15px" id="clT">٤٥</b></span>'+
      '<span>صح <b class="good" style="font-size:15px" id="clS">٠</b></span>'+
      '<span>سلسلة <b style="font-size:15px" id="clK">٠</b></span>'+
      '<span>الأفضل <b style="font-size:15px" id="clB">٠</b></span></div>'+
      '<div class="panel" style="width:min(92vw,340px);box-sizing:border-box;text-align:center;padding:16px 10px">'+
      '<div id="clW" style="font-size:26px;font-weight:800;color:#ffd54a">—</div></div>'+
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;width:min(92vw,340px)">'+
      '<button class="btn" id="clA1" style="font-size:17px;padding:16px 4px">—</button>'+
      '<button class="btn" id="clA2" style="font-size:17px;padding:16px 4px">—</button></div>'+
      '<div class="panel" id="clM" style="font-size:12.5px;padding:8px;min-height:32px;display:flex;align-items:center;justify-content:center;width:min(92vw,340px);box-sizing:border-box;text-align:center">اختار التصنيف الصح</div></div>';
    $('#clA1').onclick=()=>pick('a');
    $('#clA2').onclick=()=>pick('b');
    next();
    timer=setInterval(()=>{
      if(over)return;
      left--;paint();
      if(left<=0)end();
    },1000);
    return true;
  };

  el.__cl={
    st:()=>({score,streak,bestStreak,left,over,word,side,pi,tries,best,msg,pair:pi>=0?PAIRS[pi].a+' / '+PAIRS[pi].b:''}),
    pick:s=>pick(s),
    reset:()=>start()
  };

  window.__clsx={
    st:()=>({score,streak,bestStreak,left,over,word,side,pi,tries,best,best0,msg,busy,
      pair:pi>=0?PAIRS[pi].a+' / '+PAIRS[pi].b:'',
      cardText:(()=>{const c=$('#clC');return c?c.textContent:''})(),
      timerColor:(()=>{const t=$('#clT');return t?t.style.color:''})(),
      msgShadow:(()=>{const m=$('#clM');return m?m.style.boxShadow:''})(),
      btnStyle:n=>{const b=$(n===1?'#clA1':'#clA2');return b?(b.getAttribute('style')||''):''}}),
    pick:s=>pick(s),
    tick:n=>{for(let k=0;k<(n||1)&&!over;k++){left--;paint();if(left<=0){end();break}}return left},
    endNow:()=>{end();return true},
    dismiss:()=>{const b=$('#clN');if(b){b.click();return true}return false},
    share:()=>{const b=$('#clSh');if(b){b.click();return true}return false},
    cardText:()=>{const c=$('#clC');return c?c.textContent:''},
    restart:()=>{clearInterval(timer);return start()},
    freeze:()=>{clearInterval(timer);return true}
  };

  start();
});
