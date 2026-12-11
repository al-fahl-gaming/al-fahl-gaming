/* ===== الغطس ===== */
add('dive','الغطس','🏊','ألعاب مهارة','انط من اللوح ولف في الهوا ونزّل نفسك مستقيم في المية',el=>{
  const W=640,H=620,TAU=6.2831853,NDIVE=5,WAT=404,POOL=[46,600],G=0.45;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('dvbest',0)||0;
  let state='ready',rot=0,av=0,tot=0,px=320,py=200,vx=0,vy=0,spinning=false,
      diveNo=1,total=0,last=0,label='',lastLabel='',splashT=0,waitT=0,ripples=[],parts=[],gt=0,
      loopOn=true,clock=Date.now(),shakeT=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 10px;font-size:13px;text-align:center;padding:8px 6px">
    <span>الغطسة <b class="gold" id="dvn" style="font-size:19px">1</b> من 5</span>
    <span>المجموع <b id="dvt" style="font-size:19px">0</b></span>
    <span>آخر غطسة <b class="gold" id="dvl" style="font-size:19px">-</b></span>
    <span>الأفضل <b id="dvb" style="font-size:19px">${best}</b></span></div>
  <div class="row"><canvas id="dvv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0b1b2e;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">دوس تنط من اللوح · في الهوا دوس وانت ماسك تلف · سيب صباعك تقف · لازم تنزل مستقيم في المية</div>`;
  const cv=$('#dvv'),g=cv.getContext('2d');
  const upd=()=>{const a=$('#dvn',el);if(a)a.textContent=diveNo;const b=$('#dvt',el);if(b)b.textContent=total;
    const c=$('#dvl',el);if(c)c.textContent=last||'-';const d=$('#dvb',el);if(d)d.textContent=Math.max(best,total)};

  /* ---------- خلفية ---------- */
  const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
  (()=>{const b=bgc.getContext('2d');
    const sky=b.createLinearGradient(0,0,0,340);sky.addColorStop(0,'#2f7fc4');sky.addColorStop(.55,'#7ec3e8');sky.addColorStop(1,'#d9eef7');
    b.fillStyle=sky;b.fillRect(0,0,W,340);
    const sg=b.createRadialGradient(470,70,8,470,70,140);sg.addColorStop(0,'rgba(255,246,190,.95)');sg.addColorStop(.45,'rgba(255,246,190,.35)');sg.addColorStop(1,'rgba(255,246,190,0)');
    b.fillStyle=sg;b.fillRect(0,0,W,300);
    b.fillStyle='#fff6c4';b.beginPath();b.arc(470,70,34,0,TAU);b.fill();
    for(const c of [[110,80,34],[190,110,26],[560,150,30],[380,60,22]]){
      b.fillStyle='rgba(255,255,255,.9)';b.beginPath();
      b.arc(c[0],c[1],c[2],0,TAU);b.arc(c[0]+c[2]*.9,c[1]+5,c[2]*.7,0,TAU);b.arc(c[0]-c[2]*.9,c[1]+6,c[2]*.6,0,TAU);b.fill();
    }
    // بحر في الخلف
    const sea=b.createLinearGradient(0,330,0,412);sea.addColorStop(0,'#1f7fa8');sea.addColorStop(1,'#2ea3c6');
    b.fillStyle=sea;b.fillRect(0,330,W,84);
    b.fillStyle='rgba(255,255,255,.5)';
    for(let i=0;i<26;i++){const x=(i*53+11)%W,y=340+((i*37)%70);b.fillRect(x,y,16+((i*7)%14),2)}
    // شط
    b.fillStyle='#f0dca8';b.fillRect(0,398,W,16);
    // حمام السباحة
    const rim=b.createLinearGradient(0,404,0,430);rim.addColorStop(0,'#e9f4f7');rim.addColorStop(1,'#c3d9df');
    b.fillStyle=rim;b.fillRect(0,404,W,18);
    b.fillStyle='#9fc4cc';b.fillRect(0,404,W,5);
    const wat=b.createLinearGradient(0,422,0,H);wat.addColorStop(0,'#37b6d6');wat.addColorStop(.5,'#1c8db6');wat.addColorStop(1,'#0d5b83');
    b.fillStyle=wat;b.fillRect(0,422,W,H-422);
    // بلاط قاع
    b.strokeStyle='rgba(255,255,255,.10)';b.lineWidth=2;
    for(let x=0;x<W;x+=44){b.beginPath();b.moveTo(x,422);b.lineTo(x-30,H);b.stroke()}
    for(let y=430;y<H;y+=34){b.beginPath();b.moveTo(0,y);b.lineTo(W,y);b.stroke()}
    // برج الغطس
    b.fillStyle='#c7d3d8';b.fillRect(96,212,26,210);b.fillRect(150,212,26,210);
    b.fillStyle='#aebbc2';b.fillRect(96,212,26,8);b.fillRect(150,212,26,8);
    b.strokeStyle='#8fa2aa';b.lineWidth=5;
    for(let y=250;y<410;y+=46){b.beginPath();b.moveTo(100,y);b.lineTo(174,y+40);b.moveTo(174,y);b.lineTo(100,y+40);b.stroke()}
    b.fillStyle='#9fb0b8';b.fillRect(92,404,88,12);
    // اللوح
    const bd=b.createLinearGradient(0,206,0,226);bd.addColorStop(0,'#f4f7f8');bd.addColorStop(.5,'#dfe8ea');bd.addColorStop(1,'#b9c8cd');
    b.fillStyle=bd;b.beginPath();if(b.roundRect)b.roundRect(112,206,226,20,8);else b.rect(112,206,226,20);b.fill();
    b.fillStyle='#8fa2aa';b.fillRect(112,222,226,4);
    b.fillStyle='rgba(255,255,255,.55)';b.fillRect(120,209,210,4);
    // حبل/سلم
    b.strokeStyle='#e8eef0';b.lineWidth=3;b.beginPath();b.moveTo(178,232);b.lineTo(178,404);b.stroke();
  })();

  /* ---------- جسم الغطّاس ---------- */
  const drawDiver=(x,y,r,alpha)=>{
    g.save();g.globalAlpha=alpha===undefined?1:alpha;
    g.translate(x,y-24);g.rotate(r);g.scale(1.18,1.18);
    // ظل
    g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(0,34,16,5,0,0,TAU);g.fill();
    // رجلين
    g.strokeStyle='#f2c9a0';g.lineWidth=8;g.lineCap='round';
    g.beginPath();g.moveTo(-4,6);g.lineTo(-8,22);g.moveTo(4,6);g.lineTo(9,22);g.stroke();
    // بودي
    g.fillStyle='#e2453c';g.beginPath();if(g.roundRect)g.roundRect(-10,-8,20,22,7);else g.rect(-10,-8,20,22);g.fill();
    g.fillStyle='rgba(255,255,255,.25)';g.beginPath();if(g.roundRect)g.roundRect(-10,-8,7,22,7);else g.rect(-10,-8,7,22);g.fill();
    // دراعات
    g.strokeStyle='#f2c9a0';g.lineWidth=7;
    g.beginPath();g.moveTo(-8,-6);g.lineTo(-19,-20);g.moveTo(8,-6);g.lineTo(19,-20);g.stroke();
    // راس
    g.fillStyle='#f2c9a0';g.beginPath();g.arc(0,-19,10,0,TAU);g.fill();
    g.fillStyle='#1f2937';g.beginPath();g.arc(0,-22,10,Math.PI,TAU);g.fill();
    g.fillStyle='#1f2937';g.beginPath();g.arc(-3,-17,1.7,0,TAU);g.arc(4,-17,1.7,0,TAU);g.fill();
    g.restore();
  };

  /* ---------- المنطق ---------- */
  const reset=()=>{state='ready';rot=0;av=0;tot=0;px=320;py=200;vx=0;vy=0;spinning=false;ripples=[];parts=[];splashT=0;waitT=0;label='';shakeT=0;upd()};
  const newGame=()=>{diveNo=1;total=0;last=0;reset()};
  const dive=()=>{if(state!=='ready')return;state='air';vx=2.3;vy=-8.6;rot=0;tot=0;spinning=false;beep(520,.06)};
  const scoreDive=()=>{
    const vert=Math.abs(Math.cos(rot));
    const spins=Math.floor(Math.abs(tot)/TAU);
    const inPool=px>POOL[0]&&px<POOL[1];
    let sc=Math.round(vert*9.5)+Math.min(3,spins);
    if(!inPool)sc=0;
    if(vert<0.5)sc=Math.min(sc,2);
    if(sc>10)sc=10;
    label=!inPool?'برّه المية!':vert<0.5?'بالطنط!':sc>=9?'غطسة مثالية':sc>=7?'حلو أوي':sc>=4?'مقبولة':'مش ولا بد';
    last=sc;total+=sc;
    if(total>best){best=total;store.set('dvbest',best)}
    return sc;
  };
  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    for(const p of parts){p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=1.4*dt*60;p.life-=dt*1.6}
    parts=parts.filter(p=>p.life>0&&p.y<WAT+14);
    for(const r of ripples)r.t+=dt;
    ripples=ripples.filter(r=>r.t<1.6);
    if(shakeT>0)shakeT=Math.max(0,shakeT-dt*2);
    if(state==='air'){
      if(spinning){av=0.17;rot+=av*dt*60;tot+=av*dt*60}
      else av=0;
      px+=vx*dt*60;py+=vy*dt*60;vy+=G*dt*60;
      if(py>=WAT&&vy>0){
        state='splash';splashT=0;waitT=1.15;
        const sc=scoreDive();
        const bad=Math.abs(Math.cos(rot))<0.5;
        ripples.push({x:px,y:WAT,t:0,r:0});ripples.push({x:px,y:WAT,t:-0.14,r:0});
        const n=bad?40:26;
        for(let i=0;i<n;i++)parts.push({x:px+rr(-12,12),y:WAT,vx:rr(-4.2,4.2),vy:rr(-9.5,-3),r:rr(2.4,6.4),life:1,col:i%3?'#eafaff':'#9fdcf2'});
        for(let i=0;i<10;i++)parts.push({x:px+rr(-20,20),y:WAT,vx:rr(-1.6,1.6),vy:rr(-13,-8),r:rr(3,7),life:1,col:'#ffffff'});
        shakeT=Math.abs(Math.cos(rot))<0.5?1:0.4;
        beep(Math.abs(Math.cos(rot))<0.5?180:660,.12);
        upd();
      }
    } else if(state==='splash'||state==='result'){
      splashT+=dt;waitT-=dt;
      if(waitT<=0){
        if(diveNo>=NDIVE){state='over';beep(880,.14)}
        else{diveNo++;reset()}
      }
    }
  };

  /* ---------- الرسم ---------- */
  const draw=()=>{
    g.save();
    if(shakeT>0){const k=shakeT*4;g.translate(rr(-k,k),rr(-k,k))}
    g.drawImage(bgc,0,0);
    // موج على السطح
    g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=3;
    for(let i=0;i<3;i++){
      g.beginPath();
      for(let x=0;x<=W;x+=20){
        const y=424+i*7+Math.sin((x*0.02)+gt*(1.4+i*.3))*3;
        if(x===0)g.moveTo(x,y);else g.lineTo(x,y);
      }
      g.stroke();
    }
    // حلقات
    for(const r of ripples){
      if(r.t<0)continue;
      const k=Math.min(1,r.t/1.5);
      g.strokeStyle='rgba(255,255,255,'+(0.6*(1-k)).toFixed(2)+')';g.lineWidth=3;
      g.beginPath();g.ellipse(r.x,WAT,24+k*88,8+k*26,0,0,TAU);g.stroke();
    }
    // الغطّاس
    if(state==='ready'){
      const bob=Math.sin(gt*2.4)*1.6;
      drawDiver(px,py+bob,0,1);
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='rgba(8,20,34,.55)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-120,262,240,40,20);else g.rect(W/2-120,262,240,40);
      g.fill();
      g.fillStyle='#fff';g.font='bold 22px system-ui,-apple-system,sans-serif';
      g.fillText('دوس تنط',W/2,282);
    } else if(state==='air'||state==='splash'){
      if(state==='splash'){
        drawDiver(px,py+Math.min(76,splashT*110),rot,Math.max(0,0.5-splashT*0.9));
        if(splashT<0.5){
          const k=splashT/0.5,al=0.92*(1-k);
          g.fillStyle='rgba(238,252,255,'+al.toFixed(2)+')';
          for(const sp of [[-30,.5],[-15,.92],[-2,1.15],[14,.86],[29,.48]]){
            const hh=74*sp[1]*(1-k*0.35),ww=7.5*(1-k*0.3);
            g.beginPath();
            g.moveTo(px+sp[0]-ww,WAT);
            g.quadraticCurveTo(px+sp[0]-ww*0.4,WAT-hh*0.72,px+sp[0],WAT-hh);
            g.quadraticCurveTo(px+sp[0]+ww*0.4,WAT-hh*0.72,px+sp[0]+ww,WAT);
            g.closePath();g.fill();
          }
          g.fillStyle='rgba(255,255,255,'+(0.6*(1-k)).toFixed(2)+')';
          g.beginPath();g.ellipse(px,WAT,64*(1-k*0.2),9,0,0,TAU);g.fill();
        }
      } else drawDiver(px,py,rot,1);
    }
    // رشاش
    for(const p of parts){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill();g.globalAlpha=1}
    // النتيجة
    if(state==='splash'||state==='result'){
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      const k=Math.min(1,(1.15-waitT)/0.25);
      g.fillStyle='rgba(8,20,34,.62)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-150,120,300,96,22);else g.rect(W/2-150,120,300,96);
      g.fill();
      g.fillStyle='#ffe08a';g.font='bold 46px system-ui,-apple-system,sans-serif';
      g.fillText(last+'',W/2,158);
      g.fillStyle='#fff';g.font='bold 22px system-ui,-apple-system,sans-serif';
      g.fillText(label,W/2,196);
    }
    if(state==='over'){
      g.fillStyle='rgba(6,18,30,.74)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#fff';g.font='bold 38px system-ui,-apple-system,sans-serif';
      g.fillText('خلصت الغطسات',W/2,H/2-92);
      g.fillStyle='#ffe08a';g.font='bold 44px system-ui,-apple-system,sans-serif';
      g.fillText(total+'',W/2,H/2-30);
      g.fillStyle='#cfd8e6';g.font='bold 22px system-ui,-apple-system,sans-serif';
      g.fillText('من ٥٠ · الأفضل '+Math.max(best,total),W/2,H/2+22);
      const tw=g.measureText('غطس تاني').width+52;
      g.fillStyle='rgba(255,255,255,.93)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+66,tw,52,26);else g.rect(W/2-tw/2,H/2+66,tw,52);
      g.fill();
      g.fillStyle='#0d2b20';g.font='bold 28px system-ui,-apple-system,sans-serif';
      g.fillText('غطس تاني',W/2,H/2+93);
    }
    g.restore();
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='over'){newGame();draw();return}
    if(state==='ready'){dive();draw();return}
    if(state==='air')spinning=true;
  });
  cv.addEventListener('pointerup',()=>{spinning=false});
  cv.addEventListener('pointercancel',()=>{spinning=false});
  cv.addEventListener('pointerleave',()=>{spinning=false});

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__dv={state:()=>state,dive,spin:(v)=>{spinning=!!v},step:(k)=>{for(let i=0;i<(k||1);i++)step(1/60)},
    rot:()=>rot,setRot:(r)=>{rot=r},total:()=>total,last:()=>last,diveNo:()=>diveNo,label:()=>label,
    pos:()=>({x:px,y:py,vy:vy}),newGame,reset,render:draw,off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()},
    setX:(x)=>{px=x},best:()=>best,waterY:WAT};
});
