/* ===== قسّم البيتزا ===== */
add('pizzacut','قسّم البيتزا','🍕','ألعاب مهارة','دوس على حرف البيتزا عشان تقسمها شرايح متساوية — البيتزا بتلف فخلي بالك',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const CX=320,CY=318,R=210;
  const SIZES=[4,5,6,8,6,8];
  let best=store.get('pzbest',0)||0;
  let score=0,left=60,started=false,over=false,
      n=6,cuts=[],rot=0,spin=.42,done=false,resT=0,okRes=false,pct=0,msg='دوس على حرف البيتزا',
      flashes=[],pops=[],t=0,lastUpd=0,newBest=false,clock=Date.now(),loopOn=true;
  const peps=[];
  for(let i=0;i<11;i++){
    const a=rr(0,TAU),d=rr(38,R-70);
    peps.push({x:Math.cos(a)*d,y:Math.sin(a)*d,r:rr(20,27),c:i%3===0?'#a8342a':'#c0392b'});
  }

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>بيتزا مظبوطة <b class="gold" id="pzs" style="font-size:19px">0</b></span>
    <span>الوقت <b id="pzt" style="font-size:19px">60</b></span>
    <span>قطع <b id="pzc" style="font-size:19px">0</b>/<b id="pzn" class="gold" style="font-size:19px">6</b></span></div>
  <div class="row"><canvas id="pzcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#2a1a12;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="pzh">دوس على حرف البيتزا</div>`;
  const cv=$('#pzcv',el),g=cv.getContext('2d');

  const upd=()=>{const a=$('#pzs',el);if(a)a.textContent=score;
    const b=$('#pzt',el);if(b)b.textContent=Math.max(0,Math.ceil(left));
    const c=$('#pzc',el);if(c)c.textContent=cuts.length;
    const d=$('#pzn',el);if(d)d.textContent=n;
    const e=$('#pzh',el);if(e)e.textContent=over?'خلص الوقت — دوس تاني':msg};

  const newPizza=()=>{
    n=SIZES[Math.floor(rr(0,SIZES.length))];
    cuts=[];done=false;resT=0;okRes=false;pct=0;
    rot=rr(0,360);spin=(Math.random()<.5?-1:1)*rr(.3,.55);
    msg='اعمل '+n+' شرايح متساوية';
    upd();
  };

  const evaluate=()=>{
    const a=cuts.slice().sort((p,q)=>p-q);
    const ideal=360/n;
    let err=0;
    for(let i=0;i<n;i++){
      const nx=a[(i+1)%n]+(i===n-1?360:0);
      err+=Math.abs((nx-a[i])-ideal);
    }
    err/=n;
    pct=Math.max(0,Math.min(100,Math.round(100*(1-err/ideal))));
    done=true;resT=1.7;
    okRes=pct>=75;
    if(okRes){score++;newBest=false;
      msg='البيتزا مظبوطة!';}
    else{msg='مش متساوية — '+pct+'٪';}
    upd();
  };

  const place=(deg)=>{
    if(!started||over||done)return false;
    let a=((deg%360)+360)%360;
    cuts.push(a);
    flashes.push({a,life:1});
    if(cuts.length>=n)evaluate();
    else msg='باقي '+(n-cuts.length)+' قطع';
    upd();
    return true;
  };

  const reset=()=>{score=0;left=60;started=false;over=false;newBest=false;
    flashes=[];pops=[];t=0;newPizza();msg='دوس على حرف البيتزا';upd()};

  const step=dt=>{
    if(!loopOn)return;
    t+=dt;
    if(started&&!over){
      left-=dt;
      if(left<=0){left=0;over=true;
        if(score>best){best=score;store.set('pzbest',best);newBest=true}
        upd()}
    }
    if(!done)rot+=spin*60*dt;
    if(done){
      resT-=dt;
      if(resT<=0&&!over)newPizza();
    }
    for(const f of flashes)f.life-=dt*1.6;
    flashes=flashes.filter(f=>f.life>0);
    for(const p of pops){p.y-=34*dt;p.life-=dt*1.2}
    pops=pops.filter(p=>p.life>0);
    if(t-lastUpd>.12){lastUpd=t;upd()}
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    // wooden table
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#3a2416');bg.addColorStop(1,'#241409');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    for(let i=0;i<7;i++){
      g.fillStyle=i%2?'rgba(255,255,255,.022)':'rgba(0,0,0,.10)';
      g.fillRect(0,i*100,W,50);
    }
    // plate
    g.fillStyle='rgba(0,0,0,.28)';
    g.beginPath();g.ellipse(CX,CY+16,R+40,R+30,0,0,TAU);g.fill();
    g.fillStyle='#e8e4dc';
    g.beginPath();g.arc(CX,CY,R+34,0,TAU);g.fill();
    g.fillStyle='#d3cec4';
    g.beginPath();g.arc(CX,CY,R+18,0,TAU);g.fill();
    g.save();g.translate(CX,CY);g.rotate(rot*Math.PI/180);
    // crust
    const cg=g.createRadialGradient(0,0,R-46,0,0,R);
    cg.addColorStop(0,'#e8b56a');cg.addColorStop(1,'#d99a4e');
    g.fillStyle=cg;
    g.beginPath();g.arc(0,0,R,0,TAU);g.fill();
    // cheese
    g.fillStyle='#f4c65a';
    g.beginPath();g.arc(0,0,R-26,0,TAU);g.fill();
    const chg=g.createRadialGradient(-40,-50,20,0,0,R-26);
    chg.addColorStop(0,'#ffd97a');chg.addColorStop(1,'#e8b53f');
    g.fillStyle=chg;
    g.beginPath();g.arc(0,0,R-26,0,TAU);g.fill();
    // cheese blobs
    for(let i=0;i<14;i++){
      const a=i*2.399,d=(i*37)%(R-60);
      g.fillStyle=i%2?'rgba(255,235,150,.5)':'rgba(230,170,60,.35)';
      g.beginPath();g.arc(Math.cos(a)*d,Math.sin(a)*d,rr(14,26),0,TAU);g.fill();
    }
    // pepperoni
    for(const p of peps){
      g.fillStyle=p.c;
      g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill();
      g.fillStyle='rgba(255,255,255,.16)';
      g.beginPath();g.arc(p.x-p.r*.3,p.y-p.r*.3,p.r*.35,0,TAU);g.fill();
    }
    // basil
    g.fillStyle='#4e8b3a';
    for(let i=0;i<7;i++){
      const a=i*1.1+0.4,d=(i*53)%(R-90);
      g.save();g.translate(Math.cos(a)*d,Math.sin(a)*d);g.rotate(a);
      g.beginPath();g.ellipse(0,0,11,5,0,0,TAU);g.fill();g.restore();
    }
    // cut lines
    for(const c of cuts){
      const a=c*Math.PI/180;
      g.strokeStyle='rgba(60,26,10,.75)';g.lineWidth=5;g.lineCap='round';
      g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*R,Math.sin(a)*R);g.stroke();
      g.strokeStyle='rgba(255,230,180,.35)';g.lineWidth=2;
      g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*R,Math.sin(a)*R);g.stroke();
    }
    g.restore();
    // flash rings where cut
    for(const f of flashes){
      const a=(f.a+rot)*Math.PI/180;
      g.globalAlpha=Math.max(0,f.life)*.8;
      g.strokeStyle='#fff3c4';g.lineWidth=4;
      g.beginPath();g.arc(CX+Math.cos(a)*R,CY+Math.sin(a)*R,18*(1.6-f.life),0,TAU);g.stroke();
      g.globalAlpha=1;
    }
    // sector degrees after finish
    if(done){
      const a=cuts.slice().sort((p,q)=>p-q);
      for(let i=0;i<n;i++){
        const s0=a[i],e2=a[(i+1)%n]+(i===n-1?360:0);
        const mid=((s0+e2)/2+rot)*Math.PI/180,rad=(R-42);
        const lx=CX+Math.cos(mid)*rad,ly=CY+Math.sin(mid)*rad;
        g.direction='ltr';g.textAlign='center';g.textBaseline='middle';
        g.font='bold 22px system-ui';
        g.strokeStyle='rgba(255,248,220,.92)';g.lineWidth=4;
        g.strokeText(Math.round(e2-s0)+'\u00B0',lx,ly);
        g.fillStyle='rgba(50,26,10,.95)';
        g.fillText(Math.round(e2-s0)+'\u00B0',lx,ly);
      }
      g.textBaseline='alphabetic';
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='rgba(20,10,4,.78)';
      g.beginPath();g.roundRect(CX-118,CY-32,236,64,18);g.fill();
      g.fillStyle=okRes?'#8ef0a0':'#ffb08a';
      g.font='bold 34px system-ui';
      g.fillText(okRes?'مظبوطة!':pct+'٪',CX,CY+12);
    }
    // pops
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;
      g.direction='rtl';g.textAlign='center';g.font='bold '+p.sz+'px system-ui';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    // HUD hint of target
    g.direction='rtl';g.textAlign='center';
    g.fillStyle='rgba(0,0,0,.35)';
    g.beginPath();g.roundRect(W/2-150,24,300,52,16);g.fill();
    g.fillStyle='#ffd166';g.font='bold 22px system-ui';
    g.fillText('اعمل '+n+' شرايح متساوية',W/2,58);
    if(!started&&!over){
      g.fillStyle='rgba(8,6,4,.74)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 38px system-ui';g.fillText('قسّم البيتزا',W/2,296);
      g.fillStyle='rgba(255,255,255,.9)';g.font='bold 19px system-ui';
      g.fillText('دوس على حرف البيتزا عشان تحط قطعة',W/2,346);
      g.fillText('خلي الشرايح كلها متساوية',W/2,378);
      g.fillStyle='#ffd166';g.font='bold 23px system-ui';g.fillText('دوس عشان تبدأ',W/2,438);
    }
    if(over){
      g.fillStyle='rgba(8,6,4,.85)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 56px system-ui';g.fillText(score,W/2,300);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('بيتزا مظبوطة',W/2,342);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,W/2,386);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',W/2,446);
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    if(!started){started=true;msg='اعمل '+n+' شرايح متساوية';upd();return}
    const [x,y]=pos(e);
    const d=Math.hypot(x-CX,y-CY);
    if(d>R+30){msg='دوس جوه البيتزا';upd();return}
    let deg=Math.atan2(y-CY,x-CX)*180/Math.PI-rot;
    place(deg);
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__pz={score:()=>score,left:()=>left,over:()=>over,best:()=>best,started:()=>started,
    n:()=>n,cuts:()=>cuts.slice(),pct:()=>pct,done:()=>done,ok:()=>okRes,
    place,reset,render:draw,newPizza,
    setTime:v=>{left=v;started=true;upd()},
    setN:v=>{n=v;cuts=[];done=false;upd()},
    setRot:v=>{rot=v},
    step:k=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},on:()=>{loopOn=true;clock=Date.now()}};
});
