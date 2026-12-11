/* ===== كورة الرأس ===== */
add('headsoccer','كورة الرأس','⚽','ألعاب أركيد','اسحب صباعك على الملعب عشان تحرّك لاعبك، ودوس «اقفز» عشان تنط وتضرب الكورة براسك — أول واحد يجيب ٣ جول يكسب',el=>{
  const W=640,H=660,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const GY=H-100, PR=30, BR=15, POST=46, GOALH=142, GRAV=1500, BGRAV=1250;
  let best=store.get('hswin',0)||0;
  let you={x:150,y:GY-PR,vy:0,onG:true,vx:0,tx:150},
      bot={x:W-150,y:GY-PR,vy:0,onG:true,vx:0},
      ball={x:W/2,y:GY-230,vx:0,vy:0},
      sy=0,sb=0,timeLeft=60,state='play',waitT=0,msg='',msgT=0,
      clock=Date.now(),loopOn=true,shake=0,won=false,parts=[];

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>أنت <b class="gold" id="hsy" style="font-size:19px">0</b></span>
    <span>الوقت <b id="hst" style="font-size:19px">60</b></span>
    <span>الخصم <b class="gold" id="hsb" style="font-size:19px">0</b></span></div>
  <div class="row"><canvas id="hscv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0b1a12;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="row" style="gap:8px"><button class="btn" id="hsj" style="flex:1 1 0;white-space:nowrap">اقفز ⤴</button><button class="btn alt" id="hsr" style="flex:1 1 0;white-space:nowrap">من الأول</button></div>`;
  const cv=$('#hscv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#hsy',el);if(a)a.textContent=sy;
    const b=$('#hsb',el);if(b)b.textContent=sb;
    const c=$('#hst',el);if(c)c.textContent=Math.max(0,Math.ceil(timeLeft));};

  const reset=()=>{you={x:150,y:GY-PR,vy:0,onG:true,vx:0,tx:150};
    bot={x:W-150,y:GY-PR,vy:0,onG:true,vx:0};
    ball={x:W/2,y:GY-230,vx:0,vy:0};
    sy=0;sb=0;timeLeft=60;state='play';waitT=0;msg='';msgT=0;shake=0;won=false;parts=[];upd()};

  const kickoff=(dir)=>{
    ball={x:W/2,y:GY-240,vx:rr(-60,60),vy:0};
    you.x=150;you.y=GY-PR;you.vy=0;you.onG=true;you.tx=150;
    bot.x=W-150;bot.y=GY-PR;bot.vy=0;bot.onG=true;
    state='play';
  };

  const goal=(who)=>{
    if(who==='you'){sy++;msg='جون!';}else{sb++;msg='على هدفك';}
    msgT=1.3;waitT=1.35;state='goal';shake=1;
    for(let i=0;i<26;i++)parts.push({x:ball.x,y:ball.y,vx:rr(-3.4,3.4),vy:rr(-4.4,-.6),r:rr(2,4.4),life:1,
      col:who==='you'?'#8ef0a8':'#ff8a65'});
    beep(who==='you'?880:200,.1);
    if(sy>=3||sb>=3)waitT=1.6;
    upd();
  };

  /* ---------- الرسم ---------- */
  const draw=()=>{
    g.save();
    if(shake>0){g.translate(rr(-4,4)*shake,rr(-4,4)*shake)}
    // سما واستاد
    const sky=g.createLinearGradient(0,0,0,GY);
    sky.addColorStop(0,'#07131f');sky.addColorStop(.55,'#0d2436');sky.addColorStop(1,'#123326');
    g.fillStyle=sky;g.fillRect(-8,-8,W+16,GY+8);
    // مدرجات
    g.fillStyle='#0a1a2a';g.fillRect(0,60,W,150);
    for(let i=0;i<170;i++){
      const x=(i*67)%W, y=70+((i*29)%130);
      g.fillStyle=['#2b3f57','#39536e','#4a6b88','#26384c'][i%4];
      g.beginPath();g.arc(x,y,3.2,0,TAU);g.fill();
    }
    // كشافات
    for(const lx of [90,W-90]){
      g.fillStyle='rgba(255,255,255,.07)';
      g.beginPath();g.moveTo(lx,0);g.lineTo(lx-90,GY);g.lineTo(lx+90,GY);g.closePath();g.fill();
      g.fillStyle='#e9f2ff';g.beginPath();g.arc(lx,18,13,0,TAU);g.fill();
      g.fillStyle='rgba(233,242,255,.35)';g.beginPath();g.arc(lx,18,24,0,TAU);g.fill();
    }
    // نجيلة
    const grass=g.createLinearGradient(0,GY-210,0,GY);
    grass.addColorStop(0,'#1f6b3a');grass.addColorStop(1,'#14512b');
    g.fillStyle=grass;g.fillRect(0,GY-210,W,H-GY+210);
    g.fillStyle='rgba(255,255,255,.035)';
    for(let i=0;i<6;i++)g.fillRect(0,GY-210+i*34,W,17);
    g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=3;
    g.beginPath();g.moveTo(0,GY);g.lineTo(W,GY);g.stroke();
    // منطقة الجزاء
    g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=2;
    g.beginPath();g.arc(W/2,GY,110,Math.PI,0);g.stroke();

    // المرميين
    const drawGoal=(side)=>{
      const x0=side==='l'?POST:W-POST-34;
      g.fillStyle='rgba(255,255,255,.10)';g.fillRect(x0,GY-GOALH,34,GOALH);
      g.strokeStyle='rgba(255,255,255,.30)';g.lineWidth=1;
      for(let y=GY-GOALH;y<GY;y+=11){g.beginPath();g.moveTo(x0,y);g.lineTo(x0+34,y+11);g.stroke();
        g.beginPath();g.moveTo(x0,y+11);g.lineTo(x0+34,y);g.stroke()}
      g.strokeStyle=side==='l'?'#8ef0a8':'#ff8a65';g.lineWidth=6;g.lineCap='round';
      g.beginPath();g.moveTo(side==='l'?POST:W-POST,GY);g.lineTo(side==='l'?POST:W-POST,GY-GOALH);g.stroke();
      g.beginPath();g.moveTo(side==='l'?POST:W-POST,GY-GOALH);g.lineTo(side==='l'?POST+34:W-POST-34,GY-GOALH);g.stroke();
    };
    drawGoal('l');drawGoal('r');

    // اللاعبين
    const drawMan=(p,col,skin,flip)=>{
      g.save();
      g.fillStyle='rgba(0,0,0,.26)';g.beginPath();g.ellipse(p.x,GY+2,PR*0.9,7,0,0,TAU);g.fill();
      // رجلين
      g.strokeStyle='#22303f';g.lineWidth=9;g.lineCap='round';
      g.beginPath();g.moveTo(p.x-8,p.y+16);g.lineTo(p.x-11,p.y+PR-1);g.stroke();
      g.beginPath();g.moveTo(p.x+8,p.y+16);g.lineTo(p.x+11,p.y+PR-1);g.stroke();
      // ايدين
      g.strokeStyle=skin[1];g.lineWidth=7;
      g.beginPath();g.moveTo(p.x-15,p.y+2);g.lineTo(p.x-22,p.y+14);g.stroke();
      g.beginPath();g.moveTo(p.x+15,p.y+2);g.lineTo(p.x+22,p.y+14);g.stroke();
      // جسم
      const jr=g.createLinearGradient(0,p.y-2,0,p.y+20);
      jr.addColorStop(0,col);jr.addColorStop(1,'rgba(0,0,0,.55)');
      g.fillStyle=col;g.beginPath();
      if(g.roundRect)g.roundRect(p.x-16,p.y-2,32,22,7);else g.rect(p.x-16,p.y-2,32,22);
      g.fill();
      g.fillStyle='rgba(255,255,255,.22)';g.fillRect(p.x-16,p.y+2,32,4);
      // راس
      const hy=p.y-20;
      const gr=g.createRadialGradient(p.x-7,hy-8,3,p.x,hy,PR);
      gr.addColorStop(0,skin[0]);gr.addColorStop(1,skin[1]);
      g.fillStyle=gr;g.beginPath();g.arc(p.x,hy,PR-3,0,TAU);g.fill();
      // شعر
      g.fillStyle=skin[2];g.beginPath();g.arc(p.x,hy-3,PR-5,Math.PI*1.04,Math.PI*1.96);g.fill();
      g.fillRect(p.x-PR+4,hy-8,10,7);
      // عين
      g.fillStyle='#fff';g.beginPath();g.arc(p.x+flip*9,hy+1,5.6,0,TAU);g.fill();
      g.fillStyle='#1b2430';g.beginPath();g.arc(p.x+flip*10.5,hy+1,2.7,0,TAU);g.fill();
      // بوز
      g.strokeStyle='rgba(0,0,0,.38)';g.lineWidth=2;
      g.beginPath();g.arc(p.x+flip*4,hy+11,5.5,0,Math.PI);g.stroke();
      g.restore();
    };
    drawMan(you,'#2f7fd6',['#ffd9b0','#e8b98a','#3a2a1d'],1);
    drawMan(bot,'#d64545',['#f7c9a3','#d99b76','#241a12'],-1);

    // الكورة
    g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(ball.x,GY+2,BR*0.9,5,0,0,TAU);g.fill();
    const bg=g.createRadialGradient(ball.x-5,ball.y-6,2,ball.x,ball.y,BR+2);
    bg.addColorStop(0,'#ffffff');bg.addColorStop(1,'#cfd6e2');
    g.fillStyle=bg;g.beginPath();g.arc(ball.x,ball.y,BR,0,TAU);g.fill();
    g.fillStyle='#222a36';
    g.beginPath();g.arc(ball.x,ball.y,BR*0.34,0,TAU);g.fill();
    for(let i=0;i<5;i++){const a=i*TAU/5-0.4;
      g.beginPath();g.arc(ball.x+Math.cos(a)*BR*0.68,ball.y+Math.sin(a)*BR*0.68,BR*0.19,0,TAU);g.fill()}
    g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1.5;g.beginPath();g.arc(ball.x,ball.y,BR,0,TAU);g.stroke();

    // شرارات
    for(const p of parts){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;
      g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()}
    g.globalAlpha=1;

    // رسايل
    if(msgT>0){
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.globalAlpha=Math.min(1,msgT*2);
      g.fillStyle='rgba(0,0,0,.45)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-150,H/2-52,300,104,22);else g.rect(W/2-150,H/2-52,300,104);
      g.fill();
      g.fillStyle=sy>sb?'#8ef0a8':sb>sy?'#ff8a65':'#ffd166';
      g.font='bold 46px system-ui,-apple-system,sans-serif';g.fillText(msg,W/2,H/2);
      g.globalAlpha=1;
    }
    g.restore();

    if(state==='over'){
      g.fillStyle='rgba(6,10,16,.78)';g.fillRect(0,0,W,H);
      g.fillStyle='rgba(16,28,24,.97)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-186,H/2-168,372,336,26);else g.rect(W/2-186,H/2-168,372,336);
      g.fill();
      g.strokeStyle='rgba(142,240,168,.35)';g.lineWidth=2;g.stroke();
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#fff';g.font='bold 32px system-ui,-apple-system,sans-serif';
      g.fillText(won?'كسبت الماتش':sy===sb?'تعادل':'خسرت الماتش',W/2,H/2-108);
      g.fillStyle='#ffd166';g.font='bold 42px system-ui,-apple-system,sans-serif';
      g.fillText('أنت '+sy+' - '+sb+' الخصم',W/2,H/2-40);
      g.fillStyle='#cfd8e6';g.font='bold 19px system-ui,-apple-system,sans-serif';
      g.fillText('أول واحد يوصل ٣ جول',W/2,H/2+10);
      g.fillStyle='#8ef0a8';
      g.fillText('كسبت قبل كده '+best+' مرة',W/2,H/2+44);
      const tw=g.measureText('تاني').width+58;
      g.fillStyle='rgba(255,255,255,.94)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+78,tw,52,26);else g.rect(W/2-tw/2,H/2+78,tw,52);
      g.fill();
      g.fillStyle='#10241a';g.font='bold 28px system-ui,-apple-system,sans-serif';g.fillText('تاني',W/2,H/2+105);
    }
  };

  /* ---------- المنطق ---------- */
  const jump=()=>{if(state!=='play')return;
    if(you.onG){you.vy=-700;you.onG=false;beep(420,.05)}};

  const step=(dt)=>{
    if(!loopOn)return;
    for(const p of parts){p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=0.18*dt*60;p.life-=dt*1.1}
    parts=parts.filter(p=>p.life>0);
    if(msgT>0)msgT=Math.max(0,msgT-dt);
    if(shake>0)shake=Math.max(0,shake-dt*3);

    if(state==='goal'){
      waitT-=dt;
      if(waitT<=0){
        if(sy>=3||sb>=3){
          state='over';won=sy>sb;
          if(won){best++;store.set('hswin',best)}
          upd();
        }else kickoff();
      }
      return;
    }
    if(state==='over')return;

    timeLeft-=dt;
    if(timeLeft<=0){timeLeft=0;state='over';won=sy>sb;
      if(won){best++;store.set('hswin',best)}upd();return}

    // اللاعب
    const px0=you.x;
    const d=you.tx-you.x;
    you.x+=Math.max(-620*dt,Math.min(620*dt,d));
    you.x=Math.max(POST+PR,Math.min(W-POST-PR,you.x));
    you.vx=(you.x-px0)/Math.max(dt,1e-4);
    you.vy+=GRAV*dt;you.y+=you.vy*dt;
    if(you.y>=GY-PR){you.y=GY-PR;you.vy=0;you.onG=true}

    // البوت
    const target=ball.x+(ball.x>W/2?-34:34);
    const bd=target-bot.x;
    bot.x+=Math.max(-270*dt,Math.min(270*dt,bd));
    bot.x=Math.max(POST+PR,Math.min(W-POST-PR,bot.x));
    bot.vy+=GRAV*dt;bot.y+=bot.vy*dt;
    if(bot.y>=GY-PR){bot.y=GY-PR;bot.vy=0;bot.onG=true}
    if(bot.onG&&ball.y<GY-210&&Math.abs(ball.x-bot.x)<70&&ball.vy>0){bot.vy=-660;bot.onG=false}

    // الكورة
    ball.vy+=BGRAV*dt;
    ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;

    // جول
    if(ball.y>GY-GOALH){
      if(ball.x<POST-2){goal('bot');return}
      if(ball.x>W-POST+2){goal('you');return}
    }
    // ارتدادات
    if(ball.y>GY-BR){ball.y=GY-BR;ball.vy=-Math.abs(ball.vy)*0.72;ball.vx*=0.99;
      if(Math.abs(ball.vy)<40)ball.vy=0}
    if(ball.y<BR){ball.y=BR;ball.vy=Math.abs(ball.vy)*0.62}
    if(ball.x<BR){ball.x=BR;ball.vx=Math.abs(ball.vx)*0.86}
    if(ball.x>W-BR){ball.x=W-BR;ball.vx=-Math.abs(ball.vx)*0.86}

    // تصادم مع اللاعبين
    const hit=(p,dir)=>{
      const dx=ball.x-p.x,dy=ball.y-(p.y-20),dd=Math.hypot(dx,dy);
      if(dd<PR+BR&&dd>0.01){
        const nx=dx/dd,ny=dy/dd;
        ball.x=p.x+nx*(PR+BR);ball.y=(p.y-20)+ny*(PR+BR);
        const sp=Math.max(360,Math.hypot(ball.vx,ball.vy));
        ball.vx=nx*sp*0.55+dir*Math.max(120,Math.abs(p.vx||0)*0.55);
        ball.vy=ny*sp*0.5-300;
        beep(660,.05);
      }
    };
    hit(you,1);hit(bot,-1);

    // لو الكورة وقفت في النص
    if(Math.abs(ball.vx)<12&&Math.abs(ball.vy)<12&&ball.y>GY-BR-2&&Math.abs(ball.x-W/2)>200)ball.vx=ball.x<W/2?60:-60;

    upd();
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return (e.clientX-r.left)*W/r.width};
  cv.addEventListener('pointerdown',e=>{if(e.cancelable)e.preventDefault();you.tx=Math.max(POST+PR,Math.min(W-POST-PR,pos(e)))});
  cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')you.tx=Math.max(POST+PR,Math.min(W-POST-PR,pos(e)))});
  const jb=$('#hsj',el);if(jb)jb.addEventListener('click',()=>jump());
  const rb=$('#hsr',el);if(rb)rb.addEventListener('click',()=>reset());

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__hs={state:()=>state,you:()=>({x:you.x,y:you.y,onG:you.onG}),bot:()=>({x:bot.x,y:bot.y}),
    ball:()=>({x:ball.x,y:ball.y,vx:ball.vx,vy:ball.vy}),score:()=>({y:sy,b:sb}),time:()=>timeLeft,best:()=>best,
    jump,moveTo:(x)=>{you.tx=x},setBall:(x,y,vx,vy)=>{ball={x,y,vx,vy}},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    reset,render:draw,off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()}};
});
