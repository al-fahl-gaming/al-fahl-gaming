/* ===== لعبة الحلقات ===== */
add('rings','لعبة الحلقات','🎯','ألعاب مهارة','اسحب الحلقة لورا وسيبها تطير — حطها على الأوتاد: البرتقالي ١٠، الفضي ٢٠، الأحمر ٣٠',el=>{
  const W=640,H=520,TAU=6.2831853,GROUND=436,TX=96,TY=372;
  const PEGS=[{x:200,h:76,c:'#c98b3a',v:10},{x:352,h:92,c:'#cfd6e0',v:20},{x:496,h:108,c:'#e8534a',v:30}];
  let best=store.get('ringsbest',0)||0;
  let rings=[],shots=0,score=0,over=false,drag=null,msg='اسحب الحلقة لورا وسيبها',gain=0,gainT=0,flash=0;
  let best0=best,gainX=320,gainY=120,frozen=false;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>الرميات <b class="gold" id="rgs" style="font-size:19px">0</b>/8</span>
    <span>نقطك <b class="gold" id="rgc" style="font-size:19px">0</b></span>
    <span>أحسن <b id="rgb" style="font-size:19px">${best}</b></span></div>
  <div class="row"><canvas id="rgc2" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#101a2c;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="rgh">${msg}</div>
  <div class="row" style="margin-top:8px"><button class="btn sm alt" id="rgset">🔄 من الأول</button></div>`;
  const cv=$('#rgc2',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#rgs',el);if(a)a.textContent=shots;
    const b=$('#rgc',el);if(b)b.textContent=score;
    const c=$('#rgb',el);if(c)c.textContent=best;
    const d=$('#rgh',el);if(d)d.textContent=msg;
  };

  const reset=()=>{const c=cardEl();if(c)c.remove();frozen=false;rings=[];shots=0;score=0;over=false;drag=null;gain=0;gainT=0;best0=best;msg='اسحب الحلقة لورا وسيبها';upd();draw()};

  const land=r=>{
    let hit=null;
    PEGS.forEach(p=>{if(Math.abs(r.x-p.x)<28)hit=p});
    if(hit){
      score+=hit.v;gain=hit.v;gainT=1.4;flash=.5;gainX=r.x;gainY=r.y-26;
      r.y=GROUND-hit.h-6;r.done=true;r.peg=hit;
      msg='على الوتد! +'+hit.v;
      if(score>best){best=score;store.set('ringsbest',best)}
    } else {
      r.y=GROUND-6;r.done=true;msg='بره — صفر';gain=0;gainT=1.2;gainX=r.x;gainY=GROUND-40;
    }
  };

  const step=dt=>{
    rings.forEach(r=>{
      if(r.done)return;
      r.vy+=1250*dt;
      r.x+=r.vx*dt;r.y+=r.vy*dt;
      r.spin=(r.spin||0)+dt*6;
      if(r.y>=GROUND-6&&r.vy>0)land(r);
      if(r.x>W+60||r.x<-60||r.y>H+80){r.done=true;msg='راحت بعيد'}
    });
    if(shots>=8&&rings.every(r=>r.done)&&!over){
      over=true;msg='خلصت الـ٨ رميات: '+score+' نقطة';
      if(score>best){best=score;store.set('ringsbest',best)}
      endCard();upd();
    }
  };

  const drawRing=r=>{
    const k=r.done?1:Math.min(1,0.55+Math.abs(Math.sin(r.spin||0))*0.45);
    g.beginPath();g.ellipse(r.x,r.y,24*k,9,0,0,TAU);
    g.lineWidth=5;g.strokeStyle=r.done?'#ffd86b':'#ffe9a3';g.stroke();
  };

  const draw=()=>{
    g.fillStyle='#101a2c';g.fillRect(0,0,W,H);
    g.fillStyle='#1c2b45';g.fillRect(0,0,W,GROUND);
    g.fillStyle='#3a2f22';g.fillRect(0,GROUND,W,H-GROUND);
    g.fillStyle='#4a3b2a';g.fillRect(0,GROUND,W,6);
    PEGS.forEach(p=>{
      g.fillStyle=p.c;g.fillRect(p.x-7,GROUND-p.h,14,p.h);
      g.fillStyle='rgba(0,0,0,.25)';g.fillRect(p.x+3,GROUND-p.h,4,p.h);
      g.beginPath();g.arc(p.x,GROUND-p.h-4,10,0,TAU);g.fillStyle=p.c;g.fill();
      g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(p.x-3,GROUND-p.h-7,4,0,TAU);g.fill();
      g.direction='ltr';g.textAlign='center';g.textBaseline='middle';
      g.font='bold 17px system-ui,sans-serif';g.fillStyle='rgba(0,0,0,.45)';
      g.fillText('+'+p.v,p.x+1,GROUND-p.h-27);
      g.fillStyle=p.c;g.fillText('+'+p.v,p.x,GROUND-p.h-28);
      g.textBaseline='alphabetic';
    });
    rings.forEach(drawRing);
    if(!over&&shots<8&&rings.every(r=>r.done)){
      g.beginPath();g.arc(TX,TY,30,0,TAU);g.strokeStyle='#3d5c86';g.lineWidth=3;g.setLineDash([8,8]);g.stroke();g.setLineDash([]);
    }
    if(drag){
      const dx=TX-drag.x,dy=TY-drag.y,d=Math.hypot(dx,dy)||1,pw=Math.min(d,160);
      g.strokeStyle='#3d5c86';g.lineWidth=6;
      g.beginPath();g.moveTo(TX,TY);g.lineTo(TX+dx/d*pw,TY+dy/d*pw);g.stroke();
      g.fillStyle='#ffd86b';g.fillRect(24,H-34,(W-48)*(pw/160),14);
      g.strokeStyle='#3d5c86';g.lineWidth=2;g.strokeRect(24,H-34,W-48,14);
      if(d>=26){
        const sp=pw*4.3,dt=.02;
        let px=TX,py=TY,pvx=dx/d*sp,pvy=dy/d*sp,hitX=null;
        g.save();g.fillStyle='rgba(255,233,163,.55)';
        for(let i=0;i<220;i++){
          pvy+=1250*dt;px+=pvx*dt;py+=pvy*dt;
          if(py>=GROUND-6){hitX=px;break}
          if(px>W+20||px<-20)break;
          if(i%3===0){g.beginPath();g.arc(px,py,3.2,0,TAU);g.fill()}
        }
        if(hitX!==null&&hitX>-10&&hitX<W+10){
          g.strokeStyle='#ffd86b';g.lineWidth=3;g.beginPath();g.arc(hitX,GROUND-8,12,0,TAU);g.stroke();
        }
        g.restore();
      }
    }
    if(gainT>0){
      g.fillStyle='rgba(255,216,107,'+Math.min(1,gainT)+')';
      g.font='bold 30px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.direction='ltr';
      g.fillText(gain>0?('+'+gain):'0',gainX,gainY-24*(1-gainT));
      g.textBaseline='alphabetic';
    }
  };

  const cardEl=()=>document.getElementById('rgEnd');
  const endCard=()=>{
    const old=cardEl();if(old)old.remove();
    const rec=(score>best0)?'🏆 رقم جديد':('لسه مش أحسن من '+best0);
    el.insertAdjacentHTML('afterbegin','<div class="panel" id="rgEnd" style="text-align:center;margin:0 auto 8px;max-width:400px">'+
      '<div style="font-size:18px;font-weight:800">خلصت الـ8 رميات</div>'+
      '<div class="muted" style="font-size:13px;margin-top:4px">جبت '+score+' نقطة · أحسن '+best+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+rec+'</div>'+
      '<button class="btn" id="rgR" style="margin-top:10px;font-size:15px;padding:10px;max-width:200px">العب تاني</button>'+
      '<button class="btn alt" id="rgS" style="margin-top:8px;font-size:15px;padding:10px;max-width:200px">شارك نتيجتك</button></div>');
    const rb=$('#rgR',el);if(rb)rb.onclick=()=>reset();
    const sb=$('#rgS',el);if(sb)sb.onclick=()=>{try{shareResult('rings','جبت '+score+' نقطة من 8 رميات في «لعبة الحلقات» 🎯')}catch(e){}};
  };
  const toXY=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
  const ready=()=>!over&&shots<8&&rings.every(r=>r.done);
  cv.addEventListener('pointerdown',e=>{if(!ready())return;const p=toXY(e);if(Math.hypot(p.x-TX,p.y-TY)<110)drag={x:p.x,y:p.y}});
  cv.addEventListener('pointermove',e=>{if(!drag)return;const p=toXY(e);drag={x:p.x,y:p.y};draw()});
  const release=()=>{
    if(!drag)return;
    const dx=TX-drag.x,dy=TY-drag.y,d=Math.hypot(dx,dy);
    drag=null;
    if(d<26){draw();return}
    const pw=Math.min(d,160),sp=pw*4.3;
    rings.push({x:TX,y:TY,vx:dx/d*sp,vy:dy/d*sp,spin:0,done:false});
    shots++;msg='طارت!';upd();draw();
  };
  cv.addEventListener('pointerup',release);
  cv.addEventListener('pointercancel',release);

  const stopT=every(40,()=>{
    if(frozen)return;
    if(gainT>0)gainT=Math.max(0,gainT-.06);
    if(flash>0)flash=Math.max(0,flash-.05);
    step(.02);step(.02);
    upd();draw();
  });

  $('#rgset',el).onclick=()=>reset();
  window.__ringdbg=()=>({rings:rings.map(r=>({x:r.x,y:r.y,done:r.done})),shots,score,over,best,msg});
  window.__ringthrow=(vx,vy)=>{rings.push({x:TX,y:TY,vx,vy,spin:0,done:false});shots++;return shots};
  window.__ringstep=n=>{for(let i=0;i<(n||1);i++){step(.02);step(.02)}draw()};
  window.__rings={
    st:()=>({shots,score,best,best0,over,msg,drag:(drag?{x:drag.x,y:drag.y}:null),
      rings:rings.map(r=>({x:r.x,y:r.y,done:r.done})),pegs:PEGS.map(p=>({x:p.x,v:p.v})),
      cardText:(cardEl()?cardEl().textContent:''),cardFirst:(cardEl()?el.firstElementChild===cardEl():false),
      hasShare:!!document.getElementById('rgS')}),
    toClient:(x,y)=>{const b=cv.getBoundingClientRect();
      return {x:b.left+x/W*b.width,y:b.top+y/H*b.height}},
    startDrag:(x,y)=>{drag={x:x,y:y};draw();return true},
    moveDrag:(x,y)=>{if(!drag)return false;drag={x:x,y:y};draw();return true},
    release:()=>{release();return shots},
    throwRing:(vx,vy)=>{rings.push({x:TX,y:TY,vx:vx,vy:vy,spin:0,done:false});shots++;msg='طارت!';upd();draw();return shots},
    step:n=>{for(let i=0;i<(n||1);i++){step(.02);step(.02)}draw();return true},
    end:()=>{over=true;if(score>best){best=score;store.set('ringsbest',best)}endCard();upd();draw();return true},
    reset:()=>{reset();return true},
    share:()=>{const b=document.getElementById('rgS');if(!b)return false;b.click();return true},
    cardText:()=>{const c=cardEl();return c?c.textContent:''},
    freeze:()=>{frozen=true;try{stopT()}catch(e){}}
  };
  upd();draw();
});
