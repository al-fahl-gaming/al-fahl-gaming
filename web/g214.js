/* ===== المنطاد ===== */
add('balloonride','المنطاد','🎈','ألعاب أركيد','امسك صباعك عشان تولّع النار وتطلع بالمنطاد، وسيبه عشان تنزل — خد بالك من العصافير',el=>{
  const W=640,H=620,TAU=6.2831853,BX=300,BY=392;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('brbest',0)||0;
  let alt=0,v=0,hold=false,lives=3,state='play',gt=0,spawnT=1.4,inv=0,scroll=0,
      birds=[],clouds=[],stars=[],parts=[],pops=[],loopOn=true,clock=Date.now(),newBest=false;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 8px;font-size:14px;text-align:center;padding:9px 6px">
    <span>الارتفاع <b class="gold" id="bra" style="font-size:20px">0</b> م</span>
    <span>الأفضل <b class="gold" id="brb" style="font-size:20px">${best}</b> م</span></div>
  <div class="row"><canvas id="brc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0b1220;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">دوس وامسك على الشاشة تولّع النار وتطلع — سيبه ينزل. عدّي العصافير بالطلوع والنزول، وعندك ٣ قلوب</div>`;
  const cv=$('#brc',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#bra',el);if(a)a.textContent=Math.floor(alt);const b=$('#brb',el);if(b)b.textContent=Math.max(best,Math.floor(alt))};

  /* ---------- توليد السحاب والنجوم ---------- */
  const mkCloud=(y)=>({x:rr(-80,W+80),y:y===undefined?rr(-120,H+120):y,s:rr(.6,1.5),spd:rr(.25,.7),a:rr(.45,.78)});
  const mkBird=()=>{
    const spd=2.4+Math.min(2.6,alt/900);
    return {x:W+50,y:rr(120,H-70),spd:spd*(alt>1800?rr(.9,1.35):1),ph:rr(0,6.28),s:rr(.8,1.15),dead:0};
  };
  for(let i=0;i<9;i++)clouds.push(mkCloud());
  for(let i=0;i<40;i++)stars.push({x:rr(W),y:rr(H),r:rr(.7,1.9),ph:rr(0,6.28)});

  /* ---------- رسم ---------- */
  const lerp=(a,b,t)=>a+(b-a)*t;
  const mix=(c1,c2,t)=>{
    const p=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
    const A=p(c1),B=p(c2);
    return 'rgb('+Math.round(lerp(A[0],B[0],t))+','+Math.round(lerp(A[1],B[1],t))+','+Math.round(lerp(A[2],B[2],t))+')';
  };
  const drawSky=()=>{
    const t=Math.max(0,Math.min(1,alt/2400));
    const sky=g.createLinearGradient(0,0,0,H);
    sky.addColorStop(0,mix('#2a3a7d','#050a1e',t));
    sky.addColorStop(.45,mix('#6b5aa8','#0d1633',t));
    sky.addColorStop(.78,mix('#ff9a6a','#16224a',t));
    sky.addColorStop(1,mix('#ffd39b','#1d2a52',t));
    g.fillStyle=sky;g.fillRect(0,0,W,H);
    // شمس
    if(t<1){
      const sy=H-205-scroll*0.06,sx=470;
      g.globalAlpha=(1-t)*.9;
      const sg=g.createRadialGradient(sx,sy,6,sx,sy,190);
      sg.addColorStop(0,'rgba(255,240,190,.95)');sg.addColorStop(.28,'rgba(255,190,120,.5)');sg.addColorStop(1,'rgba(255,150,90,0)');
      g.fillStyle=sg;g.beginPath();g.arc(sx,sy,190,0,TAU);g.fill();
      g.shadowColor='#ffcf7a';g.shadowBlur=38;
      g.fillStyle='#fff6d6';g.beginPath();g.arc(sx,sy,40,0,TAU);g.fill();
      g.shadowBlur=0;
      g.globalAlpha=1;
    }
    // نجوم
    if(t>0.15){
      g.globalAlpha=Math.min(1,(t-0.15)/0.5);
      for(const s of stars){
        const a=.45+.55*Math.sin(gt*1.6+s.ph);
        g.globalAlpha=Math.min(1,(t-0.15)/0.5)*a;
        g.fillStyle='#ffffff';g.beginPath();g.arc(s.x,s.y,s.r,0,TAU);g.fill();
      }
      g.globalAlpha=1;
    }
  };
  const drawCloud=(c)=>{
    g.globalAlpha=c.a;
    g.fillStyle='#ffffff';
    const s=c.s;
    g.beginPath();
    g.ellipse(c.x,c.y,54*s,26*s,0,0,TAU);
    g.ellipse(c.x-34*s,c.y+8*s,32*s,18*s,0,0,TAU);
    g.ellipse(c.x+36*s,c.y+6*s,30*s,17*s,0,0,TAU);
    g.ellipse(c.x+6*s,c.y-16*s,30*s,20*s,0,0,TAU);
    g.fill();
    g.globalAlpha=1;
  };
  const ridge=(yBase,amp,col,ph)=>{
    g.fillStyle=col;g.beginPath();g.moveTo(-20,H+140);
    for(let x=-20;x<=W+20;x+=30)g.lineTo(x,yBase-amp*Math.abs(Math.sin(x*0.009+ph))-10*Math.sin(x*0.021+ph));
    g.lineTo(W+20,H+140);g.closePath();g.fill();
  };
  const drawHills=()=>{
    const fa=Math.max(0,1-alt/1500);
    if(fa<=0.02)return;
    g.globalAlpha=fa;
    const o1=-scroll*0.22,o2=-scroll*0.40;
    ridge(H-140+o1,44,'rgba(48,56,96,.9)',1.2);
    ridge(H-74+o2,34,'rgba(26,32,60,.96)',2.6);
    g.globalAlpha=1;
  };
  const drawBird=(b)=>{
    g.save();g.translate(b.x,b.y);g.scale(b.s,b.s);
    const f=Math.sin(gt*11+b.ph);
    g.strokeStyle='#101828';g.lineWidth=5;g.lineCap='round';
    g.beginPath();
    g.moveTo(-26,f*10);g.quadraticCurveTo(-12,-10+f*4,0,0);
    g.quadraticCurveTo(12,-10+f*4,26,f*10);
    g.stroke();
    g.fillStyle='#101828';g.beginPath();g.ellipse(0,2,9,6,0,0,TAU);g.fill();
    g.restore();
  };
  const drawBalloon=(by,flame)=>{
    // الحبل والسلة
    g.save();g.translate(BX,by);
    const sway=Math.sin(gt*1.4)*3;
    g.rotate(sway*0.004);
    // سلاسل
    g.strokeStyle='#5b4630';g.lineWidth=3;
    for(const dx of [-30,-12,12,30]){g.beginPath();g.moveTo(dx*0.85,54);g.lineTo(dx*0.45,92);g.stroke()}
    // السلة
    g.fillStyle='#8a5a2b';g.beginPath();if(g.roundRect)g.roundRect(-30,92,60,44,8);else g.rect(-30,92,60,44);g.fill();
    g.fillStyle='#6b4420';g.fillRect(-30,104,60,6);g.fillRect(-30,118,60,6);
    g.strokeStyle='#a9743c';g.lineWidth=3;g.beginPath();if(g.roundRect)g.roundRect(-30,92,60,44,8);else g.rect(-30,92,60,44);g.stroke();
    // الظرف (الكورة)
    const gr=g.createRadialGradient(-24,-46,12,0,-10,104);
    gr.addColorStop(0,'#ffd166');gr.addColorStop(.45,'#ff8a4c');gr.addColorStop(1,'#e0432f');
    g.fillStyle=gr;
    g.beginPath();g.moveTo(0,58);
    g.bezierCurveTo(-92,42,-88,-58,-46,-86);
    g.bezierCurveTo(-20,-104,20,-104,46,-86);
    g.bezierCurveTo(88,-58,92,42,0,58);
    g.closePath();g.fill();
    // خطوط الأشرطة
    g.save();g.beginPath();g.moveTo(0,58);
    g.bezierCurveTo(-92,42,-88,-58,-46,-86);
    g.bezierCurveTo(-20,-104,20,-104,46,-86);
    g.bezierCurveTo(88,-58,92,42,0,58);
    g.closePath();g.clip();
    g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=4;
    for(const dx of [-46,-22,0,22,46]){g.beginPath();g.moveTo(dx*1.5,60);g.quadraticCurveTo(dx*1.1,-40,dx*0.6,-100);g.stroke()}
    g.strokeStyle='rgba(120,20,20,.35)';g.lineWidth=3;
    g.beginPath();g.moveTo(-96,-6);g.quadraticCurveTo(0,26,96,-6);g.stroke();
    g.restore();
    // لمعة
    g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(-32,-58,16,28,-0.5,0,TAU);g.fill();
    // فتحة تحت
    g.fillStyle='rgba(90,30,20,.75)';g.beginPath();g.ellipse(0,56,20,8,0,0,TAU);g.fill();
    // النار
    if(flame){
      const fl=10+Math.abs(Math.sin(gt*22))*14;
      g.globalAlpha=.5;g.fillStyle='rgba(255,170,80,.5)';g.beginPath();g.arc(0,74,30,0,TAU);g.fill();g.globalAlpha=1;
      const fg=g.createLinearGradient(0,58,0,100);
      fg.addColorStop(0,'rgba(255,250,210,1)');fg.addColorStop(.45,'rgba(255,170,60,.95)');fg.addColorStop(1,'rgba(255,80,40,0)');
      g.fillStyle=fg;g.beginPath();g.moveTo(-18,96);g.quadraticCurveTo(0,50-fl,18,96);g.closePath();g.fill();
      g.fillStyle='rgba(255,255,235,1)';g.beginPath();g.moveTo(-8,96);g.quadraticCurveTo(0,70-fl*0.55,8,96);g.closePath();g.fill();
    }
    g.restore();
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    drawSky();
    drawHills();
    for(const c of clouds)drawCloud(c);
    for(const b of birds)if(!b.dead)drawBird(b);
    // شرارات
    for(const p of parts){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()}
    g.globalAlpha=1;
    const blink=inv>0&&Math.floor(gt*12)%2===0;
    if(!blink)drawBalloon(BY+Math.sin(gt*2)*4,hold&&state==='play');
    // القلوب
    const heart=(x,y,s,on)=>{
      g.save();g.translate(x,y);g.scale(s,s);
      g.beginPath();g.moveTo(0,6);g.bezierCurveTo(-12,-4,-8,-14,0,-8);g.bezierCurveTo(8,-14,12,-4,0,6);
      g.closePath();g.fillStyle=on?'#ff5470':'rgba(255,255,255,.16)';g.fill();
      if(on){g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1.5;g.stroke()}
      g.restore();
    };
    for(let i=0;i<3;i++)heart(34+i*34,34,1.35,i<lives);
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    for(const p of pops){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.font='bold 34px system-ui,-apple-system,sans-serif';g.fillText(p.txt,p.x,p.y);g.globalAlpha=1}
    g.globalAlpha=1;
    if(state==='over'){
      g.fillStyle='rgba(6,10,20,.78)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#fff';g.font='bold 38px system-ui,-apple-system,sans-serif';g.fillText('نزلت الأرض',W/2,H/2-96);
      g.fillStyle='#ffd166';g.font='bold 50px system-ui,-apple-system,sans-serif';g.fillText(Math.floor(alt)+' م',W/2,H/2-30);
      g.fillStyle='#cfd8e6';g.font='bold 22px system-ui,-apple-system,sans-serif';
      g.fillText((newBest?'رقم قياسي جديد':'الأفضل '+Math.max(best,Math.floor(alt))),W/2,H/2+22);
      const tw=g.measureText('تاني').width+56;
      g.fillStyle='rgba(255,255,255,.93)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+62,tw,52,26);else g.rect(W/2-tw/2,H/2+62,tw,52);
      g.fill();
      g.fillStyle='#0d2b20';g.font='bold 28px system-ui,-apple-system,sans-serif';g.fillText('تاني',W/2,H/2+89);
    }
  };

  /* ---------- المنطق ---------- */
  const reset=()=>{
    alt=0;v=0;hold=false;lives=3;state='play';spawnT=1.6;inv=0;scroll=0;
    birds=[];parts=[];pops=[];newBest=false;upd();
  };
  const hitBird=(b)=>{
    b.dead=1;
    lives--;inv=1.4;
    for(let i=0;i<14;i++)parts.push({x:b.x,y:b.y,vx:rr(-3,3),vy:rr(-3,2),r:rr(2,4),life:1,col:'#2b3550'});
    pops.push({x:BX,y:BY-70,txt:'آه!',life:1,col:'#ff8a80'});
    beep(150,.16);
    if(lives<=0){
      state='over';
      if(Math.floor(alt)>best){best=Math.floor(alt);store.set('brbest',best);newBest=true}
      upd();
    }
  };
  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    for(const p of parts){p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=0.2*dt*60;p.life-=dt*1.4}
    parts=parts.filter(p=>p.life>0);
    for(const p of pops){p.y-=34*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(state!=='play')return;
    if(inv>0)inv=Math.max(0,inv-dt);
    // فيزيا
    v+= (hold?-0.62:0.30)*dt*60;
    v=Math.max(-7.5,Math.min(6.5,v));
    alt+=Math.max(0,-v)*dt*60*0.30;
    if(alt<0)alt=0;
    scroll+=v*dt*60;
    // سحاب
    for(const c of clouds){
      c.y-=v*dt*60;c.x-=c.spd*dt*60;
      if(c.y>H+120){c.y-=H+260;c.x=rr(-60,W+60)}
      if(c.y<-160){c.y+=H+260;c.x=rr(-60,W+60)}
      if(c.x<-120)c.x=W+100;
    }
    // عصافير
    spawnT-=dt;
    if(spawnT<=0){
      birds.push(mkBird());
      const d=Math.min(0.55,alt/5000);
      spawnT=rr(0.85,1.7)-d;
      if(spawnT<0.45)spawnT=0.45;
    }
    for(const b of birds){
      if(b.dead)continue;
      b.x-=b.spd*dt*60;
      b.y-=v*dt*60;
      if(!inv&&state==='play'&&Math.abs(b.x-BX)<56&&Math.abs(b.y-(BY+Math.sin(gt*2)*4))<48){hitBird(b);continue}
      if(b.x<-70||b.y<-80||b.y>H+80)b.dead=1;
    }
    birds=birds.filter(b=>!b.dead);
    if(alt>0)upd();
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='over'){reset();draw();return}
    hold=true;
    try{cv.setPointerCapture(e.pointerId)}catch(err){}
  });
  const rel=()=>{hold=false};
  cv.addEventListener('pointerup',rel);
  cv.addEventListener('pointercancel',rel);
  cv.addEventListener('pointerleave',rel);

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__br={state:()=>state,alt:()=>alt,v:()=>v,lives:()=>lives,birds:()=>birds.length,
    hold:(b)=>{hold=!!b},spawnBird:(y,x)=>{birds.push({x:x===undefined?W+50:x,y:y===undefined?BY:y,spd:3,ph:0,s:1,dead:0});return birds[birds.length-1]},
    birdPos:()=>birds.filter(b=>!b.dead).map(b=>({x:b.x,y:b.y})),
    step:(k)=>{for(let i=0;i<(k||1);i++)step(1/60)},
    reset,render:draw,off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()},best:()=>best,
    setAlt:(a)=>{alt=a},setInv:(t)=>{inv=t}};
});
