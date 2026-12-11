/* ===== ضربات الجزاء ===== */
add('pen','ركلات الجزاء الليلية','⚽','ألعاب أركيد','صوّب في الزاوية اللي الحارس مش واقف فيها',el=>{
  const W=640,H=720;
  const GX=170,GY=232,GW=300,GH=176;         /* goal mouth */
  const BX=320,BY=664;                        /* penalty spot */
  const ZONES=[206,263,320,377,434];
  let gen=0;
  const start=()=>{
    const my=++gen;
    const best=store.get('penbest',0);
    el.innerHTML=`<div class="panel row" style="justify-content:space-around;padding:8px 6px">
      <span style="font-size:13px;color:#cfc6ff">جول <b class="gold big" id="png">0</b>/5</span>
      <span id="pnd" style="display:flex;gap:5px;align-items:center"></span>
      <span style="font-size:13px;color:#cfc6ff">أحسن <b class="gold big" id="pnb">${best}</b></span></div>
      <div style="position:relative;width:100%;max-width:420px;margin:0 auto;aspect-ratio:${W}/${H}">
        <canvas id="pncv" width="${W}" height="${H}" style="position:absolute;inset:0;width:100%;height:100%;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas>
      </div>
      <p id="penm" class="muted" style="text-align:center;min-height:22px;margin:6px 0 0;font-size:13px">دوس على المكان اللي عايز تصوّب فيه</p>
      <div id="pena"></div>`;
    const cv=$('#pncv'),g=cv.getContext('2d');
    const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    /* ---------- static stadium ---------- */
    const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
    const buildBG=()=>{
      const c=bgc.getContext('2d');
      const sky=c.createLinearGradient(0,0,0,300);
      sky.addColorStop(0,'#0a1030');sky.addColorStop(.6,'#16224e');sky.addColorStop(1,'#1d2c5c');
      c.fillStyle=sky;c.fillRect(0,0,W,300);
      /* floodlights */
      [[70,40],[570,40]].forEach(p=>{
        const lg=c.createRadialGradient(p[0],p[1],10,p[0],p[1],300);
        lg.addColorStop(0,'rgba(255,255,235,.20)');lg.addColorStop(1,'rgba(255,255,235,0)');
        c.fillStyle=lg;c.beginPath();c.arc(p[0],p[1],300,0,7);c.fill();
        c.fillStyle='#2b3350';c.fillRect(p[0]-22,p[1]-8,44,14);
        c.fillStyle='#fffde7';for(let i=0;i<4;i++)for(let j=0;j<2;j++){c.beginPath();c.arc(p[0]-15+i*10,p[1]-3+j*6,3.4,0,7);c.fill()}
      });
      /* stands */
      c.fillStyle='#131a35';c.fillRect(0,120,W,190);
      c.fillStyle='#0d1329';c.fillRect(0,120,W,16);
      c.fillStyle='#1b2344';c.fillRect(0,236,W,10);
      let sd=7;
      const rnd=()=>{sd=(sd*1103515245+12345)&0x7fffffff;return sd/0x7fffffff};
      const CROWD=['#ff8a80','#ffd180','#ffff8d','#b9f6ca','#80d8ff','#b388ff','#f8bbd0','#ffffff'];
      for(let r=0;r<7;r++){
        for(let i=0;i<70;i++){
          const x=6+i*9+(r%2?4:0), y=140+r*14+Math.sin(i*.7+r)*2;
          c.fillStyle=CROWD[Math.floor(rnd()*CROWD.length)];
          c.globalAlpha=.35+rnd()*.5;
          c.beginPath();c.arc(x,y,2.6,0,7);c.fill();
        }
      }
      c.globalAlpha=1;
      /* ad boards */
      c.fillStyle='#0e1428';c.fillRect(0,292,W,26);
      for(let i=0;i<6;i++){
        c.fillStyle=i%2?'#16204a':'#101a3c';c.fillRect(i*108+2,295,104,20);
        c.fillStyle='rgba(255,255,255,.10)';c.fillRect(i*108+2,295,104,3);
      }
      /* pitch */
      const pg=c.createLinearGradient(0,318,0,H);
      pg.addColorStop(0,'#2f7d3a');pg.addColorStop(.45,'#38913f');pg.addColorStop(1,'#2a7031');
      c.fillStyle=pg;c.fillRect(0,318,W,H-318);
      /* mow stripes in perspective */
      for(let i=0;i<7;i++){
        const y0=318+i*i*9.2, y1=318+(i+1)*(i+1)*9.2;
        if(y0>H)break;
        c.fillStyle=i%2?'rgba(255,255,255,.045)':'rgba(0,0,0,.05)';
        c.fillRect(0,y0,W,Math.min(H,y1)-y0);
      }
      /* goal area lines (perspective box) */
      c.strokeStyle='rgba(255,255,255,.62)';c.lineWidth=4;c.lineCap='round';
      c.beginPath();c.moveTo(60,H-10);c.lineTo(120,430);c.lineTo(520,430);c.lineTo(580,H-10);c.stroke();
      c.beginPath();c.moveTo(150,470);c.lineTo(490,470);c.stroke();
      c.beginPath();c.arc(BX,BY,7,0,7);c.fillStyle='rgba(255,255,255,.85)';c.fill();
      /* net */
      c.strokeStyle='rgba(255,255,255,.30)';c.lineWidth=1.6;
      for(let i=0;i<=12;i++){const x=GX+GW*i/12;c.beginPath();c.moveTo(x,GY);c.lineTo(x,GY+GH);c.stroke()}
      for(let j=0;j<=7;j++){const y=GY+GH*j/7;c.beginPath();c.moveTo(GX,y);c.lineTo(GX+GW,y);c.stroke()}
      /* side nets (depth) */
      c.strokeStyle='rgba(255,255,255,.16)';
      for(let k=1;k<=4;k++){
        c.beginPath();c.moveTo(GX-k*10,GY-k*7);c.lineTo(GX-k*10,GY+GH+k*3);c.stroke();
        c.beginPath();c.moveTo(GX+GW+k*10,GY-k*7);c.lineTo(GX+GW+k*10,GY+GH+k*3);c.stroke();
      }
      /* frame */
      c.strokeStyle='#f4f7fb';c.lineWidth=11;c.lineCap='round';
      c.beginPath();c.moveTo(GX,GY+GH);c.lineTo(GX,GY);c.lineTo(GX+GW,GY);c.lineTo(GX+GW,GY+GH);c.stroke();
      c.strokeStyle='rgba(160,180,200,.5)';c.lineWidth=3;
      c.beginPath();c.moveTo(GX,GY+GH);c.lineTo(GX,GY);c.lineTo(GX+GW,GY);c.lineTo(GX+GW,GY+GH);c.stroke();
    };
    buildBG();
    /* ---------- state ---------- */
    let shots=0,goals=0,state='aim',tick=0,aim=null;
    let tx=BX,ty=GY+GH/2,kx=320,kang=0,kjump=0,diveX=320;
    let bx=BX,by=BY,br=22,parts=[],flash=0,shk=0,paused=false;
    const spots=[];
    const drawDots=()=>{const d=$('#pnd');if(!d)return;
      d.innerHTML=spots.map(s=>`<span style="width:11px;height:11px;border-radius:50%;display:inline-block;background:${s==='g'?'#66bb6a':s==='m'?'#ef5350':'#7a72b8'};box-shadow:0 0 0 1px #00000066"></span>`).join('')};
    const setHUD=()=>{const a=$('#png');if(a)a.textContent=goals;drawDots()};
    const msg=t=>{const m=$('#penm');if(m)m.textContent=t};
    const reset=()=>{state='aim';aim=null;bx=BX;by=BY;br=22;kx=320;kang=0;kjump=0;tick=0;parts=[]};
    /* ---------- shot ---------- */
    const shoot=()=>{
      if(state!=='aim'||shots>=5)return;
      if(!aim)return;
      tx=Math.max(GX+6,Math.min(GX+GW-6,aim.x));
      ty=Math.max(GY+8,Math.min(GY+GH-6,aim.y));
      const near=ZONES.reduce((a,z)=>Math.abs(z-tx)<Math.abs(a-tx)?z:a);
      diveX=Math.random()<.2?near:ZONES[Math.floor(Math.random()*ZONES.length)];
      state='fly';tick=0;shots++;spots.push('x');drawDots();beep(520,.06);
      msg('');
    };
    const finish=(goal,reason)=>{
      state='result';tick=0;
      if(goal){
        goals++;spots[spots.length-1]='g';beep(880,.08);beep(1180,.1);
        flash=10;
        for(let i=0;i<22;i++){const a=Math.random()*6.283,v=1.2+Math.random()*4;
          parts.push({x:tx,y:ty,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:30,c:['#ffd54a','#66bb6a','#4fc3f7','#ffffff'][i%4]})}
        msg('جول! 🎉');
      }else{
        spots[spots.length-1]='m';beep(200,.14,'square',.08);shk=9;
        msg(reason||'تصدى الحارس!');
      }
      setHUD();
    };
    /* ---------- input ---------- */
    const pt=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
    listen(cv,'pointerdown',e=>{if(state!=='aim'||shots>=5)return;aim=pt(e);e.preventDefault()});
    listen(cv,'pointermove',e=>{if(state!=='aim'||!aim)return;aim=pt(e)});
    listen(cv,'pointerup',e=>{if(state!=='aim'||!aim)return;aim=pt(e);shoot()});
    /* ---------- loop ---------- */
    every(16,()=>{
      if(my!==gen||paused)return;
      tick++;
      if(state==='fly'){
        const T=22,p=Math.min(1,tick/T);
        const e2=Math.pow(p,.78);
        bx=BX+(tx-BX)*e2;
        by=BY+(ty-BY)*e2-Math.sin(Math.PI*e2)*46;
        br=22-11*e2;
        if(tick>2){
          const dp=Math.min(1,(tick-2)/10);
          kx=320+(diveX-320)*dp;
          kang=(diveX-320)/300*1.15*dp;
          kjump=Math.sin(Math.PI*dp)*26;
        }
        if(tick>=T+2){
          const near=Math.abs(tx-kx)<70;
          const hitPost=(tx<GX+14||tx>GX+GW-14);
          const overBar=(ty<GY+14);
          if(hitPost)finish(false,'في القايم! 😖');
          else if(overBar)finish(false,'طلعت فوق العارضة!');
          else if(near)finish(false,'تصدى الحارس!');
          else finish(true);
        }
      }else if(state==='result'){
        if(tick>52){
          if(shots>=5){
            state='over';
            const b=Math.max(goals,store.get('penbest',0));store.set('penbest',b);
            const n=$('#pnb');if(n)n.textContent=b;
            if(goals===5){SFX.play('win');confetti()}
            el.insertAdjacentHTML('beforeend',`<div class="panel pop"><div class="big ${goals>=3?'good':'bad'}">${goals===5?'خمسة من خمسة! 🏆':goals>=3?'سجلت '+goals+' من 5':'سجلت '+goals+' من 5'}</div><p class="muted">أحسن نتيجة ${b} من 5</p></div><button class="btn" id="pnn">العب تاني</button>`);
            const btn=$('#pnn');if(btn)btn.onclick=start;
          }else reset();
        }
      }
      parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.18;p.l--});
      parts=parts.filter(p=>p.l>0);
      if(flash>0)flash--;
      if(shk>.4)shk*=.9;else shk=0;
      /* ---------- paint ---------- */
      g.clearRect(0,0,W,H);
      g.save();
      if(shk)g.translate((Math.random()-.5)*shk,(Math.random()-.5)*shk);
      g.drawImage(bgc,0,0);
      /* keeper shadow */
      g.fillStyle='rgba(0,0,0,.20)';
      g.beginPath();g.ellipse(kx,GY+GH-2,34,9,0,0,7);g.fill();
      /* keeper */
      g.save();
      g.translate(kx,GY+GH-4-kjump);
      g.rotate(kang);
      g.scale(1.5,1.5);
      const jersey=g.createLinearGradient(0,-40,0,40);
      jersey.addColorStop(0,'#ffe082');jersey.addColorStop(1,'#f9a825');
      /* legs */
      g.strokeStyle='#263238';g.lineWidth=9;g.lineCap='round';
      g.beginPath();g.moveTo(-7,20);g.lineTo(-13,46);g.moveTo(7,20);g.lineTo(13,46);g.stroke();
      /* body */
      g.fillStyle=jersey;rr(g,-15,-16,30,40,9);g.fill();
      g.fillStyle='rgba(0,0,0,.14)';rr(g,-15,4,30,8,4);g.fill();
      /* arms + gloves */
      g.strokeStyle='#f9a825';g.lineWidth=8;
      g.beginPath();g.moveTo(-14,-8);g.lineTo(-34,-22);g.moveTo(14,-8);g.lineTo(34,-22);g.stroke();
      g.fillStyle='#4fc3f7';
      g.beginPath();g.arc(-37,-24,7,0,7);g.fill();
      g.beginPath();g.arc(37,-24,7,0,7);g.fill();
      /* head */
      g.fillStyle='#ffcc9c';g.beginPath();g.arc(0,-27,11,0,7);g.fill();
      g.fillStyle='#3e2723';g.beginPath();g.arc(0,-31,11,Math.PI,0);g.fill();
      g.fillStyle='#2b1c15';g.beginPath();g.arc(-4,-26,1.8,0,7);g.arc(4,-26,1.8,0,7);g.fill();
      g.restore();
      /* ball */
      g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(bx+4,by+br*.9,br*.9,br*.34,0,0,7);g.fill();
      const bg2=g.createRadialGradient(bx-br*.35,by-br*.4,br*.2,bx,by,br);
      bg2.addColorStop(0,'#ffffff');bg2.addColorStop(.75,'#eef2f6');bg2.addColorStop(1,'#c3ccd6');
      g.fillStyle=bg2;g.beginPath();g.arc(bx,by,br,0,7);g.fill();
      g.fillStyle='#2b3340';
      [[0,0,1],[-.55,-.42,.62],[.58,-.38,.6],[-.35,.55,.55],[.42,.5,.5]].forEach(p=>{
        g.beginPath();g.arc(bx+p[0]*br,by+p[1]*br,br*.24*p[2],0,7);g.fill()});
      g.strokeStyle='rgba(120,140,160,.55)';g.lineWidth=1.6;g.beginPath();g.arc(bx,by,br,0,7);g.stroke();
      /* aim reticle */
      if(state==='aim'&&aim){
        const ax=Math.max(GX+6,Math.min(GX+GW-6,aim.x)),ay=Math.max(GY+8,Math.min(GY+GH-6,aim.y));
        g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=3;g.setLineDash([9,9]);
        g.beginPath();g.moveTo(BX,BY-18);g.lineTo(ax,ay);g.stroke();g.setLineDash([]);
        g.strokeStyle='#ffd54a';g.lineWidth=4;
        g.beginPath();g.arc(ax,ay,17,0,7);g.stroke();
        g.beginPath();g.moveTo(ax-25,ay);g.lineTo(ax-9,ay);g.moveTo(ax+9,ay);g.lineTo(ax+25,ay);
        g.moveTo(ax,ay-25);g.lineTo(ax,ay-9);g.moveTo(ax,ay+9);g.lineTo(ax,ay+25);g.stroke();
      }
      /* particles */
      parts.forEach(p=>{g.globalAlpha=Math.max(0,p.l/30);g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,3.6,0,7);g.fill()});
      g.globalAlpha=1;
      if(flash>0){g.fillStyle=`rgba(255,255,255,${flash/26})`;g.fillRect(0,0,W,H)}
      g.restore();
    });
    setHUD();msg('دوس على المكان اللي عايز تصوّب فيه');
    window.__pen=()=>({
      shots:()=>shots,goals:()=>goals,state:()=>state,pause:v=>{paused=v},
      aim:(x,y)=>{aim={x:x,y:y}},
      shoot:()=>shoot(),
      keeper:()=>({x:kx,ang:kang,dive:diveX}),
      ball:()=>({x:bx,y:by,r:br}),
      goal:{x:GX,y:GY,w:GW,h:GH},zones:ZONES.slice(),
      spots:()=>spots.slice()
    });
  };
  start();
});
