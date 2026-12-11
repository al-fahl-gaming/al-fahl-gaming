/* ===== صيد الفراشات ===== */
add('butterfly','صيد الفراشات','🦋','ألعاب سرعة','حرّك الشبكة بصباعك واصطاد الفراشات قبل ما الوقت يخلص — بس خد بالك من النحل',el=>{
  const W=640,H=620,TAU=6.2831853,FL=430;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('bfbest',0)||0;
  let score=0,left=45,state='play',gt=0,stun=0,net={x:W/2,y:H/2,tx:W/2,ty:H/2},bugs=[],parts=[],pops=[],
      loopOn=true,clock=Date.now(),newBest=false,tick=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>الوقت <b class="gold" id="bft" style="font-size:19px">45</b></span>
    <span>اصطدت <b id="bfs" style="font-size:19px">0</b></span>
    <span>الأفضل <b class="gold" id="bfb" style="font-size:19px">${best}</b></span></div>
  <div class="row"><canvas id="bfc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0b1220;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">حرّك صباعك على الشاشة والشبكة بتمشي معاك — كل فراشة تدخل الشبكة بنقطة، والنحلة بتنقّص نقطة</div>`;
  const cv=$('#bfc',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#bft',el);if(a)a.textContent=Math.ceil(left);
    const b=$('#bfs',el);if(b)b.textContent=score;
    const c=$('#bfb',el);if(c)c.textContent=Math.max(best,score)};

  /* ---------- خلفية الحديقة ---------- */
  const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
  (()=>{const b=bgc.getContext('2d');
    const sky=b.createLinearGradient(0,0,0,FL);
    sky.addColorStop(0,'#8fd3f4');sky.addColorStop(.55,'#c9ecff');sky.addColorStop(1,'#eafaf0');
    b.fillStyle=sky;b.fillRect(0,0,W,FL);
    // شمس
    b.shadowColor='#ffe9a8';b.shadowBlur=40;b.fillStyle='#fff3c4';b.beginPath();b.arc(520,90,38,0,TAU);b.fill();b.shadowBlur=0;
    // سحاب
    b.fillStyle='rgba(255,255,255,.85)';
    const cl=(x,y,s)=>{b.beginPath();b.ellipse(x,y,46*s,20*s,0,0,TAU);b.ellipse(x-30*s,y+6*s,26*s,14*s,0,0,TAU);b.ellipse(x+30*s,y+5*s,24*s,13*s,0,0,TAU);b.fill()};
    cl(120,110,1);cl(300,70,.8);cl(430,150,.7);
    // تلال بعيدة
    b.fillStyle='#a8dcc0';b.beginPath();b.moveTo(0,FL-40);
    for(let x=0;x<=W;x+=40)b.lineTo(x,FL-60-26*Math.abs(Math.sin(x*0.011)));
    b.lineTo(W,FL);b.lineTo(0,FL);b.closePath();b.fill();
    // عشب
    const gr=b.createLinearGradient(0,FL,0,H);
    gr.addColorStop(0,'#6cc47a');gr.addColorStop(1,'#2f8f4e');
    b.fillStyle=gr;b.fillRect(0,FL,W,H-FL);
    // شعر عشب
    b.strokeStyle='rgba(30,110,60,.55)';b.lineWidth=3;
    for(let i=0;i<130;i++){
      const x=Math.random()*W,y=FL+Math.random()*(H-FL);
      b.beginPath();b.moveTo(x,y);b.quadraticCurveTo(x+6,y-16,x+14,y-24);b.stroke();
    }
    // ورد
    const flower=(x,y,col,r)=>{
      b.strokeStyle='#2f8f4e';b.lineWidth=4;b.beginPath();b.moveTo(x,y);b.lineTo(x,y-34);b.stroke();
      for(let k=0;k<6;k++){
        const a=k*TAU/6;
        b.fillStyle=col;b.beginPath();b.ellipse(x+Math.cos(a)*r,y-34+Math.sin(a)*r,r*0.8,r*0.55,a,0,TAU);b.fill();
      }
      b.fillStyle='#ffd166';b.beginPath();b.arc(x,y-34,r*0.6,0,TAU);b.fill();
    };
    flower(80,H-60,'#ff8fb1',12);flower(180,H-30,'#ffd166',10);
    flower(430,H-70,'#c7a2ff',11);flower(560,H-40,'#ff8fb1',13);
    flower(300,H-90,'#ffd166',9);
  })();

  /* ---------- رسم الحشرات ---------- */
  const drawButterfly=(o)=>{
    const s=o.s,fl=0.35+0.65*Math.abs(Math.sin(gt*11+o.ph));
    g.save();g.translate(o.x,o.y);g.rotate(Math.sin(gt*2+o.ph)*0.12);
    // أجنحة
    for(const dir of [-1,1]){
      g.save();g.scale(dir*fl,1);
      g.fillStyle=o.c1;
      g.beginPath();g.ellipse(13,-11,15*s,13*s,-0.5,0,TAU);g.fill();
      g.beginPath();g.ellipse(11,9,12*s,10*s,0.4,0,TAU);g.fill();
      g.fillStyle=o.c2;
      g.beginPath();g.ellipse(13,-11,8*s,7*s,-0.5,0,TAU);g.fill();
      g.restore();
    }
    // جسم
    g.fillStyle='#3a2b1a';g.beginPath();g.ellipse(0,0,4.5*s,15*s,0,0,TAU);g.fill();
    g.strokeStyle='#3a2b1a';g.lineWidth=2;
    g.beginPath();g.moveTo(0,-14*s);g.quadraticCurveTo(-6*s,-22*s,-10*s,-24*s);g.stroke();
    g.beginPath();g.moveTo(0,-14*s);g.quadraticCurveTo(6*s,-22*s,10*s,-24*s);g.stroke();
    g.restore();
  };
  const drawBee=(o)=>{
    const s=o.s,fl=0.5+0.5*Math.abs(Math.sin(gt*26+o.ph));
    g.save();g.translate(o.x,o.y);
    g.globalAlpha=.55;g.fillStyle='rgba(255,255,255,.9)';
    for(const dir of [-1,1]){g.beginPath();g.ellipse(dir*10*fl,-8,9*s,6*s,-0.5*dir,0,TAU);g.fill()}
    g.globalAlpha=1;
    g.fillStyle='#f5c518';g.beginPath();g.ellipse(0,0,12*s,9*s,0,0,TAU);g.fill();
    g.fillStyle='#241c0c';
    for(const dx of [-5,2,9]){g.beginPath();g.ellipse(dx*s,0,2.2*s,8.4*s,0,0,TAU);g.fill()}
    g.fillStyle='#241c0c';g.beginPath();g.arc(-11*s,-2*s,5*s,0,TAU);g.fill();
    g.restore();
  };
  const drawNet=()=>{
    const R=42;
    g.save();g.translate(net.x,net.y);
    // عصا
    g.strokeStyle='#8a5a2b';g.lineWidth=9;g.lineCap='round';
    g.beginPath();g.moveTo(R*0.62,R*0.62);g.lineTo(R*1.5,R*1.5);g.stroke();
    // شبكة
    g.globalAlpha=.28;g.fillStyle='#ffffff';g.beginPath();g.arc(0,0,R,0,TAU);g.fill();g.globalAlpha=1;
    g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1.2;
    for(let k=-3;k<=3;k++){
      const off=k*R/3.4;
      g.beginPath();g.moveTo(off,-Math.sqrt(Math.max(0,R*R-off*off)));g.lineTo(off,Math.sqrt(Math.max(0,R*R-off*off)));g.stroke();
      g.beginPath();g.moveTo(-Math.sqrt(Math.max(0,R*R-off*off)),off);g.lineTo(Math.sqrt(Math.max(0,R*R-off*off)),off);g.stroke();
    }
    // حلقة
    g.strokeStyle=stun>0?'#ff8a80':'#f5f7ff';g.lineWidth=6;g.beginPath();g.arc(0,0,R,0,TAU);g.stroke();
    g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=12;g.beginPath();g.arc(0,0,R,0,TAU);g.stroke();
    g.restore();
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);g.drawImage(bgc,0,0);
    for(const o of bugs){
      if(o.kind==='b')drawButterfly(o);else drawBee(o);
    }
    for(const p of parts){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()}
    g.globalAlpha=1;
    drawNet();
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    for(const p of pops){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.font='bold 30px system-ui,-apple-system,sans-serif';g.fillText(p.txt,p.x,p.y);g.globalAlpha=1}
    g.globalAlpha=1;
    // شريط الوقت
    const bw=W-80,frac=Math.max(0,left/45);
    g.fillStyle='rgba(0,0,0,.28)';g.beginPath();if(g.roundRect)g.roundRect(40,26,bw,16,8);else g.rect(40,26,bw,16);g.fill();
    g.fillStyle=frac>.33?'#8ef0a8':'#ff8a80';g.beginPath();if(g.roundRect)g.roundRect(42,28,(bw-4)*frac,12,6);else g.rect(42,28,(bw-4)*frac,12);g.fill();
    if(state==='over'){
      g.fillStyle='rgba(8,14,24,.78)';g.fillRect(0,0,W,H);
      g.fillStyle='#fff';g.font='bold 38px system-ui,-apple-system,sans-serif';g.fillText('خلص الوقت',W/2,H/2-96);
      g.fillStyle='#ffd166';g.font='bold 54px system-ui,-apple-system,sans-serif';g.fillText(score+'',W/2,H/2-28);
      g.fillStyle='#cfd8e6';g.font='bold 22px system-ui,-apple-system,sans-serif';
      g.fillText((newBest?'أحسن رقم ليك':'الأفضل '+Math.max(best,score))+' فراشة',W/2,H/2+24);
      const tw=g.measureText('تاني').width+56;
      g.fillStyle='rgba(255,255,255,.93)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+64,tw,52,26);else g.rect(W/2-tw/2,H/2+64,tw,52);
      g.fill();
      g.fillStyle='#0d2b20';g.font='bold 28px system-ui,-apple-system,sans-serif';g.fillText('تاني',W/2,H/2+91);
    }
  };

  /* ---------- المنطق ---------- */
  const spawnBug=(kind)=>{
    const b={kind,x:rr(-40,W+40),y:rr(80,FL-20),vx:rr(-.7,.7),vy:rr(-.45,.45),ph:rr(0,6.28),s:rr(.85,1.25),
      c1:kind==='b'?(Math.random()<.5?'#ff8fb1':'#8fb8ff'):'#f5c518',
      c2:kind==='b'?(Math.random()<.5?'#ffd1e2':'#d3e4ff'):'#f5c518'};
    if(kind==='b'&&Math.random()<.4){b.c1='#ffd166';b.c2='#fff0b8'}
    bugs.push(b);return b;
  };
  const reset=()=>{
    score=0;left=45;state='play';stun=0;parts=[];pops=[];newBest=false;
    bugs=[];net.x=W/2;net.y=H/2;net.tx=W/2;net.ty=H/2;
    for(let i=0;i<6;i++)spawnBug('b');
    for(let i=0;i<2;i++)spawnBug('bee');
    upd();
  };
  const catchIt=(o)=>{
    score++;stun=0;
    pops.push({x:o.x,y:o.y-54,txt:'+1',life:1,col:'#8ef0a8'});
    for(let i=0;i<10;i++)parts.push({x:o.x,y:o.y,vx:rr(-2.6,2.6),vy:rr(-2.6,1.4),r:rr(2,4),life:1,col:o.c1});
    beep(760,.06);
    bugs=bugs.filter(q=>q!==o);
    setTimeout(()=>{if(state==='play')spawnBug('b')},500);
    upd();
  };
  const sting=(o)=>{
    score=Math.max(0,score-1);stun=0.9;
    pops.push({x:o.x,y:o.y-54,txt:'آه!',life:1,col:'#ff8a80'});
    beep(160,.14);
    bugs=bugs.filter(q=>q!==o);
    setTimeout(()=>{if(state==='play')spawnBug('bee')},900);
    upd();
  };
  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    for(const p of parts){p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=0.14*dt*60;p.life-=dt*1.5}
    parts=parts.filter(p=>p.life>0);
    for(const p of pops){p.y-=34*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(state!=='play')return;
    left-=dt;
    if(left<=0){left=0;state='over';
      if(score>best){best=score;store.set('bfbest',best);newBest=true}
      upd();return}
    if(stun>0)stun=Math.max(0,stun-dt);
    // الشبكة تتبع الصباع
    if(stun<=0){
      net.x+=(net.tx-net.x)*Math.min(1,dt*14);
      net.y+=(net.ty-net.y)*Math.min(1,dt*14);
    }
    // الحشرات
    for(const o of bugs){
      // هروب من الشبكة
      const dx=o.x-net.x,dy=o.y-net.y,d=Math.hypot(dx,dy);
      if(d<130&&d>0.1){o.vx+=dx/d*0.10;o.vy+=dy/d*0.10}
      o.vx=Math.max(-3.4,Math.min(3.4,o.vx*0.985));
      o.vy=Math.max(-2.6,Math.min(2.6,o.vy*0.985));
      o.x+=o.vx*dt*60+Math.sin(gt*3+o.ph)*0.5;
      o.y+=o.vy*dt*60+Math.cos(gt*2.4+o.ph)*0.6;
      if(o.x<-50)o.x=W+40;if(o.x>W+50)o.x=-40;
      if(o.y<70)o.y=70;if(o.y>FL-10)o.y=FL-10;
      if(state==='play'&&stun<=0&&Math.hypot(o.x-net.x,o.y-net.y)<38){
        if(o.kind==='b')catchIt(o);else sting(o);
        break;
      }
    }
    tick+=dt;
    if(tick>0.25){tick=0;upd()}
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='over'){reset();draw();return}
    const q=pos(e);net.tx=q[0];net.ty=q[1];
    try{cv.setPointerCapture(e.pointerId)}catch(err){}
  });
  cv.addEventListener('pointermove',e=>{
    if(e.cancelable)e.preventDefault();
    if(state!=='play')return;
    const q=pos(e);net.tx=q[0];net.ty=q[1];
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__bf={state:()=>state,score:()=>score,left:()=>left,stun:()=>stun,
    bugs:()=>bugs.map(o=>({kind:o.kind,x:o.x,y:o.y})),
    net:()=>({x:net.x,y:net.y,tx:net.tx,ty:net.ty}),
    setNet:(x,y)=>{net.x=x;net.y=y;net.tx=x;net.ty=y},
    moveNet:(x,y)=>{net.tx=x;net.ty=y},
    place:(kind,x,y)=>{const b=spawnBug(kind);b.x=x;b.y=y;b.vx=0;b.vy=0;return b},
    clearBugs:()=>{bugs=[]},
    step:(k)=>{for(let i=0;i<(k||1);i++)step(1/60)},
    reset,render:draw,off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()},best:()=>best,
    setLeft:(t)=>{left=t}};
});
