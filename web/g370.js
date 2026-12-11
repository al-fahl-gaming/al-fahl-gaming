/* ===== اعكس ===== */
add('opposite','اعكس','🔄','ألعاب سرعة','سهم بيظهر في النص، وانت لازم تسحب في الاتجاه العكسي بسرعة. صح = نقطة، غلط أو الوقت خلص = محاولة من ٣',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const KEY='fg_opposite_best';
  const DIRS={u:{g:'↑',w:'فوق',o:'u'},d:{g:'↓',w:'تحت',o:'d'},l:{g:'←',w:'شمال',o:'r'},r:{g:'→',w:'يمين',o:'l'}};
  const OPP={u:'d',d:'u',l:'r',r:'l'};
  const KEYS=['u','d','l','r'];
  const LIVES=3,TOTAL=40000;
  let cur='u',score=0,miss=0,over=false,t0=0,left=0,limit=2200,msg='',timer=0,best=0,combo=0,bestCombo=0,best0=0;
  try{best=+(localStorage.getItem(KEY)||0)||0}catch(e){best=0}

  const padFlash=c=>{const p=$('#opPad');if(!p)return;p.style.boxShadow='0 0 0 3px '+c;
    setTimeout(()=>{const q2=$('#opPad');if(q2)q2.style.boxShadow='none'},240)};

  const paint=()=>{
    const a=$('#opA'); if(a)a.textContent=DIRS[cur].g;
    const sc=$('#opS'); if(sc)sc.textContent=ar(score);
    const lv=$('#opL'); if(lv)lv.textContent=ar(LIVES-miss);
    const tm=$('#opT'); if(tm)tm.textContent=ar(Math.max(0,Math.ceil(left/1000)));
    const bs=$('#opB'); if(bs)bs.textContent=ar(best);
    const pb=$('#opP'); if(pb)pb.style.width=Math.max(0,Math.min(100,left/limit*100))+'%';
    const mg=$('#opM'); if(mg)mg.textContent=(combo>=2?('متتالي ×'+ar(combo)+' · '):'')+(msg||('اسحب '+DIRS[OPP[cur]].w));
  };

  const recLine=()=>{
    if(score>best0)return '🏆 رقم جديد';
    if(best0>0)return 'لسه مش أحسن من '+ar(best0);
    return 'لسه مفيش رقم';
  };

  const end=()=>{
    over=true;clearInterval(timer);
    const rl=recLine();
    if(score>best){best=score;try{localStorage.setItem(KEY,String(score))}catch(e){}}
    buzz(90);beep(180,.2,'square',.07);
    el.innerHTML='<div style="display:flex;flex-direction:column;justify-content:center;min-height:56vh">'+
      '<div class="panel" id="opC" style="padding:16px;text-align:center">'+
      '<div style="font-size:20px;font-weight:800">خلصت</div>'+
      '<div class="muted" style="font-size:13.5px;margin-top:6px">جبت '+ar(score)+' نقطة قبل ما تخسر ٣ محاولات</div>'+
      '<div class="muted" style="font-size:12.5px;margin-top:4px">أطول متتالي '+ar(bestCombo)+' · أحسن نتيجة: '+ar(best)+'</div>'+
      '<div style="margin-top:6px;font-weight:800">'+rl+'</div>'+
      '<button class="btn" id="opR" style="margin-top:12px;font-size:16px;padding:11px;max-width:220px">العب تاني</button>'+
      '<button class="btn alt" id="opSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:220px">شارك نتيجتك</button></div></div>';
    $('#opR').onclick=()=>start();
    const sb=$('#opSh');if(sb)sb.onclick=()=>{try{shareResult('opposite','جبت '+ar(score)+' نقطة في «اعكس» بأطول متتالي '+ar(bestCombo)+' 🔄')}catch(e){}};
  };

  const next=()=>{
    let n=cur;
    while(n===cur)n=KEYS[rand(4)];
    cur=n;limit=Math.max(1000,2200-score*45);left=limit;msg='';
  };

  const answer=(d)=>{
    if(over)return false;
    if(d===OPP[cur]){
      score++;combo++;if(combo>bestCombo)bestCombo=combo;
      beep(640+Math.min(score,20)*22,.05,'sine',.05);
      padFlash('#43a047');
      next();paint();return true;
    }
    miss++;combo=0;buzz(50);beep(170,.13,'square',.05);padFlash('#e53935');
    const w=DIRS[OPP[cur]].w;
    if(miss>=LIVES){msg='غلط — كان لازم تسحب '+w;paint();end();return false}
    next();msg='غلط — كان لازم تسحب '+w;paint();return false;
  };

  const tick=()=>{
    if(over)return;
    left-=100;
    if(Date.now()-t0>=TOTAL){paint();end();return}
    if(left<=0){
      miss++;combo=0;padFlash('#e53935');
      buzz(40);beep(170,.1,'square',.04);
      if(miss>=LIVES){msg='الوقت خلص — اسرع';paint();end();return}
      next();msg='الوقت خلص — اسرع';
    }
    paint();
  };

  const start=()=>{
    score=0;miss=0;over=false;msg='';t0=Date.now();limit=2200;cur='u';left=limit;
    combo=0;bestCombo=0;best0=best;
    el.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:76vh;padding:4px 0">'+
      '<div class="panel" style="display:flex;gap:11px;font-size:13px;padding:7px 12px;white-space:nowrap">'+
      '<span>نقط <b class="gold" style="font-size:15px" id="opS">٠</b></span>'+
      '<span>محاولات <b style="font-size:15px" id="opL">٣</b></span>'+
      '<span>ثواني <b style="font-size:15px" id="opT">٠</b></span>'+
      '<span>أحسن <b style="font-size:15px" id="opB">٠</b></span></div>'+
      '<div id="opPad" style="width:min(84vw,320px);height:min(84vw,320px);border-radius:26px;background:radial-gradient(circle at 50% 40%,#2a2350,#171331);border:1px solid rgba(255,255,255,.14);display:flex;flex-direction:column;align-items:center;justify-content:center;touch-action:none;user-select:none;position:relative">'+
      '<div id="opA" style="font-size:86px;line-height:1;font-weight:800;color:#ffd54a">↑</div>'+
      '<div class="muted" style="font-size:12px;margin-top:6px">اسحب في العكس</div></div>'+
      '<div style="width:min(84vw,320px);height:8px;border-radius:6px;background:rgba(255,255,255,.12);overflow:hidden"><div id="opP" style="height:100%;width:100%;background:#ffd54a;transition:width .1s linear"></div></div>'+
      '<div class="panel" id="opM" style="font-size:12.5px;padding:8px;min-height:34px;display:flex;align-items:center;justify-content:center;width:min(94vw,352px);box-sizing:border-box;text-align:center">اسحب تحت</div></div>';
    const pad=$('#opPad');
    let sx=0,sy=0,on=false;
    pad.addEventListener('pointerdown',e=>{on=true;sx=e.clientX;sy=e.clientY;try{pad.setPointerCapture(e.pointerId)}catch(err){}});
    pad.addEventListener('pointerup',e=>{
      if(!on)return;on=false;
      const dx=e.clientX-sx,dy=e.clientY-sy;
      if(Math.abs(dx)<22&&Math.abs(dy)<22)return;
      answer(Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u'));
    });
    pad.addEventListener('pointercancel',()=>{on=false});
    paint();
    clearInterval(timer);
    timer=setInterval(tick,100);
    return true;
  };

  el.__op={
    st:()=>({cur,score,miss,over,left:Math.round(left),limit,best,msg}),
    answer:d=>answer(d),
    tick:n=>{for(let i=0;i<(n||1)&&!over;i++)tick();return {score,miss,over,left:Math.round(left)}},
    reset:()=>{clearInterval(timer);return start()}
  };

  window.__opx={
    st:()=>({cur,score,miss,over,left:Math.round(left),limit,best,best0,combo,bestCombo,msg,
      msgLine:(()=>{const m=$('#opM');return m?m.textContent:''})(),
      cardText:(()=>{const c=$('#opC');return c?c.textContent:''})(),
      padShadow:(()=>{const p=$('#opPad');return p?p.style.boxShadow:''})(),
      want:()=>OPP[cur]}),
    answer:d=>answer(d),
    tick:n=>{for(let i=0;i<(n||1)&&!over;i++)tick();return {score,miss,over,left:Math.round(left)}},
    endNow:()=>{miss=LIVES;end();return true},
    dismiss:()=>{const b=$('#opR');if(b){b.click();return true}return false},
    share:()=>{const b=$('#opSh');if(b){b.click();return true}return false},
    cardText:()=>{const c=$('#opC');return c?c.textContent:''},
    restart:()=>{clearInterval(timer);return start()},
    freeze:()=>{clearInterval(timer);return true}
  };

  start();
});
