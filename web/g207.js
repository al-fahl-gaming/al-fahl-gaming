/* ===== حارس المرمى ===== */
add('keeper','حارس المرمى','🛡️','ألعاب سرعة','إنت الحارس — حرّك إيديك والحلاوة ما تدخلش الجون',el=>{
  const W=640,H=620,TAU=6.2831853;
  const GX1=104,GX2=536,GY=140,GLINE=470;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('gkbest',0)||0;
  let saves=0,goals=0,streak=0,state='ready',readyT=0.9,gt=0,loopOn=true,last=Date.now();
  let kx=320,ky=340,tkx=320,tky=340,ball=null,msg='',msgT=0,flash=0,shake=0,netShake=0,resT=0;

  el.innerHTML=`<div class="panel row" style="justify-content:space-around;gap:4px"><span>تصديات <b class="big" id="gks">0</b></span><span>متتالية <b class="gold big" id="gkk">0</b></span><span class="bad">جون <b class="big" id="gkg">0</b></span><span class="gold">الأفضل <b class="big" id="gkb">${best}</b></span></div>
  <div class="row"><canvas id="gkc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0a1a14;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">حرّك صباعك في الجون عشان تلحق الكورة · ٣ جوه وتخلص</div>`;
  const cv=$('#gkc'),g=cv.getContext('2d');

  const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
  (()=>{const b=bgc.getContext('2d');
    const sky=b.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#071a14');sky.addColorStop(.45,'#0d2b22');sky.addColorStop(1,'#123a2c');
    b.fillStyle=sky;b.fillRect(0,0,W,H);
    // كشافات
    for(const fx of [70,W-70]){
      const rg=b.createRadialGradient(fx,40,8,fx,40,300);rg.addColorStop(0,'rgba(255,255,220,.28)');rg.addColorStop(1,'rgba(255,255,220,0)');
      b.fillStyle=rg;b.fillRect(0,0,W,H);
      b.fillStyle='#1b3b30';b.fillRect(fx-26,0,52,30);
      b.fillStyle='#e8f5d8';for(let i=0;i<3;i++)b.fillRect(fx-20+i*14,6,10,16);
    }
    // جمهور
    b.fillStyle='#08160f';b.fillRect(0,60,W,120);
    for(let i=0;i<340;i++){const x=rr(0,W),y=rr(66,176);b.fillStyle='hsl('+rr(0,360).toFixed(0)+',45%,'+rr(28,52).toFixed(0)+'%)';b.beginPath();b.arc(x,y,rr(2,4),0,TAU);b.fill()}
    b.fillStyle='rgba(0,0,0,.35)';b.fillRect(0,60,W,10);
    // نجيلة
    const gr=b.createLinearGradient(0,GLINE,0,H);gr.addColorStop(0,'#2f7d3f');gr.addColorStop(1,'#1d5c2c');
    b.fillStyle=gr;b.fillRect(0,GLINE,W,H-GLINE);
    for(let i=0;i<9;i++){if(i%2)continue;b.fillStyle='rgba(255,255,255,.045)';b.fillRect(0,GLINE+i*18,W,18)}
    b.strokeStyle='rgba(255,255,255,.65)';b.lineWidth=4;
    b.beginPath();b.moveTo(GX1,GLINE);b.lineTo(GX2,GLINE);b.stroke();
    b.beginPath();b.arc(320,GLINE,86,Math.PI,0);b.stroke();
  })();

  const upd=()=>{const a=$('#gks',el);if(a)a.textContent=saves;const b=$('#gkk',el);if(b)b.textContent=streak;const c=$('#gkg',el);if(c)c.textContent=goals;const d=$('#gkb',el);if(d)d.textContent=best};

  const pill=(x,y,txt,col,bg,size)=>{
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    g.font='bold '+(size||28)+'px system-ui,-apple-system,sans-serif';
    const tw=g.measureText(txt).width,pw=tw+44,ph=(size||28)*1.7;
    g.fillStyle=bg;g.beginPath();
    if(g.roundRect)g.roundRect(x-pw/2,y-ph/2,pw,ph,ph/2);else g.rect(x-pw/2,y-ph/2,pw,ph);
    g.fill();g.fillStyle=col;g.fillText(txt,x,y+2);
  };

  const net=(sh)=>{
    g.save();g.translate(sh,0);
    g.strokeStyle='rgba(220,240,255,.22)';g.lineWidth=1.6;
    for(let x=GX1;x<=GX2;x+=26){g.beginPath();g.moveTo(x,GY);g.lineTo(x+6,GLINE);g.stroke()}
    for(let y=GY;y<=GLINE;y+=26){g.beginPath();g.moveTo(GX1,y);g.lineTo(GX2,y);g.stroke()}
    g.restore();
  };

  const post=(x,y1,y2)=>{
    const lg=g.createLinearGradient(x-8,0,x+8,0);lg.addColorStop(0,'#e8f2f7');lg.addColorStop(.5,'#ffffff');lg.addColorStop(1,'#b9c9d3');
    g.fillStyle=lg;g.fillRect(x-7,y1,14,y2-y1);
  };

  const keeper=(x,y)=>{
    const lean=Math.max(-1,Math.min(1,(x-320)/220));
    g.save();g.translate(x,y);g.scale(1.3,1.3);
    g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(0,52,42,11,0,0,TAU);g.fill();
    g.rotate(lean*0.14);
    // دراعات
    g.strokeStyle='#f2b25c';g.lineWidth=15;g.lineCap='round';
    g.beginPath();g.moveTo(-16,4);g.lineTo(-40,-6);g.stroke();
    g.beginPath();g.moveTo(16,4);g.lineTo(40,-6);g.stroke();
    // جوانتي
    for(const sx of [-1,1]){
      g.fillStyle='#e8f0f4';g.beginPath();g.arc(sx*46,-8,12,0,TAU);g.fill();
      g.fillStyle='#2f6df6';g.beginPath();g.arc(sx*46,-8,8,0,TAU);g.fill();
    }
    // قميص
    const jg=g.createLinearGradient(0,-14,0,34);jg.addColorStop(0,'#ffd24a');jg.addColorStop(1,'#e2a020');
    g.fillStyle=jg;g.beginPath();
    if(g.roundRect)g.roundRect(-24,-14,48,50,12);else g.rect(-24,-14,48,50);
    g.fill();
    g.fillStyle='#1b3a2a';g.font='bold 22px system-ui';g.textAlign='center';g.textBaseline='middle';
    g.fillText('1',0,10);
    // شورت
    g.fillStyle='#20364f';g.beginPath();
    if(g.roundRect)g.roundRect(-22,32,44,20,7);else g.rect(-22,32,44,20);
    g.fill();
    // رجلين
    g.fillStyle='#f2b25c';
    for(const sx of [-1,1]){g.beginPath();if(g.roundRect)g.roundRect(sx*12-6,50,12,26,6);else g.rect(sx*12-6,50,12,26);g.fill()}
    // راس
    g.fillStyle='#f7c37a';g.beginPath();g.arc(0,-32,15,0,TAU);g.fill();
    g.fillStyle='#2a1a12';g.beginPath();g.arc(0,-38,15,Math.PI,0);g.fill();
    g.fillStyle='#12202c';g.beginPath();g.arc(-5,-31,2.4,0,TAU);g.arc(5,-31,2.4,0,TAU);g.fill();
    g.restore();
  };

  const drawBall=()=>{
    if(!ball)return;
    const s=ball.s,x=ball.x,y=ball.y;
    g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(x,GLINE+6,s*0.9,s*0.26,0,0,TAU);g.fill();
    const bg2=g.createRadialGradient(x-s*0.35,y-s*0.4,s*0.15,x,y,s);
    bg2.addColorStop(0,'#ffffff');bg2.addColorStop(.7,'#f2f6fa');bg2.addColorStop(1,'#b9c6d2');
    g.fillStyle=bg2;g.beginPath();g.arc(x,y,s,0,TAU);g.fill();
    g.fillStyle='#22303c';
    g.beginPath();g.arc(x,y,s*0.34,0,TAU);g.fill();
    for(let i=0;i<5;i++){const a=i/5*TAU+ball.rot;g.beginPath();g.arc(x+Math.cos(a)*s*0.66,y+Math.sin(a)*s*0.66,s*0.16,0,TAU);g.fill()}
    g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.arc(x-s*0.36,y-s*0.4,s*0.24,0,TAU);g.fill();
  };

  const draw=()=>{
    g.save();
    if(shake>0)g.translate(rr(-1,1)*shake*7,rr(-1,1)*shake*7);
    g.drawImage(bgc,0,0);
    net(netShake>0?Math.sin(gt*40)*netShake*6:0);
    keeper(kx,ky);
    drawBall();
    post(GX1,GY,GLINE);post(GX2,GY,GLINE);
    const cg=g.createLinearGradient(0,GY-7,0,GY+7);cg.addColorStop(0,'#ffffff');cg.addColorStop(1,'#b9c9d3');
    g.fillStyle=cg;g.fillRect(GX1-7,GY-7,GX2-GX1+14,14);
    if(flash>0){g.fillStyle=(state==='goal'?'rgba(255,70,70,':'rgba(255,255,255,')+(flash*0.3).toFixed(3)+')';g.fillRect(0,0,W,H)}
    if(msgT>0&&msg)pill(W/2,90,msg,'#062b1a','rgba(255,255,255,.93)',30);
    if(state==='over'){
      g.fillStyle='rgba(6,14,10,.7)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#fff';g.font='bold 38px system-ui,-apple-system,sans-serif';
      g.fillText('خلصت الماتش',W/2,H/2-70);
      g.fillStyle='#ffe08a';g.font='bold 34px system-ui,-apple-system,sans-serif';
      g.fillText('عملت '+saves+' تصدية',W/2,H/2-8);
      g.fillStyle='#cfd8e6';g.font='bold 24px system-ui,-apple-system,sans-serif';
      g.fillText('أفضل عدد '+best,W/2,H/2+44);
      const tw=g.measureText('العب تاني').width+52;
      g.fillStyle='rgba(255,255,255,.93)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+92,tw,52,26);else g.rect(W/2-tw/2,H/2+92,tw,52);
      g.fill();
      g.fillStyle='#0d2b20';g.font='bold 28px system-ui,-apple-system,sans-serif';
      g.fillText('العب تاني',W/2,H/2+119);
    }
    g.restore();
  };

  const shoot=(tx,ty)=>{
    const hard=Math.min(1,saves/14);
    tx=tx===undefined?rr(GX1+40,GX2-40):tx;
    ty=ty===undefined?rr(GY+50,GLINE-30):ty;
    ball={x0:320+rr(-40,40),y0:H-30,tx:tx,ty:ty,
      cx:320+rr(-120,120),cy:(H-30+ty)/2-rr(0,60),
      t:0,dur:Math.max(0.72,1.18-hard*0.3),s:9,sEnd:34,rot:0,dead:false};
    state='fly';
  };
  const reset=()=>{saves=0;goals=0;streak=0;state='ready';readyT=0.9;ball=null;msg='';msgT=0;kx=320;ky=340;tkx=320;tky=340;upd()};
  const nextShot=()=>{state='ready';readyT=Math.max(0.5,0.95-saves*0.03)};

  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    if(flash>0)flash=Math.max(0,flash-dt*2.2);
    if(shake>0)shake=Math.max(0,shake-dt*2.4);
    if(netShake>0)netShake=Math.max(0,netShake-dt*1.8);
    if(msgT>0)msgT=Math.max(0,msgT-dt);
    kx+=(tkx-kx)*Math.min(1,dt*13);
    ky+=(tky-ky)*Math.min(1,dt*13);
    if(state==='ready'){
      readyT-=dt;
      if(readyT<=0)shoot();
    }else if(state==='fly'&&ball){
      ball.t+=dt/ball.dur;
      const t=Math.min(1,ball.t),u=1-t;
      ball.x=u*u*ball.x0+2*u*t*ball.cx+t*t*ball.tx;
      ball.y=u*u*ball.y0+2*u*t*ball.cy+t*t*ball.ty;
      ball.s=ball.sEnd*(0.35+0.65*t);
      ball.rot+=dt*7;
      if(!ball.dead&&t>0.45){
        const reach=Math.hypot(ball.x-kx,ball.y-ky+6);
        if(reach<ball.s+66){
          ball.dead=true;state='save';resT=0.85;saves++;streak++;if(streak>best){best=streak;store.set('gkbest',best)}
          msg='تصدية!';msgT=0.9;flash=1;beep(820,.1);buzz(20);upd();
        }
      }
      if(!ball.dead&&t>=1){
        ball.dead=true;state='goal';resT=0.9;goals++;streak=0;
        msg='جون!';msgT=0.9;flash=1;shake=1;netShake=1;beep(190,.18);upd();
        if(goals>=3){state='over';if(saves>best){best=saves;store.set('gkbest',best)}upd()}
      }
    }else if(state==='save'||state==='goal'){
      resT-=dt;
      if(resT<=0&&goals<3)nextShot();
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='over'){reset();return}
    const p=pos(e);tkx=Math.max(GX1+34,Math.min(GX2-34,p[0]));tky=Math.max(GY+56,Math.min(GLINE-6,p[1]));
  });
  cv.addEventListener('pointermove',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='over')return;
    const p=pos(e);tkx=Math.max(GX1+34,Math.min(GX2-34,p[0]));tky=Math.max(GY+56,Math.min(GLINE-6,p[1]));
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-last)/1000);last=nn;step(dt);draw()});

  window.__gk={state:()=>state,saves:()=>saves,goals:()=>goals,streak:()=>streak,
    keeper:()=>({x:kx,y:ky}),ball:()=>ball?{x:ball.x,y:ball.y,t:ball.t}:null,
    setK:(x,y)=>{kx=x;ky=y;tkx=x;tky=y},shoot:(x,y)=>{shoot(x,y)},step:(k)=>{for(let i=0;i<(k||1);i++)step(1/60)},
    reset,render:draw,off:()=>{loopOn=false},run:()=>{loopOn=true;last=Date.now()}};
});
