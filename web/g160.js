/* ===== لعبة السهام ===== */
add('darts','لعبة السهام','🎯','ألعاب سرعة','وقّف التصويب على الهدف',el=>{
  const W=320,H=340,CX=160,CY=158,R=132,SECT=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  const DARTS=15;
  let best=store.get('dartsbest',0)||0,prevBest=best;
  let idx=1,score=0,phase='x',px=30,py=30,dirx=1,diry=1,aimX=160,aimY=152,fly=null,marks=[],pops=[],parts=[],over=false;

  const verdict=()=>score>=300?'قناص':(score>=150?'مش وحش':'محتاج تدريب');
  const recLine=()=>{if(score>prevBest&&score>0)return 'أحسن نتيجة ليك: '+score+' نقطة';if(prevBest>0)return 'أحسن نتيجة قبل كده: '+prevBest+' نقطة';return 'لسه مفيش نتيجة مسجلة'};
  const shareLine=()=>'جبت '+score+' نقطة في لعبة السهام؟';
  const bestTxt=()=>best>0?String(best):'—';

  el.innerHTML=`<div id="dtEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div style="font-size:18px;font-weight:800;color:#ffd54a">خلصت اللعبة</div>
      <div id="dtV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="dtL" style="font-size:15px;margin-top:6px"></div>
      <div id="dtRec" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="dtAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">جولة جديدة</button>
        <button id="dtSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div id="dtPlay">
      <div class="panel row" style="justify-content:space-around;font-size:13px">
        <span>السهم <b class="gold big" id="dn">1</b>/15</span>
        <span>النقاط <b class="gold big" id="ds">0</b></span>
        <span>الأفضل <b class="gold" id="db">—</b></span></div>
      <div class="row"><canvas id="cv" width="${W}" height="${H}" style="width:100%;max-width:330px;display:block;margin:8px auto 0;border-radius:16px;touch-action:none;box-shadow:0 8px 22px #00000066"></canvas></div>
      <p class="muted" style="text-align:center" id="dm">دوس عشان توقف الأفقي، وبعدين الرأسي</p>
      <div class="row" style="justify-content:center"><button class="btn sm alt" id="nw">من الأول</button></div>
    </div>`;
  const card=$('#dtEnd',el),cV=$('#dtV',el),cL=$('#dtL',el),cR=$('#dtRec',el),agB=$('#dtAg',el),shB=$('#dtSh',el);
  const playEl=$('#dtPlay',el),cv=$('#cv',el),g=cv.getContext('2d');
  const nEl=$('#dn',el),sEl=$('#ds',el),bEl=$('#db',el),mEl=$('#dm',el);
  if(typeof shareResult!=='function')shB.style.display='none';
  agB.onclick=()=>{reset()};
  shB.onclick=()=>{try{shareResult('darts',shareLine())}catch(e){}};

  const mk=document.createElement('canvas');mk.width=W;mk.height=H;const b=mk.getContext('2d');
  const wedge=(ctx,r0,r1,a0,a1,col)=>{ctx.beginPath();ctx.arc(CX,CY,r1,a0,a1);ctx.arc(CX,CY,r0,a1,a0,true);ctx.closePath();ctx.fillStyle=col;ctx.fill()};
  const buildBoard=()=>{
    b.clearRect(0,0,W,H);
    const bg=b.createRadialGradient(CX,CY,10,CX,CY,R+22);
    bg.addColorStop(0,'#2a1d16');bg.addColorStop(1,'#100a07');
    b.fillStyle=bg;b.fillRect(0,0,W,H);
    b.save();b.shadowColor='#000';b.shadowBlur=22;
    b.fillStyle='#111';b.beginPath();b.arc(CX,CY,R+6,0,7);b.fill();b.restore();
    b.fillStyle='#1b120c';b.beginPath();b.arc(CX,CY,R+4,0,7);b.fill();
    for(let i=0;i<20;i++){
      const a0=-Math.PI/2+(i-.5)*Math.PI/10,a1=-Math.PI/2+(i+.5)*Math.PI/10,dark=i%2===0;
      wedge(b,0,R,a0,a1,dark?'#221a14':'#f0e2c4');
      wedge(b,R*0.657,R*0.743,a0,a1,dark?'#c62828':'#2e7d32');
      wedge(b,R*0.914,R,a0,a1,dark?'#c62828':'#2e7d32');
    }
    b.strokeStyle='#b9b2a3';b.lineWidth=1.1;
    for(let i=0;i<20;i++){const a=-Math.PI/2+(i-.5)*Math.PI/10;b.beginPath();b.moveTo(CX+Math.cos(a)*16,CY+Math.sin(a)*16);b.lineTo(CX+Math.cos(a)*R,CY+Math.sin(a)*R);b.stroke()}
    [16,R*0.657,R*0.743,R*0.914,R].forEach(r=>{b.beginPath();b.arc(CX,CY,r,0,7);b.stroke()});
    b.fillStyle='#2e7d32';b.beginPath();b.arc(CX,CY,16,0,7);b.fill();b.stroke();
    b.fillStyle='#c62828';b.beginPath();b.arc(CX,CY,6,0,7);b.fill();b.stroke();
    b.font='bold 11px sans-serif';b.textAlign='center';b.textBaseline='middle';
    for(let i=0;i<20;i++){
      const a=-Math.PI/2+i*Math.PI/10,nx=CX+Math.cos(a)*(R+15),ny=CY+Math.sin(a)*(R+15);
      b.fillStyle='#f5e9d0';b.beginPath();b.arc(nx,ny,8.5,0,7);b.fill();
      b.fillStyle='#1b120c';b.fillText(SECT[i],nx,ny+.5);
    }
    const gl=b.createRadialGradient(CX-40,CY-50,20,CX,CY,R+10);
    gl.addColorStop(0,'#ffffff22');gl.addColorStop(.5,'#ffffff08');gl.addColorStop(1,'#00000000');
    b.fillStyle=gl;b.beginPath();b.arc(CX,CY,R+4,0,7);b.fill();
  };
  buildBoard();

  const msg=t=>{mEl.textContent=t};
  const hit=(x,y)=>{const dx=x-CX,dy=y-CY,r=Math.hypot(dx,dy);
    if(r<=6)return 50;if(r<=16)return 25;if(r>R)return 0;
    let a=Math.atan2(dy,dx)+Math.PI/2;if(a<0)a+=Math.PI*2;
    const si=Math.floor((a+Math.PI/20)/(Math.PI/10))%20;
    let base=SECT[si],mult=1;
    if(r>=R*0.657&&r<=R*0.743)mult=3;else if(r>=R*0.914)mult=2;
    return base*mult};
  const throwIt=()=>{phase='fly';fly={x:CX,y:H-14,t:0,sx:CX,sy:H-14};beep(700,.06)};

  const showCard=()=>{
    cV.textContent=verdict();
    cL.textContent='مجموعك '+score+' من 15 سهم';
    cR.textContent=recLine();
    bEl.textContent=bestTxt();
    card.style.display='block';
    playEl.style.display='none';
  };

  const settle=()=>{const s=hit(aimX,aimY);score+=s;marks.push({x:aimX,y:aimY,s});if(marks.length>9)marks.shift();
    pops.push({x:aimX,y:aimY-14,txt:s?String(s):'0',l:34,col:s>=50?'#ffd54a':s?'#fff':'#ff8a80'});
    if(s>=40){for(let i=0;i<14;i++){const a2=Math.random()*6.28,sp=1+Math.random()*3;parts.push({x:aimX,y:aimY,vx:Math.cos(a2)*sp,vy:Math.sin(a2)*sp,l:22,l0:22,c:'#ffd54a'})}beep(1100,.12)}
    else beep(s?600:180,.08);
    sEl.textContent=score;
    idx++;
    if(idx>DARTS){
      over=true;phase='done';
      if(score>prevBest&&score>0){best=score;store.set('dartsbest',best)}
      bEl.textContent=bestTxt();
      showCard();
      if(score>=300)confetti();
    }else{phase='x';px=30;py=30;dirx=1;diry=1;nEl.textContent=idx;msg('دوس عشان توقف الأفقي')}};
  const tap=()=>{if(over)return false;
    if(phase==='x'){aimX=px;phase='y';beep(800,.05);msg('دلوقتي وقّف الرأسي')}
    else if(phase==='y'){aimY=py;throwIt();msg('...')}
    return true};
  listen(cv,'pointerdown',e=>{e.preventDefault();tap()});
  listen($('#nw',el),'click',()=>reset());

  const reset=()=>{
    idx=1;score=0;phase='x';px=30;py=30;dirx=1;diry=1;aimX=160;aimY=152;fly=null;marks=[];pops=[];parts=[];over=false;
    prevBest=store.get('dartsbest',0)||0;best=prevBest;
    nEl.textContent='1';sEl.textContent='0';bEl.textContent=bestTxt();
    card.style.display='none';playEl.style.display='block';
    msg('دوس عشان توقف الأفقي، وبعدين الرأسي');
    return true;
  };

  every(16,()=>{
    if(!over){
      if(phase==='x'){px+=dirx*3.4;if(px>W-26||px<26){dirx=-dirx;px=Math.max(26,Math.min(W-26,px))}}
      else if(phase==='y'){py+=diry*3.1;if(py>CY+R-4||py<CY-R+4){diry=-diry;py=Math.max(CY-R+4,Math.min(CY+R-4,py))}}
      else if(phase==='fly'&&fly){fly.t++;const p=Math.min(1,fly.t/11);const e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
        fly.x=fly.sx+(aimX-fly.sx)*e;fly.y=fly.sy+(aimY-fly.sy)*e;if(p>=1){fly=null;settle()}}
    }
    g.setTransform(1,0,0,1,0,0);
    g.drawImage(mk,0,0);
    marks.forEach(m=>{
      const a=Math.atan2(m.y-CY,m.x-CX);
      g.save();g.translate(m.x,m.y);g.rotate(a+Math.PI/2);
      g.strokeStyle='#e0e0e0';g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(0,-13);g.stroke();
      g.fillStyle='#ffd54a';g.beginPath();g.moveTo(-4,-13);g.lineTo(0,-22);g.lineTo(4,-13);g.closePath();g.fill();
      g.fillStyle='#b0bec5';g.beginPath();g.moveTo(-3,-1);g.lineTo(3,-1);g.lineTo(0,4);g.closePath();g.fill();
      g.restore()});
    if(phase==='x'){g.strokeStyle='#ffd54a';g.lineWidth=2;g.setLineDash([7,7]);g.beginPath();g.moveTo(px,8);g.lineTo(px,H-6);g.stroke();g.setLineDash([]);
      g.fillStyle='#ffd54a';g.beginPath();g.moveTo(px,4);g.lineTo(px-6,14);g.lineTo(px+6,14);g.closePath();g.fill()}
    if(phase==='y'){g.strokeStyle='#4fc3f7';g.lineWidth=2;g.setLineDash([7,7]);g.beginPath();g.moveTo(8,py);g.lineTo(W-8,py);g.stroke();g.setLineDash([]);
      g.fillStyle='#4fc3f7';g.beginPath();g.moveTo(px,py);g.arc(px,py,5,0,7);g.fill()}
    if(fly){g.save();g.translate(fly.x,fly.y);g.rotate(Math.atan2(aimY-fly.sy,aimX-fly.sx)+Math.PI/2);
      g.strokeStyle='#e0e0e0';g.lineWidth=2.4;g.beginPath();g.moveTo(0,0);g.lineTo(0,-14);g.stroke();
      g.fillStyle='#ffd54a';g.beginPath();g.moveTo(-4,-14);g.lineTo(0,-24);g.lineTo(4,-14);g.closePath();g.fill();g.restore()}
    for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.x+=q.vx;q.y+=q.vy;q.vy+=.16;q.l--;if(q.l<=0){parts.splice(i,1);continue}
      g.globalAlpha=Math.max(0,q.l/q.l0);g.fillStyle=q.c;g.beginPath();g.arc(q.x,q.y,2.2,0,7);g.fill();g.globalAlpha=1}
    for(let i=pops.length-1;i>=0;i--){const q=pops[i];q.y-=1;q.l--;if(q.l<=0){pops.splice(i,1);continue}
      g.globalAlpha=Math.min(1,q.l/14);g.fillStyle=q.col;g.font='bold 22px sans-serif';g.textAlign='center';g.fillText(q.txt,q.x,q.y);g.globalAlpha=1}
  });

  window.__darts=()=>({
    score:score,idx:idx,over:over,phase:phase,marks:marks.length,best:best,prevBest:prevBest,darts:DARTS,
    verdict:verdict(),recLine:recLine(),shareLine:shareLine(),bestTxt:bestTxt(),
    cardText:card.textContent.replace(/\s+/g,' ').trim(),
    cardFirst:!!(el.firstElementChild&&el.firstElementChild.id==='dtEnd'),
    card:card.style.display!=='none',
    playShown:playEl.style.display!=='none',
    hasShare:typeof shareResult==='function',
    hud:()=>({n:nEl.textContent,s:sEl.textContent,b:bEl.textContent}),
    canvas:()=>cv,
    hit:(x,y)=>hit(x,y),
    tap:()=>tap(),
    setscore:v=>{score=v;sEl.textContent=v;return true},
    setidx:v=>{idx=v;nEl.textContent=v;return true},
    setAim:(x,y)=>{aimX=x;aimY=y;return true},
    setPhase:p=>{phase=p;return true},
    settle:()=>{settle();return true},
    again:()=>reset(),
    share:()=>{try{shareResult('darts',shareLine())}catch(e){return false}return true},
    againBtn:agB,shareBtn:shB,cardEl:card
  });

  reset();
});
