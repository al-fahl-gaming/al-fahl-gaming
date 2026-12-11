/* ===== لعبة الدراجة ===== */
add('bike','لعبة الدراجة','🚵','ألعاب سرعة','اسحب بسرعة على التلال، اطلع من المطبات، ولف في الهوا — بس انزل على عجلاتك',el=>{
  const W=640,H=520,TAU=6.2831853,GY=400,R=17;
  const A='٠١٢٣٤٥٦٧٨٩',ar=n=>String(n).split('').map(c=>A[+c]).join('');
  const sec=t=>{const w=Math.floor(t),d=Math.floor((t-w)*10);return ar(w)+'٫'+ar(d)};
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('bikebest',0)||0,startBest=best;
  let bike={x:0,y:0,vx:200,vy:0,ang:0,av:0,on:true};
  let camX=0,dist=0,over=false,msg='دوس «سرّع» عشان تبدأ',accel=false,jumpHeld=false,flips=0,rotAcc=0,crash=0,airT=0,maxAir=0,score=0,frozen=false;

  const groundY=x=>GY-70*Math.sin(x/260)-26*Math.sin(x/97)-18*Math.sin(x/43);
  const slopeAt=x=>Math.atan2(groundY(x+12)-groundY(x-12),24);

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>المسافة <b class="gold" id="bkd" style="font-size:19px">${ar(0)}</b>م</span>
    <span>لفّات <b class="gold" id="bkf" style="font-size:19px">${ar(0)}</b></span>
    <span>أحسن <b id="bkb" style="font-size:19px">${ar(best)}</b></span></div>
  <div class="row"><canvas id="bkc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#8fd0f0;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="row" style="display:flex;gap:10px;max-width:400px;margin:8px auto 0">
    <button class="btn" id="bkgo" style="flex:1.4;font-size:20px;padding:14px">🚀 سرّع</button>
    <button class="btn alt" id="bkjp" style="flex:1;font-size:20px;padding:14px">🔄 قفزة</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="bkh">${msg}</div>`;
  const cv=$('#bkc',el),g=cv.getContext('2d');
  const cardEl=()=>el.querySelector('#bkEnd');

  const upd=()=>{
    const a=$('#bkd',el);if(a)a.textContent=ar(Math.floor(dist));
    const b=$('#bkf',el);if(b)b.textContent=ar(flips);
    const c=$('#bkb',el);if(c)c.textContent=ar(best);
    const d=$('#bkh',el);if(d)d.textContent=msg;
  };

  const reset=()=>{
    const old=cardEl();if(old)old.remove();
    bike={x:0,y:0,vx:200,vy:0,ang:0,av:0,on:true};camX=0;dist=0;over=false;flips=0;rotAcc=0;crash=0;airT=0;maxAir=0;
    startBest=best;
    bike.y=groundY(0)-R;bike.ang=slopeAt(0);
    msg='دوس «سرّع» عشان تبدأ';upd();draw();
  };

  const showCard=()=>{
    const rec=score>startBest;
    const old=cardEl();if(old)old.remove();
    const recLine=rec?'🏆 رقم جديد':(startBest>0?'أحسن حاجة عملتها قبل كده: '+ar(startBest)+' متر':'لسه مفيش رقم — جرّب تاني');
    const airLine=maxAir>0.05?('أطول طيران: '+sec(maxAir)+' ثانية'):'ما طِرتش خالص';
    el.insertAdjacentHTML('afterbegin','<div class="panel" id="bkEnd" style="text-align:center;margin:0 auto 8px;max-width:400px;padding:12px">'+
      '<div style="font-size:18px;font-weight:800">وصلت '+ar(score)+' متر</div>'+
      '<div class="muted" style="font-size:13px;margin-top:5px">لفّات كاملة: '+ar(flips)+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+airLine+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+recLine+'</div>'+
      '<button class="btn" id="bkRe" style="margin-top:10px;font-size:15px;padding:10px;max-width:220px">العب تاني</button>'+
      '<button class="btn alt" id="bkSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:220px">شارك نتيجتك</button></div>');
    const rb=$('#bkRe',el);if(rb)rb.onclick=()=>reset();
    const sb=$('#bkSh',el);if(sb)sb.onclick=()=>{try{shareResult('bike','وصلت '+ar(score)+' متر بالدراجة في «لعبة الدراجة» 🚵 وعملت '+ar(flips)+' لفة')}catch(e){}};
  };

  const crashNow=()=>{
    over=true;crash=1;
    dist=Math.max(dist,bike.x/10);
    score=Math.floor(dist);
    if(score>best){best=score;store.set('bikebest',best)}
    msg='وقعت!';
    showCard();
    upd();
  };

  const step=dt=>{
    if(over)return;
    const g0=groundY(bike.x);
    if(bike.on){
      bike.vx+=((accel?300:-160))*dt;
      bike.vx=Math.max(60,Math.min(560,bike.vx));
      bike.x+=bike.vx*dt;
      bike.y=groundY(bike.x)-R;
      bike.ang=slopeAt(bike.x);
      if(jumpHeld&&bike.vx>80){
        bike.on=false;bike.vy=-330;bike.av=-1.9;airT=0;jumpHeld=false;msg='في الهوا!';
      }
    } else {
      bike.vy+=1450*dt;
      bike.x+=bike.vx*dt;
      bike.y+=bike.vy*dt;
      bike.ang+=bike.av*dt;
      if(jumpHeld){bike.av-=6.5*dt;}
      else{
        bike.av*=Math.pow(0.12,dt);
        let dd=slopeAt(bike.x)-bike.ang;
        while(dd>Math.PI)dd-=TAU;while(dd<-Math.PI)dd+=TAU;
        bike.ang+=dd*Math.min(1,7*dt);
      }
      airT+=dt;if(airT>maxAir)maxAir=airT;
      if(bike.av<0)rotAcc+=Math.abs(bike.av)*dt;
      const gy=groundY(bike.x)-R;
      if(bike.y>=gy&&bike.vy>0){
        const sl=slopeAt(bike.x);
        let d=bike.ang-sl;
        while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;
        if(Math.abs(d)<0.85){
          if(rotAcc>5.2){flips++;msg='لفة كاملة! 🔄'}
          bike.on=true;bike.y=gy;bike.vy=0;bike.av=0;bike.ang=sl;rotAcc=0;airT=0;
        } else crashNow();
      }
      if(bike.y>H+120)crashNow();
    }
    camX=bike.x-200;
    dist=Math.max(dist,bike.x/10);
    if(!over&&Math.floor(dist)>best){best=Math.floor(dist);store.set('bikebest',best)}
  };

  const draw=()=>{
    g.fillStyle='#8fd0f0';g.fillRect(0,0,W,H);
    g.fillStyle='rgba(255,255,255,.55)';
    for(let i=0;i<5;i++){const cx=((i*220-camX*0.25)%(W+260)+W+260)%(W+260)-130;g.beginPath();g.ellipse(cx,90+((i*37)%50),64,26,0,0,TAU);g.fill()}
    g.beginPath();
    g.moveTo(0,H);
    for(let sx=0;sx<=W;sx+=8){g.lineTo(sx,groundY(camX+sx))}
    g.lineTo(W,H);g.closePath();
    g.fillStyle='#3f7a3a';g.fill();
    g.beginPath();
    for(let sx=0;sx<=W;sx+=8){const y=groundY(camX+sx);if(sx===0)g.moveTo(sx,y);else g.lineTo(sx,y)}
    g.strokeStyle='#8fd06a';g.lineWidth=5;g.stroke();
    const bx=bike.x-camX,by=bike.y;
    g.save();g.translate(bx,by);g.rotate(bike.ang);
    g.strokeStyle='#22314a';g.lineWidth=5;
    g.beginPath();g.moveTo(-R,0);g.lineTo(0,-14);g.lineTo(R,0);g.stroke();
    g.beginPath();g.arc(-R,0,R,0,TAU);g.strokeStyle='#22314a';g.lineWidth=4;g.stroke();
    g.beginPath();g.arc(R,0,R,0,TAU);g.stroke();
    g.fillStyle='#e8534a';g.beginPath();g.arc(-4,-22,7,0,TAU);g.fill();
    g.strokeStyle='#e8534a';g.lineWidth=4;
    g.beginPath();g.moveTo(-2,-18);g.lineTo(8,-8);g.stroke();
    g.restore();
    if(over){g.fillStyle='rgba(8,12,20,.62)';g.fillRect(0,0,W,H)}
  };

  const hold=(btn,on)=>{
    const down=e=>{e.preventDefault();on(true)};
    const up=e=>{e.preventDefault();on(false)};
    btn.addEventListener('pointerdown',down);
    btn.addEventListener('pointerup',up);
    btn.addEventListener('pointercancel',up);
    btn.addEventListener('pointerleave',up);
  };
  hold($('#bkgo',el),v=>{accel=v;if(v&&msg==='دوس «سرّع» عشان تبدأ')msg='كمّل — خد المطبات بسرعة'});
  hold($('#bkjp',el),v=>{
    if(over){if(v)reset();return}
    if(v){jumpHeld=true}
    else{jumpHeld=false}
  });

  every(40,()=>{
    if(frozen)return;
    if(!over){step(.02);step(.02)}
    upd();draw();
  });

  window.__bike=()=>({dist:()=>dist,flips:()=>flips,best:()=>best,startBest:()=>startBest,maxAir:()=>maxAir,
    over:()=>over,frozen:()=>frozen,msg:()=>msg,accel:()=>accel,jumpHeld:()=>jumpHeld,on:()=>bike.on,vx:()=>bike.vx,
    hudD:()=>($('#bkd',el)||{}).textContent,hudF:()=>($('#bkf',el)||{}).textContent,hudB:()=>($('#bkb',el)||{}).textContent,
    groundY,slopeAt,
    setState:o=>{o=o||{};
      if(o.dist!==undefined)dist=o.dist;if(o.flips!==undefined)flips=o.flips;
      if(o.maxAir!==undefined)maxAir=o.maxAir;if(o.startBest!==undefined)startBest=o.startBest;
      upd();draw();return true},
    setBike:(x,y,vx,vy,ang)=>{bike.x=x;bike.y=y;bike.vx=vx;bike.vy=vy;bike.ang=ang;bike.on=false;bike.av=0;airT=0;draw();return true},
    step:n=>{for(let i=0;i<(n||1);i++){step(.02);step(.02)}draw();return {dist,over,on:bike.on}},
    freeze:()=>{frozen=true;return true},
    cardText:()=>{const c=cardEl();return c?c.textContent:''},
    cardFirst:()=>{const c=cardEl();return !!(c&&el.firstElementChild===c)},
    hasShare:()=>!!$('#bkSh',el),
    share:()=>{const b=$('#bkSh',el);if(!b)return false;b.click();return true},
    restart:()=>{reset();return true},
    draw:()=>draw()});

  reset();
});
