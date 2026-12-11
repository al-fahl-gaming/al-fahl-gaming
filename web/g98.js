/* ===== بلينكو ===== */
add('plinko','بلينكو','🔻','ألعاب حظ','نزّل الكورة بين المسامير وشوف هتقع في أنهي خانة',el=>{
  const W=300,H=400,BK=[10,2,1,0,5,0,1,2,10],PR=3,BR=7;
  const pl=(n,one,two,many)=>{if(n===0)return many;const m=n%100;if(n===1)return one;if(n===2)return two;if(m>=3&&m<=10)return many;return one};
  const pts=n=>n===2?'نقطتين':n+' '+pl(n,'نقطة','نقطتين','نقط');
  const start=()=>{let drops=10,score=0,balls=[],px=W/2,last='',over=false,gold=0;const best=store.get('plinkobest',0);
    let tk=0,hitFx=[],sparks=[],pops=[],flash=0;
    const pegs=[];for(let r=0;r<9;r++){const n=r%2?8:9,off=r%2?W/18:0;for(let i=0;i<n;i++)pegs.push([off+W/18*0+ (r%2?W/9*(i+1):W/9*(i+.5)) -(r%2?0:0),60+r*28])}
    el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>كور <b class="gold big" id="dr">10</b></span><span>نقاط <b class="gold big" id="sc">0</b></span><span>الأفضل <b class="gold big" id="bs">${best}</b></span></div><canvas id="cv" width="${W}" height="${H}" style="width:100%;max-width:300px;display:block;margin:0 auto;background:#0b0620;border-radius:10px;touch-action:none"></canvas><p class="muted" style="text-align:center" id="mg">حرّك الصباع على الشاشة لاختيار مكان النزول، واسيب عشان تنزل الكورة.</p>`;
    const cv=$('#cv'),g=cv.getContext('2d');
    const bgC=document.createElement('canvas');bgC.width=W;bgC.height=H;
    (()=>{const b=bgC.getContext('2d');const lg=b.createLinearGradient(0,0,W*.5,H);lg.addColorStop(0,'#150a35');lg.addColorStop(.45,'#1d0b46');lg.addColorStop(1,'#0a0418');b.fillStyle=lg;b.fillRect(0,0,W,H);
      let nb=b.createRadialGradient(W/2,120,10,W/2,120,190);nb.addColorStop(0,'rgba(120,70,230,.32)');nb.addColorStop(1,'rgba(120,70,230,0)');b.fillStyle=nb;b.fillRect(0,0,W,H);
      nb=b.createRadialGradient(W*.2,H*.75,8,W*.2,H*.75,150);nb.addColorStop(0,'rgba(40,160,230,.18)');nb.addColorStop(1,'rgba(40,160,230,0)');b.fillStyle=nb;b.fillRect(0,0,W,H);
      b.strokeStyle='rgba(160,180,255,.07)';b.lineWidth=1;for(let x=0;x<W;x+=20){b.beginPath();b.moveTo(x,0);b.lineTo(x,H);b.stroke()}
      for(let y=0;y<H;y+=20){b.beginPath();b.moveTo(0,y);b.lineTo(W,y);b.stroke()}
      const vg=b.createRadialGradient(W/2,H*.45,H*.4,W/2,H*.45,H*.85);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');b.fillStyle=vg;b.fillRect(0,0,W,H)})();
    const setX=e=>{const r=cv.getBoundingClientRect();px=Math.max(12,Math.min(W-12,(e.clientX-r.left)*W/r.width))};
    listen(cv,'pointerdown',e=>{e.preventDefault();setX(e)});listen(cv,'pointermove',e=>{if(e.buttons)setX(e)});
    const drop=()=>{if(over||drops<=0||balls.length)return;drops--;balls.push({x:px+(Math.random()-.5)*2,y:12,vx:0,vy:0,tr:[]});$('#dr').textContent=drops;beep(500,.03)};
    listen(cv,'pointerup',e=>{setX(e);drop()});
    const burst=(x,y,c,n)=>{for(let i=0;i<n;i++){const a=Math.random()*6.283,v=.6+Math.random()*2.6;sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,l:18+Math.random()*14,c})}};
    const pop=(x,y,s,c)=>pops.push({x,y,s,c,l:52});
    const step=()=>{tk++;for(const b of balls){b.vy+=.18;b.x+=b.vx;b.y+=b.vy;if(b.x<BR){b.x=BR;b.vx=Math.abs(b.vx)*.6}if(b.x>W-BR){b.x=W-BR;b.vx=-Math.abs(b.vx)*.6}
        for(const[x,y]of pegs){const dx=b.x-x,dy=b.y-y,d=Math.hypot(dx,dy);if(d<PR+BR&&d>0){const nx=dx/d,ny=dy/d,dot=b.vx*nx+b.vy*ny;if(dot<0){b.vx=(b.vx-1.5*dot*nx)*.78+(Math.random()-.5)*.35;b.vy=(b.vy-1.5*dot*ny)*.78}b.x=x+nx*(PR+BR);b.y=y+ny*(PR+BR);hitFx.push({x,y,l:12});beep(300+Math.random()*200,.01)}}
        b.tr.push([b.x,b.y]);if(b.tr.length>7)b.tr.shift();
        if(b.y>H-40){const k=Math.max(0,Math.min(BK.length-1,Math.floor(b.x/(W/BK.length))));b.done=1;score+=BK[k];if(BK[k]>=10)gold++;last=BK[k]>=10?('الخانة الذهبية '+pts(BK[k])):(BK[k]?pts(BK[k]):'خانة فاضية');beep(BK[k]?800:200,.12);$('#sc').textContent=score;{const bs=$('#bs');if(bs)bs.textContent=Math.max(best,score)}$('#mg').textContent=last;
          burst(b.x,H-40,BK[k]>=10?'#ffd54a':BK[k]>=5?'#7bf29a':BK[k]>=1?'#7cc9ff':'#9aa0b5',BK[k]>=10?26:14);pop(b.x,H-52,'+'+BK[k],BK[k]>=10?'#ffd54a':BK[k]>0?'#b9ffcf':'#c9cede');if(BK[k]>=10)flash=14}}
      balls=balls.filter(b=>!b.done);
      hitFx.forEach(h=>h.l--);hitFx=hitFx.filter(h=>h.l>0);
      sparks.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.16;p.l--});sparks=sparks.filter(p=>p.l>0);
      pops.forEach(p=>{p.y-=.7;p.l--});pops=pops.filter(p=>p.l>0);
      if(flash>0)flash--;
      if(!balls.length&&drops<=0&&!over){over=true;
        const rec=score>best;if(rec)store.set('plinkobest',score);
        el.insertAdjacentHTML('afterbegin',`<div class="panel pop" style="text-align:center">
          <div class="muted" style="font-size:13px">خلصت الكور</div>
          <div class="big good" style="margin-top:2px">${pts(score)}</div>
          <div class="muted" style="margin-top:6px">${gold?('دخلت الخانة الذهبية '+(gold===2?'مرتين':gold+' '+pl(gold,'مرة','مرتين','مرات'))):'ولا كورة دخلت الخانة الذهبية'}</div>
          <div class="muted" style="font-size:12.5px;margin-top:4px">${rec?('رقم جديد: '+pts(score)):('أحسن نتيجة: '+pts(best))}</div>
          <div class="row" style="gap:8px;margin-top:9px">
            <button class="btn" id="nw" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>
            <button class="btn alt" id="sh2" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>
          </div></div>`);
        const nw=$('#nw',el);if(nw)nw.onclick=start;
        const sb=$('#sh2',el);if(sb)sb.onclick=()=>shareResult('plinko','بلينكو · '+pts(score)+' في 10 كور');
        try{el.querySelector('.panel.pop').scrollIntoView({block:'center'})}catch(e){}
      }};
    const draw=()=>{g.clearRect(0,0,W,H);g.drawImage(bgC,0,0);
      g.save();g.globalCompositeOperation='lighter';
      const gl=g.createRadialGradient(px,10,0,px,10,44);gl.addColorStop(0,'rgba(140,220,255,.22)');gl.addColorStop(1,'rgba(140,220,255,0)');g.fillStyle=gl;g.beginPath();g.arc(px,10,44,0,6.283);g.fill();g.restore();
      for(const[x,y]of pegs){const gr=g.createRadialGradient(x-1.2,y-1.4,.4,x,y,PR+1.6);gr.addColorStop(0,'#ffffff');gr.addColorStop(.45,'#cfe0ff');gr.addColorStop(1,'#6a7bb8');g.fillStyle=gr;g.beginPath();g.arc(x,y,PR+.4,0,6.283);g.fill();
        g.fillStyle='rgba(120,160,255,.22)';g.beginPath();g.arc(x,y,PR+2.2,0,6.283);g.fill()}
      hitFx.forEach(h=>{const a=h.l/12;g.strokeStyle='rgba(180,235,255,'+a*.85+')';g.lineWidth=1.6;g.beginPath();g.arc(h.x,h.y,PR+2+(1-a)*6,0,6.283);g.stroke()});
      g.strokeStyle='rgba(140,180,255,.1)';g.lineWidth=1;for(let i=1;i<BK.length;i++){const x=i*(W/BK.length);g.beginPath();g.moveTo(x,288);g.lineTo(x,H-34);g.stroke()}
      g.save();g.globalCompositeOperation='lighter';const fb=g.createLinearGradient(0,H-70,0,H-34);fb.addColorStop(0,'rgba(120,170,255,0)');fb.addColorStop(1,'rgba(120,170,255,.12)');g.fillStyle=fb;g.fillRect(0,H-70,W,36);g.restore();
      const bw=W/BK.length;
      BK.forEach((v,i)=>{const x0=i*bw+2,w0=bw-4,y0=H-34,h0=30;
        const c1=v>=10?['#ffe082','#ff8f00']:v>=5?['#a5f3b0','#2e9e4d']:v>=1?['#a8d8ff','#1f6fb2']:['#9aa0b5','#3a3f52'];
        const bg2=g.createLinearGradient(0,y0,0,y0+h0);bg2.addColorStop(0,c1[0]);bg2.addColorStop(1,c1[1]);g.fillStyle=bg2;
        g.beginPath();g.moveTo(x0,y0+4);g.quadraticCurveTo(x0,y0,x0+4,y0);g.lineTo(x0+w0-4,y0);g.quadraticCurveTo(x0+w0,y0,x0+w0,y0+4);g.lineTo(x0+w0,y0+h0);g.lineTo(x0,y0+h0);g.closePath();g.fill();
        g.fillStyle='rgba(255,255,255,.4)';g.fillRect(x0+2,y0+2,w0-4,2);
        if(v>=10){g.save();g.globalCompositeOperation='lighter';const sg=g.createRadialGradient(x0+w0/2,y0+h0/2,2,x0+w0/2,y0+h0/2,22);sg.addColorStop(0,'rgba(255,220,120,.55)');sg.addColorStop(1,'rgba(255,200,80,0)');g.fillStyle=sg;g.fillRect(x0-4,y0-6,w0+8,h0+12);g.restore()}
        g.fillStyle='rgba(6,4,20,.55)';g.beginPath();g.roundRect?g.roundRect(x0+w0/2-10,y0+h0/2-9,20,18,5):g.rect(x0+w0/2-10,y0+h0/2-9,20,18);g.fill();
        g.fillStyle=v>=10?'#fff3c0':'#eef4ff';g.font='bold 13px system-ui,sans-serif';g.textAlign='center';g.fillText(v,x0+w0/2,y0+h0/2+5)});
      g.fillStyle='rgba(255,255,255,.08)';g.fillRect(0,H-4,W,4);
      if(!balls.length&&drops>0){g.strokeStyle='rgba(160,220,255,.45)';g.lineWidth=1.4;g.setLineDash([4,5]);g.beginPath();g.moveTo(px,20);g.lineTo(px,54);g.stroke();g.setLineDash([]);
        g.save();g.globalCompositeOperation='lighter';const ag=g.createRadialGradient(px,14,0,px,14,16);ag.addColorStop(0,'rgba(255,170,120,.35)');ag.addColorStop(1,'rgba(255,120,80,0)');g.fillStyle=ag;g.beginPath();g.arc(px,14,16,0,6.283);g.fill();g.restore()}
      for(const b of balls){b.tr.forEach((p,i)=>{const a=(i+1)/b.tr.length*.35;g.fillStyle='rgba(255,150,110,'+a+')';g.beginPath();g.arc(p[0],p[1],BR*(.3+.6*i/b.tr.length),0,6.283);g.fill()});
        const gr=g.createRadialGradient(b.x-2.2,b.y-2.6,.6,b.x,b.y,BR+2);gr.addColorStop(0,'#fff6f2');gr.addColorStop(.45,'#ff8a5c');gr.addColorStop(1,'#c03a1a');g.fillStyle=gr;g.beginPath();g.arc(b.x,b.y,BR,0,6.283);g.fill();
        g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(b.x-2.2,b.y-2.6,1.7,0,6.283);g.fill()}
      g.save();g.globalCompositeOperation='lighter';
      sparks.forEach(p=>{g.globalAlpha=Math.min(1,p.l/18);g.fillStyle=p.c;g.fillRect(p.x-1.2,p.y-1.2,2.4,2.4)});g.globalAlpha=1;g.restore();
      if(pops.length){g.font='bold 13px system-ui,sans-serif';g.textAlign='center';pops.forEach(p=>{g.globalAlpha=Math.min(1,p.l/26);g.lineWidth=3;g.strokeStyle='rgba(6,3,18,.75)';g.strokeText(p.s,p.x,p.y);g.fillStyle=p.c;g.fillText(p.s,p.x,p.y)});g.globalAlpha=1}
      if(flash>0){g.fillStyle='rgba(255,220,120,'+(flash/60)+')';g.fillRect(0,0,W,H)}
      g.textAlign='start'};
    every(16,()=>{step();step();draw()});
    window.__pl=()=>({drop:x=>{px=x;drop()},step,balls:()=>balls,drops:()=>drops,score:()=>score,over:()=>over,BK,pegs,gold:()=>gold,best:()=>store.get('plinkobest',0),W,cv:()=>cv});draw()};
  start();
});
