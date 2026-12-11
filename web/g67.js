/* ===== سباق الطريق السريع ===== */
add('highway','سباق الطريق','🏎️','ألعاب أركيد','غيّر الحارة وتفادى العربيات',el=>{
  const W=300,H=420,LN=3,SH=28,RX=SH,RW=W-SH*2,LW=RW/LN;
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  const COL=[['#e53935','#8e1b1b'],['#1e88e5','#0d47a1'],['#fdd835','#f9a825'],['#43a047','#1b5e20'],['#fb8c00','#e65100'],['#8e24aa','#4a148c'],['#eceff1','#90a4ae']];
  let best=store.get('hwbest',0)||0,prevBest=best;
  let lane=1,x=RX+LW*1.5,tilt=0,cars=[],dist=0,sp=4,off=0,scOff=0,done=false,running=true,spawn=0,shk=0,parts=[],skid=[],flash=0,t=0;

  const verdict=()=>{const d=Math.floor(dist);return d>=600?'طيار الطريق السريع':(d>=250?'مش وحش':'محتاج تدريب')};
  const recLine=()=>{const d=Math.floor(dist);if(d>prevBest&&d>0)return 'أحسن نتيجة ليك: '+d+' متر';if(prevBest>0)return 'أحسن نتيجة قبل كده: '+prevBest+' متر';return 'لسه مفيش نتيجة مسجلة'};
  const shareLine=()=>'قطعت '+Math.floor(dist)+' متر في سباق الطريق؟';
  const bestTxt=()=>best>0?best+' م':'—';

  el.innerHTML=`<div id="hwEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div style="font-size:18px;font-weight:800;color:#ffd54a">خلصت المحاولة</div>
      <div id="hwV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="hwL" style="font-size:15px;margin-top:6px"></div>
      <div id="hwRec" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="hwAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">جولة جديدة</button>
        <button id="hwSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div id="hwPlay">
      <div class="panel row" style="justify-content:space-around;font-size:13px">
        <span>المسافة <b class="gold big" id="hd">0</b> م</span>
        <span>السرعة <b class="gold big" id="hs">0</b></span>
        <span>أحسن <b class="gold big" id="hb">—</b></span></div>
      <canvas id="hwc" width="${W}" height="${H}" style="width:100%;max-width:300px;display:block;margin:8px auto 0;background:#22301f;border-radius:14px;touch-action:none;box-shadow:0 8px 22px #00000066"></canvas>
      <div class="row" style="justify-content:center;gap:12px;margin-top:8px"><button class="btn" id="hwR" style="width:40%">يمين</button><button class="btn" id="hwL" style="width:40%">شمال</button></div>
      <p class="muted" style="text-align:center;margin-top:6px">اضغط على يمين أو شمال الشاشة، أو الأزرار، أو الأسهم في الكيبورد</p>
    </div>`;
  const card=$('#hwEnd',el),cV=$('#hwV',el),cL=$('#hwL',el),cR=$('#hwRec',el),agB=$('#hwAg',el),shB=$('#hwSh',el);
  const playEl=$('#hwPlay',el),cv=$('#hwc',el),g=cv.getContext('2d');
  const dEl=$('#hd',el),sEl=$('#hs',el),bEl=$('#hb',el);
  if(typeof shareResult!=='function')shB.style.display='none';
  agB.onclick=()=>{reset()};
  shB.onclick=()=>{try{shareResult('highway',shareLine())}catch(e){}};

  const go=d=>{if(done)return false;const nl=Math.max(0,Math.min(LN-1,lane+d));if(nl!==lane){lane=nl;beep(420,.02);skid.push({x:x+lane*4,y:H-52,l:16});return true}return false};
  listen($('#hwL',el),'pointerdown',e=>{e.preventDefault();go(-1)});
  listen($('#hwR',el),'pointerdown',e=>{e.preventDefault();go(1)});
  listen(cv,'pointerdown',e=>{const rc=cv.getBoundingClientRect();go(e.clientX<rc.left+rc.width/2?-1:1)});
  listen(document,'keydown',e=>{if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)});

  /* texture */
  const tex=document.createElement('canvas');tex.width=W;tex.height=H;const tx=tex.getContext('2d');
  for(let i=0;i<900;i++){tx.fillStyle=`rgba(${Math.random()<.5?'255,255,255':'0,0,0'},${.02+Math.random()*.05})`;tx.fillRect(Math.random()*W,Math.random()*H,1.4,1.4)}
  const tree=(cx,cy,s)=>{g.fillStyle='#2f2418';g.fillRect(cx-1.5,cy,3,7*s);for(let i=0;i<3;i++){g.fillStyle=i?'#2e7d32':'#1b5e20';g.beginPath();g.arc(cx,cy-i*5*s,8*s-i*2*s,0,6.283);g.fill()}};
  const lamp=(cx,cy)=>{g.fillStyle='#4a4a4a';g.fillRect(cx-1.5,cy,3,18);g.fillStyle='#9e9e9e';g.fillRect(cx-6,cy-3,12,4);g.fillStyle='rgba(255,213,74,.55)';g.beginPath();g.arc(cx,cy-1,7,0,6.283);g.fill()};
  const carShape=(cx,cy,col,w,h,pl)=>{const [c1,c2]=col;
    g.save();g.translate(cx,cy);if(pl)g.rotate(tilt);
    g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(2,6,w*.55,h*.5,0,0,6.283);g.fill();
    g.fillStyle='#111';g.fillRect(-w/2-1,-h/2+7,4,13);g.fillRect(w/2-3,-h/2+7,4,13);g.fillRect(-w/2-1,h/2-19,4,13);g.fillRect(w/2-3,h/2-19,4,13);
    const bg=g.createLinearGradient(-w/2,0,w/2,0);bg.addColorStop(0,c2);bg.addColorStop(.35,c1);bg.addColorStop(.7,c1);bg.addColorStop(1,c2);
    if(pl){g.shadowColor='#29e0ff';g.shadowBlur=16}
    g.fillStyle=bg;g.beginPath();g.moveTo(-w/2+4,-h/2);g.lineTo(w/2-4,-h/2);g.quadraticCurveTo(w/2,-h/2+6,w/2-2,0);g.quadraticCurveTo(w/2,h/2-6,w/2-5,h/2);g.lineTo(-w/2+5,h/2);g.quadraticCurveTo(-w/2,h/2-6,-w/2+2,0);g.quadraticCurveTo(-w/2,-h/2+6,-w/2+4,-h/2);g.closePath();g.fill();
    g.fillStyle='rgba(255,255,255,.22)';g.fillRect(-w/2+5,-h/2+2,w-10,3);
    g.fillStyle='#0d1b2a';g.beginPath();g.moveTo(-w/2+6,-h/2+11);g.lineTo(w/2-6,-h/2+11);g.lineTo(w/2-9,-h/2+26);g.lineTo(-w/2+9,-h/2+26);g.closePath();g.fill();
    g.fillStyle='#152536';g.beginPath();g.moveTo(-w/2+7,h/2-27);g.lineTo(w/2-7,h/2-27);g.lineTo(w/2-9,h/2-16);g.lineTo(-w/2+9,h/2-16);g.closePath();g.fill();
    g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.moveTo(-w/2+8,-h/2+13);g.lineTo(-2,-h/2+13);g.lineTo(-4,-h/2+24);g.lineTo(-w/2+10,-h/2+24);g.closePath();g.fill();
    if(pl){g.shadowBlur=0;g.fillStyle='#ffffff';g.fillRect(-6,-h/2+28,3,h-40);g.fillRect(3,-h/2+28,3,h-40);
      g.fillStyle='#fff59d';g.fillRect(-w/2+3,-h/2+1,5,3);g.fillRect(w/2-8,-h/2+1,5,3);g.fillStyle='#ff1744';g.fillRect(-w/2+3,h/2-4,6,3);g.fillRect(w/2-9,h/2-4,6,3);
      g.fillStyle='#eceff1';g.fillRect(-8,-h/2-3,16,2);}
    else {g.fillStyle='#ff5252';g.fillRect(-w/2+3,h/2-4,6,3);g.fillRect(w/2-9,h/2-4,6,3)}
    g.restore()};
  const boom=(cx,cy)=>{for(let i=0;i<34;i++){const a=Math.random()*6.283,v=1+Math.random()*4.5;parts.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:26+Math.random()*16,c:['#ffd54a','#ff7043','#e53935','#ffffff'][i%4],s:2+Math.random()*2.5})}shk=13;flash=8};

  const showCard=()=>{
    cV.textContent=verdict();
    cL.textContent='قطعت '+Math.floor(dist)+' متر';
    cR.textContent=recLine();
    bEl.textContent=bestTxt();
    card.style.display='block';
    playEl.style.display='none';
  };

  const crash=()=>{
    if(done)return false;
    boom(x,H-58);done=true;running=false;
    const d=Math.floor(dist);
    if(d>prevBest&&d>0){best=d;store.set('hwbest',best)}
    bEl.textContent=bestTxt();
    beep(150,.4);
    showCard();
    return true;
  };

  const reset=()=>{
    lane=1;x=RX+LW*1.5;tilt=0;cars=[];dist=0;sp=4;off=0;scOff=0;done=false;running=true;spawn=0;shk=0;parts=[];skid=[];flash=0;t=0;
    prevBest=store.get('hwbest',0)||0;best=prevBest;
    dEl.textContent='0';sEl.textContent='0';bEl.textContent=bestTxt();
    card.style.display='none';playEl.style.display='block';
    draw();
    return true;
  };

  const tick=()=>{
    if(done||!running)return;
    t++;sp=Math.min(12,4+dist/400);dist+=sp/10;off=(off+sp)%40;scOff=(scOff+sp*.9)%120;spawn-=sp;
    if(spawn<=0){const free=[0,1,2].filter(l=>!cars.some(c=>c.l===l&&c.y<90));if(free.length){const l=free[Math.floor(Math.random()*free.length)];cars.push({l:l,y:-64,col:COL[Math.floor(Math.random()*COL.length)],v:sp*(.35+Math.random()*.3)})}spawn=Math.max(85,215-dist/6)}
    const tgt=RX+lane*LW+LW/2;const dx=tgt-x;x+=dx*.22;tilt=Math.max(-.16,Math.min(.16,dx*.012));
    cars.forEach(c=>c.y+=sp-c.v);cars=cars.filter(c=>c.y<H+70);
    for(const c of cars){const cx=RX+c.l*LW+LW/2;if(Math.abs(cx-x)<25&&c.y>H-118&&c.y<H-24){crash();break}}
    parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.05;p.vx*=.99;p.l--});parts=parts.filter(p=>p.l>0);
    skid.forEach(s=>s.l--);skid=skid.filter(s=>s.l>0);
    if(shk>0)shk*=.9;if(flash>0)flash--;
    draw();
    dEl.textContent=Math.floor(dist);sEl.textContent=Math.round(sp*15);
  };

  const draw=()=>{
    g.save();if(shk>.5)g.translate((Math.random()-.5)*shk,(Math.random()-.5)*shk);
    const gg=g.createLinearGradient(0,0,0,H);gg.addColorStop(0,'#1e3a1a');gg.addColorStop(1,'#2b4a24');g.fillStyle=gg;g.fillRect(-10,-10,W+20,H+20);
    for(let y=-120+scOff;y<H+120;y+=60){tree(14,y,1);tree(W-14,y+30,1.1)}
    for(let y=-60+scOff;y<H+120;y+=120){lamp(SH-4,y)}
    const ag=g.createLinearGradient(RX,0,RX+RW,0);ag.addColorStop(0,'#3a3f44');ag.addColorStop(.5,'#4a5057');ag.addColorStop(1,'#33383d');
    g.fillStyle=ag;g.fillRect(RX,0,RW,H);g.globalAlpha=.5;g.drawImage(tex,RX,0,RW,H,0,0,RW,H);g.globalAlpha=1;
    g.fillStyle='#e8eaf0';g.fillRect(RX,0,3,H);g.fillRect(RX+RW-3,0,3,H);
    for(let l=1;l<LN;l++){for(let y=-40+off;y<H;y+=40){g.fillStyle='rgba(255,255,255,.85)';g.fillRect(RX+l*LW-2,y,4,22)}}
    skid.forEach(s=>{g.fillStyle=`rgba(20,20,20,${s.l/34})`;g.fillRect(s.x-6,s.y,4,14);g.fillRect(s.x+2,s.y,4,14)});
    cars.forEach(c=>{const cx=RX+c.l*LW+LW/2;carShape(cx,c.y+30,c.col,38,64,false)});
    const n=Math.min(14,Math.floor(sp*1.4));for(let i=0;i<n;i++){const lx=RX+4+((i*47+t*7)%(RW-8));g.fillStyle=`rgba(255,255,255,${.05+Math.random()*.08})`;g.fillRect(lx,(t*sp*4+i*90)%H,1.5,18)}
    carShape(x,H-64,['#29e0ff','#0288d1'],40,66,true);
    parts.forEach(p=>{g.globalAlpha=Math.min(1,p.l/20);g.fillStyle=p.c;g.fillRect(p.x,p.y,p.s,p.s)});g.globalAlpha=1;
    if(flash>0){g.fillStyle=`rgba(255,220,120,${flash/26})`;g.fillRect(0,0,W,H)}
    g.restore();
  };

  every(16,()=>{tick()});

  window.__highway=()=>({
    lane:lane,dist:Math.floor(dist),sp:sp,done:done,over:done,best:best,prevBest:prevBest,
    cars:cars.map(c=>({l:c.l,y:Math.round(c.y)})),
    verdict:verdict(),recLine:recLine(),shareLine:shareLine(),bestTxt:bestTxt(),
    cardText:card.textContent.replace(/\s+/g,' ').trim(),
    cardFirst:!!(el.firstElementChild&&el.firstElementChild.id==='hwEnd'),
    card:card.style.display!=='none',
    playShown:playEl.style.display!=='none',
    hasShare:typeof shareResult==='function',
    hud:()=>({d:dEl.textContent,s:sEl.textContent,b:bEl.textContent}),
    canvas:()=>cv,
    go:d=>go(d),
    setLane:n=>{lane=Math.max(0,Math.min(LN-1,n));x=RX+lane*LW+LW/2;tilt=0;return true},
    setDist:v=>{dist=v;return true},
    setCars:arr=>{cars=arr.map(a=>({l:a[0],y:a[1],col:COL[0],v:0}));return true},
    setSpeed:v=>{sp=v;return true},
    step:()=>{tick();return true},
    crash:()=>crash(),
    again:()=>reset(),
    share:()=>{try{shareResult('highway',shareLine())}catch(e){return false}return true},
    againBtn:agB,shareBtn:shB,cardEl:card
  });

  reset();
});
