/* ===== الظل ===== */
add('shadow','الظل','🌑','ألعاب ذكاء','بُص على الشكل اللي فوق ولاقي ظلّه بالظبط من الأربعة اللي تحت',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('shadowbest',0)||0;
  let score=0,left=60,started=false,over=false,round=0,
      target=null,cands=[],picked=-1,flash=0,flashCol='#8ef0a0',shake=0,
      pops=[],clock=Date.now(),loopOn=true,newBest=false,unlock=null,correct=0,wrong=0;

  el.innerHTML=`<div class="panel" id="shend" hidden style="text-align:center;margin-bottom:10px"><strong style="font-size:20px;color:#ffd166">الوقت خلص!</strong><p id="shscore"></p><p id="shrec" class="muted"></p><div style="display:flex;gap:8px"><button class="btn" id="shagain" style="flex:1">جولة جديدة</button><button class="btn alt" id="shshare" style="flex:1">شارك نتيجتك</button></div></div><div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>النقط <b class="gold" id="shs" style="font-size:19px">0</b></span>
    <span>الوقت <b id="sht" style="font-size:19px">60</b></span>
    <span>أحسن <b class="gold" id="shb" style="font-size:19px">0</b></span></div>
  <div class="row"><canvas id="shcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#f4ead6;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px;padding:10px" id="shh">لاقي الظل المطابق</div><button class="btn" id="shstart">ابدأ الجولة</button>`;
  const cv=$('#shcv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#shs',el);if(a)a.textContent=score;
    const b=$('#sht',el);if(b)b.textContent=Math.max(0,Math.ceil(left));
    const c=$('#shb',el);if(c)c.textContent=best;
    $('#shh',el).hidden=over;$('#shstart',el).hidden=started||over;$('#shstart',el).style.display=started||over?'none':'';};

  const N=10;
  const mkRadii=()=>{
    const a=[];
    for(let i=0;i<N;i++)a.push(rr(0.55,1));
    return a;
  };
  const variant=(base,i)=>{
    const a=base.slice();
    // Use disjoint pairs of changed points and a visible minimum difference.
    for(const j of [i,(i+1)%N])a[j]+=a[j]>.72?-.27:.27;
    return a;
  };
  const newRound=()=>{
    round++;
    target=mkRadii();
    const offset=Math.floor(rr(0,N));
    cands=[target];
    for(let i=0;i<3;i++)cands.push(variant(target,(offset+i*3)%N));
    // خلط
    for(let i=cands.length-1;i>0;i--){const j=Math.floor(rr(0,i+1));[cands[i],cands[j]]=[cands[j],cands[i]]}
    picked=-1;
  };

  const cancel=()=>{if(unlock!==null){clearTimeout(unlock);unlock=null}};
  const reset=()=>{cancel();score=correct=wrong=0;left=60;clock=Date.now();started=false;over=false;round=0;picked=-1;flash=0;shake=0;
    best=Number(store.get('shadowbest',0))||0;pops=[];newBest=false;$('#shend',el).hidden=true;newRound();upd()};
  const start=()=>{if(over||started)return;started=true;clock=Date.now();upd();draw()};
  const scoreLine=()=>`جبت ${score} نقطة · ${correct} صح و${wrong} غلط`;
  const finish=()=>{if(over)return;cancel();left=0;over=true;picked=-1;
    if(score>best){best=score;store.set('shadowbest',best);newBest=true}
    $('#shend',el).hidden=false;$('#shscore',el).textContent=scoreLine();
    $('#shrec',el).textContent=newBest?`رقم جديد: ${best} نقطة`:(best?`أحسن نتيجة ليك: ${best} نقطة`:'لسه مفيش نتيجة مسجلة');upd()};

  /* ---------- رسم ---------- */
  const pathShape=(rad,boxX,boxY,boxW,boxH)=>{
    const cx=boxX+boxW/2,cy=boxY+boxH/2;
    const s=Math.min(boxW,boxH)/2*0.92;
    const pts=[];
    for(let i=0;i<N;i++){
      const a=-Math.PI/2+i*TAU/N;
      pts.push([cx+Math.cos(a)*rad[i]*s,cy+Math.sin(a)*rad[i]*s]);
    }
    g.beginPath();
    const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
    let m=mid(pts[0],pts[1]);
    g.moveTo(m[0],m[1]);
    for(let i=1;i<=N;i++){
      const p=pts[i%N],q=pts[(i+1)%N],mm=mid(p,q);
      g.quadraticCurveTo(p[0],p[1],mm[0],mm[1]);
    }
    g.closePath();
  };

  const card=(x,y,w,h,fill,stroke)=>{
    g.fillStyle=fill;g.beginPath();
    if(g.roundRect)g.roundRect(x,y,w,h,16);else g.rect(x,y,w,h);
    g.fill();
    if(stroke){g.strokeStyle=stroke;g.lineWidth=2.5;g.stroke()}
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    // خلفية ورقية
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#fbf3e2');bg.addColorStop(1,'#e8dcc4');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    for(let i=0;i<90;i++){
      g.fillStyle=i%2?'rgba(0,0,0,.022)':'rgba(255,255,255,.35)';
      g.beginPath();g.arc((i*97)%W,(i*173)%H,1+(i%7)/3,0,TAU);g.fill();
    }
    g.save();
    if(shake>0)g.translate(rr(-3,3)*shake,rr(-3,3)*shake);
    // كارت الشكل المطلوب
    card(140,40,360,250,'#fffaf0','rgba(90,70,40,.35)');
    g.fillStyle='#2a2320';
    pathShape(target,150,48,340,234);
    g.fill();
    g.direction='rtl';g.textAlign='center';
    g.fillStyle='rgba(90,70,40,.55)';g.font='bold 15px system-ui';
    g.fillText('الشكل المطلوب',320,26);

    // أربع كروت
    const cw=250,ch=150,gap=20;
    const xs=[320-cw-gap/2,320+gap/2];
    const ys=[350,350+ch+gap];
    for(let i=0;i<4;i++){
      const x=xs[i%2],y=ys[Math.floor(i/2)];
      const isPicked=picked===i;
      card(x,y,cw,ch,'#fffaf0',isPicked?(cands[i]===target?'#2f9e5f':'#c0392b'):'rgba(90,70,40,.28)');
      g.fillStyle='#2a2320';
      pathShape(cands[i],x+14,y+12,cw-28,ch-24);
      g.fill();
      g.direction='ltr';g.textAlign='left';
      g.fillStyle='rgba(90,70,40,.45)';g.font='bold 13px system-ui';
      g.fillText(String(i+1),x+14,y+ch-10);
    }
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;g.direction='ltr';
      g.font='bold '+p.sz+'px system-ui';g.textAlign='center';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    g.restore();
    if(flash>0){
      g.fillStyle=flashCol;g.globalAlpha=flash*0.22;g.fillRect(0,0,W,H);g.globalAlpha=1;
    }
    if(!started&&!over){
      g.fillStyle='rgba(20,14,8,.55)';g.fillRect(0,0,W,H);
      g.textAlign='center';g.direction='rtl';
      g.fillStyle='#ffffff';g.font='bold 30px system-ui';g.fillText('الظل',320,300);
      g.fillStyle='rgba(255,255,255,.8)';g.font='bold 17px system-ui';
      g.fillText('شكل فوق وأربع ظلال تحت',320,344);
      g.fillText('واحد بس هو نفسه بالظبط',320,374);

    }

  };

  /* ---------- منطق ---------- */
  const pick=(i)=>{
    if(over||!started)return;
    if(picked>=0)return;
    picked=i;
    if(cands[i]===target){
      correct++;score++;flash=1;flashCol='#8ef0a0';
      pops.push({x:320,y:318,txt:'+1',life:1,col:'#2f9e5f',sz:30});
      beep(880,.06);
      newRound();picked=-1;
    }else{
      wrong++;score=Math.max(0,score-1);flash=1;flashCol='#e74c3c';shake=1;
      pops.push({x:320,y:318,txt:'مش هو',life:1,col:'#c0392b',sz:26});
      beep(200,.09,'square');
      unlock=setTimeout(()=>{unlock=null;if(!over)picked=-1},520);
    }
    upd();
  };

  const step=(dt)=>{
    if(!loopOn)return;
    for(const p of pops){p.y-=44*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(flash>0)flash=Math.max(0,flash-dt*2.4);
    if(shake>0)shake=Math.max(0,shake-dt*3.4);
    if(started&&!over){
      left-=dt;
      if(left<=0)finish();else $('#sht',el).textContent=Math.ceil(left);
    }
  };

  const pos=e=>{const r2=cv.getBoundingClientRect();return [(e.clientX-r2.left)*W/r2.width,(e.clientY-r2.top)*H/r2.height]};
  const cardAt=(x,y)=>{
    const cw=250,ch=150,gap=20;
    const xs=[320-cw-gap/2,320+gap/2];
    const ys=[350,350+ch+gap];
    for(let i=0;i<4;i++){
      const cx=xs[i%2],cy=ys[Math.floor(i/2)];
      if(x>=cx&&x<=cx+cw&&y>=cy&&y<=cy+ch)return i;
    }
    return -1;
  };
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    const p=pos(e);
    const i=cardAt(p[0],p[1]);
    if(started&&!over&&i>=0)pick(i);
  });

  listen($('#shstart',el),'click',start);
  listen($('#shagain',el),'click',()=>{reset();start()});
  listen($('#shshare',el),'click',()=>shareResult('shadow','الظل · '+scoreLine()));
  onLeave(()=>{cancel();delete window.__sh});
  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.max(0,(nn-clock)/1000);clock=nn;step(dt);if(started&&!over||flash||pops.length)draw()});

  window.__sh={score:()=>score,left:()=>left,over:()=>over,started:()=>started,best:()=>best,
    round:()=>round,cands:()=>cands.map(c=>c===target),shapes:()=>cands.map(a=>a.slice()),correct:()=>correct,wrong:()=>wrong,pick,
    setTime:v=>{left=v;started=true},reset,render:draw,
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},on:()=>{loopOn=true;clock=Date.now()}};
});
