/* ===== الترامبولين ===== */
add('trampoline','الترامبولين','🤸','ألعاب مهارة','دوس عشان تعمل قلبة في الهوا، وخلي بالك تنزل على رجلك — لو نزلت وانت لسه بتلف تخسر قلب من ٣',el=>{
  const W=640,H=660,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const MAT=H-112,MR=24;
  let best=store.get('tmbest',0)||0;
  let y=MAT-MR,vy=0,ang=0,flipT=-1,flips=0,lives=3,score=0,combo=0,bounces=0,
      state='play',parts=[],pops=[],shake=0,newBest=false,
      clock=Date.now(),loopOn=true,trail=[];

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>النقط <b class="gold" id="tms" style="font-size:19px">0</b></span>
    <span>القلبات <b id="tmf" style="font-size:19px">0</b></span>
    <span>قلوب <b class="gold" id="tml" style="font-size:19px">3</b></span></div>
  <div class="row"><canvas id="tmcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#7fc4ff;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="tmh">دوس على الشاشة عشان تعمل قلبة</div>`;
  const cv=$('#tmcv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#tms',el);if(a)a.textContent=score;
    const b=$('#tmf',el);if(b)b.textContent=flips;
    const c=$('#tml',el);if(c)c.textContent=lives;
    const h=$('#tmh',el);if(h)h.textContent=state==='over'?'خلصت — دوس تاني عشان تبدأ من جديد':
      flipT>=0?'لف… استنى لما تبقى واقف':'دوس على الشاشة عشان تعمل قلبة'};

  const reset=()=>{y=MAT-MR;vy=0;ang=0;flipT=-1;flips=0;lives=3;score=0;combo=0;bounces=0;
    state='play';parts=[];pops=[];shake=0;newBest=false;trail=[];upd()};

  const doFlip=()=>{
    if(state==='over'){reset();return}
    if(state!=='play')return;
    if(flipT>=0)return;
    flipT=0;beep(560,.05);upd();
  };

  const land=()=>{
    if(flipT>=0){
      // نزل وهو بيلف
      lives--;combo=0;ang=0;flipT=-1;shake=1;beep(160,.12);
      pops.push({x:W/2,y:MAT-140,txt:'نزلت وانت بتلف',life:1,col:'#ff5252',sz:24});
      for(let i=0;i<16;i++)parts.push({x:W/2+rr(-40,40),y:MAT-10,vx:rr(-3,3),vy:rr(-3.4,-.4),r:rr(2,4.4),life:1,col:'#ff8a65'});
      if(lives<=0){state='over';
        if(score>best){best=score;store.set('tmbest',best);newBest=true}
        upd();return}
    }else{
      combo++;bounces++;
      const gain=2+Math.min(8,combo);
      score+=gain;
      pops.push({x:W/2,y:MAT-150,txt:'+'+gain,life:1,col:'#8ef0a8',sz:24});
      beep(700,.05);
    }
    vy=-(940+Math.min(320,bounces*22));
    upd();
  };

  /* ---------- الرسم ---------- */
  const draw=()=>{
    g.save();
    if(shake>0){g.translate(rr(-5,5)*shake,rr(-5,5)*shake)}
    // سما
    const sky=g.createLinearGradient(0,0,0,MAT);
    sky.addColorStop(0,'#2b8fe0');sky.addColorStop(.6,'#7fc4ff');sky.addColorStop(1,'#cfeaff');
    g.fillStyle=sky;g.fillRect(-8,-8,W+16,MAT+8);
    // شمس
    g.fillStyle='rgba(255,246,200,.85)';g.beginPath();g.arc(96,86,40,0,TAU);g.fill();
    g.fillStyle='rgba(255,246,200,.20)';g.beginPath();g.arc(96,86,70,0,TAU);g.fill();
    // سحاب
    const cl=[[180,110,1],[470,70,.8],[330,160,.65],[560,190,.5]];
    for(const [cx,cy,s] of cl){
      g.fillStyle='rgba(255,255,255,'+(0.85*s)+')';
      g.beginPath();g.arc(cx,cy,26*s,0,TAU);g.fill();
      g.beginPath();g.arc(cx+24*s,cy+6*s,20*s,0,TAU);g.fill();
      g.beginPath();g.arc(cx-24*s,cy+8*s,17*s,0,TAU);g.fill();
      g.beginPath();g.arc(cx+4*s,cy-14*s,18*s,0,TAU);g.fill();
    }
    // تلال بعيدة
    g.fillStyle='#9fd3a8';
    g.beginPath();g.ellipse(120,MAT-18,220,80,0,Math.PI,0);g.fill();
    g.beginPath();g.ellipse(520,MAT-16,240,86,0,Math.PI,0);g.fill();
    g.fillStyle='#b9e2bf';
    g.beginPath();g.ellipse(330,MAT-14,180,62,0,Math.PI,0);g.fill();
    // منطاد بعيد
    (function(){
      const bx=520,by=232;
      g.fillStyle='#ff8a65';g.beginPath();g.ellipse(bx,by,26,30,0,0,TAU);g.fill();
      g.fillStyle='#ffd166';g.beginPath();g.ellipse(bx,by,26,30,0,Math.PI*1.15,Math.PI*1.85);g.fill();
      g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1.5;
      g.beginPath();g.moveTo(bx-10,by+26);g.lineTo(bx-6,by+42);g.stroke();
      g.beginPath();g.moveTo(bx+10,by+26);g.lineTo(bx+6,by+42);g.stroke();
      g.fillStyle='#8a5a3a';g.fillRect(bx-9,by+40,18,13);
    })();
    // طيور
    const bird=(bx,by,sc)=>{
      g.strokeStyle='rgba(40,60,80,.45)';g.lineWidth=2.4*sc;g.lineCap='round';
      g.beginPath();g.moveTo(bx-7*sc,by);g.quadraticCurveTo(bx-3*sc,by-4*sc,bx,by);
      g.quadraticCurveTo(bx+3*sc,by-4*sc,bx+7*sc,by);g.stroke();
    };
    bird(280,130,1);bird(310,112,.8);bird(250,112,.7);
    // شجر
    for(const tx of [40,W-40]){
      g.fillStyle='#6b4a2f';g.fillRect(tx-8,MAT-40,16,70);
      g.fillStyle='#2f8f4e';g.beginPath();g.arc(tx,MAT-60,44,0,TAU);g.fill();
      g.fillStyle='#3aa85e';g.beginPath();g.arc(tx-16,MAT-72,26,0,TAU);g.fill();
      g.beginPath();g.arc(tx+20,MAT-66,24,0,TAU);g.fill();
    }
    // نجيلة
    const gr=g.createLinearGradient(0,MAT-10,0,H);
    gr.addColorStop(0,'#4aa85a');gr.addColorStop(1,'#2c6f3a');
    g.fillStyle=gr;g.fillRect(0,MAT-6,W,H-MAT+6);
    g.fillStyle='rgba(255,255,255,.05)';
    for(let i=0;i<5;i++)g.fillRect(0,MAT+10+i*26,W,12);

    // ترامبولين
    const mw=170;
    g.fillStyle='rgba(0,0,0,.16)';g.beginPath();g.ellipse(W/2,MAT+26,mw*0.9,14,0,0,TAU);g.fill();
    // رجلين
    g.strokeStyle='#8a94a6';g.lineWidth=9;g.lineCap='round';
    g.beginPath();g.moveTo(W/2-70,MAT+6);g.lineTo(W/2-92,MAT+46);g.stroke();
    g.beginPath();g.moveTo(W/2+70,MAT+6);g.lineTo(W/2+92,MAT+46);g.stroke();
    // سوست
    for(let i=-6;i<=6;i++){
      const sx=W/2+i*22;
      g.strokeStyle='#b9c2d0';g.lineWidth=2.5;
      g.beginPath();
      for(let k=0;k<4;k++){g.lineTo(sx+(k%2?5:-5),MAT+4+k*5)}
      g.stroke();
    }
    // شبكة
    const mg=g.createLinearGradient(0,MAT-26,0,MAT+8);
    mg.addColorStop(0,'#2a3550');mg.addColorStop(1,'#161d2e');
    g.fillStyle=mg;g.beginPath();g.ellipse(W/2,MAT-2,mw,26,0,0,TAU);g.fill();
    g.strokeStyle='#4f7fd0';g.lineWidth=5;g.beginPath();g.ellipse(W/2,MAT-2,mw,26,0,0,TAU);g.stroke();
    g.strokeStyle='rgba(255,255,255,.10)';g.lineWidth=1.5;
    for(let i=-5;i<=5;i++){g.beginPath();g.moveTo(W/2+i*26,MAT-24);g.lineTo(W/2+i*30,MAT+20);g.stroke()}

    // أثر النطة
    for(const t of trail){g.globalAlpha=Math.max(0,t.l)*0.35;g.fillStyle='#ffffff';
      g.beginPath();g.arc(W/2,t.y,7,0,TAU);g.fill()}
    g.globalAlpha=1;

    // اللاعب
    const px=W/2,py=y;
    g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(px,MAT-2,26,8,0,0,TAU);g.fill();
    const S=1.7;
    g.save();g.translate(px,py-(S-1)*MR);g.rotate(ang);g.scale(S,S);
    // رجلين
    g.strokeStyle='#2b3a4d';g.lineWidth=7;g.lineCap='round';
    g.beginPath();g.moveTo(-6,10);g.lineTo(-9,MR-2);g.stroke();
    g.beginPath();g.moveTo(6,10);g.lineTo(9,MR-2);g.stroke();
    // جسم
    g.fillStyle='#ff7a3d';g.beginPath();
    if(g.roundRect)g.roundRect(-13,-8,26,22,7);else g.rect(-13,-8,26,22);
    g.fill();
    // ايدين
    g.strokeStyle='#f7c9a3';g.lineWidth=6;
    g.beginPath();g.moveTo(-11,-4);g.lineTo(-22,-14);g.stroke();
    g.beginPath();g.moveTo(11,-4);g.lineTo(22,-14);g.stroke();
    // راس
    g.fillStyle='#f7c9a3';g.beginPath();g.arc(0,-20,13,0,TAU);g.fill();
    g.fillStyle='#2b2118';g.beginPath();g.arc(0,-24,12,Math.PI*1.05,Math.PI*1.95);g.fill();
    g.fillStyle='#fff';g.beginPath();g.arc(5,-19,3.4,0,TAU);g.fill();
    g.fillStyle='#1b2430';g.beginPath();g.arc(5.8,-19,1.7,0,TAU);g.fill();
    g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1.6;
    g.beginPath();g.arc(2,-12,3.4,0,Math.PI);g.stroke();
    g.restore();

    // شرارات وأرقام
    for(const p of parts){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;
      g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()}
    g.globalAlpha=1;
    for(const p of pops){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.font='bold '+p.sz+'px system-ui,-apple-system,sans-serif';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1}
    g.globalAlpha=1;

    // شريط القلبة
    if(flipT>=0){
      const p=Math.min(1,flipT/0.52);
      g.fillStyle='rgba(0,0,0,.35)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-80,26,160,10,5);else g.rect(W/2-80,26,160,10);
      g.fill();
      g.fillStyle='#ffd166';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-80,26,160*p,10,5);else g.rect(W/2-80,26,160*p,10);
      g.fill();
    }
    g.restore();

    if(state==='over'){
      g.fillStyle='rgba(8,14,24,.76)';g.fillRect(0,0,W,H);
      g.fillStyle='rgba(22,32,48,.97)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-186,H/2-166,372,332,26);else g.rect(W/2-186,H/2-166,372,332);
      g.fill();
      g.strokeStyle='rgba(255,209,102,.35)';g.lineWidth=2;g.stroke();
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#fff';g.font='bold 30px system-ui,-apple-system,sans-serif';g.fillText('خلصت النطة',W/2,H/2-112);
      g.fillStyle='#ffd166';g.font='bold 50px system-ui,-apple-system,sans-serif';g.fillText(score+' نقطة',W/2,H/2-46);
      g.fillStyle='#cfd8e6';g.font='bold 20px system-ui,-apple-system,sans-serif';
      g.fillText('عملت '+flips+' قلبة',W/2,H/2+2);
      g.fillStyle=newBest?'#8ef0a8':'#cfd8e6';
      g.fillText(newBest?'أحسن نتيجة ليك':'الأفضل '+Math.max(best,score),W/2,H/2+38);
      const tw=g.measureText('تاني').width+58;
      g.fillStyle='rgba(255,255,255,.94)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+74,tw,52,26);else g.rect(W/2-tw/2,H/2+74,tw,52);
      g.fill();
      g.fillStyle='#10241a';g.font='bold 28px system-ui,-apple-system,sans-serif';g.fillText('تاني',W/2,H/2+101);
    }
  };

  /* ---------- المنطق ---------- */
  const step=(dt)=>{
    if(!loopOn)return;
    for(const p of parts){p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=0.22*dt*60;p.life-=dt*1.4}
    parts=parts.filter(p=>p.life>0);
    for(const p of pops){p.y-=34*dt;p.life-=dt*1.15}
    pops=pops.filter(p=>p.life>0);
    for(const t of trail)t.l-=dt*1.6;
    trail=trail.filter(t=>t.l>0);
    if(shake>0)shake=Math.max(0,shake-dt*3.5);
    if(state!=='play')return;

    if(flipT>=0){
      flipT+=dt;
      ang=TAU*Math.min(1,flipT/0.52);
      if(flipT>=0.52){
        flipT=-1;ang=0;flips++;
        const gain=10+combo*2;
        score+=gain;
        pops.push({x:W/2,y:y-46,txt:'+'+gain,life:1,col:'#ffd166',sz:24});
        upd();
      }
    }
    vy+=1600*dt;
    y+=vy*dt;
    if(Math.random()<dt*20)trail.push({y,l:1});
    if(y>=MAT-MR&&vy>0){y=MAT-MR;land()}
    upd();
  };

  cv.addEventListener('pointerdown',e=>{if(e.cancelable)e.preventDefault();doFlip()});

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__tm={state:()=>state,y:()=>y,vy:()=>vy,ang:()=>ang,flips:()=>flips,lives:()=>lives,
    score:()=>score,combo:()=>combo,best:()=>best,flip:doFlip,flipping:()=>flipT>=0,
    setY:(v)=>{y=v;vy=0},setVy:(v)=>{vy=v},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    reset,render:draw,off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()}};
});
