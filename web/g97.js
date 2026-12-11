/* ===== الكويكبات ===== */
add('asteroids','الكويكبات','☄️','ألعاب أركيد','لف وانفخ الكويكبات واستنى ماتخبطش',el=>{
  const W=300,H=400;
  const start=()=>{let ship={x:W/2,y:H/2,a:-Math.PI/2,vx:0,vy:0,inv:120},bul=[],rocks=[],lives=3,score=0,lvl=1,key={l:0,r:0,t:0,f:0},cool=0,over=false,best=store.get('astbest',0),parts=[],rings=[],pops=[],flash=0,shake=0,tt=0,ban=null;
    const stars=Array.from({length:72},()=>({x:Math.random()*W,y:Math.random()*H,z:Math.random(),ph:Math.random()*6.28}));
    const bgC=document.createElement('canvas');bgC.width=W;bgC.height=H;
    (()=>{const b=bgC.getContext('2d');const lg=b.createLinearGradient(0,0,W*.4,H);lg.addColorStop(0,'#04030f');lg.addColorStop(.5,'#080a22');lg.addColorStop(1,'#120a2b');b.fillStyle=lg;b.fillRect(0,0,W,H);
      let nb=b.createRadialGradient(W*.78,H*.16,4,W*.78,H*.16,130);nb.addColorStop(0,'rgba(90,60,200,.28)');nb.addColorStop(1,'rgba(90,60,200,0)');b.fillStyle=nb;b.fillRect(0,0,W,H);
      nb=b.createRadialGradient(W*.16,H*.78,4,W*.16,H*.78,120);nb.addColorStop(0,'rgba(30,130,190,.22)');nb.addColorStop(1,'rgba(30,130,190,0)');b.fillStyle=nb;b.fillRect(0,0,W,H);
      const px=W*.9,py=H*.92,pr=52;const pg=b.createRadialGradient(px-pr*.35,py-pr*.4,pr*.1,px,py,pr);pg.addColorStop(0,'#5b4a86');pg.addColorStop(.55,'#2c2350');pg.addColorStop(1,'#0b0820');b.fillStyle=pg;b.beginPath();b.arc(px,py,pr,0,6.283);b.fill();
      b.strokeStyle='rgba(150,170,255,.18)';b.lineWidth=1.5;b.beginPath();b.arc(px,py,pr,0,6.283);b.stroke();
      const vg=b.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.82);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');b.fillStyle=vg;b.fillRect(0,0,W,H)})();
    const mk=(x,y,vx,vy,r,s)=>{const sh=[],cr=[];for(let i=0;i<12;i++)sh.push(r*(.7+((i*37+s*11)%5)/13));for(let i=0;i<4;i++){const a=Math.random()*6.28,d=Math.random()*.58;cr.push([Math.cos(a)*d,Math.sin(a)*d,.1+Math.random()*.16])}return{x,y,vx,vy,r,s,sh,cr,rot:Math.random()*6.28,rv:(Math.random()-.5)*.02}};
    const wave=()=>{rocks=[];const n=2+lvl;for(let i=0;i<n;i++){let x,y;do{x=Math.random()*W;y=Math.random()*H}while(Math.hypot(x-ship.x,y-ship.y)<110);const a=Math.random()*7;rocks.push(mk(x,y,Math.cos(a)*(.6+lvl*.12),Math.sin(a)*(.6+lvl*.12),26,0))}ban={l:80}};
    wave();
    el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>نقاط <b class="gold big" id="sc">0</b></span><span id="lv">♥♥♥</span><span>موجة <b class="gold big" id="wv">1</b></span></div><canvas id="cv" width="${W}" height="${H}" style="width:100%;max-width:300px;display:block;margin:0 auto;background:#02010a;border-radius:10px;touch-action:none"></canvas><div dir="ltr" class="row" style="justify-content:center;gap:6px;margin-top:6px"><button class="btn alt" id="bl" style="width:20%">◀</button><button class="btn alt" id="br" style="width:20%">▶</button><button class="btn" id="bt" style="width:26%">دفع</button><button class="btn" id="bf" style="width:26%;background:#c62828">ضرب</button></div><p class="muted" style="text-align:center">لف بالأسهم، «دفع» للدفع، «ضرب» للضرب. الكيبورد: الأسهم + مسافة.</p>`;
    const hold=(id,k)=>{const b=$(id);listen(b,'pointerdown',e=>{e.preventDefault();key[k]=1});listen(b,'pointerup',()=>key[k]=0);listen(b,'pointerleave',()=>key[k]=0)};hold('#bl','l');hold('#br','r');hold('#bt','t');hold('#bf','f');
    listen(document,'keydown',e=>{if(e.key==='ArrowLeft')key.l=1;if(e.key==='ArrowRight')key.r=1;if(e.key==='ArrowUp')key.t=1;if(e.key===' '){key.f=1;e.preventDefault()}});listen(document,'keyup',e=>{if(e.key==='ArrowLeft')key.l=0;if(e.key==='ArrowRight')key.r=0;if(e.key==='ArrowUp')key.t=0;if(e.key===' ')key.f=0});
    const cv=$('#cv'),g=cv.getContext('2d'),wrap=(o)=>{if(o.x<0)o.x+=W;if(o.x>W)o.x-=W;if(o.y<0)o.y+=H;if(o.y>H)o.y-=H};
    const boom=(x,y)=>{for(let i=0;i<10;i++){const a=Math.random()*7,v=.8+Math.random()*2.6;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:20+Math.random()*12})}rings.push({x,y,r:3,l:1})};
    const pop=(x,y,s)=>pops.push({x,y,s,l:44,jx:(Math.random()-.5)*16,jy:(Math.random()-.5)*10});
    const hud=()=>{$('#sc').textContent=score;$('#lv').textContent='♥'.repeat(Math.max(0,lives));$('#wv').textContent=lvl};
    const step=()=>{if(over)return;tt++;if(key.l)ship.a-=.08;if(key.r)ship.a+=.08;if(key.t){ship.vx+=Math.cos(ship.a)*.12;ship.vy+=Math.sin(ship.a)*.12}ship.vx*=.99;ship.vy*=.99;ship.x+=ship.vx;ship.y+=ship.vy;wrap(ship);if(ship.inv>0)ship.inv--;
      cool--;if(key.f&&cool<=0&&bul.length<5){bul.push({x:ship.x+Math.cos(ship.a)*12,y:ship.y+Math.sin(ship.a)*12,vx:Math.cos(ship.a)*5+ship.vx,vy:Math.sin(ship.a)*5+ship.vy,t:60});cool=12;beep(700,.02)}
      for(const b of bul){b.x+=b.vx;b.y+=b.vy;wrap(b);b.t--}bul=bul.filter(b=>b.t>0);
      for(const r of rocks){r.x+=r.vx;r.y+=r.vy;r.rot+=r.rv;wrap(r)}
      const nr=[];for(const r of rocks){let hit=false;for(const b of bul)if(!b.dead&&Math.hypot(b.x-r.x,b.y-r.y)<r.r){b.dead=1;hit=true;break}
        if(hit){const add=r.s===0?20:r.s===1?50:100;score+=add;boom(r.x,r.y);pop(r.x,r.y,'+'+add);beep(200,.05);if(r.s<2)for(let i=0;i<2;i++){const a=Math.random()*7;nr.push(mk(r.x,r.y,Math.cos(a)*(1+lvl*.15+r.s*.4),Math.sin(a)*(1+lvl*.15+r.s*.4),r.r*.58,r.s+1))}}else nr.push(r)}
      rocks=nr;bul=bul.filter(b=>!b.dead);
      if(ship.inv<=0)for(const r of rocks)if(Math.hypot(r.x-ship.x,r.y-ship.y)<r.r+8){lives--;boom(ship.x,ship.y);beep(120,.3);flash=16;shake=9;ship={x:W/2,y:H/2,a:-Math.PI/2,vx:0,vy:0,inv:150};if(lives<=0){over=true;if(score>best)store.set('astbest',score);el.insertAdjacentHTML('beforeend',`<div class="panel pop"><div class="big bad">انتهت اللعبة! ${score} نقطة</div><div class="muted">الأفضل ${Math.max(best,score)}</div></div><button class="btn" id="nw">العب تاني</button>`);$('#nw').onclick=start}break}
      if(!rocks.length&&!over){lvl++;score+=100;ship.inv=120;wave()}
      parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vx*=.97;p.vy*=.97;p.t--});parts=parts.filter(p=>p.t>0);
      rings.forEach(r=>{r.r+=3.2;r.l-=.05});rings=rings.filter(r=>r.l>0);
      pops.forEach(p=>{p.y-=.85;p.l--});pops=pops.filter(p=>p.l>0);
      stars.forEach(s=>{s.y+=.12+s.z*.5;if(s.y>H){s.y=-2;s.x=Math.random()*W}});
      if(shake>0)shake--;if(flash>0)flash--;hud()};
    const draw=()=>{g.save();if(shake>0)g.translate((Math.random()-.5)*shake*.7,(Math.random()-.5)*shake*.7);g.clearRect(0,0,W,H);g.drawImage(bgC,0,0);
      stars.forEach(s=>{const tw=.35+.45*Math.sin(tt*.05+s.ph);g.globalAlpha=Math.max(.08,tw*(.4+s.z*.6));g.fillStyle=s.z>.85?'#fff8dc':'#dce8ff';const z=s.z>.9?2:1;g.fillRect(s.x,s.y,z,z)});g.globalAlpha=1;
      rings.forEach(r=>{g.globalAlpha=Math.max(0,r.l);g.strokeStyle='rgba(255,220,150,.9)';g.lineWidth=.6+r.l*2.4;g.beginPath();g.arc(r.x,r.y,r.r,0,6.283);g.stroke()});g.globalAlpha=1;
      for(const r of rocks){g.save();g.translate(r.x,r.y);g.rotate(r.rot);g.scale(1.12,1.12);
        g.beginPath();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.lineTo(Math.cos(a)*r.sh[i],Math.sin(a)*r.sh[i])}g.closePath();
        const gr=g.createRadialGradient(-r.r*.45,-r.r*.5,r.r*.1,0,0,r.r*1.3);gr.addColorStop(0,'#787d95');gr.addColorStop(.42,'#41445a');gr.addColorStop(1,'#14151e');g.shadowColor='rgba(0,0,0,.85)';g.shadowBlur=9;g.shadowOffsetY=3;g.fillStyle=gr;g.fill();g.shadowBlur=0;g.shadowOffsetY=0;
        g.strokeStyle='rgba(198,222,255,.6)';g.lineWidth=1.5;g.stroke();
        r.cr.forEach(c=>{g.fillStyle='rgba(10,11,18,.7)';g.beginPath();g.arc(c[0]*r.r,c[1]*r.r,c[2]*r.r,0,6.283);g.fill();g.strokeStyle='rgba(210,225,255,.28)';g.lineWidth=1;g.stroke()});
        g.fillStyle='rgba(255,255,255,.1)';g.beginPath();g.ellipse(-r.r*.3,-r.r*.36,r.r*.3,r.r*.16,-.6,0,6.283);g.fill();
        g.restore()}
      g.save();g.globalCompositeOperation='lighter';
      bul.forEach(b=>{const l=Math.hypot(b.vx,b.vy)||1,ux=b.vx/l,uy=b.vy/l;
        const lg=g.createLinearGradient(b.x-ux*12,b.y-uy*12,b.x,b.y);lg.addColorStop(0,'rgba(255,230,120,0)');lg.addColorStop(.6,'rgba(255,225,110,.55)');lg.addColorStop(1,'rgba(255,255,220,.95)');g.strokeStyle=lg;g.lineWidth=2.4;g.beginPath();g.moveTo(b.x-ux*12,b.y-uy*12);g.lineTo(b.x,b.y);g.stroke();
        const hg=g.createRadialGradient(b.x,b.y,0,b.x,b.y,5);hg.addColorStop(0,'rgba(255,255,255,.95)');hg.addColorStop(1,'rgba(255,220,90,0)');g.fillStyle=hg;g.beginPath();g.arc(b.x,b.y,5,0,6.283);g.fill()});
      g.restore();
      if(!over){const blink=ship.inv>0&&ship.inv%12<6;if(!blink){g.save();g.translate(ship.x,ship.y);g.rotate(ship.a);g.scale(1.18,1.18);
        if(key.t){const fl=6+Math.random()*7;const fg=g.createLinearGradient(-8,0,-8-fl,0);fg.addColorStop(0,'rgba(255,255,255,.95)');fg.addColorStop(.35,'rgba(255,170,60,.8)');fg.addColorStop(1,'rgba(255,90,40,0)');g.fillStyle=fg;g.beginPath();g.moveTo(-7,-3.5);g.lineTo(-8-fl,0);g.lineTo(-7,3.5);g.closePath();g.fill()}
        const hg=g.createLinearGradient(-10,0,14,0);hg.addColorStop(0,'#0b2b4a');hg.addColorStop(.45,'#9fe4ff');hg.addColorStop(.7,'#d8f6ff');hg.addColorStop(1,'#2a6fa8');
        g.beginPath();g.moveTo(14,0);g.lineTo(-9,-9);g.lineTo(-4,0);g.lineTo(-9,9);g.closePath();g.fillStyle=hg;g.fill();
        g.strokeStyle='rgba(220,250,255,.9)';g.lineWidth=1.2;g.stroke();
        g.fillStyle='rgba(80,230,255,.85)';g.beginPath();g.ellipse(3,0,3.6,2.1,0,0,6.283);g.fill();
        g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(4.4,0,1.1,0,6.283);g.fill();
        g.restore()}
        if(ship.inv>0){const a=.25+.35*Math.sin(tt*.2);g.strokeStyle='rgba(90,220,255,'+a+')';g.lineWidth=1.6;g.setLineDash([4,5]);g.beginPath();g.arc(ship.x,ship.y,17,0,6.283);g.stroke();g.setLineDash([])}}
      g.save();g.globalCompositeOperation='lighter';
      parts.forEach(p=>{g.globalAlpha=Math.min(1,p.t/18);const c=p.t>16?'#fff3c4':p.t>9?'#ffb347':'#ff6a3d';g.fillStyle=c;g.fillRect(p.x-1.5,p.y-1.5,3,3)});g.globalAlpha=1;
      g.restore();
      if(pops.length){g.font='bold 12px system-ui,sans-serif';g.textAlign='center';pops.forEach(p=>{g.globalAlpha=Math.min(1,p.l/22);g.lineWidth=3;g.strokeStyle='rgba(4,2,14,.8)';g.strokeText(p.s,p.x+p.jx,p.y+p.jy);g.fillStyle='#ffe680';g.fillText(p.s,p.x+p.jx,p.y+p.jy)});g.globalAlpha=1}
      if(ban&&ban.l>0){const a=Math.min(1,ban.l/24);g.globalAlpha=a;g.textAlign='center';g.font='bold 20px system-ui,sans-serif';g.fillStyle='#9fe8ff';g.shadowColor='#3fa9ff';g.shadowBlur=18;g.fillText('WAVE '+lvl,W/2,H/2);g.shadowBlur=0;g.globalAlpha=1;ban.l--}
      if(flash>0){g.fillStyle='rgba(255,90,90,'+(flash/60)+')';g.fillRect(0,0,W,H)}
      g.restore()};
    every(16,()=>{step();draw()});
    window.__as=()=>({ship,rocks:()=>rocks,key,step,score:()=>score,lives:()=>lives,over:()=>over,lvl:()=>lvl,bul:()=>bul});draw()};
  start();
});
