/* ===== قلعة الرمل ===== */
add('sandcastle','قلعة الرمل','🏰','ألعاب مهارة','حرّك صباعك على الرمل وهو بينزل من الجردل، واملأ كل برج لحد الخط الأبيض — لو زوّدت الرمل يقع وتخسر',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const NC=14,X0=47,CW=39,GY=596,MAXH=330,SPY=196;
  let best=store.get('scbest',0)||0;
  let score=0,left=60,started=false,over=false,level=1,
      h=new Array(NC).fill(0),t=new Array(NC).fill(0),locked=new Array(NC).fill(0),
      pour=false,spoutX=X0+NC*CW/2,grain=[],pops=[],flash=0,shake=0,flashCol='#8ef0a0',
      msg='حرّك صباعك عشان تنزل الرمل',clock=Date.now(),loopOn=true,newBest=false,spillT=0;

  const colX=i=>X0+i*CW+CW/2;
  const colAt=x=>Math.max(0,Math.min(NC-1,Math.floor((x-X0)/CW)));

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>النقط <b class="gold" id="scs" style="font-size:19px">0</b></span>
    <span>الوقت <b id="sct" style="font-size:19px">60</b></span>
    <span>المراحل <b class="gold" id="scl" style="font-size:19px">1</b></span></div>
  <div class="row"><canvas id="sccv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#ffe0b0;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="sch">حرّك صباعك عشان تنزل الرمل</div>`;
  const cv=$('#sccv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#scs',el);if(a)a.textContent=score;
    const b=$('#sct',el);if(b)b.textContent=Math.max(0,Math.ceil(left));
    const c=$('#scl',el);if(c)c.textContent=level;
    const d=$('#sch',el);if(d)d.textContent=over?'خلص الوقت — دوس تاني':msg};

  const mkLevel=()=>{
    const k=3+(level%3);
    t=new Array(NC).fill(0);
    const base=Math.min(104,56+level*4);
    const span=NC*CW;
    for(let i=0;i<NC;i++)t[i]=base;
    for(let j=0;j<k;j++){
      const c=(j+0.5)*NC/k+rr(-.8,.8);
      const w=rr(1.7,2.6),flat=.9;
      const hh=Math.min(MAXH-base-10,86+level*9+rr(0,46));
      for(let i=0;i<NC;i++){
        const d=Math.abs(i-c);
        const f=d<=flat?1:Math.max(0,1-(d-flat)/(w-flat));
        if(f>0)t[i]=Math.max(t[i],base+hh*f);
      }
    }
    for(let i=0;i<NC;i++)t[i]=Math.max(8,Math.min(MAXH,t[i]));
    h=new Array(NC).fill(0);
    locked=new Array(NC).fill(0);
    grain=[];pops=[];pour=false;
    spoutX=X0+NC*CW/2;
    msg='حرّك صباعك عشان تنزل الرمل';
    upd();
  };

  const reset=()=>{score=0;left=60;started=false;over=false;level=1;flash=0;shake=0;newBest=false;spillT=0;mkLevel()};

  /* ---------- رسم ---------- */
  const drawSky=()=>{
    const sg=g.createLinearGradient(0,0,0,300);
    sg.addColorStop(0,'#7fc4e8');sg.addColorStop(.55,'#bfe3f2');sg.addColorStop(1,'#ffe9c4');
    g.fillStyle=sg;g.fillRect(0,0,W,300);
    const sun=g.createRadialGradient(500,86,8,500,86,86);
    sun.addColorStop(0,'rgba(255,248,210,.95)');sun.addColorStop(.4,'rgba(255,226,150,.5)');sun.addColorStop(1,'rgba(255,220,150,0)');
    g.fillStyle=sun;g.beginPath();g.arc(500,86,86,0,TAU);g.fill();
    g.fillStyle='#fff6cf';g.beginPath();g.arc(500,86,24,0,TAU);g.fill();
    g.fillStyle='rgba(255,255,255,.55)';
    [[110,70,40],[152,76,28],[420,52,32],[456,58,22]].forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fill()});
  };

  const drawSea=()=>{
    const wg=g.createLinearGradient(0,300,0,392);
    wg.addColorStop(0,'#2f8fb0');wg.addColorStop(1,'#57b9cf');
    g.fillStyle=wg;g.fillRect(0,300,W,92);
    for(let i=0;i<7;i++){
      g.strokeStyle='rgba(255,255,255,'+(0.20-i*0.02).toFixed(3)+')';g.lineWidth=2;
      const y=312+i*11;
      for(let x=-30;x<W+30;x+=70){
        const off=Math.sin((x+i*30)/50+Date.now()/1400)*8;
        g.beginPath();g.moveTo(x+off,y);g.quadraticCurveTo(x+off+18,y-4,x+off+36,y);g.stroke();
      }
    }
    // رغوة الشط
    g.fillStyle='rgba(255,255,255,.65)';
    g.beginPath();g.moveTo(0,392);
    for(let x=0;x<=W;x+=40)g.lineTo(x,392+Math.sin(x/40)*4);
    g.lineTo(W,404);g.lineTo(0,404);g.closePath();g.fill();
  };

  const drawSandGround=()=>{
    const sg=g.createLinearGradient(0,392,0,H);
    sg.addColorStop(0,'#f0d9a8');sg.addColorStop(.4,'#e6c88f');sg.addColorStop(1,'#cfae74');
    g.fillStyle=sg;g.fillRect(0,392,W,H-392);
    for(let i=0;i<120;i++){
      const x=(i*97)%W,y=406+((i*173)%(H-420));
      g.fillStyle=i%3?'rgba(255,255,255,.16)':'rgba(150,115,70,.14)';
      g.beginPath();g.arc(x,y,1.7,0,TAU);g.fill();
    }
  };

  const drawCastle=()=>{
    // ظل تحت
    g.fillStyle='rgba(120,85,45,.22)';g.fillRect(X0-6,GY+2,NC*CW+12,8);
    // قاعدة القلعة
    g.fillStyle='#a97c46';g.fillRect(X0-6,GY-9,NC*CW+12,15);
    g.fillStyle='rgba(255,250,220,.3)';g.fillRect(X0-6,GY-9,NC*CW+12,3);
    // أبراج الرمل
    for(let i=0;i<NC;i++){
      const hh=h[i];
      if(hh<1.5)continue;
      const x=X0+i*CW+1.5,w=CW-3;
      const bg=g.createLinearGradient(0,GY-hh,0,GY);
      bg.addColorStop(0,'#e5bc84');bg.addColorStop(.6,'#cfa168');bg.addColorStop(1,'#a9773f');
      g.fillStyle=bg;
      const r=Math.min(6,w/2);
      g.beginPath();
      g.moveTo(x,GY);g.lineTo(x,GY-hh+r);
      g.quadraticCurveTo(x,GY-hh,x+r,GY-hh);
      g.lineTo(x+w-r,GY-hh);
      g.quadraticCurveTo(x+w,GY-hh,x+w,GY-hh+r);
      g.lineTo(x+w,GY);g.closePath();g.fill();
      g.strokeStyle='rgba(140,100,58,.6)';g.lineWidth=1.6;g.stroke();
      g.fillStyle='rgba(255,252,228,.45)';g.fillRect(x+3,GY-hh+5,2.6,Math.max(0,hh-9));
    }

    // الخط الأبيض المطلوب
    g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=3;g.lineCap='butt';
    g.setLineDash([4,4]);
    for(let i=0;i<NC;i++){
      if(locked[i])continue;
      const x=colX(i),y=GY-t[i];
      g.beginPath();g.moveTo(x-CW/2+1,y);g.lineTo(x+CW/2-1,y);g.stroke();
    }
    g.setLineDash([]);

    // علامات الأبراج اللي خلصت
    for(let i=0;i<NC;i++){
      if(!locked[i])continue;
      const x=colX(i),y=GY-t[i];
      g.strokeStyle='#7d4f24';g.lineWidth=2.2;g.lineCap='round';
      g.beginPath();g.moveTo(x,y-1);g.lineTo(x,y-17);g.stroke();
      g.fillStyle='#ffd166';
      g.beginPath();g.moveTo(x,y-17);g.lineTo(x+14,y-13);g.lineTo(x,y-8);g.closePath();g.fill();
    }
  };

  const drawSpout=()=>{
    const surf=GY-h[colAt(spoutX)];
    // الرمل النازل
    if(pour&&!over){
      const top=SPY+10,len=Math.max(18,surf-top),tt=Date.now()/260;
      for(let k=0;k<10;k++){
        const f=((tt+k/10)%1);
        const y=top+f*len;
        g.globalAlpha=.85*(1-f*.45);
        g.fillStyle=k%3?'#d6b27c':'#e8c793';
        g.beginPath();g.arc(spoutX+Math.sin(f*7+k)*2.4,y,2.2+f*2.6,0,TAU);g.fill();
      }
      g.globalAlpha=1;
    }
    // الجردل
    g.save();g.translate(spoutX,SPY);
    g.strokeStyle='#8a8f96';g.lineWidth=4;
    g.beginPath();g.moveTo(-26,-26);g.quadraticCurveTo(0,-44,26,-26);g.stroke();
    const bg=g.createLinearGradient(-26,0,26,0);
    bg.addColorStop(0,'#d94a4a');bg.addColorStop(.5,'#f07171');bg.addColorStop(1,'#a92f2f');
    g.fillStyle=bg;
    g.beginPath();g.moveTo(-24,-20);g.lineTo(24,-20);g.lineTo(17,14);g.lineTo(-17,14);g.closePath();g.fill();
    g.fillStyle='rgba(255,255,255,.35)';g.fillRect(-20,-16,7,26);
    g.fillStyle='#7c1f1f';g.fillRect(-24,-22,48,5);
    g.restore();
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    g.save();
    if(shake>0)g.translate(rr(-3,3)*shake,rr(-3,3)*shake);
    drawSky();drawSea();drawSandGround();
    drawCastle();
    drawSpout();
    for(const p of grain){
      g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;
      g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill();g.globalAlpha=1;
    }
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;g.direction='ltr';
      g.font='bold '+p.sz+'px system-ui';g.textAlign='center';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    g.restore();
    if(flash>0){
      g.fillStyle=flashCol;g.globalAlpha=flash*0.18;g.fillRect(0,0,W,H);g.globalAlpha=1;
    }
    if(!started&&!over){
      g.fillStyle='rgba(12,30,40,.55)';g.fillRect(0,0,W,H);
      g.textAlign='center';g.direction='rtl';
      g.fillStyle='#ffffff';g.font='bold 30px system-ui';g.fillText('قلعة الرمل',W/2,290);
      g.fillStyle='rgba(255,255,255,.82)';g.font='bold 17px system-ui';
      g.fillText('حرّك صباعك والرمل بينزل',W/2,334);
      g.fillText('املأ كل برج لحد الخط الأبيض',W/2,364);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('دوس عشان تبدأ',W/2,430);
    }
    if(over){
      g.fillStyle='rgba(12,30,40,.66)';g.fillRect(0,0,W,H);
      g.textAlign='center';g.direction='rtl';
      g.fillStyle='#ffffff';g.font='bold 44px system-ui';g.fillText(score,W/2,290);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('نقطة',W/2,328);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('وصلت مرحلة '+level,W/2,380);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,W/2,418);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',W/2,478);
    }
  };

  /* ---------- منطق ---------- */
  const spill=(i)=>{
    h[i]=t[i];
    score=Math.max(0,score-1);
    flash=1;flashCol='#e74c3c';shake=1;spillT=.5;
    pops.push({x:colX(i),y:GY-t[i]-26,txt:'رمل وقع',life:1,col:'#c0392b',sz:20});
    for(let k=0;k<8;k++)grain.push({x:colX(i)+rr(-10,10),y:GY-t[i],vx:rr(-70,70),vy:rr(-150,-40),r:rr(1.6,3.2),life:1,col:'#c9a878'});
    beep(180,.08,'square');upd();
  };

  const lockCol=(i)=>{
    locked[i]=1;h[i]=t[i];score++;
    flash=.7;flashCol='#8ef0a0';
    pops.push({x:colX(i),y:GY-t[i]-22,txt:'+1',life:1,col:'#2f9e5f',sz:18});
    for(let k=0;k<5;k++)grain.push({x:colX(i)+rr(-8,8),y:GY-t[i],vx:rr(-60,60),vy:rr(-120,-30),r:rr(1.4,2.8),life:1,col:'#f2e2bd'});
    beep(760+score*6,.035);
  };

  const allLocked=()=>{
    for(let i=0;i<NC;i++)if(!locked[i])return false;
    return true;
  };

  const nextLevel=()=>{
    level++;score+=10;flash=1;flashCol='#ffd166';
    pops.push({x:W/2,y:GY-MAXH-10,txt:'+10 مرحلة',life:1,col:'#8ef0a0',sz:26});
    beep(1040,.12);
    left=Math.min(60,left+12);
    mkLevel();
  };

  const step=(dt)=>{
    if(!loopOn)return;
    for(const p of grain){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=700*dt;p.life-=dt*1.5}
    grain=grain.filter(p=>p.life>0);
    for(const p of pops){p.y-=44*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(flash>0)flash=Math.max(0,flash-dt*2.2);
    if(shake>0)shake=Math.max(0,shake-dt*3.2);
    if(spillT>0)spillT=Math.max(0,spillT-dt);

    if(started&&!over){
      left-=dt;
      if(left<=0){left=0;over=true;pour=false;
        if(score>best){best=score;store.set('scbest',best);newBest=true}
        upd()}
    }
    if(started&&!over&&allLocked())nextLevel();
    if(!pour||over||!started)return;

    const ci=colAt(spoutX);
    let touched=false;
    for(let i=Math.max(0,ci-2);i<=Math.min(NC-1,ci+2);i++){
      const d=Math.abs(colX(i)-spoutX);
      const w=1-d/(CW*1.7);
      if(w<=0)continue;
      touched=true;
      if(locked[i])continue;
      h[i]+=92*w*dt;
      if(h[i]>t[i]+14){spill(i);continue}
      if(h[i]>=t[i]-3)lockCol(i);
    }
    if(touched&&Math.random()<dt*22){
      grain.push({x:spoutX+rr(-9,9),y:GY-h[ci]-rr(0,6),vx:rr(-40,40),vy:rr(-90,-20),r:rr(1.2,2.6),life:1,col:'#f2e2bd'});
    }
    upd();
  };

  const pos=e=>{const r2=cv.getBoundingClientRect();return [(e.clientX-r2.left)*W/r2.width,(e.clientY-r2.top)*H/r2.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    if(!started){started=true;msg='كمّل لحد الخط الأبيض'}
    const p=pos(e);
    spoutX=Math.max(X0+8,Math.min(X0+NC*CW-8,p[0]));
    pour=true;
  });
  cv.addEventListener('pointermove',e=>{
    if(e.cancelable)e.preventDefault();
    if(over)return;
    if(!pour)return;
    const p=pos(e);
    spoutX=Math.max(X0+8,Math.min(X0+NC*CW-8,p[0]));
  });
  const stop=()=>{pour=false};
  cv.addEventListener('pointerup',stop);
  cv.addEventListener('pointercancel',stop);
  cv.addEventListener('pointerleave',stop);

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__sc={score:()=>score,left:()=>left,over:()=>over,level:()=>level,best:()=>best,
    started:()=>started,pouring:()=>pour,spout:()=>spoutX,
    h:()=>h.slice(),t:()=>t.slice(),locked:()=>locked.slice(),
    colX:i=>colX(i),NC:()=>NC,
    setSpout:x=>{spoutX=Math.max(X0+8,Math.min(X0+NC*CW-8,x))},
    pour:v=>{pour=v;if(v)started=true},
    lockAll:()=>{for(let i=0;i<NC;i++)if(!locked[i]){h[i]=t[i];locked[i]=1;score++}},
    setTime:v=>{left=v;started=true},
    reset,render:draw,
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},on:()=>{loopOn=true;clock=Date.now()}};
});
