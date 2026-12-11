/* ===== الهبوط بالمظلة ===== */
add('parachute','الهبوط بالمظلة','🪂','ألعاب مهارة','اسحب يمين وشمال عشان توجّه المظلة وتنزل على الدايرة اللي في الأرض',el=>{
  const W=640,H=620,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('pcbest',0)||0;
  let px=320,vx=0,alt=1000,wind=0,windT=0,windGoal=0,tx=320,state='fall',res=null,
      drag=null,parts=[],pops=[],clouds=[],birds=[],clock=Date.now(),loopOn=true,newBest=false,pts=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>الارتفاع <b class="gold" id="pca" style="font-size:19px">1000</b> م</span>
    <span>الريح <b id="pcw" style="font-size:19px">0</b></span>
    <span>الأفضل <b class="gold" id="pcb" style="font-size:19px">${best}</b></span></div>
  <div class="row"><canvas id="pcc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0b1a2e;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">اسحب صباعك يمين أو شمال والمظلة تتحرك معاك — خد بالك من الريح ونزّل على الدايرة</div>`;
  const cv=$('#pcc',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#pca',el);if(a)a.textContent=Math.max(0,Math.round(alt));
    const b=$('#pcw',el);if(b)b.textContent=(wind>0?'→ ':'← ')+Math.abs(wind*10).toFixed(0);
    const c=$('#pcb',el);if(c)c.textContent=Math.max(best,pts)};

  for(let i=0;i<7;i++)clouds.push({x:rr(-200,1000),y:rr(40,260),s:rr(.7,1.5),a:rr(.5,.8)});
  for(let i=0;i<4;i++)birds.push({x:rr(-200,900),y:rr(120,300),s:rr(.7,1.2),p:rr(0,TAU)});
  const groundTop=()=>620-Math.pow(1-alt/1000,1.5)*196;
  const tScale=()=>0.55+Math.pow(1-alt/1000,1.4)*1.25;

  const draw=()=>{
    const gt=groundTop();
    // سما
    const sky=g.createLinearGradient(0,0,0,H);
    sky.addColorStop(0,'#1d3a6b');sky.addColorStop(.45,'#4f86c6');sky.addColorStop(.8,'#9fd0ea');sky.addColorStop(1,'#dff0f7');
    g.fillStyle=sky;g.fillRect(0,0,W,H);
    // شمس
    g.shadowColor='#fff3c4';g.shadowBlur=50;g.fillStyle='#fff8d8';g.beginPath();g.arc(520,90,34,0,TAU);g.fill();g.shadowBlur=0;
    // سحاب
    for(const c of clouds){
      g.globalAlpha=c.a;g.fillStyle='#ffffff';
      g.beginPath();g.ellipse(c.x,c.y,58*c.s,20*c.s,0,0,TAU);
      g.ellipse(c.x-36*c.s,c.y+6*c.s,30*c.s,13*c.s,0,0,TAU);
      g.ellipse(c.x+36*c.s,c.y+5*c.s,28*c.s,12*c.s,0,0,TAU);g.fill();g.globalAlpha=1;
    }
    // طيور
    g.strokeStyle='rgba(30,40,70,.5)';g.lineWidth=2;
    for(const b of birds){
      const w=7*b.s,fl=Math.sin(b.p+Date.now()/400)*3.4*b.s;
      g.beginPath();g.moveTo(b.x-w,b.y);g.quadraticCurveTo(b.x,b.y-fl,b.x+w,b.y);g.stroke();
    }
    // أرض
    const gr=g.createLinearGradient(0,gt,0,H);
    gr.addColorStop(0,'#7ed957');gr.addColorStop(1,'#2f7a3d');
    g.fillStyle=gr;g.fillRect(0,gt,W,H-gt);
    g.fillStyle='rgba(255,255,255,.22)';g.fillRect(0,gt,W,3);
    // شجر على الأرض
    for(let i=0;i<9;i++){
      const x=((i*97+37)%W);
      const s=0.5+Math.pow(1-alt/1000,1.4)*1.1;
      const y=gt+34+((i*53)%60)*s;
      g.fillStyle='#2b6b36';g.beginPath();g.arc(x,y,15*s,0,TAU);g.fill();
      g.fillStyle='#3d8a45';g.beginPath();g.arc(x-4*s,y-5*s,11*s,0,TAU);g.fill();
    }
    // الهدف
    const ts=tScale(), tcx=tx, tcy=gt+52;
    for(let k=4;k>=1;k--){
      g.fillStyle=k%2?'#ffffff':'#e04a3c';
      g.beginPath();g.ellipse(tcx,tcy,46*ts*k/4,20*ts*k/4,0,0,TAU);g.fill();
    }
    g.fillStyle='#ffd166';g.beginPath();g.ellipse(tcx,tcy,7*ts,4*ts,0,0,TAU);g.fill();
    // المظلة
    const sway=Math.max(-0.3,Math.min(0.3,vx*0.006));
    g.save();g.translate(px,250);g.rotate(sway);
    // خيوط
    g.strokeStyle='rgba(240,245,255,.8)';g.lineWidth=2;
    for(const s of [-1,-0.55,0,0.55,1]){
      g.beginPath();g.moveTo(s*56,-8);g.lineTo(0,58);g.stroke();
    }
    // القبة
    const can=g.createLinearGradient(0,-70,0,10);
    can.addColorStop(0,'#ff8a65');can.addColorStop(1,'#d8412f');
    g.fillStyle=can;
    g.beginPath();g.ellipse(0,-8,60,48,0,Math.PI,TAU);g.fill();
    g.save();
    g.beginPath();g.ellipse(0,-8,60,48,0,Math.PI,TAU);g.clip();
    g.fillStyle='#ffffff';
    for(let x=-60;x<60;x+=24)g.fillRect(x,-58,12,60);
    g.fillStyle='rgba(255,255,255,.55)';g.fillRect(-60,-14,120,8);
    g.restore();
    g.strokeStyle='rgba(120,20,10,.35)';g.lineWidth=2;
    g.beginPath();g.ellipse(0,-8,60,48,0,Math.PI,TAU);g.stroke();
    // الشخص
    g.fillStyle='#f3c39a';g.beginPath();g.arc(0,74,11,0,TAU);g.fill();
    g.fillStyle='#2b2b3a';g.beginPath();g.arc(0,70,11,Math.PI*1.05,Math.PI*1.95);g.fill();
    g.strokeStyle='#3a6ea5';g.lineWidth=13;g.lineCap='round';
    g.beginPath();g.moveTo(0,86);g.lineTo(0,112);g.stroke();
    g.strokeStyle='#2c3e70';g.lineWidth=7;
    g.beginPath();g.moveTo(0,112);g.lineTo(-9,128);g.moveTo(0,112);g.lineTo(9,128);g.stroke();
    g.restore();

    // عدّاد الارتفاع
    const bx=W-30,by=96,bh=300;
    g.fillStyle='rgba(10,14,26,.35)';g.beginPath();if(g.roundRect)g.roundRect(bx,by,16,bh,8);else g.rect(bx,by,16,bh);g.fill();
    const fr2=1-alt/1000;
    g.fillStyle='#8ef0a8';g.beginPath();if(g.roundRect)g.roundRect(bx+3,by+bh-(bh-6)*fr2+3,10,(bh-6)*fr2-3,5);else g.rect(bx+3,by+bh-(bh-6)*fr2+3,10,(bh-6)*fr2-3);g.fill();
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';


    // شرارات وأرقام
    for(const p of parts){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()}
    g.globalAlpha=1;
    for(const p of pops){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.font='bold 26px system-ui,-apple-system,sans-serif';g.textAlign='center';g.fillText(p.txt,p.x,p.y);g.globalAlpha=1}
    g.globalAlpha=1;

    if(state==='over'){
      g.fillStyle='rgba(8,14,24,.72)';g.fillRect(0,0,W,H);
      g.fillStyle='rgba(26,32,54,.97)';g.beginPath();if(g.roundRect)g.roundRect(W/2-186,H/2-158,372,316,26);else g.rect(W/2-186,H/2-158,372,316);g.fill();
      g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=2;g.stroke();
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#fff';g.font='bold 34px system-ui,-apple-system,sans-serif';g.fillText(res&&res.perfect?'هبوط مثالي':'هبطت',W/2,H/2-104);
      g.fillStyle='#ffd166';g.font='bold 48px system-ui,-apple-system,sans-serif';g.fillText(pts+' نقطة',W/2,H/2-40);
      g.fillStyle='#cfd8e6';g.font='bold 20px system-ui,-apple-system,sans-serif';
      g.fillText(res?(res.d<0.4?'على الدايرة بالظبط':res.d<1?'قريب أوي':res.d<1.8?'قريب':'بعيد عن الدايرة'):'',W/2,H/2+4);
      g.fillStyle=newBest?'#8ef0a8':'#cfd8e6';
      g.fillText(newBest?'أحسن نتيجة ليك':'الأفضل '+Math.max(best,pts),W/2,H/2+40);
      const tw=g.measureText('تاني').width+56;
      g.fillStyle='rgba(255,255,255,.93)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+74,tw,52,26);else g.rect(W/2-tw/2,H/2+74,tw,52);
      g.fill();
      g.fillStyle='#0d2b20';g.font='bold 28px system-ui,-apple-system,sans-serif';g.fillText('تاني',W/2,H/2+101);
    }
  };

  /* ---------- المنطق ---------- */
  const reset=()=>{px=320;vx=0;alt=1000;wind=0;windT=0;windGoal=rr(-.7,.7);tx=rr(210,430);
    state='fall';res=null;drag=null;parts=[];pops=[];pts=0;newBest=false;upd()};

  const land=()=>{
    const d=Math.abs(px-tx)/ (46*tScale());
    pts=d<0.4?100:d<1?70:d<1.8?40:15;
    res={d,perfect:d<0.4};
    state='over';
    if(pts>best){best=pts;store.set('pcbest',best);newBest=true}
    for(let i=0;i<18;i++)parts.push({x:tx+rr(-40,40),y:groundTop()+52+rr(-10,10),vx:rr(-2.4,2.4),vy:rr(-3,-.4),r:rr(2,4.4),life:1,col:i%2?'#ffd166':'#ffffff'});
    pops.push({x:px,y:300,txt:pts+' نقطة',life:1,col:'#ffd166'});
    beep(600,.1);upd();
  };

  const step=(dt)=>{
    if(!loopOn)return;
    for(const p of parts){p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=0.18*dt*60;p.life-=dt*1.4}
    parts=parts.filter(p=>p.life>0);
    for(const p of pops){p.y-=28*dt;p.life-=dt*1.05}
    pops=pops.filter(p=>p.life>0);
    if(state!=='fall')return;
    // ريح
    windT+=dt;
    if(windT>2.4){windT=0;windGoal=rr(-1,1)}
    wind+=(windGoal-wind)*Math.min(1,dt*1.1);
    // تحكم
    if(drag!==null){
      const target=(drag-px)*3.2;
      vx+=(Math.max(-120,Math.min(120,target))-vx)*Math.min(1,dt*6.5);
    } else {
      vx*=Math.pow(0.97,dt*60);
    }
    vx+=wind*16*dt;
    px+=vx*dt;
    if(px<20){px=20;vx=Math.abs(vx)*0.3}
    if(px>W-20){px=W-20;vx=-Math.abs(vx)*0.3}
    // نزول
    alt-=42*dt;
    if(alt<=0){alt=0;land();return}
    upd();
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return (e.clientX-r.left)*W/r.width};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='over'){reset();draw();return}
    drag=pos(e);
    try{cv.setPointerCapture(e.pointerId)}catch(err){}
  });
  cv.addEventListener('pointermove',e=>{
    if(drag===null)return;
    if(e.cancelable)e.preventDefault();
    drag=pos(e);
  });
  const up=()=>{drag=null};
  cv.addEventListener('pointerup',up);
  cv.addEventListener('pointercancel',up);
  cv.addEventListener('pointerleave',up);

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__pc={state:()=>state,alt:()=>alt,x:()=>px,vx:()=>vx,target:()=>tx,wind:()=>wind,
    setWind:(w)=>{wind=w;windGoal=w},setX:(x)=>{px=x},setTarget:(x)=>{tx=x},setAlt:(a)=>{alt=a},pts:()=>pts,best:()=>best,
    dragTo:(x)=>{drag=x},release:()=>{drag=null},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    reset,render:draw,off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()}};
});
