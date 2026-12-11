/* ===== نظّف الشباك ===== */
add('window','نظّف الشباك','🪟','ألعاب مهارة','حرّك الصباع على الشباك الوسخ عشان تنظّفه وتشوف المنظر اللي برّه',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const FX=58,FY=120,FW=W-116,FH=470,GB=18;   // إطار الشباك
  const GX=FX+GB,GY=FY+GB,GW=FW-GB*2,GH=FH-GB*2;
  const GC=26,GR=28,CW=GW/GC,CH=GH/GR;
  let best=store.get('wnbest',0)||0;
  let score=0,left=60,started=false,over=false,level=1,
      grid=[],cleaned=0,blobs=[],
      pops=[],flash=0,flashCol='#8ef0a0',msg='حرّك صباعك على الزجاج',
      clock=Date.now(),loopOn=true,newBest=false,wx=GX+GW/2,wy=GY+GH/2,wiping=false;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>نظيف <b class="gold" id="wns" style="font-size:19px">0</b></span>
    <span>الوقت <b id="wnt" style="font-size:19px">60</b></span>
    <span>المرحلة <b class="gold" id="wnl" style="font-size:19px">1</b></span></div>
  <div class="row"><canvas id="wncv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#1b2230;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="wnh">حرّك صباعك على الزجاج</div>`;
  const cv=$('#wncv',el),g=cv.getContext('2d');

  const upd=()=>{const a=$('#wns',el);if(a)a.textContent=score;
    const b=$('#wnt',el);if(b)b.textContent=Math.max(0,Math.ceil(left));
    const c=$('#wnl',el);if(c)c.textContent=level;
    const d=$('#wnh',el);if(d)d.textContent=over?'خلص الوقت — دوس تاني':msg};

  const mkDirt=()=>{
    grid=new Array(GC*GR).fill(0);cleaned=0;
    // بقع ثابتة لكل خلية عشان الوسخ يبان طبيعي
    blobs=[];
    const n=GC*GR;
    for(let i=0;i<n;i++){
      const h1=Math.abs(Math.sin(i*12.9898+level*7.31)*43758.5453)%1;
      const h2=Math.abs(Math.sin(i*78.233+level*3.17)*43758.5453)%1;
      const h3=Math.abs(Math.sin(i*37.719+level*11.7)*43758.5453)%1;
      blobs.push([h1,h2,h3]);
    }
  };
  const reset=()=>{score=0;left=60;started=false;over=false;level=1;pops=[];flash=0;newBest=false;
    wx=GX+GW/2;wy=GY+GH/2;wiping=false;mkDirt();msg='حرّك صباعك على الزجاج';upd()};

  const cover=()=>cleaned/(GC*GR);

  const wipe=(x,y)=>{
    if(over)return;
    if(!started){started=true;msg='كمّل لحد ما الزجاج يبقى نضيف'}
    wx=x;wy=y;
    const r=46;
    if(x<GX-r||x>GX+GW+r||y<GY-r||y>GY+GH+r)return;
    const c0=Math.max(0,Math.floor((x-r-GX)/CW)),c1=Math.min(GC-1,Math.floor((x+r-GX)/CW));
    const r0=Math.max(0,Math.floor((y-r-GY)/CH)),r1=Math.min(GR-1,Math.floor((y+r-GY)/CH));
    for(let cy=r0;cy<=r1;cy++)for(let cx=c0;cx<=c1;cx++){
      const idx=cy*GC+cx;
      if(grid[idx])continue;
      const px=GX+(cx+.5)*CW,py=GY+(cy+.5)*CH;
      if(Math.hypot(px-x,py-y)<=r-2){grid[idx]=1;cleaned++}
    }
    const p=cover();
    if(p>=0.97){
      score++;flash=1;flashCol='#8ef0a0';
      pops.push({x:W/2,y:FY+FH/2,txt:'نضيف!',life:1,col:'#8ef0a0',sz:34});
      if(score%3===0)level++;
      msg='شباك نضيف! واحد جديد';
      mkDirt();upd();return;
    }
    msg='نضّفت '+Math.round(p*100)+'٪';
    upd();
  };

  const step=dt=>{
    if(!loopOn)return;
    if(started&&!over){
      left-=dt;
      if(left<=0){left=0;over=true;wiping=false;
        if(score>best){best=score;store.set('wnbest',best);newBest=true}
        upd()}
    }
    for(const p of pops){p.y-=44*dt;p.life-=dt*1.15}
    pops=pops.filter(p=>p.life>0);
    if(flash>0)flash=Math.max(0,flash-dt*2.2);
  };

  /* ---------- رسم ---------- */
  const drawScene=()=>{
    const sg=g.createLinearGradient(0,0,0,H);
    sg.addColorStop(0,'#79b8e8');sg.addColorStop(.6,'#bfe0f2');sg.addColorStop(1,'#ffe3b8');
    g.fillStyle=sg;g.fillRect(0,0,W,H);
    // شمس
    const sun=g.createRadialGradient(470,190,10,470,190,110);
    sun.addColorStop(0,'rgba(255,250,215,.95)');sun.addColorStop(1,'rgba(255,225,150,0)');
    g.fillStyle=sun;g.beginPath();g.arc(470,190,110,0,TAU);g.fill();
    g.fillStyle='#fff6cf';g.beginPath();g.arc(470,190,34,0,TAU);g.fill();
    // سحاب
    g.fillStyle='rgba(255,255,255,.7)';
    [[150,180,42],[196,190,30],[300,150,34]].forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fill()});
    // عمارات
    const bs=[[40,300,120,400,'#8fa6bd'],[170,360,110,340,'#9db3c8'],[292,250,130,450,'#7f97af'],[432,320,120,380,'#93a9bf'],[556,280,80,420,'#869eb6']];
    for(const [x,y,w,h,c] of bs){
      g.fillStyle=c;g.fillRect(x,y,w,h);
      g.fillStyle='rgba(255,255,255,.28)';
      for(let yy=y+14;yy<y+h-10;yy+=26)for(let xx=x+10;xx<x+w-14;xx+=22)g.fillRect(xx,yy,11,13);
    }
    // شجر
    g.fillStyle='#4f8f5a';
    [[110,690,60],[520,690,70],[330,700,50]].forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fill()});
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    g.fillStyle='#1b2230';g.fillRect(0,0,W,H);
    g.fillStyle='#e8e2d4';
    g.beginPath();g.roundRect(FX-14,FY-14,FW+28,FH+28,16);g.fill();
    g.fillStyle='#b9b2a2';
    g.beginPath();g.roundRect(FX-6,FY-6,FW+12,FH+12,10);g.fill();
    g.save();
    g.beginPath();g.rect(GX,GY,GW,GH);g.clip();
    drawScene();
    // الوسخ: خلايا لسه مااتنضفتش
    for(let cy=0;cy<GR;cy++)for(let cx=0;cx<GC;cx++){
      const idx=cy*GC+cx;
      if(grid[idx])continue;
      const b=blobs[idx]||[0.5,0.5,0.5];
      const px=GX+(cx+.5)*CW+(b[0]-.5)*CW*.5;
      const py=GY+(cy+.5)*CH+(b[1]-.5)*CH*.5;
      const rad=Math.max(CW,CH)*(1.06+b[2]*0.5);
      g.fillStyle='rgba(120,108,90,.93)';
      g.beginPath();g.arc(px,py,rad,0,TAU);g.fill();
      if(b[2]>0.55){g.fillStyle='rgba(74,66,50,.6)';g.beginPath();g.arc(px+rad*.18,py-rad*.14,rad*.42,0,TAU);g.fill()}
    }
    g.restore();
    g.fillStyle='#e8e2d4';
    g.fillRect(GX+GW/2-5,GY,10,GH);
    g.fillRect(GX,GY+GH/2-5,GW,10);
    g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=3;
    g.beginPath();g.moveTo(GX+16,GY+GH-40);g.lineTo(GX+GW*0.5,GY+20);g.stroke();

    // الممسحة
    if(!over){
      g.save();g.translate(wx,wy);
      g.fillStyle='#2f6fd0';
      g.beginPath();g.roundRect(-34,-10,68,20,7);g.fill();
      g.fillStyle='#1d4f9c';
      g.beginPath();g.roundRect(-34,-10,68,7,4);g.fill();
      g.fillStyle='#f0c04a';
      g.beginPath();g.roundRect(-6,-26,12,18,4);g.fill();
      g.restore();
    }
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;
      g.direction='rtl';g.textAlign='center';g.font='bold '+p.sz+'px system-ui';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    if(flash>0){g.fillStyle=flashCol;g.globalAlpha=flash*.12;g.fillRect(0,0,W,H);g.globalAlpha=1}

    // شريط النضافة
    const p=cover();
    g.fillStyle='rgba(0,0,0,.45)';
    g.beginPath();g.roundRect(FX,FY+FH+34,FW,26,13);g.fill();
    g.fillStyle=p>=.97?'#8ef0a0':(p>=.6?'#ffd166':'#ff8a65');
    g.beginPath();g.roundRect(FX,FY+FH+34,FW*Math.min(1,p),26,13);g.fill();
    g.direction='ltr';g.textAlign='center';g.fillStyle='#0f1426';g.font='bold 15px system-ui';
    g.fillText(Math.round(p*100)+'%',W/2,FY+FH+53);

    if(!started&&!over){
      g.fillStyle='rgba(12,18,28,.6)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 34px system-ui';g.fillText('نظّف الشباك',W/2,300);
      g.fillStyle='rgba(255,255,255,.88)';g.font='bold 17px system-ui';
      g.fillText('حرّك صباعك على الزجاج الوسخ',W/2,344);
      g.fillText('لحد ما تشوف المنظر اللي برّه',W/2,374);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('دوس وابدأ',W/2,440);
    }
    if(over){
      g.fillStyle='rgba(12,18,28,.76)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 46px system-ui';g.fillText(score,W/2,290);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('شباك نضيف',W/2,330);
      g.fillStyle='#ffffff';g.font='bold 20px system-ui';g.fillText('وصلت مرحلة '+level,W/2,378);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,W/2,416);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',W/2,476);
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    wiping=true;const [x,y]=pos(e);wipe(x,y);
  });
  cv.addEventListener('pointermove',e=>{
    if(!wiping)return;
    if(e.cancelable)e.preventDefault();
    const [x,y]=pos(e);wipe(x,y);
  });
  const end=()=>{wiping=false};
  cv.addEventListener('pointerup',end);
  cv.addEventListener('pointercancel',end);
  cv.addEventListener('pointerleave',end);

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__wn={score:()=>score,left:()=>left,over:()=>over,level:()=>level,best:()=>best,
    started:()=>started,cover,cleaned:()=>cleaned,total:()=>GC*GR,
    wipe,reset,render:draw,rect:()=>({GX,GY,GW,GH}),
    setTime:v=>{left=v;started=true},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},on:()=>{loopOn=true;clock=Date.now()}};
});
