/* ===== المسمار ===== */
add('nail','المسمار','🔨','ألعاب مهارة','دوس في الوقت الصح لما المطرقة تبقى على المسمار — كل ضربة مظبوطة بتدخّل المسمار جوه الخشب',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const CX=320,TOPY=330,NLEN=112,PIVY=66,ARM=150,AMP=0.62;
  let best=store.get('nailbest',0)||0;
  let state='swing',score=0,left=45,started=false,over=false,nails=0,perfects=0,
      phase=0,ang=0,spd=1,depth=0,bent=false,hitT=0,hitPow=0,nextT=0,
      spark=[],pops=[],shake=0,msg='دوس لما المطرقة تبقى على المسمار',
      clock=Date.now(),loopOn=true,newBest=false,pop=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>النقط <b class="gold" id="nls" style="font-size:19px">0</b></span>
    <span>الوقت <b id="nlt" style="font-size:19px">45</b></span>
    <span>المسامير <b class="gold" id="nln" style="font-size:19px">0</b></span></div>
  <div class="row"><canvas id="nlcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#241c14;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="nlh">دوس لما المطرقة تبقى على المسمار</div>`;
  const cv=$('#nlcv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#nls',el);if(a)a.textContent=score;
    const b=$('#nlt',el);if(b)b.textContent=Math.max(0,Math.ceil(left));
    const c=$('#nln',el);if(c)c.textContent=nails;
    const h=$('#nlh',el);if(h)h.textContent=over?'خلص الوقت — دوس تاني':msg};

  const reset=()=>{score=0;left=45;started=false;over=false;nails=0;perfects=0;phase=0;ang=0;
    spd=1;depth=0;bent=false;hitT=0;nextT=0;spark=[];pops=[];shake=0;newBest=false;
    state='swing';msg='دوس لما المطرقة تبقى على المسمار';upd()};

  /* ---------- رسم ---------- */
  const drawRoom=()=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#2b2118');bg.addColorStop(.55,'#1f1811');bg.addColorStop(1,'#140f0a');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    for(let i=0;i<9;i++){
      g.fillStyle=i%2?'rgba(255,220,170,.035)':'rgba(0,0,0,.16)';
      g.fillRect(i*74,0,66,H);
      g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;
      g.beginPath();g.moveTo(i*74,0);g.lineTo(i*74,H);g.stroke();
    }
    const lamp=g.createRadialGradient(CX,10,20,CX,10,520);
    lamp.addColorStop(0,'rgba(255,214,140,.30)');lamp.addColorStop(1,'rgba(255,214,140,0)');
    g.fillStyle=lamp;g.fillRect(0,0,W,H);
    g.fillStyle='#3a2c1d';g.fillRect(CX-40,0,80,16);
    g.fillStyle='#ffd88a';g.beginPath();g.ellipse(CX,20,26,12,0,0,TAU);g.fill();
    g.fillStyle='rgba(255,216,138,.18)';g.beginPath();g.ellipse(CX,22,40,18,0,0,TAU);g.fill();
  };

  const drawPost=()=>{
    const x0=CX-84,x1=CX+84,top=TOPY,bot=H-20;
    const wg=g.createLinearGradient(x0,0,x1,0);
    wg.addColorStop(0,'#8a6136');wg.addColorStop(.28,'#c49257');wg.addColorStop(.6,'#b5824a');wg.addColorStop(1,'#7a5530');
    g.fillStyle=wg;
    g.beginPath();
    if(g.roundRect)g.roundRect(x0,top,168,bot-top,10);else g.rect(x0,top,168,bot-top);
    g.fill();
    // عروق الخشب
    for(let i=0;i<9;i++){
      const gx=x0+12+i*18;
      g.strokeStyle=i%2?'rgba(90,58,28,.30)':'rgba(255,225,180,.10)';
      g.lineWidth=2;
      g.beginPath();g.moveTo(gx,top+8);
      g.bezierCurveTo(gx+6,top+120,gx-8,top+240,gx+4,bot-6);g.stroke();
    }
    // عقدة خشب
    g.fillStyle='rgba(90,58,28,.55)';g.beginPath();g.ellipse(CX+46,TOPY+150,13,20,0.2,0,TAU);g.fill();
    g.strokeStyle='rgba(60,38,18,.5)';g.lineWidth=2;g.beginPath();g.ellipse(CX+46,TOPY+150,19,27,0.2,0,TAU);g.stroke();
    // الوش العلوي
    g.fillStyle='#d9a86b';g.beginPath();g.ellipse(CX,top,84,16,0,0,TAU);g.fill();
    g.strokeStyle='rgba(80,50,24,.55)';g.lineWidth=2;g.stroke();
    // حزام معدني
    g.fillStyle='#5d6a72';g.fillRect(x0,TOPY+186,168,20);
    g.fillStyle='#7f8d96';g.fillRect(x0,TOPY+186,168,6);
    g.fillStyle='#3f4a51';g.fillRect(x0,TOPY+202,168,4);
  };

  const drawNail=()=>{
    const headY=TOPY-(NLEN-depth);
    const bx=bent?Math.sin((NLEN-depth)/NLEN*3.1)*16:0;
    g.save();
    // الجسم
    g.strokeStyle='#cfd6de';g.lineWidth=13;g.lineCap='round';
    g.beginPath();g.moveTo(CX,TOPY+4);
    if(bent)g.quadraticCurveTo(CX+bx*0.4,headY+40,CX+bx,headY);
    else g.lineTo(CX,headY);
    g.stroke();
    g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=4;
    g.beginPath();g.moveTo(CX-2,TOPY+2);
    if(bent)g.quadraticCurveTo(CX+bx*0.4-2,headY+40,CX+bx-2,headY+4);
    else g.lineTo(CX-2,headY+4);
    g.stroke();
    // الراس
    const hx=CX+bx,hy=headY;
    const hg=g.createRadialGradient(hx-5,hy-4,2,hx,hy,18);
    hg.addColorStop(0,'#ffffff');hg.addColorStop(.5,'#d7dee6');hg.addColorStop(1,'#8a949e');
    g.fillStyle=hg;g.beginPath();g.ellipse(hx,hy,17,9,0,0,TAU);g.fill();
    g.strokeStyle='#6d7781';g.lineWidth=2;g.stroke();
    g.restore();
    return {x:hx,y:hy};
  };

  const drawHammer=(nx,ny)=>{
    // المطرقة بتلف حوالين نقطة الربط
    let a=ang,hy=0;
    if(state==='hit'){
      const k=Math.min(1,hitT/0.10);
      a=ang*(1-k);
    }
    const hx=CX+Math.sin(a)*ARM, hyy=PIVY+Math.cos(a)*ARM;
    const px=hx,py=hyy;
    if(state==='hit'){
      const k=Math.min(1,hitT/0.10);
      hy=1;
      g.save();
      g.translate(px+(nx-px)*k,py+(ny-py)*k);
    }else{
      g.save();g.translate(px,py);
    }
    g.rotate(a*0.9);
    // اليد
    g.strokeStyle='#a9743f';g.lineWidth=13;g.lineCap='round';
    g.beginPath();g.moveTo(0,-6);g.lineTo(0,-62);g.stroke();
    g.strokeStyle='rgba(255,220,170,.28)';g.lineWidth=4;
    g.beginPath();g.moveTo(-3,-8);g.lineTo(-3,-58);g.stroke();
    // الراس
    const hdg=g.createLinearGradient(-30,0,30,0);
    hdg.addColorStop(0,'#6d7781');hdg.addColorStop(.35,'#c3ccd4');hdg.addColorStop(.7,'#9aa4ad');hdg.addColorStop(1,'#5f6970');
    g.fillStyle=hdg;
    if(g.roundRect)g.roundRect(-30,-22,60,26,6);else g.rect(-30,-22,60,26);
    g.fill();
    g.fillStyle='rgba(255,255,255,.5)';g.fillRect(-22,-18,44,4);
    g.fillStyle='#4d565d';g.fillRect(-30,-2,60,5);
    g.restore();
    return {x:px,y:py};
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    g.save();
    if(shake>0)g.translate(rr(-3,3)*shake,rr(-3,3)*shake);
    drawRoom();
    drawPost();
    const nh=drawNail();
    // السحب (قوس الحركة)
    g.strokeStyle='rgba(255,216,138,.16)';g.lineWidth=2;g.setLineDash([7,9]);
    g.beginPath();g.arc(CX,PIVY,ARM,Math.PI/2-AMP,Math.PI/2+AMP);g.stroke();
    g.setLineDash([]);
    drawHammer(nh.x,nh.y);
    for(const p of spark){
      g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;
      g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill();g.globalAlpha=1;
    }
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;g.direction='ltr';
      g.font='bold '+p.sz+'px system-ui';g.textAlign='center';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    // مؤشر القوة
    if(!over){
      const p=Math.max(0,1-Math.abs(ang)/AMP);
      const bw=260,bx=CX-bw/2,by=H-58;
      g.fillStyle='rgba(0,0,0,.45)';
      if(g.roundRect)g.roundRect(bx,by,bw,16,8);else g.rect(bx,by,bw,16);
      g.fill();
      const cg=g.createLinearGradient(bx,0,bx+bw,0);
      cg.addColorStop(0,'#ff5252');cg.addColorStop(.55,'#ffd166');cg.addColorStop(1,'#69f0ae');
      g.fillStyle=cg;
      if(g.roundRect)g.roundRect(bx+2,by+2,(bw-4)*p,12,6);else g.rect(bx+2,by+2,(bw-4)*p,12);
      g.fill();
      g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=2;
      g.beginPath();g.moveTo(bx+bw*0.86,by-4);g.lineTo(bx+bw*0.86,by+20);g.stroke();
    }
    g.restore();
    if(over){
      g.fillStyle='rgba(0,0,0,.64)';g.fillRect(0,0,W,H);
      g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 42px system-ui';g.fillText(score,CX,300);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('نقطة',CX,338);
      g.fillStyle='#ffffff';g.font='bold 24px system-ui';g.fillText('خلص الوقت',CX,396);
      g.fillStyle='rgba(255,255,255,.8)';g.font='bold 18px system-ui';
      g.fillText('مسامير: '+nails,CX,432);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,CX,466);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',CX,524);
    }
  };

  /* ---------- منطق ---------- */
  const burst=(x,y,n,col)=>{
    for(let i=0;i<n;i++)spark.push({x,y,vx:rr(-190,190),vy:rr(-260,-40),r:rr(1.6,3.6),life:1,col:col||(i%2?'#ffd166':'#ffffff')});
  };

  const finishNail=()=>{
    nails++;
    const add=bent?5:10;
    score+=add;
    pops.push({x:CX,y:TOPY-70,txt:'+'+add,life:1,col:bent?'#ffd166':'#8ef0a0',sz:26});
    if(perfects>=3&&!bent){score+=5;pops.push({x:CX,y:TOPY-104,txt:'+5 تمام',life:1,col:'#8ef0a0',sz:20})}
    burst(CX,TOPY,16,'#ffd166');
    beep(bent?420:880,.07);
    state='next';nextT=0;upd();
  };

  const tap=()=>{
    if(state!=='swing'||over)return;
    if(!started){started=true;msg='كمّل — دوس في الوقت الصح'}
    const p=Math.max(0,1-Math.abs(ang)/AMP);
    hitPow=p;hitT=0;state='hit';
    const weak=p<0.22;
    if(weak){bent=true;shake=1;pops.push({x:CX,y:TOPY-120,txt:'لخبطت',life:1,col:'#ff8a80',sz:22});beep(160,.09,'square')}
    depth+=weak?7:8+p*27;
    if(p>0.86){perfects++;pops.push({x:CX+70,y:TOPY-90,txt:'تمام',life:1,col:'#8ef0a0',sz:22});beep(1040,.05)}
    burst(CX,TOPY-(NLEN-depth),weak?4:9,weak?'#ff8a80':'#ffe9a8');
    if(depth>=100){depth=100}
    upd();
  };

  const step=(dt)=>{
    if(!loopOn)return;
    phase+=dt*spd*3.05;
    if(state==='swing'&&!over)ang=Math.sin(phase)*AMP;
    for(const p of spark){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=900*dt;p.life-=dt*1.9}
    spark=spark.filter(p=>p.life>0);
    for(const p of pops){p.y-=46*dt;p.life-=dt*1.15}
    pops=pops.filter(p=>p.life>0);
    if(shake>0)shake=Math.max(0,shake-dt*5);
    if(started&&!over){left-=dt;if(left<=0){left=0;over=true;msg='خلص الوقت';
      if(score>best){best=score;store.set('nailbest',best);newBest=true}
      if(state!=='hit'){state='over';upd()}}}
    if(state==='hit'){
      hitT+=dt;
      if(hitT>=0.10){
        if(depth>=100)finishNail();
        else{state='swing';spd=Math.min(2.4,spd+0.045);ang=Math.sin(phase)*AMP}
        upd();
      }
    }else if(state==='next'){
      nextT+=dt;
      if(nextT>=0.34){depth=0;bent=false;perfects=0;state='swing';ang=Math.sin(phase)*AMP;upd()}
    }
  };

  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    tap();
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__nl={state:()=>state,score:()=>score,depth:()=>depth,left:()=>left,over:()=>over,
    nails:()=>nails,bent:()=>bent,ang:()=>ang,spd:()=>spd,best:()=>best,
    tap,reset,render:draw,setTime:v=>{left=v;started=true},start:()=>{started=true},
    setAng:v=>{ang=v},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()}};
});
