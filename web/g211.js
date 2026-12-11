/* ===== قفز الحبل ===== */
add('rope','قفز الحبل','🪢','ألعاب سرعة','دوس في الوقت الصح تقفز والحبل بيعدّي من تحت رجلك',el=>{
  const W=640,H=620,TAU=6.2831853,GY=500;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('rpbest',0)||0;
  let phi=Math.PI,sp=0.072,score=0,hearts=3,state='play',gt=0,air=false,py=0,vy=0,
      lastJump=-99,perfect=0,parts=[],pops=[],flash=0,shakeT=0,loopOn=true,clock=Date.now(),wob=0,missT=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>قفزات <b class="gold" id="rps" style="font-size:19px">0</b></span>
    <span>قلوب <b id="rph" style="font-size:19px">3</b></span>
    <span>الأفضل <b class="gold" id="rpb" style="font-size:19px">${best}</b></span></div>
  <div class="row"><canvas id="rpv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0b1220;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">دوس على الشاشة تقفز — الحبل بيلف حواليك وكل لفة لازم تكون في الهوا، وكل ما تقفز أسرع النقاط تزيد</div>`;
  const cv=$('#rpv'),g=cv.getContext('2d');
  const upd=()=>{const a=$('#rps',el);if(a)a.textContent=score;const b=$('#rph',el);if(b)b.textContent=hearts;
    const c=$('#rpb',el);if(c)c.textContent=Math.max(best,score)};

  /* ---------- خلفية ---------- */
  const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
  (()=>{const b=bgc.getContext('2d');
    const sky=b.createLinearGradient(0,0,0,GY);sky.addColorStop(0,'#3f8fd6');sky.addColorStop(.6,'#8ec9e8');sky.addColorStop(1,'#d7ecf4');
    b.fillStyle=sky;b.fillRect(0,0,W,GY);
    const sg=b.createRadialGradient(120,80,10,120,80,150);sg.addColorStop(0,'rgba(255,250,200,.95)');sg.addColorStop(.5,'rgba(255,250,200,.3)');sg.addColorStop(1,'rgba(255,250,200,0)');
    b.fillStyle=sg;b.fillRect(0,0,340,300);
    b.fillStyle='#fff8c8';b.beginPath();b.arc(120,80,34,0,TAU);b.fill();
    for(const c of [[420,70,34],[500,110,24],[240,130,28]]){
      b.fillStyle='rgba(255,255,255,.9)';b.beginPath();
      b.arc(c[0],c[1],c[2],0,TAU);b.arc(c[0]+c[2]*.9,c[1]+6,c[2]*.7,0,TAU);b.arc(c[0]-c[2]*.9,c[1]+7,c[2]*.6,0,TAU);b.fill();
    }
    // سور المدرسة
    b.fillStyle='#e8e2d0';b.fillRect(0,250,W,190);
    b.fillStyle='#d6cfb8';b.fillRect(0,250,W,10);
    for(let x=0;x<W;x+=64){b.fillStyle='rgba(0,0,0,.06)';b.fillRect(x,260,2,180)}
    b.strokeStyle='rgba(0,0,0,.10)';b.lineWidth=3;
    for(let y=300;y<440;y+=46){b.beginPath();b.moveTo(0,y);b.lineTo(W,y);b.stroke()}
    // شباك
    for(const wx2 of [70,470]){
      b.fillStyle='#8fa3ad';b.beginPath();if(b.roundRect)b.roundRect(wx2,286,110,84,6);else b.rect(wx2,286,110,84);b.fill();
      b.fillStyle='#5f7d8c';b.beginPath();if(b.roundRect)b.roundRect(wx2+6,292,98,72,4);else b.rect(wx2+6,292,98,72);b.fill();
      b.fillStyle='rgba(255,255,255,.22)';b.beginPath();b.moveTo(wx2+10,364);b.lineTo(wx2+56,292);b.lineTo(wx2+80,292);b.lineTo(wx2+34,364);b.closePath();b.fill();
      b.fillStyle='#8fa3ad';b.fillRect(wx2+52,286,6,84);b.fillRect(wx2,326,110,6);
    }
    // الأرضية
    const gr=b.createLinearGradient(0,GY,0,H);gr.addColorStop(0,'#8d9aa2');gr.addColorStop(.15,'#7d8a93');gr.addColorStop(1,'#5e6a73');
    b.fillStyle=gr;b.fillRect(0,GY,W,H-GY);
    b.fillStyle='#9aa7ae';b.fillRect(0,GY,W,8);
    b.strokeStyle='rgba(255,255,255,.28)';b.lineWidth=4;
    b.beginPath();b.moveTo(0,540);b.lineTo(W,540);b.stroke();
    b.beginPath();b.moveTo(0,596);b.lineTo(W,596);b.stroke();
    b.strokeStyle='rgba(255,255,255,.18)';b.lineWidth=3;
    for(let x=40;x<W;x+=120){b.beginPath();b.moveTo(x,548);b.lineTo(x-16,592);b.stroke()}
    // ظل ثابت تحت
    const sh=b.createRadialGradient(320,GY+6,6,320,GY+6,90);
    sh.addColorStop(0,'rgba(0,0,0,.28)');sh.addColorStop(1,'rgba(0,0,0,0)');
    b.fillStyle=sh;b.beginPath();b.ellipse(320,GY+6,90,18,0,0,TAU);b.fill();
  })();

  /* ---------- رسم ---------- */
  const ropePts=()=>{
    const hx1=272,hy1=408,hx2=368,hy2=408;
    const bx=320+128*Math.sin(phi),by=GY-6+46*Math.cos(phi);
    return {hx1,hy1,hx2,hy2,bx,by,back:Math.cos(phi)<0};
  };
  const drawRope=(front)=>{
    const p=ropePts();
    if(p.back===front)return;
    const k=front?1:0.42;
    g.save();
    g.strokeStyle='rgba(30,40,60,'+(0.28*k).toFixed(2)+')';g.lineWidth=9;g.lineCap='round';
    g.beginPath();g.moveTo(p.hx1,p.hy1);g.quadraticCurveTo(p.bx,p.by,p.hx2,p.hy2);g.stroke();
    g.strokeStyle='rgba(255,214,90,'+(0.95*k).toFixed(2)+')';g.lineWidth=5;
    g.beginPath();g.moveTo(p.hx1,p.hy1);g.quadraticCurveTo(p.bx,p.by,p.hx2,p.hy2);g.stroke();
    g.strokeStyle='rgba(255,255,255,'+(0.55*k).toFixed(2)+')';g.lineWidth=1.8;
    g.beginPath();g.moveTo(p.hx1,p.hy1);g.quadraticCurveTo(p.bx,p.by,p.hx2,p.hy2);g.stroke();
    g.restore();
  };
  const drawKid=()=>{
    const y=GY-py;
    g.save();
    // ظل
    const sc=Math.max(0.35,1-py/220);
    g.fillStyle='rgba(0,0,0,'+(0.22*sc).toFixed(2)+')';
    g.beginPath();g.ellipse(320,GY+4,34*sc,9*sc,0,0,TAU);g.fill();
    // رجلين
    g.strokeStyle='#2b3a55';g.lineWidth=11;g.lineCap='round';
    const bend=air?14:0;
    g.beginPath();g.moveTo(308,y-58);g.lineTo(302+bend*0.4,y-30);g.lineTo(298,y-2);g.stroke();
    g.beginPath();g.moveTo(332,y-58);g.lineTo(338-bend*0.4,y-30);g.lineTo(342,y-2);g.stroke();
    // جزمة
    g.fillStyle='#e2453c';g.beginPath();g.ellipse(296,y-2,10,6,0,0,TAU);g.ellipse(344,y-2,10,6,0,0,TAU);g.fill();
    // بودي
    const grd=g.createLinearGradient(300,y-110,340,y-56);
    grd.addColorStop(0,'#4fc3f7');grd.addColorStop(1,'#2b8fc4');
    g.fillStyle=grd;g.beginPath();if(g.roundRect)g.roundRect(298,y-112,44,58,12);else g.rect(298,y-112,44,58);g.fill();
    g.fillStyle='rgba(255,255,255,.35)';g.beginPath();if(g.roundRect)g.roundRect(302,y-108,16,50,8);else g.rect(302,y-108,16,50);g.fill();
    // دراعات مرفوعة للايد
    g.strokeStyle='#f2c9a0';g.lineWidth=9;
    g.beginPath();g.moveTo(302,y-100);g.lineTo(272,y-92);g.lineTo(268,y-96);g.stroke();
    g.beginPath();g.moveTo(338,y-100);g.lineTo(368,y-92);g.lineTo(372,y-96);g.stroke();
    // راس
    g.fillStyle='#f2c9a0';g.beginPath();g.arc(320,y-128,17,0,TAU);g.fill();
    g.fillStyle='#2b2118';g.beginPath();g.arc(320,y-132,17,Math.PI*1.05,Math.PI*1.95);g.fill();
    g.fillStyle='#2b2118';g.beginPath();g.arc(313,y-127,2,0,TAU);g.arc(327,y-127,2,0,TAU);g.fill();
    g.strokeStyle='#b5714f';g.lineWidth=2.4;g.beginPath();g.arc(320,y-121,5,0.15,Math.PI-0.15);g.stroke();
    g.restore();
  };

  const draw=()=>{
    g.save();
    if(shakeT>0){const k=shakeT*5;g.translate(rr(-k,k),rr(-k,k))}
    g.drawImage(bgc,0,0);
    drawRope(false);
    drawKid();
    drawRope(true);
    // غبار ونثار
    for(const p of parts){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()}
    g.globalAlpha=1;
    // أرقام
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    for(const p of pops){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.font='bold 30px system-ui,-apple-system,sans-serif';g.fillText(p.txt,p.x,p.y);g.globalAlpha=1}
    // عداد السرعة
    g.direction='rtl';g.textAlign='center';
    g.fillStyle='rgba(8,20,34,.42)';g.beginPath();if(g.roundRect)g.roundRect(W-176,18,158,42,21);else g.rect(W-176,18,158,42);g.fill();
    g.fillStyle='#fff';g.font='bold 20px system-ui,-apple-system,sans-serif';
    g.fillText('سرعة '+(sp/0.072).toFixed(1)+'×',W-97,40);
    if(flash>0){g.fillStyle='rgba(255,60,60,'+(flash*0.3).toFixed(2)+')';g.fillRect(0,0,W,H)}
    if(state==='over'){
      g.fillStyle='rgba(6,12,24,.76)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#fff';g.font='bold 38px system-ui,-apple-system,sans-serif';
      g.fillText('وقع الحبل',W/2,H/2-92);
      g.fillStyle='#ffd166';g.font='bold 46px system-ui,-apple-system,sans-serif';
      g.fillText(score+'',W/2,H/2-30);
      g.fillStyle='#cfd8e6';g.font='bold 22px system-ui,-apple-system,sans-serif';
      g.fillText('قفزة · الأفضل '+Math.max(best,score),W/2,H/2+18);
      const tw=g.measureText('تاني').width+56;
      g.fillStyle='rgba(255,255,255,.93)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+58,tw,52,26);else g.rect(W/2-tw/2,H/2+58,tw,52);
      g.fill();
      g.fillStyle='#0d2b20';g.font='bold 28px system-ui,-apple-system,sans-serif';
      g.fillText('تاني',W/2,H/2+85);
    }
    g.restore();
  };

  /* ---------- المنطق ---------- */
  const reset=()=>{phi=Math.PI;sp=0.072;score=0;hearts=3;state='play';air=false;py=0;vy=0;parts=[];pops=[];flash=0;shakeT=0;perfect=0;lastJump=-99;missT=0;upd()};
  const newGame=()=>reset();
  const jump=()=>{
    if(state!=='play'||air)return;
    air=true;vy=-8.2;lastJump=gt;
    for(let i=0;i<6;i++)parts.push({x:320+rr(-18,18),y:GY-2,vx:rr(-1.4,1.4),vy:rr(-1.6,-0.3),r:rr(2,5),life:1,col:'rgba(220,220,210,.85)'});
    beep(560,.05);
  };
  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    for(const p of parts){p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=0.06*dt*60;p.life-=dt*1.4}
    parts=parts.filter(p=>p.life>0);
    for(const p of pops){p.y-=34*dt;p.life-=dt*1.3}
    pops=pops.filter(p=>p.life>0);
    if(flash>0)flash=Math.max(0,flash-dt*2.2);
    if(shakeT>0)shakeT=Math.max(0,shakeT-dt*2.5);
    if(state!=='play')return;
    // القفزة
    if(air){
      vy+=0.5*dt*60;py-=vy*dt*60;
      if(py<=0){py=0;air=false;vy=0;
        for(let i=0;i<7;i++)parts.push({x:320+rr(-22,22),y:GY-2,vx:rr(-1.8,1.8),vy:rr(-1.2,-0.2),r:rr(2,5),life:1,col:'rgba(225,225,215,.8)'});
      }
    }
    // الحبل
    const prev=phi;phi+=sp*dt*60;
    if(phi>=TAU){phi-=TAU;
      // عدّى من قدام الرجل
      if(py<12){
        // وقع
        hearts--;flash=1;shakeT=1;missT=1;
        pops.push({x:320,y:GY-180,txt:'آه!',life:1,col:'#ff6b6b'});
        beep(170,.18);upd();
        if(hearts<=0){state='over';if(score>best){best=score;store.set('rpbest',best)}upd();return}
        sp=Math.max(0.072,sp*0.88);phi=Math.PI*0.75;
      } else {
        const quick=(gt-lastJump)<0.26;
        score+=quick?2:1;if(quick)perfect++;
        pops.push({x:320,y:GY-190,txt:quick?'مثالي +2':'+1',life:1,col:quick?'#8ef0a8':'#ffe08a'});
        sp=Math.min(0.125,sp+0.00085);beep(quick?880:720,.05);upd();
      }
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='over'){newGame();draw();return}
    jump();
  });
  listen(document,'keydown',e=>{if(e.key===' '||e.key==='ArrowUp'){e.preventDefault();if(state==='over')newGame();else jump()}});

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__rp={state:()=>state,score:()=>score,hearts:()=>hearts,phi:()=>phi,speed:()=>sp,air:()=>air,py:()=>py,
    jump,setPhi:(v)=>{phi=v},setSpeed:(v)=>{sp=v},perfect:()=>perfect,
    step:(k)=>{for(let i=0;i<(k||1);i++)step(1/60)},reset,newGame,render:draw,
    off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()},best:()=>best,groundY:GY};
});
