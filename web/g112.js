/* ===== كارت الكشط ===== */
add('scratch','كارت الكشط','🎟️','ألعاب حظ','اكشط الطبقة الدهبية بصباعك، لو ٣ رموز زي بعض طلعوا تكسب جايزة',el=>{
  const S=[{k:'gem',p:100},{k:'cherry',p:50},{k:'star',p:30},{k:'clover',p:20},{k:'bell',p:10}];
  const BW=640,BH=440,PAD=26,GAP=16;
  const CW=(BW-PAD*2-GAP*2)/3,CH=(BH-PAD*2-GAP)/2;
  const cellRect=i=>{const c=i%3,r=Math.floor(i/3);return{x:PAD+c*(CW+GAP),y:PAD+r*(CH+GAP),w:CW,h:CH}};
  const start=()=>{
    const plN=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':(n<=10?n+' نقاط':n+' نقطة');
    let cards=8,total=0,tiles=[],over=false,settled=false,started=false,ratio=0,sparks=[],flash=0,foilA=1;
    const best=store.get('scbest',0);
    el.innerHTML='<div id="scCard"></div>'+'<div id="scBody">'+`<div class="panel row" style="justify-content:space-around;padding:8px 6px"><span style="font-size:13px;color:#cfc6ff">كروت <b class="gold big" id="scd">8</b></span><span style="font-size:13px;color:#cfc6ff">رصيدك <b class="gold big" id="sct">0</b></span><span style="font-size:13px;color:#cfc6ff">الأفضل <b class="gold big" id="scB">${best}</b></span></div>
    <div style="position:relative;width:100%;max-width:340px;margin:0 auto;aspect-ratio:${BW}/${BH}">
      <canvas id="scb" width="${BW}" height="${BH}" style="position:absolute;inset:0;width:100%;height:100%;border-radius:20px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas>
      <div id="sch" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;flex-direction:column;gap:2px">
        <div style="font-size:20px;font-weight:800;color:#5a3a00;text-shadow:0 1px 0 #ffe9a8">اكشط بصباعك</div>
        <div style="font-size:13px;font-weight:700;color:#7a5a10">حرّك صباعك على الكارت</div>
      </div>
    </div>
    <p id="scm" class="muted" style="text-align:center;min-height:24px;margin:6px 0 0">كارت جديد جاهز — اكشط الطبقة الدهبية</p>
    <div id="sca"></div></div>`;
    const ok=alive();
    const cv=$('#scb'),g=cv.getContext('2d');
    const pz=document.createElement('canvas');pz.width=BW;pz.height=BH;const pg=pz.getContext('2d');
    const fo=document.createElement('canvas');fo.width=BW;fo.height=BH;const fg=fo.getContext('2d');
    const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    /* ---------- prize art ---------- */
    const sym=(c,cx,cy,r,kind)=>{
      c.save();c.translate(cx,cy);
      if(kind==='gem'){
        const gr=c.createLinearGradient(-r,-r,r,r);gr.addColorStop(0,'#bff3ff');gr.addColorStop(.45,'#39c6f0');gr.addColorStop(1,'#0a5c8a');
        c.fillStyle=gr;c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=r*.09;
        c.beginPath();c.moveTo(0,-r);c.lineTo(r*.85,-r*.25);c.lineTo(0,r);c.lineTo(-r*.85,-r*.25);c.closePath();c.fill();c.stroke();
        c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=r*.07;
        c.beginPath();c.moveTo(-r*.85,-r*.25);c.lineTo(r*.85,-r*.25);c.moveTo(0,-r);c.lineTo(0,r);c.moveTo(-r*.42,-r*.25);c.lineTo(0,r*.55);c.moveTo(r*.42,-r*.25);c.lineTo(0,r*.55);c.stroke();
        c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.moveTo(-r*.55,-r*.55);c.lineTo(-r*.2,-r*.55);c.lineTo(-r*.5,-r*.15);c.closePath();c.fill();
      }else if(kind==='cherry'){
        c.strokeStyle='#2e7d32';c.lineWidth=r*.13;c.lineCap='round';
        c.beginPath();c.moveTo(-r*.45,r*.15);c.quadraticCurveTo(-r*.1,-r*.75,r*.35,-r*.85);c.stroke();
        c.beginPath();c.moveTo(r*.5,r*.25);c.quadraticCurveTo(r*.3,-r*.55,r*.35,-r*.85);c.stroke();
        c.fillStyle='#2e7d32';c.beginPath();c.ellipse(r*.62,-r*.88,r*.34,r*.16,-.5,0,7);c.fill();
        [[-r*.45,r*.42],[r*.5,r*.5]].forEach(pt=>{
          const g2=c.createRadialGradient(pt[0]-r*.2,pt[1]-r*.25,r*.1,pt[0],pt[1],r*.62);
          g2.addColorStop(0,'#ff8a80');g2.addColorStop(.5,'#e53935');g2.addColorStop(1,'#8e0000');
          c.fillStyle=g2;c.beginPath();c.arc(pt[0],pt[1],r*.55,0,7);c.fill();
          c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=r*.06;c.stroke();
          c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(pt[0]-r*.18,pt[1]-r*.2,r*.13,r*.09,-.6,0,7);c.fill()});
      }else if(kind==='star'){
        const g2=c.createLinearGradient(0,-r,0,r);g2.addColorStop(0,'#fff3a8');g2.addColorStop(.5,'#ffc61a');g2.addColorStop(1,'#e08b00');
        c.fillStyle=g2;c.strokeStyle='rgba(120,70,0,.55)';c.lineWidth=r*.08;
        c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rad=i%2?r*.45:r;const x=Math.cos(a)*rad,y=Math.sin(a)*rad;i?c.lineTo(x,y):c.moveTo(x,y)}c.closePath();c.fill();c.stroke();
        c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.moveTo(-r*.18,-r*.62);c.lineTo(0,-r*.2);c.lineTo(-r*.3,-r*.2);c.closePath();c.fill();
      }else if(kind==='clover'){
        c.fillStyle='#43a047';c.strokeStyle='rgba(0,60,10,.45)';c.lineWidth=r*.07;
        [[0,-r*.42],[r*.42,0],[0,r*.42],[-r*.42,0]].forEach(pt=>{c.beginPath();c.arc(pt[0],pt[1],r*.40,0,7);c.fill();c.stroke()});
        c.fillStyle='#2e7d32';c.beginPath();c.arc(0,0,r*.2,0,7);c.fill();
        c.strokeStyle='#2e7d32';c.lineWidth=r*.11;c.lineCap='round';c.beginPath();c.moveTo(0,r*.5);c.quadraticCurveTo(r*.15,r*.85,r*.05,r*1.02);c.stroke();
        c.fillStyle='rgba(255,255,255,.45)';c.beginPath();c.arc(-r*.1,-r*.55,r*.12,0,7);c.fill();
      }else{
        const g2=c.createLinearGradient(-r,-r,r,r);g2.addColorStop(0,'#fff6c0');g2.addColorStop(.45,'#f4c02a');g2.addColorStop(1,'#b07c00');
        c.fillStyle=g2;c.strokeStyle='rgba(90,55,0,.6)';c.lineWidth=r*.08;
        c.beginPath();c.moveTo(-r*.62,r*.42);c.quadraticCurveTo(-r*.5,-r*.5,0,-r*.62);c.quadraticCurveTo(r*.5,-r*.5,r*.62,r*.42);c.closePath();c.fill();c.stroke();
        c.fillStyle='#c99a10';c.beginPath();rr(c,-r*.72,r*.40,r*1.44,r*.26,r*.12);c.fill();c.stroke();
        c.fillStyle='#8a6400';c.beginPath();c.arc(0,r*.80,r*.17,0,7);c.fill();
        c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(-r*.22,-r*.28,r*.12,r*.2,-.4,0,7);c.fill();
      }
      c.restore();
    };
    /* ---------- prize layer ---------- */
    const paintPrize=()=>{
      pg.setTransform(1,0,0,1,0,0);pg.clearRect(0,0,BW,BH);
      const card=pg.createLinearGradient(0,0,BW,BH);
      card.addColorStop(0,'#fffdf6');card.addColorStop(.45,'#f6ecd6');card.addColorStop(1,'#e8d8b6');
      pg.fillStyle=card;rr(pg,0,0,BW,BH,20);pg.fill();
      pg.strokeStyle='#c9a227';pg.lineWidth=6;rr(pg,3,3,BW-6,BH-6,18);pg.stroke();
      pg.save();rr(pg,6,6,BW-12,BH-12,16);pg.clip();
      pg.fillStyle='rgba(190,150,40,.07)';
      for(let i=0;i<70;i++){const x=(i*173)%BW,y=(i*97)%BH;pg.beginPath();pg.arc(x,y,9+((i*7)%14),0,7);pg.fill()}
      pg.restore();
      pg.strokeStyle='rgba(170,130,20,.30)';pg.lineWidth=2;pg.setLineDash([9,7]);
      rr(pg,16,16,BW-32,BH-32,13);pg.stroke();pg.setLineDash([]);
      for(let i=0;i<6;i++){
        const R=cellRect(i);
        pg.save();
        pg.shadowColor='rgba(120,90,20,.28)';pg.shadowBlur=12;pg.shadowOffsetY=4;
        const tg=pg.createLinearGradient(R.x,R.y,R.x,R.y+R.h);
        tg.addColorStop(0,'#ffffff');tg.addColorStop(1,'#f2e8d4');
        pg.fillStyle=tg;rr(pg,R.x,R.y,R.w,R.h,16);pg.fill();
        pg.restore();
        pg.strokeStyle='rgba(150,110,20,.22)';pg.lineWidth=2.5;rr(pg,R.x,R.y,R.w,R.h,16);pg.stroke();
        pg.strokeStyle='rgba(255,255,255,.9)';pg.lineWidth=2;rr(pg,R.x+3,R.y+3,R.w-6,R.h-6,14);pg.stroke();
        if(tiles[i])sym(pg,R.x+R.w/2,R.y+R.h/2,Math.min(R.w,R.h)*.33,tiles[i]);
      }
    };
    /* ---------- foil layer ---------- */
    const paintFoil=()=>{
      fg.setTransform(1,0,0,1,0,0);fg.globalCompositeOperation='source-over';
      fg.clearRect(0,0,BW,BH);
      const g2=fg.createLinearGradient(0,0,BW,BH);
      g2.addColorStop(0,'#ffe9a0');g2.addColorStop(.28,'#d9a92c');g2.addColorStop(.5,'#f7d774');g2.addColorStop(.72,'#c99a20');g2.addColorStop(1,'#ffe9a0');
      fg.fillStyle=g2;rr(fg,0,0,BW,BH,20);fg.fill();
      fg.save();rr(fg,0,0,BW,BH,20);fg.clip();
      for(let i=-BH;i<BW;i+=46){
        fg.fillStyle='rgba(255,255,255,.16)';fg.beginPath();fg.moveTo(i,0);fg.lineTo(i+16,0);fg.lineTo(i+16+BH,BH);fg.lineTo(i+BH,BH);fg.closePath();fg.fill();
      }
      fg.fillStyle='rgba(120,80,0,.10)';
      for(let i=0;i<160;i++){const x=(i*137)%BW,y=(i*211)%BH;fg.beginPath();fg.arc(x,y,1.6,0,7);fg.fill()}
      fg.restore();
      fg.strokeStyle='rgba(120,80,0,.45)';fg.lineWidth=4;fg.setLineDash([16,12]);rr(fg,14,14,BW-28,BH-28,14);fg.stroke();fg.setLineDash([]);
      fg.strokeStyle='rgba(255,255,255,.35)';fg.lineWidth=2;rr(fg,6,6,BW-12,BH-12,18);fg.stroke();
      fg.fillStyle='rgba(255,255,255,.18)';
      [[90,80],[540,90],[320,370],[120,350],[520,360]].forEach(pt=>{
        fg.save();fg.translate(pt[0],pt[1]);fg.beginPath();
        for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rad=i%2?7:16;const x=Math.cos(a)*rad,y=Math.sin(a)*rad;i?fg.lineTo(x,y):fg.moveTo(x,y)}
        fg.closePath();fg.fill();fg.restore();
      });
    };
    /* ---------- compose both layers on the visible canvas ---------- */
    const compose=()=>{
      g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,BW,BH);
      g.globalAlpha=1;g.drawImage(pz,0,0);
      if(foilA>0){g.globalAlpha=foilA;g.drawImage(fo,0,0);g.globalAlpha=1}
      if(flash>0){g.save();g.globalAlpha=Math.min(.45,flash);g.fillStyle='#ffd54a';rr(g,0,0,BW,BH,20);g.fill();g.restore()}
      sparks.forEach(s=>{g.save();g.globalAlpha=Math.max(0,s.l/34);g.fillStyle=s.c;g.beginPath();g.arc(s.x,s.y,s.r,0,7);g.fill();g.restore()});
    };
    /* ---------- card logic ---------- */
    const R=n=>Math.floor(Math.random()*n);
    const gen=()=>{
      const kinds=S.map(s=>s.k);
      if(Math.random()<.30){
        const win=kinds[R(kinds.length)];
        const others=kinds.filter(k=>k!==win);
        let rest;do{rest=[others[R(others.length)],others[R(others.length)],others[R(others.length)]]}while(rest[0]===rest[1]&&rest[1]===rest[2]);
        return [win,win,win,...rest].sort(()=>Math.random()-.5);
      }
      let t;do{t=Array.from({length:6},()=>kinds[R(kinds.length)])}while(kinds.some(k=>t.filter(x=>x===k).length>=3));
      return t;
    };
    const hud=()=>{const d=$('#scd');if(d)d.textContent=cards;const t=$('#sct');if(t)t.textContent=total;const b=$('#scB');if(b)b.textContent=String(Math.max(best,total))};
    const settle=()=>{
      if(settled)return;settled=true;
      let win=null;S.forEach(s=>{if(tiles.filter(x=>x===s.k).length>=3)win=s});
      const m=$('#scm');
      if(win){
        total+=win.p;hud();SFX.play('coin');beep(880,.14);beep(1180,.16);
        flash=1;
        const R0=cellRect(tiles.indexOf(win.k));
        for(let i=0;i<26;i++){const a=Math.random()*6.283,v=.8+Math.random()*3.4;
          sparks.push({x:R0.x+R0.w/2,y:R0.y+R0.h/2,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,l:34,r:3+Math.random()*4,c:['#ffd54a','#ffffff','#ffe9a0'][i%3]})}
        if(m)m.textContent='كسبت '+plN(win.p)+'! 3 رموز زي بعض';
      }else{
        beep(200,.16);if(m)m.textContent='مفيش 3 رموز زي بعض — حظ أوفر';
      }
      compose();
      const a=$('#sca');
      if(a){a.innerHTML=`<button class="btn" id="scn" style="margin-top:8px">${cards>0?'كارت جديد':'خلاص'}</button>`;$('#scn').onclick=nextCard}
    };
    const revealAll=()=>{
      const h=$('#sch');if(h)h.style.display='none';
      foilA=0;settle();
    };
    const check=()=>{
      if(!started||settled)return;
      let d;
      try{d=fg.getImageData(PAD,PAD,BW-PAD*2,BH-PAD*2).data}catch(e){return}
      let clear=0,tot=0;
      for(let i=3;i<d.length;i+=4*13){tot++;if(d[i]<40)clear++}
      ratio=tot?clear/tot:0;
      if(ratio>.52)revealAll();
    };
    const nextCard=()=>{
      if(cards<=0){endGame();return}
      cards--;hud();
      tiles=gen();settled=false;started=false;ratio=0;sparks=[];flash=0;foilA=1;
      const h=$('#sch');if(h)h.style.display='flex';
      const m=$('#scm');if(m)m.textContent='اكشط الطبقة الدهبية كلها';
      const a=$('#sca');if(a)a.innerHTML='';
      paintPrize();paintFoil();compose();
    };
    const endGame=()=>{
      over=true;
      const rec=total>best;
      if(total>best)store.set('scbest',total);
      SFX.play('win');confetti();
      const bd=$('#scBody');if(bd)bd.style.display='none';
      const m=$('#scm');if(m)m.textContent='';
      const h=$('#sch');if(h)h.style.display='none';
      const a=$('#sca');if(a)a.innerHTML='';
      const box=$('#scCard');
      if(box)box.innerHTML='<div id="scCardIn" class="panel" style="text-align:center;border:1px solid '+(rec?'#4dff8766':'#ffffff22')+'">'+
        '<div class="big '+(rec?'good':'')+'">'+(rec?'رقم قياسي جديد!':'خلصت الكروت')+'</div>'+
        '<div style="font-size:14px;margin-top:5px">جمعت '+plN(total)+'</div>'+
        '<div class="muted" style="font-size:12.5px;margin-top:3px">أحسن نتيجة عندك: '+plN(Math.max(best,total))+'</div>'+
        '<div class="row" style="margin-top:9px">'+
        '<button class="btn sm" id="scA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>'+
        '<button class="btn sm" id="scSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div></div>';
      const ag=$('#scA');if(ag)ag.onclick=()=>start();
      const sh=$('#scSh');if(sh)sh.onclick=()=>shareResult('scratch','جمعت '+plN(total)+' في «كارت الكشط» على الفحل جيمنج');
    };
    /* ---------- scratch input ---------- */
    let drawing=false,lastP=null,lastBeep=0,lastPaint=0;
    const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*BW/r.width,y:(e.clientY-r.top)*BH/r.height}};
    const rub=(a,b)=>{
      fg.globalCompositeOperation='destination-out';
      fg.strokeStyle='rgba(0,0,0,1)';fg.fillStyle='rgba(0,0,0,1)';
      fg.lineWidth=56;fg.lineCap='round';fg.lineJoin='round';
      fg.beginPath();fg.moveTo(a.x,a.y);fg.lineTo(b.x,b.y);fg.stroke();
      fg.beginPath();fg.arc(b.x,b.y,28,0,7);fg.fill();
      fg.globalCompositeOperation='source-over';
    };
    const beginScratch=()=>{
      if(!started){started=true;const h=$('#sch');if(h)h.style.display='none'}
    };
    listen(cv,'pointerdown',e=>{
      if(settled||over)return;
      e.preventDefault();beginScratch();
      drawing=true;lastP=pos(e);rub(lastP,lastP);compose();
      try{cv.setPointerCapture(e.pointerId)}catch(x){}
    });
    listen(cv,'pointermove',e=>{
      if(!drawing||settled)return;
      e.preventDefault();
      const p=pos(e);rub(lastP,p);lastP=p;
      const t=performance.now();
      if(t-lastPaint>16){lastPaint=t;compose()}
      if(t-lastBeep>90){lastBeep=t;beep(320+Math.random()*160,.03,'triangle',.06)}
    });
    const up=()=>{if(!drawing)return;drawing=false;compose();check()};
    listen(cv,'pointerup',up);listen(cv,'pointercancel',up);listen(cv,'pointerleave',up);
    /* sparkles + foil fade */
    every(40,()=>{
      if(!ok())return;
      if(!sparks.length&&flash<=0)return;
      sparks.forEach(s=>{s.x+=s.vx;s.y+=s.vy;s.vy+=.14;s.vx*=.985;s.l--});
      sparks=sparks.filter(s=>s.l>0);
      if(flash>0)flash=Math.max(0,flash-.06);
      compose();
    });
    window.__sc2=()=>({
      scratch:pts=>{beginScratch();for(let i=1;i<pts.length;i++)rub(pts[i-1],pts[i]);compose();check()},
      ratio:()=>ratio,settled:()=>settled,over:()=>over,cards:()=>cards,total:()=>total,tiles:()=>tiles.slice(),
      setTiles:t=>{tiles=t.slice();paintPrize();compose()},
      revealAll:()=>revealAll(),next:()=>{const b=$('#scn');if(b)b.click()},
      restart:()=>start(),canvas:()=>cv,size:()=>({w:BW,h:BH}),
      cardText:()=>{const c=document.querySelector('#scCardIn');return c?c.innerText:''},
      cardFirst:()=>!!document.querySelector('#scCardIn')&&el.firstElementChild.id==='scCard',
      bodyDisp:()=>{const b=$('#scBody');return b?b.style.display:''},
      endNow:(t)=>{if(typeof t==='number')total=t;if(!over)endGame();return true},
      cell:i=>cellRect(i),prize:i=>{const R0=cellRect(i);return{x:R0.x+R0.w/2,y:R0.y+R0.h/2}}
    });
    nextCard();
  };
  start();
});
