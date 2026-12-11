/* ===== قطّع الفاكهة ===== */
add('slice','قطّع الفاكهة','🍉','ألعاب سرعة','اسحب صباعك على الفاكهة وهي طايرة وابعد عن القنابل',el=>{
  const W=300,H=400,FR=['🍉','🍊','🍎','🍋','🍇','🍓','🍍'];
  const start=()=>{
    el.innerHTML=`<div class="panel" style="text-align:center" id="sm"></div><div class="row"><canvas id="cv" width="${W}" height="${H}" style="background:#2b1a3d;border-radius:12px;max-width:100%;touch-action:none"></canvas></div><div class="row" style="justify-content:center"><button class="btn sm alt" id="nw">من الأول</button></div>`;
    const cv=$('#cv'),g=cv.getContext('2d');
    let F=[],halves=[],trail=[],score=0,lives=3,t=0,over=false,best=+(localStorage.getItem('fg_slice')||0),combo=0;
    let spl=[],pops=[],shake=0,flash=0,tk=0;
    const bgC=document.createElement('canvas');bgC.width=W;bgC.height=H;
    (()=>{const b=bgC.getContext('2d');const lg=b.createLinearGradient(0,0,W*.4,H);lg.addColorStop(0,'#241640');lg.addColorStop(.5,'#4a2350');lg.addColorStop(1,'#1a0e2e');b.fillStyle=lg;b.fillRect(0,0,W,H);
      let nb=b.createRadialGradient(W*.75,H*.18,6,W*.75,H*.18,150);nb.addColorStop(0,'rgba(255,120,90,.2)');nb.addColorStop(1,'rgba(255,120,90,0)');b.fillStyle=nb;b.fillRect(0,0,W,H);
      nb=b.createRadialGradient(W*.2,H*.72,6,W*.2,H*.72,150);nb.addColorStop(0,'rgba(120,90,255,.18)');nb.addColorStop(1,'rgba(120,90,255,0)');b.fillStyle=nb;b.fillRect(0,0,W,H);
      for(let i=0;i<16;i++){const x=Math.random()*W,y=Math.random()*H,r=8+Math.random()*26;const bg2=b.createRadialGradient(x,y,0,x,y,r);bg2.addColorStop(0,'rgba(255,210,160,.13)');bg2.addColorStop(1,'rgba(255,210,160,0)');b.fillStyle=bg2;b.beginPath();b.arc(x,y,r,0,6.283);b.fill()}
      const vg=b.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.85);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');b.fillStyle=vg;b.fillRect(0,0,W,H)})();
    const msg=()=>{$('#sm').textContent=over?`خلصت! نقطك ${score} | أحسن ${best}`:`نقط ${score} | ${'❤️'.repeat(lives)} | أحسن ${best}`};
    const spawn=()=>{const bomb=Math.random()<.16+Math.min(.1,score/600);F.push({x:40+Math.random()*(W-80),y:H+20,vx:(Math.random()-.5)*110,vy:-(330+Math.random()*120),r:22,e:bomb?'💣':FR[Math.floor(Math.random()*FR.length)],bomb,rot:0})};
    const JUICE={'🍉':'#ff5d73','🍊':'#ffb03a','🍎':'#ff4d4d','🍋':'#ffe066','🍇':'#b388ff','🍓':'#ff6b8a','🍍':'#ffd54a','💣':'#8d8d8d'};
    const splat=(x,y,e,n)=>{const c=JUICE[e]||'#fff';for(let i=0;i<n;i++){const a=Math.random()*6.283,v=1+Math.random()*3.4;spl.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:22+Math.random()*16,c,r:.8+Math.random()*2.2})}};
    const pop=(x,y,s,c)=>pops.push({x,y,s,c,l:46});
    const fruit=(e,r)=>{
      const s=r/22;g.save();g.scale(s,s);
      if(e==='🍉'){g.fillStyle='#2e7d32';g.beginPath();g.arc(0,0,21,0,Math.PI);g.fill();g.fillStyle='#e8f5e9';g.beginPath();g.arc(0,0,18,0,Math.PI);g.fill();const gr=g.createLinearGradient(0,-2,0,20);gr.addColorStop(0,'#ff6b81');gr.addColorStop(1,'#d81b3f');g.fillStyle=gr;g.beginPath();g.arc(0,0,15.5,0,Math.PI);g.fill();g.fillStyle='#2b1a24';for(let i=-2;i<=2;i++){g.beginPath();g.ellipse(i*5.5,6+Math.abs(i)*1.6,1.3,2,0,0,6.283);g.fill()}}
      else if(e==='🍊'){const gr=g.createRadialGradient(-6,-7,2,0,0,21);gr.addColorStop(0,'#ffd180');gr.addColorStop(.5,'#ffa000');gr.addColorStop(1,'#e65100');g.fillStyle=gr;g.beginPath();g.arc(0,0,19,0,6.283);g.fill();g.fillStyle='rgba(255,255,255,.22)';for(let i=0;i<14;i++){const a=Math.random()*6.283,d=Math.random()*15;g.beginPath();g.arc(Math.cos(a)*d,Math.sin(a)*d,.8,0,6.283);g.fill()}g.fillStyle='#43a047';g.beginPath();g.ellipse(6,-17,6,3,-.5,0,6.283);g.fill()}
      else if(e==='🍎'){const gr=g.createRadialGradient(-7,-8,2,0,0,21);gr.addColorStop(0,'#ff8a80');gr.addColorStop(.55,'#e53935');gr.addColorStop(1,'#8e0000');g.fillStyle=gr;g.beginPath();g.ellipse(0,1,18,19,0,0,6.283);g.fill();g.fillStyle='#5d4037';g.fillRect(-1.6,-24,3.2,8);g.fillStyle='#4caf50';g.beginPath();g.ellipse(7,-19,7,3.6,-.6,0,6.283);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(-7,-7,5,3.4,-.6,0,6.283);g.fill()}
      else if(e==='🍋'){const gr=g.createLinearGradient(-18,0,18,0);gr.addColorStop(0,'#fff59d');gr.addColorStop(.5,'#fdd835');gr.addColorStop(1,'#f9a825');g.fillStyle=gr;g.beginPath();g.ellipse(0,0,19,14,0,0,6.283);g.fill();g.fillStyle='#f57f17';g.beginPath();g.ellipse(18,0,2.6,3.4,0,0,6.283);g.ellipse(-18,0,2.6,3.4,0,0,6.283);g.fill();g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.ellipse(-4,-5,7,3.2,-.3,0,6.283);g.fill()}
      else if(e==='🍇'){const pos=[[0,-10],[-8,-3],[8,-3],[-4,4],[4,4],[0,11],[-11,4],[11,4]];pos.forEach((p,i)=>{const gr=g.createRadialGradient(p[0]-3,p[1]-3,1,p[0],p[1],8);gr.addColorStop(0,'#d1a3ff');gr.addColorStop(1,'#6a1b9a');g.fillStyle=gr;g.beginPath();g.arc(p[0],p[1],7,0,6.283);g.fill();g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.arc(p[0]-2,p[1]-2.5,1.6,0,6.283);g.fill()});g.fillStyle='#4caf50';g.beginPath();g.ellipse(3,-18,7,3.6,-.5,0,6.283);g.fill()}
      else if(e==='🍓'){const gr=g.createRadialGradient(-5,-8,2,0,0,20);gr.addColorStop(0,'#ff8a9b');gr.addColorStop(.6,'#e91e63');gr.addColorStop(1,'#880e4f');g.fillStyle=gr;g.beginPath();g.moveTo(0,20);g.bezierCurveTo(-16,8,-16,-8,0,-12);g.bezierCurveTo(16,-8,16,8,0,20);g.fill();g.fillStyle='#ffe082';for(let i=0;i<7;i++){const a=i/7*6.283;g.beginPath();g.ellipse(Math.cos(a)*7,Math.sin(a)*7+2,1.1,1.8,a,0,6.283);g.fill()}g.fillStyle='#43a047';g.beginPath();g.ellipse(0,-13,11,4,0,0,6.283);g.fill()}
      else if(e==='🍍'){const gr=g.createLinearGradient(0,-18,0,18);gr.addColorStop(0,'#ffe082');gr.addColorStop(1,'#f9a825');g.fillStyle=gr;g.beginPath();g.ellipse(0,2,13,17,0,0,6.283);g.fill();g.strokeStyle='rgba(180,120,0,.5)';g.lineWidth=1.2;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(-12,i*6+2);g.lineTo(12,i*6+2);g.stroke();g.beginPath();g.moveTo(i*5,-14);g.lineTo(i*5,18);g.stroke()}g.fillStyle='#2e7d32';g.beginPath();g.moveTo(0,-18);g.lineTo(-5,-30);g.lineTo(0,-26);g.lineTo(5,-32);g.lineTo(3,-18);g.closePath();g.fill()}
      else if(e==='💣'){const gr=g.createRadialGradient(-6,-7,2,0,0,21);gr.addColorStop(0,'#6b6b7a');gr.addColorStop(.5,'#2b2b36');gr.addColorStop(1,'#0b0b12');g.fillStyle=gr;g.beginPath();g.arc(0,2,17,0,6.283);g.fill();g.fillStyle='#4a4a58';g.fillRect(-4,-17,8,7);g.strokeStyle='#c8a165';g.lineWidth=2.4;g.beginPath();g.moveTo(0,-17);g.quadraticCurveTo(8,-26,4,-32);g.stroke();const sp=1.6+Math.random()*1.6;const sg=g.createRadialGradient(4,-33,0,4,-33,sp*4);sg.addColorStop(0,'#fff');sg.addColorStop(.4,'rgba(255,190,60,.9)');sg.addColorStop(1,'rgba(255,90,0,0)');g.fillStyle=sg;g.beginPath();g.arc(4,-33,sp*4,0,6.283);g.fill();g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.ellipse(-6,-4,4.6,3,-.6,0,6.283);g.fill()}
      g.restore()};
    const draw=()=>{g.save();if(shake>0)g.translate((Math.random()-.5)*shake*.7,(Math.random()-.5)*shake*.7);g.clearRect(0,0,W,H);g.drawImage(bgC,0,0);
      halves.forEach(h=>{g.save();g.globalAlpha=Math.max(0,h.l/20);g.translate(h.x,h.y);g.rotate(h.rot);g.beginPath();g.rect(h.s>0?0:-30,-30,30,60);g.clip();fruit(h.e,22);g.restore()});
      g.save();g.globalCompositeOperation='lighter';
      spl.forEach(p=>{g.globalAlpha=Math.min(1,p.l/22);g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.r,0,6.283);g.fill()});g.globalAlpha=1;g.restore();
      F.forEach(f=>{g.save();g.translate(f.x,f.y);g.rotate(f.rot);fruit(f.e,f.r);g.restore()});
      if(trail.length>1){g.save();g.lineCap='round';g.lineJoin='round';
        for(let pass=0;pass<2;pass++){g.strokeStyle=pass?'rgba(255,255,255,.95)':'rgba(150,220,255,.35)';g.lineWidth=pass?3:12;
          for(let i=1;i<trail.length;i++){g.globalAlpha=pass?(i/trail.length):(.25*i/trail.length);g.beginPath();g.moveTo(trail[i-1][0],trail[i-1][1]);g.lineTo(trail[i][0],trail[i][1]);g.stroke()}}
        g.globalAlpha=1;g.restore()}
      if(pops.length){g.font='bold 15px system-ui,sans-serif';g.textAlign='center';pops.forEach(p=>{g.globalAlpha=Math.min(1,p.l/24);g.lineWidth=3;g.strokeStyle='rgba(10,3,20,.75)';g.strokeText(p.s,p.x,p.y);g.fillStyle=p.c;g.fillText(p.s,p.x,p.y)});g.globalAlpha=1;g.textAlign='start'}
      if(flash>0){g.fillStyle='rgba(255,60,60,'+(flash/60)+')';g.fillRect(0,0,W,H)}
      if(over){g.fillStyle='rgba(6,3,16,.72)';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font='bold 26px system-ui,sans-serif';g.textAlign='center';g.fillText('انتهت اللعبة',W/2,H/2-8);g.font='bold 16px system-ui,sans-serif';g.fillStyle='#ffd54a';g.fillText(score+' نقطة',W/2,H/2+22);g.textAlign='start'}
      g.restore()};
    const end=()=>{over=true;if(score>best){best=score;localStorage.setItem('fg_slice',best)}msg()};
    const cut=(a,b)=>{if(over)return;let n=0;for(let i=F.length-1;i>=0;i--){const f=F[i];const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy||1;let u=((f.x-a[0])*dx+(f.y-a[1])*dy)/L;u=Math.max(0,Math.min(1,u));if(Math.hypot(a[0]+u*dx-f.x,a[1]+u*dy-f.y)<f.r+6){F.splice(i,1);if(f.bomb){beep(120,.25);lives--;score=Math.max(0,score-5);combo=0;shake=14;flash=16;splat(f.x,f.y,'💣',22);pop(f.x,f.y-14,'-5','#ff8a8a');if(lives<=0){end()}}else{n++;beep(600+n*80,.05);score++;splat(f.x,f.y,f.e,14);halves.push({x:f.x,y:f.y,e:f.e,s:1,rot:f.rot-.3,l:20},{x:f.x,y:f.y,e:f.e,s:-1,rot:f.rot+.3,l:20})}}}if(n>=2){score+=n;pop(a[0],a[1]-10,'+'+n*2,'#ffe680')}msg()};
    every(16,()=>{if(over){draw();return}t++;tk++;const rate=Math.max(26,60-Math.floor(score/5));if(t%rate===0){const k=1+(score>40?Math.floor(Math.random()*3):Math.floor(Math.random()*2));for(let i=0;i<k;i++)spawn()}
      F.forEach(f=>{f.x+=f.vx*.016;f.y+=f.vy*.016;f.vy+=520*.016;f.rot+=.04});
      F=F.filter(f=>{if(f.y>H+30&&f.vy>0){if(!f.bomb){lives--;if(lives<=0)end()}msg();return false}return true});
      halves.forEach(h=>{h.x+=h.s*1.5;h.y+=3;h.l--});halves=halves.filter(h=>h.l>0);
      spl.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.18;p.l--});spl=spl.filter(p=>p.l>0);
      pops.forEach(p=>{p.y-=.8;p.l--});pops=pops.filter(p=>p.l>0);
      if(shake>0)shake--;if(flash>0)flash--;
      if(trail.length)trail.shift();draw()});
    let last=null;const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
    listen(cv,'pointerdown',e=>{e.preventDefault();last=pos(e);trail=[last]});
    listen(cv,'pointermove',e=>{if(!last)return;const p=pos(e);cut(last,p);trail.push(p);if(trail.length>8)trail.shift();last=p});
    listen(cv,'pointerup',()=>{last=null});listen(cv,'pointerleave',()=>{last=null});
    listen($('#nw'),'click',start);
    window.__sl=()=>({F:()=>F,cut,s:()=>({score,lives,over}),W,H});
    msg();draw();
  };
  start();
});
