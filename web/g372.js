/* ===== الجسر ===== */
add('bridge','الجسر','🌉','ألعاب مهارة','دوس وانت ماسك عشان الخشبة تطول، وسيبها في الوقت الصح عشان تعمل جسر وتعدي للجزيرة اللي بعدها. قصيرة أوي أو طويلة أوي = تقع',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const KEY='fg_bridge_best';
  const CAP=260;
  let W=320,curW=90,nextW=80,gap=90,L=0,over=false,phase='aim',score=0,best=0,timer=0,msg='';
  let bestAtStart=0,lastDiff=0,verdict='',card=false;
  try{best=+(localStorage.getItem(KEY)||0)||0}catch(e){best=0}

  const vdText=()=>{
    if(!verdict)return '—';
    if(verdict==='ok')return 'مظبوط';
    if(verdict==='short')return 'ناقص '+ar(lastDiff);
    return 'زيادة '+ar(lastDiff);
  };

  const paint=()=>{
    const pl=$('#brPl');if(pl)pl.style.height=L+'px';
    const sc=$('#brS');if(sc)sc.textContent=ar(score);
    const bs=$('#brB');if(bs)bs.textContent=ar(best);
    const dc=$('#brD');if(dc)dc.textContent=vdText();
    const mg=$('#brM');if(mg)mg.textContent=msg||'دوس وامسك لحد ما الخشبة توصل';
  };

  const hold=()=>{
    if(over||phase!=='aim')return false;
    clearInterval(timer);
    timer=setInterval(()=>{
      L=Math.min(L+5,CAP);
      paint();
      if(L>=CAP)release();
    },16);
    return true;
  };

  const cardHtml=()=>{
    const rec=(score>bestAtStart)?'🏆 رقم جديد':(bestAtStart>0?('لسه مش أحسن من '+ar(bestAtStart)):'لسه مفيش رقم');
    return '<div id="brEnd" class="panel" style="padding:16px;text-align:center;margin-bottom:10px">'+
      '<div style="font-size:20px;font-weight:800;color:#ff8a80">وقعت في النهر</div>'+
      '<div class="muted" style="font-size:13.5px;margin-top:6px">عدّيت '+ar(score)+' جزيرة</div>'+
      '<div class="muted" style="font-size:12.5px;margin-top:4px">آخر خشبة: '+vdText()+'</div>'+
      '<div class="muted" style="font-size:12.5px;margin-top:4px">أحسن نتيجة: '+ar(best)+'</div>'+
      '<div style="margin-top:8px;font-size:13.5px;font-weight:800">'+rec+'</div>'+
      '<button class="btn" id="brA" style="margin-top:12px;font-size:16px;padding:11px;max-width:220px">العب تاني</button>'+
      '<button class="btn" id="brSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:220px">شارك نتيجتك</button>'+
      '</div>';
  };

  const showCard=()=>{
    if(!over||card)return false;
    const old=$('#brEnd');if(old)old.remove();
    el.insertAdjacentHTML('afterbegin',cardHtml());
    card=true;
    const nb=$('#brA');if(nb)nb.onclick=()=>start();
    const sh=$('#brSh');
    if(sh)sh.onclick=()=>{try{shareResult('bridge','عدّيت '+ar(score)+' جزيرة في «الجسر» 🌉')}catch(e){}};
    return true;
  };

  const dismiss=()=>{
    const c=$('#brEnd');if(c)c.remove();
    card=false;
    return true;
  };

  const release=()=>{
    if(over||phase!=='aim')return false;
    clearInterval(timer);
    if(L<4){L=4;paint();}
    phase='walk';
    const pl=$('#brPl');if(pl)pl.style.transform='rotate(90deg)';
    const ok=(L>=gap)&&(L<=gap+nextW);
    if(ok){
      score++;verdict='ok';lastDiff=0;
      beep(620,.06,'sine',.05);
      if(score>best){best=score;try{localStorage.setItem(KEY,String(best))}catch(e){}}
      msg='عديت!';
      const p=$('#brP2');if(p)p.style.transform='translateX('+(gap+16)+'px)';
      paint();
      setTimeout(()=>{if(!over)newRound();},320);
      return true;
    }
    over=true;
    if(L<gap){verdict='short';lastDiff=Math.round(gap-L);}
    else{verdict='long';lastDiff=Math.round(L-(gap+nextW));}
    msg='وقعت';
    buzz(90);beep(170,.2,'square',.07);
    if(score>best){best=score;try{localStorage.setItem(KEY,String(best))}catch(e){}}
    paint();
    setTimeout(()=>{if(over)showCard();},300);
    return false;
  };

  const newRound=()=>{
    curW=nextW;
    nextW=60+rand(46);
    gap=Math.min(W-curW-nextW-10,55+score*6+rand(46));
    if(gap<45)gap=45;
    L=0;phase='aim';msg='';
    render();
  };

  const render=()=>{
    const f=$('#brF');
    if(!f)return;
    f.innerHTML=
      '<div style="position:absolute;bottom:0;left:0;width:'+curW+'px;height:70px;background:linear-gradient(#3a3168,#241d45);border-top:3px solid #ffd54a;border-radius:0 6px 0 0"></div>'+
      '<div style="position:absolute;bottom:0;left:'+(curW+gap)+'px;width:'+nextW+'px;height:70px;background:linear-gradient(#3a3168,#241d45);border-top:3px solid #35d07f;border-radius:6px 0 0 0"></div>'+
      '<div id="brPl" style="position:absolute;left:'+(curW-4)+'px;bottom:70px;width:8px;height:'+L+'px;background:#ffd54a;border-radius:4px;transform-origin:bottom center;transition:transform .18s ease,height .05s linear;box-shadow:0 0 10px rgba(255,213,74,.4)"></div>'+
      '<div id="brP2" style="position:absolute;left:'+(curW-26)+'px;bottom:70px;width:16px;height:24px;border-radius:5px;background:#7ee0ff;transition:transform .28s ease;box-shadow:0 0 10px rgba(126,224,255,.5)"></div>';
    paint();
  };

  const start=()=>{
    clearInterval(timer);
    const old=$('#brEnd');if(old)old.remove();
    card=false;bestAtStart=best;verdict='';lastDiff=0;
    W=Math.min(Math.round(window.innerWidth*0.92),344);
    curW=90;nextW=70+rand(40);gap=Math.min(W-curW-nextW-10,80+rand(40));
    L=0;over=false;phase='aim';score=0;msg='';
    el.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;gap:10px;padding:4px 0">'+
      '<div class="panel" style="display:flex;gap:10px;font-size:12.5px;padding:7px 10px;white-space:nowrap">'+
      '<span>عدّيت <b class="gold" style="font-size:15px" id="brS">٠</b></span>'+
      '<span>أحسن <b style="font-size:15px" id="brB">٠</b></span>'+
      '<span>آخر خشبة <b style="font-size:14px" id="brD">—</b></span></div>'+
      '<div id="brF" style="width:'+W+'px;height:300px;border-radius:22px;background:linear-gradient(#1c1740,#0f0c26);border:1px solid rgba(255,255,255,.12);position:relative;overflow:hidden;touch-action:none;user-select:none"></div>'+
      '<div class="panel" id="brM" style="font-size:12.5px;padding:8px;min-height:34px;display:flex;align-items:center;justify-content:center;width:'+W+'px;box-sizing:border-box;text-align:center">دوس وامسك لحد ما الخشبة توصل</div></div>';
    const f=$('#brF');
    f.addEventListener('pointerdown',e=>{e.preventDefault();hold()});
    f.addEventListener('pointerup',e=>{e.preventDefault();release()});
    f.addEventListener('pointercancel',()=>release());
    render();
    return true;
  };

  const api={
    st:()=>({score,over,phase,L:Math.round(L),gap,nextW,curW,W,cap:CAP,best,bestAtStart,lastDiff,verdict,card,msg}),
    setLen:n=>{L=Math.max(0,Math.min(CAP,n));paint();return L},
    hold:()=>hold(),
    release:()=>release(),
    reset:()=>start(),
    dismiss:()=>dismiss(),
    cardText:()=>{const c=$('#brEnd');return c?c.textContent:''}
  };
  el.__br=api;
  window.__brx=api;

  start();
});
