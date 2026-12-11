/* ===== اطوي واخرم ===== */
add('foldpunch','اطوي واخرم','✂️','ألعاب ذكاء','الورقة اتطوت نصين وبعدين اتخرمت وهي مطوية. شوف الخرم مكانه فين وهي مطوية، واختار الشكل اللي هيطلع لما تتفتح',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const ROUNDS=10;
  let round=0,score=0,n=4,mode='both',punch=0,correct=[],opts=[],picked=-1,locked=false;
  let over=false,wrongs=[],tick=0,rec=false,prevBest=0;

  const key=hs=>hs.slice().sort((a,b)=>a-b).join(',');

  const mirror=(pr,pc)=>{
    const out=[[pr,pc]];
    if(mode==='both'||mode==='v')out.push([pr,n-1-pc]);
    if(mode==='both'||mode==='h')out.push([n-1-pr,pc]);
    if(mode==='both')out.push([n-1-pr,n-1-pc]);
    return out.map(([r,c])=>r*n+c);
  };

  const paper=(w,h,marks,width,dotColor)=>{
    const set=new Set(marks);
    let hh='';
    for(let r=0;r<h;r++)for(let c=0;c<w;c++){
      const on=set.has(r*w+c);
      hh+=`<div style="aspect-ratio:1;background:#efeaff;display:flex;align-items:center;justify-content:center">${on?`<div style="width:54%;height:54%;border-radius:50%;background:${dotColor}"></div>`:''}</div>`;
    }
    return `<div style="display:grid;grid-template-columns:repeat(${w},1fr);gap:1px;background:rgba(120,100,180,.4);border:2px solid rgba(120,100,180,.55);border-radius:7px;overflow:hidden;width:${width};box-sizing:border-box">${hh}</div>`;
  };
  const cells=m=>paper(n,n,m,'100%','#2a2140');

  const foldText=()=>mode==='both'?'اتطوت نصين بالطول وبالعرض':(mode==='v'?'اتطوت نصين بالطول':'اتطوت نصين بالعرض');

  const setup=()=>{
    tick++;
    n=round<4?4:6;
    const half=n/2;
    mode=['both','both','v','h'][(Math.random()*4)|0];
    let pr,pc;
    if(mode==='v'){pr=(Math.random()*n)|0;pc=(Math.random()*half)|0}
    else if(mode==='h'){pr=(Math.random()*half)|0;pc=(Math.random()*n)|0}
    else {pr=(Math.random()*half)|0;pc=(Math.random()*half)|0}
    punch=pr*n+pc;
    correct=mirror(pr,pc);
    const pool=[],seen=new Set([key(correct)]);
    const push=hs=>{const k=key(hs);if(!seen.has(k)){seen.add(k);pool.push(hs)}};
    push([pr*n+pc]);
    push(correct.slice(0,2));
    const rot=[[pr,pc],[pc,n-1-pr],[n-1-pr,n-1-pc],[n-1-pc,pr]].map(([r,c])=>r*n+c);
    push(rot);
    const near=mirror(pr,pc).map((x,i)=>i===1?((Math.floor(x/n))*n+((x%n+1)%n)):x);
    push(near);
    const shift=mirror(pr,pc).map((x,i)=>i===2?(((Math.floor(x/n)+1)%n)*n+(x%n)):x);
    push(shift);
    let g=0;
    while(pool.length<3&&g++<20){
      const k=1+((Math.random()*4)|0),hs=[punch];
      for(let j=0;j<k;j++)hs.push((Math.random()*n*n)|0);
      push(hs);
    }
    const pick3=pool.slice(0,3);
    opts=[correct,...pick3].map(hs=>({hs,ok:key(hs)===key(correct)}));
    for(let i=opts.length-1;i>0;i--){const j=(Math.random()*(i+1))|0;const t=opts[i];opts[i]=opts[j];opts[j]=t}
    picked=-1;locked=false;
  };

  const verdict=()=>score>=8?'شوفتك حديد':(score>=5?'مش وحش':'محتاج تدريب');
  const recLine=()=>rec?'رقم جديد في النتيجة':(prevBest>0?'أفضل نتيجة قبل كده: '+ar(prevBest)+' من '+ar(ROUNDS):'لسه مفيش نتيجة مسجلة');
  const shareLine=()=>'اطوي واخرم: صح '+ar(score)+' من '+ar(ROUNDS)+' · '+verdict();

  const showCard=()=>{
    const c=$('#fpEnd',el);
    if(!c)return;
    let rev='';
    if(wrongs.length){
      rev='<div class="muted" style="margin-top:8px">راجع غلطاتك ('+ar(wrongs.length)+')</div>'+
        wrongs.slice(0,3).map(w=>'<div style="font-size:12.5px;margin-top:3px;opacity:.95">سؤال '+ar(w.round)+': ورقة '+ar(w.n)+'×'+ar(w.n)+' '+w.fold+'</div>').join('')+
        (wrongs.length>3?'<div class="muted" style="font-size:12px;margin-top:2px">وفيه '+ar(wrongs.length-3)+' كمان</div>':'');
    }else{
      rev='<div class="good" style="margin-top:8px">مفيش ولا غلطة</div>';
    }
    c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
      '<div class="big '+(score>=5?'good':'bad')+'">'+verdict()+'</div>'+
      '<div class="big gold" style="margin-top:2px">صح '+ar(score)+' من '+ar(ROUNDS)+'</div>'+
      '<div class="muted" style="margin-top:4px">غلطت في '+ar(ROUNDS-score)+' من '+ar(ROUNDS)+'</div>'+
      '<div style="margin-top:4px;font-size:13px">'+recLine()+'</div>'+rev+
      '<div class="row" style="gap:8px;margin-top:10px">'+
        '<button class="btn" id="fpA" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
        '<button class="btn alt" id="fpSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
      '</div></div>';
    c.style.display='';
    const a=$('#fpA',el);if(a)a.onclick=()=>start();
    const s=$('#fpSh',el);if(s)s.onclick=()=>shareResult('foldpunch',shareLine());
    try{window.scrollTo(0,0)}catch(x){}
  };

  const paint=()=>{
    const half=n/2;
    const fw=mode==='h'?n:half,fh=mode==='v'?n:half;
    const fr=(punch/n)|0,fc=punch%n;
    const cellPx=Math.floor(122/Math.max(fw,fh));
    const foldPaper='<div id="fpP">'+paper(fw,fh,[fr*fw+fc],(cellPx*fw)+'px','#e03131')+'</div>';
    el.innerHTML=`<div id="fpEnd" style="display:none"></div>
    <div style="display:flex;flex-direction:column;align-items:center;gap:10px;padding-top:2px">
      <div class="panel" style="display:flex;gap:14px;font-size:13px;padding:7px 12px;white-space:nowrap">
        <span>سؤال <b class="gold" style="font-size:16px" id="fpR">${ar(round+1)} من ${ar(ROUNDS)}</b></span>
        <span>صح <b style="font-size:16px" id="fpS">${ar(score)}</b></span></div>
      <div class="panel" style="display:flex;align-items:center;gap:12px;padding:10px;width:min(90vw,340px);box-sizing:border-box">
        ${foldPaper}
        <div style="flex:1;min-width:0;font-size:12.5px;line-height:1.55">
          <div style="font-weight:800;font-size:13.5px">الورقة ${ar(n)}×${ar(n)}</div>
          <div class="muted">${foldText()}</div>
          <div class="muted" style="margin-top:3px">الخرم في المكان الأحمر</div></div></div>
      <div class="muted" style="font-size:12.5px">لما تتفتح، الأخرام هتكون إزاي؟</div>
      <div id="fpO" style="display:grid;grid-template-columns:repeat(2,1fr);gap:9px;width:min(90vw,340px)"></div>
      <div class="panel" id="fpM" style="font-size:13px;padding:8px;min-height:38px;display:flex;align-items:center;justify-content:center;width:min(90vw,340px);box-sizing:border-box">دوس على الشكل الصح</div></div>`;
    const wrap=$('#fpO');
    opts.forEach((o,i)=>{
      const b=document.createElement('div');
      b.className='panel fpOpt';
      b.style.cssText='padding:8px;cursor:pointer;transition:background .15s';
      b.innerHTML=cells(o.hs);
      b.onclick=()=>pick(i);
      wrap.appendChild(b);
    });
    const r=$('#fpR');if(r)r.textContent=ar(round+1)+' من '+ar(ROUNDS);
    const s=$('#fpS');if(s)s.textContent=ar(score);
  };

  const finish=()=>{
    if(over)return;
    over=true;locked=true;
    rec=score>prevBest;
    if(rec){prevBest=score;try{store.set('fpbest',score)}catch(e){}}
    if(score>=8)confetti();
    showCard();
  };

  const next=()=>{
    round++;
    if(round>=ROUNDS){finish();return false}
    setup();paint();return true;
  };

  const pick=i=>{
    if(over||locked)return false;
    locked=true;picked=i;
    const ok=opts[i].ok;
    if(ok){score++;beep(760,.09,'sine',.09)}else{buzz(30);beep(240,.14,'square',.06);wrongs.push({round:round+1,n:n,fold:foldText()})}
    const btns=$$('.fpOpt',el);
    btns.forEach((b,j)=>{
      if(opts[j].ok)b.style.background='rgba(109,255,176,.18)';
      else if(j===i)b.style.background='rgba(255,107,107,.2)';
    });
    const s=$('#fpS');if(s)s.textContent=ar(score);
    const m=$('#fpM');if(m)m.textContent=ok?'صح ✓':'لأ، الصح هو الأخضر';
    const my=tick;
    setTimeout(()=>{if(my===tick&&locked)next()},ok?620:1000);
    return ok;
  };

  const start=()=>{
    round=0;score=0;over=false;wrongs=[];
    prevBest=+(store.get('fpbest',0)||0);rec=false;
    setup();paint();return true;
  };

  window.__fp=()=>({
    st:()=>({round,score,n,mode,punch,correct:correct.slice(),opts:opts.map(o=>({hs:o.hs,ok:o.ok})),picked,locked,over,rec,prevBest,wrongs:wrongs.slice(),phase:over?'end':'play'}),
    pick:i=>pick(i),
    next:()=>next(),
    reset:()=>start(),
    skip:()=>{if(over)return false;locked=false;next();return true},
    finishNow:()=>{finish();return true},
    foldText,verdict,recLine,shareLine,
    card:()=>{const c=$('#fpEnd',el);return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#fpEnd',el);return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='fpEnd',
    hasShare:()=>!!$('#fpSh',el),
    share:()=>{const b=$('#fpSh',el);if(b){b.click();return true}return false},
    optEls:()=>$$('.fpOpt',el),
    clickOpt:i=>{const bs=$$('.fpOpt',el);if(bs[i]){bs[i].click();return true}return false},
    clickRight:()=>{const bs=$$('.fpOpt',el);for(let i=0;i<bs.length;i++)if(opts[i]&&opts[i].ok){bs[i].click();return true}return false},
    clickWrong:()=>{const bs=$$('.fpOpt',el);for(let i=0;i<bs.length;i++)if(opts[i]&&!opts[i].ok){bs[i].click();return true}return false},
    hud:()=>{const r=$('#fpR',el);return r?r.textContent:''}});

  start();
});
