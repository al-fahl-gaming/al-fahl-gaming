/* ===== لعبة الكاسات ===== */
add('shells','لعبة الكاسات','🎩','ألعاب سرعة','راقب الكورة تحت الكاسات',el=>{
  const W=320,H=320,BASE=252;
  el.innerHTML=`<div id="shellEnd" class="panel" hidden style="text-align:center;margin-bottom:10px"><strong style="font-size:20px;color:#ffd54a">خلصت المحاولات!</strong><p id="shellScore"></p><p id="shellRec" class="muted"></p><div style="display:flex;gap:8px"><button class="btn" id="shellAgain" style="flex:1">جولة جديدة</button><button class="btn alt" id="shellShare" style="flex:1">شارك نتيجتك</button></div></div><div class="panel row" style="justify-content:space-around"><span>المرحلة <b class="gold big" id="sl">1</b></span><span>النقاط <b class="gold big" id="ss">0</b></span><span>فرص <b class="gold" id="sh2">3</b></span><span>الأفضل <b class="gold" id="sb">${store.get('shellsbest',0)}</b></span></div><div class="row"><canvas id="cv" width="${W}" height="${H}" style="width:100%;max-width:330px;display:block;margin:0 auto;border-radius:16px;touch-action:none;box-shadow:0 8px 22px #00000066"></canvas></div><p class="muted" style="text-align:center" id="sm">راقب الكورة...</p><div id="shellChoices" dir="ltr" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;max-width:320px;margin:0 auto 10px"><button class="btn sm alt" data-shell="0">كاس 1</button><button class="btn sm alt" data-shell="1">كاس 2</button><button class="btn sm alt" data-shell="2">كاس 3</button></div><div class="row" style="justify-content:center"><button class="btn sm alt" id="nw">من الأول</button></div>`;
  const cv=$('#cv'),g=cv.getContext('2d');
  let xs=[64,160,256],cups=[{x:64,lift:0},{x:160,lift:0},{x:256,lift:0}];
  let ball=rand(3),lvl=1,score=0,lives=3,st='show',tm=0,sw=null,queue=[],over=false,parts=[],pops=[],shk=0,hl=[0,0,0],best=Number(store.get('shellsbest',0))||0,correct=0,wasCorrect=false,beforeBest=best;
  const msg=t=>{$('#sm').textContent=t};
  const choices=[...el.querySelectorAll('[data-shell]')];
  const hud=()=>{$('#sl').textContent=lvl;$('#ss').textContent=score;$('#sh2').textContent=lives;$('#sb').textContent=best;choices.forEach(b=>{b.disabled=st!=='pick';b.style.opacity=b.disabled?'.5':'1'});};
  const spark=(x,y,n,col)=>{for(let i=0;i<n;i++){const a=Math.random()*6.28,s=1+Math.random()*3;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:20+Math.random()*10,l0:30,r:1.4+Math.random()*2,c:col})}};
  const newRound=()=>{ball=rand(3);cups.forEach(c=>c.lift=0);wasCorrect=false;hl=[0,0,0];st='show';tm=0;sw=null;queue=[];msg('الكورة تحت الكاس ده... راقب');hud()};
  const startShuffle=()=>{const n=3+Math.min(8,lvl);queue=[];for(let i=0;i<n;i++){let a=rand(3),b=rand(3);while(b===a)b=rand(3);queue.push([a,b])}st='shuffle';sw=null;msg('تابع مكان الكورة');hud()};
  const scoreLine=()=>`جبت ${score} نقطة · ${correct} اختيار صح`;
  const gameOver=()=>{over=true;st='done';const newBest=score>beforeBest;if(newBest){best=score;store.set('shellsbest',best)}
    $('#shellEnd').hidden=false;$('#shellScore').textContent=scoreLine();$('#shellRec').textContent=newBest?`رقم جديد: ${best} نقطة`:(best?`أحسن نتيجة: ${best} نقطة`:'لسه مفيش نتيجة مسجلة');beep(160,.4,'sawtooth');msg('الجولة خلصت');hud()};
  const pick=i=>{if(st!=='pick'||over||!cups[i])return;
    wasCorrect=i===ball;
    if(wasCorrect){const gain=10*lvl;correct++;score+=gain;spark(cups[i].x,BASE-40,14,'#ffd54a');pops.push({x:cups[i].x,y:BASE-70,txt:'+'+gain,l:34,col:'#ffd54a'});hl[i]=1;beep(900,.1);msg('صح!')}
    else{lives--;shk=12;hl[i]=2;spark(cups[i].x,BASE-40,10,'#ff8a80');hl[ball]=1;beep(200,.25);msg(lives>0?'غلط، راقب الكاس الصح':'غلط، آخر فرصة خلصت')}
    st='reveal';tm=0;hud();draw();};
  const reset=()=>{lvl=1;score=0;lives=3;correct=0;over=false;parts=[];pops=[];shk=0;xs=[64,160,256];cups=xs.map(x=>({x,lift:0}));best=Number(store.get('shellsbest',0))||0;beforeBest=best;$('#shellEnd').hidden=true;newRound();draw()};
  for(const [slot,b] of choices.entries())listen(b,'click',()=>pick(xs.indexOf([64,160,256][slot])));
  listen($('#nw'),'click',reset);listen($('#shellAgain'),'click',reset);
  listen($('#shellShare'),'click',()=>{if(over)shareResult('shells','لعبة الكاسات · '+scoreLine())});
  const tap=e=>{if(st!=='pick')return;const r=cv.getBoundingClientRect();const x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
    if(y<BASE-91||y>BASE+15)return;
    let bi=-1;for(let i=0;i<cups.length;i++)if(Math.abs(cups[i].x-x)<=42){bi=i;break}if(bi>=0)pick(bi)};
  listen(cv,'pointerdown',e=>{if(e.button===0){e.preventDefault();tap(e)}});
  const cupD=(c,i,t)=>{
    const x=c.x,lift=c.lift,yb=BASE-lift;
    g.save();
    g.fillStyle='rgba(0,0,0,.30)';g.beginPath();g.ellipse(x,BASE+4,43-lift*.14,11-lift*.05,0,0,7);g.fill();
    g.translate(x,0);
    const top=yb-80;
    const cg=g.createLinearGradient(-40,top,40,yb);
    cg.addColorStop(0,'#ff8a65');cg.addColorStop(.4,'#e64a19');cg.addColorStop(1,'#a72c00');
    g.fillStyle=cg;g.beginPath();g.moveTo(-26,top);g.lineTo(26,top);g.lineTo(40,yb);g.lineTo(-40,yb);g.closePath();g.fill();
    g.strokeStyle='#7f1d00';g.lineWidth=1.6;g.stroke();
    g.fillStyle='#ffab91';g.beginPath();g.ellipse(0,top,26,8,0,0,7);g.fill();
    g.strokeStyle='#7f1d00';g.lineWidth=1.3;g.stroke();
    g.fillStyle='#ffffff40';g.beginPath();g.moveTo(-16,top+11);g.lineTo(-8,top+11);g.lineTo(-18,yb-11);g.lineTo(-26,yb-11);g.closePath();g.fill();
    g.fillStyle='#00000026';g.beginPath();g.ellipse(0,yb,40,9,0,0,7);g.fill();
    if(hl[i]===1){g.strokeStyle='rgba(120,255,150,'+(0.55+.35*Math.sin(t/150)).toFixed(2)+')';g.lineWidth=3.5;g.beginPath();g.ellipse(0,BASE+4,48,13,0,0,7);g.stroke()}
    if(hl[i]===2){g.strokeStyle='rgba(255,110,110,'+(0.55+.35*Math.sin(t/150)).toFixed(2)+')';g.lineWidth=3.5;g.beginPath();g.ellipse(0,BASE+4,48,13,0,0,7);g.stroke()}
    g.restore()};
  const ballD=(x,y)=>{g.save();g.translate(x,y);
    g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,16,14,4.5,0,0,7);g.fill();
    const bg=g.createRadialGradient(-5,-6,1,0,0,18);
    bg.addColorStop(0,'#ff8a80');bg.addColorStop(.5,'#e53935');bg.addColorStop(1,'#7f0000');
    g.fillStyle=bg;g.beginPath();g.arc(0,0,16,0,7);g.fill();
    g.strokeStyle='#5d0000';g.lineWidth=1.2;g.stroke();
    g.fillStyle='#ffffff88';g.beginPath();g.ellipse(-5.5,-6,4.4,2.9,-.6,0,7);g.fill();
    g.restore()};
  const draw=()=>{const t=performance.now();
    g.setTransform(1,0,0,1,0,0);
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#2b1a12');bg.addColorStop(.55,'#1c110b');bg.addColorStop(1,'#0e0806');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    const spot=g.createRadialGradient(W/2,150,20,W/2,170,240);
    spot.addColorStop(0,'#ffcc8033');spot.addColorStop(1,'#ffcc8000');
    g.fillStyle=spot;g.fillRect(0,0,W,H);
    g.save();
    if(shk>0){g.translate((Math.random()-.5)*shk,(Math.random()-.5)*shk);shk*=.85;if(shk<.5)shk=0}
    const cone=g.createLinearGradient(0,0,0,BASE);
    cone.addColorStop(0,'#ffe0a333');cone.addColorStop(1,'#ffe0a300');
    g.fillStyle=cone;g.beginPath();g.moveTo(W/2-26,0);g.lineTo(W/2+26,0);g.lineTo(W*0.92,BASE+10);g.lineTo(W*0.08,BASE+10);g.closePath();g.fill();
    for(let i=0;i<14;i++){const dx=W/2+Math.sin(t/900+i)*90,dy=((t/22+i*37)%BASE);g.fillStyle='rgba(255,235,190,'+(.10+.10*Math.sin(t/400+i)).toFixed(2)+')';g.beginPath();g.arc(dx,dy,1.4,0,7);g.fill()}
    const tb=g.createLinearGradient(0,BASE-10,0,H);
    tb.addColorStop(0,'#7b4a25');tb.addColorStop(1,'#3e2412');
    g.fillStyle=tb;g.fillRect(0,BASE+2,W,H-BASE-2);
    g.strokeStyle='#00000033';g.lineWidth=1;
    for(let i=1;i<5;i++){g.beginPath();g.moveTo(0,BASE+2+i*15);g.lineTo(W,BASE+2+i*15);g.stroke()}
    g.fillStyle='#ffffff14';g.fillRect(0,BASE+2,W,2);
    if(st==='show'||st==='reveal'||over)ballD(cups[ball].x,BASE-21);
    cups.forEach((c,i)=>cupD(c,i,t));
    for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.x+=q.vx;q.y+=q.vy;q.vy+=.14;q.l--;if(q.l<=0){parts.splice(i,1);continue}
      g.globalAlpha=Math.max(0,q.l/q.l0);g.fillStyle=q.c;g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill();g.globalAlpha=1}
    for(let i=pops.length-1;i>=0;i--){const q=pops[i];q.y-=.9;q.l--;if(q.l<=0){pops.splice(i,1);continue}
      g.globalAlpha=Math.min(1,q.l/14);g.fillStyle=q.col;g.font='bold 20px sans-serif';g.textAlign='center';g.fillText(q.txt,q.x,q.y);g.globalAlpha=1}
    g.restore()};
  let loopOn=true;
  const step=()=>{
    if(!over){
      if(st==='show'){tm++;cups[ball].lift=Math.min(58,cups[ball].lift+5);if(tm>52)startShuffle()}
      else if(st==='shuffle'){
        if(!sw){const q=queue.shift();if(!q){st='pick';msg('اختار الكاس اللي فيها الكورة');hud()}else sw={a:q[0],b:q[1],t:0,dur:Math.max(9,24-lvl*2)}}
        if(sw){sw.t++;const p=Math.min(1,sw.t/sw.dur),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
          const A=cups[sw.a],B=cups[sw.b],x0=xs[sw.a],x1=xs[sw.b];
          A.x=x0+(x1-x0)*e;A.lift=Math.sin(e*Math.PI)*46;
          B.x=x1+(x0-x1)*e;B.lift=Math.sin(e*Math.PI)*46;
          if(p>=1){const tmp=xs[sw.a];xs[sw.a]=xs[sw.b];xs[sw.b]=tmp;A.x=xs[sw.a];B.x=xs[sw.b];A.lift=0;B.lift=0;sw=null}}
      }
      else if(st==='reveal'){tm++;cups[ball].lift=Math.min(58,cups[ball].lift+6);if(tm>58){if(lives<=0)gameOver();else{if(wasCorrect)lvl++;newRound()}}}
      draw()}};
  every(16,()=>{if(loopOn)step()});onLeave(()=>{delete window.__shells});
  window.__shells=()=>({st,ball,lvl,score,lives,over,correct,xs:[...xs],best,queue:queue.length,steps:n=>{for(let i=0;i<n;i++)step()},off:()=>{loopOn=false}});
  reset();
});
