/* ===== مدار ===== */
add('orbit','مدار','🪐','ألعاب سرعة','دوس عشان تنقل الكوكب بين المدارين وتفادى العوائق وتجمع النجوم',el=>{
  const W=640,H=800,CX=320,CY=400,R1=108,R2=198;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  let strk=0,maxStrk=0,a=-1.5708,ring=0,rad=R1,spd=0.026,obs=[],stars=[],score=0,star=0,over=false,fx=[],trail=[],started=false,nextA=0,tk=0,flash=0,paused=false,loopOn=true;
  let prevBest=store.get('orbbest',0)||0,best=prevBest;

  el.innerHTML=`<div id="orEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div style="font-size:18px;font-weight:800;color:#ffd54a">الكوكب اتخبط</div>
      <div id="orV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="orL" style="font-size:15px;margin-top:6px"></div>
      <div id="orR" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="orAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">جولة جديدة</button>
        <button id="orSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">نتيجة <b class="gold" id="os" style="font-size:19px">0</b></span><span style="white-space:nowrap">نجوم <b id="ot" style="font-size:17px">0</b></span><span style="white-space:nowrap">أحسن <b class="gold" id="ob" style="font-size:17px">—</b></span></div>
  <canvas id="oc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas>
  <div class="panel" id="om" style="text-align:center;font-size:14px;margin-top:8px">دوس على الشاشة عشان تنقل بين المدار الداخلي والخارجي</div>`;
  const cv=$('#oc',el),g=cv.getContext('2d');
  const card=$('#orEnd',el),cV=$('#orV',el),cL=$('#orL',el),cR=$('#orR',el),agB=$('#orAg',el),shB=$('#orSh',el),msgEl=$('#om',el);
  const bestTxt=()=>best>0?String(best):'—';
  const isBestNow=()=>score>prevBest&&score>0;
  const verdict=()=>score>=70?'مدار جامد':score>=25?'مش وحش':'محتاج تدريب';
  const recLine=()=>isBestNow()?'أحسن نتيجة ليك':(prevBest>0?'أحسن نتيجة قبل كده: '+prevBest+' نقطة':'لسه مفيش نتيجة مسجلة');
  const shareLine=()=>'جبت '+score+' نقطة وجمعت '+star+' نجمة في لعبة مدار';
  const hud=()=>{const x=$('#os',el);if(x)x.textContent=score;const y=$('#ot',el);if(y)y.textContent=star;const z=$('#ob',el);if(z)z.textContent=bestTxt()};
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createRadialGradient(CX,CY,20,CX,CY,520);gr.addColorStop(0,'#2a1f5e');gr.addColorStop(1,'#07061a');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    for(let i=0;i<110;i++){b.fillStyle='rgba(255,255,255,'+(0.2+Math.random()*0.6)+')';const s=Math.random()*2+0.6;b.fillRect(Math.random()*W,Math.random()*H,s,s)}
    for(const r of [R1,R2]){b.strokeStyle='rgba(140,170,255,.35)';b.lineWidth=3;b.setLineDash([10,10]);b.beginPath();b.arc(CX,CY,r,0,6.2832);b.stroke()}
    b.setLineDash([]);
    const sg=b.createRadialGradient(CX-10,CY-10,4,CX,CY,50);sg.addColorStop(0,'#fff4a8');sg.addColorStop(1,'#ff9a1f');
    b.fillStyle=sg;b.beginPath();b.arc(CX,CY,46,0,6.2832);b.fill();
  })();
  const pos=(ang,r)=>[CX+Math.cos(ang)*r,CY+Math.sin(ang)*r];
  const spawn=()=>{
    while(nextA<a+3.4){
      const r=Math.random()<0.5?0:1,k=Math.random();
      if(k<0.62){obs.push({a:nextA,r,w:0.17+Math.min(0.12,score*0.002),rot:rr(6)})}
      else stars.push({a:nextA,r:r,t:0});
      nextA+=rr(0.42,0.7)-Math.min(0.12,score*0.003);
    }
  };
  const diff=(x,y)=>{let d=(x-y)%6.2832;if(d>3.1416)d-=6.2832;if(d<-3.1416)d+=6.2832;return d};
  const init=()=>{a=-1.5708;ring=0;rad=R1;spd=0.026;obs=[];stars=[];score=0;star=0;over=false;fx=[];trail=[];started=false;strk=0;maxStrk=0;nextA=a+1.3;tk=0;flash=0;spawn();hud()};
  const rock=(x,y,s,rot)=>{
    g.save();g.translate(x,y);g.rotate(rot);
    g.fillStyle='#8a7d92';g.strokeStyle='#4d4358';g.lineWidth=3;
    g.beginPath();for(let i=0;i<8;i++){const rd=s*(i%2?0.78:1.05);g.lineTo(Math.cos(i*0.7854)*rd,Math.sin(i*0.7854)*rd)}g.closePath();g.fill();g.stroke();
    g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.arc(s*0.25,s*0.2,s*0.22,0,6.2832);g.fill();
    g.restore();
  };
  const starShape=(x,y,s,rot)=>{
    g.save();g.translate(x,y);g.rotate(rot);g.fillStyle='#ffd23a';g.strokeStyle='#b8860b';g.lineWidth=2;
    g.beginPath();for(let i=0;i<10;i++){const rd=i%2?s*0.45:s;const an=i*0.6283-1.5708;g.lineTo(Math.cos(an)*rd,Math.sin(an)*rd)}g.closePath();g.fill();g.stroke();g.restore();
  };
  const paint=()=>{
    g.drawImage(bg,0,0);
    for(const o of obs){const [x,y]=pos(o.a,o.r?R2:R1);rock(x,y,26,o.rot+tk*0.02)}
    for(const s of stars){if(s.t)continue;const [x,y]=pos(s.a,s.r?R2:R1);starShape(x,y,20+Math.sin(tk*0.15)*2,tk*0.04)}
    for(let i=0;i<trail.length;i++){const p=trail[i];g.globalAlpha=i/trail.length*0.5;g.fillStyle='#7fd8ff';g.beginPath();g.arc(p[0],p[1],14*i/trail.length+2,0,6.2832);g.fill()}
    g.globalAlpha=1;
    const [px,py]=pos(a,rad);
    if(!over){
      const pg=g.createRadialGradient(px-5,py-5,2,px,py,20);pg.addColorStop(0,'#c6f1ff');pg.addColorStop(1,'#2a8cff');
      g.fillStyle=pg;g.beginPath();g.arc(px,py,19,0,6.2832);g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke();
    }
    for(const f of fx){g.globalAlpha=Math.min(1,f.t/10);g.fillStyle=f.c;g.fillRect(f.x,f.y,6,6)}
    g.globalAlpha=1;
    if(flash>0){g.fillStyle='rgba(255,60,60,'+(flash/20*0.5)+')';g.fillRect(0,0,W,H)}
    if(over){g.save();g.globalAlpha=.45;g.fillStyle='#05040f';g.fillRect(0,0,W,H);g.restore()}
    g.fillStyle='rgba(255,255,255,.9)';g.font='bold 64px system-ui';g.textAlign='center';g.fillText(String(score),CX,CY+22);
    if(strk>1){g.fillStyle='#ffd23a';g.font='bold 30px system-ui';g.fillText('x'+strk,CX,CY+66)}
  };
  const finish=()=>{
    if(over)return false;
    over=true;flash=20;
    const line=recLine();
    if(isBestNow()){best=score;store.set('orbbest',best)}
    card.style.display='block';msgEl.style.display='none';
    cV.textContent=verdict();
    cL.textContent='نتيجتك '+score+' — نجوم '+star+' — أطول سلسلة '+maxStrk;
    cR.textContent=line;
    hud();beep(160,.3);buzz(80);
    paint();
    return true;
  };
  const step=()=>{
    tk++;
    fx=fx.filter(f=>{f.x+=f.vx;f.y+=f.vy;f.vy+=0.3;f.t--;return f.t>0});
    if(flash>0)flash--;
    if(over)return;
    if(!started)return;
    a+=spd;spd=Math.min(0.056,spd+0.000012);
    const tr=ring?R2:R1;rad+=(tr-rad)*0.28;
    const [px,py]=pos(a,rad);
    trail.push([px,py]);if(trail.length>14)trail.shift();
    spawn();
    for(const o of obs){
      if(Math.abs(diff(o.a,a))<0.07){const [ox,oy]=pos(o.a,o.r?R2:R1);if(Math.hypot(ox-px,oy-py)<38){finish();return}}
    }
    for(const s of stars){
      if(s.t)continue;
      if(Math.abs(diff(s.a,a))<0.1){const [sx,sy]=pos(s.a,s.r?R2:R1);if(Math.hypot(sx-px,sy-py)<36){s.t=1;star++;strk++;if(strk>maxStrk)maxStrk=strk;score+=3+Math.min(5,strk-1);hud();beep(1000,.05);for(let i=0;i<8;i++)fx.push({x:sx,y:sy,vx:rr(-3,3),vy:rr(-4,0),t:16,c:'#ffd23a'})}}
    }
    obs=obs.filter(o=>o.a>a-1);for(const s of stars){if(!s.t&&s.a<a-0.2&&!s.m){s.m=1;strk=0}}stars=stars.filter(s=>s.a>a-1);
    if(Math.floor(tk/30)!==Math.floor((tk-1)/30)){score++;hud()}
  };
  const tap=()=>{if(over)return;started=true;ring=1-ring;beep(520,.03)};
  const reset=()=>{
    prevBest=store.get('orbbest',0)||0;best=prevBest;
    card.style.display='none';msgEl.style.display='';
    init();paint();
    return true;
  };
  cv.addEventListener('pointerdown',e=>{tap();if(e&&e.preventDefault)e.preventDefault()});
  agB.onclick=()=>reset();
  shB.onclick=()=>{if(typeof shareResult==='function')shareResult('orbit',shareLine())};
  window.__orb=()=>({score:()=>score,star:()=>star,over:()=>over,ring:()=>ring,a:()=>a,started:()=>started,strk:()=>strk,maxStrk:()=>maxStrk,
    best:()=>best,prevBest:()=>prevBest,verdict:()=>verdict(),recLine:()=>recLine(),shareLine:()=>shareLine(),
    card:()=>card.style.display!=='none',cardText:()=>card.textContent,cardFirst:()=>el.firstElementChild===card,
    hasShare:()=>typeof shareResult==='function',share:()=>{shB.click();return true},again:()=>{agB.click();return true},
    restartBtn:()=>agB,msgShown:()=>msgEl.style.display!=='none',
    hud:()=>({s:$('#os',el).textContent,t:$('#ot',el).textContent,b:$('#ob',el).textContent}),
    setScore:v=>{score=v;hud();return score},setStar:v=>{star=v;hud();return star},setStrk:v=>{strk=v;maxStrk=v;return strk},
    pause:b=>{paused=!!b;return paused},
    step:n=>{for(let i=0;i<n;i++)step();paint()},
    pilot:n=>{for(let i=0;i<n&&!over;i++){
      started=true;
      let danger=[0,0];
      for(const o of obs){const d=diff(o.a,a);if(d>0&&d<0.6)danger[o.r]=1}
      const want=danger[ring]&&!danger[1-ring]?1-ring:ring;
      if(want!==ring)tap();
      step()}paint()},
    crash:()=>{started=true;ring=0;rad=R1;obs.push({a:a+spd,r:0,w:.2,rot:0});step();return over},
    finish:()=>finish(),reset:()=>reset(),render:()=>paint(),off:()=>{loopOn=false},
    canvas:()=>cv,clientOf:(x,y)=>{const r=cv.getBoundingClientRect();return {x:r.left+x*r.width/W,y:r.top+y*r.height/H}}});
  init();paint();
  every(16,()=>{if(!loopOn||paused)return;step();paint()});
});
