/* ===== قارن السعر ===== */
add('prices','قارن السعر','💰','ألعاب ذكاء','٣ عروض لنفس المنتج بأوزان وأسعار مختلفة. دوس على العرض اللي سعر الكيلو فيه أرخص — وبعد كل إجابة بتشوف حساب سعر الكيلو لكل عرض والفرق بينهم',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ad=n=>String(n).replace(/[0-9]/g,d=>AR[d]);
  const ltr=v=>'<span dir="ltr" style="unicode-bidi:bidi-override;direction:ltr">'+v+'</span>';
  const ROUNDS=10;
  const QS=[250,500,750,1000,2000];
  const US=[24,26,28,30,32,34,36,38,40,42,44,46,48,50,52,56,60];

  let offers=[],best=0,round=1,ok=0,miss=0,streak=0,bestStreak=0,over=false,answered=false,pick=-1,msg='',mistakes=[],t0=Date.now(),pending=null;
  let bestTime=+(store.get('prbest',0)||0);
  if(!bestTime){try{bestTime=+(localStorage.getItem('fg_prices_best')||0)||0}catch(e){bestTime=0}}

  const unit=o=>o.price/(o.q/1000);
  const unit1=o=>Math.round(unit(o)*10)/10;
  const fmt1=n=>{const v=Math.round(n*10)/10;return ad(Number.isInteger(v)?String(v):v.toFixed(1))};

  const build=()=>{
    for(let tries=0;tries<200;tries++){
      const qs=[];
      while(qs.length<3){const q=QS[rand(QS.length)];if(qs.indexOf(q)<0)qs.push(q)}
      const us=[];while(us.length<3){const u=US[rand(US.length)];if(us.indexOf(u)<0)us.push(u)}
      const os=qs.map((q,i)=>({q,price:Math.max(2,Math.round(q/1000*us[i]))}));
      const ups=os.map(unit);
      const srt=ups.slice().sort((a,b)=>a-b);
      if(srt[1]-srt[0]<2)continue;
      const cheapIdx=ups.indexOf(srt[0]);
      const lowPriceIdx=os.reduce((m,o,i)=>o.price<os[m].price?i:m,0);
      if(cheapIdx===lowPriceIdx)continue;
      offers=os;best=cheapIdx;
      return;
    }
    offers=[{q:500,price:16},{q:750,price:27},{q:1000,price:34}];
    best=0;
  };

  const hud=()=>{
    const rn=$('#upR',el);if(!rn)return;
    rn.textContent='عرض '+ad(round)+' من '+ad(ROUNDS);
    const okl=$('#upOk',el);if(okl)okl.textContent='صح '+ad(ok);
    const tl=$('#upT',el);if(tl)tl.textContent='ثواني '+ad(Math.floor((Date.now()-t0)/1000));
    const k=$('#upK',el);
    if(k){if(streak>=2&&!over){k.style.display='';k.innerHTML='متتالي '+ltr('×'+streak)}else{k.style.display='none';k.textContent=''}}
  };

  const paint=()=>{
    const g=$('#upG',el);if(!g)return;
    const ups=offers.map(unit);
    const mx=Math.max.apply(null,ups);
    let h='';
    offers.forEach((o,i)=>{
      let bd='1px solid rgba(255,255,255,.14)',bg='rgba(255,255,255,.06)';
      if(answered){
        if(i===best){bd='2px solid #3fae7a';bg='rgba(63,174,122,.16)'}
        else if(i===pick){bd='2px solid #c2453a';bg='rgba(194,69,58,.16)'}
      }
      const w=Math.round(ups[i]/mx*100);
      const bc=answered?(i===best?'#3fae7a':'#7fd1ff'):'#7fd1ff';
      h+='<div data-up="'+i+'" style="border:'+bd+';background:'+bg+';border-radius:14px;padding:10px 12px;width:min(92vw,340px);box-sizing:border-box;cursor:pointer">'+
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px">'+
        '<div style="text-align:right"><div style="font-size:16px;font-weight:800">'+ad(o.q)+' جم</div>'+
        '<div class="muted" style="font-size:11.5px;margin-top:2px">'+(answered?fmt1(ups[i])+' ج.م / كجم':'&nbsp;')+'</div></div>'+
        '<div style="font-size:19px;font-weight:800;white-space:nowrap">'+ad(o.price)+' <span style="font-size:12px;opacity:.75">ج.م</span></div></div>'+
        '<div style="height:6px;border-radius:4px;background:rgba(255,255,255,.10);margin-top:8px;overflow:hidden;'+(answered?'':'visibility:hidden')+'">'+
        '<div class="upbar" style="height:100%;width:'+(answered?w:0)+'%;background:'+bc+';border-radius:4px"></div></div></div>';
    });
    g.innerHTML=h;
    Array.prototype.forEach.call(g.querySelectorAll('[data-up]'),b=>{listen(b,'click',()=>answer(+b.dataset.up))});
    const nx=$('#upN',el);if(nx)nx.style.display=answered?'block':'none';
    const ms=$('#upM',el);
    if(ms){if(msg){ms.innerHTML=msg}else{ms.textContent='أنهي عرض سعر الكيلو فيه أرخص؟'}}
    hud();
  };

  const answer=i=>{
    if(over||answered)return null;
    pick=i;answered=true;
    const ups=offers.map(unit);
    const mn=Math.min.apply(null,ups);
    const mine=ups[i];
    if(i===best){
      ok++;streak++;if(streak>bestStreak)bestStreak=streak;
      beep(660+Math.min(ok,10)*25,.07,'sine',.06);
      msg='<div><b class="good">صح</b> · أرخص سعر للكيلو</div>';
    }else{
      miss++;streak=0;
      mistakes.push({offers:offers.map(o=>({q:o.q,price:o.price})),best,ups:ups.slice(),pick:i});
      if(mistakes.length>5)mistakes.shift();
      buzz(60);beep(200,.14,'square',.05);
      msg='<div><b class="bad">لأ</b> · الأرخص هو عرض '+ad(offers[best].q)+' جم ('+fmt1(mn)+' ج.م / كجم) وانت اخترت '+fmt1(mine)+'</div>';
    }
    const diff=Math.round((mine-mn)*10)/10;
    msg+='<div style="margin-top:5px;font-size:12.5px;line-height:1.7">'+
      offers.map((o,k)=>'عرض '+ad(o.q)+' جم بـ '+ad(o.price)+' ج.م ← الكيلو بـ '+ltr(ad(o.price)+' ÷ '+ad(String(o.q/1000))+' = '+fmt1(ups[k]))).join('<br>')+'</div>';
    if(i!==best&&diff>0){msg+='<div class="muted" style="font-size:12px;margin-top:4px">اختيارك أغلى بـ '+fmt1(diff)+' ج.م في الكيلو</div>'}
    paint();
    if(round>=ROUNDS){pending=later(1500,()=>{pending=null;finish()})}
    else{pending=later(2000,()=>{pending=null;nextRound()})}
    return i===best;
  };

  const nextRound=()=>{
    if(over)return false;
    round++;answered=false;pick=-1;msg='';
    build();paint();
    return true;
  };

  const finish=()=>{
    if(over)return;
    over=true;
    const secs=Math.max(1,Math.round((Date.now()-t0)/1000));
    const nr=(bestTime===0||secs<bestTime);
    if(nr){bestTime=secs;store.set('prbest',secs)}
    paint();
    const ms=$('#upM',el);if(ms){ms.style.display='none';ms.innerHTML=''}
    const g=$('#upG',el);if(g)g.innerHTML='';
    const nx=$('#upN',el);if(nx)nx.style.display='none';
    let bad='';
    if(mistakes.length){
      const shown=mistakes.slice(-3);
      bad='<div class="muted" style="font-size:13px;margin-top:9px">غلطت في:</div>'+
        shown.map(x=>{
          const bq=x.offers[x.best].q;
          return '<div style="font-size:14px;margin-top:3px">'+x.offers.map(o=>ad(o.q)+' جم').join(' · ')+' <span class="muted" style="font-size:12px">(الأرخص '+ad(bq)+' جم)</span></div>';
        }).join('')+
        (mistakes.length>3?'<div class="muted" style="font-size:12px;margin-top:3px">و '+ad(mistakes.length-3)+' كمان</div>':'');
    }
    const card=document.createElement('div');
    card.className='panel pop';card.id='upCard';card.style.textAlign='center';
    card.innerHTML='<div class="big gold">خلصت الـ'+ad(ROUNDS)+' عروض</div>'+
      '<div class="big">عرفت الأرخص '+ad(ok)+' مرة</div>'+
      '<div class="muted" style="margin:5px 0">أطول متتالية '+ad(bestStreak)+'</div>'+
      '<div class="muted" style="font-size:13px">'+(miss?('غلطت '+ad(miss)+' مرة'):'من غير ولا غلطة')+'</div>'+
      '<div style="margin:7px 0">'+(nr?'<b class="good">رقم قياسي جديد</b>':'<span class="muted">أحسن وقت '+ad(bestTime)+' ثانية</span>')+'</div>'+
      '<div class="muted" style="font-size:13px">الوقت '+ad(secs)+' ثانية</div>'+bad+
      '<button class="btn" id="upNw" style="margin-top:11px">العب تاني</button>'+
      '<button class="btn alt" id="upSh" style="margin-top:8px">شارك نتيجتك</button>';
    el.insertBefore(card,el.firstChild);
    listen($('#upNw',el),'click',()=>openGame('prices'));
    listen($('#upSh',el),'click',()=>shareResult('prices','💰 قارن السعر: '+ok+' من '+ROUNDS+' في '+secs+' ثانية'));
    confetti();
  };

  const start=()=>{
    round=1;ok=0;miss=0;streak=0;bestStreak=0;over=false;answered=false;pick=-1;msg='';mistakes=[];t0=Date.now();
    if(pending){pending();pending=null}
    const old=$('#upCard',el);if(old)old.remove();
    build();
    el.innerHTML='<div id="upBody" style="display:flex;flex-direction:column;align-items:center;gap:9px;padding:2px 0 6px">'+
      '<div class="panel" id="upH" style="display:flex;gap:6px 10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px;width:min(94vw,352px);box-sizing:border-box">'+
      '<span id="upR">عرض ١ من ١٠</span><span id="upOk">صح ٠</span><span id="upK" style="display:none;color:#f0c040"></span><span id="upT" class="gold">ثواني ٠</span></div>'+
      '<div class="panel" style="padding:9px 12px;font-size:12.5px;text-align:center;width:min(94vw,352px);box-sizing:border-box">'+
      'نفس المنتج ب٣ عروض. الأرخص سعر مكتوب مش دايمًا هو الأوفر — قارن سعر الكيلو.</div>'+
      '<div id="upG" style="display:flex;flex-direction:column;gap:9px;align-items:center"></div>'+
      '<button class="btn" id="upN" style="display:none;font-size:16px;padding:10px;width:min(88vw,340px);font-weight:800;background:linear-gradient(180deg,#ffd76a,#e8b32e);color:#2a1d00;border:1px solid rgba(0,0,0,.15)">كمل</button>'+
      '<div class="panel" id="upM" style="font-size:12.5px;padding:8px;min-height:34px;display:flex;flex-direction:column;align-items:center;justify-content:center;width:min(94vw,352px);box-sizing:border-box;text-align:center">أنهي عرض سعر الكيلو فيه أرخص؟</div></div>';
    const nx=$('#upN',el);if(nx)listen(nx,'click',()=>nextRound());
    paint();
    return true;
  };

  every(500,()=>{if(!over)hud()});

  window.__prx={
    st:()=>({round,ok,miss,over,answered,pick,best,streak,bestStreak,bestTime}),
    offers:()=>offers.map(o=>({q:o.q,price:o.price})),
    units:()=>offers.map(o=>Math.round(unit(o)*100)/100),
    best:()=>best,
    answer:i=>answer(i),
    pick:i=>{const b=el.querySelector('#upG [data-up="'+i+'"]');if(b){b.click();return true}return null},
    next:()=>{if(pending){pending();pending=null}if(over)return false;if(!answered)return false;nextRound();return true},
    ready:()=>!over&&!answered,
    msg:()=>{const m=$('#upM',el);return m?m.textContent:''},
    hudText:()=>{const h=$('#upH',el);return h?h.textContent:''},
    bars:()=>{const g=$('#upG',el);return g?Array.prototype.map.call(g.querySelectorAll('.upbar'),b=>b.style.width):[]},
    card:()=>!!$('#upCard',el),
    cardText:()=>{const c=$('#upCard',el);return c?c.textContent:''},
    bestSaved:()=>bestTime,
    finish:()=>{if(pending){pending();pending=null}finish();return true}
  };

  start();
});
