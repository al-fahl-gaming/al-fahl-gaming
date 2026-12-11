/* ===== رماية ===== */
add('archery','رماية','🏹','ألعاب سرعة','اسحب القوس وصوّب على الهدف، وخد بالك من الرياح',el=>{
  const W=640,H=720,TY=268,TR=186,BX=320,BY=648,G=0.26,N=6,MAXW=0.06,PMAX=210;
  let gen=0;
  const start=()=>{
    const my=++gen;
    el.innerHTML=`<div class="panel row" style="justify-content:space-between;padding:8px 8px">
      <span style="font-size:12.5px;color:#cfc6ff">سهم <b class="gold big" id="an">1</b>/${N}</span>
      <span style="font-size:12.5px;color:#cfc6ff">نقاط <b class="gold big" id="as">0</b></span>
      <span style="font-size:12.5px;color:#cfc6ff">أحسن <b class="gold big" id="ab">${store.get('archbest',0)}</b></span>
      <span style="font-size:12.5px;color:#cfc6ff">رياح <b class="gold" id="aw">ساكنة</b></span>
    </div>
    <div style="position:relative;width:100%;max-width:420px;margin:0 auto;aspect-ratio:${W}/${H}">
      <canvas id="arcv" width="${W}" height="${H}" style="position:absolute;inset:0;width:100%;height:100%;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas>
    </div>
    <div class="muted" id="am" style="text-align:center;margin-top:6px;min-height:18px">اسحب لتحت وفك، والسهم بيطير لوحده</div>`;
    const cv=$('#arcv'),g=cv.getContext('2d');
    const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
    const bg=()=>{const c=bgc.getContext('2d');
      const sk=c.createLinearGradient(0,0,0,470);sk.addColorStop(0,'#2f7fc4');sk.addColorStop(.55,'#7fc0e8');sk.addColorStop(1,'#d8eef9');c.fillStyle=sk;c.fillRect(0,0,W,470);
      const sun=c.createRadialGradient(540,80,6,540,80,120);sun.addColorStop(0,'#fff6c8');sun.addColorStop(1,'rgba(255,246,200,0)');c.fillStyle=sun;c.beginPath();c.arc(540,80,120,0,7);c.fill();
      c.fillStyle='#fff';c.globalAlpha=.9;
      [[90,96,1],[430,58,.8],[250,130,.55]].forEach(p=>{c.beginPath();c.arc(p[0],p[1],26*p[2],0,7);c.arc(p[0]+30*p[2],p[1]-10,32*p[2],0,7);c.arc(p[0]+64*p[2],p[1],24*p[2],0,7);c.fill()});
      c.globalAlpha=1;
      c.fillStyle='#5b9c6a';c.beginPath();c.moveTo(0,470);c.quadraticCurveTo(140,392,320,462);c.quadraticCurveTo(500,392,640,470);c.lineTo(640,500);c.lineTo(0,500);c.fill();
      c.fillStyle='#4b8b5a';c.beginPath();c.moveTo(0,486);c.quadraticCurveTo(180,440,380,492);c.quadraticCurveTo(520,452,640,492);c.lineTo(640,520);c.lineTo(0,520);c.fill();
      const gr=c.createLinearGradient(0,500,0,H);gr.addColorStop(0,'#63a94b');gr.addColorStop(1,'#37702a');c.fillStyle=gr;c.fillRect(0,500,W,H-500);
      c.strokeStyle='rgba(255,255,255,.07)';c.lineWidth=22;for(let i=0;i<6;i++){c.beginPath();c.moveTo(0,520+i*40);c.lineTo(W,520+i*40);c.stroke()}
      c.strokeStyle='rgba(20,60,20,.35)';c.lineWidth=3;
      for(let i=0;i<40;i++){const x=(i*97+31)%W,y=530+((i*61)%170);c.beginPath();c.moveTo(x,y);c.lineTo(x-5,y-13);c.moveTo(x,y);c.lineTo(x+6,y-12);c.stroke()}
      c.fillStyle='rgba(0,0,0,.16)';c.beginPath();c.ellipse(320,566,190,20,0,0,7);c.fill();
    };bg();
    let n=0,score=0,done=false,frz=false,wind=0,tx=320,stuck=[],drag=null,power=0,last={d:0,r:0};
    let a=null;
    const msg=m=>{const q=$('#am');if(q)q.textContent=m};
    const ring=d=>d<TR*.08?10:d<TR*.2?9:d<TR*.37?7:d<TR*.55?5:d<TR*.76?3:d<TR?1:0;
    const windTxt=()=>{const s=Math.round(Math.abs(wind)/.02);if(!s)return 'ساكنة';return (wind>0?'يمين ':'شمال ')+s};
    const setWind=v=>{wind=Math.max(-MAXW,Math.min(MAXW,v));const w=$('#aw');if(w)w.textContent=windTxt()};
    const newArrow=()=>{a=null;power=0;drag=null;tx=205+Math.floor(Math.random()*230);setWind((Math.random()*2-1)*MAXW);msg('اسحب لتحت وفك، والسهم بيطير لوحده')};
    const shoot=(dx,dy)=>{
      if(done||(a&&a.flying))return false;
      const len=Math.hypot(dx,dy);if(len<14)return false;
      power=Math.min(1,len/PMAX);const sp=5+power*13;
      a={x:BX,y:BY,vx:dx/len*sp,vy:dy/len*sp,trail:[],flying:true,crossed:false,d:null,r:null,ang:Math.atan2(dy,dx)};
      drag=null;beep(360,.07);msg('طيّر السهم…');return true;
    };
    const endShot=(r,d)=>{
      last={d:d||0,r:r};n++;score+=r;power=0;
      const s=$('#as');if(s)s.textContent=score;
      if(n>=N){finish();return}
      const an=$('#an');if(an)an.textContent=n+1;
      newArrow();
      if(r>=10){beep(880,.09);SFX.play('win');msg('في نص الهدف!')}
      else if(r>0){beep(320+r*45,.1);msg(r+' نقاط')}
      else{beep(150,.12);msg('فوّت الهدف')}
    };
    const stepArrow=()=>{
      if(!a||!a.flying)return;
      const py=a.y;
      a.x+=a.vx;a.y+=a.vy;a.vy+=G;a.vx+=wind;
      a.ang=Math.atan2(a.vy,a.vx);
      a.trail.push([a.x,a.y]);if(a.trail.length>16)a.trail.shift();
      if(!a.crossed&&py>TY&&a.y<=TY){
        a.crossed=true;const d=Math.abs(a.x-tx),r=ring(d);
        a.d=d;a.r=r;
        if(r>0){a.flying=false;a.x=tx+(a.x-tx);a.y=TY;stuck.push({dx:a.x-tx,ang:a.ang,r:r});endShot(r,d);return}
      }
      if(a.y>H+70||a.y<-90||a.x<-90||a.x>W+90){const d=a.d===null?999:a.d;a.flying=false;endShot(0,d)}
    };
    const finish=()=>{
      done=true;
      const b=Math.max(score,store.get('archbest',0));store.set('archbest',b);
      const ab=$('#ab');if(ab)ab.textContent=b;
      if(score>=40){SFX.play('win');try{confetti()}catch(e){}}
      el.insertAdjacentHTML('afterbegin','<div class="panel pop" id="aend" style="text-align:center;padding:12px 10px;margin:0 0 8px;border:1px solid rgba(255,213,74,.35)"><div class="big gold">نتيجتك '+score+' / '+(N*10)+'</div><div class="muted" style="font-size:12.5px;margin-top:3px">أحسن نتيجة <b class="gold">'+b+'</b></div><button class="btn sm" id="an2" style="margin-top:9px">العب تاني</button></div>');
      const b2=$('#an2');if(b2)listen(b2,'click',start);
      msg('خلصت الأسهم');
    };
    const predict=()=>{if(!drag)return [];
      const len=Math.hypot(drag.dx,drag.dy);if(len<14)return [];
      const pw=Math.min(1,len/PMAX),sp=5+pw*13;
      let x=BX,y=BY,vx=drag.dx/len*sp,vy=drag.dy/len*sp,out=[];
      for(let i=0;i<70;i++){x+=vx;y+=vy;vy+=G;vx+=wind;if(i%4===3)out.push([x,y]);if(y<TY||y>H||x<-40||x>W+40)break}
      return out;
    };
    const drawBow=()=>{
      const px=drag?BX-drag.dx*.42:BX,py=drag?BY-drag.dy*.42:BY;
      g.strokeStyle='#5a3a1c';g.lineWidth=12;g.lineCap='round';
      g.beginPath();g.arc(BX,H+120,178,-2.25,-.9);g.stroke();
      g.strokeStyle='#efe6d0';g.lineWidth=3;
      const a1=-2.25,a2=-.9,R=178;
      const x1=BX+Math.cos(a1)*R,y1=H+120+Math.sin(a1)*R,x2=BX+Math.cos(a2)*R,y2=H+120+Math.sin(a2)*R;
      g.beginPath();g.moveTo(x1,y1);g.lineTo(px,py);g.lineTo(x2,y2);g.stroke();
      if(!a||!a.flying){
        g.strokeStyle='#e8e0cc';g.lineWidth=6;g.beginPath();g.moveTo(px,py);
        const dx=(drag&&Math.hypot(drag.dx,drag.dy)>14)?drag.dx/100:-0.15,dy=(drag&&Math.hypot(drag.dx,drag.dy)>14)?drag.dy/100:-1;
        g.lineTo(px+dx*70,py+dy*70);g.stroke();
        g.fillStyle='#d32f2f';g.beginPath();g.moveTo(px+dx*70,py+dy*70);g.lineTo(px+dx*70-14,py+dy*70+6);g.lineTo(px+dx*70-6,py+dy*70+16);g.fill();
      }
    };
    const drawTarget=()=>{
      g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(tx,566,150,17,0,0,7);g.fill();
      g.strokeStyle='#6d4a2a';g.lineWidth=15;g.lineCap='round';
      g.beginPath();g.moveTo(tx-92,TY+TR*.62);g.lineTo(tx-132,560);g.moveTo(tx+92,TY+TR*.62);g.lineTo(tx+132,560);g.stroke();
      g.strokeStyle='#8a5a30';g.lineWidth=10;g.beginPath();g.arc(tx,TY,TR+6,0,7);g.stroke();
      [[TR,'#f6f4ec'],[TR*.78,'#20201f'],[TR*.56,'#2f86d8'],[TR*.36,'#e0453c'],[TR*.18,'#ffd23f']].forEach(p=>{
        g.fillStyle=p[1];g.beginPath();g.arc(tx,TY,p[0],0,7);g.fill();
        g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=2;g.stroke()});
      g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;g.beginPath();g.arc(tx,TY,TR*.07,0,7);g.stroke();
      g.strokeStyle='#7a5a3a';g.lineWidth=5;g.beginPath();g.moveTo(tx+TR*.86,TY-TR*.72);g.lineTo(tx+TR*.86,TY-TR*1.16);g.stroke();
      const fx=tx+TR*.8,fy=TY-TR*1.14,fdir=wind>=0?1:-1,flen=30+Math.abs(wind)*360;
      g.fillStyle='#ffd23f';g.beginPath();g.moveTo(fx,fy);g.lineTo(fx+fdir*flen,fy+9);g.lineTo(fx,fy+18);g.fill();
    };
    const drawWind=()=>{
      const s=Math.abs(wind);if(s<.008)return;
      g.strokeStyle='rgba(255,255,255,'+(0.18+s*4)+')';g.lineWidth=3;g.lineCap='round';
      const dir=wind>0?1:-1,off=Math.round(s*300);
      for(let i=0;i<5;i++){const y=110+i*26,x=wind>0?60+i*30:W-60-i*30;
        g.beginPath();g.moveTo(x,y);g.lineTo(x+dir*off,y);g.stroke();
        g.beginPath();g.moveTo(x+dir*off,y);g.lineTo(x+dir*off-dir*10,y-6);g.stroke()}
    };
    const draw=()=>{
      g.clearRect(0,0,W,H);g.drawImage(bgc,0,0);
      drawWind();drawTarget();
      stuck.forEach(s=>{
        const sx2=tx+s.dx,sy2=TY;
        const ux=Math.cos(s.ang),uy=Math.sin(s.ang),bx=sx2-ux*74,by=sy2-uy*74;
        g.lineCap='round';
        g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=9;g.beginPath();g.moveTo(sx2,sy2);g.lineTo(bx,by);g.stroke();
        g.strokeStyle='#f4ecd6';g.lineWidth=5;g.beginPath();g.moveTo(sx2,sy2);g.lineTo(bx,by);g.stroke();
        g.fillStyle='#d32f2f';
        g.beginPath();g.moveTo(bx,by);g.lineTo(bx-uy*17-ux*12,by+ux*17-uy*12);g.lineTo(bx+uy*17-ux*12,by-ux*17-uy*12);g.fill();
        g.fillStyle='#111';g.beginPath();g.arc(sx2,sy2,6.5,0,7);g.fill();
        g.fillStyle='#fff';g.beginPath();g.arc(sx2,sy2,2.6,0,7);g.fill();
        if(s.r>=9){g.strokeStyle='#ffd23f';g.lineWidth=3;g.beginPath();g.arc(sx2,sy2,13,0,7);g.stroke()}
      });
      if(a&&a.flying){
        g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=3;g.lineCap='round';
        g.beginPath();a.trail.forEach((p,i)=>{i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.stroke();
        const ux=Math.cos(a.ang),uy=Math.sin(a.ang);
        g.strokeStyle='#f0e6c8';g.lineWidth=5;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(a.x-ux*54,a.y-uy*54);g.stroke();
        g.fillStyle='#d32f2f';const bx=a.x-ux*54,by=a.y-uy*54;
        g.beginPath();g.moveTo(bx,by);g.lineTo(bx-uy*14-ux*10,by+ux*14-uy*10);g.lineTo(bx+uy*14-ux*10,by-ux*14-uy*10);g.fill();
      }
      const dots=predict();
      if(dots.length){
        g.fillStyle='rgba(118,255,3,.75)';
        dots.forEach(p=>{g.beginPath();g.arc(p[0],p[1],3.5,0,7);g.fill()});
        const e=dots[dots.length-1];
        g.strokeStyle='rgba(118,255,3,.9)';g.lineWidth=2.5;g.beginPath();g.arc(e[0],e[1],13,0,7);g.stroke();
      }
      drawBow();
      if(drag&&power>0.02){
        g.fillStyle='rgba(0,0,0,.42)';g.beginPath();g.roundRect(24,H-58,206,30,10);g.fill();
        const grd=g.createLinearGradient(30,0,30+190,0);grd.addColorStop(0,'#69f0ae');grd.addColorStop(.6,'#ffd54a');grd.addColorStop(1,'#ff5252');
        g.fillStyle=grd;g.beginPath();g.roundRect(30,H-52,190*power,18,8);g.fill();
        g.fillStyle='#fff';g.font='bold 16px system-ui,sans-serif';g.textAlign='right';g.fillText('قوة',246,H-36);
      }
    };
    const upPower=()=>{if(!drag)return;drag.dx=drag.sx-drag.cx;drag.dy=drag.sy-drag.cy;power=Math.min(1,Math.hypot(drag.dx,drag.dy)/PMAX)};
    const scaleOf=()=>{const r=cv.getBoundingClientRect();return r.width?W/r.width:1};
    const pDown=e=>{if(my!==gen||done||(a&&a.flying))return;
      const k=scaleOf();drag={sx:e.clientX*k,sy:e.clientY*k,cx:e.clientX*k,cy:e.clientY*k,dx:0,dy:0};power=0};
    const pMove=e=>{if(my!==gen||!drag)return;const k=scaleOf();drag.cx=e.clientX*k;drag.cy=e.clientY*k;upPower()};
    const pUp=e=>{if(my!==gen||!drag)return;upPower();const ok=shoot(drag.dx,drag.dy);if(!ok){drag=null;power=0;msg('اسحب لتحت شوية أكبر')}};
    listen(cv,'pointerdown',pDown);
    listen(window,'pointermove',pMove);
    listen(window,'pointerup',pUp);
    listen(window,'pointercancel',pUp);
    every(16,()=>{if(my!==gen||frz)return;stepArrow();draw()});
    newArrow();draw();
    window.__ar2={state:()=>({n:n,score:score,done:done,wind:wind,tx:tx,power:power,dragging:!!drag,
        flying:!!(a&&a.flying),x:a?a.x:0,y:a?a.y:0,d:last.d,r:last.r,lastR:last.r,
        best:store.get('archbest',0),stuck:stuck.length,msg:($('#am')||{}).textContent||''}),
      setWind:v=>setWind(v),shoot:(dx,dy)=>shoot(dx,dy),step:k=>{for(let i=0;i<k;i++)stepArrow()},
      freeze:v=>{frz=!!v},drag:(dx,dy)=>{drag={sx:0,sy:0,cx:0,cy:0,dx:dx,dy:dy};power=Math.min(1,Math.hypot(dx,dy)/PMAX);draw()},
      restart:()=>start()};
  };
  start();
});
