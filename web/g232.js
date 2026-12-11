/* ===== البركان ===== */
add('volcano','البركان','🌋','ألعاب سرعة','البركان بيرمي صخور نار على القرية — حرّك الدرع بصباعك واحمي البيوت',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const CX=320,CRAT=150,SHY=548,VILL=636;
  let best=store.get('volcanobest',0)||0;
  let score=0,lives=3,over=false,started=false,rocks=[],sparks=[],pops=[],
      shield={x:CX,y:SHY},tgt={x:CX},spawnT=0,rate=1.25,level=1,
      shake=0,flash=0,clock=Date.now(),loopOn=true,newBest=false,stars=[],hitHut=0;

  for(let i=0;i<70;i++)stars.push({x:rr(W),y:rr(0,330),r:rr(.6,1.8),a:rr(.3,1)});

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>النقط <b class="gold" id="vls" style="font-size:19px">0</b></span>
    <span>القلوب <b id="vll" style="font-size:19px;color:#ff6b6b">♥♥♥</b></span>
    <span>أحسن <b class="gold" id="vlb" style="font-size:19px">0</b></span></div>
  <div class="row"><canvas id="vlcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0b1020;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="vlh">حرّك الدرع بصباعك واحمي البيوت</div>`;
  const cv=$('#vlcv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#vls',el);if(a)a.textContent=score;
    const b=$('#vll',el);if(b)b.textContent='♥'.repeat(Math.max(0,lives))||'—';
    const c=$('#vlb',el);if(c)c.textContent=best;
    const h=$('#vlh',el);if(h)h.textContent=over?'القرية اتحرقت — دوس تاني':'حرّك الدرع بصباعك واحمي البيوت'};

  const reset=()=>{score=0;lives=3;over=false;started=false;rocks=[];sparks=[];pops=[];
    shield={x:CX,y:SHY};tgt={x:CX};spawnT=0;rate=1.25;level=1;shake=0;flash=0;newBest=false;hitHut=0;upd()};

  /* ---------- رسم ---------- */
  const drawSky=()=>{
    const sg=g.createLinearGradient(0,0,0,H);
    sg.addColorStop(0,'#0a1026');sg.addColorStop(.45,'#1b1533');sg.addColorStop(.75,'#2a1a2e');sg.addColorStop(1,'#150e18');
    g.fillStyle=sg;g.fillRect(0,0,W,H);
    for(const s of stars){g.fillStyle='rgba(255,255,255,'+s.a.toFixed(2)+')';g.beginPath();g.arc(s.x,s.y,s.r,0,TAU);g.fill()}
    // هالة البركان
    const gl=g.createRadialGradient(CX,CRAT-20,10,CX,CRAT-20,300);
    gl.addColorStop(0,'rgba(255,120,40,.42)');gl.addColorStop(.5,'rgba(255,80,30,.14)');gl.addColorStop(1,'rgba(255,80,30,0)');
    g.fillStyle=gl;g.fillRect(0,0,W,H);
  };

  const drawVolcano=()=>{
    g.fillStyle='#241c2e';
    g.beginPath();g.moveTo(CX-330,440);g.lineTo(CX-44,CRAT-2);g.lineTo(CX+44,CRAT-2);
    g.lineTo(CX+330,440);g.lineTo(CX+330,H);g.lineTo(CX-330,H);g.closePath();g.fill();
    g.fillStyle='rgba(255,150,90,.10)';
    g.beginPath();g.moveTo(CX-330,440);g.lineTo(CX-44,CRAT-2);g.lineTo(CX-8,CRAT-2);
    g.lineTo(CX-190,440);g.closePath();g.fill();
    g.strokeStyle='rgba(255,180,120,.35)';g.lineWidth=3;
    g.beginPath();g.moveTo(CX-44,CRAT-2);g.lineTo(CX+44,CRAT-2);g.stroke();
    g.fillStyle='#140e1a';g.fillRect(0,436,W,H-436);
    const cg=g.createLinearGradient(CX-40,0,CX+40,0);
    cg.addColorStop(0,'#8a2b12');cg.addColorStop(.5,'#ffb347');cg.addColorStop(1,'#8a2b12');
    g.fillStyle=cg;g.beginPath();g.ellipse(CX,CRAT-2,40,12,0,0,TAU);g.fill();
    g.fillStyle='rgba(255,240,180,.9)';g.beginPath();g.ellipse(CX,CRAT-4,21,6,0,0,TAU);g.fill();
    for(let i=0;i<3;i++){
      g.strokeStyle='rgba(255,110,40,.5)';g.lineWidth=5;g.lineCap='round';
      g.beginPath();g.moveTo(CX-18+i*18,CRAT+4);
      g.quadraticCurveTo(CX-50+i*40,CRAT+90,CX-110+i*95,CRAT+215);g.stroke();
    }
  };

  const drawVillage=()=>{
    g.fillStyle='#120c14';g.fillRect(0,VILL-16,W,H-VILL+16);
    const huts=[110,250,410,540];
    huts.forEach((hx,i)=>{
      const lit=(hitHut===i+1&&flash>0);
      // كوخ
      g.fillStyle=lit?'#7a2a1e':'#4a3324';
      if(g.roundRect)g.roundRect(hx-38,VILL-46,76,46,6);else g.rect(hx-38,VILL-46,76,46);
      g.fill();
      g.fillStyle=lit?'#ff8a5c':'#6b4a30';
      g.beginPath();g.moveTo(hx-46,VILL-46);g.lineTo(hx,VILL-84);g.lineTo(hx+46,VILL-46);g.closePath();g.fill();
      // شباك
      g.fillStyle=lit?'#ffd166':'#ffb347';
      g.fillRect(hx-12,VILL-34,24,18);
      g.fillStyle='rgba(0,0,0,.35)';g.fillRect(hx-2,VILL-34,4,18);
    });
    // نخلة
    g.strokeStyle='#3a2a1e';g.lineWidth=7;
    g.beginPath();g.moveTo(600,VILL-10);g.quadraticCurveTo(606,VILL-70,596,VILL-100);g.stroke();
    g.fillStyle='#2f5a3a';
    for(let i=0;i<5;i++){const a=-2.5+i*0.55;
      g.beginPath();g.ellipse(596+Math.cos(a)*22,VILL-104+Math.sin(a)*10,20,7,a,0,TAU);g.fill()}
  };

  const drawShield=()=>{
    const x=shield.x,y=shield.y;
    g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y+16,74,10,0,0,TAU);g.fill();
    const sg=g.createLinearGradient(x-70,0,x+70,0);
    sg.addColorStop(0,'#5b6b7a');sg.addColorStop(.35,'#c8d4de');sg.addColorStop(.62,'#9fb0bd');sg.addColorStop(1,'#4d5b68');
    g.fillStyle=sg;
    if(g.roundRect)g.roundRect(x-72,y-16,144,30,10);else g.rect(x-72,y-16,144,30);
    g.fill();
    g.fillStyle='rgba(255,255,255,.55)';g.fillRect(x-58,y-11,116,5);
    g.fillStyle='#3d4a55';g.fillRect(x-72,y+8,144,5);
    // مسامير
    g.fillStyle='#2f3941';
    for(let i=-2;i<=2;i++){g.beginPath();g.arc(x+i*26,y+1,2.6,0,TAU);g.fill()}
  };

  const drawRock=r=>{
    // ذيل نار
    g.strokeStyle='rgba(255,140,50,.55)';g.lineWidth=7;g.lineCap='round';
    g.beginPath();g.moveTo(r.x,r.y);g.lineTo(r.x-r.vx*0.03,r.y-r.vy*0.03);g.stroke();
    g.strokeStyle='rgba(255,220,120,.35)';g.lineWidth=3;
    g.beginPath();g.moveTo(r.x,r.y);g.lineTo(r.x-r.vx*0.05,r.y-r.vy*0.05);g.stroke();
    const rg=g.createRadialGradient(r.x-3,r.y-4,1,r.x,r.y,r.r);
    rg.addColorStop(0,'#fff3b0');rg.addColorStop(.45,'#ff9a3c');rg.addColorStop(1,'#8a2b12');
    g.fillStyle=rg;g.beginPath();g.arc(r.x,r.y,r.r,0,TAU);g.fill();
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    g.save();
    if(shake>0)g.translate(rr(-3,3)*shake,rr(-3,3)*shake);
    drawSky();drawVolcano();drawVillage();
    for(const r of rocks)drawRock(r);
    drawShield();
    for(const p of sparks){
      g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;
      g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill();g.globalAlpha=1;
    }
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;g.direction='ltr';
      g.font='bold '+p.sz+'px system-ui';g.textAlign='center';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    g.restore();
    if(over){
      g.fillStyle='rgba(0,0,0,.66)';g.fillRect(0,0,W,H);
      g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 42px system-ui';g.fillText(score,CX,300);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('صخرة صدّيتها',CX,338);
      g.fillStyle='#ffffff';g.font='bold 24px system-ui';g.fillText('القرية اتحرقت',CX,396);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,CX,432);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',CX,492);
    }
  };

  /* ---------- منطق ---------- */
  const burst=(x,y,n,col)=>{
    for(let i=0;i<n;i++)sparks.push({x,y,vx:rr(-220,220),vy:rr(-280,-40),r:rr(1.6,4),life:1,
      col:col||(i%2?'#ffd166':'#ff7a3c')});
  };

  const step=(dt)=>{
    if(!loopOn)return;
    if(started&&!over){
      spawnT-=dt;
      if(spawnT<=0){
        spawnT=Math.max(0.34,rate);
        const hx=[110,250,410,540][Math.floor(rr(0,4))]+rr(-30,30);
        const vy=rr(-330,-210),t=(vy+Math.sqrt(vy*vy+2*900*(VILL-CRAT)))/900;
        rocks.push({x:CX+rr(-26,26),y:CRAT-6,vx:(hx-CX)/t,vy,r:rr(11,16),hit:0});
        level=1+Math.floor(score/8);
        rate=Math.max(0.42,1.25-level*0.085);
      }
    }
    for(const r of rocks){
      r.x+=r.vx*dt;r.y+=r.vy*dt;r.vy+=900*dt;
      if(!r.hit&&r.y>SHY-22&&r.y<SHY+22&&Math.abs(r.x-shield.x)<80){
        r.hit=1;score++;burst(r.x,r.y,12);beep(680,.05);
        pops.push({x:r.x,y:r.y-20,txt:'+1',life:1,col:'#8ef0a0',sz:22});
        shake=Math.min(1,shake+.4);upd();
      }
    }
    for(const r of rocks){
      if(!r.hit&&r.y>VILL-58){
        r.hit=1;lives--;hitHut=1+Math.floor(rr(0,4));flash=1;shake=1;
        burst(r.x,r.y,16,'#ff6b3c');beep(140,.14,'square');
        pops.push({x:r.x,y:r.y-30,txt:'آه',life:1,col:'#ff8a80',sz:24});
        if(lives<=0){
          over=true;started=false;
          if(score>best){best=score;store.set('volcanobest',best);newBest=true}
        }
        upd();
      }
    }
    rocks=rocks.filter(r=>!r.hit);
    for(const p of sparks){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=700*dt;p.life-=dt*1.6}
    sparks=sparks.filter(p=>p.life>0);
    for(const p of pops){p.y-=46*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(shake>0)shake=Math.max(0,shake-dt*3.2);
    if(flash>0)flash=Math.max(0,flash-dt*1.6);
    shield.x+=(tgt.x-shield.x)*Math.min(1,16*dt);
    shield.x=Math.max(84,Math.min(W-84,shield.x));
  };

  const pos=e=>{const r2=cv.getBoundingClientRect();return [(e.clientX-r2.left)*W/r2.width,(e.clientY-r2.top)*H/r2.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    started=true;tgt.x=pos(e)[0];
  });
  cv.addEventListener('pointermove',e=>{
    if(e.cancelable)e.preventDefault();
    if(over)return;
    started=true;tgt.x=pos(e)[0];
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__vl={score:()=>score,lives:()=>lives,over:()=>over,rocks:()=>rocks.map(r=>({x:r.x,y:r.y,r:r.r})),
    shield:()=>({x:shield.x}),best:()=>best,level:()=>level,started:()=>started,
    spawnAt:(x,y,vx,vy,r)=>{rocks.push({x,y,vx,vy,r:r||13,hit:0});started=true},
    moveTo:x=>{tgt.x=x;started=true},setShield:x=>{shield.x=x;tgt.x=x},
    reset,render:draw,step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()}};
});
