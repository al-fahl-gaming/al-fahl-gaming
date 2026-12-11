/* ===== زيّن الكيك ===== */
add('cakedecor','زيّن الكيك','🎂','ألعاب مهارة','حرّك صباعك على الخط المنقّط وزيّن الكيك بالكريمة — امشي على الخط بالظبط لحد آخر لفة',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const pl=(n,one,two,many)=>{if(n===0)return many;const m=n%100;if(n===1)return one;if(n===2)return two;if(m>=3&&m<=10)return many;return one};
  const CX=320,CY=336,CAKE=252;
  let best=store.get('ckbest',0)||0;
  let score=0,left=60,started=false,over=false,level=1,
      pts=[],cum=[],total=0,prog=0,tol=22,loops=2,
      pressing=false,px=CX,py=CY,pops=[],flash=0,flashCol='#8ef0a0',
      msg='ابدأ من النقطة الخضرا وامشي على الخط',clock=Date.now(),loopOn=true,newBest=false,done=0,off=false;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>الكيكات <b class="gold" id="cks" style="font-size:19px">0</b></span>
    <span>الوقت <b id="ckt" style="font-size:19px">60</b></span>
    <span>المرحلة <b class="gold" id="ckl" style="font-size:19px">1</b></span></div>
  <div class="row"><canvas id="ckcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#241a2e;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="ckh">ابدأ من النقطة الخضرا</div>
  <div style="max-width:400px;margin:8px auto 0;background:rgba(255,255,255,.09);border-radius:8px;padding:4px;box-sizing:border-box"><div id="ckbf" style="height:9px;border-radius:6px;background:linear-gradient(90deg,#e78ba8,#ffc2d6);width:0%"></div></div>
  <div id="ckend" class="panel pop" hidden style="max-width:400px;margin:10px auto 0;text-align:center">
    <div id="cksc" class="big good"></div>
    <div id="cklv" class="muted" style="margin-top:2px"></div>
    <div id="ckrec" class="muted" style="margin-top:4px"></div>
    <div class="row" style="gap:8px;margin-top:10px">
      <button class="btn" id="ckagain" style="flex:1 1 0;white-space:nowrap">العب تاني</button>
      <button class="btn alt" id="ckshare" style="flex:1 1 0;white-space:nowrap">شارك نتيجتك</button></div>
  </div>`;
  const cv=$('#ckcv',el),g=cv.getContext('2d');
  let lastSec=-1;
  const pct=()=>pts.length>1?Math.round(100*prog/(pts.length-1)):0;
  const barUpd=()=>{const f=$('#ckbf');if(f)f.style.width=Math.max(0,Math.min(100,pct()))+'%';
    const s2=Math.max(0,Math.ceil(left));
    if(s2!==lastSec){lastSec=s2;const b=$('#ckt');if(b)b.textContent=s2}};
  const cakeLine=()=>`زيّنت ${score} ${pl(score,'كيكة','كيكتين','كيكات')}`;
  const scoreLine=()=>cakeLine()+' ووصلت مرحلة '+level;
  const upd=()=>{const a=$('#cks',el);if(a)a.textContent=score;
    const c=$('#ckl',el);if(c)c.textContent=level;
    const d=$('#ckh',el);if(d)d.textContent=over?'خلص الوقت':msg;
    barUpd();
    const card=$('#ckend');
    if(card){
      if(over){const wasHidden=card.hidden;card.hidden=false;
        const sc=$('#cksc');if(sc)sc.textContent=cakeLine();
        const lv=$('#cklv');if(lv)lv.textContent='وصلت مرحلة '+level;
        const rc=$('#ckrec');if(rc)rc.textContent=(newBest?'رقم جديد: '+best+' '+pl(best,'كيكة','كيكتين','كيكات'):'أحسن نتيجة: '+best+' '+pl(best,'كيكة','كيكتين','كيكات'));
        if(wasHidden)try{card.scrollIntoView({block:'center'})}catch(e){}
      } else card.hidden=true;
    }
  };

  const mkPath=()=>{
    const r0=44,r1=CAKE-26,n=Math.round(loops*360*1.4);
    pts=[];cum=[];total=0;
    for(let i=0;i<=n;i++){
      const f=i/n,th=f*loops*TAU,r=r0+(r1-r0)*f;
      pts.push([CX+Math.cos(th-1.57)*r,CY+Math.sin(th-1.57)*r]);
    }
    for(let i=0;i<pts.length;i++){
      if(i){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);total+=d}
      cum.push(total);
    }
    prog=0;pressing=false;px=CX;py=CY;off=false;
    msg='ابدأ من النقطة الخضرا وامشي على الخط';
    upd();
  };
  const reset=()=>{score=0;left=60;started=false;over=false;level=1;loops=2;tol=22;done=0;flash=0;newBest=false;pops=[];off=false;lastSec=-1;
    const card=$('#ckend');if(card)card.hidden=true;
    mkPath()};

  const nearest=(x,y,from)=>{
    let bi=-1,bd=1e9;
    const end=Math.min(pts.length-1,from+90);
    for(let i=from;i<=end;i++){
      const d=Math.hypot(pts[i][0]-x,pts[i][1]-y);
      if(d<bd){bd=d;bi=i}
    }
    return [bi,bd];
  };

  const touch=(x,y)=>{
    if(over)return;
    if(!started){
      // لازم يبدأ من أول نقطة
      const d0=Math.hypot(pts[0][0]-x,pts[0][1]-y);
      if(d0>tol+6){msg='ابدأ من النقطة الخضرا';upd();return}
      started=true;msg='كمّل على الخط';off=false;
    }
    px=x;py=y;
    const [i,d]=nearest(x,y,prog);
    if(d>tol){
      off=true;msg='رجّع صباعك على الخط';
      upd();return;
    }
    off=false;
    if(i>=0&&i>prog)prog=i;
    const p=pct();
    if(prog>=pts.length-1-2){
      score++;done++;flash=1;flashCol='#8ef0a0';
      pops.push({x:CX,y:CY-10,txt:'+1',life:1,col:'#8ef0a0',sz:40});
      if(done%3===0){level++;loops=Math.min(5,loops+1);tol=Math.max(14,tol-2)}
      msg='تحفة! كيكة جديدة';
      mkPath();
      return;
    }
    msg='مشيت '+p+'% من الخط';
    upd();
  };

  const step=dt=>{
    if(!loopOn)return;
    if(started&&!over){
      left-=dt;
      if(left<=0){left=0;over=true;pressing=false;off=false;
        if(score>best){best=score;store.set('ckbest',best);newBest=true}
        upd()}
    }
    for(const p of pops){p.y-=46*dt;p.life-=dt*1.2}
    pops=pops.filter(p=>p.life>0);
    if(flash>0)flash=Math.max(0,flash-dt*2.2);
  };

  /* ---------- رسم ---------- */
  const draw=()=>{
    g.clearRect(0,0,W,H);
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#2b1d33');bg.addColorStop(1,'#170f1e');
    g.fillStyle=bg;g.fillRect(0,0,W,H);

    // ستاند
    g.fillStyle='rgba(0,0,0,.4)';
    g.beginPath();g.ellipse(CX,CY+26,CAKE+16,CAKE+6,0,0,TAU);g.fill();
    // جسم الكيك
    const cg=g.createRadialGradient(CX-60,CY-70,20,CX,CY,CAKE);
    cg.addColorStop(0,'#f6dfb8');cg.addColorStop(1,'#d9b483');
    g.fillStyle=cg;
    g.beginPath();g.arc(CX,CY,CAKE,0,TAU);g.fill();
    // كريمة على الوش
    g.fillStyle='#fbf3e6';
    g.beginPath();g.arc(CX,CY,CAKE-18,0,TAU);g.fill();
    g.strokeStyle='rgba(214,180,140,.55)';g.lineWidth=3;
    g.beginPath();g.arc(CX,CY,CAKE-18,0,TAU);g.stroke();

    // الخط المنقّط
    g.strokeStyle='rgba(150,120,170,.55)';g.lineWidth=3;g.setLineDash([6,9]);
    g.beginPath();
    for(let i=0;i<pts.length;i+=2){const p=pts[i];i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}
    g.stroke();g.setLineDash([]);

    // الكريمة اللي اتعملت
    if(prog>1){
      g.lineCap='round';g.lineJoin='round';
      g.strokeStyle='#e78ba8';g.lineWidth=19;
      g.beginPath();
      for(let i=0;i<=prog;i++){const p=pts[i];i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}
      g.stroke();
      g.strokeStyle='#ffc2d6';g.lineWidth=12;
      g.stroke();
      g.strokeStyle='rgba(255,255,255,.65)';g.lineWidth=4;
      g.stroke();
    }

    // نقطة البداية
    if(prog<2){
      g.fillStyle='#4cd07d';
      g.beginPath();g.arc(pts[0][0],pts[0][1],11,0,TAU);g.fill();
      g.strokeStyle='#ffffff';g.lineWidth=3;
      g.beginPath();g.arc(pts[0][0],pts[0][1],17,0,TAU);g.stroke();
    }

    // رأس الكيس
    if(pressing&&!over){
      const hc=off?'#ff6b6b':'#e78ba8';
      g.fillStyle=hc;
      g.beginPath();g.arc(px,py,13,0,TAU);g.fill();
      g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=3;
      g.beginPath();g.arc(px,py,17,0,TAU);g.stroke();
      if(off){g.strokeStyle='rgba(255,107,107,.55)';g.lineWidth=2;
        g.beginPath();g.arc(px,py,24,0,TAU);g.stroke()}
    }

    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;
      g.direction='ltr';g.textAlign='center';g.font='bold '+p.sz+'px system-ui';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    if(flash>0){g.fillStyle=flashCol;g.globalAlpha=flash*.14;g.fillRect(0,0,W,H);g.globalAlpha=1}

    if(!started&&!over){
      g.fillStyle='rgba(20,12,26,.66)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 32px system-ui';g.fillText('زيّن الكيك',W/2,300);
      g.fillStyle='rgba(255,255,255,.85)';g.font='bold 17px system-ui';
      g.fillText('امشي بصباعك على الخط المنقّط',W/2,344);
      g.fillText('من النقطة الخضرا لآخر لفة',W/2,374);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('ابدأ من النقطة الخضرا',W/2,440);
    }
    if(over){
      g.fillStyle='rgba(20,12,26,.55)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffd166';g.font='bold 26px system-ui';g.fillText('خلص الوقت',W/2,H/2);
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    pressing=true;
    const [x,y]=pos(e);touch(x,y);
  });
  cv.addEventListener('pointermove',e=>{
    if(!pressing)return;
    if(e.cancelable)e.preventDefault();
    const [x,y]=pos(e);touch(x,y);
  });
  const end=()=>{pressing=false;off=false};
  cv.addEventListener('pointerup',end);
  cv.addEventListener('pointercancel',end);
  cv.addEventListener('pointerleave',end);

  const againBtn=$('#ckagain',el);if(againBtn)againBtn.onclick=()=>reset();
  const shareBtn=$('#ckshare',el);if(shareBtn)shareBtn.onclick=()=>shareResult('cakedecor','زيّن الكيك · '+scoreLine());

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);barUpd();draw()});

  window.__ck={score:()=>score,left:()=>left,over:()=>over,level:()=>level,best:()=>best,
    started:()=>started,prog:()=>prog,total:()=>total,pts:()=>pts.map(p=>[p[0],p[1]]),
    tol:()=>tol,pressing:()=>pressing,isOff:()=>off,pct,scoreLine,cakeLine,
    touch,reset,render:draw,
    setTime:v=>{left=v;started=true},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},on:()=>{loopOn=true;clock=Date.now()}};
});
