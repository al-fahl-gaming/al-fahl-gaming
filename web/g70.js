/* ===== صيد السمك ===== */
add('fishing','صيد السمك','🎣','ألعاب أركيد','نزّل الصنارة واصطاد أكبر عدد في دقيقة',el=>{
  const W=300,H=400,SURF=70,T=60;
  const KINDS=[{e:'🐟',p:10,w:1,sp:1.4},{e:'🐠',p:20,w:.6,sp:1.9},{e:'🐡',p:35,w:.35,sp:2.3},{e:'🦈',p:-30,w:.25,sp:2.6},{e:'🦑',p:50,w:.2,sp:1.2}];
  const start=()=>{el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>نقاط <b class="gold big" id="fsc">0</b></span><span>الوقت <b class="gold big" id="ftm">${T}</b></span><span>أحسن <b class="gold big">${store.get('fishbest',0)}</b></span></div><canvas id="cv" width="${W}" height="${H}" style="width:100%;max-width:300px;display:block;margin:0 auto;background:#0d47a1;border-radius:10px;touch-action:none"></canvas><p class="muted" style="text-align:center">حرّك صباعك يمين وشمال، واضغط عشان تنزّل الصنارة. 🦈 الحوت بيخصم نقط!</p>`;
    const cv=$('#cv'),g=cv.getContext('2d');let bx=W/2,hook=null,fishes=[],score=0,left=T,over=false,sp=0,flash=0;
    let tk=0,bub=[],spl=[],pops=[],got=0;
    for(let i=0;i<14;i++)bub.push({x:Math.random()*W,y:SURF+Math.random()*(H-SURF),r:1+Math.random()*2.4,v:.2+Math.random()*.5,ph:Math.random()*6.28});
    const rc=()=>cv.getBoundingClientRect();
    const mv=e=>{const t=e.touches?e.touches[0]:e;if(!hook)bx=Math.max(20,Math.min(W-20,(t.clientX-rc().left)*W/rc().width))};
    listen(cv,'pointermove',mv);listen(cv,'pointerdown',e=>{mv(e);drop()});
    const drop=()=>{if(over||hook)return;hook={x:bx,y:SURF,v:5,up:false,c:null};splash(bx,SURF,6);beep(500,.03)};
    const splash=(x,y,n)=>{for(let i=0;i<n;i++){const a=-Math.PI/2+(Math.random()-.5)*2.2,v=1+Math.random()*2.2;spl.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:16+Math.random()*10})}};
    const pop=(x,y,s,c)=>pops.push({x,y,s,c,l:48});
    const spawn=()=>{const tot=KINDS.reduce((a,k)=>a+k.w,0);let r=Math.random()*tot,k=KINDS[0];for(const kk of KINDS){r-=kk.w;if(r<0){k=kk;break}}const dir=Math.random()<.5?1:-1;fishes.push({k,x:dir>0?-20:W+20,y:SURF+60+Math.random()*(H-SURF-90),d:dir,ph:Math.random()*6.28})};
    window.__fs=()=>({score:()=>score,over:()=>over,bx:()=>bx,setBx:v=>{bx=v},hook:()=>hook&&{x:hook.x,y:hook.y},fishes:()=>fishes.map(f=>({x:f.x,y:f.y,e:f.k.e})),drop});
    const bodyCol=(k,i)=>{if(k.e==='🦈')return['#8f9aa8','#5b6673'];if(k.e==='🦑')return['#d48cff','#8e3fd1'];if(k.e==='🐡')return['#e7ef63','#a9b52c'];if(k.e==='🐠')return['#ffc14d','#f4741f'];return['#9fdcff','#4a9fd8']};
    const fishShape=(f)=>{const k=f.k,e=k.e;const s=e==='🦈'?1.9:e==='🦑'?1.25:e==='🐡'?1.1:1;
      g.save();g.translate(f.x,f.y);g.scale(f.d>0?-1:1,1);
      const wig=Math.sin(tk*.18+f.ph)*.35;
      if(e==='🦑'){g.save();g.rotate(.2);
        const gr=g.createLinearGradient(0,-8,0,10);gr.addColorStop(0,'#f0c2ff');gr.addColorStop(1,'#7b2fc4');g.fillStyle=gr;
        g.beginPath();g.ellipse(0,-1,8*s,7*s,0,0,6.283);g.fill();
        g.fillStyle='#c77dff';for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(i*3*s,5*s);g.quadraticCurveTo(i*3*s+Math.sin(tk*.3+i)*2*s,10*s,i*3*s+Math.sin(tk*.3+i)*3*s,15*s);g.quadraticCurveTo(i*3*s+1.4*s,10*s,i*3*s+1.6*s,5*s);g.fill()}
        g.fillStyle='#fff';g.beginPath();g.arc(3*s,-2*s,2*s,0,6.283);g.fill();g.fillStyle='#22102e';g.beginPath();g.arc(3.4*s,-2*s,1*s,0,6.283);g.fill();g.restore()}
      else if(e==='🦈'){const gr=g.createLinearGradient(0,-9*s,0,9*s);gr.addColorStop(0,'#a7b3c1');gr.addColorStop(1,'#4c5866');g.fillStyle=gr;
        g.beginPath();g.moveTo(18*s,0);g.quadraticCurveTo(6*s,-9*s,-10*s,-4*s);g.quadraticCurveTo(-16*s,-2*s,-18*s,-7*s);g.quadraticCurveTo(-14*s,0,-18*s,6*s);g.quadraticCurveTo(-6*s,5*s,18*s,0);g.closePath();g.fill();
        g.fillStyle='#3d4753';g.beginPath();g.moveTo(2*s,-7*s);g.lineTo(-2*s,-15*s);g.lineTo(-6*s,-6*s);g.closePath();g.fill();
        g.fillStyle='#f2f6ff';g.beginPath();g.moveTo(14*s,-1*s);g.lineTo(17*s,2*s);g.lineTo(13*s,2.5*s);g.closePath();g.fill();
        g.fillStyle='#111';g.beginPath();g.arc(11*s,-3*s,1.5*s,0,6.283);g.fill()}
      else if(e==='🐡'){const gr=g.createRadialGradient(-2*s,-3*s,1,0,0,10*s);gr.addColorStop(0,'#f6ffa1');gr.addColorStop(1,'#9aa521');g.fillStyle=gr;
        g.beginPath();g.arc(0,0,9*s,0,6.283);g.fill();
        g.strokeStyle='#c9d34a';g.lineWidth=1.6;for(let i=0;i<10;i++){const a=i/10*6.283;g.beginPath();g.moveTo(Math.cos(a)*8*s,Math.sin(a)*8*s);g.lineTo(Math.cos(a)*12*s,Math.sin(a)*12*s);g.stroke()}
        g.fillStyle='#6f7a14';g.beginPath();g.ellipse(-8*s,0,3*s,4*s,0,0,6.283);g.fill();
        g.fillStyle='#fff';g.beginPath();g.arc(4*s,-2*s,2.4*s,0,6.283);g.fill();g.fillStyle='#222';g.beginPath();g.arc(4.6*s,-2*s,1.2*s,0,6.283);g.fill()}
      else{const c=bodyCol(k),gr=g.createLinearGradient(0,-7*s,0,7*s);gr.addColorStop(0,c[0]);gr.addColorStop(1,c[1]);g.fillStyle=gr;
        g.beginPath();g.ellipse(0,0,11*s,6.5*s,0,0,6.283);g.fill();
        g.fillStyle=c[1];g.beginPath();g.moveTo(-10*s,0);g.lineTo(-17*s,-6*s+wig*4);g.lineTo(-16*s,0);g.lineTo(-17*s,6*s+wig*4);g.closePath();g.fill();
        g.beginPath();g.moveTo(-1*s,-6*s);g.quadraticCurveTo(2*s,-12*s,6*s,-6*s);g.closePath();g.fill();
        g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(2*s,-2.6*s,5*s,2*s,-.15,0,6.283);g.fill();
        g.fillStyle='#fff';g.beginPath();g.arc(6.5*s,-1.6*s,2.1*s,0,6.283);g.fill();g.fillStyle='#12232e';g.beginPath();g.arc(7.1*s,-1.6*s,1.05*s,0,6.283);g.fill()}
      g.restore()};
    every(16,()=>{if(over)return;tk++;if(tk%60===0){left--;$('#ftm').textContent=left;if(left<=0){over=true;const b=Math.max(score,store.get('fishbest',0));store.set('fishbest',b);el.insertAdjacentHTML('beforeend',`<div class="panel pop"><div class="big gold">خلص الوقت! نقاطك ${score}</div></div><button class="btn" id="nw">العب تاني</button>`);$('#nw').onclick=start;return}}
      if(fishes.length<7&&Math.random()<.03)spawn();
      fishes.forEach(f=>f.x+=f.d*f.k.sp);fishes=fishes.filter(f=>f.x>-40&&f.x<W+40);
      if(hook){if(!hook.up){hook.y+=hook.v;for(const f of fishes)if(Math.abs(f.x-hook.x)<18&&Math.abs(f.y-hook.y)<16){hook.c=f;fishes.splice(fishes.indexOf(f),1);hook.up=true;splash(hook.x,hook.y,8);break}if(hook.y>H-12)hook.up=true}else{hook.y-=hook.v*1.3;if(hook.c){hook.c.x=hook.x;hook.c.y=hook.y}if(hook.y<=SURF){if(hook.c){const p=hook.c.k.p;score=Math.max(0,score+p);flash=12;got++;splash(hook.x,SURF,12);pop(hook.x,SURF-16,(p>0?'+':'')+p,p>0?'#a5ffb0':'#ff8a8a');beep(p>0?800:200,.1);$('#fsc').textContent=score}hook=null}}}
      bub.forEach(b=>{b.y-=b.v;b.x+=Math.sin(tk*.02+b.ph)*.3;if(b.y<SURF+2){b.y=H-4;b.x=Math.random()*W}});
      spl.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.18;p.l--});spl=spl.filter(p=>p.l>0);
      pops.forEach(p=>{p.y-=.7;p.l--});pops=pops.filter(p=>p.l>0);
      if(flash>0)flash--;
      g.clearRect(0,0,W,H);
      const sky=g.createLinearGradient(0,0,0,SURF);sky.addColorStop(0,'#1b2a5e');sky.addColorStop(.55,'#5b4a86');sky.addColorStop(1,'#e8a06a');g.fillStyle=sky;g.fillRect(0,0,W,SURF);
      const sun=g.createRadialGradient(W*.78,SURF-14,2,W*.78,SURF-14,46);sun.addColorStop(0,'rgba(255,236,180,.95)');sun.addColorStop(.35,'rgba(255,190,120,.45)');sun.addColorStop(1,'rgba(255,160,90,0)');g.fillStyle=sun;g.beginPath();g.arc(W*.78,SURF-14,46,0,6.283);g.fill();
      g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.ellipse(W*.24,26,30,7,0,0,6.283);g.ellipse(W*.36,22,18,5,0,0,6.283);g.fill();
      g.fillStyle='rgba(255,255,255,.1)';g.beginPath();g.ellipse(W*.66,40,24,6,0,0,6.283);g.fill();
      g.beginPath();g.moveTo(0,SURF);for(let x=0;x<=W;x+=6)g.lineTo(x,SURF+Math.sin(x*.06+tk*.05)*2.6);g.lineTo(W,SURF+9);g.lineTo(0,SURF+9);g.closePath();
      const wg=g.createLinearGradient(0,SURF,0,H);wg.addColorStop(0,'#2f7fc4');wg.addColorStop(.25,'#155a9e');wg.addColorStop(1,'#04203f');g.fillStyle=wg;g.fillRect(0,SURF+4,W,H-SURF-4);
      g.save();g.globalCompositeOperation='lighter';
      for(let i=0;i<4;i++){const x0=20+i*72,a=.05+.03*Math.sin(tk*.03+i);g.fillStyle='rgba(160,225,255,'+a+')';g.beginPath();g.moveTo(x0,SURF);g.lineTo(x0+26,SURF);g.lineTo(x0+66,H);g.lineTo(x0-10,H);g.closePath();g.fill()}
      g.restore();
      g.strokeStyle='rgba(190,240,255,.55)';g.lineWidth=2;g.beginPath();for(let x=0;x<=W;x+=6)g.lineTo(x,SURF+Math.sin(x*.06+tk*.05)*2.6);g.stroke();
      g.fillStyle='rgba(12,40,70,.55)';g.fillRect(0,H-26,W,26);
      const sand=g.createLinearGradient(0,H-30,0,H);sand.addColorStop(0,'rgba(90,120,110,.35)');sand.addColorStop(1,'rgba(30,50,60,.7)');g.fillStyle=sand;g.fillRect(0,H-30,W,30);
      g.strokeStyle='rgba(80,190,140,.5)';g.lineWidth=3;for(let i=0;i<3;i++){const x=24+i*104,sw=Math.sin(tk*.03+i)*4;g.beginPath();g.moveTo(x,H-24);g.quadraticCurveTo(x+sw,H-44,x+sw*1.6,H-58);g.stroke()}
      g.fillStyle='rgba(180,230,255,.28)';bub.forEach(b=>{g.beginPath();g.arc(b.x,b.y,b.r,0,6.283);g.fill()});
      fishes.forEach(f=>fishShape(f));
      if(hook){g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1.2;g.beginPath();g.moveTo(bx+30,SURF-54);g.quadraticCurveTo(hook.x+6,(SURF+hook.y)/2,hook.x,hook.y);g.stroke();
        if(hook.c){fishShape(hook.c)}else{g.strokeStyle='#e8f6ff';g.lineWidth=2.4;g.beginPath();g.moveTo(hook.x,hook.y-4);g.lineTo(hook.x,hook.y+2);g.arc(hook.x-2.6,hook.y+2,2.6,0,Math.PI,true);g.stroke()}
        g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(hook.x,hook.y-4,2,0,6.283);g.fill()}
      g.fillStyle='rgba(4,20,45,.35)';g.beginPath();g.ellipse(bx,SURF+2,30,5,0,0,6.283);g.fill();g.save();g.translate(0,3);
      const hull=g.createLinearGradient(0,SURF-26,0,SURF-4);hull.addColorStop(0,'#a4643a');hull.addColorStop(1,'#5d3620');g.fillStyle=hull;
      g.beginPath();g.moveTo(bx-28,SURF-16);g.quadraticCurveTo(bx,SURF+4,bx+28,SURF-16);g.lineTo(bx+24,SURF-22);g.lineTo(bx-24,SURF-22);g.closePath();g.fill();
      g.fillStyle='#c98a56';g.fillRect(bx-24,SURF-24,48,4);
      g.strokeStyle='#e2b183';g.lineWidth=1.4;g.beginPath();g.moveTo(bx+18,SURF-24);g.lineTo(bx+30,SURF-54);g.stroke();
      g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(bx-6,SURF-12,1.6,0,6.283);g.fill();g.restore();
      g.save();g.globalCompositeOperation='lighter';
      spl.forEach(p=>{g.globalAlpha=Math.min(1,p.l/16);g.fillStyle='#dff3ff';g.beginPath();g.arc(p.x,p.y,1.7,0,6.283);g.fill()});g.globalAlpha=1;g.restore();
      if(pops.length){g.font='bold 13px system-ui,sans-serif';g.textAlign='center';pops.forEach(p=>{g.globalAlpha=Math.min(1,p.l/24);g.lineWidth=3;g.strokeStyle='rgba(3,20,40,.75)';g.strokeText(p.s,p.x,p.y);g.fillStyle=p.c;g.fillText(p.s,p.x,p.y)});g.globalAlpha=1;g.textAlign='start'}
      if(flash>0){g.fillStyle='rgba(255,255,255,'+(flash/70)+')';g.fillRect(0,0,W,H)}})};
  start();
});
