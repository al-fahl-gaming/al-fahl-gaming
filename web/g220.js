/* ===== غسيل العربية ===== */
add('carwash','غسيل العربية','🚗','ألعاب مهارة','امسك السفنجة وامسح الطين من على العربية، وبعدها اغسل الفوم بالميه لحد ما تلمع',el=>{
  const W=640,H=620,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('cwbest',0)||0;
  let stage='soap',dirt=[],foam=[],parts=[],pops=[],t0=0,elapsed=0,newBest=false,
      drag=false,px=-99,py=-99,loopOn=true,clock=Date.now(),done=0,sparkle=[];

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>نظافة <b class="gold" id="cwc" style="font-size:19px">0</b>%</span>
    <span>الفوم <b id="cwf" style="font-size:19px">0</b>%</span>
    <span>الوقت <b class="gold" id="cwt" style="font-size:19px">0</b> ث</span></div>
  <div class="row"><canvas id="cwc2" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0d1420;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="cwh">امسك السفنجة وحرّك صباعك على العربية عشان تشيل الطين</div>`;
  const cv=$('#cwc2',el),g=cv.getContext('2d');
  const cleanPct=()=>{if(!dirt.length)return 0;let s=0;for(const d of dirt)s+=1-d.hp;return Math.round(100*s/dirt.length)};
  const foamPct=()=>{if(stage!=='rinse')return 0;return Math.max(0,Math.min(100,Math.round(100*foam.length/Math.max(1,foamTotal))))};
  let foamTotal=1;
  const upd=()=>{const a=$('#cwc',el);if(a)a.textContent=cleanPct();
    const b=$('#cwf',el);if(b)b.textContent=foamPct();
    const c=$('#cwt',el);if(c)c.textContent=Math.floor(elapsed);
    const h=$('#cwh',el);
    if(h)h.textContent=stage==='soap'?'امسك السفنجة وحرّك صباعك على العربية عشان تشيل الطين':stage==='rinse'?'دلوقتي اغسل الفوم بالميه — حرّك الخرطوم على العربية':'العربية بقت تلمع'};

  // شكل العربية: منطقة الجسم
  const bodyHit=(x,y)=>{
    if(x<96||x>544)return false;
    if(y>402||y<238)return false;
    if(y<300&&(x<196||x>438))return false;       // الكابينة
    if(y>376&&((x>150&&x<250)||(x>392&&x<492)))return true; // دواليب
    return true;
  };
  const reset=()=>{
    stage='soap';dirt=[];foam=[];parts=[];pops=[];sparkle=[];elapsed=0;t0=0;newBest=false;done=0;
    let guard=0;
    while(dirt.length<26&&guard<4000){
      guard++;
      const x=rr(110,530),y=rr(244,392);
      if(!bodyHit(x,y))continue;
      let ok=true;
      for(const d of dirt)if(Math.hypot(d.x-x,d.y-y)<34)ok=false;
      if(ok)dirt.push({x,y,r:rr(11,20),hp:1});
    }
    foamTotal=1;upd();
  };

  const draw=()=>{
    // حيطة الجراج
    const wall=g.createLinearGradient(0,0,0,430);
    wall.addColorStop(0,'#243244');wall.addColorStop(1,'#3a4b60');
    g.fillStyle=wall;g.fillRect(0,0,W,430);
    g.strokeStyle='rgba(255,255,255,.05)';g.lineWidth=2;
    for(let x=0;x<=W;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x,430);g.stroke()}
    for(let y=0;y<=430;y+=64){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
    // لمبة
    g.fillStyle='rgba(255,240,200,.10)';g.beginPath();g.moveTo(300,0);g.lineTo(340,0);g.lineTo(470,430);g.lineTo(170,430);g.closePath();g.fill();
    g.fillStyle='#ffe9a8';g.beginPath();if(g.roundRect)g.roundRect(302,6,36,12,6);else g.rect(302,6,36,12);g.fill();
    // أرضية
    const fl=g.createLinearGradient(0,430,0,H);
    fl.addColorStop(0,'#59667a');fl.addColorStop(1,'#333d4c');
    g.fillStyle=fl;g.fillRect(0,430,W,H-430);
    g.strokeStyle='rgba(255,255,255,.06)';g.lineWidth=2;
    for(let x=-200;x<W+200;x+=80){g.beginPath();g.moveTo(x,430);g.lineTo(x+120,H);g.stroke()}
    // ظل العربية
    g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(320,432,232,26,0,0,TAU);g.fill();

    // جسم العربية
    const body=g.createLinearGradient(0,240,0,410);
    body.addColorStop(0,'#ff7a5c');body.addColorStop(.5,'#e2402f');body.addColorStop(1,'#a51f19');
    g.fillStyle=body;
    g.beginPath();
    g.moveTo(100,352);
    g.quadraticCurveTo(104,318,150,312);
    g.lineTo(196,308);
    g.quadraticCurveTo(214,252,262,246);
    g.lineTo(376,246);
    g.quadraticCurveTo(424,252,442,308);
    g.lineTo(508,314);
    g.quadraticCurveTo(540,320,542,354);
    g.lineTo(542,382);
    g.quadraticCurveTo(542,396,526,396);
    g.lineTo(116,396);
    g.quadraticCurveTo(100,396,100,382);
    g.closePath();g.fill();
    // لمعة
    g.globalAlpha=.28;g.fillStyle='#ffffff';
    g.beginPath();g.moveTo(214,300);g.lineTo(250,258);g.lineTo(330,258);g.lineTo(300,300);g.closePath();g.fill();
    g.globalAlpha=1;
    // شبابيك
    g.fillStyle='#22304a';
    g.beginPath();g.moveTo(222,300);g.lineTo(252,262);g.lineTo(316,262);g.lineTo(316,300);g.closePath();g.fill();
    g.beginPath();g.moveTo(328,300);g.lineTo(328,262);g.lineTo(376,262);g.quadraticCurveTo(410,268,424,300);g.closePath();g.fill();
    g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=3;
    g.beginPath();g.moveTo(222,300);g.lineTo(252,262);g.lineTo(316,262);g.lineTo(316,300);g.closePath();g.stroke();
    g.beginPath();g.moveTo(328,300);g.lineTo(328,262);g.lineTo(376,262);g.quadraticCurveTo(410,268,424,300);g.closePath();g.stroke();
    // فانوس
    g.fillStyle='#ffe9a8';g.beginPath();g.ellipse(536,344,10,8,0,0,TAU);g.fill();
    g.fillStyle='#8a1410';g.beginPath();if(g.roundRect)g.roundRect(508,360,32,10,4);else g.rect(508,360,32,10);g.fill();
    // دواليب
    for(const wx of [200,442]){
      g.fillStyle='#1b1b22';g.beginPath();g.arc(wx,392,44,0,TAU);g.fill();
      g.fillStyle='#c9d3e0';g.beginPath();g.arc(wx,392,26,0,TAU);g.fill();
      g.fillStyle='#8a97a8';g.beginPath();g.arc(wx,392,10,0,TAU);g.fill();
      g.strokeStyle='#c9d3e0';g.lineWidth=4;
      for(let k=0;k<5;k++){const a=k*TAU/5;g.beginPath();g.moveTo(wx+Math.cos(a)*11,392+Math.sin(a)*11);g.lineTo(wx+Math.cos(a)*24,392+Math.sin(a)*24);g.stroke()}
    }

    // الطين
    for(const d of dirt){
      if(d.hp<=0)continue;
      g.globalAlpha=Math.min(1,d.hp)*0.85;
      g.fillStyle='#5a4632';
      g.beginPath();g.ellipse(d.x,d.y,d.r,d.r*0.78,0,0,TAU);g.fill();
      g.fillStyle='#6f573d';
      g.beginPath();g.ellipse(d.x-d.r*.25,d.y-d.r*.22,d.r*.45,d.r*.34,0,0,TAU);g.fill();
    }
    g.globalAlpha=1;
    // الفوم
    for(const f of foam){
      g.globalAlpha=0.92;g.fillStyle='#ffffff';
      g.beginPath();g.arc(f.x,f.y,f.r,0,TAU);g.fill();
      g.globalAlpha=0.55;g.fillStyle='#dff0ff';
      g.beginPath();g.arc(f.x-f.r*.3,f.y-f.r*.3,f.r*.45,0,TAU);g.fill();
    }
    g.globalAlpha=1;
    // رشاش الميه
    if(stage==='rinse'&&drag){
      g.globalAlpha=.35;g.strokeStyle='#bfe6ff';g.lineWidth=3;
      for(let i=0;i<5;i++){
        const a=rr(-0.5,0.5);
        g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(a)*rr(10,26),py+Math.sin(a)*rr(10,26));g.stroke();
      }
      g.globalAlpha=1;
    }
    // شرارات ونقط ميه
    for(const p of parts){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()}
    g.globalAlpha=1;
    for(const s of sparkle){
      g.globalAlpha=Math.max(0,s.life);g.fillStyle='#fff6c9';
      g.save();g.translate(s.x,s.y);g.rotate(s.a);
      g.beginPath();
      for(let k=0;k<8;k++){const r=k%2?s.r*.4:s.r,a=k*TAU/8;const xx=Math.cos(a)*r,yy=Math.sin(a)*r;k?g.lineTo(xx,yy):g.moveTo(xx,yy)}
      g.closePath();g.fill();g.restore();
    }
    g.globalAlpha=1;
    // فرشاة الصابون
    if(stage==='soap'&&drag){
      g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.arc(px,py,26,0,TAU);g.fill();
      g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=3;g.beginPath();g.arc(px,py,26,0,TAU);g.stroke();
    }
    for(const p of pops){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.font='bold 26px system-ui,-apple-system,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(p.txt,p.x,p.y);g.globalAlpha=1}

    if(stage==='done'){
      g.fillStyle='rgba(8,14,24,.55)';g.fillRect(0,0,W,H);
      g.fillStyle='rgba(26,32,54,.97)';g.beginPath();if(g.roundRect)g.roundRect(W/2-186,H/2-150,372,300,26);else g.rect(W/2-186,H/2-150,372,300);g.fill();
      g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=2;g.stroke();
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#fff';g.font='bold 34px system-ui,-apple-system,sans-serif';g.fillText('العربية بقت تلمع',W/2,H/2-92);
      g.fillStyle='#ffd166';g.font='bold 46px system-ui,-apple-system,sans-serif';g.fillText(Math.max(1,Math.round(elapsed))+' ث',W/2,H/2-30);
      g.fillStyle=newBest?'#8ef0a8':'#cfd8e6';g.font='bold 20px system-ui,-apple-system,sans-serif';
      g.fillText(newBest?'أسرع وقت ليك':'الأفضل '+Math.round(best)+' ث',W/2,H/2+12);
      const tw=g.measureText('تاني').width+56;
      g.fillStyle='rgba(255,255,255,.93)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+52,tw,52,26);else g.rect(W/2-tw/2,H/2+52,tw,52);
      g.fill();
      g.fillStyle='#0d2b20';g.font='bold 28px system-ui,-apple-system,sans-serif';g.fillText('تاني',W/2,H/2+79);
    }
  };

  /* ---------- المنطق ---------- */
  const finish=()=>{
    stage='done';drag=false;elapsed=Math.max(1,elapsed);
    const secs=Math.round(elapsed);
    if(!best||secs<best){best=secs;store.set('cwbest',best);newBest=true}
    for(let i=0;i<24;i++)sparkle.push({x:rr(110,530),y:rr(250,395),r:rr(6,15),a:rr(0,TAU),life:1});
    beep(660,.08);setTimeout(()=>beep(880,.1),110);
    upd();
  };
  const scrub=(x,y,moved)=>{
    if(stage==='soap'){
      if(!t0)t0=Date.now();
      let hit=0;
      for(const d of dirt){
        if(d.hp<=0)continue;
        if(Math.hypot(d.x-x,d.y-y)<24+d.r*0.45){d.hp=Math.max(0,d.hp-0.22*Math.min(1.4,moved));hit++}
      }
      if(hit){
        foam.push({x:x+rr(-10,10),y:y+rr(-10,10),r:rr(9,16)});
        if(foam.length>90)foam.shift();
        for(let i=0;i<3;i++)parts.push({x,y,vx:rr(-1.4,1.4),vy:rr(-2.4,-.4),r:rr(1.6,3.2),life:1,col:i%2?'#ffffff':'#8fd0ff'});
        beep(300+Math.random()*120,.02);
      }
      if(cleanPct()>=90){stage='rinse';foamTotal=Math.max(1,foam.length);needRelease=true;
        pops.push({x:320,y:196,txt:'دلوقتي الميه',life:1,col:'#8fd0ff'});beep(520,.09)}
      upd();
    } else if(stage==='rinse'){
      let removed=0;
      for(let i=foam.length-1;i>=0;i--){
        const f=foam[i];
        if(Math.hypot(f.x-x,f.y-y)<34+moved*0.5){foam.splice(i,1);removed++}
      }
      if(removed)for(let i=0;i<3;i++)parts.push({x:x+rr(-12,12),y:y+rr(-12,12),vx:rr(-1.6,1.6),vy:rr(-2.2,-.2),r:rr(1.4,3),life:1,col:'#bfe6ff'});
      if(foam.length<=Math.max(1,foamTotal*0.06))finish();
      upd();
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(stage==='done'){reset();draw();return}
    const q=pos(e);drag=true;needRelease=false;px=q[0];py=q[1];
    try{cv.setPointerCapture(e.pointerId)}catch(err){}
    scrub(px,py,1);
  });
  cv.addEventListener('pointermove',e=>{
    if(!drag||needRelease)return;
    if(e.cancelable)e.preventDefault();
    const q=pos(e);
    const moved=Math.hypot(q[0]-px,q[1]-py);
    px=q[0];py=q[1];
    if(moved>1.2)scrub(px,py,moved);
  });
  const up=()=>{drag=false;needRelease=false};
  cv.addEventListener('pointerup',up);
  cv.addEventListener('pointercancel',up);
  cv.addEventListener('pointerleave',up);

  const step=(dt)=>{
    if(!loopOn)return;
    if(t0&&stage!=='done')elapsed=(Date.now()-t0)/1000;
    for(const p of parts){p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=0.18*dt*60;p.life-=dt*1.6}
    parts=parts.filter(p=>p.life>0);
    for(const s of sparkle){s.life-=dt*0.7;s.a+=dt*2}
    sparkle=sparkle.filter(s=>s.life>0);
    for(const p of pops){p.y-=26*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(stage!=='done')upd();
  };

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__cw={state:()=>stage,clean:()=>cleanPct(),foam:()=>foamPct(),dirt:()=>dirt.length,
    foamN:()=>foam.length,elapsed:()=>elapsed,best:()=>best,
    scrub:(x,y,m)=>{scrub(x,y,m===undefined?8:m)},pos:()=>({px,py}),
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    reset,render:draw,off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()},
    dirtList:()=>dirt.map(d=>({x:Math.round(d.x),y:Math.round(d.y),hp:+d.hp.toFixed(2)})),
    foamList:()=>foam.map(f=>({x:Math.round(f.x),y:Math.round(f.y)}))};
});
