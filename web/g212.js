/* ===== رمي الورق ===== */
add('paper','رمي الورق','🗑️','ألعاب مهارة','اسحب وارمي كورة الورق في السلة والريح بتحاول تلوّحها',el=>{
  const W=640,H=620,TAU=6.2831853,FL=520,BX=498,BW=112,BY=462,G=0.42,K=0.13;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('ppbest',0)||0;
  let score=0,misses=0,state='play',bx=140,by=352,vx=0,vy=0,ball=false,wind=0.4,gt=0,
      drag=null,trail=[],pops=[],parts=[],lidT=0,flash=0,loopOn=true,clock=Date.now(),shots=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>دخلت <b class="gold" id="pps" style="font-size:19px">0</b></span>
    <span>غلطات <b id="ppm" style="font-size:19px">0</b></span>
    <span>الأفضل <b class="gold" id="ppb" style="font-size:19px">${best}</b></span></div>
  <div class="row"><canvas id="ppv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0b1220;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">اسحب صباعك من الكورة في الاتجاه اللي عايز ترمي فيه وسيبه — الريح بتزق الكورة، فخد بالك منها</div>`;
  const cv=$('#ppv'),g=cv.getContext('2d');
  const upd=()=>{const a=$('#pps',el);if(a)a.textContent=score;const b=$('#ppm',el);if(b)b.textContent=misses;
    const c=$('#ppb',el);if(c)c.textContent=Math.max(best,score)};

  /* ---------- خلفية المكتب ---------- */
  const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
  (()=>{const b=bgc.getContext('2d');
    const wall=b.createLinearGradient(0,0,0,FL);wall.addColorStop(0,'#2b3350');wall.addColorStop(1,'#3c4666');
    b.fillStyle=wall;b.fillRect(0,0,W,FL);
    // شباك
    b.fillStyle='#8fa6c4';b.beginPath();if(b.roundRect)b.roundRect(360,60,200,150,10);else b.rect(360,60,200,150);b.fill();
    const sky=b.createLinearGradient(0,60,0,210);sky.addColorStop(0,'#7fd1f7');sky.addColorStop(1,'#c9ecff');
    b.fillStyle=sky;b.beginPath();if(b.roundRect)b.roundRect(368,68,184,134,8);else b.rect(368,68,184,134);b.fill();
    b.fillStyle='#fff';b.beginPath();b.arc(410,110,18,0,TAU);b.arc(436,116,13,0,TAU);b.fill();
    b.fillStyle='#8fa6c4';b.fillRect(456,68,8,134);b.fillRect(368,130,184,8);
    // ساعة
    b.fillStyle='#e8eef7';b.beginPath();b.arc(100,110,42,0,TAU);b.fill();
    b.fillStyle='#1b2438';b.beginPath();b.arc(100,110,34,0,TAU);b.fill();
    b.strokeStyle='#e8eef7';b.lineWidth=3;b.beginPath();b.moveTo(100,110);b.lineTo(100,88);b.moveTo(100,110);b.lineTo(116,118);b.stroke();
    // لوحة
    b.fillStyle='#f2c230';b.beginPath();if(b.roundRect)b.roundRect(230,86,100,74,6);else b.rect(230,86,100,74);b.fill();
    b.fillStyle='#1b2438';b.font='bold 20px system-ui,sans-serif';b.textAlign='center';b.fillText('OK',280,124);
    // سلك الريح
    b.fillStyle='#cfd8e6';b.beginPath();b.arc(584,196,34,0,TAU);b.fill();
    b.fillStyle='#8fa6c4';b.beginPath();b.arc(584,196,28,0,TAU);b.fill();
    // مكتب
    const desk=b.createLinearGradient(0,430,0,FL);desk.addColorStop(0,'#8a5a33');desk.addColorStop(1,'#6b4326');
    b.fillStyle=desk;b.fillRect(0,430,230,FL-430);
    b.fillStyle='#a06a3d';b.fillRect(0,430,230,12);
    b.fillStyle='#5b3a20';b.fillRect(196,442,16,78);
    // ورق على المكتب
    for(let i=0;i<4;i++){b.fillStyle=i%2?'#f4f6f8':'#e6ebf0';b.save();b.translate(40+i*6,404-i*4);b.rotate((i-1.5)*0.03);b.fillRect(0,0,64,46);b.restore()}
    // أرضية
    const fl=b.createLinearGradient(0,FL,0,H);fl.addColorStop(0,'#3a4252');fl.addColorStop(1,'#242b3c');
    b.fillStyle=fl;b.fillRect(0,FL,W,H-FL);
    b.fillStyle='rgba(255,255,255,.06)';b.fillRect(0,FL,W,4);
    for(let x=0;x<W;x+=70){b.fillStyle='rgba(0,0,0,.12)';b.fillRect(x,FL+6,2,H-FL)}
    // ظل السلة
    const sh=b.createRadialGradient(BX+BW/2,FL+4,8,BX+BW/2,FL+4,80);
    sh.addColorStop(0,'rgba(0,0,0,.4)');sh.addColorStop(1,'rgba(0,0,0,0)');
    b.fillStyle=sh;b.beginPath();b.ellipse(BX+BW/2,FL+4,80,14,0,0,TAU);b.fill();
  })();

  const drawBin=()=>{
    const wob=lidT>0?Math.sin(lidT*30)*3:0;
    g.save();g.translate(BX+BW/2+wob,0);
    // جسم السلة
    const bw=BW*0.94,bh=FL-BY;
    const bg=g.createLinearGradient(-bw/2,BY,bw/2,FL);
    bg.addColorStop(0,'#5c6b7a');bg.addColorStop(.5,'#39434f');bg.addColorStop(1,'#232a33');
    g.fillStyle=bg;g.beginPath();
    g.moveTo(-bw/2,BY);g.lineTo(bw/2,BY);g.lineTo(bw*0.38,FL);g.lineTo(-bw*0.38,FL);g.closePath();g.fill();
    // شبكة
    g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=1.6;
    for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(i*bw*0.13,BY+4);g.lineTo(i*bw*0.11,FL-4);g.stroke()}
    for(let y=BY+10;y<FL;y+=12){const t=(y-BY)/bh;g.beginPath();g.moveTo(-bw/2*(1-t*0.19),y);g.lineTo(bw/2*(1-t*0.19),y);g.stroke()}
    // حلقة الفوهة
    g.fillStyle='#7d8b99';g.beginPath();g.ellipse(0,BY,bw/2,bh*0.16,0,0,TAU);g.fill();
    g.fillStyle='#101820';g.beginPath();g.ellipse(0,BY,bw/2-8,bh*0.13,0,0,TAU);g.fill();
    g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;g.beginPath();g.ellipse(0,BY,bw/2-2,bh*0.15,0,Math.PI*1.05,Math.PI*1.95);g.stroke();
    g.restore();
  };

  const drawBall=(x,y,r,alpha)=>{
    g.save();g.globalAlpha=alpha===undefined?1:alpha;
    g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(x,y+r*0.9,r*0.9,r*0.32,0,0,TAU);g.fill();
    const pg=g.createRadialGradient(x-r*.35,y-r*.4,r*.2,x,y,r*1.15);
    pg.addColorStop(0,'#ffffff');pg.addColorStop(.6,'#eef2f6');pg.addColorStop(1,'#b9c6d2');
    g.fillStyle=pg;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();
    g.strokeStyle='rgba(120,140,160,.75)';g.lineWidth=1.3;
    g.beginPath();g.moveTo(x-r*.6,y-r*.1);g.lineTo(x-r*.1,y+r*.35);g.lineTo(x+r*.45,y-r*.05);g.stroke();
    g.beginPath();g.moveTo(x-r*.15,y-r*.7);g.lineTo(x+r*.1,y-r*.15);g.lineTo(x-r*.25,y+r*.3);g.stroke();
    g.beginPath();g.moveTo(x+r*.2,y+r*.55);g.lineTo(x+r*.55,y+r*.1);g.stroke();
    g.restore();
  };

  const draw=()=>{
    g.drawImage(bgc,0,0);
    // الريح
    g.save();
    for(let i=0;i<7;i++){
      const ph=((gt*Math.abs(wind)*1.6+i*0.14)%1);
      const x=(wind>0? ph*W : W-ph*W), y=140+((i*53)%260);
      g.strokeStyle='rgba(200,225,245,'+(0.35*(1-ph)).toFixed(2)+')';g.lineWidth=2;
      g.beginPath();g.moveTo(x,y);g.lineTo(x+(wind>0?26:-26),y);g.stroke();
      g.beginPath();g.moveTo(x+(wind>0?26:-26),y);g.lineTo(x+(wind>0?18:-18),y-4);g.stroke();
    }
    g.restore();
    // مروحة
    const fa=gt*Math.abs(wind)*6;
    g.save();g.translate(584,196);g.rotate(fa*(wind>0?1:-1));
    g.fillStyle='#cfd8e6';
    for(let i=0;i<3;i++){g.save();g.rotate(i*2.094);g.beginPath();g.ellipse(0,-13,6,14,0,0,TAU);g.fill();g.restore()}
    g.fillStyle='#4a5568';g.beginPath();g.arc(0,0,6,0,TAU);g.fill();
    g.restore();
    drawBin();
    // المسار
    for(const t of trail){g.globalAlpha=Math.max(0,t.l);g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(t.x,t.y,t.r,0,TAU);g.fill()}
    g.globalAlpha=1;
    // الكورة
    drawBall(bx,by,16);
    // سحب
    if(drag){
      const dvx=Math.max(-24,Math.min(24,(drag.x-drag.sx)*K)),dvy=Math.max(-24,Math.min(24,(drag.y-drag.sy)*K));
      let sx2=bx,sy2=by,svx=dvx,svy=dvy;
      for(let i=0;i<110;i++){
        svx+=wind*0.028;sy2+=svy;sx2+=svx;svy+=G;
        if(i%4===0){
          g.globalAlpha=Math.max(0.12,0.85-i/90);
          g.fillStyle='#ffffff';g.beginPath();g.arc(sx2,sy2,3.2,0,TAU);g.fill();
        }
        if(sy2>FL+6)break;
      }
      g.globalAlpha=1;
      g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2.5;
      g.beginPath();g.arc(sx2,sy2,11,0,TAU);g.stroke();
      g.beginPath();g.arc(sx2,sy2,3,0,TAU);g.fillStyle='rgba(255,255,255,.6)';g.fill();
      g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=2;g.setLineDash([6,5]);
      g.beginPath();g.moveTo(drag.sx,drag.sy);g.lineTo(drag.x,drag.y);g.stroke();g.setLineDash([]);
      const pw=Math.min(1,Math.hypot(drag.x-drag.sx,drag.y-drag.sy)/150);
      g.fillStyle='rgba(0,0,0,.35)';g.beginPath();if(g.roundRect)g.roundRect(24,H-56,180,18,9);else g.rect(24,H-56,180,18);g.fill();
      g.fillStyle=pw>0.8?'#ff7043':'#8ef0a8';g.beginPath();if(g.roundRect)g.roundRect(26,H-54,176*pw,14,7);else g.rect(26,H-54,176*pw,14);g.fill();
    }
    // أرقام
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    for(const p of pops){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.font='bold 30px system-ui,-apple-system,sans-serif';g.fillText(p.txt,p.x,p.y);g.globalAlpha=1}
    for(const p of parts){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()}
    g.globalAlpha=1;
    if(state==='over'){
      g.fillStyle='rgba(6,10,20,.76)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#fff';g.font='bold 38px system-ui,-apple-system,sans-serif';
      g.fillText('خلصت المحاولات',W/2,H/2-92);
      g.fillStyle='#ffd166';g.font='bold 46px system-ui,-apple-system,sans-serif';
      g.fillText(score+'',W/2,H/2-30);
      g.fillStyle='#cfd8e6';g.font='bold 22px system-ui,-apple-system,sans-serif';
      g.fillText('دخلت · الأفضل '+Math.max(best,score),W/2,H/2+18);
      const tw=g.measureText('تاني').width+56;
      g.fillStyle='rgba(255,255,255,.93)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+58,tw,52,26);else g.rect(W/2-tw/2,H/2+58,tw,52);
      g.fill();
      g.fillStyle='#0d2b20';g.font='bold 28px system-ui,-apple-system,sans-serif';
      g.fillText('تاني',W/2,H/2+85);
    }
  };

  /* ---------- المنطق ---------- */
  const reset=()=>{score=0;misses=0;state='play';bx=150;by=415;vx=0;vy=0;ball=false;trail=[];pops=[];parts=[];drag=null;wind=rr(-0.8,0.8);lidT=0;upd()};
  const newGame=()=>reset();
  const shoot=(v_x,v_y)=>{
    if(state!=='play'||ball)return;
    vx=Math.max(-26,Math.min(26,v_x));vy=Math.max(-26,Math.min(26,v_y));
    ball=true;trail=[];beep(420,.05);
  };
  const miss=()=>{
    misses++;ball=false;
    pops.push({x:bx,y:by-20,txt:'غلط',life:1,col:'#ff8a80'});
    beep(180,.14);
    if(misses>=3){state='over';if(score>best){best=score;store.set('ppbest',best)}}
    upd();
    if(state==='play'){bx=150;by=415;vx=0;vy=0;wind=rr(-0.8,0.8);}
  };
  const scoreIt=()=>{
    score++;ball=false;lidT=1;
    pops.push({x:BX+BW/2,y:BY-40,txt:'دخلت!',life:1,col:'#8ef0a8'});
    for(let i=0;i<16;i++)parts.push({x:BX+BW/2+rr(-30,30),y:BY+rr(-6,10),vx:rr(-2.4,2.4),vy:rr(-4,-1),r:rr(2,5),life:1,col:i%2?'#e8f4ff':'#b9d8ea'});
    beep(820,.1);upd();
    bx=150;by=415;vx=0;vy=0;wind=rr(-0.8,0.8);
  };
  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    for(const p of parts){p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=0.25*dt*60;p.life-=dt*1.5}
    parts=parts.filter(p=>p.life>0);
    for(const p of pops){p.y-=32*dt;p.life-=dt*1.2}
    pops=pops.filter(p=>p.life>0);
    for(const t of trail)t.l-=dt*1.4;
    trail=trail.filter(t=>t.l>0);
    if(lidT>0)lidT=Math.max(0,lidT-dt*2);
    if(state!=='play')return;
    if(!ball)return;
    vx+=wind*0.028*dt*60;
    bx+=vx*dt*60;by+=vy*dt*60;vy+=G*dt*60;
    if(trail.length===0||Math.hypot(bx-trail[0].x,by-trail[0].y)>7)trail.unshift({x:bx,y:by,r:rr(2,4),l:0.6});
    if(trail.length>18)trail.length=18;
    // دخلت السلة؟
    if(vy>0&&by>=BY&&by<=BY+16&&bx>BX+6&&bx<BX+BW-6){scoreIt();return}
    // خبطت في جسم السلة
    if(by>BY+6&&by<FL&&bx>BX+4&&bx<BX+BW-4&&vy>0){vx*=-0.5;bx=BX-6;}
    if(bx<-20||bx>W+20||by>FL+10){miss();return}
    if(by>FL-14&&vy>0&&(bx<BX-6||bx>BX+BW+6)){miss();return}
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='over'){newGame();draw();return}
    if(ball)return;
    const q=pos(e);drag={sx:q[0],sy:q[1],x:q[0],y:q[1]};
    try{cv.setPointerCapture(e.pointerId)}catch(err){}
  });
  cv.addEventListener('pointermove',e=>{
    if(!drag)return;
    if(e.cancelable)e.preventDefault();
    const q=pos(e);drag.x=q[0];drag.y=q[1];
  });
  const up=(e)=>{
    if(!drag)return;
    const dx=drag.x-drag.sx,dy=drag.y-drag.sy;drag=null;
    if(Math.hypot(dx,dy)<18)return;
    shoot(dx*K,dy*K);
  };
  cv.addEventListener('pointerup',up);
  cv.addEventListener('pointercancel',()=>{drag=null});

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__pp={state:()=>state,score:()=>score,misses:()=>misses,ball:()=>({x:bx,y:by,vx,vy,inAir:ball}),
    shoot,setBall:(x,y)=>{bx=x;by=y},setWind:(v)=>{wind=v},wind:()=>wind,bin:{x:BX,y:BY,w:BW,floor:FL},
    aim:(tx,ty)=>{const dx=tx-bx,dy=ty-by;return [dx*K,dy*K]},
    step:(k)=>{for(let i=0;i<(k||1);i++)step(1/60)},reset,newGame,render:draw,
    off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()},best:()=>best};
});
