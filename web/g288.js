/* ===== لعبة كسر الزجاج ===== */
add('glass','كسر الزجاج','🔨','ألعاب ذكاء','اكسر كل قطع الزجاج قبل ما الضربات تخلص - كل ضربة بتكسر القطعة اللي تدوس عليها واللي حواليها',el=>{
  const SIZES=[[4,4],[4,5],[5,5],[5,6],[6,6],[6,7],[7,7]];
  let best=store.get('glbest',0)||0;
  let lvl=1,rows=4,cols=4,hp=[],mx=[],hits=0,budget=0,hintLeft=1,phase='play',msg='';

  if(!document.getElementById('glcss'))document.head.insertAdjacentHTML('beforeend',`<style id="glcss">
#glg{display:grid;gap:6px;max-width:400px;margin:0 auto;padding:10px;border-radius:16px;background:radial-gradient(circle at 76% 18%,rgba(255,240,190,.28),transparent 24%),radial-gradient(circle at 18% 78%,rgba(120,200,255,.16),transparent 32%),linear-gradient(180deg,#07182a,#0e3350 62%,#1a4b6c);box-shadow:inset 0 0 26px #0007,0 8px 20px #0005;touch-action:manipulation;-webkit-user-select:none;user-select:none}
#glg .gl{position:relative;aspect-ratio:1;border-radius:9px;overflow:hidden;cursor:pointer;transition:background .18s,opacity .3s,box-shadow .18s}
#glg .gl.n{background:linear-gradient(140deg,rgba(206,242,255,.95),rgba(140,206,240,.82) 55%,rgba(232,251,255,.9));box-shadow:inset 0 0 0 1px rgba(255,255,255,.6),inset 0 -7px 12px rgba(0,30,60,.18)}
#glg .gl.n:after{content:'';position:absolute;inset:0;background:linear-gradient(115deg,transparent 38%,rgba(255,255,255,.75) 46%,transparent 56%)}
#glg .gl.r{background:linear-gradient(140deg,rgba(118,168,204,.98),rgba(38,84,122,.97) 55%,rgba(146,196,232,.96));box-shadow:inset 0 0 0 2px rgba(255,255,255,.42),inset 0 0 16px rgba(0,12,26,.8)}
#glg .gl.r:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(45deg,rgba(255,255,255,.22) 0 3px,transparent 3px 9px)}
#glg .gl.c{background:linear-gradient(140deg,rgba(178,222,246,.62),rgba(96,158,196,.5));box-shadow:inset 0 0 0 1px rgba(255,255,255,.35)}
#glg .gl.c:after{content:'';position:absolute;inset:0;background:linear-gradient(48deg,transparent 46%,rgba(255,255,255,.85) 47.5%,transparent 50%),linear-gradient(-52deg,transparent 46%,rgba(255,255,255,.85) 47.5%,transparent 50%),linear-gradient(78deg,transparent 62%,rgba(255,255,255,.7) 63.5%,transparent 66%)}
#glg .gl.x{background:rgba(255,255,255,.035);box-shadow:inset 0 0 0 1px rgba(160,215,255,.22),inset 0 0 12px rgba(0,0,0,.35);opacity:.9}
#glg .gl.brk{animation:glb .34s ease-out}
@keyframes glb{0%{transform:scale(1.18);box-shadow:0 0 0 2px rgba(255,255,255,.95),0 0 16px rgba(190,235,255,.9)}100%{transform:scale(1)}}
#glg .gl.hi{box-shadow:0 0 0 3px #ffd54a,0 0 18px #ffd54a99;animation:glp .7s ease-in-out infinite}
@keyframes glp{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
</style>`);

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">المستوى <b class="gold" id="gll" style="font-size:18px">1</b></span>
    <span style="white-space:nowrap">ضربات <b class="gold" id="glu" style="font-size:18px">0 من 0</b></span>
    <span style="white-space:nowrap">أحسن <b id="glb" style="font-size:18px">0</b></span></div>
  <div id="glg"></div>
  <div class="row" style="display:flex;gap:10px;max-width:400px;margin:10px auto 0">
    <button class="btn" id="glnext" style="flex:1;font-size:18px;padding:13px">من جديد</button>
    <button class="btn alt" id="glhint" style="flex:1;font-size:17px;padding:13px">تلميح (1)</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="glh">دوس على الزجاج عشان تكسره</div>
  <div id="glend" class="panel pop" hidden style="margin-top:10px;text-align:center">
    <div id="glsc" class="big good"></div>
    <div id="glrec" class="muted" style="margin-top:4px"></div>
    <div id="glrec2" class="muted" style="margin-top:2px"></div>
    <button class="btn" id="glgo" style="width:100%;margin-top:10px;white-space:nowrap">المستوى اللي بعده</button>
    <div class="row" style="gap:8px;margin-top:8px">
      <button class="btn alt" id="glagain" style="flex:1 1 0;white-space:nowrap">العب تاني</button>
      <button class="btn alt" id="glshare" style="flex:1 1 0;white-space:nowrap">شارك نتيجتك</button></div>
  </div>`;

  const gEl=$('#glg',el);
  const pl=(n,one,two,many)=>{const m=n%100;if(n===1)return one;if(n===2)return two;if(m>=3&&m<=10)return many;return one};
  const dmg=(i,j)=>{const ri=(i/cols)|0,ci=i%cols,rj=(j/cols)|0,cj=j%cols;if(Math.abs(ri-rj)>1||Math.abs(ci-cj)>1)return 0;return i===j?2:1};

  const scoreMove=(need,i,rr,cc)=>{
    let v=0;const r=(i/cc)|0,c=i%cc;
    for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
      const r2=r+dr,c2=c+dc;if(r2<0||c2<0||r2>=rr||c2>=cc)continue;
      const j=r2*cc+c2;v+=Math.min(need[j],(dr===0&&dc===0)?2:1);
    }
    return v;
  };

  const applyMove=(need,i,rr,cc)=>{
    const r=(i/cc)|0,c=i%cc;
    for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
      const r2=r+dr,c2=c+dc;if(r2<0||c2<0||r2>=rr||c2>=cc)continue;
      const j=r2*cc+c2;need[j]=Math.max(0,need[j]-((dr===0&&dc===0)?2:1));
    }
  };

  const bestMove=need=>{
    let bi=-1,bv=0;
    for(let i=0;i<need.length;i++){
      if(need[i]<=0)continue;
      const v=scoreMove(need,i,rows,cols);
      if(v>bv){bv=v;bi=i}
    }
    if(bi<0){for(let i=0;i<need.length;i++){const v=scoreMove(need,i,rows,cols);if(v>bv){bv=v;bi=i}}}
    return bi;
  };

  const greedyCount=(cur,rr,cc)=>{
    const need=cur.slice();let n=0;
    while(need.some(v=>v>0)&&n<300){
      let bi=-1,bv=0;
      for(let i=0;i<need.length;i++){
        if(need[i]<=0)continue;
        const v=scoreMove(need,i,rr,cc);
        if(v>bv){bv=v;bi=i}
      }
      if(bi<0||bv<=0)break;
      applyMove(need,bi,rr,cc);n++;
    }
    return n;
  };

  const paint=i=>{
    const c=gEl.querySelector('.gl[data-i="'+i+'"]');
    if(!c)return;
    const was=c.classList.contains('x');
    const st=hp[i]<=0?'x':(hp[i]<mx[i]?'c':(mx[i]>1?'r':'n'));
    c.className='gl '+st+((st==='x'&&!was)?' brk':'');
  };

  const upd=()=>{
    const a=$('#gll',el);if(a)a.textContent=lvl;
    const b=$('#glu',el);if(b)b.textContent=hits+' من '+budget;
    const c=$('#glb',el);if(c)c.textContent=best;
    const d=$('#glh',el);if(d)d.textContent=msg;
    const nb=$('#glnext',el);if(nb)nb.textContent='من جديد';
    const hb=$('#glhint',el);if(hb){hb.textContent='تلميح ('+hintLeft+')';hb.style.opacity=(phase==='play'&&hintLeft>0)?'1':'.45'}
  };

  const scoreLine=()=>`كسّرت زجاج المستوى ${lvl} في ${hits} ${pl(hits,'ضربة','ضربتين','ضربات')} من ${budget}`;

  const showEnd=()=>{
    const card=$('#glend');if(!card)return;
    const rec=store.get('glhits',{});
    const prev=rec[lvl]||0;
    const justBest=!prev||hits<prev;
    if(phase==='won'&&justBest){rec[lvl]=hits;store.set('glhits',rec)}
    if(phase==='won'){
      $('#glsc').textContent=scoreLine();
      $('#glrec').textContent=(lvl>=best)?`أحسن مستوى وصلتله: ${best}`:`أحسن مستوى: ${best}`;
    }else{
      const left=hp.filter(v=>v>0).length;
      $('#glsc').textContent=`خلصت الضربات وفاضل ${left} ${pl(left,'قطعة','قطعتين','قطع')}`;
      $('#glrec').textContent=`المستوى ${lvl} محتاج ${budget} ضربة`;
    }
    $('#glrec2').textContent=justBest?`رقم جديد للمستوى: ${hits} ${pl(hits,'ضربة','ضربتين','ضربات')}`:(prev?`أقل ضربات للمستوى: ${prev}`:'لسه مفيش رقم للمستوى ده');
    const go=$('#glgo');
    if(go)go.hidden=(phase!=='won');
    const sh=$('#glshare');
    if(sh)sh.hidden=(phase!=='won');
    card.hidden=false;
    try{card.scrollIntoView({block:'nearest'})}catch(_){}
  };

  const build=()=>{
    const s=SIZES[Math.min(lvl-1,SIZES.length-1)];
    rows=s[0];cols=s[1];
    hp=[];mx=[];hits=0;phase='play';hintLeft=1;
    for(let i=0;i<rows*cols;i++){hp.push(1);mx.push(1)}
    if(lvl>=2){
      const cnt=Math.max(1,Math.round(rows*cols*0.22));
      for(let k=0;k<cnt;k++){const i=(Math.random()*hp.length)|0;if(mx[i]===1){mx[i]=2;hp[i]=2}}
    }
    budget=greedyCount(hp.slice(),rows,cols)+(lvl<=2?2:1);
    gEl.style.gridTemplateColumns='repeat('+cols+',1fr)';
    gEl.innerHTML=hp.map((h,i)=>'<div class="gl '+(mx[i]>1?'r':'n')+'" data-i="'+i+'"></div>').join('');
    const card=$('#glend');if(card)card.hidden=true;
    msg='اكسر الزجاج كله في '+budget+' '+pl(budget,'ضربة','ضربتين','ضربات')+' - الضربة بتاخد اللي حواليها';
    upd();
  };

  const hit=i=>{
    if(phase!=='play'||i<0||i>=hp.length)return;
    const r=(i/cols)|0,c=i%cols;
    for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
      const r2=r+dr,c2=c+dc;if(r2<0||c2<0||r2>=rows||c2>=cols)continue;
      const j=r2*cols+c2;if(hp[j]<=0)continue;
      hp[j]=Math.max(0,hp[j]-((dr===0&&dc===0)?2:1));
      paint(j);
    }
    hits++;
    beep(430+Math.random()*90,.05,'square',.07);
    const left=hp.filter(v=>v>0).length;
    if(left===0){
      phase='won';
      if(lvl>best){best=lvl;store.set('glbest',best)}
      msg='كسّرت الزجاج كله في '+hits+' '+pl(hits,'ضربة','ضربتين','ضربات')+' من '+budget;
      beep(880,.12);setTimeout(()=>beep(1180,.16),110);
      upd();showEnd();return;
    } else if(hits>=budget){
      phase='lost';
      msg='خلصت الضربات وفاضل '+left+' '+pl(left,'قطعة','قطعتين','قطع');
      beep(210,.2,'sawtooth',.1);
      upd();showEnd();return;
    } else {
      msg='فاضل '+left+' '+pl(left,'قطعة','قطعتين','قطع')+' و'+(budget-hits)+' '+pl(budget-hits,'ضربة','ضربتين','ضربات');
    }
    upd();
  };

  gEl.addEventListener('pointerdown',e=>{
    const t=e.target.closest?e.target.closest('.gl'):null;
    if(!t||!gEl.contains(t))return;
    e.preventDefault();
    hit(+t.dataset.i);
  });

  $('#glnext',el).onclick=()=>{build()};

  $('#glhint',el).onclick=()=>{
    if(phase!=='play'||hintLeft<=0)return;
    const bi=bestMove(hp.slice());
    if(bi<0)return;
    hintLeft--;
    const c=gEl.querySelector('.gl[data-i="'+bi+'"]');
    if(c){c.classList.add('hi');setTimeout(()=>{if(c)c.classList.remove('hi')},2200)}
    msg='الضربة اللي بتنوّر دي هي أحسن واحدة';
    upd();
  };

  const again=$('#glagain');if(again)again.onclick=()=>build();
  const go=$('#glgo');if(go)go.onclick=()=>{if(phase==='won')lvl++;build()};
  const sh=$('#glshare');if(sh)sh.onclick=()=>shareResult('glass','كسر الزجاج · '+scoreLine());

  const st=()=>({lvl,hits,budget,left:hp.filter(v=>v>0).length,phase,rows,cols,msg,hp:hp.slice(),mx:mx.slice(),best,
    card:()=>{const c=$('#glend');return c&&!c.hidden?c.innerText:''}});
  el.__gl={hit:i=>hit(i),st};
  window.__glx={hit:i=>hit(i),st,best:()=>best,
    solve:()=>{let g=0;while(phase==='play'&&g++<400){const bi=bestMove(hp.slice());if(bi<0)break;hit(bi)}},
    worst:()=>{let wi=-1,wv=1e9;for(let i=0;i<hp.length;i++){if(hp[i]<=0)continue;const v=scoreMove(hp,i,rows,cols);if(v<wv){wv=v;wi=i}}return wi},
    setLvl:n=>{lvl=n;build()}};

  build();
});
