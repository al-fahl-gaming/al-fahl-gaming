/* ===== الطيّارة الورقية ===== */
add('kite','الطيّارة الورقية','🪁','ألعاب أركيد','طيّر طيارتك فوق سطوح البلد، ولفّها على خيوط الطيارات التانية عشان تقطعها، وخلي بالك من خيطك',el=>{
  const ok=alive();
  const W=640,H=800,TAU=6.283185,GROUND=600;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const AX=320,AY=GROUND-2,LMAX=470;
  const KCOL=['#ff5c8a','#ffd23a','#4fc3f7','#a06cff','#7ee787','#ff9f45'];
  let score=0,lives=3,tk=0,over=false,cutN=0,combo=0,comboT=0,msg='',msgT=0,shake=0,flash=0,invT=0;
  let px=320,py=340,vx=0,vy=0,tx=320,ty=340,drag=0;
  let rivals=[],fx=[],spawnT=0,loopOn=true;
  let best=store.get('ktbest',0)||0;
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">نقط <b class="gold" id="ks" style="font-size:19px">0</b></span><span style="white-space:nowrap">وقت <b id="kt" style="font-size:17px">60</b></span><span style="white-space:nowrap">أحسن <b class="gold" id="kb" style="font-size:17px">${best||0}</b></span></div><canvas id="kc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div class="panel" id="km" style="text-align:center;font-size:14px;margin-top:8px">اسحب صباعك في السما عشان تطيّر الطيّارة، ولفّها على خيوط الطيارات التانية</div><div id="kend" style="display:none"></div>`;
  const cv=$('#kc'),g=cv.getContext('2d');
  const left=()=>Math.max(0,Math.ceil(60-tk/62.5));
  const hud=()=>{const a=$('#ks');if(a)a.textContent=score;const b=$('#kt');if(b)b.textContent=left();const c=$('#kb');if(c)c.textContent=best||0};
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,GROUND);
    gr.addColorStop(0,'#1a0f3d');gr.addColorStop(0.3,'#5a2a72');gr.addColorStop(0.6,'#c24a68');gr.addColorStop(0.82,'#ff8a4c');gr.addColorStop(1,'#ffc46b');
    b.fillStyle=gr;b.fillRect(0,0,W,GROUND);
    b.fillStyle='rgba(255,232,160,.2)';b.beginPath();b.arc(452,452,120,0,TAU);b.fill();
    b.fillStyle='#ffd98a';b.beginPath();b.arc(452,452,68,0,TAU);b.fill();
    for(const c of [[120,150,86],[520,110,64],[300,235,54],[80,360,46],[560,300,44],[210,430,40]]){
      b.fillStyle='rgba(255,196,160,.15)';b.beginPath();b.ellipse(c[0],c[1],c[2],c[2]*0.4,0,0,TAU);b.fill();
    }
    b.fillStyle='#6b2a5e';
    for(const q of [[0,470,96],[104,448,74],[196,492,58],[262,424,88],[360,462,66],[440,486,74],[528,440,58],[596,468,44]]){
      b.fillRect(q[0],q[1],q[2],GROUND-q[1]);
    }
    for(const dm of [[150,448,34],[400,462,28],[572,440,26]]){
      b.beginPath();b.arc(dm[0],dm[1],dm[2],Math.PI,0);b.fill();
      b.fillRect(dm[0]-dm[2],dm[1],dm[2]*2,GROUND-dm[1]);
    }
    b.fillRect(236,352,15,GROUND-352);b.beginPath();b.arc(243.5,352,9,Math.PI,0);b.fill();b.fillRect(240,326,7,26);b.beginPath();b.arc(243.5,326,4,Math.PI,0);b.fill();
    b.fillStyle='#28102e';b.fillRect(0,GROUND,W,H-GROUND);
    b.fillStyle='#341538';
    for(const q of [[0,GROUND+34,150],[170,GROUND+10,120],[310,GROUND+44,160],[490,GROUND+16,150]]){
      b.fillRect(q[0],q[1],q[2],H-q[1]);
    }
    b.fillStyle='#1d0b22';
    b.fillRect(70,GROUND-18,34,24);b.beginPath();b.ellipse(87,GROUND-18,17,7,0,0,TAU);b.fill();
    b.beginPath();b.ellipse(400,GROUND-10,20,9,0,0,TAU);b.fill();
    b.strokeStyle='#1d0b22';b.lineWidth=4;b.beginPath();b.moveTo(540,GROUND);b.lineTo(540,GROUND-30);b.stroke();
    b.beginPath();b.ellipse(540,GROUND-36,18,12,0.5,0,TAU);b.fill();
    b.strokeStyle='rgba(20,8,24,.75)';b.lineWidth=2;b.beginPath();b.moveTo(150,GROUND+56);b.quadraticCurveTo(230,GROUND+74,300,GROUND+58);b.stroke();
    for(const l of [[176,'#ff6b6b'],[212,'#4fc3f7'],[248,'#ffd23a']]){
      b.fillStyle=l[1];b.fillRect(l[0],GROUND+62,18,24);
    }
    b.fillStyle='#3d1a42';b.fillRect(0,GROUND,W,10);
    b.fillStyle='#1d0b22';
    for(let i=0;i<4;i++)b.fillRect(28+i*13,GROUND+14+i*15,64-i*13,15);
    b.fillRect(330,GROUND+46,54,74);
    b.fillStyle='#2b1130';b.fillRect(336,GROUND+52,42,68);
    b.fillStyle='#1d0b22';b.fillRect(452,GROUND+42,7,32);b.fillRect(506,GROUND+42,7,32);
    b.fillRect(448,GROUND+18,68,26);
    b.fillStyle='#2b1130';b.beginPath();b.ellipse(482,GROUND+18,34,12,0,0,TAU);b.fill();
    b.fillStyle='#1d0b22';b.fillRect(120,GROUND+96,26,30);b.beginPath();b.ellipse(133,GROUND+96,16,8,0,0,TAU);b.fill();
    b.fillStyle='rgba(255,205,110,.5)';
    for(const q of [[118,502],[286,472],[468,508],[556,486],[612,512]]){b.fillRect(q[0],q[1],9,11)}
  })();
  const curve=(ax,ay,bx,by,sag)=>{
    const cx=(ax+bx)/2,cy=(ay+by)/2+sag,out=[];
    for(let i=0;i<=16;i++){const t=i/16,u=1-t;
      out.push(u*u*ax+2*u*t*cx+t*t*bx,u*u*ay+2*u*t*cy+t*t*by);}
    return out;
  };
  const segD=(qx,qy,ax,ay,bx,by)=>{
    const dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy;
    let t=l2?((qx-ax)*dx+(qy-ay)*dy)/l2:0;t=t<0?0:t>1?1:t;
    return Math.hypot(qx-(ax+dx*t),qy-(ay+dy*t));
  };
  const nearCurve=(pts,x,y,r)=>{
    for(let i=0;i<pts.length-2;i+=2){
      if(segD(x,y,pts[i],pts[i+1],pts[i+2],pts[i+3])<r)return 1;
    }
    return 0;
  };
  const line=(pts,col,w)=>{
    g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(pts[0],pts[1]);
    for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);
    g.stroke();
  };
  const kite=(x,y,s,col,rot,tail)=>{
    g.save();g.translate(x,y);g.rotate(rot);
    if(tail){
      g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=2.5;g.beginPath();
      g.moveTo(0,s*0.9);g.quadraticCurveTo(s*0.7,s+16,s*0.15,s+40);g.stroke();
      g.fillStyle='rgba(255,255,255,.45)';
      g.beginPath();g.moveTo(s*0.36,s+22);g.lineTo(s*0.6,s+28);g.lineTo(s*0.36,s+34);g.closePath();g.fill();
    }
    g.beginPath();g.moveTo(0,-s);g.lineTo(s*0.74,0);g.lineTo(0,s);g.lineTo(-s*0.74,0);g.closePath();
    g.fillStyle=col;g.fill();
    g.beginPath();g.moveTo(0,-s);g.lineTo(0,s);g.lineTo(s*0.74,0);g.closePath();
    g.fillStyle='rgba(255,255,255,.3)';g.fill();
    g.strokeStyle='rgba(30,12,30,.6)';g.lineWidth=2.5;
    g.beginPath();g.moveTo(0,-s);g.lineTo(0,s);g.moveTo(-s*0.74,0);g.lineTo(s*0.74,0);g.stroke();
    g.restore();
  };
  const spawn=()=>{
    const ps=curve(AX,AY,px,py,Math.min(34,Math.hypot(px-AX,py-AY)*0.07));
    for(let k=0;k<12;k++){
      const side=Math.random()<0.5;
      const ax=side?rr(40,215):rr(435,600);
      const by=rr(160,410);
      const bx=ax+rr(-26,26);
      if(nearCurve(ps,bx,by,82))continue;
      rivals.push({ax:ax,bx:bx,by:by,x:bx,y:by,ph:rr(TAU),sp:rr(0.008,0.019)*(1+Math.min(1,score/140)),amp:rr(26,62),col:KCOL[Math.floor(rr(KCOL.length))],big:Math.random()<0.16,alive:1,cutT:0,vx:0,vy:0,rot:0,rotv:0,dead:0});
      return;
    }
  };
  const finish=(why)=>{
    if(over)return;
    over=true;
    if(score>best){best=score;store.set('ktbest',best)}
    hud();
    const m=$('#km');if(m)m.style.display='none';
    const p=$('#kend');
    if(p){
      p.style.display='block';p.className='panel';
      p.innerHTML='<div style="text-align:center;font-size:19px;font-weight:800">'+(why?'خيطك اتقطع':'خلص الوقت')+'</div><div style="text-align:center;font-size:15px;opacity:.85;margin:4px 0 10px">نقطك '+score+' — قطعت '+cutN+' خيط'+(score>=best&&score>0?' 🏆 رقم قياسي':'')+'</div><button class="btn" id="kr">العب تاني</button>';
      const b=$('#kr');if(b)b.onclick=()=>openGame('kite');
    }
  };
  const doCut=(r)=>{
    r.alive=0;r.cutT=44;r.vx=(r.x<AX?-1:1)*rr(2.2,4.2);r.vy=rr(-3.4,-1.4);r.rotv=rr(0.12,0.3)*(r.x<AX?-1:1);
    cutN++;combo++;comboT=150;
    const pts=(r.big?20:10)+(combo>1?Math.min(10,(combo-1)*3):0);
    score+=pts;
    msg=(r.big?'طيّارة كبيرة +':'قطع +')+pts;msgT=44;shake=5;
    beep(r.big?1200:900,.07);if(combo>1)beep(1500,.05);
    for(let i=0;i<16;i++)fx.push({x:r.x,y:r.y,vx:rr(-5,5),vy:rr(-5,2),t:22,c:r.col});
    hud();
    spawnT=Math.max(45,Math.round(rr(70,110)-score*0.15));
  };
  const hit=(r)=>{
    if(invT>0)return;
    invT=45;
    lives--;combo=0;comboT=0;shake=13;flash=16;
    msg='خيطك اتقطع!';msgT=52;
    buzz(90);beep(180,.2);
    for(let i=0;i<14;i++)fx.push({x:px,y:py,vx:rr(-4,4),vy:rr(-4,2),t:20,c:'#ff4d4d'});
    r.alive=0;r.cutT=0;r.dead=1;
    const dx=AX-px,dy=AY-py,dd=Math.hypot(dx,dy)||1;
    px+=dx/dd*46;py+=dy/dd*46;vx=0;vy=0;tx=px;ty=py;
    hud();
    if(lives<=0)finish(1);
  };
  const step=()=>{
    tk++;
    if(shake>0)shake--;
    if(flash>0)flash--;
    if(msgT>0)msgT--;
    if(invT>0)invT--;
    if(comboT>0){comboT--;if(comboT===0)combo=0}
    if(over)return;
    if(drag){vx+=(tx-px)*0.05;vy+=(ty-py)*0.05}else{vy+=0.24;vx*=0.99}
    vx*=0.9;vy*=0.9;px+=vx;py+=vy;
    let dx=px-AX,dy=py-AY,d=Math.hypot(dx,dy)||1;
    if(d>LMAX){px=AX+dx/d*LMAX;py=AY+dy/d*LMAX;
      const nx=dx/d,ny=dy/d,dot=vx*nx+vy*ny;
      if(dot>0){vx-=nx*dot*1.6;vy-=ny*dot*1.6}}
    if(px<26){px=26;vx=-vx*0.4}
    if(px>W-26){px=W-26;vx=-vx*0.4}
    if(py<76){py=76;vy=-vy*0.4}
    if(py>GROUND-40){py=GROUND-40;vy=-vy*0.4}
    d=Math.hypot(px-AX,py-AY);
    for(const f of fx){f.x+=f.vx;f.y+=f.vy;f.vy+=0.18;f.t--}
    fx=fx.filter(f=>f.t>0);
    for(const r of rivals){
      if(!r.alive){r.cutT--;r.x+=r.vx;r.y+=r.vy;r.vy+=0.06;r.vx*=0.99;r.rot+=r.rotv;if(r.cutT<=0)r.dead=1;continue}
      r.ph+=r.sp;
      r.x=Math.min(W-38,Math.max(38,r.bx+Math.sin(r.ph)*r.amp));
      r.y=r.by+Math.sin(r.ph*0.7+1)*20;
    }
    rivals=rivals.filter(r=>!r.dead);
    const ps=curve(AX,AY,px,py,Math.min(34,d*0.07));
    for(const r of rivals){
      if(!r.alive)continue;
      if(nearCurve(curve(r.ax,GROUND-4,r.x,r.y,26),px,py,17)){doCut(r);break}
    }
    for(const r of rivals){
      if(!r.alive)continue;
      if(drag&&nearCurve(ps,r.x,r.y,14)){hit(r);break}
    }
    const aliveN=rivals.filter(r=>r.alive).length;
    if(spawnT>0)spawnT--;
    else if(aliveN<5){spawn();spawnT=Math.round(rr(50,90))}
    if(left()<=0)finish(0);
  };
  const paint=()=>{
    g.save();
    if(shake>0)g.translate(rr(-shake,shake)*0.5,rr(-shake,shake)*0.5);
    g.drawImage(bg,0,0);
    for(const r of rivals){
      if(!r.alive)continue;
      line(curve(r.ax,GROUND-4,r.x,r.y,26),'rgba(255,255,255,.42)',2);
    }
    const ps=curve(AX,AY,px,py,Math.min(34,Math.hypot(px-AX,py-AY)*0.07));
    let warn=0;
    for(const r of rivals){if(r.alive&&nearCurve(ps,r.x,r.y,52)){warn=1;break}}
    line(ps,warn?'rgba(255,140,80,.95)':'rgba(255,255,255,.8)',2.6);
    for(const r of rivals){
      if(!r.alive){if(r.cutT>0)kite(r.x,r.y,r.big?20:16,r.col,r.rot,0);continue}
      kite(r.x,r.y,r.big?22:17,r.col,Math.sin(r.ph)*0.12,1);
    }
    g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.arc(px,py,32,0,TAU);g.fill();
    g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=2;g.setLineDash([7,7]);
    g.beginPath();g.arc(px,py,32,0,TAU);g.stroke();g.setLineDash([]);
    kite(px,py,22,'#ff3d6e',vx*0.03,1);
    for(const f of fx){g.globalAlpha=Math.min(1,f.t/12);g.fillStyle=f.c;g.beginPath();g.arc(f.x,f.y,3,0,TAU);g.fill()}
    g.globalAlpha=1;
    const frac=left()/60;
    g.fillStyle='rgba(0,0,0,.35)';g.fillRect(24,26,W-48,14);
    g.fillStyle=frac>0.35?'#7ee787':'#ff6b6b';g.fillRect(24,26,(W-48)*frac,14);
    g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=2;g.strokeRect(24,26,W-48,14);
    for(let i=0;i<lives;i++)kite(W-52-i*34,80,11,'#ff3d6e',0,0);
    g.fillStyle='rgba(255,255,255,.95)';g.font='bold 44px system-ui';g.textAlign='left';g.fillText(String(score),26,112);
    if(combo>1){g.fillStyle='#ffd23a';g.font='bold 24px system-ui';g.fillText('x'+combo,26+String(score).length*27+10,110)}
    if(msgT>0){
      g.font='bold 32px system-ui';g.textAlign='center';
      const tw=g.measureText(msg).width,bx=W/2-tw/2-18,by=GROUND-70,bw=tw+36,bh=48,rd=16;
      g.fillStyle='rgba(18,7,24,.62)';g.beginPath();
      g.moveTo(bx+rd,by);g.lineTo(bx+bw-rd,by);g.quadraticCurveTo(bx+bw,by,bx+bw,by+rd);
      g.lineTo(bx+bw,by+bh-rd);g.quadraticCurveTo(bx+bw,by+bh,bx+bw-rd,by+bh);
      g.lineTo(bx+rd,by+bh);g.quadraticCurveTo(bx,by+bh,bx,by+bh-rd);
      g.lineTo(bx,by+rd);g.quadraticCurveTo(bx,by,bx+rd,by);g.closePath();g.fill();
      g.fillStyle='#ffd23a';g.fillText(msg,W/2,by+34);
    }
    if(flash>0){g.fillStyle='rgba(255,70,70,'+(flash/16*0.22)+')';g.fillRect(0,0,W,H)}
    g.restore();
  };
  cv.addEventListener('pointerdown',e=>{
    drag=1;const r=cv.getBoundingClientRect();
    tx=(e.clientX-r.left)*W/r.width;ty=(e.clientY-r.top)*H/r.height;
    if(e&&e.preventDefault)e.preventDefault();
  });
  cv.addEventListener('pointermove',e=>{
    if(!drag)return;const r=cv.getBoundingClientRect();
    tx=(e.clientX-r.left)*W/r.width;ty=(e.clientY-r.top)*H/r.height;
    if(e&&e.preventDefault)e.preventDefault();
  });
  const up=()=>{drag=0};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  window.__kt=()=>({score:()=>score,lives:()=>lives,left:()=>left(),over:()=>over,cut:()=>cutN,
    kpos:()=>({x:px,y:py,vx:vx,vy:vy}),
    rivals:()=>rivals.map(r=>({ax:r.ax,x:r.x,y:r.y,alive:r.alive,big:r.big})),
    setKite:(x,y)=>{px=x;py=y;vx=0;vy=0;drag=0;tx=x;ty=y},
    hold:(x,y)=>{drag=1;tx=x;ty=y},
    setRival:(i,x,y)=>{if(rivals[i]){rivals[i].bx=x;rivals[i].by=y;rivals[i].x=x;rivals[i].y=y;rivals[i].amp=0;rivals[i].sp=0}},
    setT:n=>{tk=n},
    step:n=>{for(let i=0;i<n;i++)step();paint()},
    pilot:n=>{let k=0;while(k<n&&!over){step();k++}paint()},
    render:()=>paint(),
    off:()=>{loopOn=false}});
  for(let i=0;i<5;i++)spawn();
  paint();
  every(16,()=>{if(!loopOn)return;step();paint()});
});
