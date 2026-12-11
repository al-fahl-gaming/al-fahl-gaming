/* ===== بازل الصور ===== */
add('jigsaw','بازل الصور','🧩','ألعاب ذكاء','اسحب القطع وركّب الصورة',el=>{
  const ok=alive();
  if(!document.getElementById('jgcss'))document.head.insertAdjacentHTML('beforeend',`<style id="jgcss">
.jg-hud{display:flex;justify-content:space-between;align-items:center;gap:8px;background:linear-gradient(180deg,#2b2454,#1c1737);border:1px solid #4a3f7d;border-radius:14px;padding:9px 11px;margin-bottom:8px;font-size:13px;color:#efe9ff}
.jg-hud b{color:#ffd54a;font-size:15px}
.jg-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin-top:8px}
.jg-tabs .btn{margin:0;padding:11px 0;font-size:15px}
.jg-tabs .btn.on{background:linear-gradient(90deg,#ffd54a,#ff9100);color:#1a0d00}
.jg-msg{background:linear-gradient(180deg,#2b2454,#1c1737);border:1px solid #4a3f7d;border-radius:12px;padding:8px 10px;text-align:center;font-size:13px;margin-top:8px;color:#efe9ff;line-height:1.6}
.jg-msg b{color:#ffd54a}
</style>`);
  const N0=store.get('jgsize',3);
  let size=[3,4,5].indexOf(N0)>=0?N0:3;
  const W=330;
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  /* ---------- الصور ---------- */
  const drawScene=(c,S,kind)=>{
    if(kind===0){ /* بحر ونخلة */
      const sky=c.createLinearGradient(0,0,0,S*.56);sky.addColorStop(0,'#6fc3ff');sky.addColorStop(1,'#ffe7b3');
      c.fillStyle=sky;c.fillRect(0,0,S,S*.56);
      c.fillStyle='#ffd54a';c.beginPath();c.arc(S*.74,S*.19,S*.085,0,7);c.fill();
      c.fillStyle='rgba(255,255,255,.75)';
      [[.18,.12,.10,.045],[.28,.17,.075,.032],[.12,.22,.06,.026]].forEach(q=>{c.beginPath();c.ellipse(S*q[0],S*q[1],S*q[2],S*q[3],0,0,7);c.fill()});
      const sea=c.createLinearGradient(0,S*.56,0,S*.8);sea.addColorStop(0,'#28b0d6');sea.addColorStop(1,'#0a5f86');
      c.fillStyle=sea;c.fillRect(0,S*.56,S,S*.24);
      c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=S*.006;
      for(let i=0;i<4;i++){const y=S*(.60+i*.05);c.beginPath();for(let x=0;x<=S;x+=S*.02)c.lineTo(x,y+Math.sin(x/(S*.06)+i)*S*.006);c.stroke()}
      const sand=c.createLinearGradient(0,S*.8,0,S);sand.addColorStop(0,'#ffe6b0');sand.addColorStop(1,'#e2b26a');
      c.fillStyle=sand;c.fillRect(0,S*.8,S,S*.2);
      c.fillStyle='rgba(0,0,0,.06)';c.beginPath();c.ellipse(S*.5,S*.99,S*.34,S*.05,0,0,7);c.fill();
      /* نخلة */
      const px=S*.16,base=S*.97;
      c.strokeStyle='#8a5a2b';c.lineWidth=S*.035;c.lineCap='round';
      c.beginPath();c.moveTo(px,base);c.quadraticCurveTo(px-S*.02,S*.66,px+S*.03,S*.44);c.stroke();
      c.strokeStyle='#2f8f4a';c.lineWidth=S*.022;
      for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.42;
        c.beginPath();c.moveTo(px+S*.03,S*.44);
        c.quadraticCurveTo(px+S*.03+Math.cos(a)*S*.11,S*.44+Math.sin(a)*S*.11-S*.02,px+S*.03+Math.cos(a)*S*.19,S*.44+Math.sin(a)*S*.19+S*.03);c.stroke()}
      c.fillStyle='#c98a3a';c.beginPath();c.arc(px+S*.02,S*.46,S*.018,0,7);c.fill();c.beginPath();c.arc(px+S*.05,S*.47,S*.016,0,7);c.fill();
    }else if(kind===1){ /* مدينة بالليل */
      const sky=c.createLinearGradient(0,0,0,S);sky.addColorStop(0,'#0a0f2e');sky.addColorStop(.55,'#241a5c');sky.addColorStop(1,'#3a1f5e');
      c.fillStyle=sky;c.fillRect(0,0,S,S);
      for(let i=0;i<70;i++){const x=Math.random()*S,y=Math.random()*S*.6,r=Math.random()*S*.004+S*.0015;
        c.fillStyle='rgba(255,255,255,'+(0.25+Math.random()*0.6)+')';c.beginPath();c.arc(x,y,r,0,7);c.fill()}
      c.fillStyle='#fff6d0';c.beginPath();c.arc(S*.2,S*.17,S*.07,0,7);c.fill();
      c.fillStyle='rgba(255,255,255,.10)';c.beginPath();c.arc(S*.2,S*.17,S*.12,0,7);c.fill();
      const bs=[[.02,.42,.16,.58],[.18,.55,.13,.45],[.31,.34,.18,.66],[.49,.5,.14,.5],[.63,.28,.17,.72],[.8,.46,.2,.54]];
      bs.forEach((b,i)=>{
        const x=S*b[0],w=S*b[2],h=S*b[3],y=S-h;
        const g=c.createLinearGradient(x,y,x+w,y);g.addColorStop(0,'#1b2450');g.addColorStop(1,'#2b3570');
        c.fillStyle=g;c.fillRect(x,y,w,h);
        c.fillStyle='rgba(255,214,102,.85)';
        const cols=Math.max(2,Math.floor(w/(S*.045))),rows=Math.max(3,Math.floor(h/(S*.06)));
        for(let r=0;r<rows;r++)for(let cc=0;cc<cols;cc++){
          if(Math.random()<.45)continue;
          const wx=x+w*(cc+0.5)/cols-S*.012,wy=y+h*(r+0.5)/rows-S*.012;
          c.fillRect(wx,wy,S*.024,S*.024);
        }
        c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x,y,w,S*.008);
      });
      c.fillStyle='#0a0f2e';c.fillRect(0,S*.94,S,S*.06);
      c.fillStyle='rgba(255,214,102,.25)';c.fillRect(0,S*.94,S,S*.004);
    }else{ /* جبال وبحيرة */
      const sky=c.createLinearGradient(0,0,0,S*.62);sky.addColorStop(0,'#2b1b5e');sky.addColorStop(.5,'#6a3f8f');sky.addColorStop(1,'#f0a06a');
      c.fillStyle=sky;c.fillRect(0,0,S,S*.62);
      c.fillStyle='#ffd9a0';c.beginPath();c.arc(S*.5,S*.5,S*.11,0,7);c.fill();
      c.fillStyle='rgba(255,217,160,.18)';c.beginPath();c.arc(S*.5,S*.5,S*.2,0,7);c.fill();
      const m=(cx,w,h,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(cx-w/2,S*.62);c.lineTo(cx,S*.62-h);c.lineTo(cx+w/2,S*.62);c.closePath();c.fill()};
      m(S*.22,S*.7,S*.34,'#3a2a63');m(S*.5,S*.9,S*.44,'#4b3475');m(S*.78,S*.62,S*.3,'#3a2a63');
      c.fillStyle='rgba(255,255,255,.85)';
      c.beginPath();c.moveTo(S*.5-S*.09,S*.62-S*.44*.55);c.lineTo(S*.5,S*.62-S*.44);c.lineTo(S*.5+S*.09,S*.62-S*.44*.55);c.lineTo(S*.5+S*.03,S*.62-S*.44*.62);c.lineTo(S*.5,S*.62-S*.44*.52);c.lineTo(S*.5-S*.03,S*.62-S*.44*.62);c.closePath();c.fill();
      const lake=c.createLinearGradient(0,S*.62,0,S);lake.addColorStop(0,'#2b4f8f');lake.addColorStop(1,'#12234a');
      c.fillStyle=lake;c.fillRect(0,S*.62,S,S*.38);
      c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=S*.006;
      for(let i=0;i<6;i++){const y=S*(.66+i*.055);c.beginPath();for(let x=0;x<=S;x+=S*.02)c.lineTo(x,y+Math.sin(x/(S*.05)+i*1.7)*S*.007);c.stroke()}
      c.fillStyle='rgba(255,217,160,.22)';c.beginPath();c.ellipse(S*.5,S*.72,S*.09,S*.02,0,0,7);c.fill();
      for(let i=0;i<5;i++){const x=S*(.06+i*.21),y=S*(.985-Math.random()*.05);
        c.fillStyle='#123a24';c.beginPath();c.moveTo(x,y-S*.13);c.lineTo(x+S*.05,y);c.lineTo(x-S*.05,y);c.closePath();c.fill()}
    }
  };
  const pic=document.createElement('canvas');
  const paintPic=(kind)=>{
    const S=660;pic.width=S;pic.height=S;
    const c=pic.getContext('2d');c.clearRect(0,0,S,S);
    drawScene(c,S,kind);
  };
  /* ---------- الحالة ---------- */
  let scene=rand(3),solved=false,secs=0,P=[],order=[],ps=W/size,drag=null,moves=0,tick=null;
  const bestAll=store.get('jgbest',{});
  const fmt=s=>Math.floor(s/60)+':'+('0'+(s%60)).slice(-2);
  const hud=()=>`<div class="jg-hud"><span>الوقت <b id="jgt">${fmt(secs)}</b></span><span>حركات <b id="jgm">${moves}</b></span><span>أحسن <b id="jgb">${bestAll[size]?fmt(bestAll[size]):'—'}</b></span></div>`;
  const start=()=>{
    if(tick){tick();tick=null}
    solved=false;secs=0;moves=0;drag=null;
    paintPic(scene);
    ps=W/size;
    P=[];order=[];
    for(let r=0;r<size;r++)for(let c=0;c<size;c++)P.push({r:r,c:c,x:0,y:0,locked:false,flash:0});
    /* توزيع عشوائي متباعد */
    P.forEach((p,idx)=>{
      const hx=p.c*ps,hy=p.r*ps;let bx=0,by=0,bs=-1;
      for(let t=0;t<90;t++){
        const x=Math.random()*(W-ps),y=Math.random()*(W-ps);
        let m=1e9;P.forEach((q,j)=>{if(j>=idx)return;const d=Math.hypot((x+ps/2)-(q.x+ps/2),(y+ps/2)-(q.y+ps/2));if(d<m)m=d});
        const dh=Math.hypot(x-hx,y-hy);
        if(dh<ps*.5)continue;
        if(m>bs){bs=m;bx=x;by=y}
        if(m>ps*.72)break;
      }
      p.x=bx;p.y=by;
    });
    P.forEach((p,i)=>order.push(i));
    el.innerHTML=hud()+`<div style="display:flex;justify-content:center"><canvas id="jgcv" style="width:100%;max-width:${W}px;height:auto;display:block;border-radius:16px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div><div class="jg-msg" id="jgmsg">اسحب القطع لحد ما تركّب الصورة كاملة</div><div class="jg-tabs">${[3,4,5].map(n=>`<button class="btn alt ${n===size?'on':''}" data-n="${n}">${n}×${n}</button>`).join('')}<button class="btn alt" id="jgnew" style="grid-column:1/-1">صورة تانية</button></div>`;
    $$('button[data-n]',el).forEach(b=>b.onclick=()=>{size=+b.dataset.n;store.set('jgsize',size);start()});
    $('#jgnew').onclick=()=>{scene=(scene+1)%3;start()};
    const cv=$('#jgcv');const ctx=cv.getContext('2d');
    cv.width=W*2;cv.height=W*2;
    const paint=()=>{
      ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,W,W);
      rr(ctx,0,0,W,W,14);ctx.fillStyle='#141032';ctx.fill();
      if(!solved){ctx.globalAlpha=.20;ctx.drawImage(pic,0,0,W,W);ctx.globalAlpha=1}
      const one=(p)=>{
        const s2=p.locked?ps+1:ps,o=p.locked?-0.5:0;
        if(!p.locked){rr(ctx,p.x+2,p.y+3,ps,ps,7);ctx.fillStyle='rgba(0,0,0,.42)';ctx.fill()}
        ctx.save();
        if(p.locked){ctx.beginPath();ctx.rect(p.x-1,p.y-1,s2,s2);ctx.clip()}
        else{rr(ctx,p.x,p.y,s2,s2,5);ctx.clip()}
        ctx.drawImage(pic,p.c*ps*2,p.r*ps*2,ps*2,ps*2,p.x+o,p.y+o,s2,s2);
        ctx.restore();
        if(!p.locked){rr(ctx,p.x+.5,p.y+.5,ps-1,ps-1,5);ctx.lineWidth=1.6;ctx.strokeStyle='rgba(255,255,255,.85)';ctx.stroke()}
      };
      order.forEach(i=>{if(P[i].locked)one(P[i])});
      order.forEach(i=>{if(!P[i].locked)one(P[i])});
      rr(ctx,1.5,1.5,W-3,W-3,13);ctx.lineWidth=3;ctx.strokeStyle=solved?'#ffd54a':'rgba(255,213,79,.30)';ctx.stroke();
      if(solved){
        ctx.fillStyle='rgba(10,6,26,.72)';ctx.fillRect(0,W/2-26,W,52);
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
        ctx.font='bold 22px system-ui,-apple-system,sans-serif';ctx.fillStyle='#ffd54a';
        ctx.fillText('خلصتها في '+fmt(secs),W/2,W/2);ctx.direction='ltr';ctx.textAlign='left';ctx.textBaseline='alphabetic';
      }
    };
    const upd=()=>{const t=$('#jgt'),m=$('#jgm'),b=$('#jgb');if(t)t.textContent=fmt(secs);if(m)m.textContent=moves;if(b)b.textContent=bestAll[size]?fmt(bestAll[size]):'—'};
    const at=(ev)=>{const b=cv.getBoundingClientRect();return{x:(ev.clientX-b.left)/b.width*W,y:(ev.clientY-b.top)/b.height*W}};
    const pick=pt=>{for(let k=order.length-1;k>=0;k--){const i=order[k],p=P[i];if(p.locked)continue;
      if(pt.x>=p.x&&pt.x<=p.x+ps&&pt.y>=p.y&&pt.y<=p.y+ps)return i}return -1};
    cv.addEventListener('pointerdown',ev=>{
      if(!ok()||solved)return;const pt=at(ev);const i=pick(pt);if(i<0)return;
      const p=P[i];drag={i:i,dx:pt.x-p.x,dy:pt.y-p.y};
      order.splice(order.indexOf(i),1);order.push(i);
      if(cv.setPointerCapture)try{cv.setPointerCapture(ev.pointerId)}catch(e){}
      ev.preventDefault();beep(520,.03);paint();
    });
    cv.addEventListener('pointermove',ev=>{
      if(!drag)return;const pt=at(ev);const p=P[drag.i];
      p.x=Math.max(-ps*.2,Math.min(W-ps*.8,pt.x-drag.dx));
      p.y=Math.max(-ps*.2,Math.min(W-ps*.8,pt.y-drag.dy));
      ev.preventDefault();paint();
    });
    const drop=ev=>{
      if(!drag)return;const p=P[drag.i];const hx=p.c*ps,hy=p.r*ps;
      if(Math.abs(p.x-hx)<ps*.24&&Math.abs(p.y-hy)<ps*.24){
        p.x=hx;p.y=hy;p.locked=true;moves++;beep(760,.06);
        if(P.every(q=>q.locked)){
          solved=true;
          if(tick)tick();
          if(!bestAll[size]||secs<bestAll[size]){bestAll[size]=secs;store.set('jgbest',bestAll)}
          const m=$('#jgmsg');if(m)m.innerHTML='<b>خلصتها في '+fmt(secs)+'</b> · '+(bestAll[size]===secs?'أحسن وقت ليك':'جرّب أسرع');
          upd();
        }else{const m=$('#jgmsg');if(m)m.textContent='قطعة في مكانها · فاضل '+(P.filter(q=>!q.locked).length);upd()}
      }else{moves++;upd()}
      drag=null;paint();
    };
    cv.addEventListener('pointerup',drop);
    cv.addEventListener('pointercancel',drop);
    paint();upd();
    el.__jg=()=>({W:W,ps:ps,solved:solved,secs:secs,size:size,P:P.map(p=>({r:p.r,c:p.c,x:p.x,y:p.y,locked:p.locked}))});
    tick=every(1000,()=>{if(!ok()||solved)return;secs++;upd()});
  };
  start();
});
