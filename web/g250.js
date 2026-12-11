/* ===== الشراع ===== */
add('sail','الشراع','⛵','ألعاب مهارة','اقلب الشراع ناحية الرياح بسرعة — لو الشراع في الناحية الغلط القارب بيبطّأ',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const HZ=432,BX=200,BY=524;
  let best=store.get('sailbest',0)||0;
  let score=0,left=60,started=false,over=false,level=1,
      speed=0,scroll=0,waveOff=0,
      sailSide=1,windDir=1,windAt=0,windTimer=2.6,windStrength=1,
      combo=0,lastFlip=-9,msg='اقلب الشراع ناحية الرياح',newBest=false,
      wakes=[],pops=[],flash=0,clouds=[],streaks=[],hills=[],t=0,
      clock=Date.now(),loopOn=true,lastUpd=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>مسافة <b class="gold" id="sls" style="font-size:19px">0</b></span>
    <span>الوقت <b id="slt" style="font-size:19px">60</b></span>
    <span>متتالية <b class="gold" id="slc" style="font-size:19px">0</b></span></div>
  <div class="row"><canvas id="slcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0b2a4a;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="slh">اقلب الشراع ناحية الرياح</div>`;
  const cv=$('#slcv',el),g=cv.getContext('2d');

  const upd=()=>{const a=$('#sls',el);if(a)a.textContent=score;
    const b=$('#slt',el);if(b)b.textContent=Math.max(0,Math.ceil(left));
    const c=$('#slc',el);if(c)c.textContent=combo;
    const d=$('#slh',el);if(d)d.textContent=over?'خلص الوقت — دوس تاني':msg};

  const mkCloud=()=>({x:rr(0,W+240),y:rr(124,332),s:rr(.6,1.5),sp:rr(.5,1.2)});
  const mkStreak=()=>({x:rr(0,W),y:rr(90,380),len:rr(26,80),sp:rr(150,320)});
  const reset=()=>{score=0;left=60;started=false;over=false;level=1;speed=0;scroll=0;
    waveOff=0;sailSide=1;windDir=1;windAt=0;windTimer=2.6;windStrength=1;combo=0;
    lastFlip=-9;newBest=false;wakes=[];pops=[];flash=0;t=0;
    msg='اقلب الشراع ناحية الرياح';upd()};

  const flip=()=>{
    if(over)return false;
    if(t-lastFlip<0.16)return false;
    lastFlip=t;
    sailSide*=-1;
    speed=Math.max(0,speed-8);
    if(sailSide===windDir){
      if(t-windAt<0.45){
        combo++;
        speed=Math.min(430,speed+34+combo*5);
        pops.push({x:BX+rr(-30,30),y:BY-210,txt:'ممتاز',life:1,col:'#ffd166',sz:26});
        flash=1;
      }else{
        combo=0;
        speed=Math.min(430,speed+22);
      }
      msg='الشراع مظبوط';
    }else{
      combo=0;
      speed=Math.max(0,speed-14);
      msg='الشراع في الناحية الغلط';
    }
    upd();return true;
  };

  const step=dt=>{
    if(!loopOn)return;
    t+=dt;
    if(started&&!over){
      left-=dt;
      if(left<=0){left=0;over=true;
        if(score>best){best=score;store.set('sailbest',best);newBest=true}
        upd()}
    }
    if(started&&!over){
      windTimer-=dt;
      if(windTimer<=0){
        windDir*=-1;windAt=t;flash=1;
        windStrength=rr(.85,1.4);
        windTimer=Math.max(1.05,2.9-level*.13)+rr(-.2,.35);
      }
      const match=sailSide===windDir;
      if(match)speed+=(150+combo*11)*windStrength*dt;
      else speed-=270*dt;
    }
    speed=Math.max(0,Math.min(430,speed));
    scroll+=speed*dt;
    waveOff+=speed*dt;
    if(started&&!over){
      score=Math.floor(scroll/12);
      level=1+Math.floor(score/220);
    }
    if(t-lastUpd>0.1){lastUpd=t;upd()}
    for(const c of clouds){c.x-=(16+speed*.05*c.sp)*dt;if(c.x<-190){c.x=W+rr(20,240);c.y=rr(124,332);c.s=rr(.6,1.5)}}
    for(const s of streaks){
      s.x+=windDir*s.sp*dt*(.7+windStrength*.6);
      if(s.x<-140)s.x=W+140;
      if(s.x>W+140)s.x=-140;
    }
    if(started&&!over&&speed>70){
      if(Math.random()<dt*26)wakes.push({x:BX-104,y:BY+24,vx:-rr(40,120),vy:rr(-30,10),r:rr(2,6),life:1});
    }
    for(const w of wakes){w.x+=w.vx*dt;w.y+=w.vy*dt;w.life-=dt*1.1}
    wakes=wakes.filter(w=>w.life>0);
    for(const p of pops){p.y-=42*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(flash>0)flash=Math.max(0,flash-dt*2.4);
  };

  const sailPath=(s,belly)=>{
    g.beginPath();
    g.moveTo(BX,BY-198);
    g.quadraticCurveTo(BX+s*(52+belly),BY-124,BX+s*94,BY-36);
    g.quadraticCurveTo(BX+s*26,BY-30,BX,BY-30);
    g.closePath();
  };

  const drawBoat=()=>{
    const match=sailSide===windDir;
    g.fillStyle='rgba(10,30,55,.22)';
    g.beginPath();g.ellipse(BX,BY+34,96,14,0,0,TAU);g.fill();
    // mast
    g.strokeStyle='#8a5a2b';g.lineWidth=6;g.lineCap='round';
    g.beginPath();g.moveTo(BX,BY-4);g.lineTo(BX,BY-206);g.stroke();
    // sail
    const belly=match?16+Math.sin(t*3)*4:Math.sin(t*19)*13;
    const sg=g.createLinearGradient(BX,BY-200,BX+sailSide*96,BY-30);
    sg.addColorStop(0,'#ffffff');sg.addColorStop(.55,'#f3f7ff');sg.addColorStop(1,'#cfd9ee');
    g.save();
    if(!match)g.globalAlpha=.85;
    sailPath(sailSide,belly);
    g.fillStyle=sg;g.fill();
    g.strokeStyle='rgba(120,140,180,.65)';g.lineWidth=2;g.stroke();
    g.restore();
    // seam lines
    g.save();g.globalAlpha=match?.35:.2;g.strokeStyle='#9fb0cd';g.lineWidth=1.6;
    for(let k=1;k<=3;k++){
      g.beginPath();
      g.moveTo(BX,BY-198+ (k*40));
      g.lineTo(BX+sailSide*(30+k*14),BY-60+k*8);
      g.stroke();
    }
    g.restore();
    // boom
    g.strokeStyle='#8a5a2b';g.lineWidth=5;
    g.beginPath();g.moveTo(BX,BY-30);g.lineTo(BX+sailSide*96,BY-32);g.stroke();
    // hint outline on the correct side
    if(!match&&started&&!over){
      g.save();g.setLineDash([9,9]);g.lineDashOffset=-t*30;
      g.strokeStyle='rgba(255,209,102,.95)';g.lineWidth=3.5;
      sailPath(windDir,30);g.stroke();g.restore();
    }
    // flag
    g.fillStyle='#ff5d5d';
    g.beginPath();
    const fw=Math.sin(t*6)*6;
    g.moveTo(BX,BY-206);g.quadraticCurveTo(BX-16,BY-212+fw,BX-34,BY-204);g.lineTo(BX,BY-196);
    g.closePath();g.fill();
    // hull
    g.beginPath();
    g.moveTo(BX-92,BY-16);
    g.quadraticCurveTo(BX-74,BY+30,BX-16,BY+34);
    g.lineTo(BX+22,BY+34);
    g.quadraticCurveTo(BX+78,BY+30,BX+94,BY-16);
    g.closePath();
    const hg=g.createLinearGradient(0,BY-16,0,BY+34);
    hg.addColorStop(0,'#ffffff');hg.addColorStop(.6,'#e9eef8');hg.addColorStop(1,'#b9c4d8');
    g.fillStyle=hg;g.fill();
    g.strokeStyle='#7d8aa3';g.lineWidth=2.5;g.stroke();
    g.beginPath();g.moveTo(BX-92,BY-8);g.quadraticCurveTo(BX,BY+6,BX+94,BY-8);
    g.strokeStyle='#e0453f';g.lineWidth=9;g.stroke();
    g.beginPath();g.moveTo(BX-64,BY+6);g.quadraticCurveTo(BX,BY+18,BX+66,BY+6);
    g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=3;g.stroke();
    // cabin
    g.beginPath();g.roundRect(BX-26,BY-2,52,20,7);
    g.fillStyle='#d7e0ef';g.fill();g.strokeStyle='#8d9ab2';g.lineWidth=2;g.stroke();
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    const sky=g.createLinearGradient(0,0,0,HZ);
    sky.addColorStop(0,'#0f4c81');sky.addColorStop(.55,'#3f8ec4');sky.addColorStop(1,'#a9d6ef');
    g.fillStyle=sky;g.fillRect(0,0,W,HZ);
    // sun
    const sx=W-104,sy=96;
    const sg2=g.createRadialGradient(sx,sy,6,sx,sy,120);
    sg2.addColorStop(0,'rgba(255,246,205,.95)');
    sg2.addColorStop(.25,'rgba(255,232,150,.35)');
    sg2.addColorStop(1,'rgba(255,225,140,0)');
    g.fillStyle=sg2;g.beginPath();g.arc(sx,sy,120,0,TAU);g.fill();
    g.fillStyle='#fff3c4';g.beginPath();g.arc(sx,sy,34,0,TAU);g.fill();
    // clouds
    for(const c of clouds){
      g.save();g.globalAlpha=.85;g.fillStyle='#ffffff';g.translate(c.x,c.y);g.scale(c.s,c.s);
      g.beginPath();g.arc(0,0,26,0,TAU);g.arc(30,6,20,0,TAU);g.arc(-30,7,18,0,TAU);g.arc(8,-14,18,0,TAU);
      g.fill();g.restore();
    }
    // wind streaks
    g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=3;g.lineCap='round';
    for(const s of streaks){
      g.globalAlpha=.25+windStrength*.22;
      g.beginPath();g.moveTo(s.x,s.y);g.lineTo(s.x-windDir*s.len,s.y);g.stroke();
    }
    g.globalAlpha=1;
    // distant hills
    g.fillStyle='rgba(24,70,104,.55)';
    g.beginPath();g.moveTo(0,HZ);
    for(let x=0;x<=W;x+=16){
      g.lineTo(x,HZ-26-Math.sin((x+waveOff*.06)*.011)*18-Math.sin((x+waveOff*.06)*.027)*10);
    }
    g.lineTo(W,HZ);g.closePath();g.fill();
    // sea
    const sea=g.createLinearGradient(0,HZ,0,H);
    sea.addColorStop(0,'#2f7fae');sea.addColorStop(.5,'#1a5a86');sea.addColorStop(1,'#0d3355');
    g.fillStyle=sea;g.fillRect(0,HZ,W,H-HZ);
    for(let b=0;b<7;b++){
      const y0=HZ+8+b*38;
      g.beginPath();g.moveTo(0,y0);
      for(let x=0;x<=W;x+=16){
        g.lineTo(x,y0+Math.sin((x+waveOff*(.35+b*.12))*.021+b*1.3)*4.2);
      }
      g.lineTo(W,H);g.lineTo(0,H);g.closePath();
      g.fillStyle='rgba(255,255,255,'+(.055-b*.006).toFixed(3)+')';g.fill();
    }
    // crests
    g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2.5;
    for(let i=0;i<9;i++){
      const cx=((i*82-waveOff*.55)%760+760)%760-60;
      const cy=HZ+40+((i*53)%190);
      g.beginPath();g.moveTo(cx,cy);
      g.quadraticCurveTo(cx+11,cy-6,cx+22,cy);g.stroke();
    }
    // wakes
    for(const w of wakes){
      g.globalAlpha=Math.max(0,w.life)*.75;g.fillStyle='#eaf6ff';
      g.beginPath();g.arc(w.x,w.y,w.r,0,TAU);g.fill();
    }
    g.globalAlpha=1;
    // distant sailboat on the horizon
    const dbx=W-60-((-waveOff*.10)%900+900)%900;
    if(dbx>-60){
      g.fillStyle='rgba(255,255,255,.55)';
      g.beginPath();g.moveTo(dbx,HZ-2);g.lineTo(dbx,HZ-40);g.lineTo(dbx+26,HZ-2);g.closePath();g.fill();
      g.fillStyle='rgba(20,60,92,.55)';
      g.beginPath();g.moveTo(dbx-14,HZ-1);g.lineTo(dbx+30,HZ-1);g.lineTo(dbx+24,HZ+5);g.lineTo(dbx-8,HZ+5);g.closePath();g.fill();
    }
    // gulls
    g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2.4;g.lineCap='round';
    for(let i=0;i<3;i++){
      const gx=((i*230+t*22)%780)-70;
      const gy=150+i*46+Math.sin(t*1.4+i)*8;
      const f=Math.sin(t*5+i*1.7)*5;
      g.beginPath();g.moveTo(gx-12,gy+f);g.quadraticCurveTo(gx-5,gy-7,gx,gy);g.quadraticCurveTo(gx+5,gy-7,gx+12,gy+f);g.stroke();
    }
    // sea sparkles
    g.fillStyle='rgba(255,255,255,.5)';
    for(let i=0;i<12;i++){
      const sxp=((i*97-waveOff*.4)%720+720)%720-30;
      const syp=HZ+30+((i*67)%220);
      const tw=.35+.35*Math.sin(t*3+i);
      if(tw<=0)continue;
      g.globalAlpha=tw*.55;
      g.beginPath();g.arc(sxp,syp,1.8,0,TAU);g.fill();
    }
    g.globalAlpha=1;
    // boat with bob
    g.save();
    g.translate(0,Math.sin(t*2.1)*3+Math.sin(t*3.4)*1.6);
    g.translate(BX,BY);g.scale(1.24,1.24);g.translate(-BX,-BY);
    drawBoat();
    g.restore();
    // wind arrow
    const ax=W/2,ay=64,al=54+windStrength*34;
    g.fillStyle='rgba(8,26,48,.52)';
    g.beginPath();g.roundRect(ax-118,ay-30,236,60,16);g.fill();
    g.strokeStyle='#ffffff';g.lineWidth=6;g.lineCap='round';
    g.beginPath();g.moveTo(ax-windDir*al/2,ay);g.lineTo(ax+windDir*al/2,ay);g.stroke();
    g.fillStyle='#ffffff';
    g.beginPath();
    g.moveTo(ax+windDir*(al/2+16),ay);
    g.lineTo(ax+windDir*(al/2-8),ay-13);
    g.lineTo(ax+windDir*(al/2-8),ay+13);
    g.closePath();g.fill();
    g.direction='rtl';g.textAlign='center';g.font='bold 17px system-ui';
    g.fillStyle='rgba(255,255,255,.92)';g.fillText('الرياح',ax,ay+42);
    // pops
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;
      g.direction='rtl';g.textAlign='center';g.font='bold '+p.sz+'px system-ui';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    if(flash>0){g.fillStyle='#ffffff';g.globalAlpha=flash*.12;g.fillRect(0,0,W,H);g.globalAlpha=1}
    if(!started&&!over){
      g.fillStyle='rgba(5,20,38,.7)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 36px system-ui';g.fillText('الشراع',W/2,296);
      g.fillStyle='rgba(255,255,255,.88)';g.font='bold 18px system-ui';
      g.fillText('دوس على الشاشة عشان تقلب الشراع',W/2,344);
      g.fillText('خلي الشراع في ناحية الرياح',W/2,374);
      g.fillText('ولو قلبت بسرعة تاخد متتالية',W/2,404);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('دوس عشان تبدأ',W/2,464);
    }
    if(over){
      g.fillStyle='rgba(5,20,38,.82)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 52px system-ui';g.fillText(score,W/2,286);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('متر في ٦٠ ثانية',W/2,326);
      g.fillStyle='#ffffff';g.font='bold 20px system-ui';g.fillText('وصلت مرحلة '+level,W/2,374);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن مسافة ليك':'أحسن مسافة: '+best,W/2,412);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',W/2,472);
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};

  for(let i=0;i<6;i++)clouds.push(mkCloud());
  for(let i=0;i<14;i++)streaks.push(mkStreak());

  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    if(!started){started=true;windAt=t;msg='خلي الشراع ناحية الرياح';upd();return}
    flip();
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__sl={score:()=>score,left:()=>left,over:()=>over,level:()=>level,best:()=>best,
    started:()=>started,speed:()=>speed,sail:()=>sailSide,wind:()=>windDir,combo:()=>combo,
    flip,reset,render:draw,
    setTime:v=>{left=v;started=true;upd()},
    setWind:d=>{windDir=d;windAt=t},
    setSail:d=>{sailSide=d},
    setSpeed:v=>{speed=v},
    forceWind:()=>{windDir*=-1;windAt=t;windTimer=2.6;flash=1},
    step:k=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},on:()=>{loopOn=true;clock=Date.now()}};
});
