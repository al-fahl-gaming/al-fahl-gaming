/* ===== الفرق بين الصورتين ===== */
add('spotdiff','الفرق بين الصورتين','🔍','ألعاب ذكاء','صورتين فوق بعض، لقّط الفروق اللي بينهم قبل ما الوقت يخلص',el=>{
  const W=640,H=1000,SH=460,TY=10,BY=530;
  const start=()=>{
    const LV=[{n:5,t:80},{n:6,t:75},{n:7,t:70}];
    let level=0,diffs=[],found=[],wrong=[],timeLeft=LV[0].t,timer=null,over=false,won=false,total=0,startedAt=0,totalTime=0;
    const best=store.get('sdbest',0);
    el.innerHTML=`<div class="panel row" style="justify-content:space-around;padding:8px 6px"><span style="font-size:13px;color:#cfc6ff">مرحلة <b class="gold big" id="sdl">1</b>/3</span><span style="font-size:13px;color:#cfc6ff">لقيت <b class="gold big" id="sdf">0</b>/<b id="sdt">5</b></span><span style="font-size:13px;color:#cfc6ff">وقت <b class="gold big" id="sdw">80</b></span></div>
    <div style="position:relative;width:100%;max-width:360px;margin:0 auto;aspect-ratio:${W}/${H}">
      <canvas id="sdc" width="${W}" height="${H}" style="position:absolute;inset:0;width:100%;height:100%;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas>
      <div style="position:absolute;top:1.4%;right:1.6%;background:#00000077;color:#ffe082;font-size:11px;font-weight:700;padding:3px 9px;border-radius:9px;pointer-events:none">الصورة الأصلية</div>
      <div style="position:absolute;top:53.4%;right:1.6%;background:#00000077;color:#7cf7a0;font-size:11px;font-weight:700;padding:3px 9px;border-radius:9px;pointer-events:none">دوس على الفرق هنا</div>
    </div>
    <p id="sdm" class="muted" style="text-align:center;min-height:22px;margin:6px 0 0;font-size:13px">فيه ${LV[0].n} فروق في الصورة اللي تحت</p>
    <div id="sda"></div>`;
    const ok=alive();
    const cv=$('#sdc'),g=cv.getContext('2d');
    const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    /* ---------- the scene ---------- */
    const BASE={sun:'#ffd54a',sunR:28,clouds:3,chimney:true,roof:'#c0392b',door:'#8d6e63',win:'square',apples:3,cat:true,fence:'#a1887f',flowers:'#ec407a',birds:true};
    const POOL=[
      {k:'sun',x:540,y:112,r:46},
      {k:'clouds',x:300,y:52,r:48},
      {k:'chimney',x:232,y:196,r:30},
      {k:'roof',x:160,y:212,r:58},
      {k:'door',x:160,y:350,r:36},
      {k:'win',x:115,y:286,r:34},
      {k:'apples',x:405,y:288,r:56},
      {k:'cat',x:300,y:404,r:42},
      {k:'fence',x:535,y:362,r:62},
      {k:'flowers',x:62,y:424,r:32},
      {k:'birds',x:214,y:46,r:38}
    ];
    const ALT={sun:'#ff7043',sunR:40,clouds:2,chimney:false,roof:'#1565c0',door:'#4e342e',win:'round',apples:1,cat:false,fence:'#6d4c41',flowers:'#ffd54a',birds:false};
    const scene=(c,oy,P)=>{
      /* sky */
      const sky=c.createLinearGradient(0,oy,0,oy+300);
      sky.addColorStop(0,'#64b5f6');sky.addColorStop(.55,'#90caf9');sky.addColorStop(1,'#e3f2fd');
      c.fillStyle=sky;c.fillRect(0,oy,W,SH);
      /* sun */
      c.save();
      const SR=P.sunR,glow=SR+16;
      const sg=c.createRadialGradient(540,oy+112,4,540,oy+112,glow);
      sg.addColorStop(0,'#fff9c4');sg.addColorStop(.5,P.sun);sg.addColorStop(1,'rgba(255,213,74,0)');
      c.fillStyle=sg;c.beginPath();c.arc(540,oy+112,glow,0,7);c.fill();
      if(SR>32){
        c.strokeStyle=P.sun;c.lineWidth=6;c.lineCap='round';
        for(let i=0;i<10;i++){const a=i*.6283,cs=Math.cos(a),sn=Math.sin(a);
          c.beginPath();c.moveTo(540+cs*(SR+8),oy+112+sn*(SR+8));c.lineTo(540+cs*(SR+26),oy+112+sn*(SR+26));c.stroke()}
      }
      c.fillStyle=P.sun;c.beginPath();c.arc(540,oy+112,SR,0,7);c.fill();
      c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.arc(540-SR*.28,oy+112-SR*.3,SR*.3,0,7);c.fill();
      c.restore();
      /* clouds */
      const cloud=(x,y,s)=>{c.fillStyle='rgba(255,255,255,.94)';c.beginPath();c.arc(x,y,18*s,0,7);c.arc(x+20*s,y-8*s,22*s,0,7);c.arc(x+44*s,y,17*s,0,7);c.rect(x,y,44*s,18*s);c.fill()};
      cloud(80,74,1.15);
      if(P.clouds>=3)cloud(280,50,1);
      cloud(430,120,.85);
      /* birds */
      if(P.birds){
        c.strokeStyle='rgba(50,60,80,.75)';c.lineWidth=3;c.lineCap='round';
        [[200,40],[232,58]].forEach(b=>{c.beginPath();c.moveTo(b[0]-9,b[1]);c.quadraticCurveTo(b[0]-4,b[1]-7,b[0],b[1]);c.quadraticCurveTo(b[0]+4,b[1]-7,b[0]+9,b[1]);c.stroke()});
      }
      /* hills + grass */
      c.fillStyle='#9ccc65';c.beginPath();c.ellipse(140,oy+330,240,110,0,0,7);c.fill();
      c.fillStyle='#8bc34a';c.beginPath();c.ellipse(520,oy+340,220,100,0,0,7);c.fill();
      c.fillStyle='#7cb342';c.fillRect(0,oy+300,W,SH-300);
      c.fillStyle='#689f38';c.fillRect(0,oy+392,W,SH-392);
      /* house */
      c.fillStyle='#f5e6c8';rr(c,70,oy+240,180,140,6);c.fill();
      c.strokeStyle='rgba(120,90,50,.45)';c.lineWidth=3;rr(c,70,oy+240,180,140,6);c.stroke();
      if(P.chimney){
        c.fillStyle='#8d6e63';c.fillRect(214,oy+170,26,58);
        c.fillStyle='#6d4c41';c.fillRect(210,oy+164,34,10);
      }
      c.fillStyle=P.roof;c.beginPath();c.moveTo(52,oy+244);c.lineTo(160,oy+176);c.lineTo(268,oy+244);c.closePath();c.fill();
      c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=3;c.stroke();
      /* door */
      c.fillStyle=P.door;rr(c,142,oy+318,38,62,4);c.fill();
      c.fillStyle='#ffd54a';c.beginPath();c.arc(172,oy+350,3.4,0,7);c.fill();
      /* windows */
      const win=(x,y)=>{
        c.fillStyle='#bbdefb';
        if(P.win==='round'){c.beginPath();c.arc(x+20,y+20,20,0,7);c.fill();c.strokeStyle='#5d4037';c.lineWidth=4;c.stroke()}
        else{rr(c,x,y,40,40,4);c.fill();c.strokeStyle='#5d4037';c.lineWidth=4;rr(c,x,y,40,40,4);c.stroke();c.beginPath();c.moveTo(x+20,y);c.lineTo(x+20,y+40);c.moveTo(x,y+20);c.lineTo(x+40,y+20);c.stroke()}
        c.fillStyle='rgba(255,255,255,.45)';c.beginPath();c.moveTo(x+4,y+4);c.lineTo(x+16,y+4);c.lineTo(x+4,y+16);c.closePath();c.fill();
      };
      win(92,oy+266);win(196,oy+266);
      /* tree */
      c.fillStyle='#795548';rr(c,400,oy+300,22,96,6);c.fill();
      c.fillStyle='#43a047';c.beginPath();c.arc(411,oy+282,56,0,7);c.fill();
      c.fillStyle='#2e7d32';c.beginPath();c.arc(372,oy+310,40,0,7);c.arc(450,oy+310,40,0,7);c.fill();
      c.fillStyle='#66bb6a';c.beginPath();c.arc(396,oy+266,30,0,7);c.fill();
      const AP=[[392,oy+266],[430,oy+290],[382,oy+312]];
      for(let i=0;i<P.apples;i++){
        const a=AP[i];
        c.fillStyle='#e53935';c.beginPath();c.arc(a[0],a[1],9,0,7);c.fill();
        c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(a[0]-3,a[1]-3,3,0,7);c.fill();
      }
      /* fence */
      c.fillStyle=P.fence;
      for(let i=0;i<5;i++){const x=478+i*28;c.fillRect(x,oy+330,12,62);c.beginPath();c.moveTo(x,oy+330);c.lineTo(x+6,oy+320);c.lineTo(x+12,oy+330);c.closePath();c.fill()}
      c.fillRect(474,oy+346,150,10);c.fillRect(474,oy+372,150,10);
      /* flowers */
      const fl=(x,y,col)=>{c.strokeStyle='#2e7d32';c.lineWidth=3;c.beginPath();c.moveTo(x,y+16);c.lineTo(x,y);c.stroke();
        c.fillStyle=col;for(let i=0;i<5;i++){const a=i*1.2566;c.beginPath();c.arc(x+Math.cos(a)*7,y+Math.sin(a)*7,5.4,0,7);c.fill()}
        c.fillStyle='#ffd54a';c.beginPath();c.arc(x,y,4,0,7);c.fill()};
      fl(56,oy+420,P.flowers);fl(118,oy+436,P.flowers);fl(556,oy+428,P.flowers);
      /* cat */
      if(P.cat){
        c.fillStyle='#ffb74d';
        c.beginPath();c.ellipse(300,oy+412,24,16,0,0,7);c.fill();
        c.beginPath();c.arc(322,oy+394,13,0,7);c.fill();
        c.beginPath();c.moveTo(313,oy+384);c.lineTo(316,oy+372);c.lineTo(322,oy+382);c.closePath();c.fill();
        c.beginPath();c.moveTo(328,oy+382);c.lineTo(334,oy+371);c.lineTo(335,oy+384);c.closePath();c.fill();
        c.strokeStyle='#ffb74d';c.lineWidth=4;c.lineCap='round';
        c.beginPath();c.moveTo(278,oy+408);c.quadraticCurveTo(264,oy+396,272,oy+384);c.stroke();
        c.fillStyle='#3e2723';c.beginPath();c.arc(318,oy+392,2.2,0,7);c.arc(327,oy+392,2.2,0,7);c.fill();
      }
      /* soft vignette */
      const vg=c.createRadialGradient(320,oy+230,120,320,oy+230,420);
      vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.16)');
      c.fillStyle=vg;c.fillRect(0,oy,W,SH);
    };
    const frame=(c,x,y)=>{c.fillStyle='#0e1220';rr(c,x-6,y-6,W+12,SH+12,20);c.fill();
      c.strokeStyle='rgba(255,255,255,.16)';c.lineWidth=3;rr(c,x-6,y-6,W+12,SH+12,20);c.stroke()};
    const paint=()=>{
      g.setTransform(1,0,0,1,0,0);
      const bg=g.createLinearGradient(0,0,0,H);
      bg.addColorStop(0,'#171126');bg.addColorStop(1,'#0b0a14');
      g.fillStyle=bg;g.fillRect(0,0,W,H);
      frame(g,0,TY);frame(g,0,BY);
      g.save();rr(g,0,TY,W,SH,14);g.clip();scene(g,TY,BASE);g.restore();
      g.save();rr(g,0,BY,W,SH,14);g.clip();scene(g,BY,cur);g.restore();
      /* found markers on both scenes */
      diffs.forEach((d,i)=>{
        if(found.indexOf(i)<0)return;
        [TY,BY].forEach(oy=>{
          g.save();
          g.strokeStyle='#4dff87';g.lineWidth=5;
          g.beginPath();g.arc(d.x,oy+d.y,d.r,0,7);g.stroke();
          g.fillStyle='rgba(77,255,135,.16)';g.beginPath();g.arc(d.x,oy+d.y,d.r,0,7);g.fill();
          g.restore();
        });
      });
      /* wrong taps */
      wrong.forEach(w=>{g.save();g.globalAlpha=Math.max(0,w.l/16);g.strokeStyle='#ff5252';g.lineWidth=6;g.lineCap='round';
        g.beginPath();g.moveTo(w.x-12,w.y-12);g.lineTo(w.x+12,w.y+12);g.moveTo(w.x+12,w.y-12);g.lineTo(w.x-12,w.y+12);g.stroke();g.restore()});
      /* divider badge */
      g.fillStyle='rgba(255,255,255,.10)';rr(g,W/2-90,(TY+SH+BY)/2-16,180,32,16);g.fill();
    };
    let cur={...BASE};
    /* ---------- levels ---------- */
    const newLevel=()=>{
      const L=LV[level];
      const pool=[...POOL].sort(()=>Math.random()-.5).slice(0,L.n);
      diffs=pool;
      cur={...BASE};
      pool.forEach(d=>{cur[d.k]=ALT[d.k]});
      if(cur.sun===ALT.sun)cur.sunR=ALT.sunR;
      found=[];wrong=[];timeLeft=L.t;startedAt=performance.now();
      const f=$('#sdf');if(f)f.textContent=0;
      const t=$('#sdt');if(t)t.textContent=L.n;
      const l=$('#sdl');if(l)l.textContent=level+1;
      const w=$('#sdw');if(w)w.textContent=timeLeft;
      const m=$('#sdm');if(m)m.textContent='فيه '+L.n+' فروق في الصورة اللي تحت';
      paint();
    };
    const tick=()=>{
      if(over||won)return;
      timeLeft--;const w=$('#sdw');if(w)w.textContent=Math.max(0,timeLeft);
      if(timeLeft<=0){endGame(false)}
    };
    const tapAt=(x,y)=>{
      if(over||won)return;
      const hit=diffs.findIndex((d,i)=>found.indexOf(i)<0&&Math.hypot(d.x-x,d.y-(y-BY))<d.r);
      if(hit>=0){
        found.push(hit);beep(900,.08);beep(1250,.09);
        const f=$('#sdf');if(f)f.textContent=found.length;
        const m=$('#sdm');if(m)m.textContent=found.length<diffs.length?'برافو! فضل '+(diffs.length-found.length):'لقيتهم كلهم! 👏';
        paint();
        if(found.length===diffs.length){
          totalTime+=(performance.now()-startedAt)/1000;
          if(level>=LV.length-1){endGame(true);return}
          const m2=$('#sdm');if(m2)m2.textContent='تمام! جاي مرحلة أصعب...';
          later(900,()=>{level++;newLevel()});
        }
      }else{
        beep(180,.12,'square',.09);
        wrong.push({x:x,y:y,l:16});
        timeLeft=Math.max(1,timeLeft-3);
        const m=$('#sdm');if(m)m.textContent='مش فرق... خدت عقوبة 3 ثواني';
        paint();
      }
    };
    const endGame=(win)=>{
      over=true;won=win;clearInterval(timer);
      if(win){SFX.play('win');confetti();
        const score=Math.max(1,Math.round(300-totalTime));
        const b=Math.max(score,store.get('sdbest',0));store.set('sdbest',b);
        el.insertAdjacentHTML('beforeend',`<div class="panel pop"><div class="big good">مبروك! لقيت كل الفروق 🏆</div><p class="muted">خلصت الـ 3 مراحل في ${Math.round(totalTime)} ثانية · نقاطك ${score}${score>=b?' · رقم قياسي':''}</p></div><button class="btn" id="sdn">العب تاني</button>`);
        const n=$('#sdn');if(n)n.onclick=start;
      }else{
        SFX.play('lose');
        el.insertAdjacentHTML('beforeend',`<div class="panel pop"><div class="big bad">خلص الوقت! ⏰</div><p class="muted">لقيت ${found.length} من ${diffs.length} في المرحلة ${level+1}</p></div><button class="btn" id="sdn">العب تاني</button>`);
        const n=$('#sdn');if(n)n.onclick=start;
      }
      const m=$('#sdm');if(m)m.textContent='';
    };
    /* ---------- input ---------- */
    listen(cv,'click',e=>{
      const r=cv.getBoundingClientRect();
      const x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
      if(y<BY-10||y>BY+SH)return;
      tapAt(x,y);
    });
    timer=setInterval(tick,1000);
    onLeave(()=>clearInterval(timer));
    every(60,()=>{if(wrong.length){wrong.forEach(w=>w.l--);wrong=wrong.filter(w=>w.l>0);paint()}});
    window.__sd=()=>({
      level:()=>level+1,found:()=>found.slice(),total:()=>diffs.length,time:()=>timeLeft,over:()=>over,won:()=>won,
      diffs:()=>diffs.map(d=>({k:d.k,x:d.x,y:d.y,r:d.r})),
      tap:(i)=>{const d=diffs[i];tapAt(d.x,BY+d.y)},
      tapXY:(x,y)=>tapAt(x,BY+y),
      wrongCount:()=>wrong.length,
      canvas:()=>cv,topY:()=>TY,botY:()=>BY,size:()=>({w:W,h:H,sh:SH})
    });
    newLevel();
  };
  start();
});
