/* ===== تقليب البانكيك ===== */
add('pancake','تقليب البانكيك','🍳','ألعاب سرعة','دوس في الوقت المناسب عشان تقلب البانكيك وهو دهبي — بدري يبقى ني ومتأخر يتحرق',el=>{
  const W=640,H=620,TAU=6.2831853,CX=320,CY=470,PR=54;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('pkbest',0)||0;
  let don=0,dir=1,state='cook',served=0,combo=0,lives=3,pts=0,
      fly=null,parts=[],pops=[],steam=[],clock=Date.now(),loopOn=true,newBest=false,
      perfects=0,t0=0,elapsed=0,flash=0,plate=[];

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>البانكيك <b class="gold" id="pkn" style="font-size:19px">0</b></span>
    <span>الكومبو <b id="pkc" style="font-size:19px">0</b></span>
    <span>قلوب <b class="gold" id="pkl" style="font-size:19px">3</b></span></div>
  <div class="row"><canvas id="pkcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#1a1210;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="pkh">دوس على الشاشة لما المؤشر يبقى في المنطقة الدهبي</div>`;
  const cv=$('#pkcv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#pkn',el);if(a)a.textContent=served;
    const b=$('#pkc',el);if(b)b.textContent=combo;
    const c=$('#pkl',el);if(c)c.textContent=lives;
    const h=$('#pkh',el);
    if(h)h.textContent=state==='over'?'خلصت — دوس تاني عشان تبدأ من جديد':don<0.6?'لسه بدري شوية… استنى':'دلوقتي! قلبه'};

  const reset=()=>{don=0;dir=1;state='cook';served=0;combo=0;lives=3;pts=0;fly=null;parts=[];pops=[];steam=[];
    newBest=false;perfects=0;t0=0;elapsed=0;flash=0;plate=[];upd()};

  const cookColor=(d)=>{
    if(d<0.45)return '#f3e0b8';
    if(d<0.62)return '#efc98a';
    if(d<0.86)return '#d99b46';
    if(d<0.95)return '#b5713a';
    return '#6b3a1c';
  };

  const draw=()=>{
    // حيطة
    const wall=g.createLinearGradient(0,0,0,420);
    wall.addColorStop(0,'#3b2b28');wall.addColorStop(1,'#5a4038');
    g.fillStyle=wall;g.fillRect(0,0,W,420);
    // سيراميك
    g.strokeStyle='rgba(255,255,255,.06)';g.lineWidth=2;
    for(let x=0;x<=W;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x,420);g.stroke()}
    for(let y=60;y<=420;y+=72){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
    // لمبة
    g.fillStyle='rgba(255,225,160,.09)';g.beginPath();g.moveTo(280,0);g.lineTo(360,0);g.lineTo(520,420);g.lineTo(120,420);g.closePath();g.fill();
    // رخامة
    const counter=g.createLinearGradient(0,420,0,H);
    counter.addColorStop(0,'#8d6e63');counter.addColorStop(.12,'#6d4c41');counter.addColorStop(1,'#3e2a24');
    g.fillStyle=counter;g.fillRect(0,420,W,H-420);
    g.fillStyle='rgba(255,255,255,.10)';g.fillRect(0,420,W,6);
    // طبق البانكيك اللي اتعمل
    for(let i=0;i<Math.min(6,plate.length);i++){
      g.fillStyle=plate[i];g.beginPath();g.ellipse(92,470-i*11,44,13,0,0,TAU);g.fill();
      g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=2;g.stroke();
    }
    if(plate.length){g.fillStyle='#cfd8e6';g.beginPath();g.ellipse(92,506,52,14,0,0,TAU);g.fill()}
    // بوتاجاز
    g.fillStyle='#22201f';g.beginPath();g.ellipse(CX,CY,150,150,0,0,TAU);g.fill();
    g.strokeStyle='#3b3735';g.lineWidth=8;g.beginPath();g.arc(CX,CY,132,0,TAU);g.stroke();
    // لهب
    if(state==='cook'||state==='fly'){
      for(let i=0;i<10;i++){
        const a=i*TAU/10+Date.now()/700;
        const rr2=118+Math.sin(Date.now()/180+i)*5;
        g.fillStyle=i%2?'rgba(90,170,255,.55)':'rgba(140,200,255,.35)';
        g.beginPath();g.arc(CX+Math.cos(a)*rr2,CY+Math.sin(a)*rr2,9,0,TAU);g.fill();
      }
    }
    // الطاسة
    g.fillStyle='#2f2b2a';g.beginPath();g.ellipse(CX,CY,112,112,0,0,TAU);g.fill();
    g.strokeStyle='#4a4543';g.lineWidth=7;g.beginPath();g.ellipse(CX,CY,108,108,0,0,TAU);g.stroke();
    g.fillStyle='#1b1918';g.beginPath();g.ellipse(CX,CY,96,96,0,0,TAU);g.fill();
    // يد الطاسة
    g.strokeStyle='#3a3533';g.lineWidth=22;g.lineCap='round';
    g.beginPath();g.moveTo(CX+108,CY+22);g.lineTo(CX+196,CY+44);g.stroke();
    g.strokeStyle='#5c5450';g.lineWidth=10;g.beginPath();g.moveTo(CX+150,CY+32);g.lineTo(CX+196,CY+44);g.stroke();

    // البانكيك
    if(fly){
      g.save();g.translate(fly.x,fly.y);g.rotate(fly.a);
      g.fillStyle=fly.col;g.beginPath();g.ellipse(0,0,PR,PR*0.92,0,0,TAU);g.fill();
      g.fillStyle='rgba(0,0,0,.16)';
      for(let i=0;i<7;i++){const a=i*1.7+fly.seed;g.beginPath();g.arc(Math.cos(a)*PR*0.55,Math.sin(a)*PR*0.5,3.4,0,TAU);g.fill()}
      g.strokeStyle='rgba(120,70,30,.5)';g.lineWidth=3;g.beginPath();g.ellipse(0,0,PR*0.96,PR*0.88,0,0,TAU);g.stroke();
      g.restore();
    } else if(state!=='over'){
      g.fillStyle=cookColor(don);g.beginPath();g.ellipse(CX,CY,PR,PR*0.92,0,0,TAU);g.fill();
      // فقاعات
      for(let i=0;i<9;i++){
        const a=i*2.1+Math.floor(don*10)*0.3;
        g.fillStyle='rgba(255,255,255,'+(0.18+don*0.3)+')';
        g.beginPath();g.arc(CX+Math.cos(a)*PR*0.6,CY+Math.sin(a)*PR*0.55,3.6+Math.sin(Date.now()/220+i)*1.4,0,TAU);g.fill();
      }
      g.strokeStyle='rgba(120,70,30,.45)';g.lineWidth=3;g.beginPath();g.ellipse(CX,CY,PR*0.96,PR*0.88,0,0,TAU);g.stroke();
    }
    // بخار
    for(const s of steam){g.globalAlpha=Math.max(0,s.l)*0.35;g.fillStyle='#ffffff';g.beginPath();g.arc(s.x,s.y,s.r,0,TAU);g.fill()}
    g.globalAlpha=1;

    // شريط النضج
    const bw=300,bx=W/2-bw/2,by=250;
    g.fillStyle='rgba(0,0,0,.42)';g.beginPath();if(g.roundRect)g.roundRect(bx,by,bw,22,11);else g.rect(bx,by,bw,22);g.fill();
    g.fillStyle='rgba(120,220,140,.28)';g.fillRect(bx+bw*0.62,by+2,bw*0.24,18);
    g.fillStyle='rgba(255,190,80,.22)';g.fillRect(bx+bw*0.45,by+2,bw*0.17,18);
    const mx=bx+bw*Math.max(0,Math.min(1,don));
    g.fillStyle=don>0.92?'#ff5252':don>0.62&&don<0.86?'#8ef0a8':'#ffd166';
    g.beginPath();if(g.roundRect)g.roundRect(mx-5,by-5,10,32,5);else g.rect(mx-5,by-5,10,32);g.fill();
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    g.fillStyle='rgba(255,255,255,.75)';g.font='bold 13px system-ui,-apple-system,sans-serif';
    g.fillText('النضج',W/2,by-16);

    // شرارات وأرقام
    for(const p of parts){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()}
    g.globalAlpha=1;
    for(const p of pops){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.font='bold 30px system-ui,-apple-system,sans-serif';g.textAlign='center';g.fillText(p.txt,p.x,p.y);g.globalAlpha=1}
    g.globalAlpha=1;
    if(flash>0){g.fillStyle='rgba(255,255,255,'+(flash*0.22)+')';g.fillRect(0,0,W,H)}

    if(state==='over'){
      g.fillStyle='rgba(8,14,24,.74)';g.fillRect(0,0,W,H);
      g.fillStyle='rgba(30,24,22,.97)';g.beginPath();if(g.roundRect)g.roundRect(W/2-186,H/2-158,372,316,26);else g.rect(W/2-186,H/2-158,372,316);g.fill();
      g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=2;g.stroke();
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#fff';g.font='bold 32px system-ui,-apple-system,sans-serif';g.fillText('خلصت الطاسة',W/2,H/2-104);
      g.fillStyle='#ffd166';g.font='bold 48px system-ui,-apple-system,sans-serif';g.fillText(served+' بانكيك',W/2,H/2-40);
      g.fillStyle='#cfd8e6';g.font='bold 20px system-ui,-apple-system,sans-serif';
      g.fillText('أحسن كومبو '+pts,W/2,H/2+4);
      g.fillStyle=newBest?'#8ef0a8':'#cfd8e6';
      g.fillText(newBest?'أحسن نتيجة ليك':'الأفضل '+Math.max(best,served),W/2,H/2+40);
      const tw=g.measureText('تاني').width+56;
      g.fillStyle='rgba(255,255,255,.93)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+74,tw,52,26);else g.rect(W/2-tw/2,H/2+74,tw,52);
      g.fill();
      g.fillStyle='#0d2b20';g.font='bold 28px system-ui,-apple-system,sans-serif';g.fillText('تاني',W/2,H/2+101);
    }
  };

  /* ---------- المنطق ---------- */
  const scoreFlip=(q)=>{
    if(q==='perfect'){
      perfects++;combo++;pts=Math.max(pts,combo);
      pops.push({x:CX,y:CY-90,txt:combo>1?'مثالي ×'+combo:'مثالي',life:1,col:'#8ef0a8'});
      beep(720,.06);flash=1;
      for(let i=0;i<12;i++)parts.push({x:CX+rr(-40,40),y:CY+rr(-20,20),vx:rr(-2.4,2.4),vy:rr(-3.4,-.6),r:rr(2,4.4),life:1,col:i%2?'#ffd166':'#fff3c9'});
    } else if(q==='ok'){
      combo=0;
      pops.push({x:CX,y:CY-90,txt:'مقبول',life:1,col:'#ffd166'});
      beep(520,.06);
    } else {
      combo=0;
      lives--;
      pops.push({x:CX,y:CY-90,txt:q==='burnt'?'اتحرق':'ني',life:1,col:'#ff8a65'});
      for(let i=0;i<10;i++)parts.push({x:CX+rr(-40,40),y:CY+rr(-20,20),vx:rr(-2,2),vy:rr(-2.6,-.4),r:rr(2,5),life:1,col:q==='burnt'?'#5a3a20':'#f3e0b8'});
      beep(200,.1);
      if(lives<=0){state='over';if(served>best){best=served;store.set('pkbest',best);newBest=true}}
    }
    if(q!=='burnt'&&q!=='raw'){served++;plate.push(cookColor(0.7));if(plate.length>6)plate.shift()}
    upd();
  };

  const flip=()=>{
    if(state==='over'){reset();return}
    if(state!=='cook')return;
    const d=don;
    const q=d>=0.62&&d<=0.86?'perfect':d>=0.45&&d<0.95?'ok':d<0.45?'raw':'burnt';
    state='fly';
    fly={x:CX,y:CY,a:0,vy:-11,vx:rr(-1.4,1.4),spin:rr(-0.22,0.22),col:cookColor(Math.min(1,d+0.2)),seed:rr(0,6),q};
    beep(640,.05);upd();
  };

  const step=(dt)=>{
    if(!loopOn)return;
    for(const p of parts){p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=0.24*dt*60;p.life-=dt*1.5}
    parts=parts.filter(p=>p.life>0);
    for(const p of pops){p.y-=32*dt;p.life-=dt*1.05}
    pops=pops.filter(p=>p.life>0);
    for(const s of steam){s.y-=34*dt;s.l-=dt*0.9;s.r+=dt*10}
    steam=steam.filter(s=>s.l>0);
    if(flash>0)flash=Math.max(0,flash-dt*3.2);
    if(state==='cook'){
      if(!t0)t0=Date.now();
      don+=dt/2.3;
      if(Math.random()<dt*6)steam.push({x:CX+rr(-40,40),y:CY-30,r:rr(4,9),l:1});
      if(don>=1){don=1;scoreFlip('burnt');don=0;if(state!=='over')state='cook'}
      upd();
    } else if(state==='fly'&&fly){
      fly.vy+=26*dt;fly.y+=fly.vy*dt*60;fly.x+=fly.vx*dt*60;fly.a+=fly.spin*dt*60;
      if(fly.y>=CY&&fly.vy>0){
        const q=fly.q;fly=null;state='cook';don=0;scoreFlip(q);
      }
      upd();
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    flip();
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__pk={state:()=>state,don:()=>don,served:()=>served,combo:()=>combo,lives:()=>lives,
    pts:()=>pts,best:()=>best,flip,setDon:(v)=>{don=v},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    reset,render:draw,off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()}};
});
