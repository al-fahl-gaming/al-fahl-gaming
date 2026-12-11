/* ===== الخيام ===== */
add('tents','الخيام','⛺','ألعاب ذكاء','كل شجرة ليها خيمة واحدة جنبها، والخيام مش بتلمس بعض حتى بالجنب. الأرقام اللي برة بتقول عدد الخيام في كل صف وكل عمود. 3 ألغاز',el=>{
  const LV=[{n:5,t:4},{n:6,t:6},{n:6,t:7}];
  let lvl=0,N=5,TREES=[],SOL=[],TENTS=[],ROW=[],COL=[],msg='',phase='play',solved=0,secs=0,totalSecs=0;
  let best=store.get('tnBest',0);
  const key=(r,c)=>r+','+c;
  const has=(set,r,c)=>set.has(key(r,c));
  const fmt=s=>s<60?(s+' ثانية'):(Math.floor(s/60)+' دقيقة'+(s%60?(' و'+(s%60)+' ثانية'):''));
  const clock=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');

  const allCells=n=>{const a=[];for(let r=0;r<n;r++)for(let c=0;c<n;c++)a.push([r,c]);return a};

  const solve=(n,trees,counts,limit)=>{
    const sols=[],cur=[];
    const ru=Array(n).fill(0),cu=Array(n).fill(0);
    const isTree=(r,c)=>trees.some(t=>t[0]===r&&t[1]===c);
    const rec=i=>{
      if(sols.length>=limit)return;
      if(i===trees.length){sols.push(cur.slice());return}
      const [tr,tc]=trees[i];
      const dirs=[[-1,0],[1,0],[0,-1],[0,1]];
      for(let d=0;d<4;d++){
        const r=tr+dirs[d][0],c=tc+dirs[d][1];
        if(r<0||c<0||r>=n||c>=n)continue;
        if(isTree(r,c))continue;
        if(cur.some(t=>t[0]===r&&t[1]===c))continue;
        if(cur.some(t=>Math.abs(t[0]-r)<=1&&Math.abs(t[1]-c)<=1))continue;
        const adj=trees.filter(t=>Math.abs(t[0]-r)+Math.abs(t[1]-c)===1).length;
        if(adj!==1)continue;
        if(counts&&(ru[r]+1>counts.r[r]||cu[c]+1>counts.c[c]))continue;
        cur.push([r,c]);ru[r]++;cu[c]++;
        rec(i+1);
        cur.pop();ru[r]--;cu[c]--;
        if(sols.length>=limit)return;
      }
    };
    rec(0);
    return sols;
  };

  const gen=()=>{
    const cfg=LV[lvl],n=cfg.n;
    for(let attempt=0;attempt<300;attempt++){
      const cells=shuffle(allCells(n));
      const trees=cells.slice(0,cfg.t).map(c=>[c[0],c[1]]);
      const first=solve(n,trees,null,1);
      if(!first.length)continue;
      const r=Array(n).fill(0),c2=Array(n).fill(0);
      first[0].forEach(([tr,tc])=>{r[tr]++;c2[tc]++});
      const all=solve(n,trees,{r,c:c2},2);
      if(all.length!==1)continue;
      N=n;TREES=trees;SOL=all[0];TENTS=new Set();ROW=r;COL=c2;phase='play';
      msg='دوس على مربع تحط خيمة، ودوس تاني تشيلها';
      return true;
    }
    return false;
  };

  const tentList=()=>Array.from(TENTS).map(k=>k.split(',').map(Number));
  const adjCount=(r,c)=>tentList().filter(([a,b])=>Math.abs(a-r)+Math.abs(b-c)===1).length;
  const treeAt=(r,c)=>TREES.some(t=>t[0]===r&&t[1]===c);
  const treeHas=(r,c)=>treeAt(r-1,c)||treeAt(r+1,c)||treeAt(r,c-1)||treeAt(r,c+1);

  const problems=()=>{
    const bad={};
    const tl=tentList();
    tl.forEach(([r,c])=>{
      if(!treeHas(r,c))bad[key(r,c)]=1;
      tl.forEach(([a,b])=>{
        if((a!==r||b!==c)&&Math.abs(a-r)<=1&&Math.abs(b-c)<=1){bad[key(r,c)]=1;bad[key(a,b)]=1}
      });
    });
    TREES.forEach(([r,c])=>{
      if(adjCount(r,c)>1)bad[key(r,c)]=1;
    });
    return bad;
  };

  const rowNow=r=>tentList().filter(t=>t[0]===r).length;
  const colNow=c=>tentList().filter(t=>t[1]===c).length;

  const isWin=()=>{
    const tl=tentList();
    if(tl.length!==TREES.length)return false;
    if(Object.keys(problems()).length)return false;
    if(TREES.some(([r,c])=>adjCount(r,c)!==1))return false;
    for(let i=0;i<N;i++){if(rowNow(i)!==ROW[i])return false;if(colNow(i)!==COL[i])return false}
    return true;
  };

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
      <span style="white-space:nowrap">لغز <b class="gold" id="tnL" style="font-size:18px">1 من 3</b></span>
      <span style="white-space:nowrap">وقت <b class="gold" id="tnT" style="font-size:18px">0:00</b></span>
      <span style="white-space:nowrap">حلّيت <b id="tnS" style="font-size:18px">0</b></span></div>
    <div class="panel" style="padding:8px"><div id="tnG" style="display:grid;gap:4px;max-width:332px;margin:0 auto"></div></div>
    <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="tnM">…</div>
    <div class="row" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:332px;margin:8px auto 0">
      <button class="btn alt" id="tnN" style="font-size:15px;padding:12px">لغز جديد</button>
      <button class="btn alt" id="tnR" style="font-size:15px;padding:12px">امسح الخيام</button></div>
    <div id="tnEnd" class="panel pop" hidden style="margin-top:10px;text-align:center">
      <div id="tnSc" class="big good"></div>
      <div id="tnRec" class="muted" style="margin-top:4px"></div>
      <div id="tnRec2" class="muted" style="margin-top:2px"></div>
      <button class="btn" id="tnNext2" style="width:100%;margin-top:10px;white-space:nowrap">اللغز اللي بعده</button>
      <div class="row" style="gap:8px;margin-top:8px">
        <button class="btn alt" id="tnAgain2" style="flex:1 1 0;white-space:nowrap">العب تاني</button>
        <button class="btn alt" id="tnShare" style="flex:1 1 0;white-space:nowrap">شارك نتيجتك</button></div>
    </div>`;

  const draw=()=>{
    const bad=problems();
    const g=$('#tnG');
    g.style.gridTemplateColumns='repeat('+(N+1)+',1fr)';
    let html='<div></div>';
    for(let c=0;c<N;c++){
      const over=colNow(c)>COL[c],done=colNow(c)===COL[c];
      html+='<div style="text-align:center;font-size:13px;font-weight:700;color:'+(over?'#ff6b6b':(done?'#7fe0a8':'#b9aee0'))+'">'+COL[c]+'</div>';
    }
    for(let r=0;r<N;r++){
      const over=rowNow(r)>ROW[r],done=rowNow(r)===ROW[r];
      html+='<div style="display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:'+(over?'#ff6b6b':(done?'#7fe0a8':'#b9aee0'))+'">'+ROW[r]+'</div>';
      for(let c=0;c<N;c++){
        const isTree=TREES.some(t=>t[0]===r&&t[1]===c);
        const isTent=has(TENTS,r,c);
        const isBad=bad[key(r,c)];
        const bg=isTent?(isBad?'rgba(255,90,90,.26)':'rgba(255,183,77,.20)'):(isTree?'rgba(102,187,106,.14)':'rgba(255,255,255,.05)');
        const bd=isBad?'2px solid #ff5a5a':(isTree?'2px solid rgba(127,224,168,.35)':'1px solid rgba(255,255,255,.10)');
        const treeSvg='<svg viewBox="0 0 24 24" width="23" height="23"><polygon points="12,1 5.5,10 18.5,10" fill="#66bb6a"/><polygon points="12,5.5 3.5,17 20.5,17" fill="#43a047"/><rect x="10.3" y="17" width="3.4" height="6" rx="1.2" fill="#8d6e63"/></svg>';
        const tentSvg='<svg viewBox="0 0 24 24" width="23" height="23"><polygon points="12,2.2 0.8,21.6 23.2,21.6" fill="#ffb74d"/><polygon points="12,10 7.2,21.6 16.8,21.6" fill="#a5682a"/><polygon points="12,14.5 10,21.6 14,21.6" fill="#6b4318"/></svg>';
        html+='<button class="btn" data-r="'+r+'" data-c="'+c+'" style="padding:0;height:44px;background:'+bg+';border:'+bd+';display:flex;align-items:center;justify-content:center">'+(isTree?treeSvg:(isTent?tentSvg:''))+'</button>';
      }
    }
    g.innerHTML=html;
    $('#tnL').textContent=(lvl+1)+' من 3';
    $('#tnT').textContent=clock(secs);
    $('#tnS').textContent=solved;
    $('#tnM').textContent=msg;
  };

  const showEnd=(justBest,prev)=>{
    const card=$('#tnEnd');if(!card)return;
    if(phase==='end'){
      $('#tnSc').textContent=`خلصت الـ 3 ألغاز في ${fmt(totalSecs)}`;
      $('#tnRec').textContent=`أحسن نتيجة: ${best} من 3`;
      $('#tnRec2').textContent='';
    }else{
      $('#tnSc').textContent=`حلّيت اللغز ${lvl+1} في ${fmt(secs)}`;
      $('#tnRec').textContent=justBest?`رقم جديد للغز: ${fmt(secs)}`:(prev?`أسرع وقت للغز: ${fmt(prev)}`:'لسه مفيش وقت مسجل للغز ده');
      $('#tnRec2').textContent=`حلّيت ${solved} من 3`;
    }
    const nx=$('#tnNext2'),ag=$('#tnAgain2');
    if(nx)nx.hidden=(phase!=='over');
    if(ag)ag.hidden=(phase!=='end');
    card.hidden=false;
    try{card.scrollIntoView({block:'nearest'})}catch(_){}
  };

  const tap=(r,c)=>{
    if(phase!=='play')return false;
    if(TREES.some(t=>t[0]===r&&t[1]===c)){msg='الشجرة مش بتتحرك، الخيمة بتتحط جنبها';draw();return false}
    const k=key(r,c);
    if(TENTS.has(k))TENTS.delete(k);else TENTS.add(k);
    if(isWin()){
      solved++;
      if(solved>best){best=solved;store.set('tnBest',best)}
      const rec=store.get('tnTime',{});const prev=rec[lvl]||0;const justBest=!prev||secs<prev;
      if(justBest){rec[lvl]=secs;store.set('tnTime',rec)}
      totalSecs+=secs;
      if(solved>=3){phase='end';msg='حلّيت الـ 3 ألغاز!'}
      else{phase='over';msg='تمام! كل شجرة ليها خيمة'}
      draw();showEnd(justBest,prev);return true;
    }
    msg=TENTS.has(k)?'حطيت خيمة':'شيلت الخيمة';
    draw();return true;
  };

  const newPuzzle=()=>{
    if(phase==='over')lvl=Math.min(2,lvl+1);
    if(!gen()){msg='مش عارف أبني لغز، دوس تاني';draw();return false}
    if(phase!=='play')phase='play';
    secs=0;
    const card=$('#tnEnd');if(card)card.hidden=true;
    draw();return true;
  };

  const restart=()=>{lvl=0;solved=0;totalSecs=0;phase='play';newPuzzle()};

  $('#tnG').onclick=e=>{const b=e.target.closest?e.target.closest('[data-r]'):null;if(b)tap(+b.getAttribute('data-r'),+b.getAttribute('data-c'))};
  $('#tnN').onclick=()=>newPuzzle();
  $('#tnR').onclick=()=>{TENTS.clear();msg='مسحت كل الخيام';draw()};
  const nx=$('#tnNext2');if(nx)nx.onclick=()=>newPuzzle();
  const ag=$('#tnAgain2');if(ag)ag.onclick=()=>restart();
  const sh=$('#tnShare');if(sh)sh.onclick=()=>shareResult('tents','الخيام · '+((phase==='end')?`خلصت الـ 3 ألغاز في ${fmt(totalSecs)}`:`حلّيت ${solved} من 3 ألغاز`));

  every(1000,()=>{if(phase==='play'){secs++;const t=$('#tnT');if(t)t.textContent=clock(secs)}});

  const st=()=>({N,lvl,TREES:TREES.map(t=>t.slice()),SOL:SOL.map(t=>t.slice()),TENTS:tentList(),ROW:ROW.slice(),COL:COL.slice(),msg,phase,solved,best,secs,
    card:()=>{const c=$('#tnEnd');return c&&!c.hidden?c.innerText:''}});
  el.__tn={st,tap:(r,c)=>tap(r,c),
    solve:()=>{TENTS=new Set(SOL.map(t=>key(t[0],t[1])));const w=isWin();if(w){solved++;if(solved>best){best=solved;store.set('tnBest',best)}if(solved>=3)phase='end';else phase='over';msg='حل صح'}else msg='مش حال';draw();return w},
    next:()=>newPuzzle(),reset:()=>{lvl=0;solved=0;phase='play';newPuzzle()},
    problems:()=>problems(),win:()=>isWin()};
  window.__tnx={st,tap:(r,c)=>tap(r,c),next:()=>newPuzzle(),restart,
    solveAll:()=>{TENTS=new Set(SOL.map(t=>key(t[0],t[1])));const k=key(SOL[0][0],SOL[0][1]);TENTS.delete(k);return tap(SOL[0][0],SOL[0][1])},
    setTents:list=>{TENTS=new Set(list.map(t=>key(t[0],t[1])));draw()},
    setSecs:n=>{secs=n;const t=$('#tnT');if(t)t.textContent=clock(secs)},
    win:()=>isWin()};

  if(!gen())msg='مش عارف أبني لغز';
  draw();
});
