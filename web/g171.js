/* ===== كرة السلة ===== */
add('hoop','كرة السلة (اضرب المكان)','🏀','ألعاب أركيد','ارمِ الكرة في السلة: دوس على المكان اللي عايز الكرة توصله، والسلة بتتنقل بعد كل رمية — 60 ثانية وأعلى نتيجة',el=>{
  const ok=alive();
  const W=640,H=700;
  const G=1.3,R=16,RW=78;
  const FY=560,SX=W/2,SY=FY-R;
  let best=store.get('hoopbest',0);
  let bx,by,vx,vy,state,score,time,streak,made,shots,over,started;
  let hx,hy,thx,thy;
  let aiming,atx,aty,scoredFlag,bounce,popT,popV,popX,popY,flyT;
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:6px"><span>نقاط <b class="gold big" id="hs">0</b></span><span>وقت <b class="big" id="ht">60</b></span><span>سلسلة <b class="big" id="hk">0</b></span><span>أحسن <b class="gold" id="hb">${best||'—'}</b></span></div><div class="panel" id="hm" style="text-align:center">دوس على السلة عشان ترمي</div><canvas id="hc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div id="hend" style="display:none"></div>`;
  const cv=$('#hc'),g=cv.getContext('2d');
  const hud=()=>{
    const a=$('#hs');if(a)a.textContent=score;
    const b=$('#ht');if(b)b.textContent=Math.max(0,time);
    const c=$('#hk');if(c)c.textContent=streak;
    const d=$('#hb');if(d)d.textContent=best||'—';
  };
  const msg=t=>{const m=$('#hm');if(m)m.textContent=t};
  const drawBall=(x,y,rad)=>{
    const gr=g.createRadialGradient(x-rad*0.35,y-rad*0.4,rad*0.18,x,y,rad);
    gr.addColorStop(0,'#ffc184');gr.addColorStop(0.55,'#f5761a');gr.addColorStop(1,'#a83f07');
    g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=10;g.shadowOffsetY=4;
    g.fillStyle=gr;g.beginPath();g.arc(x,y,rad,0,7);g.fill();g.restore();
    g.save();g.beginPath();g.arc(x,y,rad,0,7);g.clip();
    g.strokeStyle='rgba(48,14,0,.6)';g.lineWidth=2.4;
    g.beginPath();g.moveTo(x-rad,y);g.lineTo(x+rad,y);g.stroke();
    g.beginPath();g.moveTo(x,y-rad);g.lineTo(x,y+rad);g.stroke();
    g.beginPath();g.arc(x-rad*1.15,y,rad*1.3,-0.85,0.85);g.stroke();
    g.beginPath();g.arc(x+rad*1.15,y,rad*1.3,Math.PI-0.85,Math.PI+0.85);g.stroke();
    g.restore();
    g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;g.beginPath();g.arc(x,y,rad,0,7);g.stroke();
  };
  const drawHoop=()=>{
    g.strokeStyle='#9fb0cc';g.lineWidth=11;g.lineCap='round';
    g.beginPath();g.moveTo(hx,hy-120);g.lineTo(hx,-10);g.stroke();
    const bw=152,bh=94,x0=hx-bw/2,y0=hy-120;
    g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=16;
    g.fillStyle='rgba(240,246,255,.95)';rr(g,x0,y0,bw,bh,9);g.fill();g.restore();
    g.strokeStyle='#d4a72c';g.lineWidth=4;rr(g,x0,y0,bw,bh,9);g.stroke();
    g.strokeStyle='#e53935';g.lineWidth=4;rr(g,hx-33,y0+bh-58,66,50,4);g.stroke();
    g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;
    for(let i=0;i<=6;i++){const t=i/6,xa=hx-RW/2+t*RW,xb=hx-RW*0.28+t*RW*0.56;g.beginPath();g.moveTo(xa,hy+5);g.lineTo(xb,hy+50);g.stroke()}
    for(let k=1;k<=3;k++){const y=hy+5+k*13,w=RW*(1-0.14*k);g.beginPath();g.ellipse(hx,y,w/2,6.5,0,0,Math.PI);g.stroke()}
    g.save();g.shadowColor='rgba(255,120,20,.7)';g.shadowBlur=16;
    g.strokeStyle='#ff6a1a';g.lineWidth=9;g.beginPath();g.ellipse(hx,hy,RW/2,9,0,0,7);g.stroke();g.restore();
    g.strokeStyle='rgba(255,220,180,.8)';g.lineWidth=2.5;g.beginPath();g.ellipse(hx,hy-2,RW/2-2,7,0,Math.PI*1.05,Math.PI*1.95);g.stroke();
  };
  const paint=()=>{
    const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#0b1428');bg.addColorStop(0.55,'#152143');bg.addColorStop(1,'#0a1122');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    [[110,'rgba(255,214,90,.13)'],[520,'rgba(90,170,255,.13)']].forEach(s=>{
      const gr=g.createRadialGradient(s[0],-60,30,s[0],-60,620);
      gr.addColorStop(0,s[1]);gr.addColorStop(1,'rgba(0,0,0,0)');
      g.fillStyle=gr;g.beginPath();g.moveTo(s[0]-50,-60);g.lineTo(s[0]+50,-60);g.lineTo(s[0]+330,FY+40);g.lineTo(s[0]-330,FY+40);g.closePath();g.fill();
    });
    g.fillStyle='rgba(255,255,255,.10)';
    for(let i=0;i<70;i++){const x=(i*97)%W,y=40+((i*53)%300);g.beginPath();g.arc(x,y,2.2,0,7);g.fill()}
    const fl=g.createLinearGradient(0,FY,0,H);fl.addColorStop(0,'#c08246');fl.addColorStop(1,'#6f4318');
    g.fillStyle=fl;g.fillRect(0,FY,W,H-FY);
    g.strokeStyle='rgba(60,30,8,.22)';g.lineWidth=2;
    for(let i=0;i<9;i++){const y=FY+9+i*16;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
    g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=4;
    g.beginPath();g.moveTo(24,FY+7);g.lineTo(W-24,FY+7);g.stroke();
    g.beginPath();g.arc(W/2,H+120,300,Math.PI*1.18,Math.PI*1.82);g.stroke();
    drawHoop();
    if(aiming&&state==='ready'){
      g.save();g.setLineDash([7,9]);g.strokeStyle='rgba(255,217,61,.55)';g.lineWidth=2.5;
      g.beginPath();g.moveTo(bx,by);g.lineTo(atx,aty);g.stroke();g.restore();
      const sh=solve(bx,by,atx,aty);
      if(sh){
        let tx=bx,ty=by,tvx=sh.vx,tvy=sh.vy;
        g.fillStyle='rgba(255,255,255,.8)';
        const n=Math.min(14,sh.T);
        for(let i=0;i<n;i++){
          tvy+=G;tx+=tvx;ty+=tvy;
          g.beginPath();g.arc(tx,ty,3.2,0,7);g.fill();
        }
      }
      g.beginPath();g.arc(atx,aty,12,0,7);g.strokeStyle='rgba(255,217,61,.9)';g.lineWidth=3;g.stroke();
      g.beginPath();g.moveTo(atx-18,aty);g.lineTo(atx-6,aty);g.moveTo(atx+6,aty);g.lineTo(atx+18,aty);
      g.moveTo(atx,aty-18);g.lineTo(atx,aty-6);g.moveTo(atx,aty+6);g.lineTo(atx,aty+18);g.stroke();
    }
    drawBall(bx,by,R);
    if(popT>0){
      const a=Math.min(1,popT/22);
      g.save();g.globalAlpha=a;g.textAlign='center';g.textBaseline='middle';g.direction='ltr';
      g.fillStyle='#4dff87';g.font='bold 46px system-ui,sans-serif';
      g.fillText('+'+popV,popX,popY-(40-popT)*0.9);
      g.restore();
    }
    if(over){
      g.fillStyle='rgba(4,8,16,.62)';rr(g,0,0,W,H,26);g.fill();
      g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
      g.fillStyle='#ffd93d';g.font='bold 44px system-ui,sans-serif';
      g.fillText('انتهى الوقت',W/2,H/2-70);
      g.fillStyle='#fff';g.font='bold 62px system-ui,sans-serif';
      g.direction='ltr';g.fillText(String(score),W/2,H/2+10);
      g.direction='rtl';g.fillStyle='rgba(255,255,255,.85)';g.font='bold 26px system-ui,sans-serif';
      g.fillText('سلة من '+made+' رمية',W/2,H/2+78);
      g.direction='ltr';g.textAlign='left';g.textBaseline='alphabetic';
    }
  };
  const solve=(sx,sy,tx,ty)=>{
    const h=sy-ty;
    if(h<70)return null;
    let T=Math.ceil((1+Math.sqrt(1+8*h/G))/2)+2;
    if(T<12)T=12;if(T>60)T=60;
    const A=(h+G*T*(T+1)/2)/T;
    return {vx:(tx-sx)/T,vy:-A,T:T};
  };
  const land=()=>{
    state='wait';
    if(!scoredFlag){streak=0;hud()}
    later(520,reset);
  };
  const onScore=()=>{
    scoredFlag=true;made++;streak++;
    const pts=2+Math.min(streak-1,3);
    score+=pts;popV=pts;popX=hx;popY=hy-130;popT=40;
    beep(760,.08);later(70,()=>beep(980,.08));
    msg(streak>1?('سلسلة '+streak+' — كمّل!'):'دخلت!');
    hud();
  };
  const reset=()=>{
    if(over)return;
    bx=SX;by=SY;vx=0;vy=0;state='ready';scoredFlag=false;bounce=0;aiming=false;atx=bx;aty=by;
    thx=130+rand(380);
    const lift=Math.min(60,Math.floor(score/8)*10);
    thy=Math.max(152,195+rand(105)-lift);
    msg('دوس على السلة عشان ترمي');
  };
  const tick=()=>{
    if(!over){
      if(Math.abs(hx-thx)>0.7||Math.abs(hy-thy)>0.7){hx+=(thx-hx)*0.22;hy+=(thy-hy)*0.22}else{hx=thx;hy=thy}
      if(state==='fly'){
        const p0=by;
        vy+=G;bx+=vx;by+=vy;
        if(!scoredFlag&&vy>0&&p0<hy+1&&by>=hy-1&&Math.abs(bx-hx)<RW/2-R*0.35)onScore();
        if(!scoredFlag&&vy>0&&Math.abs(by-hy)<R*0.85){
          const d=Math.abs(bx-hx);
          if(d>RW/2-R*0.35&&d<RW/2+R*1.15){vx=(bx<hx?-1:1)*Math.max(2.6,Math.abs(vx)*0.55);vy=-Math.abs(vy)*0.34;beep(210,.05)}
        }
        if(bx<R){bx=R;vx=Math.abs(vx)*0.6}
        if(bx>W-R){bx=W-R;vx=-Math.abs(vx)*0.6}
        if(by>FY-R){by=FY-R;vy=-Math.abs(vy)*0.42;vx*=0.72;bounce++;
          if(bounce>=2||Math.abs(vy)<2.4)land()}
      }
      if(popT>0)popT--;
    }
    paint();
  };
  const shoot=(tx,ty)=>{
    if(state!=='ready'||over)return false;
    tx=Math.max(24,Math.min(W-24,tx));
    ty=Math.max(60,Math.min(by-70,ty));
    const sh=solve(bx,by,tx,ty);
    if(!sh)return false;
    vx=sh.vx;vy=sh.vy;flyT=sh.T;
    state='fly';aiming=false;shots++;started=true;scoredFlag=false;bounce=0;
    beep(520,.05);
    return true;
  };
  const end=()=>{
    over=true;aiming=false;
    msg('خلصت! نتيجتك '+score+' — دوس العب تاني');
    if(score>best){best=score;store.set('hoopbest',best)}
    hud();
    const p=$('#hend');
    if(p){p.style.display='block';p.className='panel';
      p.innerHTML='<button class="btn" id="hrep" style="margin-top:10px">العب تاني</button>';
      const b=$('#hrep');if(b)b.onclick=()=>openGame('hoop');
    }
    beep(420,.2);later(120,()=>beep(300,.25));
  };
  const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
  cv.addEventListener('pointerdown',e=>{
    if(over||state!=='ready')return;
    const p=pos(e);
    aiming=true;atx=p.x;aty=p.y;
    try{cv.setPointerCapture(e.pointerId)}catch(_){}
    e.preventDefault();
  });
  cv.addEventListener('pointermove',e=>{
    if(!aiming)return;
    const p=pos(e);atx=p.x;aty=p.y;
    e.preventDefault();
  });
  cv.addEventListener('pointerup',e=>{
    if(!aiming)return;
    const p=pos(e);atx=p.x;aty=p.y;aiming=false;
    if(!shoot(atx,aty))msg('دوس فوق شوية عشان ترمي');
    e.preventDefault();
  });
  cv.addEventListener('pointercancel',()=>{aiming=false});
  cv.addEventListener('click',()=>{if(over)openGame('hoop')});
  window.__hoop=()=>({score:()=>score,time:()=>time,streak:()=>streak,over:()=>over,state:()=>state,ball:()=>({x:bx,y:by}),rim:()=>({x:hx,y:hy,w:RW}),target:()=>({x:thx,y:thy}),settled:()=>Math.abs(hx-thx)<1&&Math.abs(hy-thy)<1,shots:()=>shots,made:()=>made,shoot:shoot,canShoot:()=>state==='ready'&&!over,best:()=>best,G:G,SX:SX,SY:SY,FY:FY,solve:solve});
  const init=()=>{
    score=0;time=60;streak=0;made=0;shots=0;over=false;started=false;popT=0;popV=0;popX=0;popY=0;
    bx=SX;by=SY;vx=0;vy=0;state='ready';scoredFlag=false;bounce=0;aiming=false;atx=bx;aty=by;
    hx=320;hy=250;thx=hx;thy=hy;
    hud();msg('دوس على السلة عشان ترمي');
    every(16,tick);
    every(1000,()=>{if(over||!started)return;time--;hud();if(time<=0)end()});
    later(600,()=>{thx=130+rand(380);thy=195+rand(105)});
  };
  init();
});
