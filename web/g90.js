/* ===== اكس أو الكبيرة (Ultimate) ===== */
add('uxo','اكس أو الكبيرة','🔲','ألعاب ذكاء','9 لوحات اكس أو، بوت بثلاث مستويات صعوبة وعدّاد نتايج',el=>{
  const LN=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const win=a=>{for(const[x,y,z]of LN)if(a[x]&&a[x]===a[y]&&a[x]===a[z])return a[x];return 0};
  const blank=()=>Array.from({length:9},()=>Array(9).fill(0));
  const full=(B,i)=>B[i].every(x=>x);
  const closedB=(B,W,i)=>!!W[i]||full(B,i);
  const legalFor=(B,W,next)=>{const r=[];for(let b=0;b<9;b++){if(closedB(B,W,b))continue;if(next!==-1&&next!==b)continue;for(let c=0;c<9;c++)if(!B[b][c])r.push([b,c])}return r};
  const apply=(st,b,c,who)=>{const B=st.B.map(r=>r.slice()),W=st.W.slice();B[b][c]=who;
    if(!W[b]){const w=win(B[b]);if(w)W[b]=w}
    let over=0;const gw=win(W.map(x=>x===3?0:x));
    if(gw)over=gw;else if(W.every((w,i)=>closedB(B,W,i)))over=3;
    const next=closedB(B,W,c)?-1:c;
    if(!over&&!legalFor(B,W,next).length)over=3;
    return {B,W,turn:who===1?2:1,next,over}};
  const mvScore=(st,b,c)=>{let s=Math.random()*2;
    const t=st.B[b].slice();t[c]=2;if(win(t)===2)s+=40;
    const t1=st.B[b].slice();t1[c]=1;if(win(t1)===1)s+=22;
    const tg=closedB(st.B,st.W,c)?-1:c;
    if(tg>=0&&!st.W[tg]){const fr=[];for(let k=0;k<9;k++)if(!st.B[tg][k])fr.push(k);
      for(const k of fr){const u=st.B[tg].slice();u[k]=1;if(win(u)===1){s-=18;break}}
      for(const k of fr){const u=st.B[tg].slice();u[k]=2;if(win(u)===2){s+=12;break}}}
    else if(tg<0)s-=2;
    if(c===4)s+=3;if(c===0||c===2||c===6||c===8)s+=1;
    return s};
  const choose=(st,diff)=>{const L=legalFor(st.B,st.W,st.next);if(!L.length)return null;
    if(diff==='easy')return L[Math.floor(Math.random()*L.length)];
    if(diff!=='hard'){let best=null,bs=-1e9;for(const m of L){const v=mvScore(st,m[0],m[1]);if(v>bs){bs=v;best=m}}return best||L[0]}
    let best=null,bs=-1e9;
    for(const m of L){const s1=mvScore(st,m[0],m[1]);const af=apply(st,m[0],m[1],2);
      if(af.over===2)return m;
      let worst=0;for(const p of legalFor(af.B,af.W,af.next)){const t=af.B[p[0]].slice();t[p[1]]=1;let v=0;
        if(win(t)===1)v+=26;
        const tg=closedB(af.B,af.W,p[1])?-1:p[1];
        if(tg>=0&&!af.W[tg]){for(let k=0;k<9;k++)if(!af.B[tg][k]){const u=af.B[tg].slice();u[k]=1;if(win(u)===1){v+=12;break}}}
        if(v>worst)worst=v}
      const v=s1-worst*0.85;if(v>bs){bs=v;best=m}}
    return best||L[0]};
  const DIFFS=[['easy','سهل'],['normal','عادي'],['hard','صعب']];
  const loadSC=()=>{try{const o=JSON.parse(localStorage.getItem('fg_uxscore')||'null');if(o&&typeof o.w==='number'&&typeof o.best==='number')return o}catch(e){}return{w:0,d:0,l:0,st:0,best:0}};
  const saveSC=o=>{try{localStorage.setItem('fg_uxscore',JSON.stringify(o))}catch(e){}};
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';

  const SC=loadSC();
  let prevBest=SC.best,bestNow=SC.best;
  let st={B:blank(),W:Array(9).fill(0),turn:1,next:-1,over:0};
  let diff='normal';
  try{const d=localStorage.getItem('fg_uxdiff');if(d==='easy'||d==='normal'||d==='hard')diff=d}catch(e){}
  let last=null,scored=0,stack=[],tok=0,tokTimer=null;

  const verdict=()=>st.over===1?'كسبت اللوحة الكبيرة':(st.over===2?'البوت غلبك':'تعادل');
  const statsLine=()=>'كسبت '+SC.w+' · تعادل '+SC.d+' · خسرت '+SC.l+' · أحسن سلسلة '+(SC.best>0?SC.best:'—');
  const shareLine=()=>'لعبت اكس أو الكبيرة: كسبت '+SC.w+' وتعادل '+SC.d+' وخسرت '+SC.l+'، وأحسن سلسلة '+SC.best+' فوز';
  const recLine=()=>{const ns=st.over===1?SC.st+1:SC.st;
    if(st.over===1&&ns>prevBest&&ns>0)return 'أحسن سلسلة ليك: '+ns+' فوز ورا بعض';
    if(bestNow>0)return 'أحسن سلسلة عندك: '+bestNow+' فوز ورا بعض';
    return 'لسه مفيش سلسلة فوز'};

  el.innerHTML=`<div id="uxEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div style="font-size:18px;font-weight:800;color:#ffd54a">خلصت الجيم</div>
      <div id="uxV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="uxL" style="font-size:15px;margin-top:6px"></div>
      <div id="uxRec" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="uxAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">لعبة جديدة</button>
        <button id="uxSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div id="uxPlay">
      <div class="panel row" style="justify-content:space-around"><span>إنت</span><span id="uxRes">دورك</span><span>البوت</span></div>
      <div class="row" id="uxDiff" style="margin:8px 0 2px"></div>
      <p class="muted" id="uxStats" style="text-align:center;margin:2px 0 6px"></p>
      <div class="row" id="uxTools" style="margin:0 0 8px"></div>
      <div dir="ltr" id="uxBoard" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;max-width:340px;margin:0 auto"></div>
      <p class="muted" id="uxHint" style="text-align:center"></p>
    </div>`;
  const card=$('#uxEnd',el),cV=$('#uxV',el),cL=$('#uxL',el),cR=$('#uxRec',el),agB=$('#uxAg',el),shB=$('#uxSh',el);
  const playEl=$('#uxPlay',el),resEl=$('#uxRes',el),diffEl=$('#uxDiff',el),statsEl=$('#uxStats',el),toolsEl=$('#uxTools',el),boardEl=$('#uxBoard',el),hintEl=$('#uxHint',el);

  const draw=()=>{
    const lg=new Set(st.over||st.turn!==1?[]:legalFor(st.B,st.W,st.next).map(([b,c])=>b+','+c));
    resEl.innerHTML=st.over?(st.over===1?'<b class="good">كسبت</b>':st.over===2?'<b class="bad">البوت كسب</b>':'<b>تعادل</b>'):(st.turn===1?'دورك':'البوت بيفكر...');
    diffEl.innerHTML=DIFFS.map(([k,t])=>`<button class="btn sm" data-d="${k}" style="margin:2px;color:#fff;background:${diff===k?'#5e35b1':'#241640'};box-shadow:${diff===k?'inset 0 0 0 2px #b39ddb':'0 3px 0 #12082a'}">${t}</button>`).join('');
    statsEl.textContent=statsLine();
    toolsEl.innerHTML=(!st.over&&stack.length?'<button class="btn sm" id="ud" style="color:#fff;background:#3a2a66;box-shadow:0 3px 0 #1b1036">رجّع حركة</button>':'')+(st.over?'<button class="btn sm" id="nw">لعبة جديدة</button>':'');
    boardEl.innerHTML=st.B.map((bd,b)=>`<div style="position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:2px;padding:3px;border-radius:6px;background:${!st.over&&st.turn===1&&(st.next===-1||st.next===b)&&!closedB(st.B,st.W,b)?'#4527a0':'#1a1030'}">${bd.map((v,c)=>`<button data-b="${b}" data-c="${c}" style="aspect-ratio:1;padding:0;font-size:15px;border:0;border-radius:3px;background:${last&&last[0]===b&&last[1]===c?'#6a4cc0':'#2a1d4a'};color:${v===1?'#ff7043':'#4fc3f7'}">${v===1?'✕':v===2?'○':''}</button>`).join('')}${st.W[b]?`<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:54px;background:#000a;border-radius:6px;color:${st.W[b]===1?'#ff7043':st.W[b]===2?'#4fc3f7':'#aaa'}">${st.W[b]===1?'✕':st.W[b]===2?'○':'–'}</div>`:''}</div>`).join('');
    hintEl.textContent='الملعب اللي بيضيء هو اللي تلعب فيه.'+(st.next===-1&&!st.over?' (تلعب في أي لوحة)':'');
    $$('[data-d]',diffEl).forEach(x=>listen(x,'click',()=>{diff=x.dataset.d;try{localStorage.setItem('fg_uxdiff',diff)}catch(e){}beep(620,.03);draw()}));
    const ud=$('#ud',el);if(ud)listen(ud,'click',()=>{undo();beep(360,.04);draw()});
    const nw=$('#nw',el);if(nw)nw.onclick=()=>newGame();
    $$('[data-b]',boardEl).forEach(x=>listen(x,'click',()=>tap(+x.dataset.b,+x.dataset.c)));
  };

  const settle=()=>{
    if(scored)return false;
    scored=1;
    const line=recLine();
    const isRec=st.over===1&&SC.st+1>prevBest&&SC.st+1>0;
    if(st.over===1){SC.w++;SC.st++;if(SC.st>SC.best)SC.best=SC.st}
    else if(st.over===2){SC.l++;SC.st=0}
    else SC.d++;
    saveSC(SC);bestNow=SC.best;
    card.style.display='block';playEl.style.display='none';
    cV.textContent=verdict();
    cL.textContent='كسبت '+SC.w+' · تعادل '+SC.d+' · خسرت '+SC.l;
    cR.textContent=line;
    if(typeof beep==='function')beep(st.over===1?880:300,.14,'sine',.09);
    if(isRec&&typeof confetti==='function')confetti();
    return true;
  };

  const play=(b,c)=>{st=apply(st,b,c,st.turn);last=[b,c];if(st.over)settle();return st};

  const undo=()=>{if(st.over||!stack.length)return false;
    let s=stack.pop();st=s.st;last=s.last;
    if(st.turn!==1&&stack.length){s=stack.pop();st=s.st;last=s.last}
    return true};

  const botMove=()=>{const mine=++tok;
    if(tokTimer){tokTimer();tokTimer=null}
    tokTimer=later(550,()=>{tokTimer=null;if(mine!==tok)return;if(st.over||st.turn!==2)return;
      const m=choose(st,diff);if(m){stack.push({st,last});play(m[0],m[1])}draw()});
    return true};

  const tap=(b,c)=>{
    if(st.over||st.turn!==1)return false;
    if(!legalFor(st.B,st.W,st.next).some(m=>m[0]===b&&m[1]===c))return false;
    stack.push({st,last});play(b,c);
    if(typeof beep==='function')beep(500,.04);
    draw();
    if(!st.over&&st.turn===2)botMove();
    return true;
  };

  const newGame=()=>{
    tok++;if(tokTimer){tokTimer();tokTimer=null}
    st={B:blank(),W:Array(9).fill(0),turn:1,next:-1,over:0};
    last=null;scored=0;stack=[];
    prevBest=SC.best;bestNow=SC.best;
    card.style.display='none';playEl.style.display='';
    draw();
    return true;
  };

  agB.onclick=()=>newGame();
  shB.onclick=()=>{if(typeof shareResult==='function')shareResult('uxo',shareLine())};

  window.__uxo=()=>({
    st:()=>({turn:st.turn,next:st.next,over:st.over,diff,last,stack:stack.length,scored}),
    legal:()=>legalFor(st.B,st.W,st.next),
    play:(b,c)=>play(b,c),
    tap:(b,c)=>tap(b,c),
    click:(b,c)=>{const x=boardEl.querySelector('[data-b="'+b+'"][data-c="'+c+'"]');if(!x)return false;x.click();return true},
    undo:()=>undo(),
    setDiff:v=>{diff=v;draw();return diff},
    score:()=>({w:SC.w,d:SC.d,l:SC.l,st:SC.st,best:SC.best}),
    best:()=>bestNow,prevBest:()=>prevBest,
    redraw:()=>draw(),
    newGame:()=>newGame(),again:()=>{agB.click();return true},
    force:v=>{st.over=v;settle();draw();return st.over},
    finish:()=>{let g=0;while(!st.over&&g++<200){const L=legalFor(st.B,st.W,st.next);if(!L.length){st.over=3;settle();break}
      const m=st.turn===1?L[0]:choose(st,'easy');stack.push({st,last});play(m[0],m[1])}
      draw();return st.over},
    fast:d=>{let s={B:blank(),W:Array(9).fill(0),turn:1,next:-1,over:0};let g=0;
      while(!s.over&&g++<200){const L=legalFor(s.B,s.W,s.next);if(!L.length){s.over=3;break}
        const m=s.turn===1?L[Math.floor(Math.random()*L.length)]:choose(s,d||diff);s=apply(s,m[0],m[1],s.turn)}
      return s.over},
    verdict:()=>verdict(),recLine:()=>recLine(),shareLine:()=>shareLine(),stats:()=>statsLine(),
    card:()=>card.style.display!=='none',cardText:()=>card.textContent,cardFirst:()=>el.firstElementChild===card,
    hasShare:()=>typeof shareResult==='function',share:()=>{shB.click();return true},
    playShown:()=>playEl.style.display!=='none',
    res:()=>resEl.textContent,hint:()=>hintEl.textContent,
    boardCount:()=>boardEl.querySelectorAll('[data-b]').length,
    cell:(b,c)=>boardEl.querySelector('[data-b="'+b+'"][data-c="'+c+'"]'),
    diffBtns:()=>Array.prototype.slice.call(diffEl.querySelectorAll('[data-d]')),
    againBtn:()=>agB,shareBtn:()=>shB});

  draw();
});
