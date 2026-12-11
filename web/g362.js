/* ===== ظبّط الساعة ===== */
add('setclock','ظبّط الساعة','🕒','ألعاب ذكاء','الوقت مكتوب قدامك والعقارب على غير مزاجها. اسحب عقرب الدقايق من بره العلبة وعقرب الساعة من جوّه — أو استخدم أزرار + و− — لحد ما تطابق الوقت المطلوب، وبعدين دوس تحقق',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ad=n=>String(n).replace(/[0-9]/g,d=>AR[d]);
  const two=n=>(n<10?'0':'')+n;
  const ltr=v=>'<span dir="ltr" style="unicode-bidi:bidi-override;direction:ltr">'+v+'</span>';
  const ROUNDS=10;

  let h=12,m=0,th=3,tm=30,round=1,ok=0,miss=0,streak=0,bestStreak=0,over=false,locked=false,msg='',mistakes=[],t0=Date.now(),drag=false,pending=null;
  let rec=+(store.get('scbest',0)||0);
  if(!rec){try{rec=+(localStorage.getItem('fg_setclock_best')||0)||0}catch(e){rec=0}}

  const dur=n=>{const hh=Math.floor(n/60),mm=n%60;if(hh&&mm)return ad(hh)+' ساعة و'+ad(mm)+' دقيقة';if(hh)return ad(hh)+' ساعة';return ad(mm)+' دقيقة'};
  const faceEl=()=>$('#scF',el);

  const clockHTML=()=>{
    let ticks='',mins='';
    for(let i=0;i<60;i++){
      const a=i*6;
      const big=i%5===0;
      mins+='<div style="position:absolute;inset:0;transform:rotate('+a+'deg)"><div style="position:absolute;left:50%;top:5px;width:'+(big?2:1)+'px;height:'+(big?9:5)+'px;margin-left:'+(big?-1:-0.5)+'px;border-radius:1px;background:rgba(255,255,255,'+(big?'.5':'.2')+')"></div></div>';
    }
    for(let i=0;i<12;i++){
      const a=i*30;
      ticks+='<div style="position:absolute;inset:0;transform:rotate('+a+'deg)"><div style="position:absolute;left:50%;top:20px;transform:translateX(-50%) rotate('+(-a)+'deg);font-size:15px;font-weight:800;color:rgba(255,255,255,.72)">'+ad(i===0?12:i)+'</div></div>';
    }
    return '<div id="scF" style="position:relative;width:198px;height:198px;border-radius:50%;background:radial-gradient(circle at 50% 38%,#2f2758,#191533);border:2px solid rgba(255,255,255,.2);box-shadow:inset 0 6px 20px rgba(0,0,0,.5),0 6px 16px rgba(0,0,0,.35);touch-action:none;cursor:grab">'+
      mins+ticks+
      '<div style="position:absolute;left:50%;top:50%;width:58%;height:58%;transform:translate(-50%,-50%);border-radius:50%;border:1px dashed rgba(255,255,255,.12)"></div>'+
      '<div id="scHW" style="position:absolute;inset:0;transform:rotate(0deg);will-change:transform"><div style="position:absolute;left:50%;bottom:50%;width:7px;height:52px;margin-left:-3.5px;border-radius:4px;background:linear-gradient(180deg,#ffd54a,#e0a800);box-shadow:0 0 8px rgba(255,213,74,.35)"></div></div>'+
      '<div id="scMW" style="position:absolute;inset:0;transform:rotate(0deg);will-change:transform"><div style="position:absolute;left:50%;bottom:50%;width:4px;height:76px;margin-left:-2px;border-radius:3px;background:linear-gradient(180deg,#ffffff,#b9c9e0)"></div></div>'+
      '<div style="position:absolute;left:50%;top:50%;width:13px;height:13px;border-radius:50%;background:#ffd54a;transform:translate(-50%,-50%);box-shadow:0 0 0 3px rgba(255,213,74,.25)"></div></div>';
  };

  const paint=()=>{
    const hw=$('#scHW',el);if(hw)hw.style.transform='rotate('+((h%12)*30+m*0.5)+'deg)';
    const mw=$('#scMW',el);if(mw)mw.style.transform='rotate('+(m*6)+'deg)';
    const hh=$('#scHH',el);if(hh)hh.textContent=ad(h);
    const mm=$('#scMM',el);if(mm)mm.textContent=ad(two(m));
    const tg=$('#scTg',el);if(tg)tg.innerHTML=ltr(ad(th)+':'+ad(two(tm)));
    const nw=$('#scNow',el);if(nw)nw.innerHTML='اللي عندك '+ltr(ad(h)+':'+ad(two(m)));
    const rn=$('#scR',el);if(rn)rn.textContent='جولة '+ad(round)+' من '+ad(ROUNDS);
    const okEl=$('#scOk',el);if(okEl)okEl.textContent='صح '+ad(ok);
    const tmEl=$('#scT',el);if(tmEl)tmEl.textContent='ثواني '+ad(Math.floor((Date.now()-t0)/1000));
    const k=$('#scK',el);
    if(k){if(streak>=2&&!over){k.style.display='';k.innerHTML='متتالي '+ltr('×'+streak)}else{k.style.display='none';k.textContent=''}}
    const ms=$('#scMsg',el);
    if(ms){if(msg){ms.innerHTML=msg}else{ms.textContent='حرّك العقارب لحد الوقت اللي فوق'}}
  };

  const newRound=()=>{
    th=1+rand(12);
    tm=rand(12)*5;
    do{h=1+rand(12);m=rand(12)*5}while(h%12===th%12&&m===tm);
    msg='';
  };

  const angAt=(x,y)=>{
    const f=faceEl();if(!f)return null;
    const r=f.getBoundingClientRect();
    const dx=x-(r.left+r.width/2),dy=y-(r.top+r.height/2);
    let a=Math.atan2(dx,-dy)*180/Math.PI;
    if(a<0)a+=360;
    return {a,rad:Math.sqrt(dx*dx+dy*dy)/(r.width/2)};
  };
  const aim=p=>{
    if(!p||over||locked)return null;
    if(p.rad<=0.62){
      let v=Math.round((p.a-m*0.5)/30);
      v=((v%12)+12)%12;h=v===0?12:v;
    }else{
      const mm=Math.round(p.a/6/5)*5;
      m=((mm%60)+60)%60;
    }
    msg='';paint();
    return {h,m};
  };

  const finish=()=>{
    if(over)return;
    over=true;locked=true;
    const secs=Math.max(1,Math.round((Date.now()-t0)/1000));
    const nr=(rec===0||secs<rec);
    if(nr){rec=secs;store.set('scbest',secs)}
    paint();
    const ms=$('#scMsg',el);if(ms){ms.style.display='none';ms.innerHTML=''}
    let bad='';
    if(mistakes.length){
      const shown=mistakes.slice(-3);
      bad='<div class="muted" style="font-size:13px;margin-top:9px">غلطت في:</div>'+
        shown.map(x=>'<div style="font-size:14px;margin-top:3px">'+ltr(ad(x.th)+':'+ad(two(x.tm)))+' <span class="muted" style="font-size:12px">(انت '+ltr(ad(x.h)+':'+ad(two(x.m)))+')</span></div>').join('')+
        (mistakes.length>3?'<div class="muted" style="font-size:12px;margin-top:3px">و '+ad(mistakes.length-3)+' كمان</div>':'');
    }
    const card=document.createElement('div');
    card.className='panel pop';card.id='scCard';card.style.textAlign='center';
    card.innerHTML='<div class="big gold">خلصت الـ'+ad(ROUNDS)+' جولات</div>'+
      '<div class="big">ظبّطت '+ad(ok)+' ساعة</div>'+
      '<div class="muted" style="margin:5px 0">أطول متتالية '+ad(bestStreak)+'</div>'+
      '<div class="muted" style="font-size:13px">'+(miss?('غلطت '+ad(miss)+' مرة'):'من غير ولا غلطة')+'</div>'+
      '<div style="margin:7px 0">'+(nr?'<b class="good">رقم قياسي جديد</b>':'<span class="muted">أحسن وقت '+ad(rec)+' ثانية</span>')+'</div>'+
      '<div class="muted" style="font-size:13px">الوقت '+ad(secs)+' ثانية</div>'+bad+
      '<button class="btn" id="scNw" style="margin-top:11px">العب تاني</button>'+
      '<button class="btn alt" id="scSh" style="margin-top:8px">شارك نتيجتك</button>';
    el.insertBefore(card,el.firstChild);
    listen($('#scNw',el),'click',()=>openGame('setclock'));
    listen($('#scSh',el),'click',()=>shareResult('setclock','🕒 ظبّط الساعة: '+ok+' من '+ROUNDS+' في '+secs+' ثانية'));
    confetti();
  };

  const check=()=>{
    if(over||locked)return null;
    if(h%12===th%12&&m===tm){
      ok++;streak++;if(streak>bestStreak)bestStreak=streak;
      beep(660+Math.min(ok,10)*25,.07,'sine',.06);
      let extra='';
      if(m!==0){
        const nx=(h%12)+1;
        extra='<div class="muted" style="font-size:12.5px;margin-top:4px">عقرب الساعة واقف بين '+ad(h)+' و'+ad(nx)+' عشان الدقايق '+ad(m)+'</div>';
      }
      msg='<div><b class="good">صح</b> · '+ltr(ad(h)+':'+ad(two(m)))+' زي المطلوب</div>'+extra;
      if(ok>=ROUNDS){paint();finish();return true}
      locked=true;round++;paint();
      pending=later(1400,()=>{pending=null;if(!over){locked=false;newRound();paint()}});
      return true;
    }
    miss++;streak=0;
    mistakes.push({th,tm,h,m});if(mistakes.length>5)mistakes.shift();
    buzz(60);beep(200,.14,'square',.05);
    const tgt=th*60+tm,mine=h*60+m;
    let d=((tgt-mine)%720+720)%720;
    const fwd=d<=360;
    if(!fwd)d=720-d;
    msg='<div><b class="bad">لأ</b> · المطلوب '+ltr(ad(th)+':'+ad(two(tm)))+' · اللي عندك '+ltr(ad(h)+':'+ad(two(m)))+'</div>'+
      '<div style="font-size:12.5px;margin-top:4px">'+(fwd?'قدّم ':'رجّع ')+dur(d)+'</div>';
    paint();
    return false;
  };

  const bh=d=>{if(over||locked)return;h=((h-1+d)%12+12)%12+1;msg='';paint()};
  const bm=d=>{if(over||locked)return;m=((m+d*5)%60+60)%60;msg='';paint()};

  const onDown=ev=>{if(over||locked)return;drag=true;aim(angAt(ev.clientX,ev.clientY));try{ev.preventDefault()}catch(e){}};
  const onMove=ev=>{if(!drag)return;aim(angAt(ev.clientX,ev.clientY));try{ev.preventDefault()}catch(e){}};
  const onUp=()=>{drag=false};

  const start=()=>{
    round=1;ok=0;miss=0;streak=0;bestStreak=0;over=false;locked=false;msg='';mistakes=[];drag=false;t0=Date.now();
    if(pending){pending();pending=null}
    const old=$('#scCard',el);if(old)old.remove();
    newRound();
    el.innerHTML='<div id="scBody" style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:2px 0 6px">'+
      '<div class="panel" id="scH" style="display:flex;gap:6px 10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px;width:min(94vw,352px);box-sizing:border-box">'+
      '<span id="scR">جولة ١ من ١٠</span><span id="scOk">صح ٠</span><span id="scK" style="display:none;color:#f0c040"></span><span id="scT" class="gold">ثواني ٠</span></div>'+
      '<div class="panel" style="text-align:center;padding:9px 18px">'+
      '<div class="muted" style="font-size:12px">المطلوب</div>'+
      '<div style="font-size:31px;font-weight:800;color:#ffd54a;letter-spacing:1px" id="scTg">—</div></div>'+
      clockHTML()+
      '<div style="text-align:center;font-size:15px;font-weight:700" id="scNow">—</div>'+
      '<div class="muted" style="text-align:center;font-size:11.5px;margin-top:-3px">اسحب بره العلبة = الدقايق · اسحب جوّه = الساعة</div>'+
      '<div style="display:flex;gap:10px;align-items:center;justify-content:center;margin-top:2px">'+
      '<button class="btn" id="scHd" style="font-size:20px;padding:6px 14px;min-width:52px">−</button>'+
      '<div style="min-width:96px;text-align:center"><div class="muted" style="font-size:10.5px">الساعة</div><div style="font-size:19px;font-weight:800" id="scHH">١٢</div></div>'+
      '<button class="btn" id="scHu" style="font-size:20px;padding:6px 14px;min-width:52px">+</button></div>'+
      '<div style="display:flex;gap:10px;align-items:center;justify-content:center">'+
      '<button class="btn" id="scMd" style="font-size:20px;padding:6px 14px;min-width:52px">−</button>'+
      '<div style="min-width:96px;text-align:center"><div class="muted" style="font-size:10.5px">الدقايق</div><div style="font-size:19px;font-weight:800" id="scMM">٠٠</div></div>'+
      '<button class="btn" id="scMu" style="font-size:20px;padding:6px 14px;min-width:52px">+</button></div>'+
      '<button class="btn" id="scC" style="font-size:17px;padding:10px;width:min(88vw,320px);font-weight:800;background:linear-gradient(180deg,#ffd76a,#e8b32e);color:#2a1d00;border:1px solid rgba(0,0,0,.15)">تحقق</button>'+
      '<div class="panel" id="scMsg" style="font-size:12.5px;padding:8px;min-height:34px;display:flex;flex-direction:column;align-items:center;justify-content:center;width:min(94vw,352px);box-sizing:border-box;text-align:center">حرّك العقارب لحد الوقت اللي فوق</div></div>';
    $('#scHd').onclick=()=>bh(-1);
    $('#scHu').onclick=()=>bh(1);
    $('#scMd').onclick=()=>bm(-1);
    $('#scMu').onclick=()=>bm(1);
    $('#scC').onclick=()=>check();
    const f=faceEl();
    if(f){
      f.addEventListener('pointerdown',onDown,{passive:false});
      f.addEventListener('pointermove',onMove,{passive:false});
      window.addEventListener('pointerup',onUp);
      window.addEventListener('pointercancel',onUp);
    }
    paint();
    return true;
  };

  onLeave(()=>{try{window.removeEventListener('pointerup',onUp);window.removeEventListener('pointercancel',onUp)}catch(e){}});

  every(500,()=>{if(!over)paint()});

  window.__scx={
    st:()=>({h,m,th,tm,round,ok,miss,over,locked,streak,bestStreak}),
    target:()=>({th,tm}),
    set:(a,b)=>{h=((Math.round(a)-1)%12+12)%12+1;m=((Math.round(b/5)*5)%60+60)%60;msg='';paint();return {h,m}},
    snap:()=>{h=th;m=tm;msg='';paint();return {h,m}},
    aimAt:(deg,inner)=>{const f=faceEl();if(!f)return null;const r=f.getBoundingClientRect();const rad=(r.width/2)*(inner?0.42:0.86);const x=r.left+r.width/2+Math.sin(deg*Math.PI/180)*rad;const y=r.top+r.height/2-Math.cos(deg*Math.PI/180)*rad;return aim(angAt(x,y))},
    bh:d=>{bh(d);return {h,m}},
    bm:d=>{bm(d);return {h,m}},
    check:()=>check(),
    next:()=>{if(over)return false;if(pending){pending();pending=null}locked=false;newRound();paint();return true},
    reset:()=>{start();return true},
    ready:()=>!over&&!locked,
    msg:()=>{const x=$('#scMsg',el);return x?x.textContent:''},
    hudText:()=>{const x=$('#scH',el);return x?x.textContent:''},
    nowText:()=>{const x=$('#scNow',el);return x?x.textContent:''},
    handAngles:()=>{const a=$('#scHW',el),b=$('#scMW',el);return {hour:a?a.style.transform:'',min:b?b.style.transform:''}},
    card:()=>!!$('#scCard',el),
    cardText:()=>{const c=$('#scCard',el);return c?c.textContent:''},
    best:()=>rec
  };

  start();
});
