/* ===== الإبرة الذهبية ===== */
add('needle','الإبرة الذهبية','🎡','ألعاب سرعة','الإبرة بتلف حوالين الدايرة. دوس لما تعدي على المنطقة الخضراء. كل نجاح بيصغّر المنطقة ويسرّع الإبرة. 3 غلطات وخلاص',el=>{
  const S=520,CX=S/2,CY=S/2,R=190;
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const norm=a=>((a%360)+360)%360;
  const inArc=(ang,c,w)=>{let d=Math.abs(norm(ang)-norm(c));if(d>180)d=360-d;return d<=w/2};
  let best=store.get('ndbest',0)||0,prevBest=best;
  let ang=0,dir=1,speed=150,w=70,c=rr(360),sc=0,lives=3,over=false,last=Date.now(),fl=0,bad=0,shake=0,pops=[],trail=[],pulse=0,loopOn=true;

  const verdict=()=>sc>=20?'عين صقر':(sc>=8?'مش وحش':'محتاج تدريب');
  const recLine=()=>{if(sc>prevBest&&sc>0)return 'أحسن نتيجة ليك: '+sc+' نقطة';if(prevBest>0)return 'أحسن نتيجة قبل كده: '+prevBest+' نقطة';return 'لسه مفيش نتيجة مسجلة'};
  const shareLine=()=>'جمعت '+sc+' نقطة في الإبرة الذهبية؟';
  const bestTxt=()=>best>0?String(best):'—';

  el.innerHTML=`<div id="ndEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div style="font-size:18px;font-weight:800;color:#ffd54a">خلصت اللعبة</div>
      <div id="ndV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="ndL" style="font-size:15px;margin-top:6px"></div>
      <div id="ndRec" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="ndAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">جولة جديدة</button>
        <button id="ndSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div id="ndPlay">
      <div class="panel row" style="justify-content:space-around;font-size:13px">
        <span style="white-space:nowrap">نقاط <b class="good big" id="ns">0</b></span>
        <span style="white-space:nowrap">أرواح <b class="bad big" id="nl">3</b></span>
        <span style="white-space:nowrap">الأفضل <b class="gold big" id="nb">—</b></span></div>
      <canvas id="nc" width="${S}" height="${S}" style="width:100%;max-width:340px;display:block;margin:8px auto 0;touch-action:none;cursor:pointer;border-radius:22px;box-shadow:0 10px 26px #00000066"></canvas>
      <div class="panel" id="nm" style="text-align:center;min-height:22px;margin-top:8px">دوس على الدايرة لما الإبرة تعدي على الأخضر</div>
    </div>`;
  const card=$('#ndEnd',el),cV=$('#ndV',el),cL=$('#ndL',el),cR=$('#ndRec',el),agB=$('#ndAg',el),shB=$('#ndSh',el);
  const playEl=$('#ndPlay',el),cv=$('#nc',el),g=cv.getContext('2d');
  const sEl=$('#ns',el),lEl=$('#nl',el),bEl=$('#nb',el),mEl=$('#nm',el);
  if(typeof shareResult!=='function')shB.style.display='none';
  agB.onclick=()=>{reset()};
  shB.onclick=()=>{try{shareResult('needle',shareLine())}catch(e){}};

  /* ---- cached vault face ---- */
  const bg=document.createElement('canvas');bg.width=S;bg.height=S;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createRadialGradient(CX,CY-40,40,CX,CY,S*0.75);
    gr.addColorStop(0,'#2d1f5e');gr.addColorStop(1,'#0d0820');
    b.fillStyle=gr;b.fillRect(0,0,S,S);
    const bz=b.createLinearGradient(0,0,S,S);
    bz.addColorStop(0,'#d9dde6');bz.addColorStop(.5,'#6f7685');bz.addColorStop(1,'#c8ccd6');
    b.fillStyle=bz;b.beginPath();b.arc(CX,CY,R+44,0,7);b.fill();
    const bz2=b.createLinearGradient(S,0,0,S);
    bz2.addColorStop(0,'#4a4f5c');bz2.addColorStop(1,'#a9aebb');
    b.fillStyle=bz2;b.beginPath();b.arc(CX,CY,R+36,0,7);b.fill();
    const fg=b.createRadialGradient(CX-30,CY-40,10,CX,CY,R+30);
    fg.addColorStop(0,'#3b2a7a');fg.addColorStop(1,'#150d33');
    b.fillStyle=fg;b.beginPath();b.arc(CX,CY,R+28,0,7);b.fill();
    for(let i=0;i<72;i++){
      const a=i*5*Math.PI/180,big=i%6===0,r1=R+26,r2=R+(big?10:17);
      b.strokeStyle=big?'rgba(255,215,120,.85)':'rgba(190,180,230,.45)';b.lineWidth=big?3:1.5;
      b.beginPath();b.moveTo(CX+Math.cos(a)*r1,CY+Math.sin(a)*r1);b.lineTo(CX+Math.cos(a)*r2,CY+Math.sin(a)*r2);b.stroke();
    }
    b.strokeStyle='rgba(0,0,0,.55)';b.lineWidth=30;b.beginPath();b.arc(CX,CY,R-18,0,7);b.stroke();
    b.strokeStyle='#463a86';b.lineWidth=22;b.beginPath();b.arc(CX,CY,R-18,0,7);b.stroke();
    b.strokeStyle='rgba(255,255,255,.12)';b.lineWidth=2;b.beginPath();b.arc(CX,CY,R-28,0,7);b.stroke();
    const ig=b.createRadialGradient(CX-20,CY-25,6,CX,CY,R-48);
    ig.addColorStop(0,'#2a1f55');ig.addColorStop(1,'#120a2c');
    b.fillStyle=ig;b.beginPath();b.arc(CX,CY,R-48,0,7);b.fill();
    b.strokeStyle='rgba(255,215,120,.25)';b.lineWidth=2;b.beginPath();b.arc(CX,CY,R-48,0,7);b.stroke();
  })();
  const arc=(r,a0,a1,col,lw,glow)=>{
    g.save();g.strokeStyle=col;g.lineWidth=lw;g.lineCap='round';
    if(glow){g.shadowColor=glow;g.shadowBlur=18}
    g.beginPath();g.arc(CX,CY,r,(a0-90)*Math.PI/180,(a1-90)*Math.PI/180);g.stroke();g.restore();
  };
  const draw=()=>{
    g.save();
    if(shake>0)g.translate(rr(-shake,shake)*0.6,rr(-shake,shake)*0.6);
    g.drawImage(bg,0,0);
    const TR=R-18;
    const col=fl>0?'#ffe27a':bad>0?'#ff5a5a':'#4cd964';
    arc(TR,c-w/2,c+w/2,col,22,col);
    arc(TR,c-w/2,c+w/2,'rgba(255,255,255,.35)',6,null);
    for(let i=0;i<trail.length;i++){
      const t=trail[i];
      g.globalAlpha=(i+1)/trail.length*0.5;
      arc(TR,t-3,t+3,'#ffd35a',22,null);
    }
    g.globalAlpha=1;
    const a=(ang-90)*Math.PI/180;
    g.save();g.translate(CX,CY);g.rotate(a);
    g.shadowColor='rgba(255,210,90,.9)';g.shadowBlur=14;
    const ng=g.createLinearGradient(0,-4,0,4);
    ng.addColorStop(0,'#fff4c4');ng.addColorStop(1,'#e0a92a');
    g.fillStyle=ng;
    g.beginPath();g.moveTo(-18,-5);g.lineTo(R-6,-3);g.lineTo(R+12,0);g.lineTo(R-6,3);g.lineTo(-18,5);g.closePath();g.fill();
    g.shadowBlur=0;
    g.fillStyle='#fff';g.beginPath();g.arc(TR,0,9,0,7);g.fill();
    g.fillStyle='#e0a92a';g.beginPath();g.arc(TR,0,5,0,7);g.fill();
    g.restore();
    const hg=g.createRadialGradient(CX-6,CY-8,2,CX,CY,26);
    hg.addColorStop(0,'#fff6d0');hg.addColorStop(.5,'#e0a92a');hg.addColorStop(1,'#8a5a10');
    g.fillStyle=hg;g.beginPath();g.arc(CX,CY,22+pulse*4,0,7);g.fill();
    g.strokeStyle='rgba(60,30,0,.5)';g.lineWidth=2;g.beginPath();g.arc(CX,CY,22+pulse*4,0,7);g.stroke();
    g.fillStyle='rgba(255,255,255,.14)';g.font='bold 120px system-ui';g.textAlign='center';g.textBaseline='middle';
    g.fillText(String(sc),CX,CY+4);
    g.textBaseline='alphabetic';
    for(let i=0;i<3;i++){
      g.fillStyle=i<lives?'#ff5a7a':'rgba(255,255,255,.14)';
      g.beginPath();g.arc(CX-26+i*26,CY+78,8,0,7);g.fill();
    }
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.t/12);g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill();
    }
    g.globalAlpha=1;
    g.restore();
  };
  const hud=()=>{
    sEl.textContent=sc;lEl.textContent=lives;bEl.textContent=bestTxt();
  };
  const burst=(x,y,col)=>{for(let i=0;i<16;i++){const a=rr(Math.PI*2),s=rr(2,6);pops.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:rr(14,26),r:rr(2,5),c:col})}};

  const showCard=()=>{
    cV.textContent=verdict();
    cL.textContent='جمعت '+sc+' نقطة';
    cR.textContent=recLine();
    bEl.textContent=bestTxt();
    card.style.display='block';
    playEl.style.display='none';
  };

  const end=()=>{
    if(over)return false;
    over=true;
    if(sc>prevBest&&sc>0){best=sc;store.set('ndbest',best)}
    showCard();
    return true;
  };

  const reset=()=>{
    ang=0;dir=1;speed=150;w=70;c=rr(360);sc=0;lives=3;over=false;fl=0;bad=0;shake=0;pops=[];trail=[];pulse=0;last=Date.now();
    prevBest=store.get('ndbest',0)||0;best=prevBest;
    if(mEl)mEl.textContent='دوس على الدايرة لما الإبرة تعدي على الأخضر';
    card.style.display='none';playEl.style.display='block';
    hud();draw();
    return true;
  };

  const hit=()=>{
    if(over)return false;
    const px=CX+Math.cos((ang-90)*Math.PI/180)*(R-18),py=CY+Math.sin((ang-90)*Math.PI/180)*(R-18);
    if(inArc(ang,c,w)){
      sc++;fl=8;pulse=1;beep(800+Math.min(400,sc*14),.05);
      burst(px,py,'#ffe27a');
      w=Math.max(14,w-4);speed=Math.min(420,speed+12);
      dir=Math.random()<.35?-dir:dir;
      let n;do{n=rr(360)}while(inArc(n,ang,60));c=n;
      if(mEl)mEl.innerHTML='<b class="good">ممتاز</b>';
    }else{
      lives--;bad=10;shake=10;beep(180,.15);burst(px,py,'#ff5a5a');
      if(mEl)mEl.innerHTML='<b class="bad">غلط</b>';
    }
    hud();
    if(lives<=0)end();
    return true;
  };
  cv.addEventListener('pointerdown',e=>{if(e.preventDefault)e.preventDefault();hit()});
  const step=dt=>{
    if(fl>0)fl--;if(bad>0)bad--;if(shake>0)shake--;if(pulse>0)pulse=Math.max(0,pulse-0.1);
    pops=pops.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=0.15;p.t--;return p.t>0});
    if(over){draw();return}
    ang=norm(ang+dir*speed*dt);
    trail.push(ang);if(trail.length>7)trail.shift();
    draw();
  };
  every(16,()=>{if(!loopOn)return;const n=Date.now();step(Math.min(.05,(n-last)/1000));last=n});

  window.__needle=()=>({
    ang:ang,c:c,w:w,sc:sc,lives:lives,over:over,speed:speed,best:best,prevBest:prevBest,
    verdict:verdict(),recLine:recLine(),shareLine:shareLine(),bestTxt:bestTxt(),
    cardText:card.textContent.replace(/\s+/g,' ').trim(),
    cardFirst:!!(el.firstElementChild&&el.firstElementChild.id==='ndEnd'),
    card:card.style.display!=='none',
    playShown:playEl.style.display!=='none',
    hasShare:typeof shareResult==='function',
    hud:()=>({s:sEl.textContent,l:lEl.textContent,b:bEl.textContent}),
    canvas:()=>cv,
    inArc:inArc,
    hit:()=>hit(),
    step:dt=>{step(dt||.016);return true},
    setAng:a=>{ang=norm(a);trail=[];return true},
    setC:x=>{c=x;return true},
    setW:x=>{w=x;return true},
    setSc:x=>{sc=x;hud();return true},
    setLives:x=>{lives=x;hud();return true},
    end:()=>end(),
    again:()=>reset(),
    share:()=>{try{shareResult('needle',shareLine())}catch(e){return false}return true},
    off:()=>{loopOn=false;return true},
    render:()=>{draw();return true},
    againBtn:agB,shareBtn:shB,cardEl:card
  });

  reset();
});
