/* ===== عدّ المربعات ===== */
add('sqcount','عدّ المربعات','🔲','ألعاب ذكاء','بص على الشبكة وقول كام مربع أو مستطيل فيها — ١٠ جولات والعدّ الصح هو اللي بيكسب، وكل إجابة بتوريك طريقة العدّ',el=>{
  const W=640,H=460;
  const SIZES=[[2,2],[2,3],[3,3],[3,4],[4,4],[4,5],[5,5],[3,5],[4,6],[5,6]];
  const TOT=10;
  let gen=0;
  const start=()=>{
    gen++;const G=gen;
    let round=0,score=0,streak=0,bestStreak=0,over=false,answered=false,msg='عدّ المربعات اللي في الشبكة',N=2,M=2,type='sq',answer=0,opts=[],flash=0,flashCol='#6ee7a8',timer=null,t0=Date.now();
    const rec=+(store.get('sqbest',0)||0),oldC=+(store.get('sqcombo',0)||0);
    const Q=(s,r)=> (r||el).querySelector(s);
    el.innerHTML=`<div class="panel" id="sqh" style="display:flex;gap:6px 10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px">
        <span id="sqn">جولة 1/10</span><span id="sqs">صح 0</span><span id="sqk" style="display:none;color:#f0c040"></span><span id="sqb">أفضل 0</span></div>
      <div class="row"><canvas id="sqc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#141d2e;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
      <div class="panel" id="sqq" style="text-align:center;font-size:16px;font-weight:800;margin-top:8px"></div>
      <div id="sqo" style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:8px"></div>
      <div class="panel" id="sqm" style="text-align:center;font-size:13px;margin-top:8px;min-height:22px">${msg}</div>`;
    const cv=Q('#sqc'),g=cv.getContext('2d');
    const hud=()=>{
      const a=Q('#sqn'),b=Q('#sqs'),c=Q('#sqk'),d=Q('#sqb');
      if(!a)return;
      a.textContent=over?'خلصت':('جولة '+Math.min(round+1,TOT)+'/'+TOT);
      b.textContent='صح '+score;
      d.textContent='أفضل '+Math.max(rec,score);
      if(streak>=2&&!over){c.style.display='';c.innerHTML='متتالي <span dir="ltr" style="unicode-bidi:isolate">×'+streak+'</span>'}
      else{c.style.display='none';c.textContent=''}
    };
    const sqCount=(n,m)=>{let s=0;for(let k=1;k<=Math.min(n,m);k++)s+=(n-k+1)*(m-k+1);return s};
    const rectCount=(n,m)=>(n*(n+1)/2)*(m*(m+1)/2);
    const ltr=v=>'<span dir="ltr" style="unicode-bidi:isolate">'+v+'</span>';
    const noteFor=()=>{
      if(type==='sq'){
        const terms=[];for(let k=1;k<=Math.min(N,M);k++)terms.push((N-k+1)*(M-k+1));
        return 'العدّ من أصغر مربع لأكبره: '+ltr(terms.join(' + ')+' = '+answer);
      }
      const a=N*(N+1)/2,b=M*(M+1)/2;
      return 'كل مستطيل بيتحدد بخطين رأسيين واتنين أفقيين: '+ltr(a+' × '+b+' = '+answer);
    };
    const draw=()=>{
      g.fillStyle='#141d2e';g.fillRect(0,0,W,H);
      const pad=70,cw=Math.min(96,(W-pad*2)/N),ch=Math.min(96,(H-pad*2)/M);
      const gw=cw*N,gh=ch*M,x0=(W-gw)/2,y0=(H-gh)/2;
      g.fillStyle='#1b2740';g.fillRect(x0,y0,gw,gh);
      g.strokeStyle='#8fb0dd';g.lineWidth=4;g.lineCap='round';
      for(let i=0;i<=N;i++){g.beginPath();g.moveTo(x0+i*cw,y0);g.lineTo(x0+i*cw,y0+gh);g.stroke()}
      for(let j=0;j<=M;j++){g.beginPath();g.moveTo(x0,y0+j*ch);g.lineTo(x0+gw,y0+j*ch);g.stroke()}
      if(flash>0){g.globalAlpha=flash*.25;g.fillStyle=flashCol;g.fillRect(0,0,W,H);g.globalAlpha=1}
    };
    const newRound=()=>{
      const s=SIZES[Math.min(round,SIZES.length-1)];
      N=s[0];M=s[1];type=(round%2===0)?'sq':'rect';
      answer=type==='sq'?sqCount(N,M):rectCount(N,M);
      const pool=new Set([answer]);
      const cands=[answer+1,answer-1,answer+2,answer-2,answer+3,answer+5];
      for(const c of cands){if(pool.size>=4)break;if(c>0&&c!==answer)pool.add(c)}
      opts=Array.from(pool).sort(()=>Math.random()-0.5);
      answered=false;
      const qe=Q('#sqq');if(qe)qe.textContent=type==='sq'?'كام مربع في الشكل؟':'كام مستطيل في الشكل؟';
      const oe=Q('#sqo');
      if(oe){oe.innerHTML=opts.map(v=>'<button class="btn alt sqp" data-v="'+v+'" style="font-size:20px;padding:12px 6px">'+v+'</button>').join('');
        Array.prototype.forEach.call(oe.querySelectorAll('.sqp'),b=>listen(b,'click',()=>pick(+b.dataset.v)));}
      const me=Q('#sqm');if(me){me.innerHTML='';me.style.display='none'}
      draw();hud();
    };
    const pick=v=>{
      if(answered||over)return;
      answered=true;
      const ok=(v===answer);
      if(ok){score++;streak++;if(streak>bestStreak)bestStreak=streak;flash=.8;flashCol='#6ee7a8'}
      else{streak=0;flash=1;flashCol='#ff6b6b'}
      beep(ok?800:200,.08);
      const me=Q('#sqm');
      if(me){me.style.display='';me.innerHTML='<div>'+(ok?'<b class="good">صح</b>':'<b class="bad">لأ · الصح '+answer+'</b>')+'</div><div class="muted" style="font-size:13px;margin-top:3px">'+noteFor()+'</div>'}
      draw();hud();
      timer=setTimeout(advance,1600);
    };
    const advance=()=>{
      timer=null;
      if(G!==gen)return;
      round++;
      if(round>=TOT){end();return}
      newRound();
    };
    const end=()=>{
      if(over)return;over=true;
      if(score>rec)store.set('sqbest',score);
      if(bestStreak>oldC)store.set('sqcombo',bestStreak);
      const nr=score>rec,secs=Math.max(1,Math.round((Date.now()-t0)/1000));
      const card=document.createElement('div');
      card.className='panel pop';card.id='sqCard';card.style.textAlign='center';
      card.innerHTML='<div class="big gold">خلصت</div>'+
        '<div class="big">نتيجتك '+score+'/'+TOT+'</div>'+
        '<div class="muted" style="margin:5px 0">أحسن متتالية '+bestStreak+'</div>'+
        '<div style="margin:7px 0">'+(nr?'<b class="good">رقم قياسي جديد</b>':'<span class="muted">أفضل نتيجة '+Math.max(rec,score)+'/'+TOT+'</span>')+'</div>'+
        '<div class="muted" style="font-size:13px">الوقت '+secs+' ثانية</div>'+
        '<button class="btn" id="sqNw" style="margin-top:11px">العب تاني</button>'+
        '<button class="btn alt" id="sqSh" style="margin-top:8px">شارك نتيجتك</button>';
      el.insertBefore(card,el.firstChild);
      listen(Q('#sqNw'),'click',start);
      listen(Q('#sqSh'),'click',()=>shareResult('sqcount','جبت '+score+'/'+TOT+' في «عدّ المربعات»'));
      draw();hud();
    };
    window.__sqx={round:()=>round,score:()=>score,streak:()=>streak,bestStreak:()=>bestStreak,best:()=>Math.max(rec,score),over:()=>over,
      ready:()=>!answered&&!over,n:()=>N,m:()=>M,type:()=>type,answer:()=>answer,opts:()=>opts.slice(),
      pick:v=>{const oe=Q('#sqo');if(!oe)return null;const b=oe.querySelector('[data-v="'+v+'"]');if(!b)return null;b.click();return true},
      skip:()=>{if(timer){clearTimeout(timer);timer=null}advance();return round},
      msg:()=>{const m=Q('#sqm');return m?m.textContent:''},note:()=>noteFor(),hudText:()=>{const h=Q('#sqh');return h?h.textContent:''},
      card:()=>!!Q('#sqCard'),cardText:()=>{const c=Q('#sqCard');return c?c.textContent:''}};
    newRound();
  };
  start();
});
