/* ===== قصة الشعر ===== */
add('haircut','قصة الشعر','✂️','ألعاب مهارة','قص شعر الزبون زي الصورة اللي في النص — الزبون مبسوط لما تقص ٨٠٪ صح',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const HX=330,HY=306,CELL=28;
  const STYLES=[
    {n:'قصّة قصيرة من الجناب',f:(x,y)=>y<300},
    {n:'قصة عالية',f:(x,y)=>y<262},
    {n:'قزع في النص',f:(x,y)=>Math.abs(x-HX)<38},
    {n:'جناب بس وفوق أصلع',f:(x,y)=>Math.abs(x-HX)>54},
    {n:'صلعة',f:()=>false},
    {n:'قصة عادية',f:(x,y)=>y<332}
  ];
  let best=store.get('hcbest',0)||0;
  let score=0,left=60,started=false,over=false,
      cells=[],style=STYLES[0],styleIdx=0,
      px=-999,py=-999,cutting=false,hairs=[],pops=[],
      msg='قص الشعر زي الصورة',resT=0,okRes=false,flash=0,newBest=false,
      t=0,lastUpd=0,clock=Date.now(),loopOn=true;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>زبون مبسوط <b class="gold" id="hcs" style="font-size:19px">0</b></span>
    <span>الوقت <b id="hct" style="font-size:19px">60</b></span>
    <span>دقة <b id="hcm" style="font-size:19px">0</b>٪</span></div>
  <div class="row"><canvas id="hccv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#1b2740;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="row"><button class="btn" id="hcdone" style="width:100%">خلصت القصة</button></div>
  <div class="panel" style="text-align:center;font-size:13px" id="hch">قص الشعر زي الصورة</div>`;
  const cv=$('#hccv',el),g=cv.getContext('2d');

  const matchPct=()=>{
    let need=0,got=0,wrong=0;
    for(const c of cells){
      if(c.keep){if(c.shaved)wrong++}
      else{need++;if(c.shaved)got++}
    }
    if(!need)return 100;
    return Math.max(0,Math.min(100,Math.round((got-wrong*0.5)*100/need)));
  };
  const shavedCount=()=>cells.filter(c=>c.shaved).length;

  const upd=()=>{const a=$('#hcs',el);if(a)a.textContent=score;
    const b=$('#hct',el);if(b)b.textContent=Math.max(0,Math.ceil(left));
    const c=$('#hcm',el);if(c)c.textContent=matchPct();
    const d=$('#hch',el);if(d)d.textContent=over?'خلص الوقت — دوس تاني':msg};

  const buildCells=()=>{
    const out=[];
    for(let y=HY-184;y<=HY+140;y+=CELL){
      for(let x=HX-170;x<=HX+170;x+=CELL){
        const dx=(x-HX)/172,dy=(y-(HY-6))/186;
        if(dx*dx+dy*dy>1)continue;
        const fx=(x-HX)/118,fy=(y-(HY+12))/136;
        if(fx*fx+fy*fy<=0.95)continue;
        if(Math.hypot(x-(HX-124),y-(HY+30))<26)continue;
        if(Math.hypot(x-(HX+124),y-(HY+30))<26)continue;
        if(y>HY+112)continue;
        out.push({x,y,keep:!!style.f(x,y),shaved:false});
      }
    }
    return out;
  };

  const newClient=()=>{
    let i=Math.floor(rr(0,STYLES.length));
    if(i===styleIdx)i=(i+1)%STYLES.length;
    styleIdx=i;style=STYLES[i];
    cells=buildCells();
    px=-999;py=-999;
    resT=.95;
    msg='الزبون عايز: '+style.n;
    upd();
  };

  const reset=()=>{score=0;left=60;started=false;over=false;newBest=false;
    hairs=[];pops=[];flash=0;resT=0;okRes=false;t=0;
    styleIdx=Math.floor(rr(0,STYLES.length));style=STYLES[styleIdx];
    cells=buildCells();
    msg='قص الشعر زي الصورة';upd()};

  const shaveAt=(x,y)=>{
    if(!started||over||resT>0)return 0;
    let n=0;
    for(const c of cells){
      if(c.shaved)continue;
      if(Math.hypot(c.x-x,c.y-y)<37){
        c.shaved=true;n++;
        if(Math.random()<.6)hairs.push({x:c.x,y:c.y,vx:rr(-40,40),vy:rr(-10,30),r:rr(1.5,3.5),life:1});
      }
    }
    if(n){px=x;py=y;upd()}
    return n;
  };

  const finish=()=>{
    if(!started||over)return null;
    const m=matchPct();
    okRes=m>=80;
    if(okRes){score++;flash=1;
      pops.push({x:HX,y:250,txt:'الزبون مبسوط',life:1.2,col:'#8ef0a0',sz:30});
      msg='الزبون مبسوط!';}
    else{pops.push({x:HX,y:250,txt:'مش مظبوط',life:1.2,col:'#ff9d7a',sz:30});
      msg='مش مظبوط — زبون جديد';}
    newClient();
    return {match:m,ok:okRes};
  };

  const step=dt=>{
    if(!loopOn)return;
    t+=dt;
    if(started&&!over){
      left-=dt;
      if(left<=0){left=0;over=true;
        if(score>best){best=score;store.set('hcbest',best);newBest=true}
        upd()}
    }
    if(resT>0)resT=Math.max(0,resT-dt);
    for(const h of hairs){h.x+=h.vx*dt;h.y+=h.vy*dt;h.vy+=160*dt;h.life-=dt*.9}
    hairs=hairs.filter(h=>h.life>0);
    for(const p of pops){p.y-=30*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(flash>0)flash=Math.max(0,flash-dt*2);
    if(t-lastUpd>.12){lastUpd=t;upd()}
  };

  const hairCell=(c,sc)=>{
    const S=sc||1;
    const k=((Math.round(c.x)*7+Math.round(c.y)*13)%5);
    g.fillStyle=k<2?'#4a3222':(k<4?'#573b28':'#3b281b');
    g.beginPath();g.arc(c.x,c.y,15.6*S,0,TAU);g.fill();
    if(k===0){g.fillStyle='rgba(255,255,255,.10)';
      g.beginPath();g.arc(c.x-4*S,c.y-6*S,4.5*S,0,TAU);g.fill()}
  };

  const drawMini=()=>{
    const mx=76,my=90,s=.30;
    g.fillStyle='rgba(8,14,26,.62)';
    g.beginPath();g.roundRect(8,8,136,166,16);g.fill();
    g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=2;g.stroke();
    g.save();g.translate(mx,my);g.scale(s,s);g.translate(-HX,-HY);
    g.fillStyle='#f0c69c';g.beginPath();g.ellipse(HX,HY-6,172,186,0,0,TAU);g.fill();
    for(const c of cells){if(c.keep)hairCell(c)}
    g.restore();
    g.direction='rtl';g.textAlign='center';g.font='bold 15px system-ui';
    g.fillStyle='rgba(255,255,255,.9)';g.fillText('المطلوب',76,160);
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#1d2b47');bg.addColorStop(1,'#101a2b');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    for(let i=0;i<10;i++){
      g.fillStyle=i%2?'rgba(255,255,255,.02)':'rgba(255,255,255,.045)';
      g.fillRect(i*64,0,32,H);
    }
    // mirror
    const mg=g.createLinearGradient(0,110,0,540);
    mg.addColorStop(0,'#40608a');mg.addColorStop(.5,'#2b4463');mg.addColorStop(1,'#1e3149');
    g.fillStyle='#c9a227';
    g.beginPath();g.roundRect(150,108,364,432,28);g.fill();
    g.fillStyle=mg;
    g.beginPath();g.roundRect(160,118,344,412,22);g.fill();
    g.fillStyle='rgba(255,255,255,.06)';
    g.beginPath();g.moveTo(172,128);g.lineTo(292,128);g.lineTo(198,522);g.lineTo(172,522);g.closePath();g.fill();
    // neck + cape
    g.fillStyle='#e0ac81';
    g.beginPath();g.roundRect(HX-46,HY+120,92,120,18);g.fill();
    g.fillStyle='rgba(0,0,0,.13)';g.beginPath();g.ellipse(HX,HY+130,56,22,0,0,TAU);g.fill();
    g.fillStyle='#22304a';
    g.beginPath();g.moveTo(136,H);g.quadraticCurveTo(168,556,252,526);
    g.lineTo(408,526);g.quadraticCurveTo(492,556,524,H);g.closePath();g.fill();
    g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=3;
    g.beginPath();g.moveTo(254,530);g.quadraticCurveTo(HX,596,406,530);g.stroke();
    // head
    g.fillStyle='#f0c69c';
    g.beginPath();g.ellipse(HX,HY-6,172,186,0,0,TAU);g.fill();
    g.beginPath();g.ellipse(HX-124,HY+30,24,32,0,0,TAU);g.fill();
    g.beginPath();g.ellipse(HX+124,HY+30,24,32,0,0,TAU);g.fill();
    const fg=g.createLinearGradient(0,HY-124,0,HY+148);
    fg.addColorStop(0,'#f7d5b0');fg.addColorStop(1,'#e5b085');
    g.fillStyle=fg;
    g.beginPath();g.ellipse(HX,HY+12,118,136,0,0,TAU);g.fill();
    // eyes
    g.fillStyle='#ffffff';
    g.beginPath();g.ellipse(HX-42,HY+6,21,14,0,0,TAU);g.fill();
    g.beginPath();g.ellipse(HX+42,HY+6,21,14,0,0,TAU);g.fill();
    g.fillStyle='#2b3a55';
    g.beginPath();g.arc(HX-42,HY+6,9,0,TAU);g.fill();
    g.beginPath();g.arc(HX+42,HY+6,9,0,TAU);g.fill();
    g.fillStyle='#ffffff';
    g.beginPath();g.arc(HX-39,HY+2,3,0,TAU);g.fill();
    g.beginPath();g.arc(HX+45,HY+2,3,0,TAU);g.fill();
    // brows
    g.strokeStyle='#4a3222';g.lineWidth=6;g.lineCap='round';
    g.beginPath();g.moveTo(HX-62,HY-26);g.quadraticCurveTo(HX-42,HY-36,HX-22,HY-26);g.stroke();
    g.beginPath();g.moveTo(HX+22,HY-26);g.quadraticCurveTo(HX+42,HY-36,HX+62,HY-26);g.stroke();
    // nose + mouth + cheeks
    g.strokeStyle='#d79b71';g.lineWidth=6;
    g.beginPath();g.moveTo(HX,HY+22);g.quadraticCurveTo(HX+12,HY+54,HX-4,HY+58);g.stroke();
    g.fillStyle='rgba(230,120,110,.18)';
    g.beginPath();g.ellipse(HX-72,HY+56,22,14,0,0,TAU);g.fill();
    g.beginPath();g.ellipse(HX+72,HY+56,22,14,0,0,TAU);g.fill();
    g.strokeStyle='#b5635a';g.lineWidth=7;
    g.beginPath();g.moveTo(HX-26,HY+88);g.quadraticCurveTo(HX,HY+106,HX+26,HY+88);g.stroke();
    // hair (solid base, then strands)
    g.fillStyle='rgba(47,33,23,.9)';
    for(const c of cells){if(!c.shaved){g.beginPath();g.arc(c.x,c.y,19,0,TAU);g.fill()}}
    for(const c of cells){if(!c.shaved)hairCell(c)}
    // clipper cursor
    if(px>-500&&started&&!over){
      g.save();
      g.fillStyle='rgba(255,255,255,.13)';g.beginPath();g.arc(px,py,37,0,TAU);g.fill();
      g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2.5;g.setLineDash([6,6]);
      g.beginPath();g.arc(px,py,37,0,TAU);g.stroke();
      g.restore();
    }
    // falling hair
    for(const h of hairs){
      g.globalAlpha=Math.max(0,h.life);g.fillStyle='#4a3222';
      g.beginPath();g.arc(h.x,h.y,h.r,0,TAU);g.fill();
    }
    g.globalAlpha=1;
    // match bar
    const m=matchPct(),bw=340,bx=W/2-bw/2,by=630;
    g.fillStyle='rgba(6,12,22,.55)';
    g.beginPath();g.roundRect(bx-16,by-40,bw+32,74,18);g.fill();
    g.fillStyle='rgba(255,255,255,.16)';
    g.beginPath();g.roundRect(bx,by,bw,18,9);g.fill();
    const col=m>=80?'#8ef0a0':(m>=55?'#ffd166':'#ff8f6b');
    g.fillStyle=col;
    g.beginPath();g.roundRect(bx,by,Math.max(8,bw*m/100),18,9);g.fill();
    g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=2;g.setLineDash([5,5]);
    g.beginPath();g.moveTo(bx+bw*.80,by-5);g.lineTo(bx+bw*.80,by+23);g.stroke();
    g.setLineDash([]);
    g.direction='rtl';g.textAlign='center';g.font='bold 17px system-ui';
    g.fillStyle='rgba(255,255,255,.92)';g.fillText('دقة القصة '+m+'٪',W/2,by-14);
    // pops
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;
      g.direction='rtl';g.textAlign='center';g.font='bold '+p.sz+'px system-ui';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    if(flash>0){g.fillStyle='#8ef0a0';g.globalAlpha=flash*.12;g.fillRect(0,0,W,H);g.globalAlpha=1}
    drawMini();
    if(!started&&!over){
      g.fillStyle='rgba(6,12,22,.76)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 38px system-ui';g.fillText('قصة الشعر',W/2,300);
      g.fillStyle='rgba(255,255,255,.9)';g.font='bold 19px system-ui';
      g.fillText('حرّك الماكينة على الشعر عشان تقص',W/2,352);
      g.fillText('خلي القصة زي الصورة اللي فوق',W/2,384);
      g.fillText('وادوس «خلصت القصة»',W/2,416);
      g.fillStyle='#ffd166';g.font='bold 23px system-ui';g.fillText('دوس عشان تبدأ',W/2,478);
    }
    if(over){
      g.fillStyle='rgba(6,12,22,.85)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 56px system-ui';g.fillText(score,W/2,300);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('زبون مبسوط',W/2,342);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,W/2,386);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',W/2,446);
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};

  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    if(!started){started=true;msg='الزبون عايز: '+style.n;upd();return}
    const [x,y]=pos(e);
    cutting=true;px=x;py=y;shaveAt(x,y);
  });
  cv.addEventListener('pointermove',e=>{
    if(e.cancelable)e.preventDefault();
    if(!started||over)return;
    const [x,y]=pos(e);
    if(cutting){
      const steps=Math.max(1,Math.ceil(Math.hypot(x-px,y-py)/12));
      for(let i=1;i<=steps;i++)shaveAt(px+(x-px)*i/steps,py+(y-py)*i/steps);
    }
    px=x;py=y;
  });
  const stopCut=()=>{cutting=false};
  cv.addEventListener('pointerup',stopCut);
  cv.addEventListener('pointercancel',stopCut);
  cv.addEventListener('pointerleave',stopCut);
  const btn=$('#hcdone',el);
  if(btn)btn.addEventListener('click',()=>{if(started&&!over)finish()});

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__hc={score:()=>score,left:()=>left,over:()=>over,best:()=>best,started:()=>started,
    match:matchPct,shaved:shavedCount,cells:()=>cells.map(c=>({x:c.x,y:c.y,keep:c.keep,shaved:c.shaved})),
    style:()=>style.n,styleIdx:()=>styleIdx,finish,reset,render:draw,
    setStyle:i=>{styleIdx=i;style=STYLES[i];cells=buildCells();resT=0;msg='الزبون عايز: '+style.n;upd()},
    shaveAt,shaveAll:()=>{let n=0;for(const c of cells){if(!c.shaved){c.shaved=true;n++}}upd();return n},
    setTime:v=>{left=v;started=true;upd()},
    start:()=>{started=true;upd()},
    step:k=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},on:()=>{loopOn=true;clock=Date.now()}};
});
