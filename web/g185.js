/* ===== رمي السكاكين ===== */
add('knives','رمي السكاكين','🔪','ألعاب سرعة','دوس عشان ترمي السكينة في الجذع الدوّار، من غير ما تخبط في سكينة تانية',el=>{
  const ok=alive();
  const W=640,H=800,CX=320,CY=300,R=100,TIPY0=700,SP=30,HIT=0.2;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let stage=0,rot=0,t=0,stuck=[],left=0,total=0,fly=null,over=false,score=0,fx=[],pops=[],apples=[],appleN=0,clearT=0,failT=0,dir=1,base=0.02,pop=0;
  let best=Number(store.get('knbest',0))||0,beforeBest=best,justBest=false;
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">مرحلة <b class="gold" id="ns" style="font-size:19px">1</b></span><span style="white-space:nowrap">سكاكين <b id="nl" style="font-size:17px">0</b></span><span style="white-space:nowrap">تفاح <b id="na" style="font-size:17px;color:#ff6b6b">0</b></span><span style="white-space:nowrap">أحسن <b class="gold" id="nb" style="font-size:17px">${best||0}</b></span></div><canvas id="nc2" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div class="panel" id="nm" style="text-align:center;font-size:14px;margin-top:8px">دوس عشان ترمي السكينة، وخلّي بالك من السكاكين اللي في الجذع</div><div id="nkend" class="panel" hidden style="text-align:center;margin-top:8px"><strong style="font-size:19px;color:#ffd54a">السكينة خبطت في سكينة</strong><p id="nksc" style="margin:6px 0 2px;font-weight:700"></p><p id="nkrec" class="muted" style="margin:0 0 10px"></p><div style="display:flex;gap:8px"><button class="btn" id="nkagain" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button><button class="btn alt" id="nkshare" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button></div></div>`;
  const cv=$('#nc2'),g=cv.getContext('2d');
  const hud=()=>{const a=$('#ns');if(a)a.textContent=stage+1;const b=$('#nb');if(b)b.textContent=best||0;const c=$('#nl');if(c)c.textContent=left;const d=$('#na');if(d)d.textContent=appleN};
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1e2b44');gr.addColorStop(1,'#0e1424');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    b.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<8;i++){b.fillRect(i*90+20,0,28,H)}
    b.fillStyle='#2a1f16';b.fillRect(0,780,W,20);
  })();
  const norm=a=>{a%=6.283185;if(a<0)a+=6.283185;return a};
  const dang=(a,b)=>{let d=Math.abs(norm(a)-norm(b));return d>3.141593?6.283185-d:d};
  const relImpact=()=>norm(Math.PI/2-rot);
  const isFree=()=>stuck.every(a=>dang(a,relImpact())>HIT+0.06);
  const setup=()=>{
    appleN=appleN||0;total=Math.min(12,6+Math.floor(stage/2));left=total;
    base=0.016+Math.min(0.02,stage*0.0025);dir=stage%2?-1:1;
    stuck=[];const n=Math.min(5,2+Math.floor(stage/2));let tries=0;
    while(stuck.length<n&&tries++<80){const a=rr(6.283);if(stuck.every(b=>dang(a,b)>0.6))stuck.push(a)}
    apples=[];const na=1+(stage%3===2?1:0);let tr=0;while(apples.length<na&&tr++<60){const a=rr(6.283);if(stuck.every(b=>dang(a,b)>0.5)&&apples.every(b=>dang(a,b)>0.8))apples.push(a)}
    fly=null;clearT=0;failT=0;t=0;hud();
  };
  const knife=(x,y,ang,sc)=>{
    g.save();g.translate(x,y);g.rotate(ang);if(sc)g.scale(sc,sc);
    g.fillStyle='rgba(0,0,0,.25)';g.fillRect(2,-6,92,14);
    const bl=g.createLinearGradient(0,-8,0,8);bl.addColorStop(0,'#f4f7fb');bl.addColorStop(.5,'#b8c2d0');bl.addColorStop(1,'#7c8798');
    g.fillStyle=bl;g.beginPath();g.moveTo(0,0);g.lineTo(18,-9);g.lineTo(52,-9);g.lineTo(52,9);g.lineTo(18,9);g.closePath();g.fill();
    g.fillStyle='#c9a24a';g.fillRect(50,-12,7,24);
    g.fillStyle='#6b3b1c';g.fillRect(57,-8,36,16);g.fillStyle='#4a2610';g.fillRect(57,-8,36,4);
    g.restore();
  };
  const paint=()=>{
    g.drawImage(bg,0,0);
    // log
    if(clearT===0||clearT<8){
      g.save();g.translate(CX,CY);
      const sh=failT>0?Math.sin(failT*2)*4:0;g.translate(sh,0);
      g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.arc(5,8,R+4,0,7);g.fill();
      const lg=g.createRadialGradient(-20,-20,10,0,0,R);lg.addColorStop(0,'#e0a96a');lg.addColorStop(.7,'#b97b3f');lg.addColorStop(1,'#8a5427');
      g.fillStyle=lg;g.beginPath();g.arc(0,0,R,0,7);g.fill();
      g.rotate(rot);
      g.strokeStyle='rgba(90,50,20,.45)';g.lineWidth=3;
      for(const rad of [28,52,76]){g.beginPath();g.arc(0,0,rad,0,7);g.stroke()}
      g.beginPath();g.moveTo(0,0);g.lineTo(R-6,0);g.stroke();
      g.restore();
      g.strokeStyle='#5a3416';g.lineWidth=6;g.beginPath();g.arc(CX,CY,R,0,7);g.stroke();
      for(const a of apples){const w=rot+a,ax=CX+Math.cos(w)*(R+10),ay=CY+Math.sin(w)*(R+10);g.fillStyle='#d62828';g.beginPath();g.arc(ax,ay,15,0,7);g.fill();g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.arc(ax-5,ay-5,4,0,7);g.fill();g.strokeStyle='#3a7d2c';g.lineWidth=4;g.beginPath();g.moveTo(ax,ay-13);g.lineTo(ax+Math.cos(w)*7+4,ay-20);g.stroke()}
      for(const a of stuck){const w=rot+a;knife(CX+Math.cos(w)*(R-22),CY+Math.sin(w)*(R-22),w)}
    }
    // flying
    if(fly)knife(CX,fly.y,-Math.PI/2);
    // waiting knives
    for(let i=0;i<left-(fly?0:0);i++){
      if(i===0&&!fly)knife(CX,TIPY0,-Math.PI/2+0*0,1);
      else if(i>0)knife(60+((i-1)%6)*22,770-Math.floor((i-1)/6)*0,-Math.PI/2,0.38);
    }
    for(const f of fx){g.globalAlpha=Math.min(1,f.t/10);g.fillStyle=f.c;g.fillRect(f.x,f.y,f.s,f.s)}
    g.globalAlpha=1;
    for(const p of pops){g.globalAlpha=Math.min(1,p.t/14);g.fillStyle=p.col;g.font='bold 30px system-ui';g.textAlign='center';g.fillText(p.txt,p.x,p.y);g.globalAlpha=1}
    g.fillStyle='rgba(255,255,255,.9)';g.font='bold 42px system-ui';g.textAlign='center';
    g.fillText(String(score),CX,88);
  };
  const burst=(c)=>{for(let i=0;i<36;i++)fx.push({x:CX+rr(-R,R)*0.6,y:CY+rr(-R,R)*0.6,vx:rr(-8,8),vy:rr(-9,3),t:rr(18,34),s:rr(5,10),c:c[i%c.length]})};
  const scoreLine=()=>`وصلت مرحلة ${stage+1} · رميت ${score} سكينة · تفاح ${appleN}`;
  const cardLine=()=>`وصلت مرحلة ${stage+1} · رميت ${score} سكينة<br>تفاح ${appleN}`;
  const finish=()=>{
    over=true;
    justBest=score>beforeBest;
    if(justBest){best=score;store.set('knbest',best)}
    hud();
    const m=$('#nm');if(m)m.style.display='none';
    const p=$('#nkend');
    if(p){
      p.hidden=false;
      const sc=$('#nksc');if(sc)sc.innerHTML=cardLine();
      const rc=$('#nkrec');if(rc)rc.textContent=justBest?`رقم جديد: ${best} سكينة`:(best?`أحسن نتيجة: ${best} سكينة`:'لسه مفيش نتيجة مسجلة');
    }
    beep(160,.35,'sawtooth');buzz(70);
  };
  const step=()=>{
    fx=fx.filter(f=>{f.x+=f.vx;f.y+=f.vy;f.vy+=0.45;f.t--;return f.t>0});
    for(const p of pops){p.y-=0.9;p.t--}
    pops=pops.filter(p=>p.t>0);
    if(over)return;
    t++;
    if(failT>0){failT++;if(failT>36)finish();return}
    if(clearT>0){clearT++;if(clearT>40){stage++;setup()}return}
    rot+=dir*base*(1+0.55*Math.sin(t/55));
    if(fly){
      fly.y-=SP;
      if(fly.y-0<=CY+R+2){
        const a=relImpact();
        if(stuck.some(b=>dang(b,a)<HIT)){
          fly=null;failT=1;beep(160,.3);buzz(70);burst(['#ccd','#fff']);
          return;
        }
        for(let i=apples.length-1;i>=0;i--){if(dang(apples[i],a)<0.26){apples.splice(i,1);appleN++;pops.push({x:CX,y:CY-R-14,txt:'+1 تفاحة',col:'#ff8f8f',t:34});beep(1000,.08);for(let k=0;k<14;k++)fx.push({x:CX,y:CY+R+8,vx:rr(-6,6),vy:rr(-8,-1),t:22,s:6,c:k%2?'#d62828':'#ff8f8f'})}}
        stuck.push(a);fly=null;left--;score++;pop=6;beep(300,.05);hud();
        for(let i=0;i<6;i++)fx.push({x:CX,y:CY+R,vx:rr(-3,3),vy:rr(-4,0),t:12,s:5,c:'#f6d38a'});
        if(left<=0){clearT=1;beep(700,.15);burst(['#e0a96a','#b97b3f','#ffd23a']);const m=$('#nm');if(m)m.textContent='برافو! المرحلة الجاية...'}
      }
    }
  };
  const reset=()=>{
    stage=0;score=0;appleN=0;fx=[];over=false;fly=null;clearT=0;failT=0;t=0;rot=0;pop=0;
    beforeBest=Number(store.get('knbest',0))||0;best=beforeBest;justBest=false;
    const p=$('#nkend');if(p)p.hidden=true;
    const m=$('#nm');if(m){m.style.display='';m.textContent='دوس عشان ترمي السكينة، وخلّي بالك من السكاكين اللي في الجذع'}
    setup();paint();
  };
  const tap=()=>{
    if(over||failT>0||clearT>0||fly||left<=0)return;
    fly={y:TIPY0};beep(520,.03);
  };
  cv.addEventListener('pointerdown',e=>{tap();if(e&&e.preventDefault)e.preventDefault()});
  listen($('#nkagain'),'click',reset);
  listen($('#nkshare'),'click',()=>{if(over)shareResult('knives','لعبة رمي السكاكين · '+scoreLine())});
  let loopOn=true;
  window.__kn=()=>({score:()=>score,stage:()=>stage,over:()=>over,left:()=>left,rot:()=>rot,free:()=>isFree(),fail:()=>failT,clear:()=>clearT,best:()=>best,before:()=>beforeBest,reset:()=>reset(),
    card:()=>{const p=$('#nkend');return p&&!p.hidden?p.textContent:''},kill:()=>{failT=1},stuck:()=>stuck.slice(),
    tap:()=>tap(),step:n=>{for(let i=0;i<n;i++)step();paint()},
    setStuck:a=>{stuck=a.slice()},apples:()=>apples.slice(),appleN:()=>appleN,setApples:a=>{apples=a.slice()},rel:()=>relImpact(),flying:()=>!!fly,
    pilot:n=>{for(let i=0;i<n&&!over&&failT===0;i++){
      if(!fly&&clearT===0&&left>0){
        // free for the next 12 frames (flight time): predict by trying a few steps' worth of rotation
        if(isFree()){const save=rot;let ok=true;for(let k=1;k<=12;k++){const tt=t+k;const r2=save+dir*base*(1+0.55*Math.sin(tt/55))*k;const a=norm(Math.PI/2-r2);if(!stuck.every(b=>dang(b,a)>HIT+0.04))ok=false}if(ok)tap()}
      }
      step()}paint()},
    render:()=>paint(),off:()=>{loopOn=false}});
  reset();
  every(16,()=>{if(!loopOn)return;step();paint()});
});
