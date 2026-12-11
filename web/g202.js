/* ===== تطيير الكورة ===== */
add('keepy','تطيير الكورة','⚽','ألعاب أركيد','دوس بأي مكان على الشاشة عشان تطيّر الكورة لفوق، وكل ضربة بتحسب نقطة، خليها ما تنزلش الأرض',el=>{
  const W=640,H=800,TAU=6.2831853,GY=706;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  let best=store.get('kpbest',0)||0,prevBest=best;
  let ball,kicks,over,parts,wind,windT,shake,flash,gt,loopOn=true,last=Date.now(),lastKickT=0,done=false;

  const pn=n=>n===1?'ضربة واحدة':(n===2?'ضربتين':(n>=3&&n<=10?n+' ضربات':n+' ضربة'));
  const verdict=()=>kicks>=30?'يدك حرير':(kicks>=12?'مش وحش':'لسه بتتدرب');
  const recLine=()=>{if(kicks>prevBest&&kicks>0)return 'أحسن نتيجة ليك: '+pn(kicks);if(prevBest>0)return 'أحسن نتيجة قبل كده: '+pn(prevBest);return 'لسه مفيش نتيجة مسجلة'};
  const shareLine=()=>'طيّرت الكورة '+pn(kicks)+' في تطيير الكورة';
  const bestTxt=()=>best>0?pn(best):'—';

  el.innerHTML=`<div id="kpEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div style="font-size:18px;font-weight:800;color:#ffd54a">وقعت الكورة</div>
      <div id="kpV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="kpL" style="font-size:15px;margin-top:6px"></div>
      <div id="kpRec" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="kpAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">جولة جديدة</button>
        <button id="kpSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div id="kpPlay">
      <div class="panel" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 6px;font-size:12px;padding:7px 6px;white-space:nowrap;text-align:center">
        <span>ضربات <b class="gold" style="font-size:15px" id="kk">0</b></span>
        <span>أفضل <b class="gold" style="font-size:15px" id="kb">—</b></span></div>
      <div class="row" style="margin-top:8px"><canvas id="kpc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#2f7d32;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000055"></canvas></div>
      <div class="panel" style="text-align:center;font-size:13px">دوس في أي حتة والكورة هتطلع لفوق · كل ما تلمسها أكتر كل ما الجاذبية تزيد</div>
    </div>`;
  const card=$('#kpEnd',el),cV=$('#kpV',el),cL=$('#kpL',el),cR=$('#kpRec',el),agB=$('#kpAg',el),shB=$('#kpSh',el);
  const playEl=$('#kpPlay',el),kEl=$('#kk',el),bEl=$('#kb',el);
  const cv=$('#kpc'),g=cv.getContext('2d');
  const bgl=document.createElement('canvas');bgl.width=W;bgl.height=H;
  (()=>{const b=bgl.getContext('2d');
    const sky=b.createLinearGradient(0,0,0,220);sky.addColorStop(0,'#123a63');sky.addColorStop(1,'#3f74a8');
    b.fillStyle=sky;b.fillRect(0,0,W,220);
    for(let i=0;i<60;i++){b.fillStyle='rgba(255,255,255,'+rr(.15,.55).toFixed(2)+')';b.beginPath();b.arc(rr(0,W),rr(0,180),rr(.7,1.8),0,TAU);b.fill()}
    b.fillStyle='#1b2b3f';b.fillRect(0,176,W,128);
    const cols=['#e8e8e8','#f2c14e','#5aa9e6','#e26d5c'];
    for(let r=0;r<4;r++)for(let i=0;i<30;i++){b.fillStyle=cols[(i+r)%4];b.globalAlpha=rr(.4,.85);b.beginPath();b.arc(12+i*22+rr(-5,5),196+r*26,rr(3.5,5.5),0,TAU);b.fill()}
    b.globalAlpha=1;
    b.fillStyle='#101c2b';b.fillRect(0,300,W,6);
    const pitch=b.createLinearGradient(0,284,0,H);pitch.addColorStop(0,'#4e9e46');pitch.addColorStop(1,'#2f7d32');
    b.fillStyle=pitch;b.fillRect(0,284,W,H-284);
    for(let i=0;i<8;i++){b.fillStyle=i%2?'rgba(255,255,255,.05)':'rgba(0,0,0,.05)';b.fillRect(i*W/8,284,W/8,H-284)}
    b.strokeStyle='rgba(255,255,255,.55)';b.lineWidth=5;
    b.beginPath();b.moveTo(0,300);b.lineTo(W,300);b.stroke();
    b.beginPath();b.arc(W/2,300,110,0,Math.PI);b.stroke();
    b.beginPath();b.ellipse(W/2,H-40,190,66,0,0,TAU);b.stroke();
    b.strokeStyle='rgba(255,255,255,.30)';b.lineWidth=3;
    b.beginPath();b.moveTo(60,300);b.lineTo(30,H);b.stroke();
    b.beginPath();b.moveTo(W-60,300);b.lineTo(W-30,H);b.stroke();
  })();
  const pent=(cx,cy,s,rot)=>{g.save();g.translate(cx,cy);g.rotate(rot);g.beginPath();for(let i=0;i<5;i++){const a=i/5*TAU-Math.PI/2;const px=Math.cos(a)*s,py=Math.sin(a)*s;i?g.lineTo(px,py):g.moveTo(px,py)}g.closePath();g.fill();g.restore()};
  const drawBall=(x,y,r,spin)=>{
    const h=Math.max(0,Math.min(1,1-(GY-y)/620));
    g.fillStyle='rgba(0,0,0,'+(0.34*h).toFixed(3)+')';
    g.beginPath();g.ellipse(x,GY-4,r*(0.75+0.55*h),r*0.26*(0.55+0.7*h),0,0,TAU);g.fill();
    g.save();g.translate(x,y);g.rotate(spin);
    const gr=g.createRadialGradient(-r*.35,-r*.4,r*.12,0,0,r);
    gr.addColorStop(0,'#ffffff');gr.addColorStop(.72,'#f2f2f2');gr.addColorStop(1,'#c9c9c9');
    g.fillStyle=gr;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();
    g.save();g.beginPath();g.arc(0,0,r-1,0,TAU);g.clip();
    g.fillStyle='#1c1c1c';pent(0,0,r*.34,0);
    for(let i=0;i<5;i++){const a=i/5*TAU+.62;pent(Math.cos(a)*r*.74,Math.sin(a)*r*.74,r*.21,a)}
    g.restore();
    g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=2;g.beginPath();g.arc(0,0,r-1,0,TAU);g.stroke();
    g.restore();
  };
  const G=()=>Math.min(2700,1500+Math.floor(kicks/10)*90);

  const kick=(x,y)=>{
    if(over)return false;
    if(ball.y>GY-30)return false;
    const now=Date.now();
    if(now-lastKickT<150)return false;
    lastKickT=now;
    ball.vy=-Math.sqrt(2*G()*320);
    ball.vx=Math.max(-280,Math.min(280,(x-ball.x)*1.5+rr(-25,25)));
    kicks++;
    kEl.textContent=kicks;
    if(typeof beep==='function')beep(560,.05);
    shake=Math.max(shake,5);
    for(let i=0;i<10;i++){const a=rr(TAU),v=rr(60,220);parts.push({x:ball.x,y:ball.y+ball.r*.6,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.5+40,l:rr(14,26),c:'#ffffff',s:rr(1.5,3.5)})}
    return true;
  };

  const finish=()=>{
    if(done)return false;
    done=true;over=true;
    const line=recLine();
    const isRec=kicks>prevBest&&kicks>0;
    if(isRec){best=kicks;store.set('kpbest',best)}
    bEl.textContent=bestTxt();
    card.style.display='block';playEl.style.display='none';
    cV.textContent=verdict();
    cL.textContent='وقعت بعد '+pn(kicks);
    cR.textContent=line;
    if(typeof beep==='function')beep(150,.3);
    flash=12;shake=12;
    for(let i=0;i<22;i++){const a=rr(TAU),v=rr(50,260);parts.push({x:ball.x,y:GY-20,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.6,l:rr(16,30),c:'#b8d98a',s:rr(2,4)})}
    if(isRec&&typeof confetti==='function')confetti();
    return true;
  };

  const reset=()=>{
    ball={x:W/2,y:400,vx:0,vy:-700,r:26,spin:0};
    kicks=0;over=false;done=false;parts=[];wind=0;windT=3;shake=0;flash=0;gt=0;last=Date.now();lastKickT=0;
    prevBest=best;
    kEl.textContent='0';bEl.textContent=bestTxt();
    card.style.display='none';playEl.style.display='';
    return true;
  };

  const draw=()=>{
    g.drawImage(bgl,0,0);
    g.save();
    if(shake>.3)g.translate(rr(-shake,shake),rr(-shake,shake));
    const wl=Math.min(1,Math.abs(wind)/70);
    g.strokeStyle='rgba(255,255,255,'+(0.25+0.45*wl).toFixed(2)+')';g.lineWidth=4;g.lineCap='round';
    const wy=130,dir=wind>=0?1:-1,len=26+wl*46;
    g.beginPath();g.moveTo(W/2-dir*len,wy);g.lineTo(W/2+dir*len,wy);g.stroke();
    g.beginPath();g.moveTo(W/2+dir*len,wy);g.lineTo(W/2+dir*(len-12),wy-8);g.moveTo(W/2+dir*len,wy);g.lineTo(W/2+dir*(len-12),wy+8);g.stroke();
    drawBall(ball.x,ball.y,ball.r,ball.spin);
    for(const p of parts){g.globalAlpha=Math.max(0,Math.min(1,p.l/26));g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.s,0,TAU);g.fill()}
    g.globalAlpha=1;
    g.restore();
    if(flash>0){g.fillStyle='rgba(255,90,90,'+Math.min(.32,flash/38).toFixed(3)+')';g.fillRect(0,0,W,H)}
  };

  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    if(!over){
      windT-=dt;
      if(windT<=0){wind=rr(-70,70);windT=rr(2.6,4.4)}
      ball.vy+=G()*dt;
      ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
      ball.vx+=wind*dt*0.9;
      ball.vx*=0.999;
      if(ball.x<ball.r+16){ball.x=ball.r+16;ball.vx=Math.abs(ball.vx)*.72}
      if(ball.x>W-ball.r-16){ball.x=W-ball.r-16;ball.vx=-Math.abs(ball.vx)*.72}
      if(ball.y<ball.r+30){ball.y=ball.r+30;ball.vy=Math.abs(ball.vy)*.55}
      ball.spin+=(ball.vx/ball.r)*dt*1.6+1.6*dt;
      if(ball.y>GY-ball.r){ball.y=GY-ball.r;finish()}
    }
    for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=260*dt;p.l-=dt*45}
    parts=parts.filter(p=>p.l>0);
    shake=Math.max(0,shake-dt*40);flash=Math.max(0,flash-dt*45);
    draw();
  };

  const pt=e=>{const r=cv.getBoundingClientRect(),p=(e.touches&&e.touches[0])?e.touches[0]:e;kick((p.clientX-r.left)*W/r.width,(p.clientY-r.top)*H/r.height);if(e.cancelable)e.preventDefault()};
  listen(cv,'pointerdown',pt,{passive:false});
  listen(cv,'touchstart',pt,{passive:false});

  agB.onclick=()=>reset();
  shB.onclick=()=>{if(typeof shareResult==='function')shareResult('keepy',shareLine())};

  window.__keepy=()=>({
    st:()=>({kicks,over,best,prevBest,done,wind,loopOn,ball:{x:ball.x,y:ball.y,vx:ball.vx,vy:ball.vy,r:ball.r}}),
    kicks:()=>kicks,best:()=>best,prevBest:()=>prevBest,over:()=>over,
    tap:(x,y)=>kick(x,y),render:draw,
    step:n=>{for(let i=0;i<(n||1);i++)step(1/60);return over},
    off:()=>{loopOn=false},run:()=>{loopOn=true;last=Date.now()},
    reset:()=>reset(),again:()=>{agB.click();return true},againBtn:()=>agB,shareBtn:()=>shB,
    setBall:(x,y,vx,vy)=>{ball.x=x;ball.y=y;ball.vx=vx||0;ball.vy=vy||0;return true},
    setKicks:n=>{kicks=n;kEl.textContent=n;return kicks},
    force:()=>{if(!over)finish();return over},
    verdict:()=>verdict(),recLine:()=>recLine(),shareLine:()=>shareLine(),bestTxt:()=>bestTxt(),
    card:()=>card.style.display!=='none',cardText:()=>card.textContent,cardFirst:()=>el.firstElementChild===card,
    hasShare:()=>typeof shareResult==='function',share:()=>{shB.click();return true},
    playShown:()=>playEl.style.display!=='none',
    hud:()=>({k:kEl.textContent,b:bEl.textContent}),
    canvas:()=>cv,wind:()=>wind});
  reset();
  every(16,()=>{const n=Date.now();const dt=Math.min(.05,(n-last)/1000);last=n;step(dt)});
});
