/* ===== الألعاب النارية ===== */
add('fireworks','الألعاب النارية','🎆','ألعاب سرعة','دوس عشان تطلق الصاروخ، وبعدين دوس تاني لما يبقى جوه الشريط الدهبي — كل ما تظبط أكتر النقط والكومبو يكبروا',el=>{
  const W=640,H=720,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('fwbest',0)||0;
  let state='ready',rocket=null,parts=[],pops=[],bursts=[],bandY=300,wait=0,
      score=0,combo=0,bestCombo=0,perfects=0,shots=0,timeLeft=60,lastBest=0,
      clock=Date.now(),loopOn=true,newBest=false,flash=0,shake=0,cityY=H-118;
  const COLS=['#ffd166','#ff7ab6','#7ae0ff','#9dff8a','#ffa07a','#c9a0ff'];

  // نجوم ومدينة ثابتة
  const stars=[];
  for(let i=0;i<90;i++)stars.push({x:rr(W),y:rr(cityY-40),r:rr(0.8,2.1),a:rr(.25,.9),p:rr(0,6.2)});
  const city=[];
  (function(){let x=-10;
    while(x<W+10){const w=rr(34,74),h=rr(48,150);
      city.push({x,w,h,win:[]});
      const b=city[city.length-1];
      for(let wy=cityY-h+14;wy<cityY-10;wy+=16)
        for(let wx=x+7;wx<x+w-9;wx+=14)
          if(Math.random()<0.55)b.win.push({x:wx,y:wy,c:Math.random()<0.5?'#ffd88a':'#8ec9ff'});
      x+=w+rr(3,10);}
  })();

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>النقط <b class="gold" id="fws" style="font-size:19px">0</b></span>
    <span>الكومبو <b id="fwc" style="font-size:19px">0</b></span>
    <span>الوقت <b class="gold" id="fwt" style="font-size:19px">60</b></span></div>
  <div class="row"><canvas id="fwcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0b0b26;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="fwh">دوس في السما عشان تطلق الصاروخ</div>`;

  const cv=$('#fwcv',el),g=cv.getContext('2d');
  const upd=()=>{
    const a=$('#fws',el);if(a)a.textContent=score;
    const b=$('#fwc',el);if(b)b.textContent=combo;
    const c=$('#fwt',el);if(c)c.textContent=Math.max(0,Math.ceil(timeLeft));
    const h=$('#fwh',el);
    if(h)h.textContent=state==='over'?'خلص الوقت — دوس عشان تلعب تاني':
      state==='rise'?'دوس دلوقتي لما الصاروخ يبقى جوه الشريط الدهبي':
      state==='burst'?'':'دوس في السما عشان تطلق الصاروخ';
  };

  const newBand=()=>{bandY=rr(140,cityY-170)};

  const reset=()=>{state='ready';rocket=null;parts=[];pops=[];bursts=[];score=0;combo=0;bestCombo=0;
    perfects=0;shots=0;timeLeft=60;newBest=false;flash=0;shake=0;wait=0;lastBest=best;newBand();upd()};

  const boom=(y,q)=>{
    const n=q==='perfect'?78:q==='ok'?48:16;
    const cols=q==='perfect'?['#fff8dc','#ffd166','#ffffff','#ffe9a8']
              :q==='ok'?COLS:[COLS[Math.floor(rr(COLS.length))]];
    const bx=rocket?rocket.x:W/2;
    bursts.push({x:bx,y,max:q==='perfect'?118:q==='ok'?88:44,life:1,dec:q==='perfect'?.95:.85,
      col:q==='perfect'?'#ffd166':q==='ok'?'#8ec9ff':'#8899aa'});
    for(let i=0;i<n;i++){
      const a=i*TAU/n+rr(-.06,.06);
      const sp=q==='perfect'?rr(2.6,6.4):q==='ok'?rr(2,4.8):rr(1,2.2);
      parts.push({x:bx,y,px:bx,py:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,
        r:q==='perfect'?rr(2.4,4.8):q==='ok'?rr(2,4):rr(1.6,2.8),
        life:1,dec:rr(.5,.7),col:cols[i%cols.length],tw:rr(0,6.2)});
    }
    if(q!=='miss')for(let i=0;i<8;i++){
      const a=rr(0,TAU);
      parts.push({x:bx,y,px:bx,py:y,vx:Math.cos(a)*rr(.8,2),vy:Math.sin(a)*rr(.8,2),
        r:rr(3.2,5.2),life:1,dec:rr(.3,.45),col:'#ffffff',tw:rr(0,6.2)});
    }
    if(q==='perfect'){flash=1;shake=1}
  };

  const launch=(x)=>{
    if(state!=='ready')return;
    shots++;state='rise';
    rocket={x:Math.max(26,Math.min(W-26,x)),y:cityY-6,vy:-430,tr:[]};
    beep(520,.05);upd();
  };

  const burst=()=>{
    if(state!=='rise'||!rocket)return;
    const d=Math.abs(rocket.y-bandY);
    let q='miss';
    if(d<=30)q='perfect';else if(d<=68)q='ok';
    if(q==='perfect'){
      combo++;bestCombo=Math.max(bestCombo,combo);perfects++;
      const gain=10*Math.min(5,combo);score+=gain;
      pops.push({x:rocket.x,y:Math.max(46,rocket.y-86),txt:combo>1?'مثالي ×'+combo:'مثالي',life:1,col:'#fff3c9',sz:30});
      pops.push({x:rocket.x,y:Math.min(cityY-30,rocket.y+92),txt:'+'+gain,life:1,col:'#ffd166',sz:22});
      beep(880,.07);
    }else if(q==='ok'){
      score+=4;combo=0;
      pops.push({x:rocket.x,y:Math.max(46,rocket.y-80),txt:'قريب',life:1,col:'#8ef0a8',sz:26});
      pops.push({x:rocket.x,y:Math.min(cityY-30,rocket.y+86),txt:'+4',life:1,col:'#ffd166',sz:20});
      beep(620,.06);
    }else{
      combo=0;
      pops.push({x:rocket.x,y:Math.max(46,rocket.y-80),txt:'بره الشريط',life:1,col:'#ff8a65',sz:24});
      beep(180,.09);
    }
    boom(rocket.y,q);
    rocket=null;state='burst';wait=.55;upd();
  };

  const endRound=()=>{
    if(state==='over')return;
    state='over';
    if(score>best){best=score;store.set('fwbest',best);newBest=true}
    upd();
  };

  /* ---------- الرسم ---------- */
  const draw=()=>{
    g.save();
    if(shake>0){g.translate(rr(-4,4)*shake,rr(-4,4)*shake)}
    const sky=g.createLinearGradient(0,0,0,cityY);
    sky.addColorStop(0,'#070720');sky.addColorStop(.55,'#1a1040');sky.addColorStop(1,'#331640');
    g.fillStyle=sky;g.fillRect(-8,-8,W+16,cityY+16);
    // نجوم
    const tt=Date.now()/900;
    for(const s of stars){g.globalAlpha=s.a*(0.55+0.45*Math.sin(tt+s.p));g.fillStyle='#fff';
      g.beginPath();g.arc(s.x,s.y,s.r,0,TAU);g.fill()}
    g.globalAlpha=1;
    // قمر
    g.fillStyle='rgba(255,250,220,.10)';g.beginPath();g.arc(96,96,62,0,TAU);g.fill();
    g.fillStyle='#fdf6d8';g.beginPath();g.arc(96,96,30,0,TAU);g.fill();
    g.fillStyle='rgba(230,220,180,.55)';g.beginPath();g.arc(86,88,7,0,TAU);g.fill();
    g.beginPath();g.arc(108,104,5,0,TAU);g.fill();

    // الشريط الدهبي
    if(state!=='over'){
      const bh=68;
      const grd=g.createLinearGradient(0,bandY-bh/2,0,bandY+bh/2);
      grd.addColorStop(0,'rgba(255,209,102,0)');grd.addColorStop(.5,'rgba(255,209,102,.20)');grd.addColorStop(1,'rgba(255,209,102,0)');
      g.fillStyle=grd;g.fillRect(0,bandY-bh/2,W,bh);
      g.strokeStyle='rgba(255,209,102,.85)';g.lineWidth=2;g.setLineDash([12,10]);
      g.beginPath();g.moveTo(0,bandY);g.lineTo(W,bandY);g.stroke();g.setLineDash([]);
      g.strokeStyle='rgba(255,209,102,.35)';g.lineWidth=1;
      g.beginPath();g.moveTo(0,bandY-bh/2);g.lineTo(W,bandY-bh/2);g.stroke();
      g.beginPath();g.moveTo(0,bandY+bh/2);g.lineTo(W,bandY+bh/2);g.stroke();
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='rgba(255,209,102,.75)';g.font='bold 13px system-ui,-apple-system,sans-serif';
      g.fillText('الشريط',W-42,bandY-bh/2-14);
    }

    // المدينة
    g.fillStyle='#0a0a1c';g.fillRect(0,cityY,W,H-cityY);
    for(const b of city){
      g.fillStyle='#12122c';g.fillRect(b.x,cityY-b.h,b.w,b.h);
      g.fillStyle='rgba(255,255,255,.05)';g.fillRect(b.x,cityY-b.h,b.w,2);
      for(const w of b.win){g.fillStyle=w.c;g.globalAlpha=.75;g.fillRect(w.x,w.y,5,7);g.globalAlpha=1}
    }
    // ميه
    const wt=g.createLinearGradient(0,cityY,0,H);
    wt.addColorStop(0,'#0d0d24');wt.addColorStop(1,'#05050f');
    g.fillStyle=wt;g.fillRect(0,cityY,W,H-cityY);
    g.strokeStyle='rgba(140,180,255,.10)';g.lineWidth=2;
    for(let i=0;i<7;i++){const y=cityY+16+i*13;g.beginPath();
      g.moveTo(0,y);for(let x=0;x<=W;x+=32)g.lineTo(x,y+Math.sin(x/48+tt*2+i)*2.2);g.stroke()}

    // الصاروخ
    if(rocket){
      rocket.tr.push({x:rocket.x,y:rocket.y});
      if(rocket.tr.length>16)rocket.tr.shift();
      for(let i=0;i<rocket.tr.length;i++){
        const t=rocket.tr[i],a=i/rocket.tr.length;
        g.globalAlpha=a*.85;g.fillStyle=i%2?'#ffd166':'#ff8a3c';
        g.beginPath();g.arc(t.x+rr(-1.5,1.5),t.y+rr(-1,3),3.2*a+0.8,0,TAU);g.fill();
      }
      g.globalAlpha=1;
      g.fillStyle='#fff3c9';g.beginPath();g.arc(rocket.x,rocket.y,6,0,TAU);g.fill();
      g.fillStyle='rgba(255,209,102,.45)';g.beginPath();g.arc(rocket.x,rocket.y,13,0,TAU);g.fill();
    }

    // الجزيئات
    for(const b of bursts){
      const rad=b.max*(1-b.life*0.5);
      const gr=g.createRadialGradient(b.x,b.y,0,b.x,b.y,Math.max(1,rad));
      gr.addColorStop(0,'rgba(255,255,255,'+(0.30*b.life)+')');
      gr.addColorStop(.45,'rgba(255,209,102,'+(0.16*b.life)+')');
      gr.addColorStop(1,'rgba(255,209,102,0)');
      g.fillStyle=gr;g.beginPath();g.arc(b.x,b.y,Math.max(1,rad),0,TAU);g.fill();
      g.strokeStyle=b.col;g.globalAlpha=0.5*b.life;g.lineWidth=2.4;
      g.beginPath();g.arc(b.x,b.y,Math.max(1,rad*0.82),0,TAU);g.stroke();g.globalAlpha=1;
    }
    for(const p of parts){
      const al=Math.max(0,Math.min(1,p.life*1.5))*(0.75+0.25*Math.sin(p.tw+Date.now()/70));
      g.globalAlpha=al;g.strokeStyle=p.col;g.lineWidth=Math.max(1.4,p.r*0.85);g.lineCap='round';
      g.beginPath();g.moveTo(p.px,p.py);g.lineTo(p.x,p.y);g.stroke();
      g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,Math.max(0.8,p.r*0.62),0,TAU);g.fill();
    }
    g.globalAlpha=1;
    for(const p of pops){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.font='bold '+p.sz+'px system-ui,-apple-system,sans-serif';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1}
    g.globalAlpha=1;
    if(flash>0){g.fillStyle='rgba(255,255,255,'+(flash*.18)+')';g.fillRect(0,0,W,H)}
    g.restore();

    // وقت
    if(state!=='over'){
      const bw=W-56,bx=28,by=26;
      g.fillStyle='rgba(0,0,0,.45)';g.beginPath();
      if(g.roundRect)g.roundRect(bx,by,bw,12,6);else g.rect(bx,by,bw,12);g.fill();
      const p=Math.max(0,Math.min(1,timeLeft/60));
      g.fillStyle=p>.3?'#8ef0a8':'#ff8a65';g.beginPath();
      if(g.roundRect)g.roundRect(bx,by,bw*p,12,6);else g.rect(bx,by,bw*p,12);g.fill();
    }

    if(state==='over'){
      g.fillStyle='rgba(6,8,20,.76)';g.fillRect(0,0,W,H);
      g.fillStyle='rgba(24,20,44,.97)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-186,H/2-166,372,332,26);else g.rect(W/2-186,H/2-166,372,332);
      g.fill();
      g.strokeStyle='rgba(255,209,102,.35)';g.lineWidth=2;g.stroke();
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#fff';g.font='bold 30px system-ui,-apple-system,sans-serif';g.fillText('خلص العرض',W/2,H/2-112);
      g.fillStyle='#ffd166';g.font='bold 52px system-ui,-apple-system,sans-serif';g.fillText(score+' نقطة',W/2,H/2-46);
      g.fillStyle='#cfd8e6';g.font='bold 20px system-ui,-apple-system,sans-serif';
      g.fillText('مثالي '+perfects+' · أحسن كومبو '+bestCombo,W/2,H/2+2);
      g.fillStyle=newBest?'#8ef0a8':'#cfd8e6';
      g.fillText(newBest?'أحسن نتيجة ليك':'الأفضل '+Math.max(best,score),W/2,H/2+38);
      const tw=g.measureText('تاني').width+58;
      g.fillStyle='rgba(255,255,255,.94)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+74,tw,52,26);else g.rect(W/2-tw/2,H/2+74,tw,52);
      g.fill();
      g.fillStyle='#1a1030';g.font='bold 28px system-ui,-apple-system,sans-serif';g.fillText('تاني',W/2,H/2+101);
    }
  };

  /* ---------- الحركة ---------- */
  const step=(dt)=>{
    if(!loopOn)return;
    for(const p of parts){p.px=p.x;p.py=p.y;p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=0.08*dt*60;
      p.vx*=Math.pow(.945,dt*60);p.vy*=Math.pow(.945,dt*60);p.life-=p.dec*dt}
    parts=parts.filter(p=>p.life>0);
    for(const b of bursts)b.life-=b.dec*dt;
    bursts=bursts.filter(b=>b.life>0);
    for(const p of pops){p.y-=30*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(flash>0)flash=Math.max(0,flash-dt*3);
    if(shake>0)shake=Math.max(0,shake-dt*4);
    if(state!=='over'){
      timeLeft-=dt;
      if(timeLeft<=0){timeLeft=0;endRound();return}
      if(state==='rise'&&rocket){
        rocket.y+=rocket.vy*dt;
        if(rocket.y<-30){rocket=null;state='burst';wait=.4;combo=0;
          pops.push({x:W/2,y:80,txt:'الصاروخ طلع بره',life:1,col:'#ff8a65',sz:22});upd()}
      }
      if(state==='burst'){wait-=dt;if(wait<=0){newBand();state='ready';upd()}}
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='over'){reset();return}
    if(state==='ready'){launch(pos(e)[0]);return}
    if(state==='rise'){burst()}
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__fw={state:()=>state,band:()=>bandY,y:()=>rocket?rocket.y:null,score:()=>score,combo:()=>combo,parts:()=>parts.length,p0:()=>parts[0]?{x:Math.round(parts[0].x),y:Math.round(parts[0].y),r:Math.round(parts[0].r*10)/10,l:Math.round(parts[0].life*100)/100}:null,
    perfects:()=>perfects,best:()=>best,time:()=>timeLeft,launch,burst,
    setBand:(v)=>{bandY=v},setTime:(v)=>{timeLeft=v},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    reset,render:draw,off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()}};
});
