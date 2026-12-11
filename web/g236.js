/* ===== مصارعة الذراعين ===== */
add('armwrestle','مصارعة الذراعين','💪','ألعاب سرعة','دوس في الوقت الصح عشان تثبّت إيدك وتكسب الخصم — كل خصم أقوى من اللي قبله',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const PX=320,PY=520;
  let best=store.get('awbest',0)||0;
  let tilt=0,mk=0,mkDir=1,mkSpd=0.85,level=1,wins=0,lives=3,
      state='ready',msg='دوس عشان تبدأ',combo=0,cool=0,
      pops=[],sweat=[],shake=0,flash=0,clock=Date.now(),loopOn=true,newBest=false,
      oppPress=0.05,armAng=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>فوزات <b class="gold" id="aws" style="font-size:19px">0</b></span>
    <span>فرص <b id="awl" style="font-size:19px;color:#ff6b6b">♥♥♥</b></span>
    <span>أحسن <b class="gold" id="awb" style="font-size:19px">0</b></span></div>
  <div class="row"><canvas id="awcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#141018;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="awh">دوس عشان تبدأ</div>`;
  const cv=$('#awcv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#aws',el);if(a)a.textContent=wins;
    const b=$('#awl',el);if(b)b.textContent='♥'.repeat(Math.max(0,lives))||'—';
    const c=$('#awb',el);if(c)c.textContent=best;
    const h=$('#awh',el);if(h)h.textContent=msg};

  const reset=()=>{tilt=0;mk=0;mkDir=1;mkSpd=0.85;level=1;wins=0;lives=3;state='ready';
    msg='دوس عشان تبدأ';combo=0;cool=0;pops=[];sweat=[];shake=0;flash=0;newBest=false;
    oppPress=0.05;upd()};

  /* ---------- رسم ---------- */
  const drawRoom=()=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#171226');bg.addColorStop(.55,'#120e1c');bg.addColorStop(1,'#0b0812');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    // أضواء
    const sp=g.createRadialGradient(PX,150,20,PX,150,430);
    sp.addColorStop(0,'rgba(255,214,150,.20)');sp.addColorStop(1,'rgba(255,214,150,0)');
    g.fillStyle=sp;g.fillRect(0,0,W,H);
    for(let i=0;i<3;i++){
      const x=110+i*210;
      g.fillStyle='rgba(255,230,180,.12)';g.beginPath();g.ellipse(x,26,44,12,0,0,TAU);g.fill();
      g.strokeStyle='rgba(255,230,180,.10)';g.lineWidth=2;
      g.beginPath();g.moveTo(x,38);g.lineTo(x+70,300);g.moveTo(x,38);g.lineTo(x-70,300);g.stroke();
    }
    // جمهور
    for(let i=0;i<40;i++){
      const x=(i*37)%W,y=300+((i*53)%90);
      g.fillStyle='rgba(255,255,255,.045)';
      g.beginPath();g.arc(x,y,10,0,TAU);g.fill();
    }
  };

  const drawTable=()=>{
    g.fillStyle='#2b1c10';
    g.beginPath();g.ellipse(PX,PY+52,300,64,0,0,TAU);g.fill();
    const tg=g.createLinearGradient(0,PY-10,0,PY+110);
    tg.addColorStop(0,'#8a5c34');tg.addColorStop(.4,'#6b4525');tg.addColorStop(1,'#3a2412');
    g.fillStyle=tg;
    g.beginPath();g.ellipse(PX,PY+10,300,62,0,0,TAU);g.fill();
    g.strokeStyle='rgba(255,220,170,.22)';g.lineWidth=3;
    g.beginPath();g.ellipse(PX,PY+10,300,62,0,0,TAU);g.stroke();
    g.fillStyle='#8a2f2f';
    g.beginPath();g.ellipse(PX,PY+4,86,22,0,0,TAU);g.fill();
    g.fillStyle='rgba(255,255,255,.14)';
    g.beginPath();g.ellipse(PX-18,PY-4,40,10,0,0,TAU);g.fill();
  };

  const drawArm=(side,hx,hy,skin,sleeve)=>{
    const ex=PX+side*116,ey=PY+4;
    const grd=g.createLinearGradient(ex,ey,hx,hy);
    grd.addColorStop(0,skin[1]);grd.addColorStop(.55,skin[0]);grd.addColorStop(1,skin[1]);
    g.strokeStyle=grd;g.lineWidth=44;g.lineCap='round';
    g.beginPath();g.moveTo(ex,ey);g.quadraticCurveTo(ex+side*26,(ey+hy)/2+18,hx,hy);g.stroke();
    g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=8;g.lineCap='round';
    g.beginPath();g.moveTo(ex-side*8,ey-16);g.quadraticCurveTo(ex+side*14,(ey+hy)/2,hx-side*6,hy+26);g.stroke();
    g.strokeStyle=sleeve;g.lineWidth=50;g.lineCap='butt';
    g.beginPath();g.moveTo(ex,ey+6);g.lineTo(ex+side*10,ey-58);g.stroke();
    g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=4;
    g.beginPath();g.moveTo(ex-side*16,ey-56);g.lineTo(ex+side*14,ey-56);g.stroke();
    const fx=hx-side*15;
    const fg=g.createRadialGradient(fx-6,hy-8,3,fx,hy,26);
    fg.addColorStop(0,skin[0]);fg.addColorStop(1,skin[1]);
    g.fillStyle=fg;g.beginPath();g.arc(fx,hy,28,0,TAU);g.fill();
    g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=2;g.stroke();
    g.strokeStyle='rgba(0,0,0,.20)';g.lineWidth=2.2;
    for(let i=-1;i<=1;i++){
      g.beginPath();g.moveTo(fx-18,hy+i*9+2);g.lineTo(fx+16,hy+i*9+2);g.stroke();
    }
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    g.save();
    if(shake>0)g.translate(rr(-3,3)*shake,rr(-3,3)*shake);
    drawRoom();
    // ميزان الميل
    const bw=420,bx=PX-bw/2,by=96;
    g.fillStyle='rgba(0,0,0,.45)';
    if(g.roundRect)g.roundRect(bx,by,bw,22,11);else g.rect(bx,by,bw,22);
    g.fill();
    const t=Math.max(-1,Math.min(1,tilt));
    const cx=bx+bw/2+t*(bw/2-6);
    const mg=g.createLinearGradient(bx,0,bx+bw,0);
    mg.addColorStop(0,'#69f0ae');mg.addColorStop(.5,'#ffd166');mg.addColorStop(1,'#ff5252');
    g.fillStyle=mg;
    if(g.roundRect)g.roundRect(bx+2,by+2,bw-4,18,9);else g.rect(bx+2,by+2,bw-4,18);
    g.fill();
    g.fillStyle='#ffffff';g.beginPath();g.arc(cx,by+11,10,0,TAU);g.fill();
    g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;g.stroke();
    g.fillStyle='#ffffff';g.font='bold 15px system-ui';g.direction='rtl';g.textAlign='left';
    g.fillText('أنت',bx+4,by-8);
    g.textAlign='right';g.fillText('الخصم',bx+bw-4,by-8);

    drawTable();
    const hx=PX+t*72,hy=312+Math.abs(t)*46;
    drawArm(-1,hx,hy,['#e8a476','#a86b45'],'#d94242');
    drawArm(1,hx,hy,['#f0b184','#b9764c'],'#2f6bd8');
    // عرق
    for(const s of sweat){
      g.globalAlpha=Math.max(0,s.life);g.fillStyle='#bfe8ff';
      g.beginPath();g.ellipse(s.x,s.y,s.r,s.r*1.5,0,0,TAU);g.fill();g.globalAlpha=1;
    }
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;g.direction='ltr';
      g.font='bold '+p.sz+'px system-ui';g.textAlign='center';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    g.restore();

    // شريط القوة + المنطقة الخضرا
    const qx=PX-210,qy=636,qw=420,qh=26;
    g.fillStyle='rgba(0,0,0,.5)';
    if(g.roundRect)g.roundRect(qx,qy,qw,qh,13);else g.rect(qx,qy,qw,qh);
    g.fill();
    g.fillStyle='rgba(105,240,174,.30)';
    if(g.roundRect)g.roundRect(qx+qw*0.66,qy+2,qw*0.30,qh-4,11);else g.rect(qx+qw*0.66,qy+2,qw*0.30,qh-4);
    g.fill();
    g.strokeStyle='rgba(105,240,174,.95)';g.lineWidth=2;
    if(g.roundRect){g.beginPath();g.roundRect(qx+qw*0.66,qy+2,qw*0.30,qh-4,11);g.stroke()}
    const mx=qx+6+mk*(qw-12);
    g.fillStyle='#ffffff';g.beginPath();g.arc(mx,qy+qh/2,10,0,TAU);g.fill();
    g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=2;g.stroke();

    if(state==='ready'){
      g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,0,W,H);
      g.textAlign='center';g.direction='rtl';
      g.fillStyle='#ffffff';g.font='bold 30px system-ui';g.fillText('مصارعة الذراعين',PX,300);
      g.fillStyle='rgba(255,255,255,.75)';g.font='bold 17px system-ui';
      g.fillText('دوس في المنطقة الخضرا عشان تثبّت',PX,346);
      g.fillStyle='rgba(255,255,255,.55)';g.font='bold 15px system-ui';
      g.fillText('كل خصم أقوى من اللي قبله',PX,378);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('دوس عشان تبدأ',PX,440);
    }
    if(state==='win'||state==='lose'){
      g.fillStyle='rgba(0,0,0,.62)';g.fillRect(0,0,W,H);
      g.textAlign='center';g.direction='rtl';
      g.fillStyle=state==='win'?'#8ef0a0':'#ff8a80';g.font='bold 34px system-ui';
      g.fillText(state==='win'?'كسبت':'خسرت',PX,300);
      g.fillStyle='#ffffff';g.font='bold 20px system-ui';
      g.fillText('فوزات: '+wins,PX,344);
      g.fillStyle='#ffd166';g.font='bold 18px system-ui';
      g.fillText('دوس للتالي',PX,392);
    }
    if(state==='over'){
      g.fillStyle='rgba(0,0,0,.68)';g.fillRect(0,0,W,H);
      g.textAlign='center';g.direction='rtl';
      g.fillStyle='#ffffff';g.font='bold 44px system-ui';g.fillText(wins,PX,300);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('فوزات',PX,338);
      g.fillStyle='#ffffff';g.font='bold 24px system-ui';g.fillText('خلصت الفرص',PX,396);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,PX,432);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',PX,492);
    }
  };

  /* ---------- منطق ---------- */
  const inZone=()=>mk>=0.66&&mk<=0.96;

  const nextOpp=()=>{
    level++;
    mkSpd=Math.min(2.1,0.85+level*0.13);
    oppPress=0.045+level*0.012;
  };

  const tap=()=>{
    if(state==='over'){reset();return}
    if(state==='win'||state==='lose'){
      tilt=0;mk=0;mkDir=1;combo=0;state='play';msg='دوس في المنطقة الخضرا';upd();return;
    }
    if(state==='ready'){state='play';msg='دوس في المنطقة الخضرا';upd();return}
    if(state!=='play')return;
    if(inZone()){
      const power=0.085+Math.min(0.06,combo*0.012);
      tilt-=power;combo++;
      pops.push({x:PX+rr(-40,40),y:236,txt:combo>2?'+قوة':'تمام',life:1,col:'#8ef0a0',sz:22});
      beep(760+combo*30,.04);
      for(let i=0;i<4;i++)sweat.push({x:PX+rr(-90,90),y:PY-140+rr(-20,20),vy:rr(-120,-30),vx:rr(-70,70),r:rr(2,4),life:1});
      flash=.35;
    }else{
      tilt+=0.075;combo=0;
      pops.push({x:PX+rr(-40,40),y:236,txt:'بدري',life:1,col:'#ff8a80',sz:20});
      beep(180,.07,'square');shake=.7;
    }
    if(tilt<=-1)winRound();
    if(tilt>=1)loseRound();
    upd();
  };

  const winRound=()=>{
    wins++;tilt=-1;state='win';combo=0;
    beep(1040,.1);flash=.6;
    for(let i=0;i<20;i++)sweat.push({x:PX+rr(-120,120),y:PY-120+rr(-40,40),vy:rr(-220,-60),vx:rr(-140,140),r:rr(2,4),life:1});
    if(wins>best){best=wins;store.set('awbest',best);newBest=true}
    nextOpp();upd();
  };

  const loseRound=()=>{
    lives--;tilt=1;combo=0;
    beep(160,.14,'square');shake=1;
    if(lives<=0){state='over';if(wins>best){best=wins;store.set('awbest',best);newBest=true}}
    else state='lose';
    upd();
  };

  const step=(dt)=>{
    if(!loopOn)return;
    for(const s of sweat){s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=520*dt;s.life-=dt*1.5}
    sweat=sweat.filter(s=>s.life>0);
    for(const p of pops){p.y-=46*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(shake>0)shake=Math.max(0,shake-dt*3.4);
    if(flash>0)flash=Math.max(0,flash-dt*2.2);
    if(state!=='play')return;

    mk+=mkDir*mkSpd*dt;
    if(mk>1){mk=1;mkDir=-1}
    if(mk<0){mk=0;mkDir=1}

    // ضغط الخصم
    tilt+=oppPress*dt;
    // لو سبت السحب، الخصم بيكسب أرض
    if(mk<0.25)tilt+=0.02*dt;
    tilt=Math.max(-1.2,Math.min(1.2,tilt));
    if(tilt>=1)loseRound();
    if(tilt<=-1)winRound();
  };

  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    tap();
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__aw={state:()=>state,tilt:()=>tilt,mk:()=>mk,wins:()=>wins,lives:()=>lives,
    best:()=>best,level:()=>level,inZone,setMk:v=>{mk=v},setTilt:v=>{tilt=v},tap,
    reset,render:draw,
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()}};
});
