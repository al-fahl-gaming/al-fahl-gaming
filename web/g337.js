/* ===== اطوِ المكعب ===== */
add('cubefold','اطوِ المكعب','🧊','ألعاب ذكاء','شبكة مربعات ملوّنة لو طويتها تبقى مكعب. عرف أنهي لون هيبقى قصاد اللون اللي في السؤال. 8 أسئلة في الجولة، واللعبة بتولّد شبكات جديدة كل مرة',el=>{
  const COLORS=[{n:'أحمر',d:'الأحمر',c:'#e53935'},{n:'أزرق',d:'الأزرق',c:'#1e88e5'},{n:'أخضر',d:'الأخضر',c:'#43a047'},{n:'أصفر',d:'الأصفر',c:'#f9a825'},{n:'برتقالي',d:'البرتقالي',c:'#fb8c00'},{n:'بنفسجي',d:'البنفسجي',c:'#8e24aa'}];
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  const neg=v=>[-v[0],-v[1],-v[2]];
  const same=(a,b)=>a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2];

  const fold=cells=>{
    const K=(r,c)=>r+','+c;
    const has={};cells.forEach(([r,c])=>has[K(r,c)]=1);
    const m={};m[K(cells[0][0],cells[0][1])]={u:[1,0,0],v:[0,1,0],n:[0,0,1]};
    const q=[cells[0]],seen={};seen[K(cells[0][0],cells[0][1])]=1;
    while(q.length){
      const [r,c]=q.shift(),f=m[K(r,c)];
      const steps=[[0,1],[0,-1],[1,0],[-1,0]];
      for(const [dr,dc] of steps){
        const rr=r+dr,cc=c+dc;
        if(!has[K(rr,cc)])continue;
        let nf;
        if(dc===1)nf={u:neg(f.n),v:f.v,n:f.u};
        else if(dc===-1)nf={u:f.n,v:f.v,n:neg(f.u)};
        else if(dr===1)nf={u:f.u,v:neg(f.n),n:f.v};
        else nf={u:f.u,v:f.n,n:neg(f.v)};
        const k=K(rr,cc);
        if(m[k]){if(!same(m[k].n,nf.n))return null}
        else{m[k]=nf;q.push([rr,cc])}
      }
    }
    if(Object.keys(m).length!==6)return null;
    const ns=Object.keys(m).map(k=>m[k].n);
    for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(same(ns[i],ns[j]))return null;
    return m;
  };

  const randNet=()=>{
    for(let t=0;t<400;t++){
      const cells=[[0,0]],set={'0,0':1};
      let guard=0;
      while(cells.length<6&&guard++<80){
        const [r,c]=cells[rand(cells.length)];
        const d=[[0,1],[0,-1],[1,0],[-1,0]][rand(4)];
        const rr=r+d[0],cc=c+d[1];
        if(rr<-2||rr>2||cc<-2||cc>2)continue;
        if(set[rr+','+cc])continue;
        set[rr+','+cc]=1;cells.push([rr,cc]);
      }
      if(cells.length!==6)continue;
      if(fold(cells))return cells;
    }
    return null;
  };

  const ROUND=8;
  let NET=[],MAP=null,COL=[],QI=0,OPTS=[],ANS=0,phase='play',score=0,msg='',reveal=false,tries=0;
  let best=null,prevBest=0,justBest=false;

  const readBest=()=>{const v=store.get('cfBest',null);return (typeof v==='number'&&v>0)?v:null};
  const bestTxt=()=>{const b=readBest();return b?b+'/'+ROUND:'—'};
  const verdict=()=>score>=ROUND?'مهندس مكعبات':(score>=5?'مش وحش':'محتاج تدريب');
  const recLine=()=>{
    if(justBest)return 'أحسن نتيجة ليك: '+score+' من '+ROUND;
    if(prevBest>0)return 'أحسن نتيجة قبل كده: '+prevBest+' من '+ROUND;
    return 'لسه مفيش نتيجة مسجلة';
  };
  const shareLine=()=>'جبت '+score+' من '+ROUND+' في اطوِ المكعب';

  el.innerHTML=`<div id="cfEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div id="cfT" style="font-size:18px;font-weight:800;color:#ffd54a">خلصت الجولة</div>
      <div id="cfV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="cfSc" style="font-size:15px;margin-top:6px"></div>
      <div id="cfRec" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="cfAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">جولة جديدة</button>
        <button id="cfSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div id="cfPlay">
      <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;padding:8px 6px">
        <span style="white-space:nowrap">سؤال <b class="gold" style="font-size:17px"><span id="cfI">1</span>/8</b></span>
        <span style="white-space:nowrap">صح <b style="font-size:17px" id="cfS">0</b></span>
        <span style="white-space:nowrap">أحسن <b style="font-size:17px" id="cfB">—</b></span></div>
      <div class="panel" style="padding:10px;margin:8px 0"><div id="cfNet" style="display:grid;gap:3px;justify-content:center"></div></div>
      <div class="panel" id="cfQ" style="font-size:16px;font-weight:700;padding:12px"></div>
      <div class="opts" id="cfO" style="grid-template-columns:1fr 1fr"></div>
      <div id="cfR"></div>
    </div>`;
  const card=el.querySelector('#cfEnd'),cT=el.querySelector('#cfT'),cV=el.querySelector('#cfV'),
        cS=el.querySelector('#cfSc'),cR=el.querySelector('#cfRec'),
        agB=el.querySelector('#cfAg'),shB=el.querySelector('#cfSh'),playEl=el.querySelector('#cfPlay');
  if(typeof shareResult!=='function')shB.style.display='none';
  agB.onclick=()=>start();
  shB.onclick=()=>{try{shareResult('cubefold',shareLine())}catch(e){}};
  const q=id=>el.querySelector('#'+id);

  const make=()=>{
    const cells=randNet();
    if(!cells){msg='مشكلة في توليد الشبكة';return false}
    NET=cells.slice();
    MAP=fold(cells);
    COL=shuffle([0,1,2,3,4,5]);
    const ask=rand(6);
    const myN=MAP[cells[ask][0]+','+cells[ask][1]].n;
    let opp=-1;
    for(let i=0;i<6;i++){
      const n=MAP[cells[i][0]+','+cells[i][1]].n;
      if(same(n,neg(myN)))opp=i;
    }
    QI=ask;ANS=opp;
    const others=shuffle([0,1,2,3,4,5].filter(i=>i!==ask&&i!==opp)).slice(0,3);
    OPTS=shuffle([opp,...others]);
    phase='play';reveal=false;msg='';
    return true;
  };

  const netHTML=()=>{
    const rs=NET.map(p=>p[0]),cs=NET.map(p=>p[1]);
    const r0=Math.min(...rs),r1=Math.max(...rs),c0=Math.min(...cs),c1=Math.max(...cs);
    const W=c1-c0+1,H=r1-r0+1;
    const cellAt={};NET.forEach(([r,c],i)=>cellAt[r+','+c]=i);
    const size=Math.min(56,Math.floor(300/Math.max(W,H)));
    q('cfNet').style.cssText='grid-template-columns:repeat('+W+','+size+'px);grid-template-rows:repeat('+H+','+size+'px);display:grid;gap:3px;justify-content:center';
    let out='';
    for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){
      const i=cellAt[r+','+c];
      if(i===undefined){out+='<div></div>';continue}
      const isQ=i===QI,isA=reveal&&i===ANS;
      const ring=isA?'box-shadow:inset 0 0 0 4px #ffffff,0 0 12px #fff;':(isQ?'box-shadow:inset 0 0 0 3px #ffffffcc;':'box-shadow:inset 0 0 0 1px #ffffff22;');
      out+='<div style="background:'+COLORS[COL[i]].c+';border-radius:8px;'+ring+'"></div>';
    }
    return out;
  };

  const hud=()=>{
    q('cfI').textContent=Math.min(tries+1,ROUND);
    q('cfS').textContent=score;
    q('cfB').textContent=bestTxt();
  };

  const paint=()=>{
    q('cfNet').innerHTML=netHTML();
    hud();
    if(phase==='play'||phase==='done'){
      q('cfQ').innerHTML='<span style="display:inline-block;width:14px;height:14px;border-radius:4px;background:'+COLORS[COL[QI]].c+';vertical-align:-2px;margin-inline-end:6px;box-shadow:0 0 0 1px #ffffff55"></span>اللون اللي هيبقى قصاد '+COLORS[COL[QI]].d+' هو إيه؟';
    }
    if(phase==='play'){
      q('cfO').innerHTML=OPTS.map((i,k)=>'<button class="opt" data-k="'+k+'"><span style="display:inline-block;width:14px;height:14px;border-radius:4px;background:'+COLORS[i].c+';margin-inline-end:8px;vertical-align:-2px;box-shadow:0 0 0 1px #ffffff55"></span>'+COLORS[i].n+'</button>').join('');
      $$('#cfO .opt',el).forEach(b=>b.onclick=()=>answer(+b.dataset.k));
      q('cfR').innerHTML='';
    }
  };

  const showCard=()=>{
    cT.textContent='خلصت الجولة';
    cV.textContent=verdict();
    cS.textContent='جاوبت '+score+' من '+ROUND+' صح';
    cR.textContent=recLine();
    hud();
    card.style.display='block';
    playEl.style.display='none';
  };

  const endRound=()=>{
    phase='end';
    if(score>prevBest&&score>0){best=score;justBest=true;store.set('cfBest',best)}
    showCard();
    if(score>=5)try{confetti()}catch(e){}
    return true;
  };

  const answer=k=>{
    if(phase!=='play')return false;
    const ok=OPTS[k]===ANS;
    $$('#cfO .opt',el).forEach((b,j)=>{b.onclick=null;if(OPTS[j]===ANS)b.classList.add('ok');else if(j===k)b.classList.add('no')});
    if(ok){score++;try{beep(880,.1);buzz(25)}catch(e){}}
    else try{beep(220,.16,'sawtooth',.08)}catch(e){}
    phase='done';reveal=true;
    paint();
    q('cfS').textContent=score;
    q('cfR').innerHTML='<div class="panel" style="padding:10px;font-size:14.5px;text-align:center">'+
      '<div style="font-weight:800;color:'+(ok?'#69f0ae':'#ff8a80')+';margin-bottom:4px">'+(ok?'صح عليك':'غلط، الصح '+COLORS[ANS].d)+'</div>'+
      '<div class="muted" style="font-size:13px">المربع اللي عليه إطار أبيض ده الوش القصاد</div>'+
      '<button class="btn" id="cfN" style="margin-top:10px;font-size:16px;padding:12px">'+(tries+1>=ROUND?'شوف النتيجة':'التالي')+'</button></div>';
    q('cfN').onclick=()=>next();
    return ok;
  };

  const next=()=>{
    if(phase!=='done')return false;
    if(tries+1>=ROUND)return endRound();
    tries++;make();paint();
    return true;
  };

  const start=()=>{
    tries=0;score=0;justBest=false;
    prevBest=readBest()||0;
    best=prevBest||null;
    card.style.display='none';playEl.style.display='block';
    make();paint();
    return true;
  };

  window.__cf=()=>({
    tries:tries,score:score,phase:phase,msg:msg,reveal:reveal,best:best,prevBest:prevBest,justBest:justBest,
    net:NET.map(p=>p.slice()),col:COL.slice(),qi:QI,ans:ANS,opts:OPTS.slice(),round:ROUND,
    normals:MAP?NET.map(([r,c])=>MAP[r+','+c].n.slice()):[],
    verdict:verdict(),recLine:recLine(),shareLine:shareLine(),bestTxt:bestTxt(),
    cardText:card.textContent.replace(/\s+/g,' ').trim(),
    cardFirst:!!(el.firstElementChild&&el.firstElementChild.id==='cfEnd'),
    card:card.style.display!=='none',
    playShown:playEl.style.display!=='none',
    hasShare:typeof shareResult==='function',
    hud:()=>({i:q('cfI').textContent,s:q('cfS').textContent,b:q('cfB').textContent}),
    ansK:()=>OPTS.indexOf(ANS),
    answer:k=>answer(k),
    next:()=>next(),
    newG:()=>start(),
    share:()=>{try{shareResult('cubefold',shareLine())}catch(e){return false}return true},
    fold:c=>fold(c),
    againBtn:agB,shareBtn:shB,cardEl:card
  });

  start();
});
