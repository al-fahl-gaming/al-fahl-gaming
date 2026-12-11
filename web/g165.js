/* ===== دفاع القلعة ===== */
add('td','دفاع القلعة','🏰','ألعاب أركيد','ابنِ أبراج على الطريق وصُدّ موجات الأعداء قبل ما يوصلوا لقلعتك',el=>{
  const CELL=80,COLS=8,ROWS=10,W=COLS*CELL,H=ROWS*CELL;
  const WP=[[0,1],[5,1],[5,3],[2,3],[2,5],[6,5],[6,7],[1,7],[1,9]];
  const SOCKETS=[[1,0],[4,0],[2,2],[6,2],[6,3],[1,4],[4,4],[7,5],[2,6],[6,6],[7,7],[0,8],[4,8]];
  const PTS=WP.map(p=>({x:(p[0]+.5)*CELL,y:(p[1]+.5)*CELL}));
  const SEG=[];let TOTAL=0;
  for(let i=1;i<PTS.length;i++){const a=PTS[i-1],b=PTS[i],len=Math.hypot(b.x-a.x,b.y-a.y);SEG.push({a:a,b:b,len:len,s:TOTAL});TOTAL+=len}
  const at=d=>{let px=d*CELL;if(px<0)px=0;if(px>TOTAL)px=TOTAL-.001;
    for(const s of SEG){if(px<=s.s+s.len){const k=(px-s.s)/s.len;return{x:s.a.x+(s.b.x-s.a.x)*k,y:s.a.y+(s.b.y-s.a.y)*k,ang:Math.atan2(s.b.y-s.a.y,s.b.x-s.a.x)}}}
    const l=PTS[PTS.length-1];return{x:l.x,y:l.y,ang:0}};
  const TOTALC=TOTAL/CELL;
  const TT={
    arrow:{name:'سهم',cost:50,dmg:9,rate:.42,range:2.15,col:'#f0c04a',desc:'سريع'},
    cannon:{name:'مدفع',cost:95,dmg:26,rate:1.15,range:2.5,col:'#9aa4b2',desc:'منطقة',splash:.85},
    frost:{name:'ثلج',cost:70,dmg:5,rate:.75,range:2.35,col:'#6fd8ff',desc:'يبطّأ',slow:.5,slowT:1.4}
  };
  const ET={
    g:{hp:34,sp:.62,r:15,rew:9,col:'#e0563f',dcol:'#7a1f14'},
    r:{hp:22,sp:1.05,r:11,rew:8,col:'#f2c53d',dcol:'#8a6a08'},
    k:{hp:95,sp:.42,r:20,rew:20,col:'#9b6bd6',dcol:'#4a2470'},
    b:{hp:420,sp:.30,r:28,rew:90,col:'#e0384f',dcol:'#5c0a16'}
  };
  const WAVES=[
    [{t:'g',n:6,gap:.9}],
    [{t:'g',n:6,gap:.8},{t:'r',n:4,gap:.6}],
    [{t:'r',n:6,gap:.55},{t:'k',n:3,gap:1.1}],
    [{t:'g',n:8,gap:.6},{t:'k',n:4,gap:1.0},{t:'r',n:6,gap:.5}],
    [{t:'k',n:5,gap:.9},{t:'b',n:1,gap:1.2},{t:'r',n:8,gap:.45}]
  ];
  const start=()=>{
    let coins=150,lives=10,wave=0,running=false,ended=false,won=false,sel='arrow',toast='',toastT=0;
    let enemies=[],towers=[],shots=[],pops=[],queue=[],nextIn=0;
    const best=store.get('tdbest',0);
    const dot=c=>`<span style="display:inline-block;width:11px;height:11px;border-radius:50%;background:${c};box-shadow:0 0 6px ${c}99;vertical-align:-1px"></span>`;
    el.innerHTML=`<div class="panel row" style="justify-content:space-around;padding:8px 6px;gap:4px"><span style="font-size:13px;color:#cfc6ff">فلوس <b class="gold big" id="tdc">150</b></span><span id="tdh" style="font-size:13px;color:#cfc6ff">قلوب <b class="big" style="color:#ff6b6b">10</b></span><span style="font-size:13px;color:#cfc6ff">موجة <b class="big" id="tdw">0/5</b></span></div>
    <canvas id="tdcv" width="${W}" height="${H}" style="width:100%;max-width:380px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas>
    <div class="row" style="gap:6px;margin-top:8px">
      <button class="btn sm tdb on" id="tda" data-t="arrow" style="flex:1 1 0;min-width:0;font-size:13px;white-space:nowrap;padding:9px 2px">${dot('#f0c04a')} سهم 50</button>
      <button class="btn sm tdb" id="tdk" data-t="cannon" style="flex:1 1 0;min-width:0;font-size:13px;white-space:nowrap;padding:9px 2px">${dot('#9aa4b2')} مدفع 95</button>
      <button class="btn sm tdb" id="tdf" data-t="frost" style="flex:1 1 0;min-width:0;font-size:13px;white-space:nowrap;padding:9px 2px">${dot('#6fd8ff')} ثلج 70</button>
    </div>
    <div id="tdmsg" class="muted" style="text-align:center;min-height:22px;font-size:13px;margin-top:4px">دوس على دايرة فاضية عشان تبني برج</div>
    <button class="btn" id="tdgo" style="margin-top:6px">ابدأ الموجة ١ ▶</button>`;
    const ok=alive();
    const cv=$('#tdcv'),g=cv.getContext('2d');
    const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
    const say=(m,ms)=>{toast=m;toastT=performance.now()+(ms||1400);const e=$('#tdmsg');if(e)e.textContent=m};
    const hud=()=>{const c=$('#tdc');if(c)c.textContent=coins;const h=$('#tdh');if(h)h.innerHTML='قلوب <b class="big" style="color:'+(lives>3?'#ff6b6b':'#ff3b3b')+'">'+Math.max(0,lives)+'</b>';const w=$('#tdw');if(w)w.textContent=wave+'/5';
      $$('.tdb').forEach(b=>{const t=TT[b.dataset.t],on=b.dataset.t===sel;
        b.style.opacity=coins>=t.cost?1:.5;
        b.style.background=on?'linear-gradient(90deg,#ffd54a,#ff9100)':'#ffffff1f';
        b.style.color=on?'#1a0d00':'#fff';
        b.style.boxShadow=on?'0 0 0 2px #ffd54a55,0 4px 0 #b36200':'0 4px 0 #0005'})};
    /* --- grass texture, deterministic --- */
    let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
    const tufts=[];for(let i=0;i<190;i++)tufts.push({x:rnd()*W,y:rnd()*H*0.92,l:5+rnd()*9,a:-.5+rnd()});
    const stone=(x,y,w,h,r,c1,c2)=>{const gr=g.createLinearGradient(x,y,x+w,y+h);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;rr(x,y,w,h,r);g.fill()};
    const paintBg=()=>{
      const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#1b3b24');bg.addColorStop(.5,'#14301c');bg.addColorStop(1,'#0c1f12');
      g.fillStyle=bg;g.fillRect(0,0,W,H);
      g.strokeStyle='rgba(120,200,140,.10)';g.lineWidth=2;
      tufts.forEach(t=>{g.beginPath();g.moveTo(t.x,t.y);g.lineTo(t.x+Math.cos(t.a)*t.l,t.y-Math.abs(Math.sin(t.a))*t.l);g.stroke()});
      /* path */
      const line=(w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.lineCap='round';g.beginPath();g.moveTo(PTS[0].x,PTS[0].y);for(let i=1;i<PTS.length;i++)g.lineTo(PTS[i].x,PTS[i].y);g.stroke()};
      line(70,'#2a1e12');line(62,'#5d4426');line(52,'#7a5c37');
      g.save();g.globalAlpha=.35;g.strokeStyle='#3f2d18';g.lineWidth=3;g.setLineDash([6,16]);
      g.beginPath();g.moveTo(PTS[0].x,PTS[0].y);for(let i=1;i<PTS.length;i++)g.lineTo(PTS[i].x,PTS[i].y);g.stroke();g.restore();
      /* spawn portal */
      const P0=PTS[0];
      g.save();
      const pg=g.createRadialGradient(P0.x,P0.y,4,P0.x,P0.y,44);
      pg.addColorStop(0,'#e6d5ff');pg.addColorStop(.35,'#8e5cd9');pg.addColorStop(1,'rgba(90,40,150,0)');
      g.fillStyle=pg;g.beginPath();g.arc(P0.x,P0.y,44,0,7);g.fill();
      g.strokeStyle='rgba(200,170,255,.55)';g.lineWidth=3;g.setLineDash([7,7]);
      g.beginPath();g.arc(P0.x,P0.y,30,0,7);g.stroke();g.setLineDash([]);
      g.restore();
      /* wall / castle at the bottom */
      stone(0,9*CELL,W,CELL,0,'#5b5b66','#2b2b33');
      g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;
      for(let i=0;i<8;i++){g.beginPath();g.moveTo(i*CELL,9*CELL+4);g.lineTo(i*CELL,10*CELL);g.stroke()}
      for(let i=0;i<2;i++){g.beginPath();g.moveTo(0,9*CELL+26+i*26);g.lineTo(W,9*CELL+26+i*26);g.stroke()}
      for(let i=0;i<8;i++){const x=i*CELL;g.fillStyle='#5b5b66';g.fillRect(x+8,9*CELL-14,CELL-16,16);g.strokeStyle='rgba(0,0,0,.3)';g.strokeRect(x+8,9*CELL-14,CELL-16,16)}
      /* gate */
      const gx=1*CELL,gy=9*CELL;
      g.fillStyle='#2a1c10';g.beginPath();g.moveTo(gx+10,10*CELL);g.lineTo(gx+10,gy+30);g.arc(gx+CELL/2,gy+30,CELL/2-10,Math.PI,0);g.lineTo(gx+CELL-10,10*CELL);g.closePath();g.fill();
      g.strokeStyle='#8a6a3a';g.lineWidth=5;g.stroke();
      g.strokeStyle='#5a4426';g.lineWidth=3;
      for(let i=1;i<4;i++){g.beginPath();g.moveTo(gx+10,gy+30+i*12);g.lineTo(gx+CELL-10,gy+30+i*12);g.stroke()}
    };
    /* --- towers --- */
    const drawTower=(t)=>{
      const cx=(t.c+.5)*CELL,cy=(t.r+.5)*CELL,def=TT[t.type],lv=t.lvl;
      g.save();g.translate(cx,cy);
      g.shadowColor='#000';g.shadowBlur=10;g.shadowOffsetY=4;
      const gr=g.createRadialGradient(-8,-10,4,0,0,34);gr.addColorStop(0,'#8d94a3');gr.addColorStop(1,'#3b4049');
      g.fillStyle=gr;g.beginPath();g.arc(0,0,32,0,7);g.fill();g.shadowBlur=0;g.shadowOffsetY=0;
      g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=3;g.beginPath();g.arc(0,0,30,0,7);g.stroke();
      const aim=t.aim||0;
      g.save();g.rotate(aim);
      if(t.type==='arrow'){
        g.fillStyle='#2a2a30';g.beginPath();g.arc(0,0,17,0,7);g.fill();
        g.fillStyle=def.col;rr(-2,-7,30,14,6);g.fill();
        g.strokeStyle='#7a5a12';g.lineWidth=3;rr(-2,-7,30,14,6);g.stroke();
        g.fillStyle='#fff2b8';g.beginPath();g.moveTo(28,-6);g.lineTo(40,0);g.lineTo(28,6);g.closePath();g.fill();
      }else if(t.type==='cannon'){
        g.fillStyle='#20242b';g.beginPath();g.arc(0,0,18,0,7);g.fill();
        g.fillStyle='#6b7280';rr(-4,-10,32,20,9);g.fill();
        g.fillStyle='#1b1e24';g.beginPath();g.arc(30,0,10,0,7);g.fill();
        g.strokeStyle=def.col;g.lineWidth=2.5;rr(-4,-10,32,20,9);g.stroke();
      }else{
        g.fillStyle='#123a4d';g.beginPath();g.arc(0,0,18,0,7);g.fill();
        g.strokeStyle=def.col;g.lineWidth=4;
        for(let i=0;i<6;i++){const a=i*Math.PI/3;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*27,Math.sin(a)*27);g.stroke()}
        g.beginPath();g.arc(0,0,27,0,7);g.stroke();
        g.fillStyle='#dff7ff';g.beginPath();g.arc(0,0,8,0,7);g.fill();
      }
      g.restore();
      for(let i=0;i<lv;i++){g.fillStyle='#ffd54a';g.beginPath();g.arc(-8+i*16,26,4.5,0,7);g.fill();g.strokeStyle='#8a6a08';g.lineWidth=1.5;g.stroke()}
      g.restore();
    };
    /* --- enemies --- */
    const drawEnemy=(e)=>{
      const p=at(e.d),R=e.def.r,hp=Math.max(0,e.hp/e.max);
      const nx=-Math.sin(p.ang),ny=Math.cos(p.ang);
      p.x+=nx*(e.o||0);p.y+=ny*(e.o||0);
      g.save();g.translate(p.x,p.y);
      g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(0,R*.85,R*.95,R*.35,0,0,7);g.fill();
      const gr=g.createRadialGradient(-R*.35,-R*.4,R*.15,0,0,R*1.05);
      gr.addColorStop(0,'#ffffff55');gr.addColorStop(.25,e.def.col);gr.addColorStop(1,e.def.dcol);
      g.fillStyle=gr;g.beginPath();g.arc(0,0,R,0,7);g.fill();
      g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=2.5;g.stroke();
      if(e.t==='k'){g.strokeStyle='#d9c7ff';g.lineWidth=5;g.beginPath();g.arc(0,0,R+3,-2.2,-.9);g.stroke()}
      if(e.t==='b'){g.fillStyle='#ffd54a';g.beginPath();g.moveTo(-R*.7,-R*.85);g.lineTo(-R*.35,-R*1.5);g.lineTo(0,-R*.95);g.lineTo(R*.35,-R*1.5);g.lineTo(R*.7,-R*.85);g.closePath();g.fill()}
      const dx=Math.cos(p.ang)*R*.28,dy=Math.sin(p.ang)*R*.28;
      g.fillStyle='#fff';g.beginPath();g.arc(-R*.32+dx,-R*.12+dy,R*.30,0,7);g.fill();g.beginPath();g.arc(R*.32+dx,-R*.12+dy,R*.30,0,7);g.fill();
      g.fillStyle='#111';g.beginPath();g.arc(-R*.32+dx*1.7,-R*.12+dy*1.7,R*.15,0,7);g.fill();g.beginPath();g.arc(R*.32+dx*1.7,-R*.12+dy*1.7,R*.15,0,7);g.fill();
      g.strokeStyle='rgba(30,0,0,.75)';g.lineWidth=2.5;g.beginPath();g.arc(dx*.6,R*.30,R*.34,.25,Math.PI-.25);g.stroke();
      if(e.slow>0){g.strokeStyle='rgba(111,216,255,.85)';g.lineWidth=3;g.beginPath();g.arc(0,0,R+5,0,7);g.stroke()}
      g.restore();
      /* hp bar only while hurt */
      if(hp<.999){
        const bw=R*2,bx=p.x-R,by=p.y-R-13;
        g.fillStyle='rgba(0,0,0,.6)';rr(bx,by,bw,7,3.5);g.fill();
        g.fillStyle=hp>.55?'#4dd47a':hp>.28?'#ffc107':'#ff5252';rr(bx,by,bw*hp,7,3.5);g.fill();
      }
    };
    const paint=()=>{
      g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);
      paintBg();
      SOCKETS.forEach(s=>{
        const cx=(s[0]+.5)*CELL,cy=(s[1]+.5)*CELL;
        if(towers.some(t=>t.c===s[0]&&t.r===s[1]))return;
        g.save();
        g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.arc(cx,cy,29,0,7);g.fill();
        g.setLineDash([9,8]);g.lineWidth=4;g.strokeStyle=sel?'rgba(240,192,74,.75)':'rgba(255,255,255,.30)';
        g.beginPath();g.arc(cx,cy,27,0,7);g.stroke();g.setLineDash([]);
        g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=2;g.beginPath();g.arc(cx,cy,20,0,7);g.stroke();
        g.restore();
      });
      towers.forEach(drawTower);
      enemies.forEach(drawEnemy);
      shots.forEach(s=>{
        const k=Math.max(0,s.ttl/s.life);
        g.save();g.globalAlpha=k;
        if(s.k==='ring'){g.strokeStyle=s.col;g.lineWidth=5*(1-k)+2;g.beginPath();g.arc(s.x,s.y,s.r*(1.25-k*.5),0,7);g.stroke()}
        else if(s.k==='bolt'){g.strokeStyle=s.col;g.lineWidth=4;g.beginPath();g.moveTo(s.x,s.y);g.lineTo(s.x2,s.y2);g.stroke()}
        else{g.fillStyle=s.col;g.beginPath();g.arc(s.x,s.y,7*k+2,0,7);g.fill()}
        g.restore();
      });
      pops.forEach(p=>{const k=Math.max(0,p.ttl/p.life);g.save();g.globalAlpha=k;g.fillStyle=p.col;g.font='bold 26px system-ui,sans-serif';g.textAlign='center';g.fillText(p.txt,p.x,p.y-(1-k)*34);g.restore()});
    };
    /* --- logic --- */
    const freeSpot=(c,r)=>!towers.some(t=>t.c===c&&t.r===r);
    const buildAt=(c,r,type)=>{
      type=type||sel;const def=TT[type];
      if(!SOCKETS.some(s=>s[0]===c&&s[1]===r))return false;
      if(!freeSpot(c,r))return false;
      if(coins<def.cost){say('مش كفاية فلوس');return false}
      coins-=def.cost;towers.push({c:c,r:r,type:type,lvl:1,cd:0,aim:0});beep(520,.08);
      hud();paint();return true;
    };
    const upgradeAt=(t)=>{
      if(t.lvl>=2){say('البرج ده في أعلى مستوى ⭐');return false}
      const cost=Math.round(TT[t.type].cost*.9/10)*10;
      if(coins<cost){say('محتاج '+cost+' عشان تطوّره');return false}
      coins-=cost;t.lvl=2;t.cd=0;beep(760,.1);pops.push({x:(t.c+.5)*CELL,y:(t.r+.5)*CELL,txt:'+',col:'#ffd54a',ttl:.8,life:.8});
      hud();paint();return true;
    };
    const startWave=()=>{
      if(ended||running)return;
      if(wave>=WAVES.length)return;
      wave++;running=true;
      queue=[];
      WAVES[wave-1].forEach(grp=>{for(let i=0;i<grp.n;i++)queue.push({t:grp.t,at:i*grp.gap})});
      queue.sort((a,b)=>a.at-b.at);
      nextIn=0;
      const b=$('#tdgo');if(b){b.disabled=true;b.textContent='الموجة '+wave+' شغالة...'}
      say('الموجة '+wave+' من 5 — شدّ حيلك',1800);
      hud();
    };
    const endGame=(win)=>{
      ended=true;won=win;running=false;
      if(win){const bonus=lives*10;coins+=bonus;SFX.play('win');confetti();
        if(wave>best)store.set('tdbest',wave);
        el.insertAdjacentHTML('beforeend',`<div class="panel pop"><div class="big good">مبروك! دافعت عن القلعة 🏆</div><p class="muted">خلصت الـ ٥ موجات وفضل معاك ${lives} قلوب · +${bonus} فلوس</p></div><button class="btn" id="tdnw">العب تاني</button>`);
      }else{SFX.play('lose');
        el.insertAdjacentHTML('beforeend',`<div class="panel pop"><div class="big bad">خسرت! القلعة وقعت 💔</div><p class="muted">وصلت للموجة ${wave} من ٥</p></div><button class="btn" id="tdnw">العب تاني</button>`)}
      const nb=$('#tdnw');if(nb)nb.onclick=start;
      const b=$('#tdgo');if(b)b.disabled=true;
    };
    const leak=(e)=>{
      lives--;beep(140,.18,'sawtooth');shots.push({k:'ring',x:at(e.d).x,y:at(e.d).y,r:30,col:'#ff5252',ttl:.5,life:.5});
      hud();
      if(lives<=0){enemies=[];queue=[];paint();endGame(false)}
    };
    const hurt=(e,dmg)=>{
      e.hp-=dmg;
      if(e.hp<=0){e.dead=true;coins+=e.def.rew;pops.push({x:at(e.d).x,y:at(e.d).y,txt:'+'+e.def.rew,col:'#ffd54a',ttl:.7,life:.7});beep(900,.05);hud()}
    };
    const step=(dt)=>{
      if(ended)return;
      if(dt>.2)dt=.2;
      /* spawn */
      if(running&&queue.length){
        nextIn-=dt;
        while(queue.length&&queue[0].at<=0){const q=queue.shift();const def=ET[q.t];
          enemies.push({t:q.t,def:def,d:0,hp:def.hp,max:def.hp,slow:0,sp:def.sp,o:(Math.random()-.5)*16});}
        queue.forEach(q=>q.at-=dt);
      }
      /* move */
      enemies.forEach(e=>{
        if(e.slow>0)e.slow-=dt;
        e.d+=e.sp*(e.slow>0?1-TT.frost.slow:1)*dt;
        if(e.d>=TOTALC){e.dead=true;e.leaked=true}
      });
      const leaked=enemies.filter(e=>e.leaked);enemies=enemies.filter(e=>!e.leaked);
      leaked.forEach(leak);
      if(ended)return;
      /* towers */
      towers.forEach(t=>{
        const def=TT[t.type],rng=def.range*(t.lvl>1?1.12:1)*CELL;
        const tx=(t.c+.5)*CELL,ty=(t.r+.5)*CELL;
        let target=null,bestD=-1;
        enemies.forEach(e=>{const p=at(e.d);const dist=Math.hypot(p.x-tx,p.y-ty);
          if(dist<=rng&&e.d>bestD){bestD=e.d;target=e;t.aim=Math.atan2(p.y-ty,p.x-tx)}});
        t.cd-=dt;
        if(target&&t.cd<=0){
          const p=at(target.d),dmg=def.dmg*(t.lvl>1?1.8:1);
          t.cd=def.rate*(t.lvl>1?.9:1);
          if(t.type==='cannon'){
            shots.push({k:'ring',x:p.x,y:p.y,r:def.splash*CELL,col:'#ffb74d',ttl:.4,life:.4});
            enemies.forEach(e=>{const q=at(e.d);if(Math.hypot(q.x-p.x,q.y-p.y)<=def.splash*CELL)hurt(e,dmg)});
            beep(200,.1,'square');
          }else if(t.type==='frost'){
            shots.push({k:'bolt',x:tx,y:ty,x2:p.x,y2:p.y,col:'#6fd8ff',ttl:.25,life:.25});
            target.slow=def.slowT;hurt(target,dmg);beep(660,.06,'sine');
          }else{
            shots.push({k:'bolt',x:tx,y:ty,x2:p.x,y2:p.y,col:'#ffe082',ttl:.16,life:.16});
            hurt(target,dmg);beep(760,.04,'triangle');
          }
        }
      });
      enemies=enemies.filter(e=>!e.dead);
      /* wave clear */
      if(running&&!queue.length&&!enemies.length){
        running=false;
        if(wave>=WAVES.length){paint();endGame(true);return}
        const b=$('#tdgo');
        if(b){b.disabled=false;b.textContent='الموجة '+(wave+1)+' ▶';b.classList.add('on')}
        say('خلصت الموجة '+wave+'! جاهز للي بعدها؟',2200);
        beep(880,.12);beep(1180,.14);paint();
      }
    };
    const decay=dt=>{
      shots.forEach(s=>s.ttl-=dt);shots=shots.filter(s=>s.ttl>0);
      pops.forEach(p=>p.ttl-=dt);pops=pops.filter(p=>p.ttl>0);
    };
    let lastT=performance.now();
    every(40,()=>{
      if(!ok())return;
      const t=performance.now();let dt=(t-lastT)/1000;lastT=t;
      if(dt>0)decay(Math.min(.2,dt));
      if(!ended&&(running||enemies.length)){step(dt);paint()}
      else if(shots.length||pops.length||t<toastT)paint();
    });
    /* --- input --- */
    cv.addEventListener('click',e=>{
      if(ended)return;
      const r=cv.getBoundingClientRect();
      const x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
      const c=Math.floor(x/CELL),rw=Math.floor(y/CELL);
      const tw=towers.find(t=>t.c===c&&t.r===rw);
      if(tw){upgradeAt(tw);return}
      const px=(c+.5)*CELL,py=(rw+.5)*CELL;
      if(Math.hypot(x-px,y-py)<36){buildAt(c,rw);return}
      for(const s of SOCKETS){
        const sx=(s[0]+.5)*CELL,sy=(s[1]+.5)*CELL;
        if(Math.hypot(x-sx,y-sy)<34){buildAt(s[0],s[1]);return}
      }
    });
    $$('.tdb').forEach(b=>b.onclick=()=>{sel=b.dataset.t;hud();paint();say('اختار مكان فاضي وابني '+TT[sel].name)});
    $('#tdgo').onclick=()=>{startWave()};
    window.__td=()=>({step:step,decay:decay,build:buildAt,upgrade:(c,r)=>{const t=towers.find(x=>x.c===c&&x.r===r);return t?upgradeAt(t):false},
      select:t=>{sel=t;hud();paint()},startWave:startWave,paint:paint,
      coins:()=>coins,lives:()=>lives,wave:()=>wave,running:()=>running,ended:()=>ended,won:()=>won,sel:()=>sel,
      enemies:()=>enemies.map(e=>({t:e.t,d:e.d,hp:e.hp,max:e.max,slow:e.slow})),
      towers:()=>towers.map(t=>({c:t.c,r:t.r,type:t.type,lvl:t.lvl})),
      sockets:()=>SOCKETS.map(s=>({c:s[0],r:s[1],x:(s[0]+.5)*CELL,y:(s[1]+.5)*CELL})),
      addCoins:n=>{coins+=n;hud()},setLives:n=>{lives=n;hud()},
      total:()=>TOTALC,canvas:()=>cv});
    hud();paint();
  };
  start();
});
