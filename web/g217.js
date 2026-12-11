/* ===== المصعد ===== */
add('elevator','المصعد','🛗','ألعاب سرعة','دوس على الدور اللي عايز المصعد يروحه — وصّل كل واحد لدوره قبل ما الوقت يخلص',el=>{
  const W=640,H=620,TAU=6.2831853,FLH=88,TOP=70,NF=6;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('elbest',0)||0;
  let pos=0,target=0,dirv=0,doors=0,delivered=0,left=60,state='play',gt=0,
      waiting=[],pax=[],parts=[],pops=[],spawnT=1.6,loopOn=true,clock=Date.now(),newBest=false,busy=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>الوقت <b class="gold" id="elt" style="font-size:19px">60</b></span>
    <span>وصّلت <b id="els" style="font-size:19px">0</b></span>
    <span>الأفضل <b class="gold" id="elb" style="font-size:19px">${best}</b></span></div>
  <div class="row"><canvas id="elc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0b1020;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">دوس على أي دور والمصعد بيروح له — كل واحد بيركب، نزّله على الدور المكتوب فوق دماغه</div>`;
  const cv=$('#elc',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#elt',el);if(a)a.textContent=Math.ceil(left);
    const b=$('#els',el);if(b)b.textContent=delivered;
    const c=$('#elb',el);if(c)c.textContent=Math.max(best,delivered)};

  const fy=f=>TOP+(NF-1-f)*FLH;         // أعلى الدور
  const floorOf=y=>{const f=NF-1-Math.floor((y-TOP)/FLH);return Math.max(0,Math.min(NF-1,f))};

  /* ---------- خلفية المبنى ---------- */
  const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
  (()=>{const b=bgc.getContext('2d');
    b.fillStyle='#0b1020';b.fillRect(0,0,W,H);
    const cols=['#2a2f52','#2e3459','#2a2f52','#313862','#2a2f52','#2e3459'];
    for(let f=0;f<NF;f++){
      const y=fy(f);
      b.fillStyle=cols[f];b.fillRect(30,y,W-60,FLH);
      // أرضية الدور
      b.fillStyle='#1b2036';b.fillRect(30,y+FLH-10,W-60,10);
      b.strokeStyle='rgba(255,255,255,.07)';b.lineWidth=2;b.beginPath();b.moveTo(30,y);b.lineTo(W-30,y);b.stroke();
      // شباك
      b.fillStyle='#121a33';b.beginPath();if(b.roundRect)b.roundRect(470,y+16,110,52,8);else b.rect(470,y+16,110,52);b.fill();
      b.fillStyle='#1d2a4d';b.fillRect(474,y+20,102,44);
      b.fillStyle='#f5f0d0';b.beginPath();b.arc(545,y+34,10,0,TAU);b.fill();
      b.fillStyle='#1d2a4d';b.beginPath();b.arc(541,y+30,8,0,TAU);b.fill();
      b.fillStyle='#fff';b.beginPath();b.arc(500,y+52,1.6,0,TAU);b.fill();b.beginPath();b.arc(560,y+56,1.3,0,TAU);b.fill();
      b.fillStyle='#1b2036';b.fillRect(524,y+20,4,44);
      // نبات
      b.fillStyle='#8a5a2b';b.fillRect(430,y+FLH-30,26,20);
      b.fillStyle='#3f9b62';b.beginPath();b.ellipse(443,y+FLH-40,18,14,0,0,TAU);b.fill();
      b.fillStyle='#4fb374';b.beginPath();b.ellipse(437,y+FLH-48,10,9,0,0,TAU);b.fill();
      // رقم الدور
      b.fillStyle='rgba(255,214,140,.10)';b.fillRect(200,y+2,W-260,8);
      b.fillStyle='rgba(255,214,140,.35)';b.fillRect(200,y+2,W-260,2);
      b.fillStyle='rgba(255,255,255,.55)';b.font='bold 18px system-ui,-apple-system,sans-serif';b.textAlign='center';b.textBaseline='middle';
      b.fillText(''+(f+1),596,y+FLH/2);
    }
    // سقف وأساس
    b.fillStyle='#161b2e';b.fillRect(20,TOP-14,W-40,16);b.fillRect(20,TOP+NF*FLH-4,W-40,16);
    // سلم
    b.fillStyle='#1b2036';b.fillRect(30,TOP,24,NF*FLH-10);
  })();

  /* ---------- رسم ---------- */
  const person=(x,y,s,shirt,num,glow)=>{
    g.save();g.translate(x,y);g.scale(s,s);
    g.fillStyle=shirt;g.beginPath();if(g.roundRect)g.roundRect(-11,-40,22,30,8);else g.rect(-11,-40,22,30);g.fill();
    g.fillStyle='#f0c9a0';g.beginPath();g.arc(0,-50,10,0,TAU);g.fill();
    g.fillStyle='#2b2b3d';g.beginPath();g.arc(0,-54,10,Math.PI,0);g.fill();
    g.strokeStyle='#2b2b3d';g.lineWidth=5;g.lineCap='round';
    g.beginPath();g.moveTo(-6,-10);g.lineTo(-6,0);g.moveTo(6,-10);g.lineTo(6,0);g.stroke();
    if(num!==undefined){
      const w=30,hh=24;
      g.fillStyle=glow?'#8ef0a8':'rgba(255,255,255,.92)';
      g.beginPath();if(g.roundRect)g.roundRect(-w/2,-92,w,hh,8);else g.rect(-w/2,-92,w,hh);g.fill();
      g.fillStyle=glow?'#0d2b20':'#1b2036';g.font='bold 17px system-ui,-apple-system,sans-serif';
      g.textAlign='center';g.textBaseline='middle';g.fillText(''+num,0,-79);
    }
    g.restore();
  };
  const drawCar=()=>{
    const y=fy(pos)+8,x=52,w=126,h=FLH-26;
    // كابل
    g.strokeStyle='rgba(200,210,235,.35)';g.lineWidth=3;
    g.beginPath();g.moveTo(x+w/2,TOP-14);g.lineTo(x+w/2,y);g.stroke();
    // جسم
    g.fillStyle='#39456e';g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,12);else g.rect(x,y,w,h);g.fill();
    g.strokeStyle='#8fa6c4';g.lineWidth=3;g.stroke();
    // لمبة
    g.fillStyle='#ffd166';g.beginPath();g.arc(x+w/2,y-6,5,0,TAU);g.fill();
    g.globalAlpha=.35;g.fillStyle='#ffd166';g.beginPath();g.arc(x+w/2,y-6,13,0,TAU);g.fill();g.globalAlpha=1;
    // باب
    const open=Math.min(1,doors/0.32);
    const dw=(w-16)/2;
    g.fillStyle='#2b3457';
    g.beginPath();if(g.roundRect)g.roundRect(x+8,y+8,dw-open*dw+2,h-16,6);else g.rect(x+8,y+8,dw-open*dw+2,h-16);g.fill();
    g.beginPath();if(g.roundRect)g.roundRect(x+w-8-dw+open*dw-2,y+8,dw-open*dw+2,h-16,6);else g.rect(x+w-8-dw+open*dw-2,y+8,dw-open*dw+2,h-16);g.fill();
    g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=2;
    g.beginPath();if(g.roundRect)g.roundRect(x+8,y+8,dw-open*dw+2,h-16,6);else g.rect(x+8,y+8,dw-open*dw+2,h-16);g.stroke();
    g.beginPath();if(g.roundRect)g.roundRect(x+w-8-dw+open*dw-2,y+8,dw-open*dw+2,h-16,6);else g.rect(x+w-8-dw+open*dw-2,y+8,dw-open*dw+2,h-16);g.stroke();
    // راكبين جوه
    for(let i=0;i<pax.length;i++)person(x+34+i*32,y+h-6,0.62,pax[i].shirt,undefined);
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);g.drawImage(bgc,0,0);
    // الواقفين
    const byFloor={};
    for(const p of waiting)(byFloor[p.floor]=byFloor[p.floor]||[]).push(p);
    for(const f in byFloor){
      const arr=byFloor[f];
      arr.forEach((p,i)=>person(240+i*62,fy(+f)+FLH-12,0.92,p.shirt,p.to,p.floor===Math.round(pos)));
    }
    drawCar();
    // شرارات
    for(const p of parts){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()}
    g.globalAlpha=1;
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    for(const p of pops){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.font='bold 28px system-ui,-apple-system,sans-serif';g.fillText(p.txt,p.x,p.y);g.globalAlpha=1}
    g.globalAlpha=1;
    // شريط الوقت
    const frac=Math.max(0,left/60);
    g.fillStyle='rgba(0,0,0,.35)';g.beginPath();if(g.roundRect)g.roundRect(200,24,240,12,6);else g.rect(200,24,240,12);g.fill();
    g.fillStyle=frac>.33?'#8ef0a8':'#ff8a80';g.beginPath();if(g.roundRect)g.roundRect(202,26,236*frac,8,4);else g.rect(202,26,236*frac,8);g.fill();
    if(state==='over'){
      g.fillStyle='rgba(8,10,22,.86)';g.fillRect(0,0,W,H);
      g.fillStyle='rgba(26,22,46,.97)';g.beginPath();if(g.roundRect)g.roundRect(W/2-186,H/2-152,372,304,26);else g.rect(W/2-186,H/2-152,372,304);g.fill();
      g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=2;g.stroke();
      g.fillStyle='#fff';g.font='bold 38px system-ui,-apple-system,sans-serif';g.fillText('خلص الوقت',W/2,H/2-92);
      g.fillStyle='#ffd166';g.font='bold 52px system-ui,-apple-system,sans-serif';g.fillText(delivered+'',W/2,H/2-26);
      g.fillStyle='#cfd8e6';g.font='bold 22px system-ui,-apple-system,sans-serif';
      g.fillText(newBest?'أحسن رقم ليك':'الأفضل '+Math.max(best,delivered),W/2,H/2+22);
      const tw=g.measureText('تاني').width+56;
      g.fillStyle='rgba(255,255,255,.93)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+62,tw,52,26);else g.rect(W/2-tw/2,H/2+62,tw,52);
      g.fill();
      g.fillStyle='#0d2b20';g.font='bold 28px system-ui,-apple-system,sans-serif';g.fillText('تاني',W/2,H/2+89);
    }
  };

  /* ---------- المنطق ---------- */
  const shirts=['#ff8fb1','#8fb8ff','#ffd166','#8ef0a8','#c7a2ff','#ffa07a','#7fe3d4'];
  const spawn=()=>{
    const f=Math.floor(Math.random()*NF);
    let t=f;while(t===f)t=Math.floor(Math.random()*NF);
    waiting.push({floor:f,to:t,shirt:shirts[Math.floor(Math.random()*shirts.length)],ph:rr(0,6.28)});
  };
  const reset=()=>{pos=0;target=0;doors=0;delivered=0;left=60;state='play';waiting=[];pax=[];parts=[];pops=[];
    spawnT=1.2;newBest=false;busy=0;
    for(let i=0;i<4;i++)spawn();
    upd()};
  const unload=()=>{
    const f=Math.round(pos);
    const out=pax.filter(p=>p.to===f);
    if(out.length){
      delivered+=out.length;pax=pax.filter(p=>p.to!==f);
      pops.push({x:110,y:fy(f)+40,txt:'+'+out.length,life:1,col:'#8ef0a8'});
      for(let i=0;i<12;i++)parts.push({x:110+rr(-30,30),y:fy(f)+50+rr(-20,20),vx:rr(-2,2),vy:rr(-2.6,-0.4),r:rr(2,4),life:1,col:i%2?'#ffd166':'#8ef0a8'});
      beep(820,.08);upd();
    }
    const here=waiting.filter(p=>p.floor===f);
    for(const p of here){
      if(pax.length>=3)break;
      pax.push({to:p.to,shirt:p.shirt});
      waiting=waiting.filter(q=>q!==p);
    }
    if(here.length)beep(560,.05);
  };
  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    for(const p of parts){p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=0.12*dt*60;p.life-=dt*1.4}
    parts=parts.filter(p=>p.life>0);
    for(const p of pops){p.y-=32*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(state!=='play')return;
    left-=dt;
    if(left<=0){left=0;state='over';
      if(delivered>best){best=delivered;store.set('elbest',best);newBest=true}
      upd();return}
    // حركة المصعد
    if(Math.abs(pos-target)>0.03){
      const s=Math.sign(target-pos);
      pos+=s*dt*2.3;
      if((s>0&&pos>target)||(s<0&&pos<target))pos=target;
      doors=0;busy=0;
    } else {
      pos=target;
      doors=Math.min(0.5,doors+dt*2.4);
      busy=Math.max(0,busy-dt);
      if(doors>=0.45&&busy<=0){busy=0.55;unload()}
    }
    // ناس جديدة
    spawnT-=dt;
    if(spawnT<=0){if(waiting.length<9)spawn();spawnT=rr(1.5,2.6)}
    if(Math.random()<dt*0.6)upd();
  };

  const pos2=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='over'){reset();draw();return}
    const q=pos2(e);target=floorOf(q[1]);beep(430,.04);
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__el={state:()=>state,delivered:()=>delivered,left:()=>left,
    floor:()=>pos,target:()=>target,pax:()=>pax.length,waiting:()=>waiting.length,
    waitingAt:(f)=>waiting.filter(p=>p.floor===f).map(p=>p.to),
    go:(f)=>{target=Math.max(0,Math.min(NF-1,f))},
    addPerson:(f,t)=>{waiting.push({floor:f,to:t,shirt:'#ff8fb1',ph:0});return waiting[waiting.length-1]},
    clearWaiting:()=>{waiting=[]},clearPax:()=>{pax=[]},
    step:(k)=>{for(let i=0;i<(k||1);i++)step(1/60)},
    reset,render:draw,off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()},best:()=>best,
    setLeft:(t)=>{left=t},NF,FLH,TOP,fy};
});
