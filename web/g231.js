/* ===== الفخار ===== */
add('pottery','الفخار','🏺','ألعاب مهارة','حرّك صباعك على الطين وهو بيلف عشان تعمل شكل الفخار اللي مرسوم — لما يطابقه تخلصه وتاخد نقطك',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const CX=320,TOP=210,BOT=560,N=17,MAXR=120;
  let best=store.get('potbest',0)||0;
  let score=0,left=45,started=false,over=false,pots=0,spin=0,holdT=0,
      r=[],t=[],drag=null,pops=[],bits=[],match=0,msg='حرّك صباعك على الطين',
      clock=Date.now(),loopOn=true,newBest=false,flash=0,bestMatch=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>النقط <b class="gold" id="pts" style="font-size:19px">0</b></span>
    <span>الوقت <b id="ptt" style="font-size:19px">45</b></span>
    <span>الفخار <b class="gold" id="ptn" style="font-size:19px">0</b></span></div>
  <div class="row"><canvas id="ptcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#1b1410;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="pth">حرّك صباعك على الطين</div>`;
  const cv=$('#ptcv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#pts',el);if(a)a.textContent=score;
    const b=$('#ptt',el);if(b)b.textContent=Math.max(0,Math.ceil(left));
    const c=$('#ptn',el);if(c)c.textContent=pots;
    const h=$('#pth',el);if(h)h.textContent=over?'خلص الوقت — دوس تاني':msg};

  const yOf=i=>TOP+(BOT-TOP)*i/(N-1);

  const newPot=()=>{
    // شكل مستهدف ناعم
    const a=rr(0.55,1.0), b=rr(0.3,0.95), c=rr(0.45,1.0), ph=rr(0,6.2);
    t=[];r=[];
    for(let i=0;i<N;i++){
      const u=i/(N-1);
      let v=0.42+0.34*Math.sin(u*3.1+ph)*a+0.22*Math.sin(u*6.4+ph*2)*b+0.18*c*(1-u);
      if(u<0.12)v*=0.55+u*2.2;            // رقبة ضيقة
      if(u>0.9)v=Math.max(v,0.52);         // قاعدة
      v=Math.max(0.16,Math.min(0.95,v));
      t.push(v*MAXR);
      r.push(MAXR*0.45);
    }
    holdT=0;bestMatch=0;
  };

  const calcMatch=()=>{
    let e=0;
    for(let i=0;i<N;i++)e+=Math.abs(r[i]-t[i]);
    match=Math.max(0,Math.min(1,1-(e/N)/68));
    return match;
  };

  const reset=()=>{score=0;left=45;started=false;over=false;pots=0;spin=0;pops=[];bits=[];
    newBest=false;flash=0;drag=null;msg='حرّك صباعك على الطين';newPot();upd()};

  /* ---------- رسم ---------- */
  const drawRoom=()=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#241a13');bg.addColorStop(.6,'#191210');bg.addColorStop(1,'#100b09');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    // شباك ضوء
    const l=g.createRadialGradient(CX,120,30,CX,120,520);
    l.addColorStop(0,'rgba(255,196,120,.22)');l.addColorStop(1,'rgba(255,196,120,0)');
    g.fillStyle=l;g.fillRect(0,0,W,H);
    // طاولة
    g.fillStyle='#3a2a1e';g.fillRect(0,BOT+34,W,H-BOT-34);
    g.fillStyle='rgba(255,255,255,.05)';g.fillRect(0,BOT+34,W,6);
  };

  const drawWheel=()=>{
    const wy=BOT+16;
    g.fillStyle='#2b2119';g.beginPath();g.ellipse(CX,wy+16,168,26,0,0,TAU);g.fill();
    const wg=g.createLinearGradient(0,wy-16,0,wy+30);
    wg.addColorStop(0,'#6b5442');wg.addColorStop(.5,'#4a3a2c');wg.addColorStop(1,'#2a2018');
    g.fillStyle=wg;g.beginPath();g.ellipse(CX,wy,150,22,0,0,TAU);g.fill();
    g.strokeStyle='rgba(255,255,255,.10)';g.lineWidth=2;
    for(let i=0;i<10;i++){
      const a=spin+i*TAU/10;
      g.beginPath();g.moveTo(CX,wy);
      g.lineTo(CX+Math.cos(a)*146,wy+Math.sin(a)*21);g.stroke();
    }
    g.strokeStyle='rgba(255,220,160,.18)';g.lineWidth=3;
    g.beginPath();g.ellipse(CX,wy,150,22,0,0,TAU);g.stroke();
  };

  const smooth=(pts)=>{
    g.beginPath();g.moveTo(pts[0][0],pts[0][1]);
    for(let i=1;i<pts.length-1;i++){
      const xc=(pts[i][0]+pts[i+1][0])/2,yc=(pts[i][1]+pts[i+1][1])/2;
      g.quadraticCurveTo(pts[i][0],pts[i][1],xc,yc);
    }
    const L=pts[pts.length-1];g.lineTo(L[0],L[1]);
  };
  const outline=(arr)=>{
    const pts=[];
    for(let i=0;i<N;i++)pts.push([CX+arr[i],yOf(i)]);
    for(let i=N-1;i>=0;i--)pts.push([CX-arr[i],yOf(i)]);
    return pts;
  };

  const drawPot=()=>{

    // الطين
    const cg=g.createLinearGradient(CX-MAXR,0,CX+MAXR,0);
    cg.addColorStop(0,'#8d4a2c');cg.addColorStop(.35,'#c96a3d');cg.addColorStop(.62,'#b95f36');cg.addColorStop(1,'#7d3f26');
    g.fillStyle=cg;
    smooth(outline(r));g.closePath();g.fill();
    // لمعة
    g.strokeStyle='rgba(255,210,170,.35)';g.lineWidth=5;
    g.beginPath();
    for(let i=0;i<N;i++){const x=CX-r[i]*0.62,y=yOf(i);i?g.lineTo(x,y):g.moveTo(x,y)}
    g.stroke();
    // الشكل المطلوب (فوق الطين عشان يبان)
    g.strokeStyle='rgba(130,245,185,.85)';g.lineWidth=2.4;g.setLineDash([7,7]);
    smooth(outline(t));g.closePath();g.stroke();g.setLineDash([]);
    // فواصل الدوران
    g.strokeStyle='rgba(0,0,0,.16)';g.lineWidth=2;
    for(let i=1;i<N-1;i+=2){
      g.beginPath();g.moveTo(CX-r[i],yOf(i));g.lineTo(CX+r[i],yOf(i));g.stroke();
    }
    // وش علوي
    g.fillStyle='#e08a55';g.beginPath();g.ellipse(CX,TOP,r[0],10,0,0,TAU);g.fill();
    g.fillStyle='#3a1d10';g.beginPath();g.ellipse(CX,TOP+1,r[0]*0.55,5,0,0,TAU);g.fill();
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    drawRoom();
    drawWheel();
    drawPot();
    for(const p of bits){
      g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;
      g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill();g.globalAlpha=1;
    }
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;g.direction='ltr';
      g.font='bold '+p.sz+'px system-ui';g.textAlign='center';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    // مؤشر التطابق
    const pct=Math.round(match*100);
    g.fillStyle='rgba(0,0,0,.42)';
    if(g.roundRect)g.roundRect(CX-140,H-56,280,22,11);else g.rect(CX-140,H-56,280,22);
    g.fill();
    const mg=g.createLinearGradient(CX-140,0,CX+140,0);
    mg.addColorStop(0,'#ff8a65');mg.addColorStop(.6,'#ffd166');mg.addColorStop(1,'#69f0ae');
    g.fillStyle=mg;
    if(g.roundRect)g.roundRect(CX-138,H-54,276*Math.max(0,Math.min(1,match)),18,9);
    else g.rect(CX-138,H-54,276*match,18);
    g.fill();
    g.fillStyle='#ffffff';g.font='bold 13px system-ui';g.textAlign='center';g.direction='ltr';
    g.fillText(pct+'%',CX,H-40);
    if(flash>0){
      g.fillStyle='rgba(120,240,180,'+(flash*0.35).toFixed(2)+')';g.fillRect(0,0,W,H);
    }
    if(over){
      g.fillStyle='rgba(0,0,0,.64)';g.fillRect(0,0,W,H);
      g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 42px system-ui';g.fillText(score,CX,300);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('نقطة',CX,338);
      g.fillStyle='#ffffff';g.font='bold 24px system-ui';g.fillText('خلص الوقت',CX,396);
      g.fillStyle='rgba(255,255,255,.8)';g.font='bold 18px system-ui';
      g.fillText('فخار: '+pots,CX,432);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,CX,466);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',CX,524);
    }
  };

  /* ---------- منطق ---------- */
  const finishPot=()=>{
    const pct=Math.round(match*100);
    const add=Math.round(6+pct*0.14);
    score+=add;pots++;
    pops.push({x:CX,y:TOP-30,txt:'+'+add,life:1,col:'#8ef0a0',sz:28});
    pops.push({x:CX,y:TOP-66,txt:pct+'%',life:1,col:'#ffffff',sz:20});
    for(let i=0;i<18;i++)bits.push({x:CX+rr(-70,70),y:yOf(rr(0,1)),vx:rr(-120,120),vy:rr(-180,-40),r:rr(1.6,3.4),life:1,col:'#e08a55'});
    flash=1;beep(880,.08);
    newPot();upd();
  };

  const step=(dt)=>{
    if(!loopOn)return;
    spin+=dt*(started?2.6:1.4);
    calcMatch();
    if(match>bestMatch)bestMatch=match;
    for(const p of bits){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=700*dt;p.life-=dt*1.5}
    bits=bits.filter(p=>p.life>0);
    for(const p of pops){p.y-=44*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(flash>0)flash=Math.max(0,flash-dt*2);
    if(started&&!over){left-=dt;if(left<=0){left=0;over=true;msg='خلص الوقت';
      if(score>best){best=score;store.set('potbest',best);newBest=true}upd()}}
    if(drag&&!over){
      const i=drag.i;
      const want=Math.max(14,Math.min(MAXR*0.98,Math.abs(drag.x-CX)));
      r[i]+=(want-r[i])*Math.min(1,14*dt);
      if(i>0)r[i-1]+=(want*0.92-r[i-1])*Math.min(1,7*dt);
      if(i<N-1)r[i+1]+=(want*0.92-r[i+1])*Math.min(1,7*dt);
    }
    if(match>=0.93&&!over){
      holdT+=dt;
      if(holdT>0.28)finishPot();
    }else holdT=Math.max(0,holdT-dt*2);
  };

  const pos=e=>{const r2=cv.getBoundingClientRect();return [(e.clientX-r2.left)*W/r2.width,(e.clientY-r2.top)*H/r2.height]};
  const bandAt=y=>{
    let i=Math.round((y-TOP)/((BOT-TOP)/(N-1)));
    return Math.max(0,Math.min(N-1,i));
  };
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    const p=pos(e);
    drag={i:bandAt(p[1]),x:p[0],y:p[1]};
    if(!started){started=true;msg='كمّل الشكل لحد ما يطابق'}
  });
  cv.addEventListener('pointermove',e=>{
    if(e.cancelable)e.preventDefault();
    if(!drag||over)return;
    const p=pos(e);
    drag.i=bandAt(p[1]);drag.x=p[0];drag.y=p[1];
  });
  cv.addEventListener('pointerup',()=>{drag=null});
  cv.addEventListener('pointercancel',()=>{drag=null});

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__pt={state:()=>over?'over':'play',score:()=>score,pots:()=>pots,left:()=>left,over:()=>over,
    match:()=>match,best:()=>best,r:()=>r.slice(),t:()=>t.slice(),
    setR:(i,v)=>{r[i]=v},setAll:(v)=>{for(let i=0;i<N;i++)r[i]=t[i]*v},
    copyTarget:()=>{for(let i=0;i<N;i++)r[i]=t[i]},
    tap:(x,y)=>{if(over){reset();return}drag={i:bandAt(y),x,y};if(!started){started=true}},
    dragTo:(x,y)=>{if(drag){drag.i=bandAt(y);drag.x=x}},
    release:()=>{drag=null},reset,render:draw,setTime:v=>{left=v;started=true},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()}};
});
