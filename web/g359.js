/* ===== البوصلة ===== */
add('compass','البوصلة','🧭','ألعاب ذكاء','لف إبرة البوصلة على الاتجاه المطلوب. كل دوسة بتلف ١٥ درجة، والشمال فوق',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>(AR[+c]===undefined?c:AR[+c])).join('');
  const DIRS=[
    {a:0,n:'شمال'},{a:45,n:'شمال شرق'},{a:90,n:'شرق'},{a:135,n:'جنوب شرق'},
    {a:180,n:'جنوب'},{a:225,n:'جنوب غرب'},{a:270,n:'غرب'},{a:315,n:'شمال غرب'}
  ];
  const NQ=10, STEP=15, TOL=11;
  const rnd=n=>(Math.random()*n)|0;
  const norm=a=>((a%360)+360)%360;

  let qs=[],qi=0,score=0,angle=0,target=0,done=false,lock=false,msg='',t0=0,elapsed=0,best=0;
  let streak=0,maxStreak=0,prevBest=0,rec=false,frozen=false,lastDiff=0,right=0;
  try{best=+(localStorage.getItem('fg_compass_best')||0)||0}catch(e){best=0}

  const dial=()=>{
    const ticks=[];
    for(let i=0;i<12;i++){
      ticks.push('<div style="position:absolute;left:50%;top:4px;width:2px;height:'+(i%3===0?'12px':'7px')+';margin-left:-1px;background:rgba(255,255,255,'+(i%3===0?'.5':'.25')+');transform-origin:50% '+(108)+'px;transform:rotate('+(i*30)+'deg)"></div>');
    }
    return '<div id="cpD" style="position:relative;width:230px;height:230px;border-radius:50%;background:radial-gradient(circle at 50% 45%,#2f2750,#16122b 78%);border:2px solid rgba(255,255,255,.16);box-shadow:inset 0 0 30px rgba(0,0,0,.45)">'+
      ticks.join('')+
      '<div style="position:absolute;left:50%;top:10px;transform:translateX(-50%);font-size:12.5px;font-weight:800;color:#ff8a80">شمال</div>'+
      '<div style="position:absolute;right:8px;top:50%;transform:translateY(-50%);font-size:12px;font-weight:700;color:rgba(255,255,255,.75)">شرق</div>'+
      '<div style="position:absolute;left:50%;bottom:8px;transform:translateX(-50%);font-size:12px;font-weight:700;color:rgba(255,255,255,.75)">جنوب</div>'+
      '<div style="position:absolute;left:8px;top:50%;transform:translateY(-50%);font-size:12px;font-weight:700;color:rgba(255,255,255,.75)">غرب</div>'+
      '<div id="cpN" style="position:absolute;left:50%;top:50%;width:5px;height:92px;margin-left:-2.5px;margin-top:-92px;transform-origin:50% 100%;border-radius:3px;background:linear-gradient(180deg,#ff6b5a,#ffd54a);box-shadow:0 0 12px rgba(255,120,90,.55)"></div>'+
      '<div style="position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.18)"></div>'+
      '</div>';
  };

  const paint=()=>{
    const d=$('#cpD');
    if(!d)return;
    const n=$('#cpN');if(n)n.style.transform='rotate('+angle+'deg)';
    const t=$('#cpT');if(t)t.textContent=qs[qi]?qs[qi].n:'';
    const a=$('#cpA');if(a)a.textContent=ar(angle)+'°';
    const l=$('#cpL');if(l)l.textContent=ar(Math.min(qi+1,NQ));
    const s=$('#cpS');if(s)s.textContent=ar(score);
    const b=$('#cpB');if(b)b.textContent=ar(best);
    const m=$('#cpM');if(m)m.textContent=msg||'لف الإبرة على الاتجاه المطلوب';
  };

  const recLine=()=>rec?'🏆 رقم جديد':(prevBest>0?('أحسن نتيجة قبل كده: '+ar(prevBest)):'لسه مفيش رقم — جرّب تاني');

  const shareLine=()=>'لعبت «البوصلة» 🧭\n'+ar(score)+' من '+ar(NQ)+' صح · أطول سلسلة '+ar(maxStreak)+
    ' · في '+ar(elapsed)+' ثانية'+(rec?'\n🏆 رقم جديد':'');

  const turn=(d)=>{
    if(done||lock)return false;
    angle=norm(angle+d);
    beep(420,.02,'sine',.02);
    paint();
    return true;
  };

  const end=()=>{
    done=true;
    elapsed=Math.round((Date.now()-t0)/1000);
    const sc=score;
    if(sc>prevBest){best=sc;rec=true;try{localStorage.setItem('fg_compass_best',String(sc))}catch(e){}}else{rec=false}
    if(sc>=8){beep(880,.16,'sine',.1);confetti()}else{beep(420,.14,'sine',.06)}
    el.innerHTML='<div id="cpEnd" class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
        '<div class="big good">خلصت البوصلة</div>'+
        '<div style="margin-top:6px;font-size:15px">جبت <b class="gold">'+ar(sc)+'</b> من <b class="gold">'+ar(NQ)+'</b> صح</div>'+
        '<div class="muted" style="margin-top:4px">أطول سلسلة صح: <b class="gold">'+ar(maxStreak)+'</b></div>'+
        '<div class="muted" style="margin-top:2px">'+(elapsed>0?('خلصت في <b class="gold">'+ar(elapsed)+'</b> ثانية'):'خلصت في أقل من ثانية')+'</div>'+
        '<div class="muted" style="margin-top:2px">'+recLine()+'</div>'+
        '<div class="row" style="gap:8px;margin-top:10px">'+
          '<button class="btn" id="cpAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
          '<button class="btn alt" id="cpSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
        '</div>'+
      '</div>'+
      '<div class="panel row" style="justify-content:space-between;gap:6px;padding:9px 12px;margin-bottom:10px">'+
        '<span>صح <b class="gold" id="cpS">'+ar(sc)+'</b></span>'+
        '<span>أحسن <b class="gold" id="cpB">'+ar(best)+'</b></span>'+
      '</div>'+
      '<div class="panel muted" style="padding:10px;text-align:center;font-size:13px">اختار «العب تاني» تجرب من الأول</div>';
    const ag=$('#cpAg');if(ag)ag.onclick=()=>start();
    const sh=$('#cpSh');if(sh)sh.onclick=()=>shareResult('compass',shareLine());
    const c=$('#cpEnd');if(c){try{c.scrollIntoView({block:'center'})}catch(e){}}
  };

  const next=()=>{
    qi++;
    if(qi>=qs.length){end();return}
    msg='';lock=false;
    const q=qs[qi];
    target=q.a;
    const off=45+rnd(18)*15;
    angle=norm(target+(rnd(2)?off:-off));
    paint();
  };

  const submit=()=>{
    if(done||lock||!qs[qi])return false;
    lock=true;
    let diff=Math.abs(norm(angle-target));
    if(diff>180)diff=360-diff;
    lastDiff=diff;
    if(diff<=TOL){
      score++;right++;streak++;if(streak>maxStreak)maxStreak=streak;
      msg='صح! '+qs[qi].n+' = '+ar(target)+'°';beep(880,.1,'sine',.07);
    }else{
      streak=0;
      msg='لأ — '+qs[qi].n+' هو '+ar(target)+'°';buzz(60);beep(200,.14,'square',.05);
      angle=target;
    }
    paint();
    setTimeout(()=>{if(!done&&!frozen)next()},1100);
    return diff<=TOL;
  };

  const start=()=>{
    qs=[];qi=0;score=0;done=false;lock=false;msg='';streak=0;maxStreak=0;lastDiff=0;right=0;rec=false;
    try{prevBest=+(localStorage.getItem('fg_compass_best')||0)||0}catch(e){prevBest=0}
    best=prevBest;
    const pool=DIRS.slice();
    for(let i=0;i<NQ;i++)qs.push(pool[rnd(pool.length)]);
    const q=qs[0];
    target=q.a;
    angle=norm(target+(rnd(2)?1:-1)*(45+rnd(18)*15));
    t0=Date.now();elapsed=0;
    el.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;min-height:76vh;padding:4px 0">'+
      '<div class="panel" style="display:flex;gap:12px;font-size:13px;padding:7px 12px;white-space:nowrap">'+
      '<span>سؤال <b class="gold" style="font-size:16px" id="cpL">١</b> من '+ar(NQ)+'</span>'+
      '<span>صح <b style="font-size:16px" id="cpS">٠</b></span>'+
      '<span>أحسن <b style="font-size:16px" id="cpB">'+ar(best)+'</b></span></div>'+
      '<div class="panel" style="padding:9px 16px;font-size:15px;font-weight:800">اتجه: <span class="gold" id="cpT"></span></div>'+
      dial()+
      '<div class="muted" style="font-size:13px">زاوية الإبرة: <b id="cpA" style="color:#ffd54a"></b></div>'+
      '<div style="display:flex;gap:10px;align-items:center">'+
      '<div class="btn" id="cpL2" style="font-size:16px;padding:10px 14px;white-space:nowrap">− ١٥</div>'+
      '<div class="btn" id="cpGo" style="font-size:14px;padding:10px 22px">تحقق</div>'+
      '<div class="btn" id="cpR2" style="font-size:16px;padding:10px 14px;white-space:nowrap">+ ١٥</div></div>'+
      '<div class="panel" id="cpM" style="font-size:12.5px;padding:8px;min-height:34px;display:flex;align-items:center;justify-content:center;width:min(94vw,352px);box-sizing:border-box">لف الإبرة على الاتجاه المطلوب</div></div>';
    const l2=$('#cpL2');if(l2)l2.onclick=()=>turn(-STEP);
    const r2=$('#cpR2');if(r2)r2.onclick=()=>turn(STEP);
    const go=$('#cpGo');if(go)go.onclick=()=>submit();
    paint();
    return true;
  };

  el.__cp={
    st:()=>({qi,score,done,angle,target,lock,msg}),
    turn:d=>turn(d),
    submit:()=>submit(),
    solve:()=>{if(!qs[qi])return false;let g=0;while(norm(angle)!==norm(target)&&g++<48)turn(STEP);return submit()},
    reset:()=>start()
  };

  window.__cp=()=>({
    st:()=>({qi,score,done,angle,target,lock,msg,streak,maxStreak,lastDiff,rec,prevBest,best}),
    score:()=>score,qi:()=>qi,done:()=>done,over:()=>done,
    streak:()=>streak,maxStreak:()=>maxStreak,
    best:()=>prevBest,rec:()=>rec,
    turn:d=>turn(d),
    submit:()=>submit(),
    solve:()=>{if(!qs[qi])return false;let g=0;while(norm(angle)!==norm(target)&&g++<48)turn(STEP);return submit()},
    adv:()=>{if(!done){next();return true}return false},
    restart:()=>{const r=start();return r},
    freeze:v=>{frozen=!!v},
    card:()=>{const c=$('#cpEnd');return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#cpEnd');return c?c.textContent:''},
    cardFirst:()=>{const c=$('#cpEnd');return !!c&&el.firstElementChild===c},
    hasShare:()=>!!$('#cpSh'),
    share:()=>{const b=$('#cpSh');if(b)b.click();return true},
    shareLine:()=>shareLine(),
    recLine:()=>recLine(),
    hud:()=>{const l=$('#cpL'),s=$('#cpS'),b=$('#cpB');return (l?l.textContent:'-')+'|'+(s?s.textContent:'-')+'|'+(b?b.textContent:'-')},
    render:()=>paint()
  });

  start();
});
