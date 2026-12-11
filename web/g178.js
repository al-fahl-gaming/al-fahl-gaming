/* ===== تزلج الجبل ===== */
add('ski','تزلج الجبل','⛷️','ألعاب أركيد','انزل الجبل من غير ما تخبط شجرة وعدّي من بين البوابات — السرعة بتزيد وكل بوابة بتزود نتيجتك',el=>{
  const ok=alive();
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const W=640,H=800,PY=H*0.70;
  let over=false,started=false,lives=3,score=0,gates=0,combo=0,bestCombo=0,dist=0,v=3.2;
  let px=W/2,tx=W/2,lean=0,shake=0,crash=0,inv=0,untilSpawn=60,objs=[],fx=[],flash=null;
  let best=store.get('skibest',0)||0,loopOn=true;
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">بوابات <b class="gold" id="sg" style="font-size:17px">0</b></span><span style="white-space:nowrap">نتيجة <b class="gold" id="ss" style="font-size:17px">0</b></span><span style="white-space:nowrap">أرواح <b id="sl" style="font-size:17px">3</b></span><span style="white-space:nowrap">أحسن <b class="gold" id="sb" style="font-size:17px">${best||0}</b></span></div><canvas id="sc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div class="panel" id="sm" style="text-align:center;font-size:14px;margin-top:8px">اسحب يمين وشمال عشان تسوق وتعدّي البوابات</div><div id="send" style="display:none"></div>`;
  const cv=$('#sc'),g=cv.getContext('2d');
  const hud=()=>{
    const a=$('#sg');if(a)a.textContent=gates;
    const b=$('#ss');if(b)b.textContent=Math.round(score);
    const c=$('#sl');if(c)c.textContent=lives;
    const d=$('#sb');if(d)d.textContent=best||0;
  };
  /* ---- cached snow background ---- */
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#cfe1f7');gr.addColorStop(.35,'#e8f2ff');gr.addColorStop(.75,'#f4faff');gr.addColorStop(1,'#eef7ff');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    // snow banks on both sides
    for(const side of [-1,1]){
      const x0=side<0?0:W;
      const gb=b.createLinearGradient(x0,0,x0-side*150,0);
      gb.addColorStop(0,'rgba(160,190,225,.45)');gb.addColorStop(1,'rgba(160,190,225,0)');
      b.fillStyle=gb;b.fillRect(side<0?0:W-150,0,150,H);
      b.strokeStyle='rgba(150,180,215,.35)';b.lineWidth=3;
      b.beginPath();
      for(let y=-10;y<H+20;y+=14)b.lineTo(side<0?18+Math.sin(y/70)*10:W-18-Math.sin(y/70)*10,y);
      b.stroke();
    }
    // piste lines (faint)
    b.strokeStyle='rgba(170,195,225,.28)';b.lineWidth=2;
    for(let x=-40;x<W+40;x+=34){
      b.beginPath();
      for(let y=0;y<H;y+=24)b.lineTo(x+Math.sin(y/120)*5,y);
      b.stroke();
    }
    // soft light patch
    const lg=b.createRadialGradient(W*0.55,H*0.28,30,W*0.55,H*0.28,W*0.9);
    lg.addColorStop(0,'rgba(255,255,255,.75)');lg.addColorStop(1,'rgba(255,255,255,0)');
    b.fillStyle=lg;b.fillRect(0,0,W,H);
    // speckles
    for(let i=0;i<300;i++){
      b.fillStyle='rgba(255,255,255,'+rr(.5,.95).toFixed(2)+')';
      b.beginPath();b.arc(rr(W),rr(H),rr(.7,2.1),0,7);b.fill();
    }
    // vignette
    const vg=b.createRadialGradient(W/2,H/2,H*0.35,W/2,H/2,W*0.85);
    vg.addColorStop(0,'rgba(120,150,190,0)');vg.addColorStop(1,'rgba(120,150,190,.22)');
    b.fillStyle=vg;b.fillRect(0,0,W,H);
  })();
  /* ---- objects ---- */
  const newGate=()=>{
    const gap=210,cx=rr(150,W-150);
    objs.push({t:'gate',x:cx,y:-70,gap:gap,passed:false,idx:gates+1});
  };
  const newTrees=()=>{
    const n=2+Math.floor(rr(3));
    const used=[];
    for(let i=0;i<n;i++){
      let x=0,tries=0;
      do{x=rr(60,W-60);tries++}while(tries<20&&used.some(u=>Math.abs(u-x)<90));
      used.push(x);
      objs.push({t:'tree',x:x,y:-50-rr(70),r:rr(26,34)});
    }
  };
  const spawn=()=>{
    if(rr(1)<0.58)newGate();else newTrees();
    untilSpawn=rr(120,190);
  };
  /* ---- drawing ---- */
  const sc=y=>0.55+0.75*Math.max(0,Math.min(1,y/H));
  const drawTree=(o)=>{
    const s=sc(o.y),r=o.r*s;
    g.save();g.translate(o.x,o.y);
    g.fillStyle='rgba(90,115,150,.18)';
    g.beginPath();g.ellipse(r*0.25,r*0.9,r*0.95,r*0.32,0,0,7);g.fill();
    g.fillStyle='#6b4a2f';g.fillRect(-r*0.11,r*0.15,r*0.22,r*0.75);
    for(let i=0;i<3;i++){
      const yy=-r*(0.55+i*0.42),wd=r*(0.95-i*0.2);
      g.fillStyle=i===2?'#1f6b45':(i===1?'#217a4d':'#1a5c3b');
      g.beginPath();g.moveTo(0,yy-r*0.55);g.lineTo(wd,yy+r*0.3);g.lineTo(-wd,yy+r*0.3);g.closePath();g.fill();
      g.fillStyle='rgba(255,255,255,.75)';
      g.beginPath();g.moveTo(0,yy-r*0.55);g.lineTo(wd*0.55,yy-r*0.02);g.lineTo(-wd*0.12,yy-r*0.05);g.closePath();g.fill();
    }
    g.restore();
  };
  const drawGate=(o)=>{
    const s=sc(o.y),h=78*s,pw=7*s,fw=30*s,fh=20*s;
    const l=o.x-o.gap/2,r=o.x+o.gap/2;
    const col=o.passed?'#2ea05a':'#e63946';
    g.save();
    // ground hint line
    g.strokeStyle=o.passed?'rgba(46,160,90,.35)':'rgba(230,57,70,.22)';
    g.setLineDash([9*s,9*s]);g.lineWidth=2*s;
    g.beginPath();g.moveTo(l,o.y);g.lineTo(r,o.y);g.stroke();g.setLineDash([]);
    // shadows
    g.fillStyle='rgba(90,115,150,.18)';
    g.beginPath();g.ellipse(l,o.y,13*s,5*s,0,0,7);g.fill();
    g.beginPath();g.ellipse(r,o.y,13*s,5*s,0,0,7);g.fill();
    // poles
    g.fillStyle=col;g.fillRect(l-pw/2,o.y-h,pw,h);
    g.fillStyle='#2f6fed';g.fillRect(r-pw/2,o.y-h,pw,h);
    g.fillStyle='rgba(255,255,255,.55)';g.fillRect(l-pw/2,o.y-h,pw,h*0.16);
    g.fillStyle='rgba(255,255,255,.55)';g.fillRect(r-pw/2,o.y-h,pw,h*0.16);
    // flags pointing inward
    g.fillStyle=col;
    g.beginPath();g.moveTo(l,o.y-h);g.lineTo(l+fw,o.y-h+fh*0.35);g.lineTo(l,o.y-h+fh*0.8);g.closePath();g.fill();
    g.fillStyle='#2f6fed';
    g.beginPath();g.moveTo(r,o.y-h);g.lineTo(r-fw,o.y-h+fh*0.35);g.lineTo(r,o.y-h+fh*0.8);g.closePath();g.fill();
    g.restore();
  };
  const drawSkier=()=>{
    const y=PY;
    g.save();g.translate(px,y);g.rotate(lean*0.05);g.scale(1.15,1.15);
    if(inv>0&&Math.floor(inv/5)%2===0)g.globalAlpha=0.45;
    // spray
    if(started&&!over){
      g.fillStyle='rgba(255,255,255,.85)';
      for(let i=0;i<3;i++){
        const a=rr(-.5,.5),d=rr(6,20);
        g.beginPath();g.arc(Math.sin(a)*d,-6-rr(0,14),rr(1.6,3.4),0,7);g.fill();
      }
    }
    // skis
    g.fillStyle='#1b2b4a';
    g.save();g.rotate(-0.13);g.beginPath();g.roundRect(-15,-16,9,34,4);g.fill();g.restore();
    g.save();g.rotate(0.13);g.beginPath();g.roundRect(6,-16,9,34,4);g.fill();g.restore();
    // body jacket
    const jg=g.createLinearGradient(0,-34,0,-6);
    jg.addColorStop(0,'#ff8a4c');jg.addColorStop(1,'#e0501c');
    g.fillStyle=jg;g.beginPath();g.roundRect(-12,-34,24,28,8);g.fill();
    g.fillStyle='rgba(255,255,255,.5)';g.fillRect(-12,-24,24,4);
    // arms + poles
    g.strokeStyle='#e0501c';g.lineWidth=5;g.lineCap='round';
    g.beginPath();g.moveTo(-10,-29);g.lineTo(-20,-16);g.stroke();
    g.beginPath();g.moveTo(10,-29);g.lineTo(20,-16);g.stroke();
    g.strokeStyle='#8a97a8';g.lineWidth=2;
    g.beginPath();g.moveTo(-20,-16);g.lineTo(-24,10);g.stroke();
    g.beginPath();g.moveTo(20,-16);g.lineTo(24,10);g.stroke();
    // helmet
    g.fillStyle='#f2f5fa';g.beginPath();g.arc(0,-40,9,0,7);g.fill();
    g.fillStyle='#2f6fed';g.beginPath();g.arc(0,-41,9,Math.PI,Math.PI*2);g.fill();
    g.fillStyle='rgba(20,30,50,.7)';g.fillRect(-7,-40,14,4);
    g.restore();
  };
  /* ---- sim ---- */
  const burst=(x,y)=>{
    for(let i=0;i<14;i++)fx.push({x:x,y:y,vx:rr(-3.4,3.4),vy:rr(-4.2,-.6),t:rr(16,30),c:i%3?'rgba(255,255,255,.9)':'rgba(120,200,255,.9)'});
  };
  const hit=()=>{
    if(inv>0||over)return;
    lives--;combo=0;crash=24;shake=16;inv=72;v=Math.max(2.6,v*0.6);
    burst(px,PY-14);buzz(40);hud();
    if(lives<=0)finish();
  };
  const finish=()=>{
    over=true;
    const hm=$('#sm');if(hm)hm.style.display='none';
    const sc=Math.round(score);
    if(sc>best){best=sc;store.set('skibest',best)}
    hud();
    const p=$('#send');
    if(p){
      p.style.display='block';p.className='panel';
      p.innerHTML='<div style="text-align:center;font-size:19px;font-weight:800">خلصت الجبل</div><div style="text-align:center;font-size:15px;opacity:.85;margin:4px 0 10px">نتيجتك '+sc+' — عدّيت '+gates+' بوابة'+(sc>=best&&sc>0?' (أحسن نتيجة!)':'')+'</div><button class="btn" id="srep">انزل تاني</button>';
      const b=$('#srep');if(b)b.onclick=()=>openGame('ski');
    }
    beep(420,.2);
  };
  const step=()=>{
    if(shake>0)shake--;
    if(crash>0)crash--;
    if(inv>0)inv--;
    if(flash){flash.t--;if(flash.t<=0)flash=null}
    fx=fx.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=0.22;p.t--;return p.t>0});
    if(!started||over)return;
    v=Math.min(7.4,3.2+dist/1400);
    dist+=v;
    score+=v*0.05;
    px+=(tx-px)*0.24;
    lean=(tx-px)*0.05;
    if(px<34)px=34;if(px>W-34)px=W-34;
    untilSpawn-=v;
    if(untilSpawn<=0)spawn();
    for(const o of objs){
      o.y+=v*(o.t==='tree'?1:1);
      if(o.t==='gate'&&!o.passed&&o.y>=PY-4){
        o.passed=true;
        if(Math.abs(px-o.x)<=o.gap/2-8){
          gates++;combo++;bestCombo=Math.max(bestCombo,combo);
          score+=25+combo*5;flash={t:34,ok:true,x:px};beep(880,.07);hud();
        }else{
          combo=0;flash={t:34,ok:false,x:px};hud();
        }
      }
      if(o.t==='tree'&&inv<=0&&Math.abs(o.y-PY)<16&&Math.abs(px-o.x)<o.r*sc(o.y)*0.62+10)hit();
    }
    objs=objs.filter(o=>o.y<H+90);
  };
  const paint=()=>{
    g.save();
    if(shake>0)g.translate(rr(-shake,shake)*0.5,rr(-shake,shake)*0.5);
    g.drawImage(bg,0,0);
    // scrolling snow streaks for speed feel
    g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2;
    for(let i=0;i<10;i++){
      const yy=((dist*(1+i*0.06)+i*97)%H);
      g.beginPath();g.moveTo(20+i*60%W,yy);g.lineTo(20+i*60%W+16,yy+26);g.stroke();
    }
    const list=objs.slice().sort((a,b)=>a.y-b.y);
    for(const o of list)(o.t==='tree'?drawTree:drawGate)(o);
    if(crash>0){
      const a=(crash/24);
      const rg=g.createRadialGradient(W/2,H/2,H*0.2,W/2,H/2,W*0.75);
      rg.addColorStop(0,'rgba(230,57,70,0)');
      rg.addColorStop(.65,'rgba(230,57,70,'+(a*0.22).toFixed(2)+')');
      rg.addColorStop(1,'rgba(200,30,50,'+(a*0.62).toFixed(2)+')');
      g.fillStyle=rg;g.fillRect(0,0,W,H);
      g.fillStyle='rgba(255,255,255,'+(a*0.16).toFixed(2)+')';g.fillRect(0,0,W,H);
    }
    drawSkier();
    for(const p of fx){
      g.globalAlpha=Math.min(1,p.t/18);g.fillStyle=p.c;
      g.beginPath();g.arc(p.x,p.y,2.6,0,7);g.fill();
    }
    g.globalAlpha=1;
    if(flash){
      g.globalAlpha=Math.min(1,flash.t/22);
      g.fillStyle=flash.ok?'#1f9d55':'#e63946';
      g.font='bold 30px system-ui';g.textAlign='center';
      g.fillText(flash.ok?'+':'X',flash.x,PY-70);
      g.globalAlpha=1;
    }
    if(!started){
      g.fillStyle='rgba(10,20,35,.42)';g.fillRect(0,0,W,H);
      g.fillStyle='#fff';g.font='bold 30px system-ui';g.textAlign='center';
      g.fillText('اسحب عشان تبدأ',W/2,H*0.42);
      g.font='17px system-ui';g.fillStyle='rgba(255,255,255,.9)';
      g.fillText('عدّي من بين البوابات — خد بالك من الشجر',W/2,H*0.42+34);
    }
    g.restore();
  };
  const pt=e=>{
    const r=cv.getBoundingClientRect();
    return (e.clientX-r.left)*W/r.width;
  };
  const steer=x=>{
    if(over)return;
    if(!started){started=true;const m=$('#sm');if(m)m.textContent='السرعة بتزيد كل ما تنزل — كمّل!'}
    tx=Math.max(34,Math.min(W-34,x));
  };
  cv.addEventListener('pointerdown',e=>{steer(pt(e));if(e&&e.preventDefault)e.preventDefault()});
  cv.addEventListener('pointermove',e=>{if(e.buttons||started)steer(pt(e));if(e&&e.preventDefault)e.preventDefault()});
  cv.addEventListener('pointerup',e=>{if(e&&e.preventDefault)e.preventDefault()});
  cv.addEventListener('click',()=>{if(over)openGame('ski')});
  window.__ski=()=>({score:()=>Math.round(score),gates:()=>gates,lives:()=>lives,over:()=>over,best:()=>best,started:()=>started,
    px:()=>px,py:PY,v:()=>v,combo:()=>combo,objs:()=>objs.map(o=>({t:o.t,x:Math.round(o.x),y:Math.round(o.y),gap:o.gap,passed:o.passed,idx:o.idx})),
    start:()=>{started=true},
    steer:x=>steer(x),
    adv:n=>{for(let i=0;i<n;i++){step();paint()}hud()},
    clear:()=>{objs=[];untilSpawn=99999},reset:()=>{untilSpawn=0},
    addGate:(cx,gap,y)=>objs.push({t:'gate',x:cx===undefined?W/2:cx,y:y===undefined?-70:y,gap:gap||210,passed:false,idx:gates+1}),
    addTree:(x,y)=>{objs.push({t:'tree',x:x===undefined?px:x,y:y===undefined?PY-60:y,r:30})},
    render:()=>{paint();hud()},
    hit:()=>hit(),hurt:()=>{inv=0;hit()},off:()=>{loopOn=false},on:()=>{loopOn=true}});
  const init=()=>{
    over=false;started=false;lives=3;score=0;gates=0;combo=0;dist=0;v=3.2;px=W/2;tx=W/2;
    objs=[];fx=[];untilSpawn=90;flash=null;crash=0;inv=0;shake=0;
    hud();paint();
    every(16,()=>{if(!loopOn)return;step();paint();if(Math.floor(dist/300)!==Math.floor((dist-v)/300))hud()});
  };
  init();
});
