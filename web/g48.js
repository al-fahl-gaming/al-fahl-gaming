/* ===== لغز الصور (نونوجرام) ===== */
add('nonogram','لغز الصور','🖼️','ألعاب ذكاء','لوّن المربعات حسب الأرقام على الجنب وفوق عشان تطلع الصورة',el=>{
  if(!document.getElementById('ngcss')){
    const st=document.createElement('style');st.id='ngcss';st.textContent=`
    .ngbar{text-align:center;padding:10px 12px;border-radius:16px;background:linear-gradient(160deg,#ffffff1c,#ffffff08);border:1px solid #ffffff1f;box-shadow:0 5px 16px #0006;font-size:13.5px;color:#e8ddff;min-height:22px;line-height:1.45}
    .ngbtns{display:flex;flex-wrap:nowrap;gap:6px;justify-content:center;margin:10px 0 2px}
    .ngbtns button{flex:1 1 0;min-width:0;white-space:nowrap;border:0;border-radius:12px;padding:11px 3px;font-size:12px;font-weight:800;font-family:inherit;color:#fff;background:#ffffff1f;box-shadow:0 3px 0 #0005}
    .ngbtns button.on{background:linear-gradient(90deg,#ffd54a,#ff9100);color:#1a0d00;box-shadow:0 3px 0 #b36200}
    .ngbtns button:active{transform:translateY(2px);box-shadow:0 1px 0 #0005}
    #ngc{display:block;margin:10px auto 0;border-radius:14px;touch-action:manipulation;box-shadow:0 12px 28px #000b}
    `;document.head.appendChild(st)}
  const runs=a=>{const r=[];let c=0;for(const v of a){if(v)c++;else if(c){r.push(c);c=0}}if(c)r.push(c);return r.length?r:[0]};
  const banks=new Map();
  const bank=N=>{
    if(banks.has(N))return banks.get(N);
    const m=new Map();
    for(let mask=0;mask<(1<<N);mask++){
      const row=Array.from({length:N},(_,j)=>(mask>>j)&1), key=runs(row).join(',');
      if(!m.has(key))m.set(key,[]);
      m.get(key).push(row);
    }
    banks.set(N,m);return m;
  };
  const clues=sol=>[sol.map(runs),sol[0].map((_,j)=>runs(sol.map(r=>r[j])))];
  // Count until a second solution is found. A budget hit is inconclusive, not unique.
  const count=(N,rows,cols)=>{
    const m=bank(N), options=rows.map(r=>m.get(r.join(','))), domains=cols.map(c=>m.get(c.join(',')));
    let found=0,budget=4000;
    const walk=(i,d)=>{
      if(i===N){found++;return}
      for(const row of options[i]){
        if(found>=2||--budget<0)return;
        const next=[];
        for(let j=0;j<N;j++){
          const valid=d[j].filter(col=>col[i]===row[j]);
          if(!valid.length)break;
          next.push(valid);
        }
        if(next.length===N)walk(i+1,next);
      }
    };
    walk(0,domains);return budget<0?-1:found;
  };
  let previous='',stopClock=()=>{},stopResize=()=>{};
  const generate=N=>{
    for(let i=0;i<36;i++){
      const grid=Array.from({length:N},()=>Array.from({length:N},()=>Math.random()<.55?1:0));
      if(grid.flat().filter(Boolean).length<N*2||grid.toString()===previous)continue;
      if(count(N,...clues(grid))===1)return grid;
    }
    // Nested rows with one contiguous run per row give a unique fallback.
    const widths=shuffle(Array.from({length:N},(_,i)=>i+1));
    const flip=Math.random()<.5;
    const grid=widths.map(w=>Array.from({length:N},(_,i)=>(flip?N-1-i:i)<w?1:0));
    return grid.toString()===previous?grid.map(r=>r.slice().reverse()):grid;
  };
  const start=(N=5)=>{
    stopClock();stopResize();
    const sol=generate(N);previous=sol.toString();
    const [RC,CC]=clues(sol);
    const key='ngbest'+N,prevBest=store.get(key,0)||0;
    const maxRun=Math.max(...RC.map(a=>a.length),...CC.map(a=>a.length));
    let b=Array.from({length:N},()=>Array(N).fill(0)),mode=1,won=false,moves=0,sec=0,started=false;
    let cv=null,c=null,BS=332,H=332,clueArea=60,cell=50,DPR=1,P=8,inner=316,x0=68,y0=68;
    let began=0;
    const timer=setInterval(()=>{if(started&&!won){sec=Math.floor((Date.now()-began)/1000);const e=$('#ngt',el);if(e)e.textContent=sec}},200);
    stopClock=()=>clearInterval(timer);
    const same=(a,cc)=>a.length===cc.length&&a.every((v,i)=>v===cc[i]);
    const check=()=>RC.every((cc,i)=>same(runs(b[i].map(v=>v===1?1:0)),cc))&&CC.every((cc,j)=>same(runs(b.map(r=>r[j]===1?1:0)),cc));
    const rowOK=i=>same(runs(b[i].map(v=>v===1?1:0)),RC[i]),colOK=j=>same(runs(b.map(r=>r[j]===1?1:0)),CC[j]);
    const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    const measure=()=>{const host=cv.parentElement,pw=host?host.clientWidth:0;BS=Math.min(400,Math.round(pw||332));
      P=Math.max(6,Math.round(BS*0.025));inner=BS-2*P;
      clueArea=Math.round(0.58*maxRun*inner/(N+0.58*maxRun));
      clueArea=Math.max(Math.round(inner*0.15),Math.min(Math.round(inner*0.38),clueArea));
      cell=(inner-clueArea)/N;x0=P+clueArea;y0=P+clueArea;H=BS;DPR=Math.min(3,window.devicePixelRatio||1)};
    const paint=()=>{
      if(!cv||!cv.isConnected)return;
      measure();
      const S=Math.round(BS*DPR);
      if(cv.width!==S||cv.height!==S){cv.width=S;cv.height=S}
      cv.style.width=BS+'px';cv.style.height=BS+'px';
      c.setTransform(DPR,0,0,DPR,0,0);
      c.clearRect(0,0,BS,H);
      const bg=c.createLinearGradient(0,0,BS,H);
      bg.addColorStop(0,'#16213c');bg.addColorStop(.5,'#0e1729');bg.addColorStop(1,'#16213c');
      rr(0,0,BS,H,BS*0.028);c.fillStyle=bg;c.fill();
      c.fillStyle='#0a1223';
      c.fillRect(P,P,inner,clueArea);c.fillRect(P,P,clueArea,inner);c.fillRect(P,P,clueArea,clueArea);
      c.strokeStyle='rgba(255,255,255,.10)';c.lineWidth=1;
      c.beginPath();c.moveTo(x0,P);c.lineTo(x0,y0);c.lineTo(P,y0);c.stroke();
      const fsz=Math.max(8,Math.min(cell*0.5,(clueArea-8)/(maxRun*1.12)));
      for(let i=0;i<N;i++){
        const y=y0+i*cell;
        for(let j=0;j<N;j++){
          const x=x0+j*cell,v=b[i][j];
          c.fillStyle=v===1?'#2a3c62':'#1b2740';c.fillRect(x,y,cell,cell);
          if(v===1){
            const gg=c.createLinearGradient(x,y,x+cell,y+cell);
            gg.addColorStop(0,'#ffe082');gg.addColorStop(.5,'#ffc233');gg.addColorStop(1,'#e39b00');
            rr(x+1.2,y+1.2,cell-2.4,cell-2.4,Math.max(2,cell*0.14));c.fillStyle=gg;c.fill();
            c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1;c.stroke();
          }else if(v===2){
            c.strokeStyle='#8fa3c0';c.lineWidth=Math.max(1.4,cell*0.07);c.lineCap='round';
            c.beginPath();c.moveTo(x+cell*0.28,y+cell*0.28);c.lineTo(x+cell*0.72,y+cell*0.72);
            c.moveTo(x+cell*0.72,y+cell*0.28);c.lineTo(x+cell*0.28,y+cell*0.72);c.stroke();
          }
        }
      }
      c.strokeStyle='rgba(255,255,255,.16)';c.lineWidth=1;
      for(let k=0;k<=N;k++){
        const p=x0+k*cell;
        c.beginPath();c.moveTo(p,y0);c.lineTo(p,y0+N*cell);c.stroke();
        c.beginPath();c.moveTo(x0,y0+k*cell);c.lineTo(x0+N*cell,y0+k*cell);c.stroke();
      }
      c.strokeStyle='rgba(255,255,255,.42)';c.lineWidth=Math.max(1.6,cell*0.055);
      for(let k=5;k<N;k+=5){
        const p=x0+k*cell;
        c.beginPath();c.moveTo(p,y0);c.lineTo(p,y0+N*cell);c.stroke();
        c.beginPath();c.moveTo(x0,y0+k*cell);c.lineTo(x0+N*cell,y0+k*cell);c.stroke();
      }
      c.save();
      if(won){c.shadowColor='rgba(255,213,74,.65)';c.shadowBlur=16}
      c.strokeStyle=won?'#ffd54a':'rgba(255,255,255,.35)';c.lineWidth=won?3:2;
      c.strokeRect(x0+0.5,y0+0.5,N*cell-1,N*cell-1);
      c.restore();
      c.textAlign='center';c.textBaseline='middle';
      c.font=`800 ${Math.round(fsz)}px "Segoe UI",system-ui,Arial`;
      for(let i=0;i<N;i++){
        const rc=RC[i],ok=rowOK(i);
        c.fillStyle=ok?'#66bb6a':'#dbe4f3';
        for(let k=0;k<rc.length;k++){
          const x=x0-4-fsz/2-(rc.length-1-k)*(fsz*1.12);
          c.fillText(String(rc[k]),x,y0+i*cell+cell/2);
        }
      }
      for(let j=0;j<N;j++){
        const cc=CC[j],ok=colOK(j);
        c.fillStyle=ok?'#66bb6a':'#dbe4f3';
        for(let k=0;k<cc.length;k++){
          const y=y0-4-fsz/2-(cc.length-1-k)*(fsz*1.12);
          c.fillText(String(cc[k]),x0+j*cell+cell/2,y);
        }
      }
      const bar=$('#ngmsg',el);
      if(bar)bar.innerHTML=`وقت <b class="gold" id="ngt">${sec}</b> ث · أفضل ${prevBest||'—'} · ${mode===1?'دوس تملأ':'دوس تعلّم مربع فاضي'}`;
      const mb=$('#ngm1'),xb=$('#ngm2');
      if(mb&&xb){mb.className=mode===1?'on':'';xb.className=mode===2?'on':''}
    };
    const finish=()=>{
      if(won)return;
      won=true;sec=Math.max(1,Math.ceil((Date.now()-began)/1000));stopClock();
      const record=prevBest===0||sec<prevBest;
      if(record)store.set(key,sec);
      const score=`حلّيت لغز ${N}×${N} في ${sec} ثانية`;
      $('#ngscore',el).textContent=score+' · '+moves+' حركة';
      $('#ngrecord',el).textContent=record?`أحسن وقت ليك للحجم ده: ${sec} ث`:`أحسن وقت قبل كده: ${prevBest} ث`;
      $('#ngshare',el).onclick=()=>shareResult('nonogram',score+' في لغز الصور');
      $('#ngresult',el).hidden=false;
      $('#ngmsg',el).hidden=true;
      $('.ngbtns',el).hidden=true;$('.ngbtns',el).style.display='none';
      beep(900,.2);
    };
    const tap=(i,j)=>{if(won)return;if(!started){started=true;began=Date.now()}b[i][j]=b[i][j]===mode?0:mode;moves++;beep(500,.02);if(check())finish();paint()};
    const build=()=>{
      el.innerHTML=`<section id="ngresult" class="panel" hidden style="text-align:center;padding:12px;margin-bottom:8px">
        <strong class="gold" style="font-size:19px">الصورة اكتملت!</strong><div id="ngscore" style="margin:6px 0"></div><div class="muted" id="ngrecord"></div>
        <div style="display:flex;gap:8px;margin-top:8px"><button class="btn sm" style="flex:1" id="ngagain">لغز جديد</button><button class="btn alt sm" style="flex:1" id="ngshare">شارك نتيجتك</button></div>
        </section><div class="ngbar" id="ngmsg"></div><div><canvas id="ngc"></canvas></div>
        <div class="ngbtns"><button id="ngm1" class="on">تعبئة</button><button id="ngm2">علّم فاضي</button><button id="ngnw">لغز جديد</button><button id="ngsz">حجم ${N}×${N}</button></div>`;
      cv=$('#ngc',el);c=cv.getContext('2d');
      $('#ngagain',el).onclick=()=>start(N);
      cv.addEventListener('click',e=>{
        const r0=cv.getBoundingClientRect();
        const x=(e.clientX-r0.left)*(BS/Math.max(1,r0.width)),y=(e.clientY-r0.top)*(BS/Math.max(1,r0.height));
        const j=Math.floor((x-x0)/cell),i=Math.floor((y-y0)/cell);
        if(i<0||i>=N||j<0||j>=N)return;tap(i,j);
      });
      $('#ngm1',el).onclick=()=>{mode=1;paint()};
      $('#ngm2',el).onclick=()=>{mode=2;paint()};
      $('#ngnw',el).onclick=()=>start(N);
      $('#ngsz',el).onclick=()=>start(N===5?7:N===7?10:5);
      const onR=()=>paint();window.addEventListener('resize',onR);
      stopResize=()=>window.removeEventListener('resize',onR);
    };
    build();paint();
    window.__ng=()=>({sec:()=>sec,tap,sol,b:()=>b,won:()=>won,N,RC,CC,mode:()=>mode,setMode:m=>{mode=m;paint()},paint,count:()=>count(N,RC,CC),cellXY:(i,j)=>[x0+(j+.5)*cell,y0+(i+.5)*cell],
      solveAll:()=>{for(let i=0;i<N;i++)for(let j=0;j<N;j++)b[i][j]=sol[i][j]?1:0;if(check()&&!won){if(!started){started=true;began=Date.now()}finish();paint()}return won}});
  };
  onLeave(()=>{stopClock();stopResize()});
  start();
});
