/* ===== زجزاج ===== */
add('zigzag','زجزاج','🔷','ألعاب أركيد','اضغط عشان الكورة تغيّر اتجاهها وتفضل ماشية على الطريق المتعرّج من غير ما تقع، وجمّع الجواهر من غير ما تسيب واحدة تفوتك عشان السلسلة تكبر',el=>{
  const W=640,H=800,BY=600,HW=50,BR=13;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let pts=[],gems=[],wY=0,bx=320,dir=1,over=false,started=false,score=0,gemN=0,gemPts=0,streak=0,bestStreak=0,fall=0,v=4.2,fx=[],trail=[];
  let best=Number(store.get('zigbest',0))||0,beforeBest=best,justBest=false,lastHud=-1;
  const mult=()=>Math.min(4,1+Math.floor(streak/3));
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:3px;padding:7px 6px"><span style="white-space:nowrap;font-size:11px">نتيجة <b class="gold" id="zs" style="font-size:17px">0</b></span><span style="white-space:nowrap;font-size:11px">جواهر <b id="zg" style="font-size:15px">0</b></span><span style="white-space:nowrap;font-size:11px">سلسلة <b id="zk" style="font-size:15px">0</b></span><span style="white-space:nowrap;font-size:11px">أحسن <b class="gold" id="zb" style="font-size:15px">${best||0}</b></span></div><canvas id="zc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div class="panel" id="zm" style="text-align:center;font-size:14px;margin-top:8px">اضغط على الشاشة عشان الكورة تلف يمين وشمال</div><div id="zend" class="panel" hidden style="text-align:center;margin-top:8px"><strong style="font-size:19px;color:#ffd54a">وقعت من الطريق</strong><p id="zsc" style="margin:6px 0 2px;font-weight:700"></p><p id="zrec" class="muted" style="margin:0 0 10px"></p><div style="display:flex;gap:8px"><button class="btn" id="zagain" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button><button class="btn alt" id="zshare" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button></div></div>`;
  const cv=$('#zc'),g=cv.getContext('2d');
  const hud=()=>{const a=$('#zs');if(a)a.textContent=score;const b=$('#zb');if(b)b.textContent=best||0;const c=$('#zg');if(c)c.textContent=gemN;const k=$('#zk');if(k)k.textContent=streak};
  const msg=t=>{const m=$('#zm');if(m)m.textContent=t};
  /* ---- background ---- */
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#1a1040');gr.addColorStop(.6,'#2b1b6b');gr.addColorStop(1,'#4a2a8f');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    for(let i=0;i<70;i++){
      b.fillStyle='rgba(255,255,255,'+(0.2+((i*37)%60)/100).toFixed(2)+')';
      b.beginPath();b.arc((i*113)%W,(i*71)%H,0.8+(i%3)*0.7,0,7);b.fill();
    }
    const vg=b.createRadialGradient(W/2,H/2,H*0.3,W/2,H/2,H*0.8);
    vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.4)');
    b.fillStyle=vg;b.fillRect(0,0,W,H);
  })();
  /* ---- path ---- */
  const extend=()=>{
    while(pts[pts.length-1].y<wY+H+300){
      const p=pts[pts.length-1],pd=p.d;
      let d=-pd;
      const room=d>0?560-p.x:p.x-80;
      if(room<130)d=pd;
      let len=rr(110,230);
      len=Math.min(len,d>0?560-p.x:p.x-80);
      if(len<60)len=60;
      pts.push({x:p.x+d*len,y:p.y+len,d:d});
      if(Math.random()<0.65){
        const t=rr(0.3,0.8);
        gems.push({x:p.x+d*len*t,y:p.y+len*t,got:false,miss:false});
      }
    }
  };
  const centerAt=wy=>{
    for(let i=0;i<pts.length-1;i++){
      const a=pts[i],b=pts[i+1];
      if(wy>=a.y&&wy<=b.y)return a.x+(b.x-a.x)*(wy-a.y)/(b.y-a.y||1);
    }
    return pts[pts.length-1].x;
  };
  const sy=wy=>BY-(wy-wY);
  /* ---- drawing ---- */
  const paint=()=>{
    g.drawImage(bg,0,0);
    for(let i=0;i<pts.length-1;i++){
      const a=pts[i],b=pts[i+1];
      const y1=sy(a.y),y2=sy(b.y);
      if(y1<-40||y2>H+40)continue;
      g.fillStyle=i%2?'#1d6f9c':'#1b8a86';
      g.beginPath();g.moveTo(a.x-HW,y1+16);g.lineTo(a.x+HW,y1+16);g.lineTo(b.x+HW,y2+16);g.lineTo(b.x-HW,y2+16);g.closePath();g.fill();
      const tg=g.createLinearGradient(0,y1,0,y2);
      tg.addColorStop(0,i%2?'#52d4f5':'#58f0d8');tg.addColorStop(1,i%2?'#3aa9e6':'#3fcfc0');
      g.fillStyle=tg;
      g.beginPath();g.moveTo(a.x-HW,y1);g.lineTo(a.x+HW,y1);g.lineTo(b.x+HW,y2);g.lineTo(b.x-HW,y2);g.closePath();g.fill();
      g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=3;
      g.beginPath();g.moveTo(a.x-HW,y1);g.lineTo(b.x-HW,y2);g.moveTo(a.x+HW,y1);g.lineTo(b.x+HW,y2);g.stroke();
    }
    for(const m of gems){
      if(m.got)continue;
      const y=sy(m.y);if(y<-20||y>H+20)continue;
      g.fillStyle='#ffd23a';g.beginPath();g.moveTo(m.x,y-16);g.lineTo(m.x+12,y);g.lineTo(m.x,y+16);g.lineTo(m.x-12,y);g.closePath();g.fill();
      g.fillStyle='rgba(255,255,255,.65)';g.beginPath();g.moveTo(m.x,y-16);g.lineTo(m.x+12,y);g.lineTo(m.x,y-2);g.closePath();g.fill();
    }
    for(let i=0;i<trail.length;i++){
      const t=trail[i];g.globalAlpha=(i+1)/trail.length*0.35;
      g.fillStyle='#fff';g.beginPath();g.arc(t.x,sy(t.y),BR*(0.4+0.5*(i+1)/trail.length),0,7);g.fill();
    }
    g.globalAlpha=1;
    const r=BR*(fall>0?Math.max(0.2,1-fall/34):1);
    const by=sy(wY)+(fall>0?fall*3:0);
    g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(bx+4,sy(wY)+16,r*1.05,r*0.5,0,0,7);g.fill();
    const bgd=g.createRadialGradient(bx-r*0.35,by-r*0.4,r*0.1,bx,by,r*1.1);
    bgd.addColorStop(0,'#fff');bgd.addColorStop(.35,'#ff9ac0');bgd.addColorStop(1,'#e0306a');
    g.fillStyle=bgd;g.beginPath();g.arc(bx,by-8,r,0,7);g.fill();
    for(const p of fx){
      g.globalAlpha=Math.min(1,p.t/12);g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,3,0,7);g.fill();
    }
    g.globalAlpha=1;
    g.textAlign='center';g.fillStyle='rgba(255,255,255,.9)';g.font='bold 64px system-ui';
    g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=6;g.strokeText(String(score),W/2,110);g.fillText(String(score),W/2,110);
    if(streak>=2){
      const st='سلسلة '+streak+' · كل جوهرة بـ '+(5*mult())+' نقط';
      g.font='bold 23px system-ui';
      const wd=g.measureText(st).width;
      g.fillStyle='rgba(10,5,40,.62)';
      g.beginPath();
      if(g.roundRect)g.roundRect(W/2-wd/2-18,138,wd+36,40,20);else g.rect(W/2-wd/2-18,138,wd+36,40);
      g.fill();
      g.fillStyle='#ffd23a';g.fillText(st,W/2,166);
    }
    if(!started&&!over){
      g.fillStyle='rgba(10,5,40,.45)';g.fillRect(0,300,W,70);
      g.fillStyle='#fff';g.font='bold 28px system-ui';g.fillText('اضغط عشان تبدأ',W/2,346);
    }
  };
  /* ---- logic ---- */
  const scoreLine=()=>`جبت ${score} نقطة · جمعت ${gemN} جواهر · أطول سلسلة ${bestStreak}`;
  const cardLine=()=>`جبت ${score} نقطة · جمعت ${gemN} جواهر<br>أطول سلسلة ${bestStreak}`;
  const finish=()=>{
    over=true;
    justBest=score>beforeBest;
    if(justBest){best=score;store.set('zigbest',best)}
    hud();const m=$('#zm');if(m)m.style.display='none';
    const p=$('#zend');
    if(p){
      p.hidden=false;
      const sc=$('#zsc');if(sc)sc.innerHTML=cardLine();
      const rc=$('#zrec');if(rc)rc.textContent=justBest?`رقم جديد: ${best} نقطة`:(best?`أحسن نتيجة: ${best} نقطة`:'لسه مفيش نتيجة مسجلة');
    }
    beep(240,.3);buzz(60);
  };
  const step=()=>{
    fx=fx.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=0.25;p.t--;return p.t>0});
    if(over)return;
    if(fall>0){fall++;if(fall>34)finish();return}
    if(!started)return;
    v=Math.min(7.6,4.2+score/300);
    wY+=v;bx+=dir*v;
    trail.push({x:bx,y:wY});if(trail.length>9)trail.shift();
    extend();
    const c=centerAt(wY);
    if(Math.abs(bx-c)>HW-2){fall=1;beep(200,.2);return}
    let touched=false;
    for(const m of gems){
      if(m.got)continue;
      if(Math.abs(m.y-wY)<22&&Math.abs(m.x-bx)<26){
        m.got=true;gemN++;streak++;if(streak>bestStreak)bestStreak=streak;
        const gain=5*mult();gemPts+=gain;touched=true;beep(980,.06);
        for(let i=0;i<8;i++)fx.push({x:bx,y:sy(m.y),vx:rr(-3,3),vy:rr(-4,0),t:20,c:'#ffd23a'});
      }else if(m.y<wY-24){
        m.got=true;m.miss=true;touched=true;
        if(streak>0){streak=0;beep(180,.14);msg('فاتتك جوهرة، السلسلة رجعت من الأول')}
      }
    }
    score=Math.floor(wY/14)+gemPts;
    if(touched||score!==lastHud){lastHud=score;hud()}
    while(pts.length>4&&pts[1].y<wY-300)pts.shift();
    if(gems.length>40)gems=gems.filter(m=>m.y>wY-320);
  };
  const tap=()=>{
    if(over||fall>0)return;
    if(!started){started=true;msg('اضغط كل ما الطريق يلف، ومتسيبش جوهرة تفوتك')}
    else dir=-dir;
    beep(520,.03);
  };
  const reset=()=>{
    pts=[{x:320,y:-200,d:1},{x:320,y:0,d:1},{x:520,y:200,d:1}];
    gems=[];wY=0;bx=320;dir=1;over=false;started=false;score=0;gemN=0;gemPts=0;streak=0;bestStreak=0;fall=0;fx=[];trail=[];v=4.2;
    beforeBest=Number(store.get('zigbest',0))||0;best=beforeBest;justBest=false;lastHud=-1;
    const p=$('#zend');if(p)p.hidden=true;
    const m=$('#zm');if(m){m.style.display='';m.textContent='اضغط على الشاشة عشان الكورة تلف يمين وشمال'}
    extend();hud();paint();
  };
  cv.addEventListener('pointerdown',e=>{tap();if(e&&e.preventDefault)e.preventDefault()});
  cv.addEventListener('click',()=>{if(over)reset()});
  listen($('#zagain'),'click',reset);
  listen($('#zshare'),'click',()=>{if(over)shareResult('zigzag','لعبة زجزاج · '+scoreLine())});
  let loopOn=true;
  window.__zig=()=>({score:()=>score,over:()=>over,started:()=>started,best:()=>best,before:()=>beforeBest,gems:()=>gemN,streak:()=>streak,mult:mult,bestStreak:()=>bestStreak,dir:()=>dir,bx:()=>bx,wy:()=>wY,fall:()=>fall,
    center:()=>centerAt(wY),ahead:d=>centerAt(wY+d),tap:()=>tap(),reset:()=>reset(),setX:v=>{bx=v},
    step:n=>{for(let i=0;i<n;i++)step();paint()},
    pilot:n=>{for(let i=0;i<n&&!over;i++){
      const slopeNow=centerAt(wY+8)-centerAt(wY);
      const want2=slopeNow>0?1:slopeNow<0?-1:dir;
      if(started&&want2!==dir&&Math.abs(bx-centerAt(wY))<HW*0.9)tap();
      step()}paint()},
    die:()=>{started=true;if(!over)fall=1},
    card:()=>{const p=$('#zend');return p&&!p.hidden?p.textContent:''},
    render:()=>paint(),off:()=>{loopOn=false},hw:HW});
  reset();
  every(16,()=>{if(!loopOn)return;step();paint()});
});
