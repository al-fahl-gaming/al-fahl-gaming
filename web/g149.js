/* ===== أخضر أحمر ===== */
add('redlight','أخضر أحمر','🚦','ألعاب سرعة','دوس بسرعة وقت النور الأخضر عشان توصل لخط النهاية، وبلاش تدوس والنور أحمر! ٣٠ ثانية. كل دوسة بتحسب زمن ردك، ولو دست على الأحمر بترجع لورا',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]||c).join('');
  const rand=n=>Math.floor(Math.random()*n);
  let p=0,t=30,green=true,over=false,sw=0,greenAt=0,best=0,fastest=0,miss=0,msg='',timerA=0,timerB=0,recent=[],sum=0,cnt=0,taps=0;
  try{best=+(localStorage.getItem('rlbest')||0)||0;fastest=+(localStorage.getItem('rlfast')||0)||0}catch(e){}

  const posPct=v=>6+0.88*Math.max(0,Math.min(100,v));

  const paint=()=>{
    const lt=$('#rlT',el);if(lt)lt.textContent=ar(t);
    const lp=$('#rlP',el);if(lp)lp.textContent=ar(p)+'%';
    const lb=$('#rlB',el);if(lb)lb.style.width=p+'%';
    const lr=$('#rlR',el);if(lr)lr.style.left=posPct(p).toFixed(1)+'%';
    const lf=$('#rlF',el);if(lf)lf.textContent=fastest?ar(fastest):'—';
    const lav=$('#rlAv',el);if(lav)lav.textContent=cnt?ar(Math.round(sum/cnt)):'—';
    const lbst=$('#rlS2',el);if(lbst)lbst.textContent=ar(best);
    const lm=$('#rlM',el);if(lm)lm.textContent=msg||(green?'دوس بسرعة!':'استنى النور الأخضر');
    const chips=$('#rlC',el);
    if(chips)chips.innerHTML=recent.map((v,i)=>'<span style="font-size:11px;font-weight:700;padding:2px 8px;border-radius:8px;background:#ffffff14;border:1px solid #ffffff22">'+ar(v)+' م.ث</span>').join('');
    const lc=$('#rlL',el);
    if(lc){
      lc.style.background=green?'radial-gradient(circle at 50% 35%,#8dffab,#14601f)':'radial-gradient(circle at 50% 35%,#ff9a9a,#7d1010)';
      lc.style.boxShadow=green?'0 0 46px rgba(70,255,130,.55)':'0 0 46px rgba(255,70,70,.5)';
    }
    const lw=$('#rlW',el);
    if(lw){lw.textContent=green?'أخضر':'أحمر';lw.style.color=green?'#d6ffe0':'#ffd6d6'}
  };

  const end=()=>{
    if(over)return;
    over=true;clearInterval(timerA);clearInterval(timerB);
    const sc=p+(p>=100?t*2:0);
    const rec=sc>best;
    if(rec){best=sc;try{localStorage.setItem('rlbest',String(best))}catch(e){}}
    buzz(90);beep(170,.2,'square',.07);
    const hb=$('#rlG',el);if(hb)hb.style.display='none';
    const old=$('#rlCard',el);if(old)old.remove();
    const card=document.createElement('div');
    card.id='rlCard';card.className='panel';
    card.style.cssText='padding:14px;text-align:center;width:min(94vw,352px);box-sizing:border-box';
    card.innerHTML='<div style="font-size:19px;font-weight:800">'+(p>=100?'وصلت خط النهاية 🏁':'خلص الوقت')+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:5px">نقاطك '+ar(sc)+(rec?' — رقم قياسي':'')+'</div>'+
      '<div class="muted" style="font-size:12.5px;margin-top:3px">أسرع رد: '+(fastest?ar(fastest)+' م.ث':'—')+' · متوسط الرد: '+(cnt?ar(Math.round(sum/cnt))+' م.ث':'—')+'</div>'+
      '<div class="muted" style="font-size:12.5px;margin-top:2px">دوسات: '+ar(taps)+' · دوسات على الأحمر: '+ar(miss)+' · وصلت '+ar(p)+'٪</div>'+
      '<div class="muted" style="font-size:12.5px;margin-top:2px">أحسن نتيجة: '+ar(best)+'</div>'+
      '<div style="display:flex;gap:8px;margin-top:12px;justify-content:center;flex-wrap:wrap">'+
      '<button class="btn sm" id="rlN" style="font-size:15px">العب تاني</button>'+
      '<button class="btn sm alt" id="rlSh" style="font-size:15px">شارك نتيجتك</button></div>';
    el.insertBefore(card,el.firstElementChild);
    $('#rlN',el).onclick=()=>start();
    $('#rlSh',el).onclick=()=>shareResult('redlight','وصلت '+p+'٪ وأسرع رد '+fastest+' م.ث في «أخضر أحمر» على الفحل جيمنج');
    paint();
  };

  const setL=g=>{
    green=g;greenAt=Date.now();msg='';
    const gWin=Math.max(650,1500-p*7)+rand(700);
    sw=Date.now()+(g?gWin:900+rand(1000));
    paint();
  };

  const tap=()=>{
    if(over)return false;
    if(green){
      const rt=Date.now()-greenAt;
      if(!fastest||rt<fastest){fastest=rt;try{localStorage.setItem('rlfast',String(fastest))}catch(e){}}
      recent.push(rt);if(recent.length>3)recent.shift();
      sum+=rt;cnt++;taps++;
      p=Math.min(100,p+3);
      msg='رد '+ar(rt)+' م.ث · تقدمك '+ar(p)+'٪';
      beep(640,.03,'sine',.05);
      paint();
      if(p>=100)end();
      return true;
    }
    p=Math.max(0,p-15);miss++;taps++;
    msg='النور أحمر! رجعت لورا ١٥٪ — استنى الأخضر';
    buzz(50);beep(150,.15,'square',.06);
    const lc=$('#rlL',el);
    if(lc){lc.style.transform='scale(.93)';setTimeout(()=>{if(lc)lc.style.transform=''},170)}
    paint();
    return false;
  };

  const start=()=>{
    clearInterval(timerA);clearInterval(timerB);
    p=0;t=30;over=false;msg='';miss=0;recent=[];sum=0;cnt=0;taps=0;
    const old=$('#rlCard',el);if(old)old.remove();
    let marks='';
    [25,50,75].forEach(m=>{marks+='<div style="position:absolute;top:8px;bottom:4px;left:'+posPct(m).toFixed(1)+'%;width:1px;background:rgba(255,255,255,.16)"></div>'});
    el.innerHTML='<div style="display:flex;flex-direction:column;gap:9px;padding:2px 0;align-items:center">'+
      '<div class="panel" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 8px;font-size:12.5px;padding:8px 10px;text-align:center;width:min(94vw,352px);box-sizing:border-box">'+
      '<span>وقت <b class="gold" id="rlT">٣٠</b></span>'+
      '<span>تقدم <b class="good" id="rlP">٠%</b></span>'+
      '<span>أسرع <b id="rlF">—</b></span>'+
      '<span>متوسط <b id="rlAv">—</b></span></div>'+
      '<div id="rlL" style="width:140px;height:140px;border-radius:50%;display:flex;align-items:center;justify-content:center;transition:background .12s,box-shadow .12s,transform .12s">'+
      '<b id="rlW" style="font-size:20px;font-weight:800;text-shadow:0 1px 3px rgba(0,0,0,.4)">أخضر</b></div>'+
      '<div id="rlTrack" style="position:relative;width:min(90vw,330px);height:40px;border-radius:12px;background:linear-gradient(180deg,rgba(70,130,210,.18),rgba(25,55,110,.26));border:1px solid rgba(255,255,255,.13);overflow:hidden;box-sizing:border-box">'+
      marks+
      '<div style="position:absolute;left:2px;top:6px;font-size:14px">🏁</div>'+
      '<div id="rlR" style="position:absolute;top:8px;left:6%;transform:translateX(-50%);font-size:18px;transition:left .12s">🏃</div></div>'+
      '<div dir="ltr" style="background:#2a1b4d;border-radius:10px;height:16px;overflow:hidden;width:min(90vw,330px)"><div id="rlB" style="height:100%;width:0;background:#ffd54a;transition:width .12s"></div></div>'+
      '<div id="rlC" dir="ltr" style="display:flex;gap:6px;justify-content:center;min-height:20px;flex-wrap:wrap"></div>'+
      '<button class="btn" id="rlG" style="font-size:26px;padding:24px 0;width:min(90vw,330px)">دوس!</button>'+
      '<div class="panel" id="rlM" style="text-align:center;min-height:32px;display:flex;align-items:center;justify-content:center;font-size:12.5px;width:min(90vw,330px);box-sizing:border-box">دوس بسرعة!</div></div>';
    const g=$('#rlG',el);
    g.onpointerdown=e=>{e.preventDefault();tap()};
    setL(true);
    timerA=setInterval(()=>{if(over)return;if(Date.now()>=sw)setL(!green)},100);
    timerB=setInterval(()=>{if(over)return;t--;paint();if(t<=0)end()},1000);
    paint();
    return true;
  };

  window.__rlx={
    st:()=>({p,t,green,over,fastest,miss,taps,best,recent:recent.slice(),avg:cnt?Math.round(sum/cnt):0}),
    tap:()=>tap(),
    setL:g=>{setL(g);return green},
    tick1:()=>{if(over)return t;t--;paint();if(t<=0)end();return t},
    setP:v=>{p=v;paint();return p},
    stop:()=>{clearInterval(timerA);clearInterval(timerB);return true},
    msg:()=>{const m=$('#rlM',el);return m?m.textContent:''},
    runner:()=>{const r=$('#rlR',el);return r?r.style.left:''},
    card:()=>!!$('#rlCard',el),
    cardText:()=>{const c=$('#rlCard',el);return c?c.textContent:''},
    best:()=>best,
    reset:()=>start()
  };

  start();
});
