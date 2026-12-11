/* ===== الوزراء (N-Queens) ===== */
add('queens','الوزراء','👑','ألعاب ذكاء','حط الوزراء على الرقعة من غير ما يهاجموا بعض',el=>{
  if(!document.getElementById('qcss')){
    const st=document.createElement('style');st.id='qcss';st.textContent=`
    .qbar{text-align:center;padding:10px 12px;border-radius:16px;background:linear-gradient(160deg,#ffffff1c,#ffffff08);border:1px solid #ffffff1f;box-shadow:0 5px 16px #0006;font-size:14.5px;color:#e8ddff;min-height:22px;line-height:1.4}
    .qbtns{display:flex;flex-wrap:nowrap;gap:6px;justify-content:center;margin:10px 0 2px}
    .qbtns button{flex:1 1 0;min-width:0;white-space:nowrap;border:0;border-radius:12px;padding:11px 4px;font-size:12.5px;font-weight:800;font-family:inherit;color:#fff;background:#ffffff1f;box-shadow:0 3px 0 #0005}
    .qbtns button.gold{background:linear-gradient(90deg,#ffd54a,#ff9100);color:#1a0d00;box-shadow:0 3px 0 #b36200}
    .qbtns button:active{transform:translateY(2px);box-shadow:0 1px 0 #0005}
    #qc{display:block;margin:10px auto 0;border-radius:14px;touch-action:manipulation;box-shadow:0 12px 28px #000b}
    `;document.head.appendChild(st)}
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  const SIZES=[6,8,5];
  let N=6,Q=new Set(),moves=0,won=false,last=null,onR=null;
  let cv=null,c=null,BS=332,frame=16,cell=50,DPR=1;
  let best=null,prevBest=0;
  const readBest=n=>{const v=store.get('qnBest'+n,null);return (typeof v==='number'&&v>0)?v:null};
  const bestTxt=()=>{const b=readBest(N);return b?b+' حركة':'—'};
  const verdict=()=>moves<=N?'ملك التوزيع':(moves<=N+4?'مش وحش':'محتاج تدريب');
  const recLine=()=>{if(prevBest===0||moves<prevBest)return 'أحسن نتيجة ليك: '+moves+' حركة';if(prevBest>0)return 'أحسن نتيجة قبل كده: '+prevBest+' حركة';return 'لسه مفيش نتيجة مسجلة'};
  const shareLine=()=>'حلّيت رقعة الوزراء '+N+'×'+N+' في '+moves+' حركة';

  el.innerHTML=`<div id="qnEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div style="font-size:18px;font-weight:800;color:#ffd54a">حلّيت الرقعة</div>
      <div id="qnV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="qnL" style="font-size:15px;margin-top:6px"></div>
      <div id="qnRec" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="qnAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">رقعة جديدة</button>
        <button id="qnSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div id="qnPlay">
      <div class="qbar" id="qmsg"></div>
      <div><canvas id="qc"></canvas></div>
      <div class="qbtns"><button id="qh">تلميح</button><button id="qs">6×6</button><button id="qc2">امسح الكل</button></div>
      <div class="panel" style="text-align:center;font-size:12px;margin-top:6px;opacity:.8">أحسن نتيجة: <b id="qnBest">—</b></div>
    </div>`;
  const card=$('#qnEnd',el),cV=$('#qnV',el),cL=$('#qnL',el),cR=$('#qnRec',el),agB=$('#qnAg',el),shB=$('#qnSh',el);
  const playEl=$('#qnPlay',el);
  const q=id=>el.querySelector('#'+id);
  if(typeof shareResult!=='function')shB.style.display='none';
  agB.onclick=()=>{reset()};
  shB.onclick=()=>{try{shareResult('queens',shareLine())}catch(e){}};

  const conf=()=>{const bad=new Set,L=[...Q].map(k=>[Math.floor(k/N),k%N]);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const[a,b]=L[i],[d,e]=L[j];if(a===d||b===e||Math.abs(a-d)===Math.abs(b-e)){bad.add(a*N+b);bad.add(d*N+e)}}return bad};
  const solve=(fixed)=>{const rows=new Set(),d1=new Set(),d2=new Set(),colsUsed=new Set();
    for(const k of fixed){const r=Math.floor(k/N),cc=k%N;if(rows.has(r)||d1.has(r-cc)||d2.has(r+cc))return null;rows.add(r);d1.add(r-cc);d2.add(r+cc);colsUsed.add(cc)}
    const res=[];
    const go=cc=>{if(res.length+fixed.size===N)return true;if(cc>=N)return false;if(colsUsed.has(cc))return go(cc+1);
      for(let r=0;r<N;r++){if(rows.has(r)||d1.has(r-cc)||d2.has(r+cc))continue;
        rows.add(r);d1.add(r-cc);d2.add(r+cc);res.push(r*N+cc);
        if(go(cc+1))return true;
        res.pop();rows.delete(r);d1.delete(r-cc);d2.delete(r+cc)}
      return false};
    return go(0)?res:null};
  const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const measure=()=>{const host=cv.parentElement,pw=host?host.clientWidth:0;BS=Math.max(258,Math.min(400,Math.round(pw||332)));frame=Math.round(BS*0.05);cell=(BS-frame*2)/N;DPR=Math.min(3,window.devicePixelRatio||1)};
  const cxy=k=>({x:frame+(k%N)*cell+cell/2,y:frame+Math.floor(k/N)*cell+cell/2});
  const crown=(x,y,s,glow)=>{
    c.save();c.translate(x-s*0.31,y-s*0.30);c.scale(s,s);
    if(glow){c.shadowColor='rgba(255,213,74,1)';c.shadowBlur=14}else{c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=5;c.shadowOffsetY=2}
    const g=c.createLinearGradient(0,0.2,1,0.9);
    g.addColorStop(0,'#fff6c9');g.addColorStop(.45,'#ffd54a');g.addColorStop(1,'#d18f00');
    c.beginPath();
    c.moveTo(.10,.74);c.lineTo(.15,.28);c.lineTo(.32,.50);c.lineTo(.50,.20);c.lineTo(.68,.50);c.lineTo(.85,.28);c.lineTo(.90,.74);c.closePath();
    c.fillStyle=g;c.fill();c.restore();
    c.save();c.translate(x-s*0.31,y-s*0.30);c.scale(s,s);
    c.lineJoin='round';c.lineWidth=.055;c.strokeStyle='#7a4a00';c.stroke();
    c.beginPath();c.rect(.10,.76,.80,.16);c.fillStyle=g;c.fill();c.stroke();
    c.restore();
  };
  const paint=()=>{
    if(!cv||!cv.isConnected)return;
    measure();
    const S=Math.round(BS*DPR);
    if(cv.width!==S||cv.height!==S){cv.width=S;cv.height=S}
    cv.style.width=BS+'px';cv.style.height=BS+'px';
    c.setTransform(DPR,0,0,DPR,0,0);
    c.clearRect(0,0,BS,BS);
    const fg=c.createLinearGradient(0,0,BS,BS);
    fg.addColorStop(0,'#2b5563');fg.addColorStop(.5,'#16323c');fg.addColorStop(1,'#2b5563');
    rr(0,0,BS,BS,BS*0.03);c.fillStyle=fg;c.fill();
    const bad=conf();
    for(let r=0;r<N;r++)for(let cc=0;cc<N;cc++){
      const x=frame+cc*cell,y=frame+r*cell,dark=(r+cc)%2;
      const sg=c.createLinearGradient(x,y,x+cell,y+cell);
      if(dark){sg.addColorStop(0,'#4e7f92');sg.addColorStop(1,'#3c6a7c')}
      else{sg.addColorStop(0,'#f8f1de');sg.addColorStop(1,'#e9dec4')}
      c.fillStyle=sg;c.fillRect(x,y,cell,cell);
    }
    if(last!=null&&Q.has(last)){
      const {x:cx,y:cy}=cxy(last);
      c.save();
      c.beginPath();c.rect(frame,frame,cell*N,cell*N);c.clip();
      c.strokeStyle='rgba(244,67,54,.55)';c.lineWidth=Math.max(1.6,cell*0.05);
      c.beginPath();c.moveTo(frame,cy);c.lineTo(frame+cell*N,cy);c.stroke();
      c.beginPath();c.moveTo(cx,frame);c.lineTo(cx,frame+cell*N);c.stroke();
      for(const s of [1,-1]){
        c.beginPath();
        c.moveTo(cx-cell*N*s,cy-cell*N);c.lineTo(cx+cell*N*s,cy+cell*N);c.stroke();
      }
      c.restore();
    }
    for(const k of Q){
      const r=Math.floor(k/N),cc=k%N,{x,y}=cxy(k);
      if(bad.has(k)){c.fillStyle='rgba(244,67,54,.32)';c.fillRect(frame+cc*cell,frame+r*cell,cell,cell)}
      crown(x,y+cell*0.02,cell*0.66,won);
    }
    if(last!=null&&Q.has(last)){
      const {x,y}=cxy(last);
      c.strokeStyle='rgba(255,213,74,.95)';c.lineWidth=Math.max(2,cell*0.06);
      c.beginPath();c.arc(x,y,cell*0.42,0,Math.PI*2);c.stroke();
    }
    if(bad.size){c.strokeStyle='rgba(244,67,54,.85)';c.lineWidth=Math.max(2,cell*0.055);
      for(const k of bad){const {x,y}=cxy(k);c.beginPath();c.arc(x,y,cell*0.44,0,Math.PI*2);c.stroke()}}
    const bar=q('qmsg');
    if(bar)bar.innerHTML=won?'<b class="big gold">برافو! وزّعتهم صح</b>':(bad.size?'<span style="color:#ff8a80">فيه تعارض بين الوزراء</span>':'وزراء على الرقعة: '+Q.size+'/'+N);
    const bb=q('qnBest');if(bb)bb.textContent=bestTxt();
    const sz=q('qs');if(sz)sz.textContent=N+'×'+N;
  };
  const showCard=()=>{
    cV.textContent=verdict();
    cL.textContent='حلّيت '+N+'×'+N+' في '+moves+' حركة';
    cR.textContent=recLine();
    const bb=q('qnBest');if(bb)bb.textContent=bestTxt();
    card.style.display='block';
    playEl.style.display='none';
  };
  const finish=()=>{
    won=true;beep(900,.3);later(180,()=>beep(1200,.25));
    if(moves>0&&(prevBest===0||moves<prevBest)){best=moves;store.set('qnBest'+N,best)}
    paint();
    showCard();
    return true;
  };
  const tap=k=>{
    if(won)return false;
    if(Q.has(k)){Q.delete(k);last=null}else{Q.add(k);last=k}
    moves++;beep(Q.has(k)?620:480,.03);
    const bad=conf();
    if(Q.size===N&&!bad.size){finish();return true}
    paint();return true;
  };
  const hint=()=>{
    if(won)return false;
    const s=solve(Q);if(!s){beep(200,.15);return false}
    const pick=s.find(k=>!Q.has(k));if(pick==null)return false;
    Q.add(pick);last=pick;moves++;beep(760,.05);
    if(Q.size===N&&!conf().size){finish();return true}
    paint();return true;
  };
  const clearAll=()=>{Q.clear();last=null;won=false;paint();return true};
  const reset=()=>{
    Q.clear();moves=0;won=false;last=null;
    prevBest=readBest(N)||0;
    best=prevBest||null;
    card.style.display='none';playEl.style.display='block';
    paint();
    return true;
  };
  const setSize=n=>{N=n;return reset()};
  const cycle=()=>{const i=SIZES.indexOf(N);return setSize(SIZES[(i+1)%SIZES.length])};

  cv=$('#qc',el);c=cv.getContext('2d');
  cv.addEventListener('click',e=>{
    const r0=cv.getBoundingClientRect();
    const x=(e.clientX-r0.left)*(BS/Math.max(1,r0.width)),y=(e.clientY-r0.top)*(BS/Math.max(1,r0.height));
    const cc=Math.floor((x-frame)/cell),r=Math.floor((y-frame)/cell);
    if(r<0||r>=N||cc<0||cc>=N)return;tap(r*N+cc);
  });
  listen($('#qh',el),'click',hint);
  listen($('#qs',el),'click',cycle);
  listen($('#qc2',el),'click',clearAll);
  onR=()=>paint();
  window.addEventListener('resize',onR);
  if(typeof onLeave==='function')onLeave(()=>{if(onR)window.removeEventListener('resize',onR)});

  window.__qn=()=>({
    N:N,n:N,moves:moves,won:won,phase:(won?'end':'play'),solved:won,
    Q:[...Q],hist:Q.size,confCount:conf().size,
    best:best,prevBest:prevBest,
    verdict:verdict(),recLine:recLine(),shareLine:shareLine(),bestTxt:bestTxt(),
    cardText:card.textContent.replace(/\s+/g,' ').trim(),
    cardFirst:!!(el.firstElementChild&&el.firstElementChild.id==='qnEnd'),
    card:card.style.display!=='none',
    playShown:playEl.style.display!=='none',
    hasShare:typeof shareResult==='function',
    bar:q('qmsg').textContent.replace(/\s+/g,' ').trim(),
    hud:()=>({sz:q('qs').textContent,b:q('qnBest').textContent}),
    tap:k=>tap(k),hint:()=>hint(),clearAll:()=>clearAll(),reset:()=>reset(),setSize:n=>setSize(n),cycle:()=>cycle(),paint:()=>paint(),
    solveNow:()=>{const s=solve(new Set());if(!s)return false;s.forEach(k=>Q.add(k));moves=s.length;finish();return true},
    setMoves:v=>{moves=v;return true},
    finish:()=>finish(),
    again:()=>reset(),
    share:()=>{try{shareResult('queens',shareLine())}catch(e){return false}return true},
    againBtn:agB,shareBtn:shB,cardEl:card,canvas:()=>cv,
    st:()=>({N:N,moves:moves,won:won,Q:[...Q],best:best,prevBest:prevBest})
  });

  reset();
});
