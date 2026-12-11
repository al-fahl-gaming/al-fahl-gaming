/* ===== بين بول ===== */
add('pinball','بين بول','🕹️','ألعاب أركيد','طاولة بين بول: دوس على نص الشاشة الشمال أو اليمين عشان تحرك الدفّاعات وتضرب الكورة على الدبابيس',el=>{
  const ok=alive();
  const W=640,H=700,R=12;
  const LX=46,RX=594,TOP=110,BOT=700;
  let best=store.get('pinbest',0)||0;
  let bx,by,bvx,bvy,balls,score,over,live,lT,rT,la,ra,flash=[],pops=[],hits;
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">نقاط <b class="gold" id="ps" style="font-size:17px">0</b></span><span style="white-space:nowrap">كور <b id="pb" style="font-size:17px">3</b></span><span style="white-space:nowrap">أحسن <b class="gold" id="ph" style="font-size:17px">${best||0}</b></span></div><canvas id="pc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div class="panel" id="pp" style="text-align:center;font-size:14px;margin-top:8px">الشمال = الدفّاعة الشمال · اليمين = الدفّاعة اليمين</div><div id="pend" style="display:none"></div>`;
  const cv=$('#pc'),g=cv.getContext('2d');
  const hud=()=>{
    const a=$('#ps');if(a)a.textContent=score;
    const b=$('#pb');if(b)b.textContent=balls;
    const c=$('#ph');if(c)c.textContent=best||0;
  };
  const BUMP=[{x:200,y:250,r:36},{x:440,y:250,r:36},{x:320,y:350,r:32},{x:150,y:400,r:26},{x:490,y:400,r:26},{x:252,y:480,r:22},{x:388,y:480,r:22}];
  const SLING=[{a:[92,470],b:[150,560]},{a:[548,470],b:[490,560]}];
  const LP={x:214,y:608},RP={x:426,y:608},FL=100;
  const REST_L=0.62,ACT_L=-0.5,REST_R=Math.PI-0.62,ACT_R=Math.PI+0.5;
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#132244');gr.addColorStop(.5,'#0d1830');gr.addColorStop(1,'#070d1c');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    /* neon grid */
    b.strokeStyle='rgba(90,150,255,.07)';b.lineWidth=1;
    for(let x=LX;x<=RX;x+=32){b.beginPath();b.moveTo(x,TOP);b.lineTo(x,BOT);b.stroke();}
    for(let y=TOP;y<=BOT;y+=32){b.beginPath();b.moveTo(LX,y);b.lineTo(RX,y);b.stroke();}
    /* walls */
    const wall=(x,y,w,h)=>{b.fillStyle='#2b3d66';rr(b,x,y,w,h,8);b.fill();b.strokeStyle='rgba(120,190,255,.55)';b.lineWidth=2;rr(b,x,y,w,h,8);b.stroke()};
    wall(LX-16,TOP-16,16,BOT-TOP+10);wall(RX,TOP-16,16,BOT-TOP+10);wall(LX-16,TOP-16,RX-LX+32,16);
    /* top glow */
    b.fillStyle='rgba(90,160,255,.10)';b.beginPath();b.arc(320,TOP+10,240,0,7);b.fill();
    /* slingshots */
    SLING.forEach(s=>{
      b.strokeStyle='#4a6ea8';b.lineWidth=10;b.lineCap='round';
      b.beginPath();b.moveTo(s.a[0],s.a[1]);b.lineTo(s.b[0],s.b[1]);b.stroke();
      b.strokeStyle='#7fb6ff';b.lineWidth=3;
      b.beginPath();b.moveTo(s.a[0],s.a[1]);b.lineTo(s.b[0],s.b[1]);b.stroke();
    });
    /* drain */
    b.fillStyle='rgba(255,60,60,.10)';b.fillRect(240,BOT-40,160,40);
    b.strokeStyle='rgba(255,90,90,.5)';b.lineWidth=2;b.setLineDash([8,8]);
    b.beginPath();b.moveTo(240,BOT-38);b.lineTo(400,BOT-38);b.stroke();b.setLineDash([]);
  })();
  const segHit=(x1,y1,x2,y2)=>{
    const dx=x2-x1,dy=y2-y1;
    const t=Math.max(0,Math.min(1,((bx-x1)*dx+(by-y1)*dy)/(dx*dx+dy*dy||1)));
    const cx=x1+dx*t,cy=y1+dy*t;
    const nx=bx-cx,ny=by-cy,d=Math.hypot(nx,ny);
    return {d:d,nx:d?nx/d:0,ny:d?ny/d:0,cx:cx,cy:cy};
  };
  const flipperSeg=(pivot,ang)=>({x1:pivot.x,y1:pivot.y,x2:pivot.x+Math.cos(ang)*FL,y2:pivot.y+Math.sin(ang)*FL});
  const paint=()=>{
    g.clearRect(0,0,W,H);
    g.drawImage(bg,0,0);
    /* bumpers */
    BUMP.forEach((b,i)=>{
      const fl=flash[i]||0;
      const gr2=g.createRadialGradient(b.x-b.r*0.35,b.y-b.r*0.4,b.r*0.15,b.x,b.y,b.r*1.1);
      gr2.addColorStop(0,'#bff0ff');gr2.addColorStop(.45,fl>0?'#ffffff':'#3fa9e8');gr2.addColorStop(1,'#1c4f80');
      g.fillStyle=gr2;g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fill();
      g.strokeStyle=fl>0?'rgba(255,255,255,.95)':'rgba(150,220,255,.55)';g.lineWidth=fl>0?5:3;
      g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.stroke();
      g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(b.x-b.r*0.28,b.y-b.r*0.32,b.r*0.18,0,7);g.fill();
    });
    /* flippers */
    const drawFl=(pivot,ang,col)=>{
      const s=flipperSeg(pivot,ang);
      g.strokeStyle='#0b1424';g.lineWidth=20;g.lineCap='round';
      g.beginPath();g.moveTo(s.x1,s.y1);g.lineTo(s.x2,s.y2);g.stroke();
      g.strokeStyle=col;g.lineWidth=14;
      g.beginPath();g.moveTo(s.x1,s.y1);g.lineTo(s.x2,s.y2);g.stroke();
      g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=4;
      g.beginPath();g.moveTo(s.x1,s.y1);g.lineTo(s.x2,s.y2);g.stroke();
      g.fillStyle='#dfe8f5';g.beginPath();g.arc(pivot.x,pivot.y,8,0,7);g.fill();
    };
    drawFl(LP,la,'#ff7a45');drawFl(RP,ra,'#ff7a45');
    /* ball */
    if(live){
      const gr3=g.createRadialGradient(bx-R*0.4,by-R*0.4,R*0.15,bx,by,R*1.2);
      gr3.addColorStop(0,'#ffffff');gr3.addColorStop(.5,'#cfd8e6');gr3.addColorStop(1,'#6b7688');
      g.fillStyle=gr3;g.beginPath();g.arc(bx,by,R,0,7);g.fill();
      g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1.5;g.beginPath();g.arc(bx,by,R,0,7);g.stroke();
    }
    /* pops */
    pops.forEach(p=>{
      g.globalAlpha=Math.min(1,p.t/16);
      g.font='bold 22px system-ui,sans-serif';g.textAlign='center';g.direction='ltr';
      g.fillStyle='#ffe066';g.fillText('+'+p.v,p.x,p.y);g.globalAlpha=1;
    });
    g.textAlign='left';g.direction='ltr';
    if(over){g.fillStyle='rgba(4,8,16,.55)';g.fillRect(0,0,W,H);}
  };
  const spawn=()=>{
    bx=320+(-40+Math.random()*80);by=170;
    bvx=(-1+Math.random()*2);bvy=1.4;
    live=true;hits=0;
  };
  const newBall=()=>{
    if(balls<=0){finish();return}
    spawn();
  };
  const lose=()=>{
    live=false;balls--;hud();beep(220,.18);
    if(balls<=0)later(500,finish);
    else later(500,newBall);
  };
  const finish=()=>{
    over=true;live=false;
    if(score>best){best=score;store.set('pinbest',best)}
    hud();
    const p=$('#pend');
    if(p){
      p.style.display='block';p.className='panel';
      p.innerHTML='<div style="text-align:center;font-size:18px;font-weight:800">خلصت الكور</div><div style="text-align:center;font-size:34px;font-weight:900;color:#ffd54a">'+score+'</div><div style="text-align:center;font-size:14px;opacity:.85;margin-bottom:8px">أحسن نتيجة '+best+'</div><button class="btn" id="prep" style="margin-top:8px">العب تاني</button>';
      const b=$('#prep');if(b)b.onclick=()=>openGame('pinball');
    }
    beep(420,.2);
  };
  const tick=()=>{
    /* flipper animation */
    const tl=lT?ACT_L:REST_L,tr=rT?ACT_R:REST_R;
    la+=(tl-la)*0.34;ra+=(tr-ra)*0.34;
    if(live){
      bvy+=0.17;
      bvx*=0.999;bvy*=0.999;
      bx+=bvx;by+=bvy;
      /* walls */
      if(bx<LX+R){bx=LX+R;bvx=Math.abs(bvx)*0.86}
      if(bx>RX-R){bx=RX-R;bvx=-Math.abs(bvx)*0.86}
      if(by<TOP+R){by=TOP+R;bvy=Math.abs(bvy)*0.86}
      /* bumpers */
      BUMP.forEach((b,i)=>{
        const d=Math.hypot(bx-b.x,by-b.y);
        if(d<b.r+R){
          const nx=(bx-b.x)/(d||1),ny=(by-b.y)/(d||1);
          bx=b.x+nx*(b.r+R);by=b.y+ny*(b.r+R);
          const dot=bvx*nx+bvy*ny;
          bvx-=2*dot*nx;bvy-=2*dot*ny;
          bvx=bvx*0.92+nx*4.6;bvy=bvy*0.92+ny*4.6;
          score+=100;hits++;hud();flash[i]=9;
          pops.push({x:b.x,y:b.y-b.r-6,v:100,t:22});
          beep(620+Math.random()*160,.04);
        }
      });
      /* slingshots */
      SLING.forEach(s=>{
        const h=segHit(s.a[0],s.a[1],s.b[0],s.b[1]);
        if(h.d<R+7){
          bx=h.cx+h.nx*(R+7);by=h.cy+h.ny*(R+7);
          const dot=bvx*h.nx+bvy*h.ny;
          bvx-=2*dot*h.nx;bvy-=2*dot*h.ny;
          bvx+=h.nx*4.2;bvy+=h.ny*4.2;
          score+=50;hud();beep(520,.04);
        }
      });
      /* flippers */
      const fs=[[LP,la,true],[RP,ra,false]];
      fs.forEach(f=>{
        const s=flipperSeg(f[0],f[1]);
        const h=segHit(s.x1,s.y1,s.x2,s.y2);
        if(h.d<R+9){
          bx=h.cx+h.nx*(R+9);by=h.cy+h.ny*(R+9);
          const dot=bvx*h.nx+bvy*h.ny;
          bvx-=2*dot*h.nx;bvy-=2*dot*h.ny;
          const active=f[2]?lT:rT;
          const kick=active?7.6:3.2;
          bvx+=h.nx*kick;bvy+=h.ny*kick;
          if(active)beep(760,.05);
        }
      });
      /* drain */
      if(by>BOT+6)lose();
    }
    BUMP.forEach((b,i)=>{if(flash[i]>0)flash[i]--});
    pops=pops.filter(p=>{p.t--;p.y-=0.9;return p.t>0});
    paint();
  };
  cv.addEventListener('pointerdown',e=>{
    const r=cv.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width;
    if(x<0.5){lT=1}else{rT=1}
    if(e&&e.preventDefault)e.preventDefault();
  });
  cv.addEventListener('pointerup',()=>{lT=0;rT=0});
  cv.addEventListener('pointercancel',()=>{lT=0;rT=0});
  cv.addEventListener('pointerleave',()=>{lT=0;rT=0});
  cv.addEventListener('click',()=>{if(over)openGame('pinball')});
  window.__pin=()=>({ball:()=>({x:bx,y:by,vx:bvx,vy:bvy}),score:()=>score,balls:()=>balls,over:()=>over,live:()=>live,flip:(s)=>{if(s==='l')lT=1;else rT=1},release:()=>{lT=0;rT=0},frame:tick,setBall:o=>{if(o.x!=null)bx=o.x;if(o.y!=null)by=o.y;if(o.vx!=null)bvx=o.vx;if(o.vy!=null)bvy=o.vy},bumpers:()=>BUMP.map(b=>({x:b.x,y:b.y,r:b.r})),flippers:()=>({l:la,r:ra}),spawn});
  const init=()=>{
    score=0;balls=3;over=false;live=false;lT=0;rT=0;la=REST_L;ra=REST_R;flash=[];pops=[];
    hud();spawn();paint();
    every(16,tick);
  };
  init();
});
