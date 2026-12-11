/* ===== جدول الضرب ===== */
add('timestable','جدول الضرب','✖️','ألعاب سرعة','اختار الجدول اللي عايز تتمرن عليه (٢–١٢) أو خليط، وجاوب أسرع ما يمكن — ٦٠ ثانية، وكل إجابة بتوريك الشكل والنتيجة',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ad=n=>String(n).replace(/[0-9]/g,d=>AR[d]);
  const two=n=>(n<10?'0':'')+n;
  const ltr=v=>'<span dir="ltr" style="unicode-bidi:bidi-override;direction:ltr">'+v+'</span>';
  const TBL=[2,3,4,5,6,7,8,9,10,11,12];
  let sel=String(store.get('ttsel','mix'));
  if(sel!=='mix'&&TBL.indexOf(parseInt(sel,10))<0)sel='mix';
  const rec=+(store.get('ttbest',0)||0),oldC=+(store.get('ttcombo',0)||0);
  let score=0,left=60,over=false,locked=false,msg='اختار الإجابة الصح',cur=null,opts=[],streak=0,bestStreak=0,mistakes=[],pending=null,t0=Date.now();

  el.innerHTML=`<div class="panel" id="tth" style="display:flex;gap:6px 10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px">
      <span id="tts">صح ٠</span><span id="ttk" style="display:none;color:#f0c040"></span><span id="ttb">أحسن ٠</span><span id="ttt" class="gold">الوقت ٦٠</span></div>
    <div class="row" id="tttabs" style="flex-wrap:wrap;gap:5px;margin:6px 0 0;justify-content:center"></div>
  <div class="panel" style="text-align:center;padding:16px 8px;margin-top:8px">
    <div style="font-size:13px;color:#9db0cc" id="ttl">كام يساوي؟</div>
    <div id="ttq" dir="ltr" style="font-size:38px;font-weight:800;color:#ffd54a;margin-top:4px;unicode-bidi:bidi-override">—</div></div>
  <div id="ttg" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;max-width:400px;margin:10px auto 0"></div>
  <div class="panel" id="ttm" style="text-align:center;font-size:13px;margin-top:10px;min-height:22px">${msg}</div>
  <div id="ttd" style="display:none;margin-top:6px"></div>`;

  const hud=()=>{
    const a=$('#tts',el),b=$('#ttb',el),c=$('#ttk',el),d=$('#ttt',el);
    if(!a)return;
    a.textContent='صح '+ad(score);
    b.textContent='أحسن '+ad(Math.max(rec,score));
    d.textContent='الوقت '+ad(Math.max(0,Math.ceil(left)));
    if(streak>=2&&!over){c.style.display='';c.innerHTML='متتالي '+ltr('×'+streak)}
    else{c.style.display='none';c.textContent=''}
  };
  const upd=()=>{
    const l=$('#ttl',el);if(l)l.textContent=(sel==='mix'?'كام يساوي؟':'جدول '+ad(parseInt(sel,10))+' — كام يساوي؟');
    hud();
  };
  const setMsg=(html)=>{const m=$('#ttm',el);if(m){m.style.display='';m.innerHTML=html}};

  const showDots=(a,b)=>{
    const box=$('#ttd',el);if(!box)return;
    let cells='';
    for(let i=0;i<a*b;i++)cells+='<span class="ttdot" style="display:block;width:9px;height:9px;border-radius:50%;background:#7fd1ff"></span>';
    box.innerHTML='<div class="muted" style="font-size:12px;text-align:center;margin-bottom:5px">'+ad(a)+' صفوف في كل صف '+ad(b)+' نقط</div>'+
      '<div dir="ltr" style="display:grid;grid-template-columns:repeat('+b+',9px);gap:4px;justify-content:center">'+cells+'</div>';
    box.style.display='';
  };
  const hideDots=()=>{const box=$('#ttd',el);if(box){box.style.display='none';box.innerHTML=''}};

  const tabs=()=>{
    const box=$('#tttabs',el);if(!box)return;
    box.innerHTML=[['mix','خليط']].concat(TBL.map(n=>[String(n),ad(n)])).map(([k,l])=>`<button class="tab ${sel===k?'on':''}" data-t="${k}" style="font-size:13px;padding:6px 9px;margin:0">${l}</button>`).join('');
    Array.prototype.forEach.call(el.querySelectorAll('button[data-t]'),b=>listen(b,'click',()=>{
      sel=b.dataset.t;store.set('ttsel',sel);score=0;left=60;over=false;locked=false;streak=0;bestStreak=0;mistakes=[];msg='اختار الإجابة الصح';
      const fin=$('#ttCard',el);if(fin)fin.remove();
      hideDots();tabs();upd();newRound();
    }));
  };

  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rand(i+1);const t=a[i];a[i]=a[j];a[j]=t}return a};

  const newRound=()=>{
    if(over)return;
    locked=false;
    const a=sel==='mix'?(2+rand(11)):parseInt(sel,10);
    const b=2+rand(11);
    const ans=a*b;
    cur={a,b,ans};
    const cand=[ans];
    const near=[ans+a,ans-a,ans+b,ans-b,ans+1,ans-1,ans+10,ans-10].filter(v=>v>0&&v!==ans);
    while(cand.length<4&&near.length){const w=near.splice(rand(near.length),1)[0];if(cand.indexOf(w)<0)cand.push(w)}
    opts=shuffle(cand.slice());
    const q=$('#ttq',el);if(q)q.textContent=ad(a)+' × '+ad(b);
    const grid=$('#ttg',el);
    if(grid){
      grid.innerHTML='';
      opts.forEach(v=>{
        const b2=document.createElement('button');
        b2.textContent=ad(v);
        b2.style.cssText='padding:18px 8px;border:0;border-radius:16px;font-size:24px;font-weight:800;color:#eaf3ff;background:#22344a;box-shadow:0 4px 10px #0006;cursor:pointer';
        listen(b2,'click',()=>answer(v,b2));
        grid.appendChild(b2);
      });
    }
    const m=$('#ttm',el);if(m){m.innerHTML='';m.style.display='none'}
    hideDots();
    upd();
  };

  const answer=(v,btn)=>{
    if(over||locked||!cur)return;
    locked=true;
    const a=cur.a,b=cur.b,ans=cur.ans;
    if(v===ans){
      score++;streak++;if(streak>bestStreak)bestStreak=streak;
      beep(760,.05);
      if(score>rec)store.set('ttbest',score);
      if(bestStreak>oldC)store.set('ttcombo',bestStreak);
      btn.style.background='#2f7a4f';
      setMsg('<div><b class="good">صح</b> · '+ltr(ad(a)+' × '+ad(b)+' = '+ad(ans))+'</div>');
      showDots(a,b);
      pending=later(900,()=>{pending=null;if(!over)newRound()});
    }else{
      left=Math.max(0,left-2);streak=0;
      mistakes.push({a,b,ans});if(mistakes.length>5)mistakes.shift();
      beep(300,.09);
      btn.style.background='#a72c22';
      const grid=$('#ttg',el);
      if(grid)Array.prototype.forEach.call(grid.children,c=>{if(c.textContent===ad(ans))c.style.background='#2f7a4f'});
      setMsg('<div><b class="bad">لأ</b> · الصح '+ltr(ad(ans))+' · '+ltr(ad(a)+' × '+ad(b)+' = '+ad(ans))+'</div>');
      showDots(a,b);
      pending=later(1900,()=>{pending=null;if(!over)newRound()});
    }
    upd();
    if(left<=0){if(pending){pending();pending=null}finish()}
  };

  const finish=()=>{
    if(over)return;
    over=true;locked=true;
    const nr=score>rec;
    if(nr)store.set('ttbest',score);
    if(bestStreak>oldC)store.set('ttcombo',bestStreak);
    const secs=Math.max(1,Math.round((Date.now()-t0)/1000));
    upd();
    const grid=$('#ttg',el);if(grid)grid.innerHTML='';
    const q=$('#ttq',el);if(q)q.textContent='—';
    hideDots();
    const m=$('#ttm',el);if(m){m.style.display='none';m.innerHTML=''}
    let bad='';
    if(mistakes.length){
      const shown=mistakes.slice(-3);
      bad='<div class="muted" style="font-size:13px;margin-top:9px">غلطت في:</div>'+
        shown.map(k=>'<div style="font-size:14px;margin-top:3px">'+ltr(ad(k.a)+' × '+ad(k.b)+' = '+ad(k.ans))+'</div>').join('')+
        (mistakes.length>3?'<div class="muted" style="font-size:12px;margin-top:3px">و '+ad(mistakes.length-3)+' كمان</div>':'');
    }
    const card=document.createElement('div');
    card.className='panel pop';card.id='ttCard';card.style.textAlign='center';
    card.innerHTML='<div class="big gold">خلص الوقت</div>'+
      '<div class="big">نتيجتك '+ad(score)+' صح</div>'+
      '<div class="muted" style="margin:5px 0">أطول متتالية '+ad(bestStreak)+'</div>'+
      '<div style="margin:7px 0">'+(nr?'<b class="good">رقم قياسي جديد</b>':'<span class="muted">أحسن نتيجة '+ad(Math.max(rec,score))+'</span>')+'</div>'+
      '<div class="muted" style="font-size:13px">الوقت '+ad(secs)+' ثانية</div>'+bad+
      '<button class="btn" id="ttNw" style="margin-top:11px">العب تاني</button>'+
      '<button class="btn alt" id="ttSh" style="margin-top:8px">شارك نتيجتك</button>';
    el.insertBefore(card,el.firstChild);
    listen($('#ttNw',el),'click',()=>openGame('timestable'));
    listen($('#ttSh',el),'click',()=>shareResult('timestable','✖️ جدول الضرب: '+score+' صح في ٦٠ ثانية'));
  };

  every(200,()=>{
    if(over)return;
    left-=.2;
    if(left<=0){left=0;finish();return}
    hud();
  });

  window.__ttx={score:()=>score,streak:()=>streak,bestStreak:()=>bestStreak,best:()=>Math.max(rec,score),over:()=>over,
    ready:()=>!locked&&!over,left:()=>left,sel:()=>sel,answer:()=>cur?cur.ans:0,
    cur:()=>cur?{a:cur.a,b:cur.b,ans:cur.ans}:null,opts:()=>opts.slice(),
    pick:v=>{const g=$('#ttg',el);if(!g)return null;const t=ad(v);for(let i=0;i<g.children.length;i++){if(g.children[i].textContent===t){g.children[i].click();return true}}return null},
    next:()=>{if(pending){pending();pending=null}if(!over){locked=false;newRound()}return true},
    setTable:k=>{const box=$('#tttabs',el);const bt=box?box.querySelector('[data-t="'+k+'"]'):null;if(bt){bt.click();return true}return null},
    tick:secs=>{left=Math.max(0,left-secs);if(left<=0){if(pending){pending();pending=null}finish()}else hud();return left},
    msg:()=>{const m=$('#ttm',el);return m?m.textContent:''},
    dots:()=>{const d=$('#ttd',el);return d?d.querySelectorAll('.ttdot').length:0},
    dotsShown:()=>{const d=$('#ttd',el);return !!(d&&d.style.display!=='none')},
    hudText:()=>{const h=$('#tth',el);return h?h.textContent:''},
    card:()=>!!$('#ttCard',el),
    cardText:()=>{const c=$('#ttCard',el);return c?c.textContent:''}};
  tabs();newRound();upd();
});
