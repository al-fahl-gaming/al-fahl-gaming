/* ===== المعدّل ===== */
add('rates','المعدّل','⏱️','ألعاب ذكاء','أسئلة معدّل من الحياة: سرعة العربية، شغل العمال، واستهلاك البنزين. فكّر قبل ما تجاوب — فيه أسئلة مقلوبة (عمال أقل = أيام أكتر)',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>(AR[+c]===undefined?c:AR[+c])).join('');
  const KEY='fg_rates_best';
  const SKEY='fg_rates_streak';
  const ROUNDS=10;
  let q='',ans=0,opts=[],correct=0,unit='',round=1,ok=0,miss=0,over=false,answered=false,pick=-1,msg='',t0=0,timer=0,best=0;
  let streak=0,bestStreak=0,prevStreak=0,bestSecs=0,recStreak=false,recTime=false,secs=0,forceSecs=null,frozen=false;
  try{best=+(localStorage.getItem(KEY)||0)||0}catch(e){best=0}
  try{prevStreak=+(localStorage.getItem(SKEY)||0)||0}catch(e){prevStreak=0}

  const uniq4=(a,ds)=>{
    const out=[a];
    for(const d of ds){if(out.length>=4)break;if(d>0&&out.indexOf(d)<0)out.push(d)}
    let k=1;
    while(out.length<4){const v=a+k*7;if(out.indexOf(v)<0)out.push(v);k++}
    return out;
  };
  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rand(i+1);const t=a[i];a[i]=a[j];a[j]=t}return a};

  let lastQ='';
  const typeOff=rand(3);
  const build=()=>{
    for(let t=0;t<6;t++){build1();if(q!==lastQ)break}
    lastQ=q;
  };
  const build1=()=>{
    const kind=(round+typeOff)%3;
    if(kind===0){
      const s=[40,45,50,55,60,70,80,90,100,120][rand(10)];
      const t=2+rand(5);
      const d=s*t;
      q='عربية مشت '+ar(d)+' كم في '+ar(t)+' ساعة. سرعتها في الساعة كام؟';
      ans=s;unit='كم/ساعة';
      opts=uniq4(ans,[ans*2,Math.max(1,Math.round(ans/2)),ans+10,ans+20]);
    }else if(kind===1){
      let w1=3+rand(6),d1=4+rand(9),total=w1*d1,w2=0,d2=0;
      const divs=[];
      for(let x=2;x<w1;x++)if(total%x===0)divs.push(x);
      if(!divs.length){w1=6;d1=8;total=48;divs.push(2,3,4)}
      w2=divs[rand(divs.length)];
      d2=total/w2;
      q=ar(w1)+' عمال خلصوا شغل في '+ar(d1)+' أيام. لو الشغل ده عملوه '+ar(w2)+' عمال بس، هياخد كام يوم؟';
      ans=d2;unit='يوم';
      opts=uniq4(ans,[d1,total,ans*2,ans+3]);
    }else{
      const per=5+rand(11);
      const x=2+rand(4);
      const km=x*100,L=per*x;
      q='عربية بتاخد '+ar(per)+' لتر لكل ١٠٠ كم. في '+ar(km)+' كم هتاخد كام لتر؟';
      ans=L;unit='لتر';
      opts=uniq4(ans,[per,L+5,per*2,per*3]);
    }
    opts=shuffle(opts);
    correct=opts.indexOf(ans);
    pick=-1;answered=false;msg='';
  };

  const paint=()=>{
    const qq=$('#rtQ'); if(qq)qq.textContent=q;
    const g=$('#rtG');
    if(g){
      let h='';
      opts.forEach((v,i)=>{
        let bg='rgba(255,255,255,.07)',bd='1px solid rgba(255,255,255,.14)';
        if(answered){
          if(v===ans){bg='rgba(63,174,122,.2)';bd='2px solid #3fae7a'}
          else if(i===pick){bg='rgba(194,69,58,.18)';bd='2px solid #c2453a'}
        }
        h+='<div data-rt="'+i+'" style="background:'+bg+';border:'+bd+';border-radius:13px;padding:13px 6px;text-align:center;font-size:19px;font-weight:800;cursor:pointer">'+ar(v)+'</div>';
      });
      g.innerHTML=h;
      $$('[data-rt]',g).forEach(b=>{b.onclick=()=>answer(+b.dataset.rt)});
    }
    const rn=$('#rtR'); if(rn)rn.textContent=ar(round)+' من '+ar(ROUNDS);
    const okl=$('#rtOk'); if(okl)okl.textContent=ar(ok);
    const tl=$('#rtT'); if(tl)tl.textContent=ar(over?secs:Math.floor((Date.now()-t0)/1000));
    const ms=$('#rtM'); if(ms)ms.textContent=msg||'اختار الإجابة الصح';
    const nx=$('#rtN'); if(nx)nx.style.display=answered&&!over?'block':'none';
  };

  const streakLine=()=>{
    if(recStreak)return '🏆 رقم جديد في السلسلة';
    return prevStreak>0?('أطول سلسلة صح قبل كده: '+ar(prevStreak)):'لسه مفيش سلسلة مسجلة';
  };
  const timeLine=()=>{
    if(ok<ROUNDS)return 'محتاج تجيب الـ'+ar(ROUNDS)+' صح كلهم عشان الوقت يتحسب';
    if(recTime)return '🏆 أسرع وقت جديد';
    return bestSecs>0?('أسرع وقت قبل كده: '+ar(bestSecs)+' ثانية'):'لسه مفيش وقت مسجل';
  };
  const shareLine=()=>'لعبت «المعدّل» ⏱️\nجبت '+ar(ok)+' من '+ar(ROUNDS)+' في '+ar(secs)+' ثانية · أطول سلسلة صح '+ar(bestStreak)+
    (recStreak?'\n🏆 رقم جديد':'');

  const end=()=>{
    over=true;clearInterval(timer);
    secs=forceSecs!=null?forceSecs:Math.max(1,Math.round((Date.now()-t0)/1000));
    bestSecs=best;
    recStreak=bestStreak>prevStreak&&bestStreak>0;
    if(recStreak){prevStreak=bestStreak;try{localStorage.setItem(SKEY,String(bestStreak))}catch(e){}}
    recTime=ok>=ROUNDS&&(best===0||secs<best);
    if(recTime){best=secs;try{localStorage.setItem(KEY,String(secs))}catch(e){}}
    beep(880,.16,'sine',.1);confetti();
    const c=$('#rtEnd');
    if(c){
      c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
        '<div class="big good">خلصت الأسئلة</div>'+
        '<div style="margin-top:6px;font-size:15px">جبت <b class="gold">'+ar(ok)+'</b> من <b class="gold">'+ar(ROUNDS)+'</b></div>'+
        '<div class="muted" style="margin-top:4px">الوقت: <b class="gold">'+ar(secs)+'</b> ثانية</div>'+
        '<div class="muted" style="margin-top:2px">غلطات: <b class="gold">'+ar(miss)+'</b></div>'+
        '<div class="muted" style="margin-top:2px">أطول سلسلة صح: <b class="gold">'+ar(bestStreak)+'</b></div>'+
        '<div class="muted" style="margin-top:2px">'+streakLine()+'</div>'+
        '<div class="muted" style="margin-top:2px">'+timeLine()+'</div>'+
        '<div class="row" style="gap:8px;margin-top:10px">'+
          '<button class="btn" id="rtAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
          '<button class="btn alt" id="rtSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
        '</div></div>';
      c.style.display='';
      const a=$('#rtAg');if(a)a.onclick=()=>start();
      const s=$('#rtSh');if(s)s.onclick=()=>shareResult('rates',shareLine());
    }
    const wr=$('#rtWrap');if(wr)wr.style.minHeight='0';
    paint();
    try{window.scrollTo(0,0)}catch(e){}
  };

  const answer=(i)=>{
    if(over||answered)return false;
    pick=i;answered=true;
    if(opts[i]===ans){
      ok++;streak++;if(streak>bestStreak)bestStreak=streak;
      msg='صح — '+ar(ans)+' '+unit;beep(660+ok*25,.07,'sine',.06);
    }else{
      miss++;streak=0;
      msg='لأ — الصح '+ar(ans)+' '+unit;buzz(60);beep(200,.14,'square',.05);
    }
    paint();
    return opts[i]===ans;
  };

  const next=()=>{
    if(over||!answered)return false;
    if(round>=ROUNDS){end();return true}
    round++;build();paint();
    return true;
  };

  const start=()=>{
    round=1;ok=0;miss=0;over=false;answered=false;pick=-1;msg='';t0=Date.now();
    streak=0;bestStreak=0;secs=0;recStreak=false;recTime=false;forceSecs=null;
    try{prevStreak=+(localStorage.getItem(SKEY)||0)||0}catch(e){prevStreak=0}
    try{best=+(localStorage.getItem(KEY)||0)||0}catch(e){best=0}
    build();
    el.innerHTML='<div id="rtEnd" style="display:none"></div><div id="rtWrap" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:76vh;padding:4px 0">'+
      '<div class="panel" style="display:flex;gap:11px;font-size:13px;padding:7px 12px;white-space:nowrap">'+
      '<span>سؤال <b class="gold" style="font-size:15px" id="rtR">١ من ١٠</b></span>'+
      '<span>صح <b style="font-size:15px" id="rtOk">٠</b></span>'+
      '<span>ثواني <b style="font-size:15px" id="rtT">٠</b></span></div>'+
      '<div class="panel" style="padding:13px 14px;width:min(92vw,340px);box-sizing:border-box;text-align:center;font-size:15.5px;font-weight:700;line-height:1.8">'+
      '<div id="rtQ"></div></div>'+
      '<div id="rtG" style="display:grid;grid-template-columns:1fr 1fr;gap:9px;width:min(92vw,340px)"></div>'+
      '<button class="btn" id="rtN" style="display:none;font-size:16px;padding:10px;width:min(88vw,340px);font-weight:800;background:linear-gradient(180deg,#ffd76a,#e8b32e);color:#2a1d00;border:1px solid rgba(0,0,0,.15)">كمل</button>'+
      '<div class="panel" id="rtM" style="font-size:12.5px;padding:8px;min-height:34px;display:flex;align-items:center;justify-content:center;width:min(94vw,352px);box-sizing:border-box;text-align:center">اختار الإجابة الصح</div></div>';
    const nb=$('#rtN');if(nb)nb.onclick=()=>next();
    paint();
    clearInterval(timer);
    timer=setInterval(()=>{if(frozen)return;const tl=$('#rtT');if(tl&&!over)tl.textContent=ar(Math.floor((Date.now()-t0)/1000))},500);
    return true;
  };

  el.__rt={
    st:()=>({q,ans,opts:opts.slice(),correct,unit,round,ok,miss,over,answered,pick,best}),
    answer:i=>answer(i),
    next:()=>next(),
    reset:()=>{clearInterval(timer);return start()}
  };

  window.__rt=()=>({
    st:()=>({round,ok,miss,over,answered,streak,bestStreak,best,prevStreak,secs,ans,unit,opts:opts.slice(),correct}),
    round:()=>round,ok:()=>ok,miss:()=>miss,over:()=>over,answered:()=>answered,
    streak:()=>streak,bestStreak:()=>bestStreak,best:()=>best,prevStreak:()=>prevStreak,
    secs:()=>secs,recStreak:()=>recStreak,recTime:()=>recTime,
    q:()=>q,opts:()=>opts.slice(),ans:()=>ans,correctIdx:()=>opts.indexOf(ans),
    right:()=>answer(opts.indexOf(ans)),
    wrong:()=>{for(let i=0;i<opts.length;i++){if(opts[i]!==ans)return answer(i)}return false},
    answer:i=>answer(i),
    next:()=>next(),
    finish:(s)=>{if(typeof s==='number')forceSecs=s;end();return true},
    restart:()=>{clearInterval(timer);return start()},
    freeze:v=>{frozen=!!v},
    card:()=>{const c=$('#rtEnd');return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#rtEnd');return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='rtEnd',
    hasShare:()=>!!$('#rtSh'),
    share:()=>{const b=$('#rtSh');if(b)b.click();return true},
    shareLine:()=>shareLine(),streakLine:()=>streakLine(),timeLine:()=>timeLine(),
    hud:()=>{const a=$('#rtR'),b=$('#rtOk'),c=$('#rtT');return (a?a.textContent:'-')+'|'+(b?b.textContent:'-')+'|'+(c?c.textContent:'-')},
    msg:()=>{const m=$('#rtM');return m?m.textContent:''},
    nextVisible:()=>{const n=$('#rtN');return !!n&&n.style.display!=='none'},
    render:()=>{paint();return true}
  });

  start();
});
