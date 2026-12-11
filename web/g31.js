/* ===== المقلاع ===== */
add('sling','المقلاع','🎯','ألعاب أركيد','اسحب المقلاع لورا وسيب الكورة تفقّع البلالين',el=>{
  const W=640,H=720,GY=596,SX=112,SY=452,MAXP=112,G=0.42,K=0.20;
  let lvl=1;
  const start=()=>{
    const best=store.get('slingbest',0);
    el.innerHTML=`<div class="panel row" style="justify-content:space-around;padding:8px 6px">
      <span style="font-size:13px;color:#cfc6ff">مستوى <b class="gold big" id="sll">${lvl}</b></span>
      <span style="font-size:13px;color:#cfc6ff">بلالين <b class="gold big" id="slp">0</b></span>
      <span style="font-size:13px;color:#cfc6ff">كور <b class="gold big" id="slb">6</b></span></div>
      <div style="position:relative;width:100%;max-width:420px;margin:0 auto;aspect-ratio:${W}/${H}">
        <canvas id="slcv" width="${W}" height="${H}" style="position:absolute;inset:0;width:100%;height:100%;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas>
      </div>
      <p id="slm" class="muted" style="text-align:center;min-height:22px;margin:6px 0 0;font-size:13px">اسحب الكورة لورا وسيبها</p>
      <div id="sla"></div>`;
    const cv=$('#slcv'),g=cv.getContext('2d');
    const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    /* ---------- static scene ---------- */
    const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
    const CRATE={x:392,y:GY-150,w:236,h:150};
    const wall=lvl>=3?{x:330,y:GY-250,w:26,h:250}:null;
    const drawBG=()=>{
      const c=bgc.getContext('2d');
      const sky=c.createLinearGradient(0,0,0,GY);
      sky.addColorStop(0,'#4aa8ea');sky.addColorStop(.55,'#8fd0f5');sky.addColorStop(1,'#d9f0fb');
      c.fillStyle=sky;c.fillRect(0,0,W,GY);
      /* sun */
      const sg=c.createRadialGradient(540,104,8,540,104,96);
      sg.addColorStop(0,'#fff9c4');sg.addColorStop(.35,'rgba(255,235,120,.85)');sg.addColorStop(1,'rgba(255,225,90,0)');
      c.fillStyle=sg;c.beginPath();c.arc(540,104,96,0,7);c.fill();
      c.fillStyle='#ffe066';c.beginPath();c.arc(540,104,34,0,7);c.fill();
      /* clouds */
      const cloud=(x,y,s,a)=>{c.globalAlpha=a;c.fillStyle='#ffffff';c.beginPath();
        c.arc(x,y,26*s,0,7);c.arc(x+30*s,y-12*s,32*s,0,7);c.arc(x+66*s,y-2*s,24*s,0,7);c.arc(x+34*s,y+10*s,26*s,0,7);
        c.fill();c.globalAlpha=1};
      cloud(96,150,1.15,.92);cloud(300,92,.95,.8);cloud(420,190,.8,.7);cloud(180,250,.7,.55);
      /* hills */
      c.fillStyle='#86c06a';c.beginPath();c.ellipse(120,GY+30,300,150,0,0,7);c.fill();
      c.fillStyle='#74b45c';c.beginPath();c.ellipse(520,GY+40,290,160,0,0,7);c.fill();
      /* ground */
      c.fillStyle='#7cbb4e';c.fillRect(0,GY,W,H-GY);
      c.fillStyle='#69a63f';c.fillRect(0,GY+34,W,H-GY-34);
      c.strokeStyle='rgba(60,110,40,.35)';c.lineWidth=3;
      for(let i=0;i<26;i++){const x=(i*29+((i*7)%13)*9)%W,y=GY+8+((i*11)%40);
        c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+4,y-12,x+9,y-16);c.stroke()}
      /* birds */
      c.strokeStyle='rgba(50,70,95,.45)';c.lineWidth=2.5;c.lineCap='round';
      [[210,150],[248,170],[186,186]].forEach(b=>{c.beginPath();c.moveTo(b[0]-9,b[1]);c.quadraticCurveTo(b[0]-4,b[1]-7,b[0],b[1]);c.quadraticCurveTo(b[0]+4,b[1]-7,b[0]+9,b[1]);c.stroke()});
      /* grass tufts near the sling */
      c.fillStyle='#5f9a37';
      for(let i=0;i<9;i++){const x=30+i*17;c.beginPath();c.moveTo(x,GY+6);c.lineTo(x+5,GY-14);c.lineTo(x+10,GY+6);c.fill()}
      /* shadows */
      c.fillStyle='rgba(40,80,30,.20)';
      c.beginPath();c.ellipse(CRATE.x+CRATE.w/2,GY+12,CRATE.w*.52,16,0,0,7);c.fill();
      c.beginPath();c.ellipse(SX,GY+8,44,11,0,0,7);c.fill();
      /* crate */
      c.fillStyle='#b07a45';rr(c,CRATE.x,CRATE.y,CRATE.w,CRATE.h,6);c.fill();
      c.strokeStyle='#8a5c31';c.lineWidth=4;rr(c,CRATE.x,CRATE.y,CRATE.w,CRATE.h,6);c.stroke();
      c.strokeStyle='rgba(120,80,40,.55)';c.lineWidth=3;
      for(let i=1;i<4;i++){const y=CRATE.y+i*CRATE.h/4;c.beginPath();c.moveTo(CRATE.x+4,y);c.lineTo(CRATE.x+CRATE.w-4,y);c.stroke()}
      c.beginPath();c.moveTo(CRATE.x+6,CRATE.y+6);c.lineTo(CRATE.x+CRATE.w-6,CRATE.y+CRATE.h-6);c.stroke();
      c.beginPath();c.moveTo(CRATE.x+CRATE.w-6,CRATE.y+6);c.lineTo(CRATE.x+6,CRATE.y+CRATE.h-6);c.stroke();
      c.fillStyle='rgba(255,255,255,.16)';c.fillRect(CRATE.x+4,CRATE.y+4,CRATE.w-8,6);
      /* wall */
      if(wall){
        c.fillStyle='#a5703f';rr(c,wall.x,wall.y,wall.w,wall.h,5);c.fill();
        c.strokeStyle='#7d5228';c.lineWidth=4;rr(c,wall.x,wall.y,wall.w,wall.h,5);c.stroke();
        c.strokeStyle='rgba(90,60,30,.5)';c.lineWidth=3;
        for(let i=1;i<7;i++){const y=wall.y+i*wall.h/7;c.beginPath();c.moveTo(wall.x+4,y);c.lineTo(wall.x+wall.w-4,y);c.stroke()}
      }
      /* slingshot stand */
      c.strokeStyle='#7a4a22';c.lineWidth=20;c.lineCap='round';
      c.beginPath();c.moveTo(SX,SY+22);c.lineTo(SX,GY-6);c.stroke();
      c.strokeStyle='#8d5a2b';c.lineWidth=6;c.beginPath();c.moveTo(SX-2,SY+24);c.lineTo(SX-2,GY-10);c.stroke();
      /* fork */
      c.strokeStyle='#7a4a22';c.lineWidth=17;c.lineCap='round';
      c.beginPath();c.moveTo(SX,SY+24);c.lineTo(SX-38,SY-66);c.stroke();
      c.beginPath();c.moveTo(SX,SY+24);c.lineTo(SX+38,SY-66);c.stroke();
      c.strokeStyle='#96612f';c.lineWidth=5;
      c.beginPath();c.moveTo(SX-3,SY+18);c.lineTo(SX-39,SY-62);c.stroke();
      c.beginPath();c.moveTo(SX-3,SY+18);c.lineTo(SX+35,SY-62);c.stroke();
    };
    drawBG();
    /* ---------- state ---------- */
    let balls=6,popped=0,fly=false,done=false,won=false,drag=false,freezing=false,tick=0;
    let bx=SX,by=SY,vx=0,vy=0;
    let trail=[],parts=[];
    const PT=[[SX-38,SY-66],[SX+38,SY-66]];
    const COL=['#ef5350','#42a5f5','#66bb6a','#ffca28','#ab47bc','#26c6da'];
    let bs=[];
    const makeTargets=()=>{
      const cnt=Math.min(6,2+lvl);
      bs=[];
      const slots=[[430,CRATE.y-66],[540,CRATE.y-66],[486,CRATE.y-196],[600,CRATE.y-64],[562,CRATE.y-194],[456,CRATE.y-238]];
      for(let i=0;i<cnt;i++){const s=slots[i];bs.push({x:s[0],y:s[1],r:38,alive:true,col:COL[i%COL.length],ph:i*1.7})}
    };
    makeTargets();
    const setHUD=()=>{const p=$('#slp');if(p)p.textContent=popped+'/'+bs.length;const b=$('#slb');if(b)b.textContent=balls;const l=$('#sll');if(l)l.textContent=lvl};
    const msg=t=>{const m=$('#slm');if(m)m.textContent=t};
    const resetStone=()=>{fly=false;bx=SX;by=SY;vx=vy=0;trail=[]};
    const burst=(x,y,col)=>{for(let i=0;i<14;i++){const a=Math.random()*6.283,s=1.6+Math.random()*4.4;
      parts.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1.2,l:26,col:col})}};
    /* ---------- input ---------- */
    const pt=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
    const down=e=>{
      if(fly||done||balls<=0)return;
      drag=true;try{cv.setPointerCapture&&cv.setPointerCapture(e.pointerId)}catch(_){}
      move(e);e.preventDefault();
    };
    const move=e=>{
      if(!drag)return;
      const p=pt(e);let dx=p.x-SX,dy=p.y-SY;
      const d=Math.hypot(dx,dy);
      if(d>MAXP){dx*=MAXP/d;dy*=MAXP/d}
      bx=SX+dx;by=SY+dy;e.preventDefault();
    };
    const up=e=>{
      if(!drag)return;drag=false;
      if(balls<=0){bx=SX;by=SY;return}
      const dx=SX-bx,dy=SY-by;
      if(Math.hypot(dx,dy)<14){bx=SX;by=SY;return}
      vx=dx*K;vy=dy*K;fly=true;balls--;setHUD();
      trail=[];beep(320,.09);
      msg('كورة في الهوا!');
    };
    listen(cv,'pointerdown',down);listen(cv,'pointermove',move);listen(cv,'pointerup',up);listen(cv,'pointercancel',up);
    /* ---------- level end ---------- */
    const end=win=>{
      if(done)return;done=true;won=win;
      if(win){SFX.play('win');confetti();lvl++;
        if(lvl-1>store.get('slingbest',0))store.set('slingbest',lvl-1);
        el.insertAdjacentHTML('beforeend',`<div class="panel pop"><div class="big good">المستوى خلص!</div><p class="muted">كسرت ${bs.length} بلالين بـ ${6-balls} كورة · أفضل مستوى ${store.get('slingbest',lvl-1)}</p></div><button class="btn" id="sln">المستوى اللي بعده</button>`);
      }else{SFX.play('lose');
        el.insertAdjacentHTML('beforeend',`<div class="panel pop"><div class="big bad">خلصت الكور</div><p class="muted">كسرت ${popped} من ${bs.length} · أفضل مستوى ${store.get('slingbest',1)}</p></div><button class="btn" id="sln">جرّب تاني</button>`);
      }
      const n=$('#sln');if(n)n.onclick=()=>{if(!win)lvl=1;start()};
    };
    /* ---------- loop ---------- */
    every(16,()=>{
      tick++;
      if(!done&&!freezing){
        if(fly){
          vy+=G;bx+=vx;by+=vy;
          trail.push({x:bx,y:by});if(trail.length>16)trail.shift();
          for(const b of bs){
            if(!b.alive)continue;
            const bxx=b.x,byy=b.y+Math.sin(tick*.05+b.ph)*4;
            if(Math.hypot(bx-bxx,by-byy)<b.r+8){
              b.alive=false;popped++;setHUD();beep(880,.07);beep(1240,.09);
              burst(bxx,byy,b.col);
              if(bs.every(t=>!t.alive)){freezing=true;fly=false;later(650,()=>end(true))}
            }
          }
          if(wall&&bx>wall.x-10&&bx<wall.x+wall.w+10&&by>wall.y&&by<GY){
            vx=-vx*.45;bx=bx<wall.x+wall.w/2?wall.x-10:wall.x+wall.w+10;beep(200,.08,'square',.07);
          }
          if(by>GY-10){by=GY-10;vy=-vy*.42;vx*=.7;if(Math.abs(vy)<2.4||Math.abs(vx)<.8){
            if(!bs.every(t=>!t.alive)){resetStone();if(balls<=0)later(420,()=>end(false))}
          }}
          if(bx<-60||bx>W+60||by>H+60){if(!bs.every(t=>!t.alive)){resetStone();if(balls<=0)later(420,()=>end(false))}}
        }
        parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.22;p.vx*=.99;p.l--});
        parts=parts.filter(p=>p.l>0);
      }
      /* ---------- paint ---------- */
      g.clearRect(0,0,W,H);
      g.drawImage(bgc,0,0);
      /* balloons */
      bs.forEach(b=>{
        if(!b.alive)return;
        const y=b.y+Math.sin(tick*.05+b.ph)*4;
        g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2.5;
        g.beginPath();g.moveTo(b.x,y+b.r*1.02);
        g.quadraticCurveTo(b.x+10,y+b.r+22,b.x-4,y+b.r+44);
        g.quadraticCurveTo(b.x+8,y+b.r+60,b.x+1,y+b.r+70);g.stroke();
        const bg=g.createRadialGradient(b.x-9,y-11,3,b.x,y,b.r*1.15);
        bg.addColorStop(0,'#ffffff');bg.addColorStop(.35,b.col);bg.addColorStop(1,'rgba(0,0,0,.22)');
        g.fillStyle=bg;g.beginPath();g.ellipse(b.x,y,b.r*.86,b.r,0,0,7);g.fill();
        g.fillStyle=b.col;g.beginPath();g.moveTo(b.x-5,y+b.r*.94);g.lineTo(b.x+5,y+b.r*.94);g.lineTo(b.x,y+b.r+8);g.closePath();g.fill();
        g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(b.x-8,y-12,6,10,-.4,0,7);g.fill();
      });
      /* particles */
      parts.forEach(p=>{g.globalAlpha=Math.max(0,p.l/26);g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,3.4,0,7);g.fill()});
      g.globalAlpha=1;
      /* trail */
      trail.forEach((t,i)=>{g.globalAlpha=.12+.5*(i/trail.length);g.fillStyle='#e8eef7';g.beginPath();g.arc(t.x,t.y,3.2,0,7);g.fill()});
      g.globalAlpha=1;
      /* bands + pouch */
      const pc=Math.hypot(SX-bx,SY-by)>2;
      g.strokeStyle='#3f2711';g.lineWidth=9;g.lineCap='round';
      g.beginPath();g.moveTo(PT[0][0],PT[0][1]);g.lineTo(bx,by);g.stroke();
      if(!fly){g.fillStyle='#4a2d13';rr(g,bx-16,by-11,32,22,7);g.fill();g.fillStyle='#5f3a19';rr(g,bx-14,by-9,28,18,6);g.fill()}
      /* stone */
      if(!fly){
        g.fillStyle='#8d99a8';g.beginPath();g.arc(bx,by,14,0,7);g.fill();
        g.fillStyle='#b9c4d0';g.beginPath();g.arc(bx-4,by-5,6,0,7);g.fill();
        g.strokeStyle='#4f5a67';g.lineWidth=2.5;g.beginPath();g.arc(bx,by,14,0,7);g.stroke();
      }else{
        g.fillStyle='#8d99a8';g.beginPath();g.arc(bx,by,12,0,7);g.fill();
        g.fillStyle='#c3ccd8';g.beginPath();g.arc(bx-3,by-4,4.5,0,7);g.fill();
      }
      g.strokeStyle='#4f3016';g.lineWidth=9;
      g.beginPath();g.moveTo(PT[1][0],PT[1][1]);g.lineTo(bx,by);g.stroke();
      /* aim preview */
      if(drag&&pc){
        let px=bx,py=by,qx=(SX-bx)*K,qy=(SY-by)*K;
        for(let i=0;i<58;i++){
          qy+=G;px+=qx;py+=qy;
          if(py>GY-8||px>W||px<0)break;
          if(i%3===0){
            g.fillStyle='rgba(20,32,54,.35)';g.beginPath();g.arc(px,py,4.4,0,7);g.fill();
            g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.arc(px,py,2.4,0,7);g.fill();
          }
        }
      }
      /* power bar */
      if(drag){
        const d=Math.min(1,Math.hypot(SX-bx,SY-by)/MAXP);
        g.fillStyle='rgba(0,0,0,.35)';rr(g,SX-56,GY+22,112,14,7);g.fill();
        g.fillStyle=d>.82?'#ef5350':d>.55?'#ffca28':'#66bb6a';rr(g,SX-54,GY+24,108*d,10,5);g.fill();
      }
    });
    setHUD();
    window.__sl=()=>({
      level:()=>lvl,balls:()=>balls,popped:()=>popped,total:()=>bs.length,fly:()=>fly,done:()=>done,won:()=>won,
      stone:()=>({x:bx,y:by,vx:vx,vy:vy}),
      targets:()=>bs.map(b=>({x:b.x,y:b.y,r:b.r,alive:b.alive})),
      dragTo:(x,y)=>{drag=true;bx=SX-x;by=SY-y},
      release:()=>up({}),
      launch:(x,y)=>{drag=true;bx=SX-x;by=SY-y;up({})},
      aim:(x,y)=>{const dx=SX-x,dy=SY-y;return{vx:dx*K,vy:dy*K}}
    });
  };
  start();
});
