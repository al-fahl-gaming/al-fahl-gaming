/* ===== السمكة الكبيرة ===== */
add('bigfish','السمكة الكبيرة','🐟','ألعاب أركيد','حرّك سمكتك بصباعك وكُل السمك الأصغر منك عشان تكبر، وابعد عن السمك الأكبر',el=>{
  const W=640,H=800,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const SPECIES=[['#f9a03f','#e07b1f'],['#4fc3f7','#1e88e5'],['#ffd54a','#f9a825'],['#a06cff','#7c4dff'],['#ff7b9c','#e91e63'],['#7ee787','#2e7d32'],['#ffb74d','#ef6c00']];
  let best=store.get('bfbest',0)||0,prevBest=0,elapsed=0,lastSec=-1;
  let me,tgt,fish,parts,pops,eaten,over,spawn,shake,flash,loopOn=true,last=Date.now();
  el.innerHTML=`<div class="panel row" style="justify-content:space-around;gap:3px;font-size:12px;white-space:nowrap"><span>أكلت <b class="good" id="bs" style="font-size:15px">0</b></span><span>وقت <b id="bt" style="font-size:15px">0</b></span><span>الحجم <b class="gold" id="bz" style="font-size:15px">14</b></span><span>الأفضل <b class="gold" id="bB" style="font-size:15px">${best}</b></span></div>
  <div class="row"><canvas id="bc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#062a45;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">الأخضر والأزرق أصغر منك (كُله) · الأحمر أكبر منك (اهرب)</div>`;
  const cv=$('#bc'),g=cv.getContext('2d');
  const pt=e=>{const r=cv.getBoundingClientRect(),p=(e.touches&&e.touches[0])?e.touches[0]:e;tgt={x:(p.clientX-r.left)*W/r.width,y:(p.clientY-r.top)*H/r.height};if(e.cancelable)e.preventDefault()};
  cv.addEventListener('pointerdown',pt,{passive:false});
  cv.addEventListener('pointermove',pt,{passive:false});
  cv.addEventListener('touchmove',pt,{passive:false});
  const bgl=document.createElement('canvas');bgl.width=W;bgl.height=H;
  (()=>{const b=bgl.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#0a5c8f');gr.addColorStop(.45,'#073a5e');gr.addColorStop(1,'#03192b');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    for(let i=0;i<7;i++){b.save();b.translate(rr(0,W),-40);b.rotate(rr(-.35,.35));const lg=b.createLinearGradient(0,0,0,H*.9);lg.addColorStop(0,'rgba(180,230,255,.13)');lg.addColorStop(1,'rgba(180,230,255,0)');b.fillStyle=lg;b.beginPath();b.moveTo(-rr(20,50),0);b.lineTo(rr(20,50),0);b.lineTo(rr(70,130),H*.9);b.lineTo(-rr(70,130),H*.9);b.closePath();b.fill();b.restore()}
    b.fillStyle='#0d3b4f';b.beginPath();b.moveTo(0,H);b.lineTo(0,H-52);
    for(let x=0;x<=W;x+=40)b.lineTo(x,H-52+Math.sin(x/70)*14+rr(-6,6));
    b.lineTo(W,H);b.closePath();b.fill();
    for(let i=0;i<9;i++){const x=rr(10,W-10),h=rr(40,110);b.strokeStyle='rgba(60,'+Math.round(140+i*6)+',110,.5)';b.lineWidth=rr(4,8);b.beginPath();b.moveTo(x,H-48);b.quadraticCurveTo(x+rr(-24,24),H-48-h*.6,x+rr(-14,14),H-48-h);b.stroke()}
    for(let i=0;i<26;i++){b.fillStyle='rgba(190,235,255,'+rr(.06,.2).toFixed(2)+')';b.beginPath();b.arc(rr(0,W),rr(0,H),rr(1.5,5),0,TAU);b.fill()}
  })();
  const drawFish=(c,x,y,r,dir,col,col2,ph)=>{
    c.save();c.translate(x,y);c.scale(dir,1);
    const wag=Math.sin(ph)*.38;
    c.save();c.translate(-r*.85,0);c.rotate(wag);c.fillStyle=col2;
    c.beginPath();c.moveTo(0,0);c.lineTo(-r*.8,-r*.58);c.lineTo(-r*.5,0);c.lineTo(-r*.8,r*.58);c.closePath();c.fill();c.restore();
    c.fillStyle=col;c.beginPath();c.ellipse(0,0,r*1.15,r*.78,0,0,TAU);c.fill();
    c.fillStyle=col2;c.beginPath();c.moveTo(-r*.12,-r*.66);c.lineTo(r*.3,-r*1.22);c.lineTo(r*.58,-r*.5);c.closePath();c.fill();
    c.beginPath();c.moveTo(-r*.05,r*.62);c.lineTo(r*.15,r*1.05);c.lineTo(r*.45,r*.5);c.closePath();c.fill();
    c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.ellipse(r*.1,r*.26,r*.78,r*.32,0,0,TAU);c.fill();
    c.fillStyle='#fff';c.beginPath();c.arc(r*.62,-r*.16,r*.23,0,TAU);c.fill();
    c.fillStyle='#0b1620';c.beginPath();c.arc(r*.69,-r*.16,r*.11,0,TAU);c.fill();
    c.strokeStyle='rgba(8,18,28,.55)';c.lineWidth=Math.max(1.4,r*.075);
    c.beginPath();c.arc(r*.92,r*.1,r*.26,1.9,3.6);c.stroke();
    c.restore();
  };
  const spawnFish=(anywhere)=>{
    const bigger=Math.random()<.3;
    const r=bigger?me.r*(1.18+Math.random()*.55):Math.max(7,me.r*(.32+Math.random()*.5));
    const left=Math.random()<.5;
    const sp=rr(45,105);
    const sp2=SPECIES[Math.floor(rr(SPECIES.length))];
    return {x:anywhere?rr(60,W-60):(left?-r*2.5:W+r*2.5),y:rr(70,H-80),r,vx:(left?1:-1)*sp,big:bigger,col:sp2[0],col2:sp2[1],ph:rr(TAU),wy:rr(0,TAU)};
  };
  const reset=()=>{
    me={x:W/2,y:H/2,r:14,dir:1,ph:0};
    tgt={x:W/2,y:H/2};
    fish=[];parts=[];pops=[];eaten=0;over=false;spawn=.2;shake=0;flash=0;last=Date.now();elapsed=0;lastSec=-1;prevBest=best;
    for(let i=0;i<7;i++)fish.push(spawnFish(true));
    $('#bs').textContent='0';$('#bz').textContent='14';$('#bB').textContent=best;$('#bt').textContent='0';
    const e2=el.querySelector('#bend');if(e2)e2.remove();
  };
  const fmtT=s=>{const m=Math.floor(s/60),ss=Math.floor(s%60);return m+':'+String(ss).padStart(2,'0')};
  const fishTxt=n=>n===0?'ولا سمكة':(n===1?'سمكة واحدة':(n===2?'سمكتين':(n<=10?n+' سمكات':n+' سمكة')));
  const end=()=>{
    over=true;beep(140,.32);flash=14;shake=14;
    for(let k=0;k<26;k++){const a=rr(TAU),v=rr(60,320);parts.push({x:me.x,y:me.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:rr(20,40),c:'#ffd54a',s:rr(2,6)})}
    const rec=eaten>best;if(rec){best=eaten;store.set('bfbest',best);$('#bB').textContent=best}
    const justBest=eaten>prevBest&&prevBest>0;
    const recLine=justBest?('رقم قياسي جديد! كان '+prevBest):(prevBest?('أفضل نتيجة: '+prevBest):'أول نتيجة ليك');
    const t=fmtT(elapsed);
    const p=document.createElement('div');
    p.className='panel pop';p.id='bend';p.style.cssText='text-align:center;margin-bottom:9px;padding:13px';
    p.innerHTML='<div class="big bad">اتاكلت!</div>'+
      '<div class="muted" style="font-size:13px;margin-top:5px">أكلت '+fishTxt(eaten)+' · أكبر حجم '+Math.round(me.r)+'</div>'+
      '<div class="gold" style="font-size:12.5px;margin-top:4px;font-weight:700">'+recLine+'</div>'+
      '<div class="muted" style="font-size:12px;margin-top:3px">عشت '+t+'</div>'+
      '<div class="row" style="gap:8px;margin-top:9px">'+
        '<button class="btn" id="bw" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
        '<button class="btn alt" id="bsh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
      '</div>';
    el.insertBefore(p,el.firstChild);
    $('#bw').onclick=()=>reset();
    $('#bsh').onclick=()=>shareResult('bigfish','السمكة الكبيرة · أكلت '+fishTxt(eaten)+' في '+t);
  };
  const draw=()=>{
    g.drawImage(bgl,0,0);
    g.save();
    if(shake>.3)g.translate(rr(-shake,shake),rr(-shake,shake));
    for(const f of fish){
      const y=f.y+Math.sin(f.wy)*7;
      if(f.r>=me.r*.95){g.strokeStyle='rgba(255,90,90,.55)';g.lineWidth=3;g.beginPath();g.ellipse(f.x,y,f.r*1.45,f.r*1.1,0,0,TAU);g.stroke()}
      drawFish(g,f.x,y,f.r,f.vx>0?1:-1,f.col,f.col2,f.ph);
    }
    g.save();g.shadowColor='rgba(255,213,74,.9)';g.shadowBlur=22;
    drawFish(g,me.x,me.y,me.r,me.dir,'#ffd54a','#f59e0b',me.ph);
    g.restore();
    for(const p of parts){g.globalAlpha=Math.max(0,Math.min(1,p.l/40));g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.s,0,TAU);g.fill()}
    g.globalAlpha=1;
    for(const p of pops){g.globalAlpha=Math.max(0,Math.min(1,p.l/46));g.fillStyle='#eafff2';g.font='bold 28px system-ui,sans-serif';g.textAlign='center';g.fillText(p.t,p.x,p.y)}
    g.globalAlpha=1;
    g.restore();
    const pct=Math.min(1,(me.r-14)/38);
    g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.roundRect?g.roundRect(18,18,W-36,14,7):g.rect(18,18,W-36,14);g.fill();
    const bg2=g.createLinearGradient(18,0,W-18,0);bg2.addColorStop(0,'#ffd54a');bg2.addColorStop(1,'#ff8a3d');
    g.fillStyle=bg2;g.beginPath();g.roundRect?g.roundRect(18,18,Math.max(10,(W-36)*pct),14,7):g.rect(18,18,Math.max(10,(W-36)*pct),14);g.fill();
    if(flash>0){g.fillStyle='rgba(255,60,60,'+Math.min(.45,flash/30).toFixed(3)+')';g.fillRect(0,0,W,H)}
  };
  const step=(dt)=>{
    if(!loopOn)return;
    if(!over){
      spawn-=dt;
      const dx=tgt.x-me.x,dy=tgt.y-me.y,d=Math.hypot(dx,dy);
      const sp=Math.min(d*7,260-me.r*1.1);
      if(d>1){me.x+=dx/d*sp*dt;me.y+=dy/d*sp*dt;if(dx>2)me.dir=1;else if(dx<-2)me.dir=-1}
      me.x=Math.max(me.r*1.2,Math.min(W-me.r*1.2,me.x));
      me.y=Math.max(me.r*.9,Math.min(H-me.r*.9,me.y));
      me.ph+=dt*(4+sp*.05);
      elapsed+=dt;
      const sec=Math.floor(elapsed);
      if(sec!==lastSec){lastSec=sec;const bt=$('#bt');if(bt)bt.textContent=sec}
      if(spawn<=0){fish.push(spawnFish(false));spawn=Math.max(.28,.75-eaten*.012)*rr(.8,1.2)}
      for(const f of fish){f.x+=f.vx*dt;f.wy+=dt*2.1;f.ph+=dt*(2.4+Math.abs(f.vx)*.03)}
      fish=fish.filter(f=>f.x>-f.r*3-20&&f.x<W+f.r*3+20);
      for(const f of fish.slice()){
        if(Math.hypot(f.x-me.x,f.y-me.y)<(f.r+me.r)*.72){
          if(f.r<me.r*.95){
            const i=fish.indexOf(f);if(i<0)continue;fish.splice(i,1);
            eaten++;me.r=Math.min(52,me.r+f.r*.07+.6);
            for(let k=0;k<10;k++){const a=rr(TAU),v=rr(60,220);parts.push({x:f.x,y:f.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:rr(18,34),c:f.col,s:rr(2,5)})}
            pops.push({x:f.x,y:f.y,t:'+1',l:46});
            beep(760,.05);shake=Math.max(shake,4);
            $('#bs').textContent=eaten;$('#bz').textContent=Math.round(me.r);
          }else{end();break}
        }
      }
    }
    for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=40*dt;p.l-=dt*55}
    parts=parts.filter(p=>p.l>0);
    for(const p of pops){p.y-=26*dt;p.l-=dt*55}
    pops=pops.filter(p=>p.l>0);
    shake=Math.max(0,shake-dt*40);flash=Math.max(0,flash-dt*45);
    draw();
  };
  reset();
  every(16,()=>{const n=Date.now();const dt=Math.min(.05,(n-last)/1000);last=n;step(dt)});
  window.__bf={me:()=>me,fish:()=>fish,eaten:()=>eaten,over:()=>over,t:()=>elapsed,end:()=>end(),render:draw,reset,off:()=>{loopOn=false},run:()=>{loopOn=true;last=Date.now()},clear:()=>{fish=[]},setT:(x,y)=>{tgt={x,y}},put:(x,y,r,vx)=>fish.push({x,y,r:r||10,vx:vx||40,big:(r||10)>=me.r,col:'#66bb6a',col2:'#2e7d32',ph:0,wy:0}),step:(n)=>{for(let i=0;i<(n||1);i++)step(1/60)}};
});
