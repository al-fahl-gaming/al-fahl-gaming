/* ===== معمل الألوان ===== */
add('mixlab','معمل الألوان','🎨','ألعاب مهارة','دوس على البرطمانات وخلط الألوان لحد ما توصل للون المطلوب — كل ما تقرّب أكتر النسبة بتعلى',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const P=[{n:'أحمر',c:[231,76,60],h:'#e74c3c'},
           {n:'أصفر',c:[244,194,13],h:'#f4c20d'},
           {n:'أزرق',c:[47,128,237],h:'#2f80ed'},
           {n:'أبيض',c:[250,250,252],h:'#fbfbfd'},
           {n:'أسود',c:[43,43,51],h:'#2b2b33'}];
  const JY=560,JW=104,JH=118,JGAP=8;
  let best=store.get('mixbest',0)||0;
  let score=0,left=60,started=false,over=false,level=1,
      tw=new Array(P.length).fill(0),cur=new Array(P.length).fill(0),
      target=[240,240,240],drops=[],pops=[],flash=0,flashCol='#8ef0a0',
      msg='دوس على برطمان عشان تحط لون',clock=Date.now(),loopOn=true,newBest=false;

  const sum=a=>a.reduce((x,y)=>x+y,0);
  const mixOf=w=>{const t=sum(w);if(!t)return null;let r=0,g=0,b=0;
    for(let i=0;i<P.length;i++){r+=P[i].c[0]*w[i];g+=P[i].c[1]*w[i];b+=P[i].c[2]*w[i]}
    return [r/t,g/t,b/t]};
  const hex=c=>c?'#'+c.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join(''):null;
  const dist=(a,b)=>Math.sqrt((a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2);
  // التطابق = نسبة الخلطة نفسها (مش فرق اللون) عشان ١:١ ما يعديش مكان ١:٣
  const matchPct=()=>{const t=sum(cur),tt=sum(tw);if(!t||!tt)return 0;
    let d=0;for(let i=0;i<P.length;i++)d+=Math.abs(cur[i]/t-tw[i]/tt);
    return Math.max(0,Math.round(100*(1-d/2)))};

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>النقط <b class="gold" id="mxs" style="font-size:19px">0</b></span>
    <span>الوقت <b id="mxt" style="font-size:19px">60</b></span>
    <span>المستوى <b class="gold" id="mxl" style="font-size:19px">1</b></span></div>
  <div class="row"><canvas id="mxcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#151a2e;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="row"><button class="btn sm alt" id="mxclr">افضي الطبق</button></div>
  <div class="panel" style="text-align:center;font-size:13px" id="mxh">دوس على برطمان عشان تحط لون</div>`;
  const cv=$('#mxcv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#mxs',el);if(a)a.textContent=score;
    const b=$('#mxt',el);if(b)b.textContent=Math.max(0,Math.ceil(left));
    const c=$('#mxl',el);if(c)c.textContent=level;
    const d=$('#mxh',el);if(d)d.textContent=over?'خلص الوقت — دوس تاني':msg};

  const jarX=i=>{const total=P.length*JW+(P.length-1)*JGAP;const x0=(W-total)/2;return x0+i*(JW+JGAP)+JW/2};

  const newTarget=()=>{
    const n=level>=3?3:2;
    const idx=[0,1,2,3,4].sort(()=>Math.random()-.5).slice(0,n);
    tw=new Array(P.length).fill(0);
    idx.forEach(i=>tw[i]=1+Math.floor(Math.random()*3));
    target=mixOf(tw);
    cur=new Array(P.length).fill(0);
    drops=[];pops=[];
    msg='امزج لحد ما توصل للون اللي فوق';
    upd();
  };
  const reset=()=>{score=0;left=60;started=false;over=false;level=1;flash=0;newBest=false;newTarget()};

  const add=k=>{
    if(over)return;
    if(!started){started=true;msg='كمّل لحد ما النسبة توصل ٩٤٪'}
    cur[k]+=1;
    drops.push({x:jarX(k)+rr(-6,6),y:JY-40,vy:0,col:P[k].h});
    const p=matchPct();
    if(p>=94){
      score++;flash=1;flashCol='#8ef0a0';
      pops.push({x:W/2,y:210,txt:'تمام!',life:1,col:'#8ef0a0',sz:34});
      msg='تمام! لون جديد';
      if(score%3===0)level++;
      newTarget();
    }else{
      msg='قربك من اللون: '+p+'٪';
    }
    upd();
  };

  const clearBowl=()=>{if(over)return;cur=new Array(P.length).fill(0);drops=[];
    if(started)msg='قربك من اللون: 0٪';upd()};

  const step=dt=>{
    if(!loopOn)return;
    if(started&&!over){
      left-=dt;
      if(left<=0){left=0;over=true;
        if(score>best){best=score;store.set('mixbest',best);newBest=true}
        upd()}
    }
    for(const d of drops){d.vy+=900*dt;d.y+=d.vy*dt}
    drops=drops.filter(d=>d.y<JY-6);
    for(const p of pops){p.y-=50*dt;p.life-=dt*1.2}
    pops=pops.filter(p=>p.life>0);
    if(flash>0)flash=Math.max(0,flash-dt*2.2);
  };

  /* ---------- رسم ---------- */
  const draw=()=>{
    g.clearRect(0,0,W,H);
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#1b2140');bg.addColorStop(1,'#0f1426');
    g.fillStyle=bg;g.fillRect(0,0,W,H);

    // لوحة اللون المطلوب
    g.fillStyle='rgba(255,255,255,.07)';
    g.beginPath();g.roundRect(70,28,500,116,18);g.fill();
    g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=2;g.stroke();
    g.fillStyle=hex(target);
    g.beginPath();g.roundRect(96,48,200,76,12);g.fill();
    g.strokeStyle='rgba(255,255,255,.35)';g.stroke();
    g.direction='rtl';g.textAlign='center';g.fillStyle='#dfe6ff';g.font='bold 20px system-ui';
    g.fillText('اللون المطلوب',400,74);
    g.direction='ltr';g.fillStyle='#ffd166';g.font='bold 26px system-ui';
    g.fillText(matchPct()+'%',400,108);
    g.direction='rtl';g.fillStyle='rgba(223,230,255,.7)';g.font='bold 15px system-ui';
    g.fillText('نسبة التطابق',400,132);

    // الطبق
    const cx=W/2,cy=300,rx=150,ry=96;
    const m=mixOf(cur);
    g.fillStyle='rgba(0,0,0,.35)';
    g.beginPath();g.ellipse(cx,cy+8,rx+10,ry+10,0,0,TAU);g.fill();
    g.fillStyle='#e9eef8';
    g.beginPath();g.ellipse(cx,cy,rx+8,ry+8,0,0,TAU);g.fill();
    g.fillStyle=m?hex(m):'#c9d2e6';
    g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,TAU);g.fill();
    g.fillStyle='rgba(255,255,255,.22)';
    g.beginPath();g.ellipse(cx-rx*0.32,cy-ry*0.34,rx*0.34,ry*0.24,-0.5,0,TAU);g.fill();

    // شريط النسبة
    const p=matchPct();
    g.fillStyle='rgba(255,255,255,.12)';
    g.beginPath();g.roundRect(cx-140,cy+ry+34,280,18,9);g.fill();
    g.fillStyle=p>=92?'#8ef0a0':(p>=60?'#ffd166':'#ff8a65');
    g.beginPath();g.roundRect(cx-140,cy+ry+34,280*Math.min(1,p/100),18,9);g.fill();
    g.direction='ltr';g.textAlign='center';g.fillStyle='#0f1426';g.font='bold 13px system-ui';
    g.fillText(p+'%',cx,cy+ry+48);

    // البرطمانات
    for(let i=0;i<P.length;i++){
      const x=jarX(i)-JW/2,y=JY;
      g.fillStyle='rgba(255,255,255,.08)';
      g.beginPath();g.roundRect(x,y,JW,JH,14);g.fill();
      g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=2;g.stroke();
      // غطا
      g.fillStyle='#6b7392';
      g.beginPath();g.roundRect(x+16,y-14,JW-32,16,6);g.fill();
      // لون
      g.fillStyle=P[i].h;
      g.beginPath();g.roundRect(x+10,y+22,JW-20,JH-52,10);g.fill();
      g.fillStyle='rgba(255,255,255,.25)';
      g.beginPath();g.roundRect(x+16,y+28,10,JH-64,5);g.fill();
      // اسم
      g.direction='rtl';g.textAlign='center';g.fillStyle='#e8edff';g.font='bold 15px system-ui';
      g.fillText(P[i].n,jarX(i),y+JH-10);
      // عدد القطرات
      if(cur[i]){g.direction='ltr';g.fillStyle='#ffd166';g.font='bold 14px system-ui';
        g.fillText(cur[i],x+JW-16,y+JH-10)}
    }

    // قطرات نازلة
    for(const d of drops){
      g.fillStyle=d.col;
      g.beginPath();g.ellipse(d.x,d.y,5,8,0,0,TAU);g.fill();
    }
    for(const p2 of pops){
      g.globalAlpha=Math.min(1,p2.life);g.fillStyle=p2.col;
      g.direction='rtl';g.textAlign='center';g.font='bold '+p2.sz+'px system-ui';
      g.fillText(p2.txt,p2.x,p2.y);g.globalAlpha=1;
    }
    if(flash>0){g.fillStyle=flashCol;g.globalAlpha=flash*.12;g.fillRect(0,0,W,H);g.globalAlpha=1}

    if(!started&&!over){
      g.fillStyle='rgba(8,12,26,.62)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 32px system-ui';g.fillText('معمل الألوان',W/2,300);
      g.fillStyle='rgba(255,255,255,.85)';g.font='bold 17px system-ui';
      g.fillText('دوس على البرطمانات وامزج الألوان',W/2,344);
      g.fillText('وصل لنسبة ٩٤٪ أو أكتر من اللون المطلوب',W/2,374);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('دوس عشان تبدأ',W/2,440);
    }
    if(over){
      g.fillStyle='rgba(8,12,26,.72)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 46px system-ui';g.fillText(score,W/2,290);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('لون مضبوط',W/2,330);
      g.fillStyle='#ffffff';g.font='bold 20px system-ui';g.fillText('وصلت مستوى '+level,W/2,378);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,W/2,416);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',W/2,476);
    }
  };

  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    const r=cv.getBoundingClientRect();
    const x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
    for(let i=0;i<P.length;i++){
      const jx=jarX(i)-JW/2;
      if(x>=jx&&x<=jx+JW&&y>=JY-20&&y<=JY+JH){add(i);return}
    }
  });
  const cb=$('#mxclr',el);if(cb)cb.addEventListener('click',clearBowl);

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__mx={score:()=>score,left:()=>left,over:()=>over,level:()=>level,best:()=>best,
    started:()=>started,match:matchPct,cur:()=>cur.slice(),tw:()=>tw.slice(),
    target:()=>target.slice(),mix:()=>mixOf(cur),
    add,clear:clearBowl,reset,render:draw,
    setTime:v=>{left=v;started=true},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},on:()=>{loopOn=true;clock=Date.now()}};
});
