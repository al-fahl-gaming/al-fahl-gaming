/* ===== سكة القطر ===== */
add('train','ارسم السكة','🚂','ألعاب ذكاء','ارسم سكة من المحطة للمحطة التانية بالقطع اللي معاك — وبعدين شغّل القطر وشوفه بيوصل',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const N=9,CS=60,OX=50,OY=112;
  let best=store.get('trainbest',0)||0;
  let level=1,track=[],rocks=[],start={r:8,c:0},end={r:0,c:0},pieces=20,
      state='build',msg='دوس على المربعات عشان تحط سكة',train=null,path=[],pop=[],over=false,
      clock=Date.now(),loopOn=true,newBest=false,shake=0,flash=0,runT=0;

  const idx=(r,c)=>r*N+c;
  const inside=(r,c)=>r>=0&&r<N&&c>=0&&c<N;
  const isRock=(r,c)=>rocks.some(x=>x.r===r&&x.c===c);
  const isTrack=(r,c)=>track[idx(r,c)]===1;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>المراحل <b class="gold" id="trs" style="font-size:19px">0</b></span>
    <span>القطع <b id="trp" style="font-size:19px">20</b></span>
    <span>أحسن <b class="gold" id="trb" style="font-size:19px">0</b></span></div>
  <div class="row"><canvas id="trcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#1d2a20;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="row" style="display:flex;gap:8px;justify-content:center;margin-top:6px">
    <button class="btn" id="trgo" style="flex:1 1 46%;padding:10px 0">شغّل القطر</button>
    <button class="btn" id="trcl" style="flex:1 1 46%;padding:10px 0">امسح السكة</button></div>
  <div class="panel" style="text-align:center;font-size:13px" id="trh">دوس على المربعات عشان تحط سكة</div>`;
  const cv=$('#trcv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#trs',el);if(a)a.textContent=level-1;
    const b=$('#trp',el);if(b)b.textContent=pieces;
    const c=$('#trb',el);if(c)c.textContent=best;
    const h=$('#trh',el);if(h)h.textContent=msg};

  const newLevel=()=>{
    track=new Array(N*N).fill(0);
    rocks=[];pieces=20;state='build';train=null;path=[];runT=0;
    start={r:N-1,c:0};
    // نهاية بعيدة
    let tries=0;
    do{
      end={r:Math.floor(rr(0,3)),c:Math.floor(rr(N-4,N))};
      tries++;
    }while(tries<40&&(Math.abs(end.r-start.r)+Math.abs(end.c-start.c)<7));
    // صخور
    let k=0;
    while(rocks.length<7&&k++<200){
      const r=Math.floor(rr(0,N)),c=Math.floor(rr(0,N));
      if((r===start.r&&c===start.c)||(r===end.r&&c===end.c))continue;
      if(rocks.some(x=>x.r===r&&x.c===c))continue;
      if(Math.abs(r-end.r)+Math.abs(c-end.c)<2)continue;
      rocks.push({r,c});
    }
    msg='دوس على المربعات عشان تحط سكة';upd();
  };

  const reset=()=>{level=1;best=best||0;over=false;newBest=false;pop=[];shake=0;flash=0;newLevel()};

  /* ---------- رسم ---------- */
  const cellXY=(r,c)=>[OX+c*CS+CS/2,OY+r*CS+CS/2];

  const drawBoard=()=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#20301f');bg.addColorStop(.6,'#182418');bg.addColorStop(1,'#0f1710');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    // شبكة الأرض
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const x=OX+c*CS,y=OY+r*CS;
      g.fillStyle=(r+c)%2?'#2c3d2a':'#273724';
      if(g.roundRect)g.roundRect(x+3,y+3,CS-6,CS-6,10);else g.rect(x+3,y+3,CS-6,CS-6);
      g.fill();
      g.strokeStyle='rgba(255,255,255,.05)';g.lineWidth=1;g.stroke();
    }
  };

  const drawTrackCell=(r,c)=>{
    const [x,y]=cellXY(r,c);
    const nb=[[-1,0],[1,0],[0,-1],[0,1]].filter(([dr,dc])=>inside(r+dr,c+dc)&&isTrack(r+dr,c+dc));
    const isStart=(r===start.r&&c===start.c),isEnd=(r===end.r&&c===end.c);
    const hz=nb.some(([dr])=>dr===0),vt=nb.some(([,dc])=>dc===0);
    // فرشة الحصى
    g.fillStyle='rgba(150,120,80,.22)';
    if(g.roundRect)g.roundRect(x-CS/2+4,y-CS/2+4,CS-8,CS-8,8);else g.rect(x-CS/2+4,y-CS/2+4,CS-8,CS-8);
    g.fill();
    const rail=(x1,y1,x2,y2)=>{
      g.strokeStyle='#e6edf3';g.lineWidth=3.4;g.lineCap='butt';
      g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();
      g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.2;
      g.beginPath();g.moveTo(x1,y1-1);g.lineTo(x2,y2-1);g.stroke();
    };
    // فلنكات وقضبان باتجاه كل جار
    nb.forEach(([dr,dc])=>{
      g.strokeStyle='#7a5432';g.lineWidth=5;g.lineCap='butt';
      if(dc!==0){
        g.beginPath();g.moveTo(x+dc*18,y-13);g.lineTo(x+dc*18,y+13);g.stroke();
        rail(x,y-7,x+dc*CS/2,y-7);rail(x,y+7,x+dc*CS/2,y+7);
      }else{
        g.beginPath();g.moveTo(x-13,y+dr*18);g.lineTo(x+13,y+dr*18);g.stroke();
        rail(x-7,y,x-7,y+dr*CS/2);rail(x+7,y,x+7,y+dr*CS/2);
      }
    });
    if(!nb.length){rail(x-12,y,x+12,y)}
    if(isStart||isEnd){
      g.fillStyle=isEnd?'#69f0ae':'#ffd166';
      g.beginPath();g.arc(x,y,10,0,TAU);g.fill();
      g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;g.stroke();
    }
  };

  const drawRock=(r,c)=>{
    const [x,y]=cellXY(r,c);
    g.fillStyle='#4a4f52';
    g.beginPath();g.moveTo(x-18,y+16);g.lineTo(x-10,y-14);g.lineTo(x+6,y-18);g.lineTo(x+18,y+2);g.lineTo(x+12,y+16);
    g.closePath();g.fill();
    g.fillStyle='rgba(255,255,255,.16)';
    g.beginPath();g.moveTo(x-8,y-12);g.lineTo(x+4,y-15);g.lineTo(x+8,y-4);g.closePath();g.fill();
  };

  const drawStation=(r,c)=>{
    const [x,y]=cellXY(r,c);
    // سارية وعلم
    g.strokeStyle='#cfd8e3';g.lineWidth=4;
    g.beginPath();g.moveTo(x+14,y-24);g.lineTo(x+14,y+16);g.stroke();
    g.fillStyle='#69f0ae';
    g.beginPath();g.moveTo(x+14,y-24);g.lineTo(x-14,y-16);g.lineTo(x+14,y-8);g.closePath();g.fill();
    g.fillStyle='rgba(105,240,174,.22)';
    g.beginPath();g.arc(x,y,26,0,TAU);g.fill();
  };

  const drawLoco=(x,y,ang)=>{
    g.save();g.translate(x,y);g.rotate(ang);g.scale(1.35,1.35);
    g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,14,22,7,0,0,TAU);g.fill();
    // جسم
    const bg2=g.createLinearGradient(0,-20,0,14);
    bg2.addColorStop(0,'#e0533c');bg2.addColorStop(.6,'#b8321f');bg2.addColorStop(1,'#7d1f12');
    g.fillStyle=bg2;
    if(g.roundRect)g.roundRect(-22,-14,44,26,6);else g.rect(-22,-14,44,26);
    g.fill();
    // كابينة
    g.fillStyle='#2f3a44';
    if(g.roundRect)g.roundRect(-16,-26,20,14,4);else g.rect(-16,-26,20,14);
    g.fill();
    g.fillStyle='#9fd8ff';g.fillRect(-13,-23,14,7);
    // مدخنة
    g.fillStyle='#3d4952';g.fillRect(10,-26,7,14);
    // عجل
    g.fillStyle='#1b2026';
    [[-12,12],[10,12]].forEach(([wx,wy])=>{g.beginPath();g.arc(wx,wy,7,0,TAU);g.fill()});
    g.fillStyle='#fff6c8';g.beginPath();g.arc(20,-2,4.5,0,TAU);g.fill();
    g.fillStyle='rgba(255,246,200,.22)';g.beginPath();g.arc(24,0,12,0,TAU);g.fill();
    g.restore();
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    g.save();
    if(shake>0)g.translate(rr(-2,2)*shake,rr(-2,2)*shake);
    drawBoard();
    for(const r of rocks)drawRock(r.r,r.c);
    for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(isTrack(r,c))drawTrackCell(r,c);
    drawStation(end.r,end.c);
    g.direction='rtl';g.textAlign='center';
    g.fillStyle='rgba(255,255,255,.55)';g.font='bold 15px system-ui';
    g.fillText('وصّل السكة من المحطة الصفرا للخضرا',W/2,60);
    if(train){
      const [x,y]=cellXY(train.r,train.c);
      drawLoco(x,y,train.ang||0);
    }
    for(const p of pop){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;g.direction='ltr';
      g.font='bold '+p.sz+'px system-ui';g.textAlign='center';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    if(flash>0){g.fillStyle='rgba(105,240,174,'+(flash*0.25).toFixed(2)+')';g.fillRect(0,0,W,H)}
    g.restore();
    if(over){
      g.fillStyle='rgba(0,0,0,.68)';g.fillRect(0,0,W,H);
      g.textAlign='center';g.direction='rtl';
      g.fillStyle='#ffffff';g.font='bold 44px system-ui';g.fillText(level-1,W/2,300);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('مرحلة',W/2,338);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',W/2,420);
    }
  };

  /* ---------- منطق ---------- */
  const connected=()=>{
    const seen=new Set();const qq=[idx(start.r,start.c)];
    if(!isTrack(start.r,start.c))return false;
    seen.add(qq[0]);
    while(qq.length){
      const cur=qq.pop();
      const r=Math.floor(cur/N),c=cur%N;
      for(const [dr,dc] of [[-1,0],[1,0],[0,-1],[0,1]]){
        const nr=r+dr,nc=c+dc;
        if(!inside(nr,nc)||!isTrack(nr,nc))continue;
        const ni=idx(nr,nc);
        if(seen.has(ni))continue;
        seen.add(ni);qq.push(ni);
      }
    }
    return seen.has(idx(end.r,end.c));
  };

  const bfsPath=()=>{
    const prev=new Map();const qq=[idx(start.r,start.c)];
    prev.set(qq[0],-1);
    while(qq.length){
      const cur=qq.shift();
      if(cur===idx(end.r,end.c))break;
      const r=Math.floor(cur/N),c=cur%N;
      for(const [dr,dc] of [[-1,0],[1,0],[0,-1],[0,1]]){
        const nr=r+dr,nc=c+dc;
        if(!inside(nr,nc)||!isTrack(nr,nc))continue;
        const ni=idx(nr,nc);
        if(prev.has(ni))continue;
        prev.set(ni,cur);qq.push(ni);
      }
    }
    if(!prev.has(idx(end.r,end.c)))return [];
    const out=[];let cur=idx(end.r,end.c);
    while(cur!==-1){out.push({r:Math.floor(cur/N),c:cur%N});cur=prev.get(cur)}
    return out.reverse();
  };

  const startRun=()=>{
    if(state!=='build')return;
    if(!isTrack(start.r,start.c)){msg='لازم تحط سكة على المحطة الأول';upd();return}
    path=bfsPath();
    if(!path.length){
      state='fail';msg='القطر مش هيوصل — كمّل السكة';
      beep(200,.1,'square');shake=1;
      later(700,()=>{if(state==='fail'){state='build';train=null;upd()}});
      upd();return;
    }
    state='run';train={r:start.r,c:start.c,ang:0};runT=0;
    msg='القطر ماشي…';upd();
  };

  const finishRun=()=>{
    if(state!=='run')return;
    state='done';level++;
    if(level-1>best){best=level-1;store.set('trainbest',best);newBest=true}
    flash=1;beep(1040,.12);
    pop.push({x:W/2,y:OY-30,txt:'وصل',life:1,col:'#8ef0a0',sz:30});
    later(480,()=>{if(state==='done')newLevel()});
    upd();
  };

  const step=(dt)=>{
    if(!loopOn)return;
    for(const p of pop){p.y-=40*dt;p.life-=dt*1.2}
    pop=pop.filter(p=>p.life>0);
    if(shake>0)shake=Math.max(0,shake-dt*3.2);
    if(flash>0)flash=Math.max(0,flash-dt*2);
    if(state!=='run'||!train)return;
    if(train.r===end.r&&train.c===end.c){finishRun();return}
    runT+=dt;
    if(runT<0.12)return;
    runT=0;
    const i=path.findIndex(p=>p.r===train.r&&p.c===train.c);
    if(i<0||i>=path.length-1){finishRun();return}
    const nx=path[i+1];
    train.ang=Math.atan2(nx.r-train.r,nx.c-train.c);
    train.r=nx.r;train.c=nx.c;
    beep(360,.03);
    if(train.r===end.r&&train.c===end.c)finishRun();
  };

  const pos=e=>{const r2=cv.getBoundingClientRect();return [(e.clientX-r2.left)*W/r2.width,(e.clientY-r2.top)*H/r2.height]};
  const cellAt=(x,y)=>{
    const c=Math.floor((x-OX)/CS),r=Math.floor((y-OY)/CS);
    return inside(r,c)?{r,c}:null;
  };
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    if(state!=='build')return;
    const p=pos(e);const cell=cellAt(p[0],p[1]);
    if(!cell)return;
    if((cell.r===start.r&&cell.c===start.c)||(cell.r===end.r&&cell.c===end.c)){
      msg='دي محطة مش مربع فاضي';upd();return;
    }
    if(isRock(cell.r,cell.c)){msg='مش هتحط سكة على صخرة';upd();return}
    if(isTrack(cell.r,cell.c)){track[idx(cell.r,cell.c)]=0;pieces++;beep(300,.03)}
    else{
      if(pieces<=0){msg='مفيش قطع فاضلة — امسح سكة';upd();return}
      track[idx(cell.r,cell.c)]=1;pieces--;beep(520,.03);
    }
    msg=pieces>0?'دوس على المربعات عشان تحط سكة':'القطع خلصت — شغّل القطر';
    upd();
  });
  const goBtn=$('#trgo',el);
  if(goBtn)goBtn.addEventListener('click',()=>{if(state==='build')startRun();else if(state==='run'){state='build';train=null;msg='وقّفت القطر';upd()}});
  const clBtn=$('#trcl',el);
  if(clBtn)clBtn.addEventListener('click',()=>{
    if(state!=='build')return;
    track=new Array(N*N).fill(0);pieces=20;msg='دوس على المربعات عشان تحط سكة';upd();
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__tr={state:()=>state,level:()=>level,pieces:()=>pieces,best:()=>best,over:()=>over,
    start,end:()=>({r:end.r,c:end.c}),rocks:()=>rocks.map(x=>({r:x.r,c:x.c})),isTrack,place:(r,c)=>{if(!isTrack(r,c)&&pieces>0){track[idx(r,c)]=1;pieces--}return pieces},
    remove:(r,c)=>{if(isTrack(r,c)){track[idx(r,c)]=0;pieces++}},
    path:()=>bfsPath(),connected,startRun,run:()=>state,reset,render:draw,
    setPieces:n=>{pieces=n},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},on:()=>{loopOn=true;clock=Date.now()}};
});
