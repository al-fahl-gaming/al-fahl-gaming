/* ===== طبيب الأسنان ===== */
add('dentist','طبيب الأسنان','🦷','ألعاب مهارة','نضّف السوسة من الأسنان بالدريل — متلمسش سن سليم',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const NT=8,TW=58;
  const tx=i=>90+i*66;
  const UP_Y=150,DN_Y=380,TH=110;
  let best=store.get('dentbest',0)||0;
  let score=0,left=60,started=false,over=false,level=1,
      cavs=[],cleaned=0,patients=0,resT=0,msg='نضّف السوسة من الأسنان',
      px=-999,py=-999,sparks=[],pops=[],flash=0,flashCol='#ff7a5c',
      t=0,lastUpd=0,newBest=false,clock=Date.now(),loopOn=true;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>مريض سليم <b class="gold" id="dns" style="font-size:19px">0</b></span>
    <span>الوقت <b id="dnt" style="font-size:19px">60</b></span>
    <span>باقي سوسة <b class="gold" id="dnc" style="font-size:19px">0</b></span></div>
  <div class="row"><canvas id="dncv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#1a2436;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="dnh">نضّف السوسة من الأسنان</div>`;
  const cv=$('#dncv',el),g=cv.getContext('2d');

  const remaining=()=>cavs.filter(c=>!c.done).length;
  const upd=()=>{const a=$('#dns',el);if(a)a.textContent=score;
    const b=$('#dnt',el);if(b)b.textContent=Math.max(0,Math.ceil(left));
    const c=$('#dnc',el);if(c)c.textContent=remaining();
    const d=$('#dnh',el);if(d)d.textContent=over?'خلص الوقت — دوس تاني':msg};

  const newPatient=()=>{
    const n=Math.min(9,3+level);
    cavs=[];cleaned=0;resT=0;
    const spots=[];
    for(let i=0;i<n;i++){
      let ti,upper,tries=0,cx,cy;
      do{
        ti=Math.floor(rr(0,NT));upper=Math.random()<.5;
        cx=tx(ti)+rr(-11,11);
        cy=(upper?UP_Y+42:DN_Y+68)+rr(-18,18);
        tries++;
      }while(tries<80&&spots.some(s=>Math.hypot(s.x-cx,s.y-cy)<34));
      spots.push({x:cx,y:cy});
      cavs.push({ti,upper,x:cx,y:cy,hp:2,done:false,ph:rr(0,TAU)});
    }
    msg='نضّف '+n+' سوسة — متلمسش سن سليم';
    upd();
  };

  const reset=()=>{score=0;left=60;started=false;over=false;level=1;patients=0;
    sparks=[];pops=[];flash=0;t=0;newBest=false;px=-999;py=-999;
    newPatient();msg='نضّف السوسة من الأسنان';upd()};

  const tapAt=(x,y)=>{
    if(over)return false;
    if(!started)started=true;
    if(resT>0)return false;
    for(const c of cavs){
      if(c.done)continue;
      if(Math.hypot(c.x-x,c.y-y)<32){
        c.hp--;
        for(let k=0;k<7;k++)sparks.push({x:c.x,y:c.y,vx:rr(-120,120),vy:rr(-120,60),life:1,r:rr(1.5,3.5)});
        if(c.hp<=0){
          c.done=true;cleaned++;
          pops.push({x:c.x,y:c.y-26,txt:'نضيف',life:.9,col:'#8ef0a0',sz:24});
          if(remaining()===0){
            score++;patients++;level++;
            flash=1;flashCol='#8ef0a0';
            pops.push({x:W/2,y:330,txt:'مريض سعيد!',life:1.4,col:'#ffd166',sz:34});
            msg='مريض سعيد — مريض جديد';
            newPatient();
            return true;
          }
          msg='باقي '+remaining()+' سوسة';
        }else{
          msg='كمّل الحفر';
        }
        upd();return true;
      }
    }
    // healthy tooth hit?
    for(let i=0;i<NT;i++){
      const cx=tx(i);
      if(Math.abs(x-cx)<TW/2+4){
        if((y>UP_Y&&y<UP_Y+TH)||(y>DN_Y&&y<DN_Y+TH)){
          left=Math.max(0,left-1);
          flash=1;flashCol='#ff7a5c';
          pops.push({x,y:y-24,txt:'السن سليم!',life:.9,col:'#ff9d7a',sz:24});
          msg='السن ده سليم — متلمسوش (-١ ثانية)';
          upd();return false;
        }
      }
    }
    return false;
  };

  const step=dt=>{
    if(!loopOn)return;
    t+=dt;
    if(started&&!over){
      left-=dt;
      if(left<=0){left=0;over=true;
        if(score>best){best=score;store.set('dentbest',best);newBest=true}
        upd()}
    }
    if(resT>0)resT=Math.max(0,resT-dt);
    for(const s of sparks){s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=220*dt;s.life-=dt*1.6}
    sparks=sparks.filter(s=>s.life>0);
    for(const p of pops){p.y-=36*dt;p.life-=dt*1.15}
    pops=pops.filter(p=>p.life>0);
    if(flash>0)flash=Math.max(0,flash-dt*2);
    if(t-lastUpd>.12){lastUpd=t;upd()}
  };

  const tooth=(i,upper)=>{
    const cx=tx(i);
    const y=upper?UP_Y:DN_Y;
    g.save();
    g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=8;g.shadowOffsetY=4;
    const tg=g.createLinearGradient(0,y,0,y+TH);
    tg.addColorStop(0,'#ffffff');tg.addColorStop(.55,'#f2f5f8');tg.addColorStop(1,'#d9e0e7');
    g.fillStyle=tg;
    g.beginPath();
    if(upper)g.roundRect(cx-TW/2,y,TW,TH,[12,12,24,24]);
    else g.roundRect(cx-TW/2,y,TW,TH,[24,24,12,12]);
    g.fill();
    g.restore();
    g.strokeStyle='rgba(150,165,180,.65)';g.lineWidth=2;
    g.beginPath();
    if(upper)g.roundRect(cx-TW/2,y,TW,TH,[12,12,24,24]);
    else g.roundRect(cx-TW/2,y,TW,TH,[24,24,12,12]);
    g.stroke();
    g.fillStyle='rgba(255,255,255,.7)';
    g.beginPath();
    if(upper)g.roundRect(cx-17,y+10,11,30,5);
    else g.roundRect(cx-17,y+TH-40,11,30,5);
    g.fill();
  };

  const drawCavity=(c)=>{
    const pulse=1+Math.sin(t*4+c.ph)*.06;
    g.fillStyle='#3a2a1c';
    g.beginPath();g.arc(c.x,c.y,13*pulse,0,TAU);g.fill();
    g.fillStyle='#1c1310';
    g.beginPath();g.arc(c.x,c.y,(c.hp>1?9:6)*pulse,0,TAU);g.fill();
    g.fillStyle='rgba(255,255,255,.18)';
    g.beginPath();g.arc(c.x-4,c.y-4,2.6,0,TAU);g.fill();
  };

  const drawFilling=(c)=>{
    g.fillStyle='#cfd8e0';
    g.beginPath();g.arc(c.x,c.y,10,0,TAU);g.fill();
    g.strokeStyle='rgba(140,155,170,.8)';g.lineWidth=2;
    g.beginPath();g.arc(c.x,c.y,10,0,TAU);g.stroke();
    g.fillStyle='rgba(255,255,255,.85)';
    g.beginPath();g.arc(c.x-3,c.y-3,3,0,TAU);g.fill();
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#22304a');bg.addColorStop(1,'#111a29');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    for(let i=0;i<9;i++){
      g.fillStyle=i%2?'rgba(255,255,255,.02)':'rgba(255,255,255,.045)';
      g.fillRect(i*72,0,36,H);
    }
    // mouth
    g.fillStyle='#4e1a20';
    g.beginPath();g.roundRect(34,104,572,476,48);g.fill();
    g.fillStyle='rgba(0,0,0,.16)';
    g.beginPath();g.roundRect(34,104,572,476,48);g.fill();
    g.fillStyle='#7d2b33';
    g.beginPath();g.ellipse(320,506,158,56,0,0,TAU);g.fill();
    g.fillStyle='rgba(255,255,255,.06)';
    g.beginPath();g.ellipse(320,500,120,34,0,0,TAU);g.fill();
    // gums
    g.fillStyle='#e08896';
    g.beginPath();g.roundRect(42,86,556,80,30);g.fill();
    g.beginPath();g.roundRect(42,458,556,80,30);g.fill();
    g.fillStyle='rgba(255,255,255,.14)';
    g.beginPath();g.roundRect(60,96,520,11,6);g.fill();
    g.beginPath();g.roundRect(60,512,520,11,6);g.fill();
    // teeth
    for(let i=0;i<NT;i++){tooth(i,true);tooth(i,false)}
    for(const c of cavs){if(c.done)drawFilling(c);else drawCavity(c)}
    // sparks
    for(const s of sparks){
      g.globalAlpha=Math.max(0,s.life);g.fillStyle='#fff6d0';
      g.beginPath();g.arc(s.x,s.y,s.r,0,TAU);g.fill();
    }
    g.globalAlpha=1;
    // drill cursor
    if(px>-500&&started&&!over){
      g.save();
      g.fillStyle='rgba(180,220,255,.16)';
      g.beginPath();g.arc(px,py,26,0,TAU);g.fill();
      g.strokeStyle='rgba(200,235,255,.9)';g.lineWidth=2.5;
      g.beginPath();g.arc(px,py,26,0,TAU);g.stroke();
      g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=2;
      for(let k=0;k<6;k++){
        const a=t*6+k*Math.PI/3;
        g.beginPath();
        g.moveTo(px+Math.cos(a)*10,py+Math.sin(a)*10);
        g.lineTo(px+Math.cos(a)*19,py+Math.sin(a)*19);
        g.stroke();
      }
      g.restore();
    }
    // pops
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;
      g.direction='rtl';g.textAlign='center';g.font='bold '+p.sz+'px system-ui';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    if(flash>0){g.fillStyle=flashCol;g.globalAlpha=flash*.11;g.fillRect(0,0,W,H);g.globalAlpha=1}
    if(!started&&!over){
      g.fillStyle='rgba(6,10,18,.78)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 38px system-ui';g.fillText('طبيب الأسنان',W/2,286);
      g.fillStyle='rgba(255,255,255,.9)';g.font='bold 19px system-ui';
      g.fillText('فيه أسنان فيها سوسة (نقط غامقة)',W/2,338);
      g.fillText('حرّك الدريل ودوس على السوسة مرتين',W/2,370);
      g.fillText('لو لمست سن سليم الوقت بينقص',W/2,402);
      g.fillStyle='#ffd166';g.font='bold 23px system-ui';g.fillText('دوس عشان تبدأ',W/2,462);
    }
    if(over){
      g.fillStyle='rgba(6,10,18,.86)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 56px system-ui';g.fillText(score,W/2,296);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('مريض سليم',W/2,338);
      g.fillStyle='#ffffff';g.font='bold 20px system-ui';g.fillText('وصلت مرحلة '+level,W/2,382);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,W/2,420);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',W/2,478);
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    const [x,y]=pos(e);
    px=x;py=y;
    tapAt(x,y);
  });
  cv.addEventListener('pointermove',e=>{
    if(e.cancelable)e.preventDefault();
    if(!started||over)return;
    const [x,y]=pos(e);
    px=x;py=y;
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__dn={score:()=>score,left:()=>left,over:()=>over,best:()=>best,level:()=>level,
    started:()=>started,remaining,msg:()=>msg,cavs:()=>cavs.map(c=>({x:c.x,y:c.y,hp:c.hp,done:c.done})),
    tapAt,reset,render:draw,newPatient,
    toothX:i=>tx(i),upY:UP_Y,dnY:DN_Y,
    setTime:v=>{left=v;started=true;upd()},
    step:k=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},on:()=>{loopOn=true;clock=Date.now()}};
});
