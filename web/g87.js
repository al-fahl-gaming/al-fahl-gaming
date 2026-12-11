/* ===== ناطحات السحاب ===== */
add('sky','ناطحات السحاب','🏙️','ألعاب ذكاء','املا المربعات والأرقام على الأطراف بتقولك شايف كام مبنى',el=>{
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  const W=330,H=330,K=2,M=26;
  const HC={1:['#93c5fd','#3b82f6'],2:['#7dd3fc','#0ea5e9'],3:['#a5b4fc','#4f46e5'],4:['#8b9cf7','#3730a3'],5:['#a78bfa','#312e81']};
  let N=4,CS=(W-2*M)/N,sol=[],clues=null,g=[],sel=null,won=false,secs=0,mistakes=0,best=null,prevBest=0;
  let cv=null,ctx=null;

  const readBest=n=>{const v=store.get('skBest'+n,null);return (typeof v==='number'&&v>0)?v:null};
  const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  const verdict=()=>{const t=25*N;return secs<=t?'مهندس ناطحات':(secs<=50*N?'مش وحش':'محتاج تدريب')};
  const recLine=()=>{
    if(secs>0&&(prevBest===0||secs<prevBest))return 'أحسن وقت ليك: '+fmt(secs);
    if(prevBest>0)return 'أحسن وقت قبل كده: '+fmt(prevBest);
    return 'لسه مفيش وقت مسجل';
  };
  const shareLine=()=>'حليت ناطحات السحاب '+N+'×'+N+' في '+fmt(secs);
  const bestTxt=()=>{const b=readBest(N);return b?fmt(b):'—'};

  el.innerHTML=`<div id="skEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div style="font-size:18px;font-weight:800;color:#ffd54a">حليت اللغز</div>
      <div id="skV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="skSc" style="font-size:15px;margin-top:6px"></div>
      <div id="skRec" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="skAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">لغز جديد</button>
        <button id="skSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div id="skPlay">
      <div class="panel row" style="justify-content:space-around;gap:6px">
        <span>الحجم <b class="gold big" id="skN">4×4</b></span>
        <span>الوقت <b id="skT">0:00</b></span>
        <span>أفضل <b id="skB">—</b></span>
        <span><button class="btn alt" id="sz" style="white-space:nowrap">اجرب 5×5</button></span></div>
      <canvas id="skc" width="660" height="660" style="width:100%;max-width:340px;display:block;margin:6px auto;border-radius:16px"></canvas>
      <div dir="ltr" class="row" id="skKeys" style="justify-content:center;margin-top:8px;gap:4px"></div>
      <p class="muted" style="text-align:center" id="skm"></p>
      <button class="btn alt" id="nw" style="width:100%">لغز جديد</button>
    </div>`;
  const card=$('#skEnd',el),cV=$('#skV',el),cS=$('#skSc',el),cR=$('#skRec',el),agB=$('#skAg',el),shB=$('#skSh',el);
  const playEl=$('#skPlay',el);
  const q=id=>el.querySelector('#'+id);
  if(typeof shareResult!=='function')shB.style.display='none';
  agB.onclick=()=>{newPuzzle()};
  shB.onclick=()=>{try{shareResult('sky',shareLine())}catch(e){}};
  cv=$('#skc',el);ctx=cv?cv.getContext('2d'):null;

  const gen=()=>{const base=Array.from({length:N},(_,i)=>i+1).sort(()=>Math.random()-.5);let rows=Array.from({length:N},(_,r)=>base.map((_,c)=>base[(r+c)%N]));rows.sort(()=>Math.random()-.5);const cp=Array.from({length:N},(_,i)=>i).sort(()=>Math.random()-.5);return rows.map(r=>cp.map(c=>r[c]))};
  const vis=a=>{let m=0,n=0;for(const x of a)if(x>m){m=x;n++}return n};
  const errs=()=>{const e=new Set();for(let r=0;r<N;r++)for(let c=0;c<N;c++){const v=g[r][c];if(!v)continue;for(let k=0;k<N;k++){if(k!==c&&g[r][k]===v)e.add(r+','+c);if(k!==r&&g[k][c]===v)e.add(r+','+c)}}return e};
  const lineBad=()=>{const bad=new Set();for(let r=0;r<N;r++){if(g[r].every(x=>x)){if(vis(g[r])!==clues.left[r])bad.add('L'+r);if(vis([...g[r]].reverse())!==clues.right[r])bad.add('R'+r)}}for(let c=0;c<N;c++){const cc=g.map(r=>r[c]);if(cc.every(x=>x)){if(vis(cc)!==clues.top[c])bad.add('T'+c);if(vis([...cc].reverse())!==clues.bot[c])bad.add('B'+c)}}return bad};
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};

  const paint=()=>{
    if(!ctx)return;
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W*K,H*K);ctx.setTransform(K,0,0,K,0,0);
    let bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#1b1633');bg.addColorStop(1,'#100d1f');
    rr(ctx,0,0,W,H,16);ctx.fillStyle=bg;ctx.fill();
    rr(ctx,M-5,M-5,W-2*M+10,H-2*M+10,10);ctx.fillStyle='rgba(255,255,255,.035)';ctx.fill();
    ctx.lineWidth=1.2;ctx.strokeStyle='rgba(255,255,255,.10)';ctx.stroke();
    const e=errs(),lb=lineBad();
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const x0=M+c*CS,y0=M+r*CS,p=CS*0.10,x=x0+p,y=y0+p,w=CS-2*p,h=CS-2*p,v=g[r][c];
      if(!v){
        rr(ctx,x,y,w,h,6);ctx.fillStyle='rgba(255,255,255,.05)';ctx.fill();
        ctx.setLineDash([4,4]);ctx.lineWidth=1.2;ctx.strokeStyle='rgba(255,255,255,.15)';ctx.stroke();ctx.setLineDash([]);
      }else{
        rr(ctx,x+2,y+3,w,h,7);ctx.fillStyle='rgba(0,0,0,.38)';ctx.fill();
        const hc=HC[Math.min(5,v)]||HC[5];
        const gr=ctx.createLinearGradient(x,y,x,y+h);gr.addColorStop(0,hc[0]);gr.addColorStop(1,hc[1]);
        rr(ctx,x,y,w,h,7);ctx.fillStyle=gr;ctx.fill();
        ctx.lineWidth=1.5;ctx.strokeStyle='rgba(255,255,255,.38)';ctx.stroke();
        const rh=h*0.32;
        ctx.save();rr(ctx,x,y,w,h,7);ctx.clip();
        ctx.fillStyle='rgba(255,255,255,.30)';ctx.fillRect(x,y,w,rh);
        ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(x,y+rh,w,1.2);
        const rowsN=Math.min(3,v),cw=w*0.17,ch=Math.min((h-rh-6)/rowsN*0.45,w*0.17);
        for(let i=0;i<rowsN;i++)for(let j=0;j<2;j++){
          const wx=x+w/2+(j-0.5)*w*0.36-cw/2,wy=y+rh+3+(h-rh-6)*(i+0.5)/rowsN-ch/2;
          ctx.fillStyle='rgba(255,255,255,.55)';rr(ctx,wx,wy,cw,ch,2);ctx.fill();
        }
        ctx.restore();
        ctx.direction='ltr';ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.font='bold '+Math.round(CS*0.30)+'px system-ui,-apple-system,sans-serif';
        ctx.fillStyle='#0b1020';ctx.fillText(String(v),x+w/2,y+rh/2);
        ctx.textBaseline='alphabetic';
      }
      const isS=sel&&sel[0]===r&&sel[1]===c;
      if(e.has(r+','+c)){rr(ctx,x,y,w,h,7);ctx.lineWidth=3;ctx.strokeStyle='#ff5252';ctx.stroke()}
      if(isS){rr(ctx,x-2,y-2,w+4,h+4,9);ctx.lineWidth=3;ctx.strokeStyle='#ffd54f';ctx.stroke();
        ctx.save();ctx.globalAlpha=.35;ctx.lineWidth=6;ctx.strokeStyle='#ffd54f';ctx.stroke();ctx.restore()}
    }
    const badge=(x,y,v,ok)=>{
      const s=Math.max(14,Math.min(19,CS*0.34));
      rr(ctx,x-s/2,y-s/2,s,s,5);ctx.fillStyle=ok?'rgba(255,213,79,.16)':'rgba(255,82,82,.22)';ctx.fill();
      ctx.lineWidth=1.3;ctx.strokeStyle=ok?'#ffd54f':'#ff5252';ctx.stroke();
      ctx.direction='ltr';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.font='bold '+Math.round(s*0.62)+'px system-ui,-apple-system,sans-serif';
      ctx.fillStyle=ok?'#ffd54f':'#ff8a80';ctx.fillText(String(v),x,y+0.5);
      ctx.textBaseline='alphabetic';
    };
    for(let c=0;c<N;c++){
      badge(M+(c+0.5)*CS,13,clues.top[c],!lb.has('T'+c));
      badge(M+(c+0.5)*CS,H-13,clues.bot[c],!lb.has('B'+c));
    }
    for(let r=0;r<N;r++){
      badge(13,M+(r+0.5)*CS,clues.left[r],!lb.has('L'+r));
      badge(W-13,M+(r+0.5)*CS,clues.right[r],!lb.has('R'+r));
    }
    if(won){rr(ctx,M-8,M-8,W-2*M+16,H-2*M+16,12);ctx.lineWidth=3;ctx.strokeStyle='#ffd54f';ctx.stroke()}
  };

  const updHud=()=>{
    const a=q('skN');if(a)a.textContent=N+'×'+N;
    const t=q('skT');if(t)t.textContent=fmt(secs);
    const b=q('skB');if(b)b.textContent=bestTxt();
  };
  const showCard=()=>{
    cV.textContent=verdict();
    cS.textContent='حليت '+N+'×'+N+' في '+fmt(secs)+' · غلطات: '+mistakes;
    cR.textContent=recLine();
    updHud();
    card.style.display='block';
    playEl.style.display='none';
  };
  const sync=()=>{
    const e=errs(),lb=lineBad();
    const full=g.every(r=>r.every(x=>x));
    const win=full&&e.size===0&&lb.size===0;
    const m=q('skm');
    if(m)m.textContent=win?'':('اختار مربع وبعدين رقم. كل رقم من 1 لـ '+N+' مرة واحدة في كل صف وعمود.');
    paint();
    if(win&&!won){
      won=true;
      if(secs>0&&(prevBest===0||secs<prevBest)){best=secs;store.set('skBest'+N,best)}
      beep(900,.3);confetti();
      showCard();
    }
  };

  const keysHTML=()=>{
    let h='';
    for(let i=1;i<=N;i++)h+='<button class="btn" data-n="'+i+'" style="flex:1 1 0;max-width:54px;white-space:nowrap;font-size:15px">'+i+'</button>';
    h+='<button class="btn alt" data-n="0" style="flex:1 1 0;max-width:60px;white-space:nowrap;font-size:13px">مسح</button>';
    return h;
  };

  const newPuzzle=()=>{
    sol=gen();
    const col=c=>sol.map(r=>r[c]);
    clues={top:Array.from({length:N},(_,c)=>vis(col(c))),bot:Array.from({length:N},(_,c)=>vis(col(c).reverse())),left:sol.map(r=>vis(r)),right:sol.map(r=>vis([...r].reverse()))};
    g=Array.from({length:N},()=>Array(N).fill(0));
    sel=null;won=false;secs=0;mistakes=0;
    CS=(W-2*M)/N;
    prevBest=readBest(N)||0;
    best=prevBest||null;
    card.style.display='none';playEl.style.display='block';
    const kb=q('skKeys');if(kb)kb.innerHTML=keysHTML();
    const sz=q('sz');if(sz)sz.textContent=(N===4?'اجرب 5×5':'ارجع 4×4');
    updHud();
    sync();
    return true;
  };
  const setSize=n=>{N=n;return newPuzzle()};

  const place=(r,c,v)=>{
    if(won||r<0||r>=N||c<0||c>=N)return false;
    g[r][c]=v;
    if(v){const e=errs();if(e.has(r+','+c))mistakes++}
    sync();
    return true;
  };

  cv.addEventListener('click',ev=>{
    if(won)return;
    const r=cv.getBoundingClientRect();
    const x=(ev.clientX-r.left)/r.width*W,y=(ev.clientY-r.top)/r.height*H;
    const c=Math.floor((x-M)/CS),rw=Math.floor((y-M)/CS);
    if(c<0||c>=N||rw<0||rw>=N)return;
    sel=[rw,c];paint();
  });
  q('skKeys').addEventListener('click',ev=>{
    const b=ev.target.closest?ev.target.closest('[data-n]'):null;
    if(!b||!sel||won)return;
    place(sel[0],sel[1],+b.getAttribute('data-n'));
  });
  q('nw').onclick=()=>newPuzzle();
  q('sz').onclick=()=>setSize(N===4?5:4);

  const stopTimer=every(1000,()=>{
    if(won)return false;
    secs++;
    const t=q('skT');if(t)t.textContent=fmt(secs);
    return false;
  });
  if(typeof onLeave==='function')onLeave(()=>{try{if(stopTimer)stopTimer()}catch(e){}});

  window.__sk=()=>({
    N:N,n:N,won:won,sel:sel?sel.slice():null,secs:secs,mistakes:mistakes,best:best,prevBest:prevBest,
    sol:sol.map(r=>r.slice()),g:g.map(r=>r.slice()),clues:clues,
    verdict:verdict(),recLine:recLine(),shareLine:shareLine(),bestTxt:bestTxt(),
    cardText:card.textContent.replace(/\s+/g,' ').trim(),
    cardFirst:!!(el.firstElementChild&&el.firstElementChild.id==='skEnd'),
    card:card.style.display!=='none',
    playShown:playEl.style.display!=='none',
    hasShare:typeof shareResult==='function',
    hud:()=>({n:q('skN').textContent,t:q('skT').textContent,b:q('skB').textContent}),
    place:(r,c,v)=>place(r,c,v),
    setSel:(r,c)=>{sel=[r,c];paint();return true},
    clearCell:(r,c)=>place(r,c,0),
    setSecs:v=>{secs=v;updHud();return true},
    setMistakes:v=>{mistakes=v;return true},
    setSize:n=>setSize(n),
    newPuzzle:()=>newPuzzle(),
    solveNow:()=>{for(let r=0;r<N;r++)for(let c=0;c<N;c++)g[r][c]=sol[r][c];sync();return won},
    finish:(s,m)=>{if(typeof s==='number')secs=s;if(typeof m==='number')mistakes=m;for(let r=0;r<N;r++)for(let c=0;c<N;c++)g[r][c]=sol[r][c];sync();return won},
    again:()=>newPuzzle(),
    share:()=>{try{shareResult('sky',shareLine())}catch(e){return false}return true},
    cellPos:(r,c)=>{if(!cv)return null;const b=cv.getBoundingClientRect();return {x:b.left+(M+(c+0.5)*CS)/W*b.width,y:b.top+(M+(r+0.5)*CS)/H*b.height}},
    canvas:()=>cv,againBtn:agB,shareBtn:shB,cardEl:card
  });

  newPuzzle();
});
