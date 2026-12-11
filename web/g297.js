/* ===== لعبة نط الحبل ===== */
add('jumprope','نط الحبل','🤸','ألعاب سرعة','الحبل بيلف حواليك — دوس في الوقت اللي الحبل بيوصل فيه لرجلك عشان تنط فوقه. كل ما تنط أكتر الحبل بيلف أسرع، وأول مرة تخبط فيه الجولة تخلص',el=>{
  const W=640,H=420,GY=362;
  const cx=320;
  const A='٠١٢٣٤٥٦٧٨٩',ar=n=>String(n).split('').map(c=>A[+c]).join('');
  const dec=v=>{const t=Math.round(v*10);return ar(Math.floor(t/10))+'٫'+ar(t%10)};
  let th=-Math.PI/2,turn=0,period=1150,jumps=0,misses=0,over=false,jy=0,jvy=0,air=false,started=false,msg='',flash=0,shake=0;
  let best=store.get('jrpbest',0)||0,prevBest=best,minPeriod=1150,runT=0,frozen=false;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">نطات <b class="gold" id="jrn" style="font-size:18px">${ar(0)}</b></span>
    <span style="white-space:nowrap">السرعة <b id="jrs" style="font-size:18px">${dec(1)}</b></span>
    <span style="white-space:nowrap">أحسن <b id="jrb" style="font-size:18px">${ar(best)}</b></span></div>
  <div class="row"><canvas id="jrc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#171028;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="row" style="max-width:400px;margin:8px auto 0"><button class="btn" id="jrj" style="width:100%;font-size:20px;padding:16px">⤒ انط</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="jrm"></div>`;
  const cv=$('#jrc',el),g=cv.getContext('2d');
  const cardEl=()=>el.querySelector('#jrEnd');

  const upd=()=>{
    const a=$('#jrn',el);if(a)a.textContent=ar(jumps);
    const b=$('#jrs',el);if(b)b.textContent=dec(1150/period);
    const c=$('#jrb',el);if(c)c.textContent=ar(best);
    const d=$('#jrm',el);if(d)d.textContent=msg;
  };

  const reset=()=>{
    const old=cardEl();if(old)old.remove();
    th=-Math.PI/2;turn=0;period=1150;jumps=0;over=false;jy=0;jvy=0;air=false;started=false;flash=0;shake=0;
    prevBest=best;minPeriod=1150;runT=0;
    msg='دوس «انط» لما الحبل يوصل لرجلك';
    upd();draw();
  };

  const doJump=()=>{
    if(over)return;
    started=true;
    if(air)return;
    air=true;jvy=-380;
  };

  const showCard=()=>{
    const rec=jumps>prevBest;
    const old=cardEl();if(old)old.remove();
    const recLine=rec?'🏆 رقم جديد':(prevBest>0?'أحسن حاجة عملتها قبل كده: '+ar(prevBest)+' نطة':'لسه مفيش رقم — جرّب تاني');
    const durLine=runT<0.1?'مدة الجولة: أقل من ثانية':('مدة الجولة: '+dec(runT)+' ثانية');
    el.insertAdjacentHTML('afterbegin','<div class="panel" id="jrEnd" style="text-align:center;margin:0 auto 8px;max-width:400px;padding:12px">'+
      '<div style="font-size:18px;font-weight:800">خبطت الحبل عند '+ar(jumps)+' نطة</div>'+
      '<div class="muted" style="font-size:13px;margin-top:5px">أسرع سرعة: '+dec(1150/minPeriod)+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+durLine+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+recLine+'</div>'+
      '<button class="btn" id="jrRe" style="margin-top:10px;font-size:15px;padding:10px;max-width:220px">العب تاني</button>'+
      '<button class="btn alt" id="jrSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:220px">شارك نتيجتك</button></div>');
    const rb=$('#jrRe',el);if(rb)rb.onclick=()=>reset();
    const sb=$('#jrSh',el);if(sb)sb.onclick=()=>{try{shareResult('jumprope','نطيت '+ar(jumps)+' نطة ورا بعض في «نط الحبل» 🤸 بسرعة '+dec(1150/minPeriod))}catch(e){}};
  };

  const fail=()=>{
    over=true;air=false;
    if(jumps>best){best=jumps;store.set('jrpbest',best)}
    msg='خبطت الحبل عند '+ar(jumps)+' نطة';
    shake=14;
    showCard();
    upd();
  };

  const step=(ms)=>{
    const dt=Math.min(ms,60)/1000;
    if(started&&!over)runT+=dt;
    if(shake>0)shake=Math.max(0,shake-dt*40);
    if(flash>0)flash=Math.max(0,flash-dt*3);
    if(air){
      jvy+=1500*dt;
      jy+=jvy*dt;
      if(jy>=0){jy=0;jvy=0;air=false}
    }
    if(!started||over){return}
    const prev=th;
    th+=(Math.PI*2/period)*1000*dt;
    // crossing at 90deg (bottom)
    const cross=(a,b)=>{
      const Aa=((a-Math.PI/2)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);
      const Bb=((b-Math.PI/2)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);
      return Bb<Aa;
    };
    if(cross(prev,th)){
      if(air&&jy<-6){jumps++;flash=1;msg=''}
      else{fail();return}
      if(jumps%5===0&&period>460)period=Math.max(460,period-70);
      if(period<minPeriod)minPeriod=period;
      upd();
    }
  };

  const draw=()=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#1d1330');bg.addColorStop(1,'#2b1a45');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.save();
    if(shake>0)g.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
    const sp=g.createRadialGradient(cx,GY-140,20,cx,GY-140,260);
    sp.addColorStop(0,'rgba(255,220,150,.13)');sp.addColorStop(1,'rgba(255,220,150,0)');
    g.fillStyle=sp;g.fillRect(0,0,W,H);
    g.fillStyle='#2f2150';g.fillRect(0,GY,W,H-GY);
    g.fillStyle='#3d2c66';g.fillRect(0,GY,W,6);
    for(let i=0;i<12;i++){
      g.fillStyle='rgba(255,255,255,.05)';
      g.fillRect(20+i*54,GY+22,26,4);
    }
    const hy=GY-152,r=152;
    const rx=cx+Math.cos(th)*r,ry=hy+Math.sin(th)*r;
    const hx1=cx-34,hy1=hy+jy*0.6,hx2=cx+34,hy2=hy+jy*0.6;
    g.save();
    g.strokeStyle='rgba(160,130,255,.22)';g.lineWidth=3;
    g.beginPath();g.ellipse(cx,hy,r*0.62,r,0,0,7);g.stroke();
    g.strokeStyle='#9a79e8';g.lineWidth=6;g.lineCap='round';
    g.beginPath();g.moveTo(hx1,hy1);
    g.quadraticCurveTo((hx1+rx)/2-46,(hy1+ry)/2+30,rx,ry);g.stroke();
    g.beginPath();g.moveTo(hx2,hy2);
    g.quadraticCurveTo((hx2+rx)/2+46,(hy2+ry)/2+30,rx,ry);g.stroke();
    g.fillStyle='#c4abff';
    g.beginPath();g.arc(rx,ry,9,0,7);g.fill();
    const yb=GY+jy;
    g.fillStyle='rgba(0,0,0,'+(0.32-Math.min(0.22,jy/-260))+')';
    g.beginPath();g.ellipse(cx,GY+4,44+jy*0.12,10,0,0,7);g.fill();
    g.strokeStyle='#ffd54a';g.lineWidth=11;g.lineCap='round';
    g.beginPath();g.moveTo(cx,yb-118);g.lineTo(cx,yb-52);g.stroke();
    g.beginPath();g.moveTo(cx,yb-52);g.lineTo(cx-24,yb-(air?26:0));g.stroke();
    g.beginPath();g.moveTo(cx,yb-52);g.lineTo(cx+24,yb-(air?26:0));g.stroke();
    g.strokeStyle='#e8b93a';g.lineWidth=9;
    g.beginPath();g.moveTo(cx,yb-104);g.lineTo(hx1,hy1+jy*0.4);g.stroke();
    g.beginPath();g.moveTo(cx,yb-104);g.lineTo(hx2,hy2+jy*0.4);g.stroke();
    g.fillStyle='#ffdf8a';
    g.beginPath();g.arc(cx,yb-142,21,0,7);g.fill();
    g.fillStyle='#2a1a10';
    g.beginPath();g.arc(cx-7,yb-146,3.4,0,7);g.fill();
    g.beginPath();g.arc(cx+7,yb-146,3.4,0,7);g.fill();
    g.strokeStyle='#2a1a10';g.lineWidth=2.4;
    g.beginPath();g.arc(cx,yb-136,7,0.25,Math.PI-0.25);g.stroke();
    g.restore();
    if(flash>0){
      g.fillStyle='rgba(140,255,180,'+(flash*0.5)+')';
      g.beginPath();g.arc(cx,yb-40,70*(1.4-flash),0,7);g.fill();
    }
    const label=(txt,col)=>{
      g.fillStyle='rgba(16,9,28,.92)';
      g.beginPath();if(g.roundRect)g.roundRect(320-118,4,236,40,20);else g.rect(320-118,4,236,40);g.fill();
      g.fillStyle=col;g.font='bold 21px sans-serif';g.textAlign='center';g.direction='rtl';
      g.fillText(txt,320,31);
    };
    if(over)label('خبطت! '+ar(jumps)+' نطة','#ff9a9a');
    else if(!started)label('دوس «انط» عشان تبدأ','#ffd54a');
    else label('نطة '+ar(jumps)+' — كمّل','#8fe6b0');
    g.restore();
  };

  cv.addEventListener('pointerdown',e=>{e.preventDefault();doJump()});
  $('#jrj',el).onclick=()=>doJump();

  every(24,()=>{
    if(frozen)return;
    step(24);draw();
  });

  const api=()=>({jumps:()=>jumps,best:()=>best,prevBest:()=>prevBest,period:()=>period,minPeriod:()=>minPeriod,
    runT:()=>runT,over:()=>over,started:()=>started,air:()=>air,frozen:()=>frozen,msg:()=>msg,misses:()=>misses,
    hudN:()=>($('#jrn',el)||{}).textContent,hudS:()=>($('#jrs',el)||{}).textContent,hudB:()=>($('#jrb',el)||{}).textContent,
    jump:()=>doJump(),
    step:ms=>{step(ms||24);draw();return {jumps,over}},
    setTheta:t=>{th=t;return true},
    setAir:v=>{air=v;jy=v?-40:0;jvy=v?-120:0;return true},
    setJumps:v=>{jumps=v;started=true;upd();return true},
    setState:o=>{o=o||{};
      if(o.jumps!==undefined)jumps=o.jumps;if(o.period!==undefined)period=o.period;
      if(o.runT!==undefined)runT=o.runT;if(o.minPeriod!==undefined)minPeriod=o.minPeriod;
      if(o.started!==undefined)started=o.started;
      upd();draw();return true},
    freeze:()=>{frozen=true;return true},
    cardText:()=>{const c=cardEl();return c?c.textContent:''},
    cardFirst:()=>{const c=cardEl();return !!(c&&el.firstElementChild===c)},
    hasShare:()=>!!$('#jrSh',el),
    share:()=>{const b=$('#jrSh',el);if(!b)return false;b.click();return true},
    restart:()=>{reset();return true},
    draw:()=>draw(),upd:()=>upd()});
  window.__jr=api;
  el.__jr={st:()=>({th,turn,jumps,period,over,started,air,jy,msg,best,shake}),jump:()=>doJump(),
    step:ms=>{step(ms);draw()},reset:()=>reset(),setTheta:t=>{th=t},draw:()=>draw(),upd:()=>upd(),
    setAir:v=>{air=v;jy=v?-40:0;jvy=v?-120:0},setJumps:v=>{jumps=v;started=true;upd()}};

  reset();
});
