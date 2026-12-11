/* ===== برج المراقبة ===== */
add('atc','برج المراقبة','🛫','ألعاب سرعة','دوس على كل طيارة تنزّلها على المدرج قبل ما تتخبط في طيارة تانية — عندك ٣ أرواح',el=>{
  const W=640,H=560,TAU=6.2831853,CX=W/2,CY=H/2;
  const A='٠١٢٣٤٥٦٧٨٩',ar=n=>String(n).split('').map(c=>A[+c]).join('');
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('atcbest',0)||0;
  let score=0,lives=3,level=1,over=false,msg='دوس على أي طيارة عشان تنزّلها على المدرج';
  let planes=[],flash=0,flashCol='#ff6b6b',spawnT=0,landed=0,maxLevel=1,hits=0,misses=0,frozen=false;
  const stars=[];for(let i=0;i<44;i++)stars.push({x:rr(0,W),y:rr(0,H),r:rr(.6,1.9)});

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>هبطت <b class="gold" id="ats" style="font-size:19px">${ar(0)}</b></span>
    <span>أرواح <b id="atl" style="font-size:19px">${ar(3)}</b></span>
    <span>أحسن <b id="atb" style="font-size:19px">${ar(best)}</b></span></div>
  <div class="row"><canvas id="atc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0b1524;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="ath">${msg}</div>`;
  const cv=$('#atc',el),g=cv.getContext('2d');
  const cardEl=()=>el.querySelector('#atEnd');

  const upd=()=>{
    const a=$('#ats',el);if(a)a.textContent=ar(score);
    const b=$('#atl',el);if(b)b.textContent=ar(lives);
    const c=$('#atb',el);if(c)c.textContent=ar(best);
    const d=$('#ath',el);if(d)d.textContent=msg;
  };

  const spawn=(x,y,vx,vy)=>{
    if(x===undefined){
      const edge=Math.floor(rr(0,4));
      if(edge===0){x=rr(0,W);y=-30}
      else if(edge===1){x=W+30;y=rr(0,H)}
      else if(edge===2){x=rr(0,W);y=H+30}
      else{x=-30;y=rr(0,H)}
      const tx=CX+rr(-70,70),ty=CY+rr(-70,70),d=Math.hypot(tx-x,ty-y)||1,sp=52+level*11;
      vx=(tx-x)/d*sp;vy=(ty-y)/d*sp;
    }
    planes.push({x,y,vx,vy,ang:Math.atan2(vy,vx),land:false,done:false});
    return planes.length;
  };

  const reset=()=>{
    const old=cardEl();if(old)old.remove();
    planes=[];score=0;lives=3;level=1;maxLevel=1;over=false;landed=0;hits=0;misses=0;spawnT=0;flash=0;
    msg='دوس على أي طيارة عشان تنزّلها على المدرج';upd();draw();
  };

  const showCard=prev=>{
    const total=hits+misses,pct=total?Math.round(hits*100/total):0,rec=score>prev;
    const old=cardEl();if(old)old.remove();
    const recLine=rec?'🏆 رقم جديد':(prev>0?'أحسن حاجة عملتها قبل كده: '+ar(prev):'لسه مفيش رقم — جرّب تاني');
    const accLine=total?('دقة التوجيه '+ar(pct)+' في المية'):'ما دوستش على ولا طيارة';
    const tapLine=total?('دوست صح '+ar(hits)+' من '+ar(total)+' مرة'):'دوس على الطيارة نفسها وهي في النص';
    el.insertAdjacentHTML('afterbegin','<div class="panel" id="atEnd" style="text-align:center;margin:0 auto 8px;max-width:400px;padding:12px">'+
      '<div style="font-size:18px;font-weight:800">هبطت '+ar(score)+' طيارة</div>'+
      '<div class="muted" style="font-size:13px;margin-top:5px">وصلت للمستوى '+ar(maxLevel)+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:5px">'+accLine+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+tapLine+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+recLine+'</div>'+
      '<button class="btn" id="atRe" style="margin-top:10px;font-size:15px;padding:10px;max-width:220px">العب تاني</button>'+
      '<button class="btn alt" id="atSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:220px">شارك نتيجتك</button></div>');
    const rb=$('#atRe',el);if(rb)rb.onclick=()=>reset();
    const sb=$('#atSh',el);if(sb)sb.onclick=()=>{try{shareResult('atc','هبطت '+ar(score)+' طيارة في «برج المراقبة» 🛫 ووصلت للمستوى '+ar(maxLevel))}catch(e){}};
  };

  const step=()=>{
    if(over)return;
    spawnT++;
    if(spawnT>=Math.max(16,54-level*5)){spawnT=0;spawn()}
    const dt=.05;
    planes.forEach(p=>{
      if(p.land){
        const dx=CX-p.x,dy=CY-p.y,d=Math.hypot(dx,dy)||1;
        p.x+=dx/d*280*dt;p.y+=dy/d*280*dt;p.ang=Math.atan2(dy,dx);
        if(d<9)p.done=true;
      } else {p.x+=p.vx*dt;p.y+=p.vy*dt}
    });
    planes=planes.filter(p=>{
      if(p.land&&p.done){score++;landed++;flash=.5;flashCol='#6ee7a8';msg='هبطت واحدة على المدرج';return false}
      return true;
    });
    planes=planes.filter(p=>{
      if(p.land)return true;
      if(p.x<-70||p.x>W+70||p.y<-70||p.y>H+70){lives--;flash=1;flashCol='#ff6b6b';msg='طيارة ضاعت بره الشاشة';return false}
      return true;
    });
    const dead={};
    for(let i=0;i<planes.length;i++)for(let j=i+1;j<planes.length;j++){
      const a=planes[i],b=planes[j];
      if(a.land&&b.land)continue;
      if(Math.hypot(a.x-b.x,a.y-b.y)<36){dead[i]=1;dead[j]=1}
    }
    if(Object.keys(dead).length){planes=planes.filter((p,i)=>!dead[i]);lives--;flash=1;flashCol='#ff6b6b';msg='خبطة! الطيارتين وقعوا'}
    level=1+Math.floor(landed/6);if(level>maxLevel)maxLevel=level;
    if(lives<=0){
      lives=0;over=true;
      const prev=best;
      if(score>best){best=score;store.set('atcbest',best)}
      msg='خلصت الأرواح';
      showCard(prev);
    }
    upd();
  };

  const tapAt=(x,y)=>{
    if(over)return false;
    let hit=-1,bd=1e9;
    planes.forEach((p,i)=>{if(p.land)return;const d=Math.hypot(p.x-x,p.y-y);if(d<bd){bd=d;hit=i}});
    if(hit>=0&&bd<70){planes[hit].land=true;hits++;msg='تمام، بتنزل على المدرج'}
    else{misses++;msg='دوس على الطيارة نفسها'}
    upd();return true;
  };

  const drawPlane=p=>{
    g.save();g.translate(p.x,p.y);g.rotate(p.ang);
    g.beginPath();g.moveTo(20,0);g.lineTo(-15,12);g.lineTo(-9,0);g.lineTo(-15,-12);g.closePath();
    g.fillStyle=p.land?'#8ff0b8':'#eaf3ff';g.fill();
    g.lineWidth=2.5;g.strokeStyle='#0b1524';g.stroke();
    g.beginPath();g.arc(-2,0,4.5,0,TAU);g.fillStyle=p.land?'#1f7a4d':'#3a7bd5';g.fill();
    g.restore();
  };

  const draw=()=>{
    g.fillStyle='#0b1524';g.fillRect(0,0,W,H);
    g.fillStyle='#1d3150';
    stars.forEach(s=>{g.beginPath();g.arc(s.x,s.y,s.r,0,TAU);g.fill()});
    g.strokeStyle='#172a44';g.lineWidth=2;
    [110,190,270].forEach(r=>{g.beginPath();g.arc(CX,CY,r,0,TAU);g.stroke()});
    g.strokeStyle='#132439';g.lineWidth=1.5;
    g.beginPath();g.moveTo(CX,20);g.lineTo(CX,H-20);g.stroke();
    g.beginPath();g.moveTo(20,CY);g.lineTo(W-20,CY);g.stroke();
    const RX=CX-170,RW=340,RH=56,RY=CY-RH/2;
    g.fillStyle='#243a56';g.fillRect(RX,RY,RW,RH);
    g.fillStyle='#6ee7a8';g.fillRect(RX,RY,RW,5);g.fillRect(RX,RY+RH-5,RW,5);
    g.strokeStyle='#dbe7f5';g.lineWidth=3;g.setLineDash([18,14]);
    g.beginPath();g.moveTo(RX+12,CY);g.lineTo(RX+RW-12,CY);g.stroke();g.setLineDash([]);
    g.fillStyle='#2c3f5c';g.fillRect(CX-15,CY+62,30,26);
    g.beginPath();g.arc(CX,CY+60,7,0,TAU);
    g.fillStyle=(Math.floor(Date.now()/400)%2)?'#ff8a80':'#5a2b2b';g.fill();
    planes.forEach(drawPlane);
    if(flash>0){g.globalAlpha=flash*.22;g.fillStyle=flashCol;g.fillRect(0,0,W,H);g.globalAlpha=1}
    if(over){g.fillStyle='rgba(11,21,36,.62)';g.fillRect(0,0,W,H)}
  };

  cv.addEventListener('pointerdown',e=>{
    if(over){reset();return}
    const r=cv.getBoundingClientRect();
    tapAt((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height);
  });

  every(50,()=>{
    if(frozen)return;
    if(flash>0)flash=Math.max(0,flash-.08);
    step();draw();
  });

  window.__atc=()=>({score:()=>score,lives:()=>lives,level:()=>level,maxLevel:()=>maxLevel,over:()=>over,best:()=>best,
    hits:()=>hits,misses:()=>misses,frozen:()=>frozen,msg:()=>msg,
    hudS:()=>($('#ats',el)||{}).textContent,hudL:()=>($('#atl',el)||{}).textContent,hudB:()=>($('#atb',el)||{}).textContent,
    planes:()=>planes.map(p=>({x:p.x,y:p.y,land:p.land,done:p.done})),
    clear:()=>{planes=[];return true},
    setState:o=>{o=o||{};
      if(o.score!==undefined)score=o.score;if(o.lives!==undefined)lives=o.lives;
      if(o.landed!==undefined)landed=o.landed;if(o.level!==undefined){level=o.level;if(level>maxLevel)maxLevel=level}
      if(o.hits!==undefined)hits=o.hits;if(o.misses!==undefined)misses=o.misses;
      if(o.maxLevel!==undefined)maxLevel=o.maxLevel;
      upd();draw();return true},
    spawn:(x,y,vx,vy)=>spawn(x,y,vx,vy),
    step:n=>{for(let i=0;i<(n||1);i++)step();draw();return {score,lives,over}},
    tap:(x,y)=>tapAt(x,y),
    freeze:()=>{frozen=true;return true},
    cardText:()=>{const c=cardEl();return c?c.textContent:''},
    cardFirst:()=>{const c=cardEl();return !!(c&&el.firstElementChild===c)},
    hasShare:()=>!!$('#atSh',el),
    share:()=>{const b=$('#atSh',el);if(!b)return false;b.click();return true},
    restart:()=>{reset();return true},
    draw:()=>draw()});

  upd();draw();
});
