/* ===== جنينة الورد ===== */
add('garden','جنينة الورد','🌷','ألعاب مهارة','اسقي كل وردة بالمية لحد ما تتفتّح، واقلع الحشيش اللي بيطلع جنبها',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const XS=[140,320,500],YS=[300,500];
  const FCOL=['#ff6b9d','#ffd166','#c77df2','#ff8a65','#7fd1ff','#8ef0a0'];
  let best=store.get('gardbest',0)||0;
  let score=0,left=60,started=false,over=false,level=1,
      plants=[],weedT=3,pops=[],flash=0,flashCol='#8ef0a0',msg='اسحب الخرطوم على الورد',
      clock=Date.now(),loopOn=true,newBest=false,wx=320,wy=640,pouring=false;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>ورد <b class="gold" id="gds" style="font-size:19px">0</b></span>
    <span>الوقت <b id="gdt" style="font-size:19px">60</b></span>
    <span>المرحلة <b class="gold" id="gdl" style="font-size:19px">1</b></span></div>
  <div class="row"><canvas id="gdcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#1d2b1f;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="gdh">اسحب الخرطوم على الورد</div>`;
  const cv=$('#gdcv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#gds',el);if(a)a.textContent=score;
    const b=$('#gdt',el);if(b)b.textContent=Math.max(0,Math.ceil(left));
    const c=$('#gdl',el);if(c)c.textContent=level;
    const d=$('#gdh',el);if(d)d.textContent=over?'خلص الوقت — دوس تاني':msg};

  const mk=()=>{
    plants=[];
    for(let r=0;r<2;r++)for(let c=0;c<3;c++){
      plants.push({x:XS[c],y:YS[r],water:0,need:100,weed:false,weedT:0,bloom:0,
        col:FCOL[(r*3+c+Math.floor(rr(0,6)))%FCOL.length]});
    }
  };
  const reset=()=>{score=0;left=60;started=false;over=false;level=1;pops=[];flash=0;newBest=false;
    weedT=3;mk();msg='اسحب الخرطوم على الورد';upd()};

  const nearest=(x,y)=>{
    let bi=-1,bd=1e9;
    for(let i=0;i<plants.length;i++){
      const d=Math.hypot(plants[i].x-x,plants[i].y-y);
      if(d<bd){bd=d;bi=i}
    }
    return bd<78?bi:-1;
  };

  const waterAt=(x,y,amt)=>{
    const i=nearest(x,y);
    if(i<0)return;
    const p=plants[i];
    if(p.bloom>0)return;
    if(p.weed)return;
    p.water=Math.min(p.need,p.water+amt);
    if(p.water>=p.need-0.01){
      p.bloom=1.4;score++;
      pops.push({x:p.x,y:p.y-70,txt:'+1',life:1,col:'#8ef0a0',sz:30});
      flash=1;flashCol='#8ef0a0';
      if(score%4===0)level++;
      msg='تفتّحت! وردة جديدة';
      upd();
    }
  };

  const pullWeed=(x,y)=>{
    for(const p of plants){
      if(!p.weed)continue;
      if(Math.hypot(p.x-x,p.y-y)<64){
        p.weed=false;p.weedT=0;
        pops.push({x:p.x,y:p.y-70,txt:'قلعته',life:1,col:'#ffd166',sz:22});
        msg='الحشيش اتقلع — كمّل سقي';
        upd();return true;
      }
    }
    return false;
  };

  const step=dt=>{
    if(!loopOn)return;
    if(started&&!over){
      left-=dt;
      if(left<=0){left=0;over=true;pouring=false;
        if(score>best){best=score;store.set('gardbest',best);newBest=true}
        upd()}
      weedT-=dt;
      if(weedT<=0){
        const free=plants.filter(p=>!p.weed&&p.bloom<=0);
        if(free.length){const p=free[Math.floor(Math.random()*free.length)];p.weed=true;p.weedT=0}
        weedT=Math.max(2.2,5.2-level*.3);
      }
      for(const p of plants){
        if(p.bloom>0){p.bloom-=dt;if(p.bloom<=0){p.water=0;p.bloom=0;}}
        else if(p.weed){p.weedT+=dt;if(p.weedT>7)p.water=Math.max(0,p.water-dt*22)}
        else p.water=Math.max(0,p.water-dt*(1.6+level*0.5));
      }
    }
    for(const p of pops){p.y-=40*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(flash>0)flash=Math.max(0,flash-dt*2.2);
  };

  /* ---------- رسم ---------- */
  const drawPlant=(p)=>{
    const f=Math.min(1,p.water/p.need);
    // ساق
    g.strokeStyle='#3f8f4a';g.lineWidth=7;g.lineCap='round';
    g.beginPath();g.moveTo(p.x,p.y+34);g.lineTo(p.x,p.y-20);g.stroke();
    // ورق
    g.fillStyle='#4fa85c';
    g.beginPath();g.ellipse(p.x-18,p.y+6,20,11,-.5,0,TAU);g.fill();
    g.beginPath();g.ellipse(p.x+18,p.y+16,20,11,.5,0,TAU);g.fill();
    // برعم/وردة
    const rad=3+f*24+(p.bloom>0?5:0);
    g.fillStyle=p.bloom>0?'#fff2b8':p.col;
    for(let k=0;k<6;k++){
      const a=k/6*TAU+(p.bloom>0?Date.now()/900:0);
      g.beginPath();
      g.ellipse(p.x+Math.cos(a)*rad*0.62,p.y-24+Math.sin(a)*rad*0.62,rad*0.62,rad*0.5,a,0,TAU);
      g.fill();
    }
    g.fillStyle=p.bloom>0?'#ffd166':'#ffe08a';
    g.beginPath();g.arc(p.x,p.y-24,rad*0.46,0,TAU);g.fill();
    if(p.bloom>0){
      g.strokeStyle='rgba(255,232,150,.8)';g.lineWidth=3;
      g.beginPath();g.arc(p.x,p.y-24,rad+10,0,TAU);g.stroke();
    }
    // شريط المية
    const bw=70;
    g.fillStyle='rgba(0,0,0,.35)';
    g.beginPath();g.roundRect(p.x-bw/2,p.y+44,bw,12,6);g.fill();
    g.fillStyle='#4fb0e8';
    g.beginPath();g.roundRect(p.x-bw/2,p.y+44,bw*f,12,6);g.fill();
    // حشيش
    if(p.weed){
      g.strokeStyle='#2f6b33';g.lineWidth=5;g.lineCap='round';
      for(let k=-2;k<=2;k++){
        g.beginPath();g.moveTo(p.x+k*9,p.y+34);
        g.quadraticCurveTo(p.x+k*16,p.y+6,p.x+k*22,p.y-6);g.stroke();
      }
      g.fillStyle='rgba(255,209,102,.9)';
      g.beginPath();g.arc(p.x+30,p.y-2,7,0,TAU);g.fill();
    }
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#28402c');bg.addColorStop(1,'#16241a');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    // سور
    g.fillStyle='rgba(255,255,255,.06)';
    for(let x=20;x<W-20;x+=54)g.fillRect(x,120,34,54);
    // حوض الزرع
    const soil=g.createLinearGradient(0,200,0,660);
    soil.addColorStop(0,'#5b4030');soil.addColorStop(1,'#3b2a20');
    g.fillStyle=soil;
    g.beginPath();g.roundRect(40,196,W-80,470,26);g.fill();
    g.strokeStyle='rgba(255,255,255,.08)';g.lineWidth=3;g.stroke();
    g.fillStyle='rgba(255,255,255,.05)';
    for(let i=0;i<90;i++){const x=50+(i*97)%(W-100),y=210+(i*173)%440;g.beginPath();g.arc(x,y,2,0,TAU);g.fill()}

    for(const p of plants)drawPlant(p);

    // الخرطوم
    if(!over){
      g.save();g.translate(wx,wy);
      g.fillStyle='#8fa6c8';
      g.beginPath();g.roundRect(-30,-14,52,28,8);g.fill();
      g.fillStyle='#6f87a8';
      g.beginPath();g.roundRect(18,-9,20,8,4);g.fill();
      g.beginPath();g.roundRect(-34,-18,14,36,6);g.fill();
      g.restore();
      if(pouring){
        const i=nearest(wx,wy);
        if(i>=0){
          const p=plants[i];
          g.strokeStyle='rgba(120,200,255,.7)';g.lineWidth=5;g.setLineDash([9,9]);
          g.beginPath();g.moveTo(wx+34,wy);g.quadraticCurveTo((wx+p.x)/2,wy+30,p.x,p.y-40);g.stroke();
          g.setLineDash([]);
        }
      }
    }
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;
      g.direction='rtl';g.textAlign='center';g.font='bold '+p.sz+'px system-ui';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    if(flash>0){g.fillStyle=flashCol;g.globalAlpha=flash*.12;g.fillRect(0,0,W,H);g.globalAlpha=1}

    if(!started&&!over){
      g.fillStyle='rgba(8,16,10,.7)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 34px system-ui';g.fillText('جنينة الورد',W/2,300);
      g.fillStyle='rgba(255,255,255,.86)';g.font='bold 17px system-ui';
      g.fillText('اسقي كل وردة لحد ما تتفتّح',W/2,344);
      g.fillText('واقلع الحشيش بدوسة عليه',W/2,374);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('دوس عشان تبدأ',W/2,440);
    }
    if(over){
      g.fillStyle='rgba(8,16,10,.8)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 46px system-ui';g.fillText(score,W/2,290);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('وردة فتّحت',W/2,330);
      g.fillStyle='#ffffff';g.font='bold 20px system-ui';g.fillText('وصلت مرحلة '+level,W/2,378);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,W/2,416);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',W/2,476);
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    const [x,y]=pos(e);
    wx=x;wy=y;
    if(pullWeed(x,y)){pouring=false;return}
    if(!started){started=true;msg='اسقي الورد لحد ما يتفتّح'}
    pouring=true;
  });
  cv.addEventListener('pointermove',e=>{
    if(e.cancelable)e.preventDefault();
    const [x,y]=pos(e);
    if(!pouring)return;
    wx=x;wy=y;
  });
  const stop=()=>{pouring=false};
  cv.addEventListener('pointerup',stop);
  cv.addEventListener('pointercancel',stop);
  cv.addEventListener('pointerleave',stop);

  reset();draw();
  every(16,()=>{
    const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;
    if(pouring&&!over&&started)waterAt(wx,wy,dt*46);
    step(dt);draw();
  });

  window.__gd={score:()=>score,left:()=>left,over:()=>over,level:()=>level,best:()=>best,
    started:()=>started,pouring:()=>pouring,
    plants:()=>plants.map(p=>({x:p.x,y:p.y,water:p.water,need:p.need,weed:p.weed,bloom:p.bloom})),
    waterAt,pullWeed,forceWeed:i=>{plants[i].weed=true;plants[i].weedT=0},
    reset,render:draw,pos:()=>({wx,wy}),
    setTime:v=>{left=v;started=true},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},on:()=>{loopOn=true;clock=Date.now()}};
});
