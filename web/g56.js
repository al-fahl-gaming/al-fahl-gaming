/* ===== غزو الفضاء ===== */
add('invaders','غزو الفضاء','👾','ألعاب أركيد','دمّر موجات الغزاة قبل ما توصل لك',el=>{
  const W=320,H=420;
  const start=()=>{el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>نقاط <b class="gold big" id="vs">0</b></span><span>موجة <b class="gold big" id="vw">1</b></span><span>أرواح <b class="gold big" id="vl">3</b></span></div><canvas id="cv" width="${W}" height="${H}" style="width:100%;max-width:320px;display:block;margin:0 auto;background:#05030f;border-radius:14px;touch-action:none"></canvas><div class="row" dir="ltr" style="justify-content:center;gap:8px;margin-top:6px"><button class="btn alt" id="bl2" style="width:auto;flex:1;padding:14px 0;margin:0">⬅</button><button class="btn" id="bf" style="width:auto;flex:1;padding:14px 0;margin:0">🔥 اضرب</button><button class="btn alt" id="br" style="width:auto;flex:1;padding:14px 0;margin:0">➡</button></div><div class="row" style="justify-content:center;gap:8px;margin-top:6px"><button class="btn alt sm" id="ivp">وقفة</button></div><p class="muted" style="text-align:center">حرّك صباعك على الشاشة (بتضرب لوحدها) أو استخدم الأزرار — والدروع اللي فوق بتمتص ضربات الغزاة</p>`;
    const cv=$('#cv'),g=cv.getContext('2d');let px=W/2,score=0,lives=3,wave=1,done=false,t=0,cool=0,dir=1,mv=0,hold=0,auto=false;
    let al=[],bl=[],eb=[],pt=[],rings=[],pops=[],ban=null,flash=0,mz=0,shake=0,sh=[],paused=false;
    const SHY=H-96,SHW=32;
    const COLS=['#ff5d73','#ffb03a','#5ddc8f','#4fb3ff'];
    const stars=Array.from({length:66},()=>({x:Math.random()*W,y:Math.random()*H,s:.25+Math.random()*1.25,z:Math.random()}));
    const bgC=document.createElement('canvas');bgC.width=W;bgC.height=H;
    (()=>{const b=bgC.getContext('2d');const lg=b.createLinearGradient(0,0,0,H);lg.addColorStop(0,'#050216');lg.addColorStop(.55,'#0c0730');lg.addColorStop(1,'#1a0a3d');b.fillStyle=lg;b.fillRect(0,0,W,H);
      let nb=b.createRadialGradient(W*.24,H*.2,4,W*.24,H*.2,160);nb.addColorStop(0,'rgba(126,62,224,.34)');nb.addColorStop(1,'rgba(126,62,224,0)');b.fillStyle=nb;b.fillRect(0,0,W,H);
      nb=b.createRadialGradient(W*.84,H*.64,4,W*.84,H*.64,140);nb.addColorStop(0,'rgba(40,150,225,.26)');nb.addColorStop(1,'rgba(40,150,225,0)');b.fillStyle=nb;b.fillRect(0,0,W,H);
      nb=b.createRadialGradient(W*.5,H*1.02,4,W*.5,H*1.02,150);nb.addColorStop(0,'rgba(255,90,150,.14)');nb.addColorStop(1,'rgba(255,90,150,0)');b.fillStyle=nb;b.fillRect(0,0,W,H);
      const vg=b.createRadialGradient(W/2,H*.46,H*.34,W/2,H*.46,H*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(2,0,12,.6)');b.fillStyle=vg;b.fillRect(0,0,W,H)})();
    const boom=(x,y,c,n)=>{for(let i=0;i<n;i++){const an=Math.random()*6.283,v=.7+Math.random()*3.4;pt.push({x,y,vx:Math.cos(an)*v,vy:Math.sin(an)*v,l:18+Math.random()*12,c})}rings.push({x,y,r:3,c,l:1})};
    const pop=(x,y,txt)=>pops.push({x,y,txt,l:42});
    const spawn=()=>{al=[];for(let r=0;r<4;r++)for(let c=0;c<8;c++)al.push({x:30+c*32,y:50+r*28,a:1,r});dir=1;bl=[];eb=[];ban={l:85};sh=[{x:W*.25,hp:4},{x:W*.5,hp:4},{x:W*.75,hp:4}]};spawn();
    const setX=e=>{const rc=cv.getBoundingClientRect();const tt=e.touches?e.touches[0]:e;px=Math.max(14,Math.min(W-14,(tt.clientX-rc.left)*W/rc.width));auto=true;e.preventDefault&&e.preventDefault()};
    listen(cv,'pointermove',setX);listen(cv,'touchmove',setX,{passive:false});
    const fire=()=>{if(cool<=0&&bl.length<3){bl.push({x:px,y:H-48});cool=14;mz=5;beep(900,.03)}};
    const btn=(id,f)=>{const b=$(id);listen(b,'pointerdown',e=>{e.preventDefault();f(true)});listen(b,'pointerup',()=>f(false));listen(b,'pointerleave',()=>f(false))};
    btn('#bl2',d=>{mv=d?-1:0;auto=false});btn('#br',d=>{mv=d?1:0;auto=false});btn('#bf',d=>{hold=d?1:0;if(d)fire()});
    const pbtn=$('#ivp');if(pbtn)listen(pbtn,'click',()=>togglePause());
    const togglePause=()=>{if(done)return false;paused=!paused;const b=$('#ivp');if(b)b.textContent=paused?'استمرار':'وقفة';beep(paused?420:640,.06);
      if(paused){g.save();g.fillStyle='rgba(4,2,14,.62)';g.fillRect(0,0,W,H);g.fillStyle='#9fe8ff';g.font='bold 22px system-ui,sans-serif';g.textAlign='center';g.fillText('وقفة',W/2,H/2-4);g.font='13px system-ui,sans-serif';g.fillStyle='#cfe6ff';g.fillText('دوس «استمرار» تكمل',W/2,H/2+20);g.restore()}
      return true};
    window.__iv=()=>({pt:()=>pt.length,px,score,lives,wave,done,alive:al.filter(a=>a.a).length,aliens:al.filter(a=>a.a).map(a=>a.x),setPx:v=>{px=v},fire,state:()=>({t}),
      shields:()=>sh.map(s=>s.hp),shY:()=>SHY,shX:()=>sh.map(s=>s.x),paused:()=>paused,pause:togglePause,eb:()=>eb.length,addEb:(x,y)=>{eb.push({x,y});return eb.length},ebY:()=>eb.map(b=>b.y)});
    const end=win=>{done=true;const best=Math.max(score,store.get('invbest',0));store.set('invbest',best);el.insertAdjacentHTML('beforeend',`<div class="panel pop"><div class="big bad">الغزاة وصلوا 😅 نقاطك ${score} · موجة ${wave} · أحسن ${best}</div></div><button class="btn" id="nw">العب تاني</button>`);$('#nw').onclick=start};
    every(16,()=>{if(done)return;if(paused)return;t++;cool--;
      if(!auto)px=Math.max(14,Math.min(W-14,px+mv*4.5));if(hold)fire();
      const live=al.filter(a=>a.a);const sp=(0.5+wave*0.15)*(1+(32-live.length)/20);
      let hit=false;live.forEach(a=>{a.x+=dir*sp;if(a.x<12||a.x>W-12)hit=true});if(hit){dir=-dir;live.forEach(a=>{a.y+=12;a.x+=dir*sp*2})}
      if(Math.random()<.02+wave*.004&&live.length){const a=live[Math.floor(Math.random()*live.length)];eb.push({x:a.x,y:a.y+8})}
      bl.forEach(b=>b.y-=7);bl=bl.filter(b=>b.y>0);eb.forEach(b=>b.y+=2.6+wave*.2);eb=eb.filter(b=>b.y<H);
      for(const b of bl)for(const a of live)if(a.a&&b.y>0&&Math.abs(b.x-a.x)<12&&Math.abs(b.y-a.y)<10){a.a=0;b.y=-9;score+=10+(3-a.r)*5;beep(500,.04);boom(a.x,a.y,COLS[a.r],14);pop(a.x,a.y-10,'+'+(10+(3-a.r)*5));break}
      bl=bl.filter(b=>b.y>0);
      for(const b of eb)if(b.y>SHY-2&&b.y<SHY+SHW){const s=sh.find(q=>q.hp>0&&Math.abs(b.x-q.x)<SHW/2+3);if(s){s.hp--;b.y=H+9;boom(b.x,SHY+6,s.hp>0?'#8ef0a8':'#ffb03a',10);beep(340,.03);pops.push({x:b.x,y:SHY-6,txt:s.hp>0?'-':'خلاص',l:26})}}
      eb=eb.filter(b=>b.y<H);
      for(const b of eb)if(Math.abs(b.x-px)<14&&b.y>H-40&&b.y<H-14){b.y=H+9;lives--;beep(200,.2);shake=10;flash=16;boom(px,H-28,'#4fc3f7',22);if(lives<=0){end();return}}
      if(live.some(a=>a.a&&a.y>H-70)){end();return}
      if(!al.some(a=>a.a)){wave++;score+=50;spawn();beep(1000,.1)}
      pt.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.06;p.l--});pt=pt.filter(p=>p.l>0);
      rings.forEach(r=>{r.r+=3.6;r.l-=.055});rings=rings.filter(r=>r.l>0);
      pops.forEach(p=>{p.y-=.8;p.l--});pops=pops.filter(p=>p.l>0);
      stars.forEach(q=>{q.y+=(.35+q.z*1.5)*q.s;if(q.y>H){q.y=-2;q.x=Math.random()*W}});if(shake>0)shake--;if(mz>0)mz--;
      g.save();if(shake>0)g.translate((Math.random()-.5)*shake*.8,(Math.random()-.5)*shake*.8);
      g.drawImage(bgC,0,0);
      stars.forEach(q=>{g.globalAlpha=.2+q.z*.65;g.fillStyle=q.z>.82?'#fff6d8':'#dbe8ff';const sz=q.z>.9?2:1;g.fillRect(q.x,q.y,sz,sz)});g.globalAlpha=1;
      rings.forEach(r=>{g.globalAlpha=Math.max(0,r.l);g.strokeStyle=r.c;g.lineWidth=.6+r.l*2.6;g.beginPath();g.arc(r.x,r.y,r.r,0,6.283);g.stroke()});g.globalAlpha=1;
      const bob=t*.06;
      al.forEach(a=>{if(!a.a)return;const col=COLS[a.r%4],x=a.x,y=a.y+Math.sin(bob+a.x*.15)*1.6;
        g.save();
        g.strokeStyle=col;g.globalAlpha=.8;g.lineWidth=1.6;
        for(let i=-1;i<=1;i++){const tx=x+i*5.5,w=Math.sin(t*.18+i*1.7+a.x*.1)*2;g.beginPath();g.moveTo(tx,y+6);g.quadraticCurveTo(tx+w,y+11,tx+w*1.7,y+15);g.stroke()}
        g.globalAlpha=1;
        g.fillStyle=col;
        g.beginPath();g.moveTo(x-8,y-2);g.lineTo(x-15,y+3);g.lineTo(x-8,y+7);g.closePath();g.fill();
        g.beginPath();g.moveTo(x+8,y-2);g.lineTo(x+15,y+3);g.lineTo(x+8,y+7);g.closePath();g.fill();
        g.shadowColor=col;g.shadowBlur=10;
        g.beginPath();g.ellipse(x,y,9.5,8,0,0,6.283);g.fill();
        g.shadowBlur=0;
        g.fillStyle='rgba(255,255,255,.32)';g.beginPath();g.ellipse(x-2.5,y-3,5,3.4,-.4,0,6.283);g.fill();
        g.fillStyle='rgba(10,4,26,.55)';g.beginPath();g.ellipse(x,y+4,7,3,0,0,6.283);g.fill();
        g.strokeStyle=col;g.lineWidth=1.3;g.beginPath();g.moveTo(x-4,y-7);g.lineTo(x-6.5,y-12.5);g.moveTo(x+4,y-7);g.lineTo(x+6.5,y-12.5);g.stroke();
        g.fillStyle='#fff';g.beginPath();g.arc(x-6.5,y-13,1.5,0,6.283);g.arc(x+6.5,y-13,1.5,0,6.283);g.fill();
        const ey=y-1+Math.sin(t*.09+a.x)*.6;
        g.fillStyle='#f7fbff';g.beginPath();g.ellipse(x-3.4,ey,2.7,3.1,0,0,6.283);g.ellipse(x+3.4,ey,2.7,3.1,0,0,6.283);g.fill();
        g.fillStyle='#120627';g.beginPath();g.arc(x-3.4,ey+.6,1.25,0,6.283);g.arc(x+3.4,ey+.6,1.25,0,6.283);g.fill();
        g.restore()});
      g.save();g.globalCompositeOperation='lighter';
      eb.forEach(b=>{const rgd=g.createRadialGradient(b.x,b.y,0,b.x,b.y,8);rgd.addColorStop(0,'rgba(255,255,255,.95)');rgd.addColorStop(.34,'rgba(255,110,140,.85)');rgd.addColorStop(1,'rgba(255,60,90,0)');g.fillStyle=rgd;g.beginPath();g.arc(b.x,b.y,8,0,6.283);g.fill();
        g.strokeStyle='rgba(255,120,150,.45)';g.lineWidth=2.2;g.beginPath();g.moveTo(b.x,b.y+2);g.lineTo(b.x,b.y-10);g.stroke()});
      bl.forEach(b=>{const lg=g.createLinearGradient(0,b.y-15,0,b.y+5);lg.addColorStop(0,'rgba(120,240,255,0)');lg.addColorStop(.55,'rgba(120,240,255,.55)');lg.addColorStop(1,'rgba(255,255,255,.95)');g.fillStyle=lg;g.fillRect(b.x-1.7,b.y-15,3.4,20);
        const hg=g.createRadialGradient(b.x,b.y,0,b.x,b.y,6);hg.addColorStop(0,'rgba(255,255,255,.9)');hg.addColorStop(1,'rgba(120,240,255,0)');g.fillStyle=hg;g.beginPath();g.arc(b.x,b.y,6,0,6.283);g.fill()});
      if(mz>0){const mg=g.createRadialGradient(px,H-46,0,px,H-46,10);mg.addColorStop(0,'rgba(255,255,255,'+(mz/5*.85)+')');mg.addColorStop(1,'rgba(120,240,255,0)');g.fillStyle=mg;g.beginPath();g.arc(px,H-46,10,0,6.283);g.fill()}
      g.restore();
      sh.forEach(s=>{if(s.hp<=0)return;const hpr=s.hp/4;g.save();
        const sg=g.createLinearGradient(0,SHY,0,SHY+SHW);sg.addColorStop(0,'rgba(142,240,168,'+(.55+.35*hpr)+')');sg.addColorStop(1,'rgba(30,120,90,'+(.5+.3*hpr)+')');
        g.fillStyle=sg;g.strokeStyle='rgba(200,255,220,'+(.45+.4*hpr)+')';g.lineWidth=1.4;
        g.beginPath();if(g.roundRect)g.roundRect(s.x-SHW/2,SHY,SHW,SHW,6);else g.rect(s.x-SHW/2,SHY,SHW,SHW);g.fill();g.stroke();
        g.strokeStyle='rgba(10,40,30,.55)';g.lineWidth=1;
        for(let k=1;k<s.hp;k++){const yy=SHY+k*(SHW/s.hp);g.beginPath();g.moveTo(s.x-SHW/2+3,yy);g.lineTo(s.x+SHW/2-3,yy);g.stroke()}
        g.restore()});
      const sy=H-22,fl=8+Math.random()*7;
      g.save();g.globalCompositeOperation='lighter';
      const eg=g.createRadialGradient(px,sy+9,0,px,sy+9,17);eg.addColorStop(0,'rgba(150,230,255,.75)');eg.addColorStop(.45,'rgba(60,140,255,.32)');eg.addColorStop(1,'rgba(60,140,255,0)');g.fillStyle=eg;g.beginPath();g.arc(px,sy+9,17,0,6.283);g.fill();g.restore();
      const fg=g.createLinearGradient(0,sy,0,sy+fl+10);fg.addColorStop(0,'#ffffff');fg.addColorStop(.3,'#9fe8ff');fg.addColorStop(1,'rgba(60,120,255,0)');g.fillStyle=fg;g.beginPath();g.moveTo(px-4,sy);g.quadraticCurveTo(px,sy+fl+10,px+4,sy);g.closePath();g.fill();
      g.fillStyle='#243a72';g.beginPath();g.moveTo(px-16,sy+5);g.lineTo(px-5,sy-6);g.lineTo(px-5,sy+3);g.closePath();g.fill();
      g.beginPath();g.moveTo(px+16,sy+5);g.lineTo(px+5,sy-6);g.lineTo(px+5,sy+3);g.closePath();g.fill();
      const hg2=g.createLinearGradient(px-8,0,px+8,0);hg2.addColorStop(0,'#16264f');hg2.addColorStop(.42,'#dff3ff');hg2.addColorStop(.58,'#a9dcff');hg2.addColorStop(1,'#16264f');
      g.fillStyle=hg2;g.beginPath();g.moveTo(px,sy-19);g.quadraticCurveTo(px+9,sy-6,px+7.5,sy+4);g.lineTo(px-7.5,sy+4);g.quadraticCurveTo(px-9,sy-6,px,sy-19);g.closePath();g.fill();
      g.strokeStyle='rgba(160,235,255,.65)';g.lineWidth=1;g.stroke();
      g.fillStyle='#ff6b81';g.beginPath();g.ellipse(px,sy-10,2.3,4.2,0,0,6.283);g.fill();
      g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(px-1,sy-13,1,1.6,0,0,6.283);g.fill();
      pt.forEach(p=>{g.globalAlpha=Math.min(1,p.l/16);g.fillStyle=p.c;const s=p.l>16?3:2;g.fillRect(p.x-s/2,p.y-s/2,s,s)});g.globalAlpha=1;
      if(pops.length){g.font='bold 12px system-ui,sans-serif';g.textAlign='center';pops.forEach(p=>{g.globalAlpha=Math.min(1,p.l/22);g.lineWidth=3;g.strokeStyle='rgba(8,3,22,.8)';g.strokeText(p.txt,p.x,p.y);g.fillStyle='#ffe680';g.fillText(p.txt,p.x,p.y)});g.globalAlpha=1}
      if(ban&&ban.l>0){const a=Math.min(1,ban.l/25);g.globalAlpha=a;g.textAlign='center';g.font='bold 24px system-ui,sans-serif';g.fillStyle='#9fe8ff';g.shadowColor='#3fa9ff';g.shadowBlur=20;g.fillText('WAVE '+wave,W/2,H/2-6);g.shadowBlur=0;g.globalAlpha=1;ban.l--}
      if(flash>0){g.fillStyle='rgba(255,60,80,'+(flash/50)+')';g.fillRect(-10,-10,W+20,H+20);flash--}
      g.restore();
      $('#vs').textContent=score;$('#vw').textContent=wave;$('#vl').textContent=lives});};
  start();
});
