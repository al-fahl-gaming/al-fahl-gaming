/* ===== تزحلق الحجر ===== */
add('skip','تزحلق الحجر','🌊','ألعاب مهارة','ارمى الحجر على المية وخليه ينطّ أكبر عدد مرات — كل نقطة على وش المية بنقطة',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const WATER=250,GRAV=980,MAXV=720,WW=2400;
  let best=store.get('skipbest',0)||0;
  let score=0,throws=0,state='aim',aim=null,
      st={x:120,y:WATER-70,vx:0,vy:0,spin:0,skips:0,alive:true,dist:0},
      ripples=[],trail=[],pops=[],sparks=[],over=false,newBest=false,
      msg='اسحب لتحت وسيب',clock=Date.now(),loopOn=true,birds=[],cam=0;

  for(let i=0;i<9;i++)birds.push({x:rr(0,WW),y:rr(50,150),v:rr(10,26),ph:rr(0,6.2)});

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>النقط <b class="gold" id="sks" style="font-size:19px">0</b></span>
    <span>الرميات <b id="skt" style="font-size:19px">5</b></span>
    <span>أحسن <b class="gold" id="skb" style="font-size:19px">0</b></span></div>
  <div class="row"><canvas id="skcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#8ecae6;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="skh">اسحب لتحت وسيب</div>`;
  const cv=$('#skcv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#sks',el);if(a)a.textContent=score;
    const b=$('#skt',el);if(b)b.textContent=Math.max(0,5-throws);
    const c=$('#skb',el);if(c)c.textContent=best;
    const h=$('#skh',el);if(h)h.textContent=over?'خلصت الرميات — دوس تاني':msg};

  const reset=()=>{score=0;throws=0;state='aim';aim=null;cam=0;
    st={x:110,y:WATER-70,vx:0,vy:0,spin:0,skips:0,alive:true,dist:0};
    ripples=[];trail=[];pops=[];sparks=[];over=false;newBest=false;
    msg='اسحب لتحت وسيب';upd()};

  /* ---------- رسم ---------- */
  const drawSky=()=>{
    const sg=g.createLinearGradient(0,0,0,WATER);
    sg.addColorStop(0,'#2b3f6b');sg.addColorStop(.45,'#5f7fa8');sg.addColorStop(1,'#f4b183');
    g.fillStyle=sg;g.fillRect(-20,0,WW+40,WATER);
    // شمس
    const sun=g.createRadialGradient(470,120,6,470,120,90);
    sun.addColorStop(0,'rgba(255,236,170,.95)');sun.addColorStop(.35,'rgba(255,206,120,.55)');sun.addColorStop(1,'rgba(255,190,120,0)');
    g.fillStyle=sun;g.beginPath();g.arc(470,120,90,0,TAU);g.fill();
    g.fillStyle='#fff3c4';g.beginPath();g.arc(470,120,26,0,TAU);g.fill();
    // سحاب
    g.fillStyle='rgba(255,255,255,.16)';
    [[90,90,52],[140,96,38],[420,60,44],[470,66,30]].forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fill()});
    // طيور
    for(const b of birds){
      const f=Math.sin(clock/220+b.ph)*6;
      g.strokeStyle='rgba(30,40,60,.55)';g.lineWidth=2;
      g.beginPath();g.moveTo(b.x-7,b.y+f);g.quadraticCurveTo(b.x,b.y-4,b.x+7,b.y+f);g.stroke();
    }
    // شط
    g.fillStyle='#c8a06a';g.beginPath();
    g.moveTo(0,WATER);g.quadraticCurveTo(70,WATER-26,150,WATER);
    g.lineTo(0,WATER);g.closePath();g.fill();
    g.fillStyle='#b98f5c';g.fillRect(0,WATER-6,150,6);
    // شجر
    [[40,44],[86,34]].forEach(([x,r])=>{
      g.strokeStyle='#5b3f28';g.lineWidth=6;
      g.beginPath();g.moveTo(x,WATER-4);g.lineTo(x+2,WATER-4-r);g.stroke();
      g.fillStyle='#2f6b46';
      for(let i=0;i<3;i++){g.beginPath();g.arc(x+(i-1)*16,WATER-8-r-6,16,0,TAU);g.fill()}
    });
  };

  const drawWater=()=>{
    const wg=g.createLinearGradient(0,WATER,0,H);
    wg.addColorStop(0,'#4b9fbf');wg.addColorStop(.4,'#2b7a99');wg.addColorStop(1,'#123c52');
    g.fillStyle=wg;g.fillRect(-20,WATER,WW+40,H-WATER);
    // انعكاس الشمس
    for(let i=0;i<14;i++){
      const y=WATER+10+i*30;
      const w=44+Math.sin(i*2.1+clock/420)*20;
      const xx=470+Math.sin(i*1.3+clock/700)*10;
      g.fillStyle='rgba(255,226,160,'+Math.max(0,0.20-i*0.013).toFixed(3)+')';
      g.beginPath();g.ellipse(xx,y,w/2,3.2,0,0,TAU);g.fill();
    }
    // أمواج
    for(let i=0;i<12;i++){
      const y=WATER+18+i*34;
      g.strokeStyle='rgba(255,255,255,'+(0.10+0.05*Math.sin(i+clock/700)).toFixed(3)+')';
      g.lineWidth=2;
      for(let x=-40;x<WW+40;x+=120){
        const off=Math.sin((x+i*40)/70+clock/900)*10;
        g.beginPath();g.moveTo(x+off,y);g.quadraticCurveTo(x+off+30,y-5,x+off+60,y);g.stroke();
      }
    }
    // خط الشط
    g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2;
    g.beginPath();g.moveTo(-20,WATER);g.lineTo(WW+20,WATER);g.stroke();
  };

  const drawStone=(x,y,r,rot)=>{
    g.save();g.translate(x,y);g.rotate(rot);
    g.fillStyle='rgba(0,0,0,.22)';
    g.beginPath();g.ellipse(2,r*0.9,r*1.05,r*0.4,0,0,TAU);g.fill();
    const sg=g.createLinearGradient(-r,-r,r,r);
    sg.addColorStop(0,'#cfd6dc');sg.addColorStop(.45,'#8d99a4');sg.addColorStop(1,'#4e5a64');
    g.fillStyle=sg;g.beginPath();g.ellipse(0,0,r*1.15,r*0.72,0,0,TAU);g.fill();
    g.strokeStyle='rgba(30,40,50,.55)';g.lineWidth=2;g.stroke();
    g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(-r*0.35,-r*0.22,r*0.42,r*0.2,-0.3,0,TAU);g.fill();
    g.restore();
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    cam=Math.max(0,Math.min(WW-W,st.x-210));
    g.save();g.translate(-cam,0);
    drawSky();drawWater();
    // شرايط الحركة
    for(let i=0;i<trail.length;i++){
      const t=trail[i];
      g.globalAlpha=Math.max(0,t.life)*0.5;g.fillStyle='#ffffff';
      g.beginPath();g.arc(t.x,t.y,t.r,0,TAU);g.fill();g.globalAlpha=1;
    }
    // دواير المية
    for(const r of ripples){
      g.globalAlpha=Math.max(0,r.life)*0.6;
      g.strokeStyle='#eaf6ff';g.lineWidth=2.4;
      g.beginPath();g.ellipse(r.x,r.y,r.r,r.r*0.34,0,0,TAU);g.stroke();
      g.globalAlpha=1;
    }
    // الحجر
    if(state!=='done')drawStone(st.x,st.y,16,st.spin);
    // علامة المسافة
    g.strokeStyle='rgba(255,255,255,.20)';g.lineWidth=2;
    for(let mx=200;mx<WW;mx+=200){
      g.beginPath();g.moveTo(mx,WATER+2);g.lineTo(mx,WATER+16);g.stroke();
    }
    g.restore();
    // خط التصويب + القوة
    g.save();
    if(aim&&state==='aim'){
      const dx=st.x-aim.x,dy=st.y-aim.y,len=Math.hypot(dx,dy);
      if(len>8){
        const ux=dx/len,uy=dy/len;
        g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=3;g.setLineDash([8,8]);
        g.beginPath();g.moveTo(st.x-cam,st.y);g.lineTo(st.x-cam+ux*len*1.4,st.y+uy*len*1.4);g.stroke();
        g.setLineDash([]);
        const p=Math.min(1,len/140);
        g.fillStyle='rgba(0,0,0,.28)';
        if(g.roundRect)g.roundRect(230,600,180,14,7);else g.rect(230,600,180,14);
        g.fill();
        const pg=g.createLinearGradient(230,0,410,0);
        pg.addColorStop(0,'#69f0ae');pg.addColorStop(.55,'#ffd166');pg.addColorStop(1,'#ff5252');
        g.fillStyle=pg;
        if(g.roundRect)g.roundRect(232,602,176*p,10,5);else g.rect(232,602,176*p,10);
        g.fill();
      }
    }
    g.restore();
    for(const p of sparks){
      g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;
      g.beginPath();g.arc(p.x-cam,p.y,p.r,0,TAU);g.fill();g.globalAlpha=1;
    }
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;g.direction='ltr';
      g.font='bold '+p.sz+'px system-ui';g.textAlign='center';
      g.fillText(p.txt,p.x-cam,p.y);g.globalAlpha=1;
    }
    // النقاط الحالية في الجو
    if(state==='fly'&&st.skips>0){
      g.direction='ltr';g.textAlign='left';
      g.fillStyle='#ffffff';g.font='bold 26px system-ui';
      g.fillText(st.skips,20,50);
      g.fillStyle='rgba(255,255,255,.6)';g.font='bold 13px system-ui';
      g.fillText('نقطة',20,70);
    }
    if(over){
      g.fillStyle='rgba(6,20,32,.72)';g.fillRect(0,0,W,H);
      g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 44px system-ui';g.fillText(score,W/2,300);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('نقطة',W/2,338);
      g.fillStyle='#ffffff';g.font='bold 24px system-ui';g.fillText('خلصت الرميات',W/2,396);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,W/2,432);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',W/2,492);
    }
  };

  /* ---------- منطق ---------- */
  const splash=(x,y,n)=>{
    for(let i=0;i<n;i++)sparks.push({x:x+rr(-6,6),y:y+rr(-3,3),vx:rr(-160,160),vy:rr(-260,-60),
      r:rr(1.4,3.4),life:1,col:i%2?'#eaf6ff':'#bfe8ff'});
  };

  const land=()=>{
    // وقف على المية (غرق) — خلصت الرمية
    ripples.push({x:st.x,y:WATER,r:10,life:1});
    splash(st.x,WATER,14);
    score+=st.skips;
    if(st.skips>0)pops.push({x:st.x,y:WATER-40,txt:'+'+st.skips,life:1,col:'#8ef0a0',sz:28});
    else pops.push({x:st.x,y:WATER-40,txt:'غرقت',life:1,col:'#ff8a80',sz:22});
    beep(st.skips>0?760:200,.09);
    throws++;
    st.alive=false;state='done';
    if(throws>=5){
      over=true;
      if(score>best){best=score;store.set('skipbest',best);newBest=true}
    }
    upd();
  };

  const newThrow=()=>{
    cam=0;
    st={x:110,y:WATER-70,vx:0,vy:0,spin:0,skips:0,alive:true,dist:0};
    state='aim';msg='اسحب لتحت وسيب';aim=null;upd();
  };

  const step=(dt)=>{
    if(!loopOn)return;
    for(const b of birds){b.x+=b.v*dt;if(b.x>W+20)b.x=-20}
    for(const r of ripples){r.r+=90*dt;r.life-=dt*1.4}
    ripples=ripples.filter(r=>r.life>0);
    for(const p of sparks){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=900*dt;p.life-=dt*1.7}
    sparks=sparks.filter(p=>p.life>0);
    for(const p of pops){p.y-=44*dt;p.life-=dt*1.05}
    pops=pops.filter(p=>p.life>0);
    for(const t of trail){t.life-=dt*2.2}
    trail=trail.filter(t=>t.life>0);
    if(state!=='fly')return;

    st.vy+=GRAV*dt;
    st.x+=st.vx*dt;st.y+=st.vy*dt;
    st.spin+=st.vx*dt*0.05;
    st.dist=Math.max(st.dist,st.x);
    if(Math.random()<dt*30&&st.y<WATER-8)trail.push({x:st.x,y:st.y,r:rr(2,4.5),life:1});
    st.dist=Math.max(st.dist,st.x);

    if(st.y>=WATER&&st.vy>0){
      // لحظة التلامس
      const power=st.vy;
      if(power<95||st.skips>=15){
        st.y=WATER;land();return;
      }
      st.y=WATER;
      st.vy=-power*0.78;
      st.vx*=0.93;
      st.skips++;
      ripples.push({x:st.x,y:WATER,r:8,life:1});
      splash(st.x,WATER,7);
      beep(520+st.skips*40,.035);
      pops.push({x:st.x,y:WATER-34,txt:'+1',life:1,col:'#ffffff',sz:20});
      if(st.skips%3===0)beep(880,.05);
    }
    if(st.x>WW-20||st.x<-20){land()}
  };

  const pos=e=>{const r2=cv.getBoundingClientRect();return [(e.clientX-r2.left)*W/r2.width,(e.clientY-r2.top)*H/r2.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    if(state==='done'){newThrow();return}
    if(state!=='aim')return;
    const p=pos(e);aim={x:p[0],y:p[1]};msg='اسحب بره عشان تحدد القوة';
  });
  cv.addEventListener('pointermove',e=>{
    if(e.cancelable)e.preventDefault();
    if(state!=='aim'||!aim)return;
    const p=pos(e);aim={x:p[0],y:p[1]};
  });
  const release=()=>{
    if(state!=='aim'||!aim)return;
    const dx=st.x-aim.x,dy=st.y-aim.y,len=Math.hypot(dx,dy);
    aim=null;
    if(len<16){upd();return}
    const pw=Math.min(1,len/150);
    const sp=200+pw*(MAXV-200);
    const ux=dx/len,uy=dy/len;
    st.vx=ux*sp;st.vy=uy*sp;
    state='fly';msg='ماشي…';beep(300,.05);upd();
  };
  cv.addEventListener('pointerup',release);
  cv.addEventListener('pointercancel',()=>{aim=null});

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__sk={state:()=>state,score:()=>score,throws:()=>throws,over:()=>over,best:()=>best,
    skips:()=>st.skips,stone:()=>({x:st.x,y:st.y,vx:st.vx,vy:st.vy}),
    aimAt:(x,y)=>{aim={x,y}},release,
    throwV:(vx,vy)=>{st.vx=vx;st.vy=vy;state='fly'},
    setSkips:n=>{st.skips=n},setThrows:n=>{throws=n},setScore:n=>{score=n},
    reset,render:draw,
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()}};
});
