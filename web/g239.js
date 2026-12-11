/* ===== الرافعة ===== */
add('claw','الرافعة','🕹️','ألعاب مهارة','حرّك الرافعة وسيبها تنزل وتشيل اللعبة اللي تحتها — كل لعبة ليها سعرها',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const TOP=120,FLOOR=590,LEFT=84,RIGHT=556;
  let best=store.get('clawbest',0)||0;
  let score=0,tries=5,state='aim',clawX=320,clawY=TOP,grab=null,prizes=[],
      pops=[],sparks=[],over=false,newBest=false,msg='حرّك الرابعة وسيبها تنزل',
      clock=Date.now(),loopOn=true,shake=0,t=0,armOpen=1,chuteFlash=0;
  const COLORS=[['#ff7ab6','#c94a86'],['#7ae0ff','#3a8fb0'],['#ffd166','#b58a24'],
                ['#9dff8a','#4f9a44'],['#c9a0ff','#7c4fb0'],['#ffa07a','#b5623f']];
  const mkPrizes=()=>{
    prizes=[];
    const n=6;
    for(let i=0;i<n;i++){
      const x=LEFT+40+(RIGHT-LEFT-80)*(i+rr(0.1,0.9))/n;
      prizes.push({x:Math.min(RIGHT-26,Math.max(LEFT+26,x)),y:FLOOR-rr(0,26),r:rr(24,30),
        col:COLORS[i%COLORS.length],val:[10,15,20,25,30,40][Math.floor(rr(0,6))],seed:rr(0,6.2),gone:0});
    }
  };

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>النقط <b class="gold" id="cls" style="font-size:19px">0</b></span>
    <span>المحاولات <b id="clt" style="font-size:19px">5</b></span>
    <span>أحسن <b class="gold" id="clb" style="font-size:19px">0</b></span></div>
  <div class="row"><canvas id="clcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#2a1c33;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="row" style="display:flex;gap:8px;justify-content:center;margin-top:6px">
    <button class="btn" id="clgo" style="flex:1 1 60%;padding:10px 0">نزّل الرافعة</button></div>
  <div class="panel" style="text-align:center;font-size:13px" id="clh">حرّك الرافعة وسيبها تنزل</div>`;
  const cv=$('#clcv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#cls',el);if(a)a.textContent=score;
    const b=$('#clt',el);if(b)b.textContent=Math.max(0,tries);
    const c=$('#clb',el);if(c)c.textContent=best;
    const h=$('#clh',el);if(h)h.textContent=over?'خلصت المحاولات — دوس تاني':msg};

  const reset=()=>{score=0;tries=5;state='aim';clawX=320;clawY=TOP;grab=null;
    pops=[];sparks=[];over=false;newBest=false;shake=0;armOpen=1;chuteFlash=0;
    msg='حرّك الرافعة وسيبها تنزل';mkPrizes();upd()};

  /* ---------- رسم ---------- */
  const drawBox=()=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#3b2450');bg.addColorStop(.5,'#2a1c33');bg.addColorStop(1,'#1b1222');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    // أرضية الكابينة
    const fl=g.createLinearGradient(0,FLOOR-40,0,H);
    fl.addColorStop(0,'#4a2f63');fl.addColorStop(1,'#241631');
    g.fillStyle=fl;g.fillRect(LEFT,FLOOR-20,RIGHT-LEFT,H-FLOOR+20);
    // زجاج
    g.strokeStyle='rgba(200,230,255,.35)';g.lineWidth=4;
    g.strokeRect(LEFT,TOP-40,RIGHT-LEFT,FLOOR-TOP+40);
    g.fillStyle='rgba(160,220,255,.06)';g.fillRect(LEFT,TOP-40,RIGHT-LEFT,FLOOR-TOP+40);
    g.strokeStyle='rgba(255,255,255,.10)';g.lineWidth=6;
    g.beginPath();g.moveTo(LEFT+34,TOP-30);g.lineTo(LEFT+96,FLOOR-20);g.stroke();
    g.strokeStyle='rgba(255,255,255,.05)';g.lineWidth=16;
    g.beginPath();g.moveTo(LEFT+72,TOP-30);g.lineTo(LEFT+132,FLOOR-40);g.stroke();
    // سكة علوية
    g.fillStyle='#7b8a99';g.fillRect(LEFT,TOP-52,RIGHT-LEFT,12);
    g.fillStyle='#a7b6c4';g.fillRect(LEFT,TOP-52,RIGHT-LEFT,4);
    // فتحة الخروج
    g.fillStyle='#141020';g.fillRect(LEFT-58,FLOOR-26,44,64);
    g.strokeStyle=chuteFlash>0?'#8ef0a0':'#6b7a88';g.lineWidth=4;
    g.strokeRect(LEFT-58,FLOOR-26,44,64);
    g.fillStyle='rgba(255,255,255,.5)';g.font='bold 12px system-ui';g.direction='rtl';g.textAlign='center';
    g.fillText('الخروج',LEFT-36,FLOOR-34);
  };

  const drawPrize=(p)=>{
    if(p.gone)return;
    g.save();g.translate(p.x,p.y);
    g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(2,p.r*0.9,p.r*0.9,p.r*0.34,0,0,TAU);g.fill();
    // جسم
    const grd=g.createRadialGradient(-p.r*0.35,-p.r*0.4,p.r*0.15,0,0,p.r);
    grd.addColorStop(0,'#ffffff');grd.addColorStop(.35,p.col[0]);grd.addColorStop(1,p.col[1]);
    g.fillStyle=grd;
    g.beginPath();
    g.arc(0,0,p.r,0,TAU);
    g.fill();
    g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=2;g.stroke();
    // ودان
    g.fillStyle=p.col[1];
    g.beginPath();g.arc(-p.r*0.62,-p.r*0.62,p.r*0.3,0,TAU);g.fill();
    g.beginPath();g.arc(p.r*0.62,-p.r*0.62,p.r*0.3,0,TAU);g.fill();
    // عينين
    g.fillStyle='#241a2b';
    g.beginPath();g.arc(-p.r*0.28,-p.r*0.1,p.r*0.13,0,TAU);g.fill();
    g.beginPath();g.arc(p.r*0.28,-p.r*0.1,p.r*0.13,0,TAU);g.fill();
    // بق
    g.strokeStyle='#241a2b';g.lineWidth=2;
    g.beginPath();g.arc(0,p.r*0.18,p.r*0.26,0.2,Math.PI-0.2);g.stroke();
    g.restore();
  };

  const drawClaw=()=>{
    // كابل
    g.strokeStyle='#8b98a6';g.lineWidth=3;
    g.beginPath();g.moveTo(clawX,TOP-46);g.lineTo(clawX,clawY-26);g.stroke();
    // هيكل
    g.fillStyle='#9aa8b6';g.beginPath();g.arc(clawX,clawY-18,13,0,TAU);g.fill();
    g.fillStyle='#6f7c89';g.fillRect(clawX-9,clawY-12,18,12);
    g.fillStyle='#d9e3ec';g.beginPath();g.arc(clawX-4,clawY-22,4,0,TAU);g.fill();
    // أذرع
    const spread=8+armOpen*22;
    [-1,1].forEach(s=>{
      g.strokeStyle='#dfe8f0';g.lineWidth=10;g.lineCap='round';
      g.beginPath();
      g.moveTo(clawX+s*7,clawY);
      g.quadraticCurveTo(clawX+s*spread,clawY+22,clawX+s*(spread-6),clawY+44);
      g.stroke();
      g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=2.5;
      g.beginPath();
      g.moveTo(clawX+s*7,clawY+2);
      g.quadraticCurveTo(clawX+s*(spread-2),clawY+22,clawX+s*(spread-8),clawY+40);
      g.stroke();
    });
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    g.save();
    if(shake>0)g.translate(rr(-3,3)*shake,rr(-3,3)*shake);
    drawBox();
    // العاب
    for(const p of prizes)drawPrize(p);
    if(grab)drawPrize(grab);
    drawClaw();
    for(const p of sparks){
      g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;
      g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill();g.globalAlpha=1;
    }
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;g.direction='ltr';
      g.font='bold '+p.sz+'px system-ui';g.textAlign='center';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    g.restore();
    if(over){
      g.fillStyle='rgba(10,6,16,.72)';g.fillRect(0,0,W,H);
      g.textAlign='center';g.direction='rtl';
      g.fillStyle='#ffffff';g.font='bold 44px system-ui';g.fillText(score,W/2,300);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('نقطة',W/2,338);
      g.fillStyle='#ffffff';g.font='bold 24px system-ui';g.fillText('خلصت المحاولات',W/2,396);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,W/2,432);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',W/2,492);
    }
  };

  /* ---------- منطق ---------- */
  const drop=()=>{
    if(over){reset();return}
    if(state!=='aim'||tries<=0)return;
    state='down';tries--;msg='الرافعة بتنزل…';armOpen=1;beep(320,.05);upd();
  };

  const closeClaw=()=>{
    // أقرب لعبة
    let bestP=null,bd=1e9;
    for(const p of prizes){
      if(p.gone)continue;
      const d=Math.hypot(p.x-clawX,p.y-(clawY+40));
      if(d<bd){bd=d;bestP=p}
    }
    if(bestP&&bd<bestP.r+26){
      bestP.gone=1;
      grab={x:bestP.x,y:bestP.y,r:bestP.r,col:bestP.col,val:bestP.val,seed:bestP.seed};
      beep(700,.06);
      msg='شالت حاجة!';
    }else{
      beep(200,.08,'square');
      msg='مشالتش حاجة';
    }
    state='up';upd();
  };

  const step=(dt)=>{
    if(!loopOn)return;
    t+=dt;
    for(const p of sparks){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=600*dt;p.life-=dt*1.6}
    sparks=sparks.filter(p=>p.life>0);
    for(const p of pops){p.y-=46*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(shake>0)shake=Math.max(0,shake-dt*3.2);
    if(chuteFlash>0)chuteFlash=Math.max(0,chuteFlash-dt*1.6);
    if(state==='aim'){
      armOpen=Math.min(1,armOpen+dt*2.4);
      if(grab){grab.x=clawX;grab.y=clawY+44}
      return;
    }
    if(state==='down'){
      clawY+=260*dt;
      if(grab){grab.y=clawY+44}
      if(clawY>=FLOOR-90){clawY=FLOOR-90;state='close';closeClaw()}
      return;
    }
    if(state==='close'){armOpen=Math.max(0,armOpen-dt*3);return}
    if(state==='up'){
      armOpen=Math.max(0,armOpen-dt*3);
      clawY-=210*dt;
      if(grab){grab.x=clawX;grab.y=clawY+44}
      if(clawY<=TOP){clawY=TOP;
        if(grab){
          // يتحرك ناحية فتحة الخروج
          state='carry';
        }else{state='aim';msg='جرّب تاني';upd()}
      }
      return;
    }
    if(state==='carry'){
      clawX-=240*dt;
      if(grab){grab.x=clawX;grab.y=clawY+44}
      if(clawX<=LEFT-36){
        clawX=LEFT-36;
        const gv=grab?grab.val:0;
        score+=gv;
        pops.push({x:LEFT-36,y:FLOOR-90,txt:'+'+gv,life:1,col:'#8ef0a0',sz:30});
        for(let i=0;i<12;i++)sparks.push({x:LEFT-36,y:FLOOR-70,vx:rr(-120,120),vy:rr(-220,-60),r:rr(1.6,3.4),life:1,col:'#ffd166'});
        beep(980,.08);chuteFlash=1;
        grab=null;state='aim';msg='جرّب تاني';
        if(tries<=0){over=true;
          if(score>best){best=score;store.set('clawbest',best);newBest=true}}
        if(!prizes.some(p=>!p.gone))mkPrizes();
        upd();
      }
      return;
    }
  };

  const pos=e=>{const r2=cv.getBoundingClientRect();return [(e.clientX-r2.left)*W/r2.width,(e.clientY-r2.top)*H/r2.height]};
  let dragging=false;
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    if(state!=='aim')return;
    const p=pos(e);
    if(Math.abs(p[1]-(TOP-40))<130||true){dragging=true;clawX=Math.max(LEFT+16,Math.min(RIGHT-16,p[0]))}
  });
  cv.addEventListener('pointermove',e=>{
    if(!dragging||state!=='aim')return;
    const p=pos(e);
    clawX=Math.max(LEFT+16,Math.min(RIGHT-16,p[0]));
  });
  cv.addEventListener('pointerup',()=>{dragging=false});
  cv.addEventListener('pointercancel',()=>{dragging=false});
  const goBtn=$('#clgo',el);
  if(goBtn)goBtn.addEventListener('click',()=>drop());

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__cw={state:()=>state,score:()=>score,tries:()=>tries,over:()=>over,best:()=>best,
    clawX:()=>clawX,clawY:()=>clawY,grab:()=>!!grab,prizes:()=>prizes.map(p=>({x:p.x,y:p.y,r:p.r,val:p.val,gone:p.gone})),
    moveTo:x=>{if(state==='aim')clawX=Math.max(LEFT+16,Math.min(RIGHT-16,x))},
    drop,reset,render:draw,
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},on:()=>{loopOn=true;clock=Date.now()}};
});
