/* ===== إطفاء الحريق ===== */
add('fire','إطفاء الحريق','⛑️','ألعاب سرعة','وجّه الخرطوم على النار وأطفيها قبل ما تنتشر',el=>{
  const W=640,H=620,TAU=6.2831853,TL=60;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const WX0=96,WY0=96,WW=94,WH=92,GXW=24,GYH=46,COLS=4,ROWS=3;
  const wx=c=>WX0+c*(WW+GXW), wy=r=>WY0+r*(WH+GYH);
  let best=store.get('frbest',0)||0;
  let fires=[],score=0,timeLeft=TL,state='play',gt=0,loopOn=true,clock=Date.now(),
      spraying=false,aim={x:320,y:150},nx=300,ny=536,drops=[],puffs=[],spawnT=1.2,popups=[],
      fx=0,hose=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 10px;font-size:13px;text-align:center;padding:8px 6px">
    <span>حرايق طفيتها <b class="gold" id="frs" style="font-size:19px">0</b></span>
    <span>الوقت <b id="frt" style="font-size:19px">60</b></span>
    <span>نار شغالة <b id="frn" style="font-size:19px">0</b></span>
    <span>الأفضل <b class="gold" id="frb" style="font-size:19px">${best}</b></span></div>
  <div class="row"><canvas id="frv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0b1220;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">دوس وانت ماسك صباعك على الشاشة وحرّكه ناحية النار — الماية بتطلع من الخرطوم على طول صباعك</div>`;
  const cv=$('#frv'),g=cv.getContext('2d');
  const upd=()=>{const a=$('#frs',el);if(a)a.textContent=score;const b=$('#frt',el);if(b)b.textContent=Math.ceil(Math.max(0,timeLeft));
    const c=$('#frn',el);if(c)c.textContent=fires.length;const d=$('#frb',el);if(d)d.textContent=Math.max(best,score)};

  /* ---------- خلفية المبنى ---------- */
  const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
  (()=>{const b=bgc.getContext('2d');
    const sky=b.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#0a1330');sky.addColorStop(.45,'#132247');sky.addColorStop(1,'#1b2440');
    b.fillStyle=sky;b.fillRect(0,0,W,H);
    // نجوم
    for(let i=0;i<70;i++){const x=(i*97)%W,y=(i*61)%250;b.fillStyle='rgba(255,255,255,'+(0.15+((i*13)%60)/160).toFixed(2)+')';b.fillRect(x,y,2,2)}
    b.fillStyle='rgba(255,255,255,.5)';b.beginPath();b.arc(556,52,20,0,TAU);b.fill();
    b.fillStyle='#0a1330';b.beginPath();b.arc(548,46,18,0,TAU);b.fill();
    // مبانى ورا
    b.fillStyle='#0f1a33';
    for(const m of [[0,120,90,440],[90,170,70,390],[560,140,80,420],[500,200,60,360]])b.fillRect(m[0],m[1],m[2],m[3]);
    b.fillStyle='rgba(255,214,120,.35)';
    for(let i=0;i<40;i++){const x=(i*53)%W,y=140+((i*37)%330);if((x>80&&x<560)&&(y<470))continue;b.fillRect(x,y,6,8)}
    // المبنى
    const wall=b.createLinearGradient(0,40,0,556);wall.addColorStop(0,'#3a4152');wall.addColorStop(.5,'#333a4a');wall.addColorStop(1,'#2a3040');
    b.fillStyle=wall;b.fillRect(70,40,500,516);
    b.fillStyle='#454d60';b.fillRect(70,40,500,12);
    b.fillStyle='#242a38';b.fillRect(70,548,500,10);
    // طوب
    b.strokeStyle='rgba(255,255,255,.045)';b.lineWidth=2;
    for(let y=56;y<548;y+=26){b.beginPath();b.moveTo(70,y);b.lineTo(570,y);b.stroke()}
    // شبابيك
    for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){
      const x=wx(c),y=wy(r);
      b.fillStyle='#1b2130';b.beginPath();if(b.roundRect)b.roundRect(x-5,y-5,WW+10,WH+10,7);else b.rect(x-5,y-5,WW+10,WH+10);b.fill();
      const lit=(r+c)%3!==1;
      const gl=b.createLinearGradient(0,y,0,y+WH);
      if(lit){gl.addColorStop(0,'#ffe9a8');gl.addColorStop(1,'#f2c46a')}else{gl.addColorStop(0,'#2a3242');gl.addColorStop(1,'#1e2431')}
      b.fillStyle=gl;b.beginPath();if(b.roundRect)b.roundRect(x,y,WW,WH,5);else b.rect(x,y,WW,WH);b.fill();
      b.fillStyle='rgba(255,255,255,.22)';b.fillRect(x+6,y+6,WW-12,10);
      b.fillStyle='rgba(0,0,0,.22)';b.fillRect(x+WW/2-2,y,4,WH);
      if(lit){b.fillStyle='rgba(120,90,40,.25)';b.fillRect(x,y+WH-14,WW,14)}
    }
    // الشارع
    const st=b.createLinearGradient(0,556,0,H);st.addColorStop(0,'#20242e');st.addColorStop(1,'#14171f');
    b.fillStyle=st;b.fillRect(0,556,W,H-556);
    b.fillStyle='#2b3140';b.fillRect(0,556,W,7);
    b.strokeStyle='rgba(255,255,255,.10)';b.lineWidth=4;b.setLineDash([26,22]);
    b.beginPath();b.moveTo(0,596);b.lineTo(W,596);b.stroke();b.setLineDash([]);
    // حنفية
    b.fillStyle='#c8342f';b.fillRect(566,520,16,40);
    b.fillStyle='#a52a26';b.beginPath();b.arc(574,518,9,0,TAU);b.fill();
    b.fillStyle='#8f2320';b.fillRect(560,530,8,7);b.fillRect(582,530,8,7);
  })();

  /* ---------- رسم ---------- */
  const drawFlame=(x,y,k,t)=>{
    // k من 0 لـ 1
    const s=1+0.12*Math.sin(gt*9+x*0.1);
    g.save();g.translate(x,y);g.scale(s,s);
    g.fillStyle='rgba(255,120,30,'+(0.22*k).toFixed(2)+')';
    g.beginPath();g.arc(0,0,58*k,0,TAU);g.fill();
    const layers=[[1,'#ff5a12'],[0.72,'#ffa62b'],[0.46,'#ffe066'],[0.24,'#fffbe0']];
    for(const L of layers){
      const w=25*k*L[0],h=(56+13*Math.sin(gt*11+L[0]*7))*k*L[0];
      g.fillStyle=L[1];g.beginPath();
      g.moveTo(-w,12*k);
      g.bezierCurveTo(-w*1.12,-h*0.28,-w*0.5,-h*0.58,-w*0.22,-h*0.88);
      g.bezierCurveTo(-w*0.08,-h*1.04,w*0.14,-h*0.96,w*0.34,-h*0.7);
      g.bezierCurveTo(w*0.78,-h*0.38,w*0.96,-h*0.08,w,12*k);
      g.bezierCurveTo(w*0.5,22*k,-w*0.5,22*k,-w,12*k);
      g.closePath();g.fill();
    }
    // شرار
    for(let i=0;i<3;i++){
      const p=(gt*0.8+i*0.37+ (x*0.013))%1;
      g.fillStyle='rgba(255,190,80,'+(0.85*(1-p)).toFixed(2)+')';
      g.beginPath();g.arc(Math.sin((p*9)+i)*14*k,-p*70*k,2.2*(1-p)+0.8,0,TAU);g.fill();
    }
    g.restore();
  };

  const draw=()=>{
    g.drawImage(bgc,0,0);
    // دخان ونار
    for(const f of fires){
      const x=f.x,y=f.y,k=Math.max(0.25,Math.min(1,f.hp));
      // شباك محروق
      const wxc=wx(f.c),wyc=wy(f.r);
      const sc=g.createRadialGradient(x,y+10,8,x,y+10,66);
      sc.addColorStop(0,'rgba(20,10,6,'+(0.72*k).toFixed(2)+')');sc.addColorStop(1,'rgba(20,10,6,0)');
      g.fillStyle=sc;g.beginPath();if(g.roundRect)g.roundRect(wxc,wyc,WW,WH,5);else g.rect(wxc,wyc,WW,WH);g.fill();
      // دخان
      for(let i=0;i<3;i++){
        const p=(gt*0.55+i*0.33+f.seed)%1;
        g.fillStyle='rgba(60,64,72,'+(0.30*(1-p)*k).toFixed(2)+')';
        g.beginPath();g.arc(x+Math.sin((p*6)+f.seed)*16,y-30-p*90,10+p*26,0,TAU);g.fill();
      }
      drawFlame(x,y+16,k);
    }
    // بخار من الماية
    for(const p of puffs){
      g.globalAlpha=Math.max(0,p.life)*0.55;g.fillStyle='#dfe9ef';
      g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill();g.globalAlpha=1;
    }
    // رجل الإطفاء
    const hx=nx-46,hy=556;
    g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(hx+8,hy+2,26,7,0,0,TAU);g.fill();
    // جسم
    g.fillStyle='#f2c230';g.beginPath();if(g.roundRect)g.roundRect(hx-12,hy-54,26,52,8);else g.rect(hx-12,hy-54,26,52);g.fill();
    g.fillStyle='rgba(255,255,255,.75)';g.fillRect(hx-10,hy-38,22,6);
    // دراعين
    g.strokeStyle='#f2c230';g.lineWidth=9;g.lineCap='round';
    g.beginPath();g.moveTo(hx+2,hy-44);g.lineTo(nx-8,ny+8);g.stroke();
    // رجلين
    g.strokeStyle='#2b3346';g.lineWidth=10;
    g.beginPath();g.moveTo(hx-6,hy-4);g.lineTo(hx-9,hy);g.moveTo(hx+6,hy-4);g.lineTo(hx+11,hy);g.stroke();
    // راس وخوذة
    g.fillStyle='#f2c9a0';g.beginPath();g.arc(hx,hy-66,11,0,TAU);g.fill();
    g.fillStyle='#c8342f';g.beginPath();g.arc(hx,hy-70,12,Math.PI,TAU);g.fill();
    g.fillStyle='#c8342f';g.fillRect(hx-12,hy-70,24,4);
    // الخرطوم
    g.strokeStyle='#c8342f';g.lineWidth=7;g.beginPath();g.moveTo(hx-14,hy-30);g.quadraticCurveTo(hx-40,hy-10,nx-4,ny+6);g.stroke();
    // الفوهة
    g.fillStyle='#9aa4b2';g.save();g.translate(nx,ny);
    const ang=Math.atan2(aim.y-ny,aim.x-nx);g.rotate(ang);
    g.beginPath();if(g.roundRect)g.roundRect(-4,-6,20,12,4);else g.rect(-4,-6,20,12);g.fill();g.restore();
    // الماية
    if(spraying){
      const dx=aim.x-nx,dy=aim.y-ny,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;
      g.strokeStyle='rgba(120,205,245,.38)';g.lineWidth=13;g.lineCap='round';
      g.beginPath();g.moveTo(nx+8*ux,ny+8*uy);
      g.quadraticCurveTo(nx+len*0.5*ux+(-uy)*12,ny+len*0.5*uy+ux*12,nx+len*ux,ny+len*uy);g.stroke();
      g.strokeStyle='rgba(200,240,255,.55)';g.lineWidth=6;
      g.beginPath();g.moveTo(nx+8*ux,ny+8*uy);
      g.quadraticCurveTo(nx+len*0.5*ux+(-uy)*12,ny+len*0.5*uy+ux*12,nx+len*ux,ny+len*uy);g.stroke();
      g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2;g.stroke();
      // رشاش عند نقطة الضرب
      const j=0.5+0.5*Math.sin(gt*20);
      g.fillStyle='rgba(235,252,255,'+(0.5+0.35*j).toFixed(2)+')';
      g.beginPath();g.arc(aim.x,aim.y,9+5*j,0,TAU);g.fill();
      g.fillStyle='rgba(255,255,255,.55)';
      for(let i=0;i<4;i++){const a2=gt*3+i*1.57;g.beginPath();g.arc(aim.x+Math.cos(a2)*(14+7*j),aim.y+Math.sin(a2)*(9+5*j),2.6,0,TAU);g.fill()}
    }
    for(const d of drops){
      g.globalAlpha=Math.max(0,Math.min(1,d.life*2));
      g.fillStyle=d.col;g.beginPath();g.arc(d.x,d.y,d.r,0,TAU);g.fill();
    }
    g.globalAlpha=1;
    // مؤشر الهدف
    if(spraying){
      g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2;
      g.beginPath();g.arc(aim.x,aim.y,16+Math.sin(gt*8)*2,0,TAU);g.stroke();
    }
    // أرقام طلوع
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    for(const p of popups){
      g.globalAlpha=Math.max(0,p.life);g.fillStyle='#8ef0a8';g.font='bold 24px system-ui,-apple-system,sans-serif';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    if(state==='over'){
      g.fillStyle='rgba(6,10,20,.76)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#fff';g.font='bold 38px system-ui,-apple-system,sans-serif';
      g.fillText('خلص الوقت',W/2,H/2-88);
      g.fillStyle='#ffd166';g.font='bold 46px system-ui,-apple-system,sans-serif';
      g.fillText(score+'',W/2,H/2-26);
      g.fillStyle='#cfd8e6';g.font='bold 22px system-ui,-apple-system,sans-serif';
      g.fillText('حريق طفيته · الأفضل '+Math.max(best,score),W/2,H/2+22);
      const tw=g.measureText('تاني').width+56;
      g.fillStyle='rgba(255,255,255,.93)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+64,tw,52,26);else g.rect(W/2-tw/2,H/2+64,tw,52);
      g.fill();
      g.fillStyle='#0d2b20';g.font='bold 28px system-ui,-apple-system,sans-serif';
      g.fillText('تاني',W/2,H/2+91);
    }
  };

  /* ---------- المنطق ---------- */
  const reset=()=>{fires=[];score=0;timeLeft=TL;state='play';spawnT=0.8;drops=[];puffs=[];popups=[];spraying=false;aim={x:320,y:150};upd()};
  const newGame=()=>reset();
  const freeSpots=()=>{
    const used=fires.map(f=>f.c+','+f.r),out=[];
    for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(used.indexOf(c+','+r)<0)out.push([c,r]);
    return out;
  };
  const spawn=(c,r)=>{
    const spot=freeSpots();
    if(c===undefined){if(!spot.length)return null;const s=spot[Math.floor(Math.random()*spot.length)];c=s[0];r=s[1]}
    else if(fires.some(f=>f.c===c&&f.r===r))return null;
    const f={c,r,x:wx(c)+WW/2,y:wy(r)+WH/2,hp:1,life:0,seed:rr(0,6)};
    fires.push(f);return f;
  };
  const extinguish=(f)=>{
    const i=fires.indexOf(f);if(i<0)return;
    fires.splice(i,1);score++;
    popups.push({x:f.x,y:f.y-20,txt:'+1',life:1});
    for(let i2=0;i2<14;i2++)puffs.push({x:f.x+rr(-16,16),y:f.y+rr(-10,20),vx:rr(-1,1),vy:rr(-2.4,-0.6),r:rr(6,14),life:1});
    beep(700,.07);upd();
  };

  const segDist=(px,py,ax,ay,bx,by)=>{
    const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy;
    let t=L?((px-ax)*dx+(py-ay)*dy)/L:0;t=Math.max(0,Math.min(1,t));
    return Math.hypot(px-(ax+t*dx),py-(ay+t*dy));
  };

  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    for(const d of drops){d.x+=d.vx*dt*60;d.y+=d.vy*dt*60;d.vy+=0.22*dt*60;d.life-=dt*1.5}
    drops=drops.filter(d=>d.life>0);
    for(const p of puffs){p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.life-=dt*0.9;p.r+=dt*14}
    puffs=puffs.filter(p=>p.life>0);
    for(const p of popups){p.y-=28*dt;p.life-=dt*1.1}
    popups=popups.filter(p=>p.life>0);
    if(state!=='play')return;
    timeLeft-=dt;
    if(timeLeft<=0){timeLeft=0;state='over';if(score>best){best=score;store.set('frbest',best)}spraying=false;upd();return}
    // ولع جديد
    spawnT-=dt;
    if(spawnT<=0){
      if(fires.length<6)spawn();
      spawnT=rr(0.85,1.5);
    }
    // نار بتعيش وبتنتشر
    for(const f of fires.slice()){
      f.life+=dt;
      if(f.life>6.5){
        const spot=freeSpots();
        if(fires.length<7&&spot.length&&Math.random()<0.5){const s=spot[Math.floor(Math.random()*spot.length)];const nf=spawn(s[0],s[1]);if(nf)nf.life=3.2}
        f.life=2.5;
      }
    }
    // الماية
    if(spraying){
      const dx=aim.x-nx,dy=aim.y-ny,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;
      for(let i=0;i<4;i++){
        const sp=rr(6,11),t=rr(0.15,1);
        drops.push({x:nx+ux*len*t+rr(-6,6),y:ny+uy*len*t+rr(-6,6),vx:ux*sp+rr(-0.6,0.6),vy:uy*sp+rr(-1.2,0.2),
          r:rr(1.6,3.6),life:rr(0.3,0.55),col:i%2?'#dff6ff':'#9fdcf2'});
      }
      for(const f of fires.slice()){
        if(segDist(f.x,f.y,nx,ny,aim.x,aim.y)<52){
          f.hp-=dt*1.55;f.life=Math.min(f.life,4);
          if(Math.random()<0.35)puffs.push({x:f.x+rr(-14,14),y:f.y+rr(-14,6),vx:rr(-0.5,0.5),vy:rr(-1.6,-0.4),r:rr(5,11),life:1});
          if(f.hp<=0)extinguish(f);
        }
      }
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  const setAim=(x,y)=>{aim.x=Math.max(10,Math.min(W-10,x));aim.y=Math.max(10,Math.min(556,y))};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='over'){newGame();draw();return}
    const q=pos(e);setAim(q[0],q[1]);spraying=true;
    try{cv.setPointerCapture(e.pointerId)}catch(err){}
  });
  cv.addEventListener('pointermove',e=>{
    if(!spraying)return;
    if(e.cancelable)e.preventDefault();
    const q=pos(e);setAim(q[0],q[1]);
  });
  const stop=()=>{spraying=false};
  cv.addEventListener('pointerup',stop);
  cv.addEventListener('pointercancel',stop);
  cv.addEventListener('pointerleave',stop);

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__fr={state:()=>state,score:()=>score,time:()=>timeLeft,fires:()=>fires.map(f=>({c:f.c,r:f.r,hp:f.hp,x:f.x,y:f.y})),
    spawn:(c,r)=>!!spawn(c,r),spray:(v)=>{spraying=!!v},aim:(x,y)=>setAim(x,y),nozzle:()=>({x:nx,y:ny}),
    hitAll:(dt)=>{for(const f of fires.slice()){f.hp-=(dt||2)*1.55;if(f.hp<=0)extinguish(f)}},
    step:(k)=>{for(let i=0;i<(k||1);i++)step(1/60)},reset,newGame,render:draw,
    off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()},best:()=>best};
});
