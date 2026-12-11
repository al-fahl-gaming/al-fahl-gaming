/* ===== كرة الطائرة ===== */
add('volley','كرة الطائرة','🏐','ألعاب أركيد','ماتش كرة طائرة على الرمل ضد البوت: دوس عشان تنط وتضرب الكورة، أول واحد يوصل ٧ نقط يكسب',el=>{
  const ok=alive();
  const W=640,H=600,GY=506,NETX=320,NETTOP=346,R=18,S=1.42;
  const G=0.44,JUMP=-9.6,BOUNCE=0.56;
  let bx,by,bvx,bvy,px,py,pvy,pOn,handx,handy,botx,boty,botvy,botOn,bshadow;
  let you,bot,state,msg,msgT,over,serveT,server,hitT,winner;
  let best=store.get('volleywins',0)||0;
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">إنت <b class="gold" id="vy" style="font-size:18px">0</b></span><span style="white-space:nowrap">البوت <b id="vb" style="font-size:18px">0</b></span><span style="white-space:nowrap">ماتشات مكسوبة <b class="gold" id="vw" style="font-size:17px">${best}</b></span></div><canvas id="vc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas><div class="panel" id="vh" style="text-align:center;font-size:14px;margin-top:8px">دوس على الشاشة عشان تنط وتضرب الكورة</div><div id="vend" style="display:none"></div>`;
  const cv=$('#vc'),g=cv.getContext('2d');
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const hud=()=>{
    const a=$('#vy');if(a)a.textContent=you;
    const b=$('#vb');if(b)b.textContent=bot;
    const c=$('#vw');if(c)c.textContent=best;
  };
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const sky=b.createLinearGradient(0,0,0,GY-90);
    sky.addColorStop(0,'#2f8fd6');sky.addColorStop(.55,'#7ec8ee');sky.addColorStop(1,'#ffd9a8');
    b.fillStyle=sky;b.fillRect(0,0,W,GY-90);
    /* sun */
    b.fillStyle='rgba(255,240,170,.85)';b.beginPath();b.arc(520,96,38,0,7);b.fill();
    b.fillStyle='rgba(255,240,170,.18)';b.beginPath();b.arc(520,96,76,0,7);b.fill();
    /* clouds */
    b.fillStyle='rgba(255,255,255,.75)';
    [[90,86,52],[190,66,34],[400,120,40]].forEach(c=>{
      b.beginPath();b.arc(c[0],c[1],c[2],0,7);b.arc(c[0]+c[2]*0.9,c[1]+6,c[2]*0.7,0,7);b.arc(c[0]-c[2]*0.9,c[1]+8,c[2]*0.6,0,7);b.fill();
    });
    /* sea */
    const sea=b.createLinearGradient(0,GY-120,0,GY-86);
    sea.addColorStop(0,'#1f7fa8');sea.addColorStop(1,'#43b6d6');
    b.fillStyle=sea;b.fillRect(0,GY-120,W,36);
    b.strokeStyle='rgba(255,255,255,.5)';b.lineWidth=2;
    for(let i=0;i<14;i++){const y=GY-116+i*2.6;b.beginPath();b.moveTo((i*53)%W,y);b.lineTo((i*53)%W+34,y);b.stroke();}
    /* sand */
    const sand=b.createLinearGradient(0,GY-90,0,H);
    sand.addColorStop(0,'#f2d6a2');sand.addColorStop(.35,'#e8c48b');sand.addColorStop(1,'#c99f66');
    b.fillStyle=sand;b.fillRect(0,GY-90,W,H-(GY-90));
    for(let i=0;i<900;i++){
      const x=Math.random()*W,y=GY-88+Math.random()*(H-(GY-88));
      b.fillStyle=Math.random()<0.5?'rgba(255,255,255,.14)':'rgba(120,85,45,.13)';
      b.fillRect(x,y,2,2);
    }
    b.strokeStyle='rgba(160,115,60,.35)';b.lineWidth=2;
    b.beginPath();b.moveTo(0,GY+18);b.lineTo(W,GY+18);b.stroke();
    /* net */
    b.fillStyle='#cfd6dd';b.fillRect(NETX-6,NETTOP-20,5,GY-NETTOP+34);
    b.fillStyle='#e9eef3';b.fillRect(NETX-6,NETTOP-20,2,GY-NETTOP+34);
    b.fillStyle='#d8dde3';b.beginPath();b.ellipse(NETX-3.5,GY+14,12,5,0,0,7);b.fill();
    const nx0=NETX-9,nw=18;
    b.fillStyle='rgba(255,255,255,.16)';b.fillRect(nx0,NETTOP,nw,GY-NETTOP+12);
    b.strokeStyle='rgba(255,255,255,.8)';b.lineWidth=1;
    for(let y=NETTOP+6;y<=GY+8;y+=7){b.beginPath();b.moveTo(nx0,y);b.lineTo(nx0+nw,y);b.stroke();}
    for(let x=nx0+3;x<=nx0+nw;x+=7){b.beginPath();b.moveTo(x,NETTOP);b.lineTo(x,GY+8);b.stroke();}
    b.fillStyle='#fff';b.fillRect(nx0,NETTOP-7,nw,8);
    b.fillStyle='rgba(255,255,255,.6)';b.fillRect(nx0,NETTOP-7,nw,3);
  })();
  const person=(x,y,vy,col,skin,cap,flip)=>{
    const s=flip?-1:1;
    /* shadow */
    g.fillStyle='rgba(90,60,30,.22)';
    g.beginPath();g.ellipse(x,GY+8,26-Math.min(14,Math.abs(vy)),8,0,0,7);g.fill();
    g.save();g.translate(x,y);g.scale(S,S);
    /* legs */
    g.strokeStyle=col;g.lineWidth=7;g.lineCap='round';
    g.beginPath();g.moveTo(-4,-30);g.lineTo(-11,-2);g.moveTo(4,-30);g.lineTo(11,-2);g.stroke();
    /* body */
    g.fillStyle=col;rr(g,-11,-58,22,32,7);g.fill();
    /* arms up */
    g.strokeStyle=skin;g.lineWidth=6;
    g.beginPath();g.moveTo(-9,-52);g.lineTo(-17*s,-72);g.moveTo(9,-52);g.lineTo(17*s,-72);g.stroke();
    /* head */
    g.fillStyle=skin;g.beginPath();g.arc(0,-68,10,0,7);g.fill();
    /* cap */
    g.fillStyle=cap;g.beginPath();g.arc(0,-71,10.5,Math.PI,0);g.fill();g.fillRect(-10.5,-72,21,3.4);
    g.fillRect(s>0?0:-14,-70,14,3);
    g.restore();
  };
  const drawBall=()=>{
    /* shadow on sand */
    const t=Math.max(0,Math.min(1,(GY-by)/(GY-120)));
    g.fillStyle='rgba(90,60,30,'+(0.10+0.22*t)+')';
    g.beginPath();g.ellipse(bx,GY+6,R*(0.7+0.5*t),R*0.38*(0.7+0.5*t),0,0,7);g.fill();
    const gr=g.createRadialGradient(bx-R*0.35,by-R*0.4,R*0.2,bx,by,R*1.15);
    gr.addColorStop(0,'#fffdf2');gr.addColorStop(.45,'#ffe066');gr.addColorStop(1,'#e0a800');
    g.fillStyle=gr;g.beginPath();g.arc(bx,by,R,0,7);g.fill();
    g.strokeStyle='rgba(150,100,0,.55)';g.lineWidth=1.6;
    g.beginPath();g.arc(bx,by,R*0.62,-1.1,1.1);g.stroke();
    g.beginPath();g.arc(bx,by,R*0.62,Math.PI-1.1,Math.PI+1.1);g.stroke();
    g.beginPath();g.moveTo(bx-R,by);g.lineTo(bx+R,by);g.stroke();
    g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(bx-R*0.32,by-R*0.36,R*0.22,0,7);g.fill();
  };
  const paint=()=>{
    g.clearRect(0,0,W,H);
    g.drawImage(bg,0,0);
    person(px,py,pvy,'#e8402a','#f0c39a','#1b3a6b',false);
    person(botx,boty,botvy,'#2a7de8','#e8b78e','#c62828',true);
    drawBall();
    if(msgT>0){
      g.globalAlpha=Math.min(1,msgT/14);
      g.font='bold 40px system-ui,sans-serif';g.textAlign='center';g.direction='rtl';
      g.fillStyle='rgba(0,0,0,.35)';g.fillText(msg,W/2+2,H/2+2);
      g.fillStyle='#fff';g.fillText(msg,W/2,H/2);
      g.direction='ltr';g.globalAlpha=1;
    }
    if(over){g.fillStyle='rgba(4,10,18,.45)';g.fillRect(0,0,W,H);}
  };
  const handPos=()=>({x:px+17*S,y:py-72*S});
  const handPosBot=()=>({x:botx-17*S,y:boty-72*S});
  const jump=()=>{
    if(over||state!=='play')return;
    if(pOn){pvy=JUMP;pOn=false;beep(520,.05);}
  };
  const reset=(srv)=>{
    server=srv;
    bx=srv==='you'?px:botx;
    by=300;bvx=0;bvy=0;
    state='play';serveT=0;
    msgT=0;
  };
  const point=(who)=>{
    if(who==='you'){you++;msg='نقطة ليك!';beep(880,.1);later(90,()=>beep(1100,.1));}
    else{bot++;msg='نقطة للبوت';beep(240,.14);}
    hud();msgT=70;
    state='wait';serveT=52;
    if(you>=7||bot>=7){over=true;winner=you>=7?'you':'bot';state='over';later(600,end);}
    else later(52*16,()=>reset(who));
  };
  const end=()=>{
    if(you>=7){best++;store.set('volleywins',best)}
    const hh=$('#vh');if(hh)hh.style.display='none';
    hud();
    const p=$('#vend');
    if(p){
      p.style.display='block';p.className='panel';
      p.innerHTML='<div style="text-align:center;font-size:19px;font-weight:800">'+(winner==='you'?'كسبت الماتش!':'البوت كسب الماتش')+'</div><div dir="ltr" style="text-align:center;font-size:32px;font-weight:900;color:#ffd54a">'+you+' - '+bot+'</div><div style="text-align:center;font-size:14px;opacity:.85;margin-bottom:8px">ماتشات مكسوبة: '+best+'</div><button class="btn" id="vrep" style="margin-top:8px">العب تاني</button>';
      const b=$('#vrep');if(b)b.onclick=()=>openGame('volley');
    }
  };
  const tick=()=>{
    if(state==='play'||state==='wait'){
      /* player physics */
      if(!pOn){pvy+=G;py+=pvy;if(py>=GY){py=GY;pvy=0;pOn=true;}}
      if(!botOn){botvy+=G;boty+=botvy;if(boty>=GY){boty=GY;botvy=0;botOn=true;}}
      if(state==='play'){
        /* ball physics */
        bvy+=G*0.72;
        bx+=bvx;by+=bvy;
        /* net */
        if(bx>NETX-9&&bx<NETX+9&&by>NETTOP-8&&bvx!==0){
          bx=bx<NETX?NETX-9:NETX+9;bvx*=-0.55;bvy*=0.7;beep(300,.05);
        }
        /* player hit */
        const hp=handPos();
        if(Math.hypot(bx-hp.x,by-hp.y)<64&&bvy>-2.5&&bvx<=0.2){
          bvx=6.2+Math.max(0,(bx-hp.x))*0.02;bvy=-11.2;
          beep(700,.06);later(60,()=>beep(940,.06));
          hitT=12;
        }
        /* bot hit */
        const hb=handPosBot();
        if(Math.hypot(bx-hb.x,by-hb.y)<70&&bvy>-2.5&&bvx>=-0.2){
          if(Math.random()<0.86){
            bvx=-5.6-Math.random()*1.8;bvy=-10.2-Math.random()*2;
            beep(620,.06);
          }
        }
        /* bot movement: chase the predicted landing spot */
        if(bx>NETX&&bvy>0){
          const target=Math.max(NETX+44,Math.min(W-44,bx+bvx*7));
          if(botx<target-4)botx+=3.0;else if(botx>target+4)botx-=3.0;
          if(botx<NETX+44)botx=NETX+44;
          if(botx>W-44)botx=W-44;
          if(botOn&&by>GY-250&&by<GY-70&&Math.abs(bx-botx)<64){botvy=JUMP-1.2;botOn=false;}
        }else if(bx<NETX&&state==='play'){
          if(botx>NETX+150)botx-=1.2;
        }
        /* scoring */
        if(by>GY-R){
          if(bx<NETX)point('bot');else point('you');
        }else if(bx<-10||bx>W+10){
          if(bx<0)point('bot');else point('you');
        }
        /* serve drop */
        if(by>GY-R*3&&state==='play'){}
      }
      if(state==='wait'){
        if(serveT>0)serveT--;
      }
    }
    if(msgT>0)msgT--;
    if(hitT>0)hitT--;
    paint();
  };
  cv.addEventListener('pointerdown',e=>{jump();if(e&&e.preventDefault)e.preventDefault();});
  cv.addEventListener('click',()=>{if(over)openGame('volley');});
  window.__volley=()=>({you:()=>you,bot:()=>bot,ball:()=>({x:bx,y:by,vx:bvx,vy:bvy}),player:()=>({x:px,y:py,on:pOn}),botp:()=>({x:botx,y:boty,on:botOn}),jump,state:()=>state,over:()=>over,
    setBall:o=>{if(o.x!=null)bx=o.x;if(o.y!=null)by=o.y;if(o.vx!=null)bvx=o.vx;if(o.vy!=null)bvy=o.vy;},
    setPlayer:o=>{if(o.x!=null)px=o.x;if(o.y!=null)py=o.y;if(o.on!=null)pOn=o.on;if(o.vy!=null)pvy=o.vy;},
    setBot:o=>{if(o.x!=null)botx=o.x;if(o.y!=null)boty=o.y;if(o.on!=null)botOn=o.on},
    setScore:(a,b)=>{you=a;bot=b;hud()},frame:tick,G:()=>G});
  const init=()=>{
    you=0;bot=0;over=false;winner=null;msgT=0;hitT=0;
    px=150;py=GY;pvy=0;pOn=true;
    botx=470;boty=GY;botvy=0;botOn=true;
    bx=px;by=300;bvx=0;bvy=0;
    state='play';serveT=0;server='you';
    hud();paint();
    every(16,tick);
  };
  init();
});
