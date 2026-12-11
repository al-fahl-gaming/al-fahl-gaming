/* ===== البلي ===== */
add('marbles','البلي','⚪','ألعاب مهارة','اسحب وارمي الكورة الزجاج بتاعتك عشان تطلّع أكبر عدد بلي بره الدايرة — الذهبي بيسوى ٣',el=>{
  const W=640,H=660,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const CX=320,CY=320,RING=170,MR=19,SHOOTY=H-70;
  let best=store.get('mbbest',0)||0;
  let state='aim',targets=[],mine={x:CX,y:SHOOTY,vx:0,vy:0,r:MR},score=0,shots=8,
      aim=null,parts=[],pops=[],bestNow=0,newBest=false,clock=Date.now(),loopOn=true,
      out=[],shake=0,round=1;
  const COLS=['#ff7ab6','#7ae0ff','#9dff8a','#ffa07a','#c9a0ff','#7ce8c8','#8ec9ff','#ff8a65'];

  const mkTargets=()=>{
    targets=[];
    let tries=0;
    while(targets.length<8&&tries<400){
      tries++;
      const a=rr(0,TAU),d=rr(0,RING-38);
      const x=CX+Math.cos(a)*d,y=CY+Math.sin(a)*d;
      if(targets.every(t=>Math.hypot(t.x-x,t.y-y)>MR*2.3))
        targets.push({x,y,vx:0,vy:0,r:MR,col:COLS[targets.length%COLS.length],
          gold:targets.length===7,seed:rr(0,6.2)});
    }
  };

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>النقط <b class="gold" id="mbs" style="font-size:19px">0</b></span>
    <span>الرميات <b id="mbr" style="font-size:19px">8</b></span>
    <span>بره <b class="gold" id="mbo" style="font-size:19px">0</b></span></div>
  <div class="row"><canvas id="mbcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#d9b98a;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="mbh">اسحب من الكورة الزجاج بتاعتك وارمى</div>`;
  const cv=$('#mbcv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#mbs',el);if(a)a.textContent=score;
    const b=$('#mbr',el);if(b)b.textContent=shots;
    const c=$('#mbo',el);if(c)c.textContent=out.length;
    const h=$('#mbh',el);if(h)h.textContent=state==='over'?'خلصت الرميات — دوس تاني':
      state==='roll'?'ماشية…':'اسحب من الكورة الزجاج بتاعتك وارمى'};

  const reset=()=>{mkTargets();mine={x:CX,y:SHOOTY,vx:0,vy:0,r:MR};score=0;shots=8;state='aim';
    aim=null;parts=[];pops=[];out=[];newBest=false;shake=0;round=1;upd()};

  const drawMarble=(m)=>{
    const r=m.r;
    g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(m.x+2,m.y+r*0.85,r*0.95,r*0.42,0,0,TAU);g.fill();
    const gr=g.createRadialGradient(m.x-r*0.35,m.y-r*0.4,r*0.15,m.x,m.y,r);
    gr.addColorStop(0,'#ffffff');
    gr.addColorStop(.35,m.gold?'#ffe9a8':m.col);
    gr.addColorStop(1,m.gold?'#b8860b':'#2a2438');
    g.fillStyle=gr;g.beginPath();g.arc(m.x,m.y,r,0,TAU);g.fill();
    // سوير داخلي
    g.save();g.beginPath();g.arc(m.x,m.y,r*0.92,0,TAU);g.clip();
    g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=r*0.30;
    g.beginPath();g.arc(m.x+r*0.3,m.y+r*0.2,r*0.62,m.seed,m.seed+1.5);g.stroke();
    g.restore();
    g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(m.x-r*0.35,m.y-r*0.4,r*0.26,0,TAU);g.fill();
    g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=1.4;g.beginPath();g.arc(m.x,m.y,r,0,TAU);g.stroke();
    if(m.gold){
      g.strokeStyle='rgba(255,246,200,.9)';g.lineWidth=2;
      g.beginPath();g.arc(m.x,m.y,r*0.62,0,TAU);g.stroke();
      g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=2;g.lineCap='round';
      g.beginPath();g.moveTo(m.x+r*0.9,m.y);g.lineTo(m.x+r*1.5,m.y);g.stroke();
      g.beginPath();g.moveTo(m.x,m.y-r*0.9);g.lineTo(m.x,m.y-r*1.5);g.stroke();
      g.beginPath();g.moveTo(m.x-r*0.9,m.y);g.lineTo(m.x-r*1.4,m.y);g.stroke();
      g.beginPath();g.moveTo(m.x,m.y+r*0.9);g.lineTo(m.x,m.y+r*1.4);g.stroke();
    }
  };

  const draw=()=>{
    g.save();
    if(shake>0)g.translate(rr(-4,4)*shake,rr(-4,4)*shake);
    // رمل
    const sand=g.createLinearGradient(0,0,0,H);
    sand.addColorStop(0,'#e8cda2');sand.addColorStop(.5,'#d9b98a');sand.addColorStop(1,'#c2a071');
    g.fillStyle=sand;g.fillRect(-8,-8,W+16,H+16);
    for(let i=0;i<260;i++){
      const x=(i*137)%W,y=(i*271)%H;
      g.fillStyle=i%3?'rgba(255,255,255,.10)':'rgba(120,90,50,.10)';
      g.beginPath();g.arc(x,y,1.6,0,TAU);g.fill();
    }
    // دايرة الطباشير
    g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=7;
    g.beginPath();g.arc(CX,CY,RING,0,TAU);g.stroke();
    g.strokeStyle='rgba(120,90,50,.25)';g.lineWidth=2;
    g.beginPath();g.arc(CX,CY,RING+5,0,TAU);g.stroke();
    // خط الرمي
    g.strokeStyle='rgba(120,90,50,.35)';g.lineWidth=3;g.setLineDash([10,9]);
    g.beginPath();g.moveTo(40,SHOOTY);g.lineTo(W-40,SHOOTY);g.stroke();g.setLineDash([]);

    for(const t of targets)drawMarble(t);
    if(state!=='over')drawMarble({...mine,col:'#e8f6ff',r:MR,seed:1.2,gold:false});

    // تصويب
    if(aim&&state==='aim'){
      const dx=mine.x-aim.x,dy=mine.y-aim.y;
      const len=Math.min(190,Math.hypot(dx,dy));
      const ang=Math.atan2(dy,dx);
      g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=4;g.setLineDash([9,8]);
      g.beginPath();g.moveTo(mine.x,mine.y);
      g.lineTo(mine.x+Math.cos(ang)*len,mine.y+Math.sin(ang)*len);g.stroke();g.setLineDash([]);
      g.fillStyle='rgba(255,255,255,.85)';g.beginPath();
      g.arc(mine.x+Math.cos(ang)*len,mine.y+Math.sin(ang)*len,7,0,TAU);g.fill();
      // قوة
      const pw=Math.min(1,Math.hypot(dx,dy)/190);
      g.fillStyle='rgba(0,0,0,.28)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-90,H-40,180,14,7);else g.rect(W/2-90,H-40,180,14);
      g.fill();
      g.fillStyle=pw>0.8?'#ff8a65':pw>0.5?'#ffd166':'#8ef0a8';
      g.beginPath();
      if(g.roundRect)g.roundRect(W/2-90,H-40,180*pw,14,7);else g.rect(W/2-90,H-40,180*pw,14);
      g.fill();
    }

    for(const p of parts){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;
      g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()}
    g.globalAlpha=1;
    for(const p of pops){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.font='bold '+p.sz+'px system-ui,-apple-system,sans-serif';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1}
    g.globalAlpha=1;
    g.restore();

    if(state==='over'){
      g.fillStyle='rgba(30,18,10,.72)';g.fillRect(0,0,W,H);
      g.fillStyle='rgba(48,32,20,.97)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-186,H/2-166,372,332,26);else g.rect(W/2-186,H/2-166,372,332);
      g.fill();
      g.strokeStyle='rgba(255,209,102,.4)';g.lineWidth=2;g.stroke();
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#fff';g.font='bold 30px system-ui,-apple-system,sans-serif';g.fillText('خلصت الرميات',W/2,H/2-112);
      g.fillStyle='#ffd166';g.font='bold 50px system-ui,-apple-system,sans-serif';g.fillText(score+' نقطة',W/2,H/2-46);
      g.fillStyle='#e8dcc8';g.font='bold 20px system-ui,-apple-system,sans-serif';
      g.fillText('طلّعت '+out.length+' بلي بره الدايرة',W/2,H/2+2);
      g.fillStyle=newBest?'#8ef0a8':'#e8dcc8';
      g.fillText(newBest?'أحسن نتيجة ليك':'الأفضل '+Math.max(best,score),W/2,H/2+38);
      const tw=g.measureText('تاني').width+58;
      g.fillStyle='rgba(255,255,255,.94)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+74,tw,52,26);else g.rect(W/2-tw/2,H/2+74,tw,52);
      g.fill();
      g.fillStyle='#2b1d10';g.font='bold 28px system-ui,-apple-system,sans-serif';g.fillText('تاني',W/2,H/2+101);
    }
  };

  /* ---------- المنطق ---------- */
  const shoot=(vx,vy)=>{
    if(state!=='aim'||shots<=0)return;
    mine.vx=vx;mine.vy=vy;state='roll';shots--;
    beep(300,.05);upd();
  };

  const settle=()=>{
    // اخرج اللي بره الدايرة
    for(const t of targets.slice()){
      const d=Math.hypot(t.x-CX,t.y-CY);
      if(d>RING+t.r*0.2){
        targets=targets.filter(x=>x!==t);
        const pts=t.gold?3:1;
        score+=pts;out.push(t);
        pops.push({x:t.x,y:t.y-24,txt:'+'+pts,life:1,col:t.gold?'#ffd166':'#ffffff',sz:26});
        for(let i=0;i<10;i++)parts.push({x:t.x,y:t.y,vx:rr(-3,3),vy:rr(-3.4,-.4),r:rr(2,4),life:1,col:t.col});
        beep(t.gold?900:700,.06);
      }
    }
    if(!targets.length){
      mkTargets();round++;
      pops.push({x:CX,y:CY,txt:'دايرة جديدة',life:1,col:'#ffffff',sz:28});
      beep(880,.08);
    }
    const dm=Math.hypot(mine.x-CX,mine.y-CY);
    if(dm>RING+MR){state='aim';mine={x:CX,y:SHOOTY,vx:0,vy:0,r:MR};beep(200,.06)}
    else{mine.vx=0;mine.vy=0;state='aim';mine.x=CX;mine.y=SHOOTY}
    if(shots<=0){state='over';
      if(score>best){best=score;store.set('mbbest',best);newBest=true}}
    upd();
  };

  const step=(dt)=>{
    if(!loopOn)return;
    for(const p of parts){p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=0.2*dt*60;p.life-=dt*1.3}
    parts=parts.filter(p=>p.life>0);
    for(const p of pops){p.y-=32*dt;p.life-=dt*1.15}
    pops=pops.filter(p=>p.life>0);
    if(shake>0)shake=Math.max(0,shake-dt*4);
    if(state!=='roll')return;

    const all=[mine,...targets];
    for(const m of all){
      m.x+=m.vx*dt*60;m.y+=m.vy*dt*60;
      const f=Math.pow(0.985,dt*60);m.vx*=f;m.vy*=f;
      if(Math.hypot(m.vx,m.vy)<0.16){m.vx=0;m.vy=0}
    }
    // تصادمات
    for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){
      const a=all[i],b=all[j];
      let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
      const md=a.r+b.r;
      if(d<md&&d>0.001){
        const nx=dx/d,ny=dy/d,ov=(md-d);
        a.x-=nx*ov/2;a.y-=ny*ov/2;b.x+=nx*ov/2;b.y+=ny*ov/2;
        const p=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;
        if(p>0){
          a.vx-=p*nx*0.96;a.vy-=p*ny*0.96;
          b.vx+=p*nx*0.96;b.vy+=p*ny*0.96;
          if(Math.hypot(p*nx,p*ny)>1.6)beep(520,.03);
        }
      }
    }
    // حواف
    for(const m of all){
      if(m.x<MR){m.x=MR;m.vx=Math.abs(m.vx)*0.7}
      if(m.x>W-MR){m.x=W-MR;m.vx=-Math.abs(m.vx)*0.7}
      if(m.y<MR){m.y=MR;m.vy=Math.abs(m.vy)*0.7}
      if(m.y>H-MR){m.y=H-MR;m.vy=-Math.abs(m.vy)*0.7}
    }
    const moving=all.some(m=>m.vx!==0||m.vy!==0);
    if(!moving)settle();
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='over'){reset();return}
    if(state!=='aim')return;
    aim={x:pos(e)[0],y:pos(e)[1]};
  });
  cv.addEventListener('pointermove',e=>{
    if(state!=='aim'||!aim)return;
    aim={x:pos(e)[0],y:pos(e)[1]};
  });
  const release=()=>{
    if(state!=='aim'||!aim)return;
    const dx=mine.x-aim.x,dy=mine.y-aim.y;
    const len=Math.hypot(dx,dy);
    aim=null;
    if(len<14){upd();return}
    const pw=Math.min(190,len)/190;
    const sp=3.2+11*pw;
    shoot(Math.cos(Math.atan2(dy,dx))*sp,Math.sin(Math.atan2(dy,dx))*sp);
  };
  cv.addEventListener('pointerup',release);
  cv.addEventListener('pointercancel',()=>{aim=null});

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__mb={state:()=>state,score:()=>score,shots:()=>shots,out:()=>out.length,best:()=>best,
    mine:()=>({x:mine.x,y:mine.y,vx:mine.vx,vy:mine.vy}),
    targets:()=>targets.map(t=>({x:t.x,y:t.y,r:t.r,gold:!!t.gold})),
    aimAt:(x,y)=>{aim={x,y}},release,shoot,
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    reset,render:draw,off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()}};
});
