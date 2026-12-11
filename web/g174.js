/* ===== منجم الذهب ===== */
add('miner','منجم الذهب','⛏️','ألعاب أركيد','الخطاف بيتأرجح يمين وشمال — دوس في الوقت الصح عشان ينزل ويلمّ الدهب والألماظ قبل ما الـ60 ثانية تخلص',el=>{
  const ok=alive();
  const W=640,H=680,PX=320,PY=134,BASE=58,SW=1.12,SPD=2.0;
  let best=store.get('minerbest',0)||0;
  let items=[],len=BASE,angT=0,ang=0,state='swing',held=null,score=0,time=60,over=false,started=false;
  let pops=[],parts=[],frozen=false;
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">نقاط <b class="gold" id="ms" style="font-size:17px">0</b></span><span style="white-space:nowrap">وقت <b id="mt" style="font-size:17px">60</b></span><span style="white-space:nowrap">أحسن <b class="gold" id="mb" style="font-size:17px">${best||'—'}</b></span></div><canvas id="mc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas><div class="panel" id="mhint" style="text-align:center;font-size:14px;margin-top:8px">دوس على الشاشة عشان الخطاف ينزل</div><div id="mend" style="display:none"></div>`;
  const cv=$('#mc'),g=cv.getContext('2d');
  const hud=()=>{
    const a=$('#ms');if(a)a.textContent=score;
    const b=$('#mt');if(b)b.textContent=Math.max(0,time);
    const c=$('#mb');if(c)c.textContent=best||0;
  };
  /* ---- background: cave + beam + miner, drawn once ---- */
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#3a2416');gr.addColorStop(.35,'#57341f');gr.addColorStop(1,'#20120a');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    for(let i=0;i<10;i++){
      b.fillStyle='rgba(0,0,0,'+(0.05+Math.random()*0.06).toFixed(3)+')';
      b.beginPath();b.ellipse(Math.random()*W,220+Math.random()*(H-220),110+Math.random()*190,9+Math.random()*15,Math.random()*0.15,0,Math.PI*2);b.fill();
    }
    for(let i=0;i<1100;i++){
      const x=Math.random()*W,y=170+Math.random()*(H-170);
      b.fillStyle=Math.random()<0.5?'rgba(255,220,170,.06)':'rgba(0,0,0,.18)';
      b.fillRect(x,y,2,2);
    }
    const vg=b.createRadialGradient(W/2,H*0.55,80,W/2,H*0.55,W*0.85);
    vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.42)');
    b.fillStyle=vg;b.fillRect(0,0,W,H);
    const tg=b.createLinearGradient(0,0,0,210);
    tg.addColorStop(0,'#1b2430');tg.addColorStop(1,'rgba(27,36,48,0)');
    b.fillStyle=tg;b.fillRect(0,0,W,210);
    /* beam */
    b.fillStyle='#5a3a20';b.fillRect(112,128,416,18);
    b.fillStyle='#7d5330';b.fillRect(112,128,416,7);
    b.fillStyle='#402814';b.fillRect(150,146,16,54);b.fillRect(474,146,16,54);
    b.strokeStyle='rgba(0,0,0,.25)';b.lineWidth=1;
    for(let x=130;x<520;x+=34){b.beginPath();b.moveTo(x,130);b.lineTo(x+8,145);b.stroke();}
    /* miner */
    b.fillStyle='#e8b78e';b.beginPath();b.arc(PX,60,17,0,7);b.fill();
    b.fillStyle='#f0c02c';b.beginPath();b.arc(PX,56,20,Math.PI,0);b.fill();b.fillRect(PX-22,52,44,6);
    b.fillStyle='#fff6c0';b.beginPath();b.arc(PX,44,6,0,7);b.fill();
    b.fillStyle='rgba(255,246,192,.18)';b.beginPath();b.arc(PX,44,22,0,7);b.fill();
    b.fillStyle='#2f6fbf';rr(b,PX-20,74,40,48,9);b.fill();
    b.fillStyle='#255a9b';b.fillRect(PX-20,96,40,8);
    b.strokeStyle='#e8b78e';b.lineWidth=7;b.lineCap='round';
    b.beginPath();b.moveTo(PX-14,82);b.lineTo(PX-5,124);b.moveTo(PX+14,82);b.lineTo(PX+5,124);b.stroke();
    b.fillStyle='#c8b48f';b.beginPath();b.arc(PX,126,7,0,7);b.fill();
  })();
  /* ---- items ---- */
  const TYPES=[
    {k:'goldS',r:19,w:1.0,val:50,p:38},
    {k:'goldB',r:33,w:2.8,val:120,p:18},
    {k:'rock',r:28,w:3.6,val:15,p:22},
    {k:'gem',r:18,w:0.5,val:250,p:9},
    {k:'bag',r:21,w:1.5,val:0,p:13}
  ];
  const pick=()=>{
    let t=0;TYPES.forEach(x=>t+=x.p);
    let r=Math.random()*t;
    for(const x of TYPES){r-=x.p;if(r<=0)return x;}
    return TYPES[0];
  };
  const spawnOne=()=>{
    const t=pick();
    for(let a=0;a<60;a++){
      const x=44+Math.random()*(W-88),y=268+Math.random()*(H-268-52);
      let bad=false;
      for(const it of items){if(Math.hypot(it.x-x,it.y-y)<it.r+t.r+14){bad=true;break;}}
      if(!bad)return {k:t.k,r:t.r,w:t.w,val:t.val,x:x,y:y,seed:Math.floor(Math.random()*999)};
    }
    return null;
  };
  const spawn=n=>{for(let i=0;i<n;i++){const it=spawnOne();if(it)items.push(it);}};
  const drawItem=(it,x,y)=>{
    x=x==null?it.x:x;y=y==null?it.y:y;
    const R=it.r;
    g.save();g.translate(x,y);
    if(it.k==='goldS'||it.k==='goldB'){
      const n=9,pts=[];
      for(let i=0;i<n;i++){
        const a=i/n*Math.PI*2,r2=R*(0.8+((it.seed+i*7)%11)/36);
        pts.push([Math.cos(a)*r2,Math.sin(a)*r2*0.86]);
      }
      g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();
      const gd=g.createRadialGradient(-R*0.35,-R*0.45,R*0.15,0,0,R*1.15);
      gd.addColorStop(0,'#ffe98a');gd.addColorStop(.45,'#f5c21f');gd.addColorStop(1,'#a9740a');
      g.fillStyle=gd;g.fill();
      g.strokeStyle='rgba(90,55,0,.7)';g.lineWidth=2;g.stroke();
      g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.ellipse(-R*0.3,-R*0.42,R*0.24,R*0.13,-0.6,0,7);g.fill();
    } else if(it.k==='rock'){
      const n=8,pts=[];
      for(let i=0;i<n;i++){
        const a=i/n*Math.PI*2,r2=R*(0.82+((it.seed+i*5)%9)/28);
        pts.push([Math.cos(a)*r2,Math.sin(a)*r2*0.9]);
      }
      g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();
      const gd=g.createRadialGradient(-R*0.4,-R*0.5,R*0.2,0,0,R*1.2);
      gd.addColorStop(0,'#9aa0a6');gd.addColorStop(.6,'#6b7075');gd.addColorStop(1,'#3d4145');
      g.fillStyle=gd;g.fill();
      g.strokeStyle='rgba(20,20,20,.55)';g.lineWidth=2;g.stroke();
      g.fillStyle='rgba(0,0,0,.22)';
      for(let i=0;i<5;i++){const a=(it.seed+i*61)%360*Math.PI/180;g.beginPath();g.arc(Math.cos(a)*R*0.42,Math.sin(a)*R*0.4,R*0.09,0,7);g.fill();}
    } else if(it.k==='gem'){
      g.beginPath();g.moveTo(0,-R);g.lineTo(R*0.95,-R*0.18);g.lineTo(0,R);g.lineTo(-R*0.95,-R*0.18);g.closePath();
      const gd=g.createLinearGradient(-R,-R,R,R);
      gd.addColorStop(0,'#d8f8ff');gd.addColorStop(.5,'#3fd6f2');gd.addColorStop(1,'#0e7fa8');
      g.fillStyle=gd;g.fill();
      g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1.6;g.stroke();
      g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1;
      g.beginPath();g.moveTo(-R*0.95,-R*0.18);g.lineTo(R*0.95,-R*0.18);g.moveTo(0,-R);g.lineTo(0,R);g.stroke();
      g.fillStyle='#fff';g.beginPath();g.arc(-R*0.32,-R*0.45,R*0.16,0,7);g.fill();
    } else {
      g.fillStyle='#8a5a2b';
      g.beginPath();g.moveTo(-R*0.8,-R*0.5);g.quadraticCurveTo(-R*1.05,R*0.6,-R*0.35,R*0.85);
      g.lineTo(R*0.35,R*0.85);g.quadraticCurveTo(R*1.05,R*0.6,R*0.8,-R*0.5);
      g.quadraticCurveTo(0,-R*0.9,-R*0.8,-R*0.5);g.closePath();g.fill();
      g.fillStyle='#a9743f';g.beginPath();g.ellipse(0,-R*0.5,R*0.8,R*0.2,0,0,7);g.fill();
      g.strokeStyle='#5c3a1a';g.lineWidth=3;g.beginPath();g.moveTo(-R*0.72,-R*0.42);g.quadraticCurveTo(0,-R*0.18,R*0.72,-R*0.42);g.stroke();
      g.fillStyle='#ffe98a';
      const s=R*0.3;
      g.beginPath();
      for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr3=i%2?R*0.13:s;g.lineTo(Math.cos(a)*rr3,Math.sin(a)*rr3+R*0.1);}
      g.closePath();g.fill();
    }
    g.restore();
  };
  const claw=(hx,hy,open)=>{
    g.save();g.translate(hx,hy);g.rotate(-ang);
    const o=open?1:0.3;
    g.lineCap='round';g.lineJoin='round';
    g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=11;
    g.beginPath();g.moveTo(-12,-1);g.quadraticCurveTo(-21*o,12,-8*o,23);g.stroke();
    g.beginPath();g.moveTo(12,-1);g.quadraticCurveTo(21*o,12,8*o,23);g.stroke();
    g.strokeStyle='#e7edf4';g.lineWidth=6;
    g.beginPath();g.moveTo(-12,-1);g.quadraticCurveTo(-21*o,12,-8*o,23);g.stroke();
    g.beginPath();g.moveTo(12,-1);g.quadraticCurveTo(21*o,12,8*o,23);g.stroke();
    g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=13;
    g.beginPath();g.moveTo(0,-14);g.lineTo(0,4);g.stroke();
    g.strokeStyle='#cfd7e0';g.lineWidth=8;
    g.beginPath();g.moveTo(0,-14);g.lineTo(0,4);g.stroke();
    g.fillStyle='#9aa4b0';g.beginPath();g.arc(0,-8,6,0,7);g.fill();
    g.restore();
  };
  const paint=()=>{
    g.clearRect(0,0,W,H);
    g.drawImage(bg,0,0);
    for(const it of items)if(it!==held)drawItem(it);
    const hx=PX+Math.sin(ang)*len,hy=PY+Math.cos(ang)*len;
    g.strokeStyle='#e6dfd0';g.lineWidth=4;g.beginPath();g.moveTo(PX,PY);g.lineTo(hx,hy);g.stroke();
    g.strokeStyle='rgba(90,75,50,.5)';g.lineWidth=1;g.setLineDash([4,8]);
    g.beginPath();g.moveTo(PX,PY);g.lineTo(hx,hy);g.stroke();g.setLineDash([]);
    if(held)drawItem(held,hx,hy);
    claw(hx,hy,state==='drop'||!held);
    for(const p of pops){
      g.save();
      g.globalAlpha=Math.min(1,p.t/18);
      g.font='bold 26px system-ui,sans-serif';g.textAlign='center';g.direction='ltr';
      g.fillStyle='#ffe066';g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=4;
      g.strokeText('+'+p.v,p.x,p.y);g.fillText('+'+p.v,p.x,p.y);
      g.restore();
    }
    for(const p of parts){
      g.globalAlpha=Math.max(0,p.t/22);
      g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill();
    }
    g.globalAlpha=1;
    if(over){g.fillStyle='rgba(4,8,14,.5)';g.fillRect(0,0,W,H);}
  };
  /* ---- flow ---- */
  const burst=(x,y,it)=>{
    for(let i=0;i<8;i++){
      parts.push({x:x,y:y,vx:(Math.random()-0.5)*2.4,vy:(Math.random()-0.5)*2.4,r:1.6+Math.random()*2.2,t:22,
        c:it.k==='rock'?'#8a8f95':it.k==='gem'?'#7fe8ff':'#ffd54a'});
    }
  };
  const hudBest=()=>{if(score>best){best=score;store.set('minerbest',best)}hud()};
  const collect=it=>{
    const i=items.indexOf(it);if(i>=0)items.splice(i,1);
    const val=it.k==='bag'?30+rand(271):it.val;
    score+=val;
    pops.push({x:it.x,y:it.y,v:val,t:38});
    if(val>=200){beep(920,.06);later(70,()=>beep(1180,.08))}else beep(620,.06);
    hudBest();
    if(items.length<10)spawn(10-items.length);
  };
  const maxLen=()=>{
    const dx=Math.sin(ang),dy=Math.cos(ang);
    let t=1e9;
    if(dx>0.001)t=Math.min(t,(W-12-PX)/dx);
    if(dx<-0.001)t=Math.min(t,(12-PX)/dx);
    if(dy>0.001)t=Math.min(t,(H-12-PY)/dy);
    return t;
  };
  const tryDrop=()=>{
    if(over||state!=='swing')return;
    started=true;state='drop';beep(480,.05);
    const h=$('#mhint');if(h)h.style.display='none';
  };
  const tick=()=>{
    if(!over){
      if(state==='swing'){
        if(!frozen){angT+=0.016*SPD;ang=Math.sin(angT)*SW;}
      } else if(state==='drop'){
        len+=620*0.016;
        const hx=PX+Math.sin(ang)*len,hy=PY+Math.cos(ang)*len;
        let hit=null;
        for(const it of items){if(Math.hypot(it.x-hx,it.y-hy)<it.r+11){hit=it;break;}}
        if(hit){held=hit;state='pull';beep(300,.05);burst(hx,hy,hit);}
        else if(len>=maxLen()){state='pull';beep(220,.04);}
      } else if(state==='pull'){
        const w=held?held.w:1.4;
        len-=Math.max(150,900/w)*0.016;
        if(len<=BASE){
          len=BASE;
          if(held){const h=held;held=null;collect(h);}
          state='swing';
        }
      }
    }
    pops=pops.filter(p=>{p.t--;p.y-=0.7;return p.t>0});
    parts=parts.filter(p=>{p.t--;p.x+=p.vx;p.y+=p.vy;p.vy+=0.06;return p.t>0});
    paint();
  };
  const end=()=>{
    over=true;
    const hh=$('#mhint');if(hh)hh.style.display='none';
    if(score>best){best=score;store.set('minerbest',best)}
    hud();
    const p=$('#mend');
    if(p){
      p.style.display='block';p.className='panel';
      p.innerHTML='<div style="text-align:center;font-size:17px;font-weight:800;margin-bottom:6px">قفلت المنجم</div><div style="text-align:center;font-size:34px;font-weight:900;color:#ffd54a">'+score+'</div><div style="text-align:center;font-size:14px;opacity:.85;margin-bottom:8px">أحسن نتيجة '+best+'</div><button class="btn" id="mrep" style="margin-top:8px">العب تاني</button>';
      const b=$('#mrep');if(b)b.onclick=()=>openGame('miner');
    }
    beep(420,.2);later(120,()=>beep(300,.25));
  };
  cv.addEventListener('pointerdown',e=>{tryDrop();if(e&&e.preventDefault)e.preventDefault();});
  cv.addEventListener('click',()=>{if(over)openGame('miner');});
  window.__miner=()=>({items:()=>items.map(i=>({k:i.k,x:i.x,y:i.y,r:i.r,val:i.val,w:i.w})),score:()=>score,time:()=>time,state:()=>state,over:()=>over,best:()=>best,len:()=>len,ang:()=>ang,held:()=>held&&held.k,drop:tryDrop,
    aim:i=>{const it=items[i];if(!it)return;frozen=true;ang=Math.atan2(it.x-PX,it.y-PY);},
    force:o=>{if(o.score!=null){score=o.score;hud()}if(o.time!=null){time=o.time;hud()}if(o.len!=null)len=o.len;if(o.state)state=o.state;if(o.held!=null)held=items[o.held]||null;if(o.frozen!=null)frozen=o.frozen;},
    frame:tick,end:end});
  const init=()=>{
    score=0;time=60;over=false;started=false;len=BASE;angT=0;ang=0;state='swing';held=null;pops=[];parts=[];frozen=false;
    items=[];spawn(11);hud();
    every(16,tick);
    every(1000,()=>{if(over||!started)return;time--;hud();if(time<=0)end()});
  };
  init();
});
