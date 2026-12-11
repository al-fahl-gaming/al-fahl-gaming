/* ===== غسيل الأطباق ===== */
add('dishes','غسيل الأطباق','🍽️','ألعاب مهارة','افرك الطبق بصباعك لحد ما يبقى لامع — عندك ٤٥ ثانية',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('dshbest',0)||0;
  let score=0,left=45,over=false,msg='افرك الطبق بصباعك';
  let down=false,lx=0,ly=0,spark=0,sparkPos={x:0,y:0},card=false;
  const R=96;
  const SLOTS=[{x:168,y:250},{x:472,y:250},{x:168,y:480},{x:472,y:480}];
  const dishes=SLOTS.map(s=>({x:s.x,y:s.y,grime:100,spots:[]}));
  const newSpots=d=>{d.spots=[];for(let i=0;i<13;i++){
    const a=rr(0,TAU),r=rr(0,R*.72);
    d.spots.push({x:Math.cos(a)*r,y:Math.sin(a)*r,s:rr(9,20),r:rr(0,TAU)});}};
  dishes.forEach(newSpots);

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>نضيف <b class="gold" id="dws" style="font-size:19px">0</b></span>
    <span>أحسن <b id="dwb" style="font-size:19px">${best}</b></span>
    <span>الوقت <b class="gold" id="dwt" style="font-size:19px">45</b></span></div>
  <div class="row"><canvas id="dwcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#16202f;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="dwh">${msg}</div>`;
  const cv=$('#dwcv',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#dws',el);if(a)a.textContent=score;
    const b=$('#dwb',el);if(b)b.textContent=best;
    const c=$('#dwt',el);if(c)c.textContent=Math.max(0,Math.ceil(left));
    const d=$('#dwh',el);if(d)d.textContent=over?'خلص الوقت — دوس تاني':msg;
  };

  const drawDish=d=>{
    g.beginPath();g.fillStyle='#101a27';g.arc(d.x,d.y+7,R+9,0,TAU);g.fill();
    g.beginPath();g.fillStyle=d.grime>0?'#cfd9e4':'#f4f8fc';g.arc(d.x,d.y,R,0,TAU);g.fill();
    g.beginPath();g.strokeStyle='#a9b8c8';g.lineWidth=5;g.arc(d.x,d.y,R-4,0,TAU);g.stroke();
    g.beginPath();g.fillStyle='#e6edf4';g.arc(d.x,d.y,R*.62,0,TAU);g.fill();
    if(d.grime>0){
      const a=Math.min(1,d.grime/100);
      d.spots.forEach(s=>{
        g.save();g.globalAlpha=.16+.72*a;g.translate(d.x+s.x,d.y+s.y);g.rotate(s.r);
        g.beginPath();g.fillStyle='#7a6446';g.ellipse(0,0,s.s,s.s*.62,0,0,TAU);g.fill();
        g.beginPath();g.fillStyle='#5c4a31';g.ellipse(s.s*.2,s.s*.1,s.s*.5,s.s*.3,0,0,TAU);g.fill();
        g.restore();
      });
    }else{
      g.save();g.strokeStyle='#8fd8ff';g.lineWidth=4;g.globalAlpha=.9;
      g.beginPath();g.moveTo(d.x-26,d.y-14);g.lineTo(d.x-6,d.y-30);g.stroke();
      g.beginPath();g.moveTo(d.x+4,d.y-8);g.lineTo(d.x+22,d.y-26);g.stroke();
      g.restore();
    }
    if(d.grime>0){
      const p=Math.max(0,Math.min(1,d.grime/100));
      g.beginPath();g.strokeStyle='#243449';g.lineWidth=8;g.arc(d.x,d.y,R+17,0,TAU);g.stroke();
      g.beginPath();g.strokeStyle=p>.5?'#ff9f43':'#ffd54a';g.lineWidth=8;g.lineCap='round';
      g.arc(d.x,d.y,R+17,-Math.PI/2,-Math.PI/2+TAU*p);g.stroke();
      g.lineCap='butt';
    }
  };

  const draw=()=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#1d2b41');bg.addColorStop(1,'#101927');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.beginPath();g.fillStyle='#0f1a27';g.fillRect(0,H-70,W,70);
    g.beginPath();g.strokeStyle='#2b3a55';g.lineWidth=3;g.moveTo(0,H-70);g.lineTo(W,H-70);g.stroke();
    dishes.forEach(drawDish);
    if(spark>0){
      g.save();g.globalAlpha=Math.min(.8,spark);g.strokeStyle='#ffe27a';g.lineWidth=5;
      for(let i=0;i<8;i++){const a=i/8*TAU,r1=30,r2=30+70*(1-spark);
        g.beginPath();g.moveTo(sparkPos.x+Math.cos(a)*r1,sparkPos.y+Math.sin(a)*r1);
        g.lineTo(sparkPos.x+Math.cos(a)*r2,sparkPos.y+Math.sin(a)*r2);g.stroke();}
      g.restore();
    }
  };

  const showCard=()=>{
    if(card)return;card=true;
    el.insertAdjacentHTML('afterbegin',`<div class="panel pop" id="dwC" style="text-align:center">
      <div class="big gold">نضّفت ${score} طبق</div>
      <div style="font-size:14px;margin-top:6px">أحسن نتيجة عندك <b class="gold">${best}</b> طبق</div>
      <div class="row" style="gap:8px;margin-top:10px;justify-content:center">
        <button class="btn" id="dwA" style="font-size:16px">العب تاني</button>
        <button class="btn" id="dwSh" style="font-size:15px">شارك نتيجتك</button></div></div>`);
    $('#dwA',el).onclick=()=>reset();
    $('#dwSh',el).onclick=()=>shareResult('dishes','نضّفت '+score+' طبق في ٤٥ ثانية في «غسيل الأطباق» على الفحل جيمنج');
  };

  const rubDish=(dish,amt)=>{
    if(dish.grime<=0)return false;
    dish.grime=Math.max(0,dish.grime-amt);
    if(dish.grime<=0){
      score++;spark=1;sparkPos={x:dish.x,y:dish.y};msg='طبق لامع! +١';
      setTimeout(()=>{dish.grime=100;newSpots(dish);if(!over)msg='افرك الطبق بصباعك';upd();draw()},450);
      upd();
    }
    return true;
  };

  const reset=()=>{score=0;left=45;over=false;spark=0;msg='افرك الطبق بصباعك';
    const c=$('#dwC',el);if(c)c.remove();card=false;
    dishes.forEach(d=>{d.grime=100;newSpots(d)});upd();draw()};

  const pos=e=>{const r=cv.getBoundingClientRect();
    return {x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)}};

  const scrub=(px,py)=>{
    if(over||!down)return;
    const dx=px-lx,dy=py-ly,d=Math.hypot(dx,dy);
    lx=px;ly=py;
    if(d<1)return;
    let hit=false;
    dishes.forEach(dish=>{
      if(dish.grime<=0)return;
      if(Math.hypot(px-dish.x,py-dish.y)>R+10)return;
      if(rubDish(dish,Math.min(d,55)*.42))hit=true;
    });
    if(hit&&msg.indexOf('لامع')<0)msg='تمام، كمّل فرك';
    draw();
  };

  cv.onpointerdown=e=>{e.preventDefault();down=true;const p=pos(e);lx=p.x;ly=p.y;
    if(over)reset();};
  cv.onpointermove=e=>{e.preventDefault();const p=pos(e);scrub(p.x,p.y)};
  cv.onpointerup=e=>{down=false};
  cv.onpointerleave=e=>{down=false};
  cv.onpointercancel=e=>{down=false};

  const tickBody=()=>{
    if(over)return;
    left-=.2;
    if(spark>0)spark=Math.max(0,spark-.06);
    if(left<=0){over=true;if(score>best){best=score;store.set('dshbest',best);msg='رقم قياسي!'}else msg='خلص الوقت';
      showCard();}
    upd();
    if(spark>0)draw();
  };
  every(200,tickBody);
  upd();draw();

  window.__dsh={st:()=>({score,best,left:Math.round(left*10)/10,over,msg,card:!!$('#dwC',el),dishes:dishes.map(d=>({grime:Math.round(d.grime),x:d.x,y:d.y}))}),
    rub:(i,amt)=>{const ok=rubDish(dishes[i],amt===undefined?100:amt);draw();return ok},
    scrubTo:(x,y)=>{down=true;lx=x-8;ly=y;scrub(x,y);down=false;return true},
    tick:(n)=>{const k=n||1;for(let i=0;i<k;i++)tickBody();return {left:Math.round(left*10)/10,over}},
    reset:()=>reset(),
    cardText:()=>{const c=$('#dwC',el);return c?c.textContent:''},
    msg:()=>msg};
});
