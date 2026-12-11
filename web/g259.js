/* ===== الخياطة ===== */
add('sew','الخياطة','🪡','ألعاب مهارة','اسحب الإبرة على طول الخط المتقطّع لحد آخر القماشة',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('sewbest',0)||0;
  let best0=best;
  let score=0,left=60,over=false,msg='اسحب الإبرة على الخط',level=0;
  let pts=[],i=0,down=false,px=-999,py=-999,off=0,flash=0,done=0;
  const N=170;

  const buildPath=()=>{
    const k=1.4+Math.min(2.6,level*.28), amp=Math.min(190,120+level*12), ph=rr(0,TAU);
    pts=[];
    for(let j=0;j<N;j++){
      const t=j/(N-1);
      const x=W/2+Math.sin(t*TAU*k+ph)*amp*(.55+.45*Math.sin(t*Math.PI));
      const y=70+t*560;
      pts.push({x,y});
    }
  };

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>خيّطت <b class="gold" id="sws" style="font-size:19px">0</b></span>
    <span>أحسن <b id="swb" style="font-size:19px">${best}</b></span>
    <span>الوقت <b class="gold" id="swt" style="font-size:19px">60</b></span></div>
  <div class="row"><canvas id="swcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#1a2436;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div style="max-width:400px;margin:8px auto 0;padding:0 2px">
    <div style="height:8px;border-radius:5px;background:#241a3d;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);overflow:hidden">
      <div id="swFill" style="height:100%;width:0%;border-radius:5px;background:#8fb7e0"></div></div>
    <div id="swPct" style="font-size:11.5px;text-align:center;margin-top:3px;opacity:.85">الخط <span id="swPctN" style="unicode-bidi:bidi-override;direction:ltr">0%</span></div>
  </div>
  <div class="panel" style="text-align:center;font-size:13px" id="swh">${msg}</div>`;
  const cv=$('#swcv',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#sws',el);if(a)a.textContent=score;
    const b=$('#swb',el);if(b)b.textContent=best;
    const c=$('#swt',el);if(c)c.textContent=Math.max(0,Math.ceil(left));
    const d=$('#swh',el);if(d)d.textContent=over?'خلص الوقت — دوس تاني':msg;
    const pct=Math.round((i/(N-1))*100);
    const f=$('#swFill',el);if(f)f.style.width=pct+'%';
    const pc=$('#swPctN',el);if(pc)pc.textContent=pct+'%';
  };

  const draw=()=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#1d2b41');bg.addColorStop(1,'#0f1826');
    g.fillStyle=bg;g.fillRect(0,0,W,H);

    g.beginPath();g.fillStyle='#efe6d4';
    g.moveTo(46,34);g.lineTo(W-46,34);g.lineTo(W-40,H-34);g.lineTo(40,H-34);g.closePath();g.fill();
    g.beginPath();g.fillStyle='#e2d7c1';
    for(let y=44;y<H-40;y+=26){g.fillRect(46,y,W-92,2);}
    g.beginPath();g.strokeStyle='#cbbfa6';g.lineWidth=4;
    g.moveTo(46,34);g.lineTo(W-46,34);g.lineTo(W-40,H-34);g.lineTo(40,H-34);g.closePath();g.stroke();

    g.save();g.strokeStyle='#b9ab90';g.lineWidth=4;g.setLineDash([9,11]);
    g.beginPath();g.moveTo(pts[0].x,pts[0].y);
    for(let j=1;j<N;j++)g.lineTo(pts[j].x,pts[j].y);
    g.stroke();g.restore();

    g.save();g.strokeStyle='#33465f';g.lineWidth=6;g.lineCap='round';
    g.beginPath();g.moveTo(pts[0].x,pts[0].y);
    for(let j=1;j<=i;j++)g.lineTo(pts[j].x,pts[j].y);
    g.stroke();g.restore();

    g.save();g.strokeStyle='#d6e8fb';g.lineWidth=2.5;g.lineCap='round';
    for(let j=0;j<=i;j+=9){
      const p=pts[j],q=pts[Math.min(N-1,j+9)];
      const a=Math.atan2(q.y-p.y,q.x-p.x);
      g.beginPath();g.moveTo(p.x+Math.cos(a)*11,p.y+Math.sin(a)*11);
      g.lineTo(p.x-Math.cos(a)*11,p.y-Math.sin(a)*11);g.stroke();
    }
    g.restore();

    const cur=pts[Math.min(i,N-1)];
    const nxt=pts[Math.min(N-1,i+7)];
    let na=Math.atan2(nxt.y-cur.y,nxt.x-cur.x);
    if(!isFinite(na))na=Math.PI/2;
    g.save();g.translate(cur.x,cur.y);g.rotate(na);
    g.beginPath();g.strokeStyle='#7a8fa6';g.lineWidth=2;g.globalAlpha=.5;
    g.moveTo(-56,-13);g.quadraticCurveTo(-24,-4,-6,-2);g.stroke();g.restore();
    g.save();g.translate(cur.x,cur.y);g.rotate(na);
    const ng=g.createLinearGradient(-30,0,26,0);
    ng.addColorStop(0,'#b9c6d4');ng.addColorStop(.5,'#eef4fa');ng.addColorStop(1,'#8fa0b3');
    g.beginPath();g.fillStyle=ng;
    g.moveTo(-30,0);g.lineTo(6,-4);g.lineTo(26,0);g.lineTo(6,4);g.closePath();g.fill();
    g.beginPath();g.strokeStyle='#eef4fa';g.lineWidth=2;g.arc(-22,0,4,0,TAU);g.stroke();
    g.restore();
    if(down){
      g.beginPath();g.strokeStyle=off>0?'#e2564a':'#8fb7e0';g.lineWidth=3;
      g.arc(px,py,20,0,TAU);g.stroke();
    }else{
      g.save();g.strokeStyle='#c9bda8';g.lineWidth=3;g.setLineDash([6,7]);
      g.beginPath();g.arc(cur.x,cur.y,30,0,TAU);g.stroke();g.restore();
    }

    if(flash>0){
      g.save();g.globalAlpha=Math.min(.45,flash);g.fillStyle='#ff6b5c';g.fillRect(0,0,W,H);g.restore();
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();
    return {x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)}};

  const reset=()=>{const oldC=document.getElementById('swEnd');if(oldC)oldC.remove();
    score=0;left=60;over=false;level=0;i=0;off=0;flash=0;msg='اسحب الإبرة على الخط';best0=best;buildPath();upd();draw()};

  const endCard=()=>{
    const rec=(score>best0)?'🏆 رقم جديد':('لسه مش أحسن من '+best0);
    el.insertAdjacentHTML('afterbegin','<div class="panel" id="swEnd" style="text-align:center;margin:0 auto 8px;max-width:400px">'+
      '<div style="font-size:18px;font-weight:800">خلص الوقت</div>'+
      '<div class="muted" style="font-size:13px;margin-top:4px">خيّطت '+score+' خط · أحسن رقم '+best+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+rec+'</div>'+
      '<button class="btn" id="swR" style="margin-top:10px;font-size:15px;padding:10px;max-width:200px">العب تاني</button>'+
      '<button class="btn alt" id="swSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:200px">شارك نتيجتك</button></div>');
    const rb=$('#swR',el);if(rb)rb.onclick=()=>reset();
    const sb=$('#swSh',el);if(sb)sb.onclick=()=>{try{shareResult('sew','خيّطت '+score+' خط في «الخياطة» 🪡')}catch(e){}};
  };

  const finishSeam=()=>{
    score++;done++;level++;
    msg='خط مظبوط! +١';
    buildPath();i=0;
    upd();
  };

  const move=(x,y)=>{
    px=x;py=y;
    if(over||!down)return;
    const cur=pts[Math.min(i,N-1)];
    const dcur=Math.hypot(x-cur.x,y-cur.y);
    if(dcur>52){off=Math.min(9,off+1);flash=.5;msg='بره الخط — رجّع الإبرة على العلامة';upd();return}
    off=0;
    let bestJ=i;
    for(let j=i+1;j<=Math.min(N-1,i+9);j++){
      if(Math.hypot(x-pts[j].x,y-pts[j].y)<34)bestJ=j;
    }
    if(bestJ>i)i=bestJ;
    if(i>=N-1)finishSeam();
  };

  cv.onpointerdown=e=>{e.preventDefault();
    if(over){reset();return}
    down=true;const p=pos(e);
    const cur=pts[Math.min(i,N-1)];
    if(Math.hypot(p.x-cur.x,p.y-cur.y)>70){down=false;msg='ابدأ من علامة الإبرة';flash=.35;px=p.x;py=p.y;draw();return}
    px=p.x;py=p.y;msg='كمّل على الخط';draw();
  };
  cv.onpointermove=e=>{e.preventDefault();const p=pos(e);move(p.x,p.y);draw()};
  cv.onpointerup=e=>{down=false;draw()};
  cv.onpointerleave=e=>{down=false;draw()};
  cv.onpointercancel=e=>{down=false;draw()};

  const stopT=every(200,()=>{
    if(over)return;
    left-=.2;
    if(flash>0)flash=Math.max(0,flash-.08);
    if(off>0)off=Math.max(0,off-1);
    if(left<=0){over=true;down=false;
      if(score>best){best=score;store.set('sewbest',best);msg='رقم قياسي!'}else msg='خلص الوقت';
      endCard()}
    upd();draw();
  });

  const endEl=()=>document.getElementById('swEnd');
  window.__swg={
    st:()=>({score,best,best0,left:Math.round(left*10)/10,over,msg,level,i,pct:Math.round((i/(N-1))*100),off,down,pathLen:N,
      fillWidth:($('#swFill',el)?$('#swFill',el).style.width:''),pctText:($('#swPct',el)?$('#swPct',el).textContent:''),
      cardText:(endEl()?endEl().textContent:''),cardFirst:(endEl()?el.firstElementChild===endEl():false),
      hasShare:!!document.getElementById('swSh')}),
    pt:n=>pts[Math.max(0,Math.min(N-1,n))],
    setI:n=>{i=Math.max(0,Math.min(N-1,n));upd();draw();return i},
    downAt:()=>{down=true;const cur=pts[Math.min(i,N-1)];px=cur.x;py=cur.y;upd();draw();return true},
    up:()=>{down=false;draw();return true},
    move:(x,y)=>{move(x,y);draw();return i},
    reset:()=>{reset();return true},
    setLeft:v=>{left=v;upd();draw();return left},
    end:()=>{left=0;over=true;down=false;if(score>best){best=score;store.set('sewbest',best)}endCard();upd();draw();return true},
    share:()=>{const b=document.getElementById('swSh');if(!b)return false;b.click();return true},
    cardText:()=>{const c=endEl();return c?c.textContent:''},
    freeze:()=>{try{stopT()}catch(e){}}
  };

  buildPath();upd();draw();
});
