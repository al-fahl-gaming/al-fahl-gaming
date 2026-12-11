/* ===== لعبة البوميرانج ===== */
add('boom','لعبة البوميرانج','🌀','ألعاب مهارة','ارمي البوميرانج واستقبله وهو راجع — الريح بتغيّر مكان رجعته، اتحرك تحته بسرعة',el=>{
  const W=640,H=420,TAU=6.2831853,GY=330;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('boombest',0)||0;
  let px=W/2, state='ready', t=0, dur=1.6, reach=240, lift=170, wind=0, dir=1;
  let power=0, charging=false, score=0, streak=0, lives=3, over=false;
  let msg='اسحب على الشاشة تتحرك، وامسك «ارمي» تشحن الرمية', trail=[], spin=0, flash=0, flashTxt='';
  let lx=px, launchDir=1, perfect=0, paused=false;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 6px;font-size:12px;text-align:center;padding:8px 4px">
    <span>مسكات <b class="gold" id="bms" style="font-size:18px">0</b></span>
    <span>متتالية <b class="gold" id="bmt" style="font-size:18px">0</b></span>
    <span>مثالية <b class="gold" id="bmp" style="font-size:18px">0</b></span>
    <span>أحسن <b id="bmb" style="font-size:18px">${best}</b></span></div>
  <div class="row"><canvas id="bmc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#f6c98a;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="row" style="display:flex;gap:10px;max-width:400px;margin:8px auto 0">
    <button class="btn" id="bmgo" style="flex:1.4;font-size:20px;padding:14px">🌀 ارمي</button>
    <button class="btn alt" id="bmrs" style="flex:1;font-size:17px;padding:14px">من جديد</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="bmh">${msg}</div>`;
  const cv=$('#bmc',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#bms',el);if(a)a.textContent=score;
    const b=$('#bmt',el);if(b)b.textContent=streak;
    const p=$('#bmp',el);if(p)p.textContent=perfect;
    const c=$('#bmb',el);if(c)c.textContent=best;
    const d=$('#bmh',el);if(d)d.textContent=msg;
  };

  const pathX=u=>lx+launchDir*reach*Math.sin(Math.PI*u)+wind*u*u;
  const pathY=u=>GY-74-lift*Math.sin(Math.PI*u);

  const reset=()=>{
    px=W/2;state='ready';t=0;power=0;charging=false;score=0;streak=0;perfect=0;lives=3;over=false;trail=[];flash=0;
    msg='اسحب على الشاشة تتحرك، وامسك «ارمي» تشحن الرمية';upd();draw();
  };

  const throwNow=()=>{
    if(state!=='ready'||over)return;
    const p=Math.max(.25,power);
    dur=1.05+p*0.95; lift=110+p*120;
    const mag=rr(70,Math.min(195,95+streak*22));
    wind=Math.random()<0.5?-mag:mag;
    launchDir=px<=W/2?1:-1;
    const room=launchDir>0?(W-px-70):(px-70);
    reach=Math.max(80,Math.min(170+p*150,room));
    lx=px; t=0; state='air'; trail=[]; spin=0;
    power=0; charging=false;
    msg=wind>0?'الريح هترجعها يمين — اتحرك ناحية اليمين':'الريح هترجعها شمال — اتحرك ناحية الشمال';
    upd();
  };

  const caught=()=>{
    const d=Math.abs(pathX(1)-px);
    score++; streak++;
    let ex='';
    if(d<16){perfect++;score++;ex=' مسكة مثالية!'}
    if(streak>best){best=streak;store.set('boombest',best)}
    flash=1;flashTxt=d<16?'مثالية!':'مسكتها!';
    msg='مسكتها!'+ex+' متتالية '+streak;
    state='ready';t=0;upd();
  };

  const missed=()=>{
    lives--;streak=0;state='ready';t=0;
    flash=1;flashTxt='فاتت';
    if(lives<=0){over=true;msg='خلاص — مسكت '+score+' مرة. دوس «من جديد»';}
    else msg='فاتت! فاضل '+lives+' محاولات';
    upd();
  };

  const step=dt=>{
    if(over)return;
    if(charging&&state==='ready'){power=Math.min(1,power+1.15*dt)}
    if(state!=='air')return;
    t+=dt; spin+=9*dt;
    const u=Math.min(1,t/dur);
    const bx=pathX(u),by=pathY(u);
    trail.push({x:bx,y:by,a:1});
    if(trail.length>26)trail.shift();
    for(const q of trail)q.a-=dt*1.6;
    if(u>=0.86&&Math.abs(bx-px)<44){caught();return}
    if(u>=1){missed();return}
  };

  const drawPerson=()=>{
    const x=px,y=GY;
    g.fillStyle='rgba(120,70,20,.22)';g.beginPath();g.ellipse(x,y+4,26,7,0,0,TAU);g.fill();
    g.save();g.translate(x,y);g.scale(1.6,1.6);
    g.lineCap='round';
    g.strokeStyle='#2b2b46';g.lineWidth=6;
    g.beginPath();g.moveTo(-6,-26);g.lineTo(-9,-1);g.moveTo(6,-26);g.lineTo(9,-1);g.stroke();
    g.strokeStyle='#2f6fbf';g.lineWidth=11;
    g.beginPath();g.moveTo(0,-26);g.lineTo(0,-52);g.stroke();
    g.strokeStyle='#e8b98a';g.lineWidth=6;
    g.beginPath();g.moveTo(0,-46);g.lineTo(13,-60);g.stroke();
    g.fillStyle='#e8b98a';g.beginPath();g.arc(0,-61,9,0,TAU);g.fill();
    g.fillStyle='#1f1f33';g.beginPath();g.arc(0,-64,9.5,Math.PI*1.02,Math.PI*2.06);g.fill();
    g.fillStyle='#fff';g.beginPath();g.arc(3,-59,1.6,0,TAU);g.fill();
    g.restore();
  };

  const drawBoom=(x,y,rot,sc)=>{
    g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);
    g.lineCap='round';
    g.strokeStyle='#5b3216';g.lineWidth=9;
    g.beginPath();g.moveTo(-16,7);g.lineTo(0,-2);g.lineTo(16,7);g.stroke();
    g.strokeStyle='#b3702f';g.lineWidth=5.5;
    g.beginPath();g.moveTo(-16,7);g.lineTo(0,-2);g.lineTo(16,7);g.stroke();
    g.fillStyle='#ffd88a';g.beginPath();g.arc(0,-2,3.4,0,TAU);g.fill();
    g.restore();
  };

  const draw=()=>{
    const sky=g.createLinearGradient(0,0,0,GY);
    sky.addColorStop(0,'#ffd9a6');sky.addColorStop(.5,'#ffbe80');sky.addColorStop(1,'#f5a06b');
    g.fillStyle=sky;g.fillRect(0,0,W,GY);
    g.fillStyle='rgba(255,248,214,.85)';g.beginPath();g.arc(W*0.76,104,54,0,TAU);g.fill();
    g.fillStyle='rgba(255,240,190,.32)';g.beginPath();g.arc(W*0.76,104,84,0,TAU);g.fill();
    // birds
    g.strokeStyle='rgba(90,50,30,.55)';g.lineWidth=3;g.lineCap='round';
    for(let i=0;i<3;i++){const bx=90+i*46,by=96+i*16;g.beginPath();g.moveTo(bx-9,by);g.quadraticCurveTo(bx,by-7,bx+9,by);g.stroke()}
    // far dunes
    g.fillStyle='#cf7a4f';
    g.beginPath();g.moveTo(0,GY);
    for(let x=0;x<=W;x+=20){g.lineTo(x,GY-46-30*Math.sin(x/150)-14*Math.sin(x/61))}
    g.lineTo(W,GY);g.closePath();g.fill();
    // palm silhouettes
    for(const p of [{x:110,s:1},{x:540,s:.8}]){
      const hx=p.x,hy=GY-46;
      g.strokeStyle='#7a4526';g.lineWidth=8*p.s;
      g.beginPath();g.moveTo(hx,hy);g.quadraticCurveTo(hx+8*p.s,hy-46*p.s,hx+2*p.s,hy-82*p.s);g.stroke();
      g.strokeStyle='#3f6b34';g.lineWidth=7*p.s;
      for(let k=0;k<5;k++){const a=-2.6+k*0.62;g.beginPath();g.moveTo(hx+2*p.s,hy-82*p.s);g.quadraticCurveTo(hx+2*p.s+Math.cos(a)*34*p.s,hy-82*p.s+Math.sin(a)*20*p.s,hx+2*p.s+Math.cos(a)*62*p.s,hy-82*p.s+Math.sin(a)*40*p.s);g.stroke()}
    }
    // ground
    const sand=g.createLinearGradient(0,GY,0,H);
    sand.addColorStop(0,'#e8b271');sand.addColorStop(1,'#d29a58');
    g.fillStyle=sand;g.fillRect(0,GY,W,H-GY);
    g.fillStyle='#f0c489';g.beginPath();g.moveTo(0,GY);g.quadraticCurveTo(W*0.5,GY-10,W,GY+4);g.lineTo(W,GY+18);g.lineTo(0,GY+18);g.closePath();g.fill();
    g.strokeStyle='rgba(140,90,40,.22)';g.lineWidth=2;
    for(let i=0;i<4;i++){const yy=GY+34+i*16;g.beginPath();g.moveTo(0,yy);g.quadraticCurveTo(W/2,yy-9,W,yy+5);g.stroke()}
    // wind hint
    if(state==='air'){
      g.fillStyle='rgba(70,40,20,.55)';g.font='bold 22px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
      g.fillText(wind>0?'الريح يمين':'الريح شمال',W/2,34);
      const wv=Math.min(1,Math.abs(wind)/195);
      g.fillStyle='rgba(255,255,255,.35)';g.fillRect(W/2-80,54,160,7);
      g.fillStyle='rgba(120,40,20,.65)';g.fillRect(W/2-80,54,160*wv,7);
    }
    drawPerson();
    if(state==='air'){
      const u=Math.min(1,t/dur),bx=pathX(u),by=pathY(u);
      g.fillStyle='rgba(120,70,20,.2)';g.beginPath();g.ellipse(bx,GY+8,18-Math.min(11,(GY-by)/26),5,0,0,TAU);g.fill();
      for(const q of trail){if(q.a<=0)continue;g.fillStyle='rgba(255,255,255,'+(q.a*0.4)+')';g.beginPath();g.arc(q.x,q.y,4*q.a+1,0,TAU);g.fill()}
      drawBoom(bx,by,spin,1.35);
    } else if(state==='ready'&&!over){
      drawBoom(px+20,GY-72,0.35,1.15);
      if(power>0){
        g.fillStyle='rgba(30,18,10,.4)';g.fillRect(W/2-100,H-26,200,13);
        g.fillStyle='#ffd86b';g.fillRect(W/2-100,H-26,200*power,13);
        g.strokeStyle='rgba(60,30,10,.7)';g.lineWidth=2;g.strokeRect(W/2-100,H-26,200,13);
      }
    }
    // lives plate
    g.fillStyle='rgba(40,22,12,.42)';g.beginPath();g.roundRect?g.roundRect(14,14,3*24+16,30,10):g.rect(14,14,88,30);g.fill();
    for(let i=0;i<3;i++){
      g.beginPath();g.arc(32+i*24,29,8,0,TAU);
      g.fillStyle=i<lives?'#ff6b5e':'rgba(255,255,255,.22)';g.fill();
    }
    if(flash>0){
      g.fillStyle='rgba(255,255,255,'+(flash*0.3)+')';g.fillRect(0,0,W,H);
      g.fillStyle='rgba(70,30,10,'+Math.min(1,flash)+')';g.font='bold 32px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
      g.fillText(flashTxt,W/2,H*0.3);
    }
    if(over){
      g.fillStyle='rgba(25,14,18,.8)';g.fillRect(0,H/2-60,W,120);
      g.fillStyle='#ffd86b';g.font='bold 34px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
      g.fillText('مسكت '+score+' مرة',W/2,H/2-18);
      g.fillStyle='#fff3e0';g.font='bold 20px system-ui,sans-serif';
      g.fillText('أحسن متتالية '+best+' • مثالية '+perfect,W/2,H/2+24);
    }
  };

  let dragging=false;
  const toX=e=>{const r=cv.getBoundingClientRect();return (e.clientX-r.left)*(W/r.width)};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();dragging=true;px=Math.max(46,Math.min(W-46,toX(e)));try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',e=>{if(!dragging)return;e.preventDefault();px=Math.max(46,Math.min(W-46,toX(e)))});
  cv.addEventListener('pointerup',()=>{dragging=false});
  cv.addEventListener('pointercancel',()=>{dragging=false});

  const go=$('#bmgo',el);
  const down=e=>{e.preventDefault();if(over||state!=='ready')return;charging=true;power=Math.max(power,0.02)};
  const up=e=>{e.preventDefault();if(charging&&state==='ready'&&!over)throwNow();charging=false};
  go.addEventListener('pointerdown',down);
  go.addEventListener('pointerup',up);
  go.addEventListener('pointercancel',up);
  go.addEventListener('pointerleave',up);
  $('#bmrs',el).addEventListener('click',()=>{reset()});

  every(40,()=>{
    if(!paused){step(.02);step(.02);if(flash>0)flash=Math.max(0,flash-0.03)}
    upd();draw();
  });

  window.__boomdbg=()=>({px,state,t,dur,wind,score,streak,lives,over,power,perfect,bx:state==='air'?pathX(Math.min(1,t/dur)):null,ret:lx+wind});
  window.__boomcharge=v=>{charging=v;if(v&&state==='ready')power=0.02};
  window.__boomset=v=>{power=v;throwNow()};
  window.__boomstep=n=>{for(let i=0;i<(n||1);i++){step(.02);step(.02)}draw()};
  window.__boommove=x=>{px=Math.max(46,Math.min(W-46,x))};
  window.__boomreset=()=>reset();
  window.__boompause=v=>{paused=!!v};

  upd();draw();
});
