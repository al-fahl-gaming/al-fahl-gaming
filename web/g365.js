/* ===== الأرقام بالكلمات ===== */
add('numwords','الأرقام بالكلمات','🔢','ألعاب ذكاء','الرقم مكتوب بالحروف، وانت تختار الرقم الصح بالأرقام. نفس الطريقة اللي بتكتب بيها مبلغ في شيك أو ورقة',el=>{
  const ROUNDS=10;
  const ONES=['','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة'];
  const TEENS=['عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر'];
  const TENS=['','عشرة','عشرون','ثلاثون','أربعون','خمسون','ستون','سبعون','ثمانون','تسعون'];
  const HUND=['','مئة','مئتان','ثلاثمئة','أربعمئة','خمسمئة','ستمئة','سبعمئة','ثمانمئة','تسعمئة'];
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';

  const under100=n=>{
    if(n===0)return '';
    if(n<10)return ONES[n];
    if(n<20)return TEENS[n-10];
    const t=Math.floor(n/10),o=n%10;
    return o?ONES[o]+' و'+TENS[t]:TENS[t];
  };
  const under1000=n=>{
    if(n===0)return '';
    const h=Math.floor(n/100),r=n%100,parts=[];
    if(h)parts.push(HUND[h]);
    const u=under100(r);
    if(u)parts.push(u);
    return parts.join(' و');
  };
  const words=n=>{
    if(n===0)return 'صفر';
    const th=Math.floor(n/1000),r=n%1000,parts=[];
    if(th){
      if(th===1)parts.push('ألف');
      else if(th===2)parts.push('ألفان');
      else if(th===10)parts.push('عشرة آلاف');
      else if(th<10)parts.push(ONES[th]+' آلاف');
      else parts.push(under100(th)+' ألف');
    }
    const u=under1000(r);
    if(u)parts.push(u);
    return parts.join(' و');
  };

  let n=0,opts=[],correct=0,round=1,ok=0,miss=0,over=false,answered=false,pick=-1,msg='',secs=0,paused=false,timer=0;
  let prev={ok:0,secs:0},best={ok:0,secs:0};
  try{const r=store.get('nwbest',null);if(r&&typeof r==='object'){prev={ok:+r.ok||0,secs:+r.secs||0};best={ok:prev.ok,secs:prev.secs}}}catch(e){}

  el.innerHTML=`<div id="nwEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div style="font-size:18px;font-weight:800;color:#ffd54a">خلصت الـ10 أرقام</div>
      <div id="nwV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="nwL" style="font-size:15px;margin-top:6px"></div>
      <div id="nwRec" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="nwAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">جلسة جديدة</button>
        <button id="nwSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div id="nwPlay">
    <div class="panel" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 4px;font-size:12px;padding:7px 6px;white-space:nowrap;text-align:center">
      <span>رقم <b class="gold" style="font-size:15px" id="nwR">1 من 10</b></span>
      <span>صح <b style="font-size:15px" id="nwOk">0</b></span>
      <span>ثواني <b style="font-size:15px" id="nwT">0</b></span>
      <span>أحسن <b style="font-size:15px" id="nwB">—</b></span></div>
    <div class="panel" style="padding:12px 14px;width:min(92vw,340px);margin:10px auto 0;box-sizing:border-box;text-align:center">
      <div class="muted" style="font-size:11.5px;margin-bottom:5px">الرقم بالحروف</div>
      <div id="nwW" style="font-size:20px;font-weight:800;line-height:1.6"></div></div>
    <div id="nwG" style="display:grid;grid-template-columns:1fr 1fr;gap:9px;width:min(92vw,340px);margin:10px auto 0"></div>
    <div style="text-align:center"><button id="nwN" style="display:none;font-size:16px;padding:10px;width:min(88vw,340px);margin-top:10px;font-weight:800;border:0;border-radius:14px;background:linear-gradient(180deg,#ffd76a,#e8b32e);color:#2a1d00;cursor:pointer">كمل</button></div>
    <div class="panel" id="nwM" style="font-size:12.5px;padding:8px;min-height:34px;margin-top:10px;display:flex;align-items:center;justify-content:center;width:min(94vw,352px);margin-left:auto;margin-right:auto;box-sizing:border-box;text-align:center">اختار الرقم اللي بيقول نفس الكلام</div>
    </div>`;
  const card=$('#nwEnd',el),cV=$('#nwV',el),cL=$('#nwL',el),cR=$('#nwRec',el),agB=$('#nwAg',el),shB=$('#nwSh',el);
  const play=$('#nwPlay',el),gEl=$('#nwG',el),nx=$('#nwN',el),msgEl=$('#nwM',el);

  const verdict=()=>ok>=9?'عين على الشيكات':ok>=6?'مش وحش':'محتاج تدريب';
  const better=()=>ok>best.ok||(ok===best.ok&&ok>0&&secs<best.secs);
  const recLine=()=>better()?'أحسن نتيجة ليك':(prev.ok>0?'أحسن نتيجة قبل كده: '+prev.ok+' صح في '+prev.secs+' ثانية':'لسه مفيش نتيجة مسجلة');
  const shareLine=()=>'عرفت '+ok+' رقم من '+ROUNDS+' في '+secs+' ثانية في لعبة الأرقام بالكلمات';
  const bestTxt=()=>best.ok>0?String(best.ok):'—';

  const build=()=>{
    n=100+rand(4900);
    const set=[n];
    const push=v=>{if(v>=100&&v<=9999&&set.indexOf(v)<0)set.push(v)};
    const d=String(n).split('');
    push(+([d[1],d[0],d[2],d[3]].join('')));
    push(+([d[0],d[1],d[3],d[2]].join('')));
    push(n+ (d[3]==='0'?100:0) + (n%100===0?37:0) + 9);
    push(n-9);
    push(+([d[0],d[2],d[1],d[3]].join('')));
    while(set.length<4)push(n+rand(200)-100);
    const four=set.slice(0,4);
    for(let i=four.length-1;i>0;i--){const j=rand(i+1);const t=four[i];four[i]=four[j];four[j]=t}
    opts=four;correct=four.indexOf(n);pick=-1;answered=false;msg='';
  };

  const paint=()=>{
    const w=$('#nwW',el); if(w)w.textContent=words(n);
    if(gEl){
      let h='';
      opts.forEach((v,i)=>{
        let bg='rgba(255,255,255,.07)',bd='1px solid rgba(255,255,255,.14)',col='#fff';
        if(answered){
          if(v===n){bg='rgba(63,174,122,.2)';bd='2px solid #3fae7a'}
          else if(i===pick){bg='rgba(194,69,58,.18)';bd='2px solid #c2453a'}
        }
        h+='<div data-nw="'+i+'" style="background:'+bg+';border:'+bd+';color:'+col+';border-radius:13px;padding:13px 6px;text-align:center;font-size:19px;font-weight:800;cursor:pointer">'+v+'</div>';
      });
      gEl.innerHTML=h;
      $$('[data-nw]',gEl).forEach(b=>{b.onclick=()=>answer(+b.dataset.nw)});
    }
    const rn=$('#nwR',el); if(rn)rn.textContent=round+' من '+ROUNDS;
    const okl=$('#nwOk',el); if(okl)okl.textContent=ok;
    const tl=$('#nwT',el); if(tl)tl.textContent=secs;
    const bl=$('#nwB',el); if(bl)bl.textContent=bestTxt();
    const ms=$('#nwM',el); if(ms)ms.textContent=msg||'اختار الرقم اللي بيقول نفس الكلام';
    if(nx)nx.style.display=answered&&!over?'block':'none';
  };

  const end=()=>{
    if(over)return false;
    over=true;clearInterval(timer);
    const isBest=better()&&ok>0;
    const line=recLine();
    if(isBest){best={ok:ok,secs:secs};store.set('nwbest',{ok:best.ok,secs:best.secs})}
    cV.textContent=verdict();
    cL.textContent='عرفت '+ok+' من '+ROUNDS+' في '+secs+' ثانية';
    cR.textContent=line;
    card.style.display='block';play.style.display='none';paint();
    if(typeof beep==='function')beep(880,.16,'sine',.1);
    if(typeof confetti==='function'&&ok>=6)confetti();
    return true;
  };

  const answer=(i)=>{
    if(over||answered)return false;
    pick=i;answered=true;
    if(opts[i]===n){ok++;msg='صح — '+n;if(typeof beep==='function')beep(660+ok*25,.07,'sine',.06)}
    else{miss++;msg='لأ — الصح '+n+' ('+words(n)+')';if(typeof buzz==='function')buzz(60)}
    paint();
    return opts[i]===n;
  };

  const next=()=>{
    if(over||!answered)return false;
    if(round>=ROUNDS){end();return true}
    round++;build();paint();
    return true;
  };

  const tick=()=>{
    if(over||paused)return false;
    secs++;
    const tl=$('#nwT',el); if(tl)tl.textContent=secs;
    return true;
  };

  const start=()=>{
    round=1;ok=0;miss=0;over=false;answered=false;pick=-1;msg='';secs=0;paused=false;
    try{const r=store.get('nwbest',null);if(r&&typeof r==='object'){prev={ok:+r.ok||0,secs:+r.secs||0};best={ok:prev.ok,secs:prev.secs}}}catch(e){}
    card.style.display='none';play.style.display='';
    build();paint();
    clearInterval(timer);
    timer=setInterval(tick,1000);
    return true;
  };

  nx.onclick=()=>next();
  agB.onclick=()=>start();
  shB.onclick=()=>{if(typeof shareResult==='function')shareResult('numwords',shareLine())};

  window.__nw=()=>({st:{n,opts:opts.slice(),correct,round,ok,miss,over,answered,pick,secs,best:{ok:best.ok,secs:best.secs},prev:{ok:prev.ok,secs:prev.secs},word:words(n)},
    n:()=>n,opts:()=>opts.slice(),correct:()=>correct,round:()=>round,ok:()=>ok,miss:()=>miss,
    secs:()=>secs,over:()=>over,answered:()=>answered,best:()=>best,prev:()=>prev,
    word:()=>words(n),words:words,verdict:()=>verdict(),recLine:()=>recLine(),shareLine:()=>shareLine(),
    card:()=>card.style.display!=='none',cardText:()=>card.textContent,cardFirst:()=>el.firstElementChild===card,
    hasShare:()=>typeof shareResult==='function',share:()=>{shB.click();return true},again:()=>{agB.click();return true},
    playShown:()=>play.style.display!=='none',msgShown:()=>msgEl.style.display!=='none',
    optBtns:()=>Array.prototype.slice.call(gEl.querySelectorAll('[data-nw]')),
    nextBtn:()=>nx,againBtn:()=>agB,shareBtn:()=>shB,
    hud:()=>({r:$('#nwR',el).textContent,ok:$('#nwOk',el).textContent,t:$('#nwT',el).textContent,b:$('#nwB',el).textContent}),
    answer:i=>answer(i),next:()=>next(),tick:n=>{let k=0;for(let i=0;i<n;i++){if(!tick())break;k++}return k},
    pause:b=>{paused=!!b;return paused},end:()=>end(),start:()=>start(),
    setOk:v=>{ok=v;paint();return ok},setSecs:v=>{secs=v;paint();return secs}});

  start();
});
