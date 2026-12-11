/* ===== قطع الحبل ===== */
add('cutrope','قطع الحبل','✂️','ألعاب مهارة','اسحب صباعك على الحبل عشان الحلاوة تقع في بق الوحش',el=>{
  const W=640,H=620,TAU=6.2831853,FLOOR=566,GRAV=980;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const LV=[
    {ax:210,ay:96,len:232,th:1.02,mx:200,my:510},
    {ax:430,ay:88,len:246,th:-0.98,mx:290,my:510},
    {ax:320,ay:80,len:212,th:1.12,mx:130,my:510,bar:{x:110,y:330,w:200,h:16}},
    {ax:170,ay:110,len:258,th:-1.08,mx:380,my:510},
    {ax:486,ay:92,len:228,th:1.05,mx:130,my:510,bar:{x:320,y:300,w:210,h:16}},
    {ax:320,ay:70,len:272,th:1.25,mx:230,my:510}
  ];
  let best=store.get('ctbest',0)||0;
  let li=0,lives=3,score=0,state='play',cutT=0,msgT=0,msg='',loopOn=true,last=Date.now(),gt=0,flash=0,shake=0;
  let th=0,om=0,cx=0,cy=0,vx=0,vy=0,cut=null,swipe=[],swipeT=0,cutAt=null,tries=0;
  const L=()=>LV[li];

  el.innerHTML=`<div class="panel row" style="justify-content:space-around;gap:4px"><span>المستوى <b class="big" id="cl">1</b></span><span>النقط <b class="gold big" id="cs">0</b></span><span>القلوب <b class="bad big" id="clv">3</b></span><span class="gold">الأفضل <b class="big" id="cb">${best}</b></span></div>
  <div class="row"><canvas id="ctc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0d1b2e;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">اسحب صباعك على الحبل · خلّي الحلاوة تقع في بق الوحش</div>`;
  const cv=$('#ctc'),g=cv.getContext('2d');

  const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
  (()=>{const b=bgc.getContext('2d');
    const lg=b.createLinearGradient(0,0,0,H);lg.addColorStop(0,'#132743');lg.addColorStop(.55,'#0e1c30');lg.addColorStop(1,'#0a1524');
    b.fillStyle=lg;b.fillRect(0,0,W,H);
    let rg=b.createRadialGradient(W*.5,H*.12,20,W*.5,H*.12,420);rg.addColorStop(0,'rgba(90,170,255,.16)');rg.addColorStop(1,'rgba(90,170,255,0)');b.fillStyle=rg;b.fillRect(0,0,W,H);
    for(let i=0;i<70;i++){const x=Math.random()*W,y=Math.random()*H*.85,r=Math.random()*1.8+.6;b.fillStyle='rgba(190,225,255,'+(0.08+Math.random()*0.22).toFixed(2)+')';b.beginPath();b.arc(x,y,r,0,TAU);b.fill()}
    // أرضية
    const fg=b.createLinearGradient(0,FLOOR-14,0,H);fg.addColorStop(0,'#1d3a52');fg.addColorStop(1,'#0c1c2a');
    b.fillStyle=fg;b.fillRect(0,FLOOR-14,W,H-FLOOR+14);
    b.fillStyle='rgba(140,200,255,.16)';b.fillRect(0,FLOOR-14,W,3);
    // سقف كهف
    b.fillStyle='rgba(255,255,255,.05)';b.beginPath();b.moveTo(0,0);b.lineTo(W,0);b.lineTo(W,26);b.lineTo(W-60,44);b.lineTo(W-150,20);b.lineTo(60,52);b.lineTo(0,28);b.closePath();b.fill();
  })();

  const upd=()=>{const a=$('#cl',el);if(a)a.textContent=li+1;const b=$('#cs',el);if(b)b.textContent=score;const c=$('#clv',el);if(c)c.textContent=lives;const d=$('#cb',el);if(d)d.textContent=best};

  const pill=(x,y,txt,col,bg,size)=>{
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    g.font='bold '+(size||28)+'px system-ui,-apple-system,sans-serif';
    const tw=g.measureText(txt).width,pw=tw+44,ph=(size||28)*1.7;
    g.fillStyle=bg;g.beginPath();
    if(g.roundRect)g.roundRect(x-pw/2,y-ph/2,pw,ph,ph/2);else g.rect(x-pw/2,y-ph/2,pw,ph);
    g.fill();g.fillStyle=col;g.fillText(txt,x,y+2);
  };
  const heart=(x,y,s,on)=>{
    g.save();g.translate(x,y);g.scale(s/16,s/16);g.beginPath();
    g.moveTo(0,6);g.bezierCurveTo(-14,-6,-8,-16,0,-8);g.bezierCurveTo(8,-16,14,-6,0,6);
    g.closePath();g.fillStyle=on?'#ef5350':'rgba(255,255,255,.13)';g.fill();g.restore();
  };

  const anchorPos=()=>({x:L().ax,y:L().ay});
  const candyPos=()=>({x:L().ax+L().len*Math.sin(th),y:L().ay+L().len*Math.cos(th)});

  const resetLevel=(keepScore)=>{
    th=L().th;om=0;state='play';cut=null;cutAt=null;swipe=[];swipeT=0;msgT=0;msg='';flash=0;shake=0;
    const p=candyPos();cx=p.x;cy=p.y;vx=0;vy=0;
    if(!keepScore){}
    upd();
  };
  const nextLevel=()=>{li=(li+1)%LV.length;resetLevel()};
  const loseLife=()=>{lives--;if(lives<0)lives=0;shake=1;flash=1;buzz(60);beep(180,.18);
    if(lives<=0){state='over';if(score>best){best=score;store.set('ctbest',best)}msg='خلاص كده';msgT=1.2;upd()}
    else{state='retry';msg='راحت عليك';msgT=1.1}};

  const cutRope=(px,py)=>{
    if(state!=='play')return;
    const c=candyPos(),a=anchorPos();
    // نقطة القطع على الحبل
    const dx=c.x-a.x,dy=c.y-a.y,len2=dx*dx+dy*dy;
    let t=((px-a.x)*dx+(py-a.y)*dy)/len2;t=Math.max(0.06,Math.min(1,t));
    cutAt={x:a.x+dx*t,y:a.y+dy*t};
    const om2=om;
    vx=om2*L().len*Math.cos(th);
    vy=-om2*L().len*Math.sin(th);
    cx=c.x;cy=c.y;
    cut={t};state='fly';beep(720,.06);buzz(20);
  };

  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    if(msgT>0)msgT=Math.max(0,msgT-dt);
    if(flash>0)flash=Math.max(0,flash-dt*2.4);
    if(shake>0)shake=Math.max(0,shake-dt*2.2);
    if(state==='play'){
      om+=(-GRAV/L().len*Math.sin(th))*dt;
      om*=0.9992;
      th+=om*dt;
      const p=candyPos();cx=p.x;cy=p.y;
    }else if(state==='fly'){
      vy+=GRAV*dt;
      cx+=vx*dt;cy+=vy*dt;
      const r=15;
      if(cx<r){cx=r;vx=Math.abs(vx)*.72;beep(300,.04)}
      if(cx>W-r){cx=W-r;vx=-Math.abs(vx)*.72;beep(300,.04)}
      const bar=L().bar;
      if(bar&&cy+r>bar.y&&cy-r<bar.y+bar.h&&cx>bar.x&&cx<bar.x+bar.w){
        cy=bar.y-r;vy=-Math.abs(vy)*.55;vx*=.8;flash=.6;beep(240,.06);
      }
      const mx=L().mx,my=L().my;
      if(Math.hypot(cx-mx,cy-(my+14))<30){
        state='win';score+=10;beep(880,.12);buzz(30);msg='وصلت!';msgT=1.1;upd();
      }else if(cy>FLOOR-14){loseLife()}
    }else if(state==='win'||state==='retry'){
      if(msgT<=0){ if(state==='win')nextLevel(); else {resetLevel()} }
    }else if(state==='over'){
      if(msgT<=0){ /* ينتظر */ }
    }
    if(swipeT>0){swipeT=Math.max(0,swipeT-dt);if(swipeT<=0)swipe=[]}
  };

  const drawMonster=(mx,my,open)=>{
    g.save();
    g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(mx,my+48,64,15,0,0,TAU);g.fill();
    for(const sg of [-1,1]){
      g.fillStyle='#3fa25f';g.beginPath();g.ellipse(mx+sg*62,my+12,15,20,sg*0.4,0,TAU);g.fill();
    }
    const bg2=g.createRadialGradient(mx-16,my-20,10,mx,my,76);
    bg2.addColorStop(0,'#9ce79a');bg2.addColorStop(.62,'#48b96a');bg2.addColorStop(1,'#257c49');
    g.fillStyle=bg2;g.beginPath();g.ellipse(mx,my,66,56,0,0,TAU);g.fill();
    g.fillStyle='rgba(18,88,48,.32)';
    for(const sp of [[-34,-24,10],[28,-18,8],[-8,-38,7],[38,18,7],[-42,16,6],[10,30,5]]){g.beginPath();g.arc(mx+sp[0],my+sp[1],sp[2],0,TAU);g.fill()}
    const mo=open?1:0.5;
    g.fillStyle='#2f0d1a';g.beginPath();g.ellipse(mx,my+18,40,24*mo+10,0,0,TAU);g.fill();
    g.fillStyle='#b02a46';g.beginPath();g.ellipse(mx,my+24,30,12*mo+5,0,0,TAU);g.fill();
    g.fillStyle='#fff';
    for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(mx+i*14-6,my+2);g.lineTo(mx+i*14+6,my+2);g.lineTo(mx+i*14,my+13);g.closePath();g.fill()}
    for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(mx+i*14-5,my+34);g.lineTo(mx+i*14+5,my+34);g.lineTo(mx+i*14,my+24);g.closePath();g.fill()}
    for(const sg of [-1,1]){
      g.fillStyle='#fdfdfd';g.beginPath();g.arc(mx+sg*25,my-26,16,0,TAU);g.fill();
      g.fillStyle='#12202c';g.beginPath();g.arc(mx+sg*25+Math.max(-6,Math.min(6,(cx-mx)*0.07)),my-26+Math.max(-5,Math.min(5,(cy-my)*0.06)),7,0,TAU);g.fill();
      g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(mx+sg*25-3,my-30,2.6,0,TAU);g.fill();
    }
    g.restore();
  };
  const drawCandy=(x,y,rot)=>{
    g.save();g.translate(x,y);g.rotate(rot||0);
    g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,18,16,5,0,0,TAU);g.fill();
    for(const sg of [-1,1]){
      g.beginPath();g.moveTo(sg*15,0);
      for(let i=0;i<4;i++){const yy=-16+i*10.5;g.lineTo(sg*(30+(i%2?5:0)),yy);}
      g.lineTo(sg*15,0);g.closePath();
      const wg=g.createLinearGradient(sg*15,0,sg*34,0);wg.addColorStop(0,'#fbf7ee');wg.addColorStop(1,'#e2d8c6');
      g.fillStyle=wg;g.fill();
    }
    const bg2=g.createRadialGradient(-6,-7,3,0,0,20);bg2.addColorStop(0,'#ffb3c4');bg2.addColorStop(.55,'#e8436a');bg2.addColorStop(1,'#9c1836');
    g.fillStyle=bg2;g.beginPath();g.arc(0,0,18,0,TAU);g.fill();
    g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=4;g.lineCap='round';
    g.beginPath();g.arc(0,0,9,-1.3,1.4);g.stroke();
    g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2.5;
    g.beginPath();g.arc(0,0,4.5,-1.6,0.6);g.stroke();
    g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(-6.5,-7.5,4,0,TAU);g.fill();
    g.restore();
  };
  const drawRope=(a,c)=>{
    g.lineCap='round';
    g.strokeStyle='#7a5734';g.lineWidth=9;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(c.x,c.y);g.stroke();
    g.strokeStyle='#c99a63';g.lineWidth=6;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(c.x,c.y);g.stroke();
    g.strokeStyle='rgba(255,236,205,.7)';g.lineWidth=1.8;g.setLineDash([5,8]);
    g.beginPath();g.moveTo(a.x,a.y);g.lineTo(c.x,c.y);g.stroke();g.setLineDash([]);
    g.fillStyle='#2c3d52';g.beginPath();g.arc(a.x,a.y-6,13,0,TAU);g.fill();
    g.fillStyle='#8fa7c4';g.beginPath();g.arc(a.x,a.y-6,10,0,TAU);g.fill();
    g.fillStyle='#1b2735';g.beginPath();g.arc(a.x,a.y-6,6,0,TAU);g.fill();
  };
  const draw=()=>{
    g.save();
    if(shake>0){g.translate(rr(-1,1)*shake*7,rr(-1,1)*shake*7)}
    g.drawImage(bgc,0,0);
    const lv=L(),a=anchorPos();
    if(lv.bar){const b=lv.bar;const bg2=g.createLinearGradient(0,b.y,0,b.y+b.h);bg2.addColorStop(0,'#b07a45');bg2.addColorStop(1,'#7d5227');
      g.fillStyle=bg2;g.beginPath();if(g.roundRect)g.roundRect(b.x,b.y,b.w,b.h,6);else g.rect(b.x,b.y,b.w,b.h);g.fill();
      g.fillStyle='rgba(255,255,255,.18)';g.fillRect(b.x+4,b.y+2,b.w-8,2)}
    drawMonster(lv.mx,lv.my,state==='fly'||state==='win');
    if(state==='play'){
      const pu=0.55+0.45*Math.sin(gt*3.2);
      g.strokeStyle='rgba(255,225,120,'+(0.22+0.3*pu).toFixed(3)+')';
      g.lineWidth=3;g.setLineDash([9,8]);g.lineDashOffset=gt*14;
      g.beginPath();g.arc(lv.mx,lv.my+14,32,0,TAU);g.stroke();
      g.setLineDash([]);g.lineDashOffset=0;
    }
    if(state==='play'){
      const c=candyPos();drawRope(a,c);drawCandy(c.x,c.y,th*0.5);
    }else if(state==='fly'||state==='win'){
      if(cutAt){drawRope(a,cutAt);}
      drawCandy(cx,cy,0);
    }else{ drawCandy(cx,cy,0); }
    // أثر السحب
    if(swipe.length>1){
      g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=6;g.lineCap='round';g.beginPath();
      g.moveTo(swipe[0][0],swipe[0][1]);for(let i=1;i<swipe.length;i++)g.lineTo(swipe[i][0],swipe[i][1]);g.stroke();
    }
    if(flash>0){g.fillStyle='rgba(255,80,80,'+(flash*0.22).toFixed(3)+')';g.fillRect(0,0,W,H)}
    // قلوب
    for(let i=0;i<3;i++)heart(38+i*34,40,16,i<lives);
    if(msgT>0&&msg)pill(W/2,H/2-40,msg,'#fff','rgba(10,17,28,.82)',34);
    if(state==='over'){
      pill(W/2,H/2-30,'مجموعك '+score,'#ffe08a','rgba(10,17,28,.85)',34);
      pill(W/2,H/2+34,'الأفضل '+best,'#cfd8e6','rgba(10,17,28,.7)',24);
      pill(W/2,H/2+96,'دوس تلعب تاني','#0d2b20','rgba(255,255,255,.9)',24);
    }
    g.restore();
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  const segHit=(p1,p2,p3,p4)=>{
    const d=(p2[0]-p1[0])*(p4[1]-p3[1])-(p2[1]-p1[1])*(p4[0]-p3[0]);
    if(Math.abs(d)<1e-6)return false;
    const t=((p3[0]-p1[0])*(p4[1]-p3[1])-(p3[1]-p1[1])*(p4[0]-p3[0]))/d;
    const u=((p3[0]-p1[0])*(p2[1]-p1[1])-(p3[1]-p1[1])*(p2[0]-p1[0]))/d;
    return t>=0&&t<=1&&u>=0&&u<=1;
  };
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='over'){li=0;lives=3;score=0;resetLevel();return}
    try{cv.setPointerCapture(e.pointerId)}catch(_){}
    swipe=[pos(e)];swipeT=.4;draw();
  });
  cv.addEventListener('pointermove',e=>{
    if(e.cancelable)e.preventDefault();
    const p=pos(e);
    if(swipe.length){const l=swipe[swipe.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])>4){swipe.push(p);swipeT=.4}}
    if(state==='play'&&swipe.length>1){
      const a=anchorPos(),c=candyPos();
      const l=swipe[swipe.length-2],n=swipe[swipe.length-1];
      if(segHit(l,n,[a.x,a.y],[c.x,c.y]))cutRope(n[0],n[1]);
    }
    draw();
  });
  const up=()=>{swipeT=.25};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);

  resetLevel();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-last)/1000);last=nn;step(dt);draw()});

  window.__ct={state:()=>state,level:()=>li,lives:()=>lives,score:()=>score,candy:()=>({x:cx,y:cy,vx,vy}),
    anchor:()=>anchorPos(),mouth:()=>({x:L().mx,y:L().my}),theta:()=>th,omega:()=>om,
    cut:(x,y)=>cutRope(x,y),step:(k)=>{for(let i=0;i<(k||1);i++)step(1/60)},
    render:draw,reset:()=>{li=0;lives=3;score=0;resetLevel()},off:()=>{loopOn=false},run:()=>{loopOn=true;last=Date.now()}};
});
