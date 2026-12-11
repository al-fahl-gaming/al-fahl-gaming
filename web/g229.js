/* ===== المغناطيس ===== */
add('magnet','المغناطيس','🧲','ألعاب مهارة','ارمى المغناطيس في الترعة وحرّكه في القاع عشان يجمع الحديد — التقيل بيسوى نقط أكتر',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const AX=320,AY=96,STARTY=152,CAP=3,TOTAL=60;
  const RUST=['#c9c2b4','#a9a294','#8f887a','#d8d2c4'];
  const TYPES=[
    {k:'nail', w:5, slots:1, r:14},
    {k:'nut',  w:8, slots:1, r:12},
    {k:'coin', w:10,slots:1, r:12},
    {k:'key',  w:12,slots:1, r:14},
    {k:'spoon',w:14,slots:1, r:15},
    {k:'chain',w:18,slots:1, r:16},
    {k:'shoe', w:24,slots:1, r:17},
    {k:'tap',  w:30,slots:1, r:18},
    {k:'wheel',w:36,slots:2, r:20},
    {k:'chest',w:45,slots:2, r:20}
  ];
  let best=store.get('mgbest',0)||0;
  let state='aim',score=0,left=TOTAL,started=false,over=false,
      mag={x:AX,y:STARTY},tgt={x:AX,y:STARTY},held=[],items=[],
      parts=[],pops=[],splash=[],haulT=0,fly=null,newBest=false,
      clock=Date.now(),loopOn=true,ripple=0,msg='ارمى المغناطيس في المية';

  const bedY=()=>rr(H-190,H-34);
  const bedX=()=>rr(40,W-40);

  const spawn=(type)=>{
    const t=type||TYPES[Math.min(TYPES.length-1,Math.floor(Math.pow(Math.random(),1.5)*TYPES.length))];
    const gold=(t.k==='coin'||t.k==='key')&&Math.random()<0.16;
    items.push({x:bedX(),y:bedY(),vx:0,vy:0,r:t.r,k:t.k,w:gold?t.w*3:t.w,slots:t.slots,
      gold,vx0:0,seed:rr(0,6.2),gone:0,ang:rr(-.5,.5),stuck:0});
  };
  const fill=()=>{let n=0;while(items.filter(i=>i.gone===0).length<11&&n++<40)spawn()};

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>النقط <b class="gold" id="mgs" style="font-size:19px">0</b></span>
    <span>الوقت <b id="mgt" style="font-size:19px">60</b></span>
    <span>الحديد <b class="gold" id="mgc" style="font-size:19px">0/3</b></span></div>
  <div class="row"><canvas id="mgcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0d3f52;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="mgh">ارمى المغناطيس في المية</div>
  <div class="row" style="display:flex;gap:8px;justify-content:center">
    <button class="btn" id="mgu" style="flex:0 0 55%;padding:10px 0">اطلع بالحديد</button></div>`;
  const cv=$('#mgcv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#mgs',el);if(a)a.textContent=score;
    const b=$('#mgt',el);if(b)b.textContent=Math.max(0,Math.ceil(left));
    const c=$('#mgc',el);if(c)c.textContent=held.length+'/'+CAP;
    const h=$('#mgh',el);if(h)h.textContent=over?'خلص الوقت — دوس تاني':msg};

  const reset=()=>{score=0;left=TOTAL;started=false;over=false;state='aim';mag={x:AX,y:STARTY};
    tgt={x:AX,y:STARTY};held=[];items=[];parts=[];pops=[];splash=[];fly=null;newBest=false;
    msg='ارمى المغناطيس في المية';fill();upd()};

  /* ---------- رسم ---------- */
  const drawQuay=()=>{
    const sk=g.createLinearGradient(0,0,0,AY);
    sk.addColorStop(0,'#4a3f5c');sk.addColorStop(1,'#6b5c74');
    g.fillStyle=sk;g.fillRect(0,0,W,AY);
    for(let r=0;r<2;r++)for(let c=0;c<7;c++){
      const bw=W/7,bh=AY/2,x=c*bw+(r?bw/2:0),y=r*bh;
      g.fillStyle=r%2?'#7b6c82':'#726378';
      g.fillRect(x+2,y+2,bw-4,bh-4);
      g.fillStyle='rgba(255,255,255,.07)';g.fillRect(x+2,y+2,bw-4,3);
    }
    g.fillStyle='#3a3145';g.fillRect(0,AY-6,W,6);
    g.fillStyle='#2b2436';g.fillRect(0,AY-2,W,3);
  };

  const drawWater=()=>{
    const wg=g.createLinearGradient(0,AY,0,H);
    wg.addColorStop(0,'#2e93a8');wg.addColorStop(.35,'#1a6d85');wg.addColorStop(.75,'#0d4356');wg.addColorStop(1,'#072b38');
    g.fillStyle=wg;g.fillRect(0,AY,W,H-AY);
    // سطح المية
    g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2;
    g.beginPath();g.moveTo(0,AY+2);g.lineTo(W,AY+2);g.stroke();
    for(let i=0;i<26;i++){
      const y=AY+18+i*9,x=(i*97+Math.sin(ripple+i)*14)%W;
      g.strokeStyle='rgba(255,255,255,'+(0.06+0.05*Math.sin(i+ripple*0.7)).toFixed(3)+')';
      g.lineWidth=2;g.beginPath();g.moveTo(x-26,y);g.lineTo(x+26,y);g.stroke();
    }
    // قاع
    g.fillStyle='#0a2a34';g.beginPath();
    g.moveTo(0,H-56);g.quadraticCurveTo(W*0.3,H-74,W*0.55,H-58);
    g.quadraticCurveTo(W*0.8,H-44,W,H-64);g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.fill();
    for(let i=0;i<40;i++){
      const x=(i*163)%W,y=H-46+((i*71)%34);
      g.fillStyle=i%4?'rgba(255,255,255,.05)':'rgba(0,0,0,.25)';
      g.beginPath();g.arc(x,y,rr(2,5),0,TAU);g.fill();
    }
    // حشيش
    for(let i=0;i<7;i++){
      const x=20+i*95+((i*37)%30),h=40+((i*23)%40);
      g.strokeStyle='rgba(60,160,120,.45)';g.lineWidth=4;g.lineCap='round';
      g.beginPath();g.moveTo(x,H);g.quadraticCurveTo(x+8*Math.sin(ripple+i),H-h*0.6,x+16*Math.sin(ripple*0.8+i),H-h);g.stroke();
    }
  };

  const drawItem=(it)=>{
    if(it.gone)return;
    const x=it.x,y=it.y;
    g.save();g.translate(x,y);g.rotate(it.ang*0.35);g.scale(1.22,1.22);
    g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=6;g.shadowOffsetY=3;
    const met=it.gold?'#ffd166':'#b8b1a3';
    const dark=it.gold?'#a8791b':'#6e675b';
    g.lineCap='round';g.lineJoin='round';
    if(it.k==='nail'){
      g.strokeStyle=met;g.lineWidth=4;g.beginPath();g.moveTo(-9,0);g.lineTo(9,0);g.stroke();
      g.fillStyle=dark;g.beginPath();g.arc(-10,0,4.5,0,TAU);g.fill();
      g.strokeStyle=dark;g.lineWidth=1.6;g.beginPath();g.moveTo(-9,-1.6);g.lineTo(9,-1.6);g.stroke();
    }else if(it.k==='nut'){
      g.fillStyle=met;g.beginPath();
      for(let i=0;i<6;i++){const a=i*TAU/6;const px=Math.cos(a)*11,py=Math.sin(a)*11;i?g.lineTo(px,py):g.moveTo(px,py)}
      g.closePath();g.fill();g.strokeStyle=dark;g.lineWidth=1.6;g.stroke();
      g.fillStyle='#072b38';g.beginPath();g.arc(0,0,4.4,0,TAU);g.fill();
    }else if(it.k==='coin'){
      const cg=g.createRadialGradient(-3,-4,1,0,0,11);
      cg.addColorStop(0,'#fff3c4');cg.addColorStop(.6,met);cg.addColorStop(1,dark);
      g.fillStyle=cg;g.beginPath();g.arc(0,0,10.5,0,TAU);g.fill();
      g.strokeStyle=dark;g.lineWidth=1.4;g.beginPath();g.arc(0,0,10.5,0,TAU);g.stroke();
      g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1.2;g.beginPath();g.arc(0,0,6,0,TAU);g.stroke();
      if(it.gold){g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=1.6;
        g.beginPath();g.moveTo(9,-8);g.lineTo(15,-14);g.stroke();
        g.beginPath();g.moveTo(-9,-9);g.lineTo(-14,-14);g.stroke();}
    }else if(it.k==='key'){
      g.strokeStyle=met;g.lineWidth=4.4;
      g.beginPath();g.arc(-7,0,6,0,TAU);g.stroke();
      g.beginPath();g.moveTo(-1,0);g.lineTo(13,0);g.stroke();
      g.lineWidth=3.4;g.beginPath();g.moveTo(9,0);g.lineTo(9,6);g.stroke();
      g.beginPath();g.moveTo(13,0);g.lineTo(13,5);g.stroke();
    }else if(it.k==='spoon'){
      g.fillStyle=met;g.beginPath();g.ellipse(-6,0,8,6,0,0,TAU);g.fill();
      g.strokeStyle=dark;g.lineWidth=1.4;g.beginPath();g.ellipse(-6,0,8,6,0,0,TAU);g.stroke();
      g.strokeStyle=met;g.lineWidth=3.6;g.beginPath();g.moveTo(1,0);g.lineTo(13,2);g.stroke();
    }else if(it.k==='chain'){
      g.strokeStyle=met;g.lineWidth=3.2;
      for(let i=0;i<3;i++){g.beginPath();g.ellipse(-10+i*10,i%2?2:-2,6,4.6,i%2?0.5:-0.5,0,TAU);g.stroke()}
    }else if(it.k==='shoe'){
      g.strokeStyle=met;g.lineWidth=6.4;g.beginPath();
      g.arc(0,2,10,Math.PI*0.98,Math.PI*2.02);g.stroke();
      g.fillStyle=dark;
      g.beginPath();g.arc(-10,4,3,0,TAU);g.fill();
      g.beginPath();g.arc(10,4,3,0,TAU);g.fill();
    }else if(it.k==='tap'){
      g.fillStyle=met;
      g.beginPath();g.roundRect?g.roundRect(-10,-6,20,12,4):g.rect(-10,-6,20,12);g.fill();
      g.fillStyle=dark;g.beginPath();g.arc(10,0,5.4,0,TAU);g.fill();
      g.fillStyle=met;g.fillRect(-2,-13,5,8);
      g.fillStyle='rgba(255,255,255,.5)';g.fillRect(-8,-4,14,2);
    }else if(it.k==='wheel'){
      g.strokeStyle=met;g.lineWidth=5;g.beginPath();g.arc(0,0,15,0,TAU);g.stroke();
      g.strokeStyle=dark;g.lineWidth=2;
      for(let i=0;i<4;i++){const a=i*TAU/4;g.beginPath();g.moveTo(Math.cos(a)*3,Math.sin(a)*3);
        g.lineTo(Math.cos(a)*14,Math.sin(a)*14);g.stroke()}
      g.fillStyle=met;g.beginPath();g.arc(0,0,4,0,TAU);g.fill();
    }else{
      g.fillStyle=met;
      g.beginPath();g.roundRect?g.roundRect(-15,-11,30,22,3):g.rect(-15,-11,30,22);g.fill();
      g.fillStyle=dark;g.fillRect(-15,-3,30,3);
      g.fillStyle='#e0c060';g.fillRect(-4,-1,8,8);
      g.strokeStyle=dark;g.lineWidth=1.4;
      g.beginPath();g.roundRect?g.roundRect(-15,-11,30,22,3):g.rect(-15,-11,30,22);g.stroke();
    }
    if(it.gold){
      g.strokeStyle='rgba(255,240,180,.85)';g.lineWidth=1.4;
      g.beginPath();g.arc(0,0,it.r+3,it.seed,it.seed+1.3);g.stroke();
    }
    g.restore();
    g.shadowBlur=0;g.shadowOffsetY=0;
  };

  const drawMagnet=(x,y)=>{
    const bob=state==='sweep'?Math.sin(ripple*2)*1.2:0;
    // الحبل
    const sag=state==='aim'?18:6;
    g.strokeStyle='#e8dcc0';g.lineWidth=2.4;
    g.beginPath();g.moveTo(AX,AY);g.quadraticCurveTo((AX+x)/2+sag*2,(AY+y)/2+sag,x,y-14);g.stroke();
    g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;g.stroke();
    // الجسم
    const my=y+bob;
    g.save();g.translate(x,my);g.scale(1.28,1.28);
    g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=8;g.shadowOffsetY=4;
    g.strokeStyle='#d94a4a';g.lineWidth=11;g.lineCap='butt';
    g.beginPath();g.arc(0,4,13,Math.PI,TAU);g.stroke();
    g.strokeStyle='#b02f2f';g.lineWidth=4;
    g.beginPath();g.moveTo(-13,4);g.lineTo(-13,14);g.moveTo(13,4);g.lineTo(13,14);g.stroke();
    g.strokeStyle='#e8e2d2';g.lineWidth=11;
    g.beginPath();g.moveTo(-13,13);g.lineTo(-13,17);g.moveTo(13,13);g.lineTo(13,17);g.stroke();
    g.strokeStyle='#9aa0a6';g.lineWidth=11;
    g.beginPath();g.moveTo(-13,17);g.lineTo(-13,19);g.moveTo(13,17);g.lineTo(13,19);g.stroke();
    g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(-4,-2,3,6,-0.5,0,TAU);g.fill();
    g.restore();g.shadowBlur=0;g.shadowOffsetY=0;
    // الحديد المعلّق
    held.forEach((it,i)=>{
      const ox=(i-(held.length-1)/2)*26,oy=40+Math.abs(i-(held.length-1)/2)*7;
      g.save();g.translate(x+ox,my+oy);
      g.strokeStyle='rgba(230,220,190,.8)';g.lineWidth=1.6;
      g.beginPath();g.moveTo(0,-14);g.lineTo(0,-4);g.stroke();
      g.restore();
      const sv=it.x,svy=it.y;
      it.x=x+ox;it.y=my+oy;drawItem(it);it.x=sv;it.y=svy;
    });
  };

  const drawHud=()=>{
    if(state==='sweep'||state==='haul'){
      g.fillStyle='rgba(255,255,255,.35)';g.font='bold 15px system-ui';
      g.textAlign='right';g.fillText('اسحب المغناطيس',W-18,AY+26);
    }
    if(over){
      g.fillStyle='rgba(0,0,0,.62)';g.fillRect(0,0,W,H);
      g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 40px system-ui';g.fillText(score,AX,300);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('نقطة',AX,336);
      g.fillStyle='#ffffff';g.font='bold 24px system-ui';g.fillText('خلص الوقت',AX,392);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,AX,432);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';
      g.fillText('دوس تاني',AX,494);
    }
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    drawWater();drawQuay();
    for(const it of items)drawItem(it);
    for(const p of splash){
      g.fillStyle='rgba(220,245,255,'+p.life.toFixed(2)+')';
      g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill();
    }
    for(const p of parts){
      g.fillStyle='rgba(255,255,255,'+Math.max(0,p.life).toFixed(2)+')';
      g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill();
    }
    if(!over)drawMagnet(mag.x,mag.y);
    if(!over)for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;g.direction='ltr';
      g.font='bold '+p.sz+'px system-ui';g.textAlign='center';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    drawHud();
  };

  /* ---------- منطق ---------- */
  const slotsUsed=()=>held.reduce((a,b)=>a+b.slots,0);

  const finish=()=>{if(score>best){best=score;store.set('mgbest',best);newBest=true}state='over';upd()};

  const collect=()=>{
    if(!held.length){if(over){finish();return}
      state='aim';mag={x:AX,y:STARTY};tgt={x:AX,y:STARTY};msg='ارمى المغناطيس في المية';upd();return}
    let add=0;
    const n=held.length;
    held.forEach((it,i)=>{
      add+=it.w;
      pops.push({x:AX+(i-(n-1)/2)*58,y:AY+66+(i%2)*30,txt:'+'+it.w,life:1,
        col:it.gold?'#ffd166':'#ffffff',sz:23});
    });
    if(n>=CAP){add+=10;pops.push({x:AX,y:AY+132,txt:'+10 تمام',life:1,col:'#8ef0a0',sz:20})}
    score+=add;held=[];beep(760,.07);
    if(over){mag={x:AX,y:STARTY};tgt={x:AX,y:STARTY};finish();return}
    state='aim';mag={x:AX,y:STARTY};tgt={x:AX,y:STARTY};
    msg='ارمى المغناطيس في المية';
    upd();
  };

  const step=(dt)=>{
    if(!loopOn)return;
    ripple+=dt*2.2;
    for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=60*dt;p.life-=dt*1.2}
    parts=parts.filter(p=>p.life>0);
    for(const p of splash){p.y+=p.vy*dt;p.vy+=900*dt;p.life-=dt*1.6}
    splash=splash.filter(p=>p.life>0);
    for(const p of pops){p.y-=42*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);

    if(started&&!over){
      left-=dt;
      if(left<=0){left=0;over=true;msg='خلص الوقت'}
    }
    if(over&&(state==='sweep'||state==='haul'||state==='fly'))collect();
    if(over&&state==='aim')finish();

    if(state==='fly'&&fly){
      fly.t+=dt;
      const k=Math.min(1,fly.t/0.34);
      mag.x=fly.x0+(fly.x1-fly.x0)*k;
      mag.y=fly.y0+(fly.y1-fly.y0)*k-Math.sin(k*Math.PI)*46;
      if(k>=1){
        mag.x=fly.x1;mag.y=fly.y1;fly=null;state='sweep';
        for(let i=0;i<12;i++)splash.push({x:mag.x+rr(-14,14),y:mag.y+rr(-6,6),vy:rr(-260,-90),r:rr(2,5),life:1});
        beep(300,.05);
      }
    }else if(state==='sweep'){
      const f=Math.min(1,10*dt);
      mag.x+=(tgt.x-mag.x)*f;mag.y+=(tgt.y-mag.y)*f;
      mag.x=Math.max(26,Math.min(W-26,mag.x));
      mag.y=Math.max(AY+70,Math.min(H-24,mag.y));
      for(const it of items){
        if(it.gone)continue;
        const dx=mag.x-it.x,dy=mag.y-it.y,d=Math.hypot(dx,dy);
        if(d<130&&d>1){
          const pull=(1-d/130)*520;
          it.vx+=(dx/d)*pull*dt;it.vy+=(dy/d)*pull*dt;
        }
        it.x+=it.vx*dt;it.y+=it.vy*dt;
        it.vx*=Math.pow(0.02,dt);it.vy*=Math.pow(0.02,dt);
        it.x=Math.max(24,Math.min(W-24,it.x));
        it.y=Math.max(AY+60,Math.min(H-18,it.y));
        if(d<24+it.r*0.35&&slotsUsed()+it.slots<=CAP){
          it.gone=-1;it.x=mag.x;it.y=mag.y;held.push(it);
          pops.push({x:mag.x,y:mag.y-34,txt:'+'+it.w,life:1,col:it.gold?'#ffd166':'#ffffff',sz:22});
          beep(it.gold?920:620,.05);upd();
          for(let i=0;i<6;i++)parts.push({x:it.x,y:it.y,vx:rr(-60,60),vy:rr(-90,-20),r:rr(1.5,3),life:1});
          if(slotsUsed()>=CAP){msg='المغناطيس اتملى — دوس اطلع';haul()}
        }
      }
      items=items.filter(i=>i.gone===0);
      fill();
    }else if(state==='haul'){
      haulT+=dt;
      const k=Math.min(1,haulT/0.55);
      mag.y=haulY0+(STARTY-haulY0)*k;
      mag.x+=(AX-mag.x)*Math.min(1,6*dt);
      if(k>=1)collect();
    }
  };

  let haulY0=STARTY;
  const throwAt=(x,y)=>{
    if(state!=='aim'&&state!=='sweep')return;
    if(!started){started=true;msg='حرّك المغناطيس في القاع'}
    x=Math.max(30,Math.min(W-30,x));y=Math.max(AY+90,Math.min(H-26,y));
    tgt={x,y};
    if(state==='aim'){state='fly';fly={t:0,x0:mag.x,y0:mag.y,x1:x,y1:y};beep(420,.04);msg='حرّك المغناطيس في القاع'}
    upd();
  };
  const haul=()=>{
    if(state!=='sweep')return;
    state='haul';haulT=0;haulY0=mag.y;beep(520,.06);
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  let down=false;
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    down=true;
    const p=pos(e);
    if(state==='aim')throwAt(p[0],p[1]);
    else if(state==='sweep')tgt={x:p[0],y:p[1]};
  });
  cv.addEventListener('pointermove',e=>{
    if(e.cancelable)e.preventDefault();
    if(!down||state!=='sweep')return;
    const p=pos(e);tgt={x:p[0],y:p[1]};
  });
  cv.addEventListener('pointerup',()=>{down=false});
  cv.addEventListener('pointercancel',()=>{down=false});
  const ub=$('#mgu',el);
  if(ub)ub.addEventListener('click',()=>{if(over){reset();return}haul()});

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__mg={state:()=>state,score:()=>score,left:()=>left,over:()=>over,best:()=>best,
    held:()=>held.map(i=>({k:i.k,w:i.w})),slots:slotsUsed,
    mag:()=>({x:mag.x,y:mag.y}),tgt:()=>({x:tgt.x,y:tgt.y}),
    items:()=>items.map(i=>({k:i.k,w:i.w,x:i.x,y:i.y,gold:i.gold})),
    throwAt,haul,collect,reset,render:draw,started:()=>started,
    setTime:v=>{left=v;started=true},
    moveTo:(x,y)=>{tgt={x,y}},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()}};
});
