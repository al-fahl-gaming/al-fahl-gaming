/* ===== عبور الشارع ===== */
add('cross','عبور الشارع','🚗','ألعاب سرعة','وصّل للناحية التانية من غير ما العربيات تخبطك',el=>{
  const C=9,Rw=12,ZX=40,ZY=34,W=C*ZX,H=Rw*ZY,MED=5;
  let gen=0,stopPaint=null;
  const start=()=>{
    const my=++gen;
    if(stopPaint){stopPaint();stopPaint=null}
    const bst=+(store.get('crpts',0)||0);
    const hearts=n=>[0,1,2].map(i=>`<svg viewBox="0 0 24 24" width="18" height="18" style="vertical-align:-3px"><path d="M12 21s-7-4.6-9-9.1A5 5 0 0 1 12 7.4 5 5 0 0 1 21 11.9C19 16.4 12 21 12 21z" fill="${i<n?'#ff5c7a':'rgba(255,255,255,.14)'}" stroke="${i<n?'#ff9aad':'rgba(255,255,255,.22)'}" stroke-width="1.2"/></svg>`).join('');
    el.innerHTML=`<style>
.cr-hud{display:flex;justify-content:space-around;align-items:center;padding:5px 6px;margin-bottom:6px}
.cr-k{font-size:12px;color:#cfc6ff;white-space:nowrap;text-align:center}
.cr-k b{display:block;font-size:20px;line-height:1.2}
.cr-h{line-height:0;height:18px}
.cr-wrap{position:relative;width:100%;max-width:340px;margin:0 auto;aspect-ratio:360/408}
.cr-wrap>canvas{position:absolute;inset:0;width:100%;height:100%;border-radius:14px;box-shadow:0 10px 26px #00000066;touch-action:none;display:block}
.cr-msg{text-align:center;min-height:18px;margin:6px 0 0;font-size:12px;line-height:1.4}
.cr-pad{display:flex;gap:8px;justify-content:center;margin-top:8px;max-width:340px;margin-left:auto;margin-right:auto}
.cr-pad .btn{flex:1 1 0;white-space:nowrap;font-size:14px;padding:9px 4px}
.cr-end{margin-top:8px}
</style>
<div class="panel row cr-hud"><span class="cr-k">قلوب<span class="cr-h" id="cr-h">${hearts(3)}</span></span><span class="cr-k">نقط<b class="gold" id="cr-s">0</b></span><span class="cr-k">أفضل<b class="gold" id="cr-b">${bst}</b></span></div>
<div class="cr-wrap"><canvas id="crcv" width="${W}" height="${H}"></canvas></div>
<p id="cr-msg" class="muted cr-msg">مرحلة 1 · اتحرك بالأسهم أو بالسحب · الذبابة بـ 5 نقط</p>
<div class="cr-pad" dir="ltr"><button class="btn sm" id="cr-l">⬅</button><button class="btn sm" id="cr-u">⬆</button><button class="btn sm" id="cr-d">⬇</button><button class="btn sm" id="cr-r">➡</button></div>`;
    const cv=$('#crcv'),g=cv.getContext('2d');
    let px=4,py=Rw-1,lives=3,score=0,level=1,over=false,dead=null,hop=null,tick=0,frz=false;
    let lanes=[],fly=null,banner=null,burst=[];
    let bestNow=bst;
    const mk=()=>{
      lanes=[];
      for(let r=1;r<Rw-1;r++){
        if(r===MED){lanes[r]=null;continue}
        const dir=r%2?1:-1;
        const sp=(0.85+Math.random()*1.05)*(1+level*.15);
        const kr=Math.random();
        const kind=kr<.22?'truck':kr<.4?'bike':'car';
        const len=kind==='truck'?2:1;
        const n=kind==='truck'?2:(kind==='bike'?3+Math.floor(Math.random()*2):2+Math.floor(Math.random()*2));
        const gap=C/n,cars=[];
        for(let k=0;k<n;k++)cars.push((k*gap+Math.random()*1.1)%C);
        lanes[r]={dir:dir,sp:sp,kind:kind,len:len,cars:cars,
          col:kind==='bike'?'#ffca28':['#ef5350','#42a5f5','#7e57c2','#ff7043','#26a69a','#78909c'][Math.floor(Math.random()*6)]};
      }
    };
    const msg=()=>{const m=$('#cr-msg');
      if(m)m.textContent='مرحلة '+level+' · '+(fly?'الذبابة ظهرت في الشارع':'الذبابة بـ 5 نقط')};
    const hud=()=>{const h=$('#cr-h'),s=$('#cr-s'),b=$('#cr-b');
      if(h)h.innerHTML=hearts(lives);if(s)s.textContent=score;
      if(b)b.textContent=Math.max(bestNow,score)};
    const bg=document.createElement('canvas');bg.width=W;bg.height=H;
    (()=>{const b=bg.getContext('2d');
      for(let r=0;r<Rw;r++){
        const y=r*ZY;
        if(r===0||r===Rw-1||r===MED){
          const gr=b.createLinearGradient(0,y,0,y+ZY);
          gr.addColorStop(0,'#7cb342');gr.addColorStop(1,'#4e7d2c');
          b.fillStyle=gr;b.fillRect(0,y,W,ZY);
          b.strokeStyle='rgba(24,70,24,.4)';b.lineWidth=1;
          for(let i=0;i<46;i++){const x=Math.random()*W,yy=y+4+Math.random()*(ZY-8);
            b.beginPath();b.moveTo(x,yy);b.lineTo(x+1.5,yy-5);b.stroke()}
          b.strokeStyle='rgba(255,255,255,.35)';b.lineWidth=2;
          b.beginPath();b.moveTo(0,y+1);b.lineTo(W,y+1);b.stroke();
          b.beginPath();b.moveTo(0,y+ZY-1);b.lineTo(W,y+ZY-1);b.stroke();
        }else{
          const gr=b.createLinearGradient(0,y,0,y+ZY);
          gr.addColorStop(0,'#4a525a');gr.addColorStop(1,'#383f45');
          b.fillStyle=gr;b.fillRect(0,y,W,ZY);
          b.fillStyle='rgba(255,255,255,.035)';
          for(let i=0;i<40;i++)b.fillRect(Math.random()*W,y+Math.random()*ZY,2,1);
          b.strokeStyle='rgba(255,235,120,.7)';b.lineWidth=2;b.setLineDash([13,11]);
          b.beginPath();b.moveTo(0,y+ZY);b.lineTo(W,y+ZY);b.stroke();b.setLineDash([]);
        }
      }
      b.fillStyle='#c7c7c7';b.fillRect(0,ZY-3,W,3);
      b.fillRect(0,(Rw-1)*ZY,W,3);
      b.strokeStyle='rgba(255,255,255,.55)';b.lineWidth=3;
      b.beginPath();b.moveTo(0,ZY);b.lineTo(W,ZY);b.stroke();
      const fx=4*ZX+ZX/2;
      b.fillStyle='#e0e0e0';b.fillRect(fx-2,4,4,ZY-8);
      b.fillStyle='#ef5350';b.beginPath();b.moveTo(fx+2,5);b.lineTo(fx+2+22,12);b.lineTo(fx+2,19);b.closePath();b.fill();
      b.fillStyle='#fff';for(let i=0;i<3;i++)b.fillRect(fx+4+i*7,7,4,2);
    })();
    const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
    const drawCar=(x,y,w,col,dir,kind)=>{
      const h=ZY-14;
      g.fillStyle='rgba(0,0,0,.3)';rr(x+1,y+4,w,h,7);g.fill();
      const gr=g.createLinearGradient(0,y,0,y+h);
      gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,.4)');
      g.fillStyle=col;rr(x,y,w,h,7);g.fill();
      g.fillStyle=gr;rr(x,y,w,h,7);g.fill();
      if(kind==='truck'){
        const cw=w*.3;
        const cx=dir>0?x+w-cw:x;
        g.fillStyle='rgba(235,235,235,.92)';rr(dir>0?x+2:x+cw+2,y+1,w-cw-4,h-2,5);g.fill();
        g.fillStyle='rgba(20,30,45,.8)';rr(cx+3,y+2,cw-6,h-4,4);g.fill();
        g.fillStyle='rgba(255,255,255,.28)';g.fillRect(cx+5,y+3,(cw-10)*.4,h-6);
      }else if(kind==='bike'){
        g.fillStyle='rgba(20,30,45,.85)';rr(x+w*.3,y+2,w*.34,h-4,4);g.fill();
      }else{
        g.fillStyle='rgba(20,30,45,.85)';const cw=w*.34,cx=dir>0?x+w*.42:x+w*.24;rr(cx,y+3,cw,h-6,3);g.fill();
        g.fillStyle='rgba(255,255,255,.25)';g.fillRect(cx+2,y+4,cw*.35,h-8);
      }
      const hx=dir>0?x+w-4:x;
      g.fillStyle='#fff7c2';g.fillRect(hx,y+2,4,3);g.fillRect(hx,y+h-5,4,3);
      g.fillStyle='#e53935';const tx=dir>0?x:x+w-3;g.fillRect(tx,y+2,3,3);g.fillRect(tx,y+h-5,3,3);
    };
    const drawChick=(cx,cy,lift,dying)=>{
      g.fillStyle='rgba(0,0,0,'+(.28-Math.min(.2,lift*.02))+')';
      g.beginPath();g.ellipse(cx,cy+12,10-Math.min(4,lift*.5),4,0,0,7);g.fill();
      g.save();g.translate(cx,cy-lift);
      if(dying){g.rotate((dead.t%8)*.35);}
      g.fillStyle='#fff';g.beginPath();g.ellipse(0,2,10,9,0,0,7);g.fill();
      g.fillStyle='#e8e8e8';g.beginPath();g.ellipse(-6,4,4,5,.4,0,7);g.fill();
      g.fillStyle='#fff';g.beginPath();g.arc(0,-8,6.5,0,7);g.fill();
      g.fillStyle='#e53935';g.beginPath();g.arc(-2,-14,2.4,0,7);g.arc(1,-15,2.6,0,7);g.arc(4,-13,2.2,0,7);g.fill();
      g.fillStyle='#ffa000';g.beginPath();g.moveTo(-1,-8);g.lineTo(-1,-4);g.lineTo(-7,-6);g.closePath();g.fill();
      g.fillStyle='#111';
      if(dying){g.fillRect(-5,-11,3,1.6);g.fillRect(-3.5,-12.4,1.6,3);g.fillRect(2,-11,3,1.6);g.fillRect(3.5,-12.4,1.6,3)}
      else{g.beginPath();g.arc(-2.5,-9,1.6,0,7);g.arc(2.5,-9,1.6,0,7);g.fill()}
      g.restore();
    };
    const vis=()=>{
      if(!hop)return{x:px*ZX+ZX/2,y:py*ZY+ZY/2,lift:0};
      const t=hop.t/5;
      return{x:(hop.fx+(hop.tx-hop.fx)*t)*ZX+ZX/2,y:(hop.fy+(hop.ty-hop.fy)*t)*ZY+ZY/2,lift:Math.sin(Math.PI*t)*9};
    };
    const draw=()=>{
      g.setTransform(1,0,0,1,0,0);
      g.clearRect(0,0,W,H);
      g.drawImage(bg,0,0);
      for(let r=1;r<Rw-1;r++){
        const l=lanes[r];
        if(!l)continue;
        for(let i=0;i<l.cars.length;i++){
          const x=((l.cars[i]%C)+C)%C;
          [x,x-C].forEach(xx=>{
            const sx=xx*ZX+3;
            if(sx>W||sx+l.len*ZX<-4)return;
            drawCar(sx,r*ZY+7,l.len*ZX-6,l.col,l.dir,l.kind);
          });
        }
      }
      if(fly){
        const fx=fly.c*ZX+ZX/2,fy=fly.r*ZY+ZY/2+Math.sin(tick*.25)*2;
        g.fillStyle='rgba(255,241,118,.3)';g.beginPath();g.arc(fx,fy,15,0,7);g.fill();
        g.strokeStyle='rgba(255,241,118,.55)';g.lineWidth=2;g.beginPath();g.arc(fx,fy,15,0,7);g.stroke();
        g.fillStyle='rgba(255,255,255,.78)';
        g.beginPath();g.ellipse(fx-7,fy-7,7,4,-.6,0,7);g.fill();
        g.beginPath();g.ellipse(fx+7,fy-7,7,4,.6,0,7);g.fill();
        g.fillStyle='#263238';g.beginPath();g.ellipse(fx,fy,5.5,7,0,0,7);g.fill();
        g.fillStyle='#ff7043';g.beginPath();g.arc(fx,fy-7,2.8,0,7);g.fill();
        if(fly.ttl<80&&tick%8<4){g.globalAlpha=.9;g.strokeStyle='#fff59d';g.lineWidth=2;
          g.beginPath();g.arc(fx,fy,10,0,7);g.stroke();g.globalAlpha=1}
      }
      burst.forEach(b=>{g.globalAlpha=Math.max(0,b.l/16);g.fillStyle=b.c;
        g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fill()});
      g.globalAlpha=1;
      const v=vis();
      drawChick(v.x,v.y,v.lift,!!dead);
      if(banner){
        banner.t--;
        const a=Math.min(1,banner.t/10);
        g.globalAlpha=a;
        g.fillStyle='rgba(0,0,0,.55)';rr(W/2-80,H*.44,160,44,12);g.fill();
        g.fillStyle='#ffd54a';g.font='bold 24px sans-serif';g.textAlign='center';g.direction='rtl';
        g.fillText(banner.txt,W/2,H*.44+30);
        g.globalAlpha=1;
        if(banner.t<=0)banner=null;
      }
    };
    const collide=()=>{
      const l=lanes[py];
      if(!l)return false;
      return l.cars.some(x=>{
        const wx=((x%C)+C)%C;
        return [wx,wx-C].some(xx=>px+.85>xx+.1&&px+.15<xx+l.len-.1);
      });
    };
    const die=()=>{
      if(dead)return;
      lives--;dead={t:24};beep(140,.24,'sawtooth',.1);
      for(let k=0;k<12;k++)burst.push({x:px*ZX+ZX/2+(Math.random()-.5)*26,y:py*ZY+ZY/2+(Math.random()-.5)*20,
        r:2+Math.random()*3,l:16,c:'#ff5252'});
      hud();
    };
    const arrive=()=>{
      if(fly&&fly.c===px&&fly.r===py){score+=5;fly=null;beep(1000,.09);banner={t:22,txt:'+5'};hud()}
      if(py===0){
        score+=10;level++;beep(700,.08);later(90,()=>beep(950,.12));
        banner={t:30,txt:'عدّيت!'};
        px=4;py=Rw-1;hop=null;fly=null;mk();hud();
        for(let k=0;k<14;k++)burst.push({x:W/2+(Math.random()-.5)*60,y:H-40-Math.random()*40,r:2+Math.random()*3,l:18,c:'#69f0ae'});
        msg();return;
      }
      if(collide()){die();return}
    };
    const mv=(dx,dy)=>{
      if(over||dead||hop||frz)return;
      const nx=Math.max(0,Math.min(C-1,px+dx)),ny=Math.max(0,Math.min(Rw-1,py+dy));
      if(nx===px&&ny===py)return;
      hop={fx:px,fy:py,tx:nx,ty:ny,t:0};
      px=nx;py=ny;beep(520,.03,'triangle',.06);
    };
    const end=()=>{
      if(over)return;over=true;
      bestNow=Math.max(bestNow,score);store.set('crpts',bestNow);
      hud();
      const rec=score>bst&&score>0;
      if(rec){SFX.play('win');confetti()}
      el.insertAdjacentHTML('beforeend',`<div class="panel pop cr-end"><div class="big gold">نقاطك ${score}</div><p class="muted">وصلت للمرحلة ${level} · ${rec?'رقم قياسي جديد':'أفضل نتيجة '+bestNow}</p><button class="btn" id="cr-again">العب تاني</button></div>`);
      const n=$('#cr-again');if(n)n.onclick=start;
    };
    stopPaint=every(16,()=>{
      if(my!==gen)return;
      tick++;
      if(!over&&!frz){
        if(hop){hop.t++;if(hop.t>=5){hop=null;arrive()}}
        if(dead){dead.t--;if(dead.t<=0){dead=null;px=4;py=Rw-1;hop=null;if(lives<=0)end();else{msg()}}}
        if(!dead)for(let r=1;r<Rw-1;r++){const l=lanes[r];if(l)l.cars=l.cars.map(x=>x+l.dir*l.sp*.016)}
        if(fly){fly.ttl--;if(fly.ttl<=0)fly=null}
        else if(!dead&&tick%110===0&&Math.random()<.75){
          const r=1+Math.floor(Math.random()*(Rw-2));
          if(r!==MED)fly={c:Math.floor(Math.random()*C),r:r,ttl:280};
        }
        if(!dead&&!hop&&collide())die();
      }
      burst.forEach(b=>{b.l--;b.y-=.4});burst=burst.filter(b=>b.l>0);
      draw();
    });
    mk();hud();msg();draw();
    listen($('#cr-l'),'click',()=>mv(-1,0));
    listen($('#cr-u'),'click',()=>mv(0,-1));
    listen($('#cr-d'),'click',()=>mv(0,1));
    listen($('#cr-r'),'click',()=>mv(1,0));
    listen(document,'keydown',e=>{const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(k){e.preventDefault();mv(k[0],k[1])}});
    let sx=0,sy=0;
    listen(cv,'touchstart',e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY},{passive:true});
    listen(cv,'touchend',e=>{const t=e.changedTouches[0];if(!t)return;const dx=t.clientX-sx,dy=t.clientY-sy;
      if(Math.max(Math.abs(dx),Math.abs(dy))<18)return;
      if(Math.abs(dx)>Math.abs(dy))mv(dx>0?1:-1,0);else mv(0,dy>0?1:-1)});
    listen(cv,'pointerdown',e=>{sx=e.clientX;sy=e.clientY});
    listen(cv,'pointerup',e=>{const dx=e.clientX-sx,dy=e.clientY-sy;
      if(Math.max(Math.abs(dx),Math.abs(dy))<18)return;
      if(Math.abs(dx)>Math.abs(dy))mv(dx>0?1:-1,0);else mv(0,dy>0?1:-1)});
    window.__cr2=()=>({W:W,H:H,C:C,Rw:Rw,ZX:ZX,ZY:ZY,MED:MED,
      s:()=>({px:px,py:py,lives:lives,score:score,level:level,over:over,dead:!!dead,hop:!!hop}),
      mv:mv,restart:()=>start(),freeze:v=>{frz=!!v},canvas:()=>cv,
      lanes:()=>lanes.map(l=>l?{dir:l.dir,sp:l.sp,kind:l.kind,len:l.len,cars:l.cars.slice()}:null),
      setCars:(r,arr)=>{if(lanes[r])lanes[r].cars=arr.slice()},
      setFly:(c,r,ttl)=>{fly={c:c,r:r,ttl:ttl||280}},
      fly:()=>fly?{c:fly.c,r:fly.r,ttl:fly.ttl}:null,
      hud:()=>({s:$('#cr-s').textContent,b:$('#cr-b').textContent,hearts:$('#cr-h').querySelectorAll('path[fill^="#ff5c7a"]').length}),
      canvasRect:()=>{const r=cv.getBoundingClientRect();return{left:r.left,top:r.top,width:r.width,height:r.height}},
      padRect:()=>{const p=$('.cr-pad');if(!p)return null;const r=p.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}},
      msgRect:()=>{const m=$('#cr-msg');if(!m)return null;const r=m.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}},
      best:()=>+(store.get('crpts',0)||0)});
  };
  start();
});
