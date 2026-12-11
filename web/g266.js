/* ===== ضبط الكاميرا ===== */
add('focus','ضبط الكاميرا','📷','ألعاب مهارة','حرّك العدسة لحد ما الصورة تبقى واضحة وبعدها صوّر',el=>{
  const W=640,H=520,TAU=6.2831853,MAXT=60;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let prevBest=store.get('fcsbest',0)||0,best=prevBest;
  let score=0,left=MAXT,over=false,paused=false,photoTok=0;
  let msg='حرّك العدسة لحد ما الصورة تبان واضحة';
  let target=40,val=10,scene=0,flash=0,shots=0;
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';

  el.innerHTML=`<div id="fsEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div style="font-size:18px;font-weight:800;color:#ffd54a">خلص الوقت</div>
      <div id="fsV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="fsL" style="font-size:15px;margin-top:6px"></div>
      <div id="fsR" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="fsAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">جلسة جديدة</button>
        <button id="fsSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div class="panel" id="fsHud" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>نقط <b class="gold" id="fss" style="font-size:19px">0</b></span>
    <span>أحسن <b id="fsb" style="font-size:19px">—</b></span>
    <span>الوقت <b class="gold" id="fst" style="font-size:19px">60</b></span></div>
  <div class="row"><canvas id="fscv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0e1a27;border-radius:14px;box-shadow:0 10px 24px #0006"></canvas></div>
  <div id="fsSl" style="max-width:400px;margin:12px auto 0;padding:0 6px">
    <input id="fsr" type="range" min="0" max="100" step="1" value="10" style="width:100%;accent-color:#ffd54a;height:34px">
  </div>
  <div id="fsSh2" style="text-align:center;margin-top:4px"><button id="fsb2" style="border:0;border-radius:16px;padding:14px 34px;font-size:18px;font-weight:800;color:#10202e;background:linear-gradient(#ffd86b,#f0a72c);box-shadow:0 6px 14px #0007;cursor:pointer">صوّر</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="fsh">${msg}</div>`;
  const cv=$('#fscv',el),g=cv.getContext('2d'),sl=$('#fsr',el),sh=$('#fsb2',el);
  const card=$('#fsEnd',el),cV=$('#fsV',el),cL=$('#fsL',el),cR=$('#fsR',el),agB=$('#fsAg',el),shB=$('#fsSh',el);
  const hud=$('#fsHud',el),slRow=$('#fsSl',el),shRow=$('#fsSh2',el),msgEl=$('#fsh',el);

  const verdict=()=>score>=30?'عين صقرة':score>=12?'مش وحش':'محتاج تدريب';
  const recLine=()=>score>prevBest?'أحسن نتيجة ليك':(prevBest>0?'أحسن نتيجة قبل كده: '+prevBest+' نقطة':'لسه مفيش نتيجة مسجلة');
  const shareLine=()=>'صوّرت '+shots+' صورة وجبت '+score+' نقطة في ضبط الكاميرا';
  const bestTxt=()=>best>0?String(best):'—';

  const upd=()=>{
    const a=$('#fss',el);if(a)a.textContent=score;
    const b=$('#fsb',el);if(b)b.textContent=bestTxt();
    const c=$('#fst',el);if(c)c.textContent=Math.max(0,Math.ceil(left));
    const d=$('#fsh',el);if(d)d.textContent=over?'خلص الوقت':msg;
  };

  const sceneSky=(c1,c2)=>{const sg=g.createLinearGradient(0,0,0,H);
    sg.addColorStop(0,c1);sg.addColorStop(1,c2);g.fillStyle=sg;g.fillRect(0,0,W,H)};

  const sceneMountains=()=>{
    sceneSky('#2f6ea8','#a9d3ee');
    g.beginPath();g.fillStyle='#ffd86b';g.arc(500,110,52,0,TAU);g.fill();
    g.beginPath();g.fillStyle='#7d9bb5';
    g.moveTo(0,H);g.lineTo(150,190);g.lineTo(310,H);g.closePath();g.fill();
    g.beginPath();g.fillStyle='#5d7a94';
    g.moveTo(240,H);g.lineTo(400,150);g.lineTo(580,H);g.closePath();g.fill();
    g.beginPath();g.fillStyle='#eef6fb';
    g.moveTo(352,206);g.lineTo(400,150);g.lineTo(448,206);g.closePath();g.fill();
    g.beginPath();g.fillStyle='#2f7a4f';g.fillRect(0,H-90,W,90);g.fill();
    for(let i=0;i<7;i++){
      const x=40+i*90,y=H-90;
      g.beginPath();g.fillStyle='#1f5c3a';g.fillRect(x-4,y-26,8,26);g.fill();
      g.beginPath();g.fillStyle='#2f8f56';g.arc(x,y-34,20,0,TAU);g.fill();
    }
    g.beginPath();g.strokeStyle='#12314a';g.lineWidth=2;
    for(let i=0;i<5;i++){const x=120+i*46,y=70+((i%2)*14);
      g.moveTo(x,y);g.quadraticCurveTo(x+9,y-7,x+18,y);g.stroke();}
  };
  const sceneCity=()=>{
    sceneSky('#1c2b4a','#4a6f96');
    g.beginPath();g.fillStyle='#f4f0d8';g.arc(96,96,40,0,TAU);g.fill();
    const hs=[210,300,160,260,190,320,230,280];
    hs.forEach((h,i)=>{
      const x=10+i*80,w=66,y=H-60-h;
      g.beginPath();g.fillStyle=i%2?'#20304a':'#2a3d5c';g.fillRect(x,y,w,h+60);g.fill();
      g.fillStyle='#ffd97a';
      for(let r=0;r<Math.floor(h/34);r++)for(let c=0;c<3;c++){
        if((r+c+i)%3===0)continue;
        g.beginPath();g.fillRect(x+10+c*20,y+14+r*34,11,14);g.fill();
      }
    });
    g.beginPath();g.fillStyle='#16233a';g.fillRect(0,H-60,W,60);g.fill();
    g.beginPath();g.strokeStyle='#5b7899';g.lineWidth=3;
    g.moveTo(0,H-30);g.lineTo(W,H-30);g.stroke();
    for(let i=0;i<10;i++){g.beginPath();g.fillStyle='#ffd97a';g.fillRect(24+i*64,H-24,26,4);g.fill()}
  };
  const sceneFlowers=()=>{
    sceneSky('#3a7fbf','#cfe9f8');
    g.beginPath();g.fillStyle='#3f9a5c';g.fillRect(0,H-190,W,190);g.fill();
    g.beginPath();g.fillStyle='#4fb06a';g.fillRect(0,H-120,W,120);g.fill();
    const cols=['#e2564a','#ffcf4a','#ff8fb1','#8e5bc9','#ffffff'];
    for(let i=0;i<26;i++){
      const x=16+(i*37)%620,y=H-40-((i*53)%150);
      g.beginPath();g.strokeStyle='#2f7a45';g.lineWidth=2;g.moveTo(x,y);g.lineTo(x,y+30);g.stroke();
      g.beginPath();g.fillStyle=cols[i%cols.length];
      for(let p=0;p<5;p++){const a=p*TAU/5;g.arc(x+Math.cos(a)*7,y+Math.sin(a)*7,5,0,TAU)}
      g.fill();
      g.beginPath();g.fillStyle='#ffd54a';g.arc(x,y,3.4,0,TAU);g.fill();
    }
    g.beginPath();g.fillStyle='#ffe9a8';g.arc(120,90,44,0,TAU);g.fill();
  };
  const SCENES=[sceneMountains,sceneCity,sceneFlowers];

  const blurAmt=()=>Math.min(9,Math.abs(val-target)*0.34);

  const draw=()=>{
    g.setTransform(1,0,0,1,0,0);
    g.filter='none';g.fillStyle='#0e1a27';g.fillRect(0,0,W,H);
    g.save();
    g.beginPath();g.rect(10,10,W-20,H-20);g.clip();
    g.filter='blur('+blurAmt().toFixed(2)+'px)';
    SCENES[scene%SCENES.length]();
    g.restore();
    g.filter='none';
    if(over){g.save();g.globalAlpha=.55;g.fillStyle='#0b1420';g.fillRect(0,0,W,H);g.restore()}
    g.beginPath();g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=3;
    g.rect(10,10,W-20,H-20);g.stroke();
    g.beginPath();g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=4;
    const k=34,m=26;
    [[m,m,1,1],[W-m,m,-1,1],[m,H-m,1,-1],[W-m,H-m,-1,-1]].forEach(([x,y,sx,sy])=>{
      g.beginPath();g.moveTo(x+sx*k,y);g.lineTo(x,y);g.lineTo(x,y+sy*k);g.stroke();
    });
    g.beginPath();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=2;
    g.moveTo(W/2-14,H/2);g.lineTo(W/2+14,H/2);
    g.moveTo(W/2,H/2-14);g.lineTo(W/2,H/2+14);g.stroke();
    if(flash>0){g.save();g.globalAlpha=Math.min(.45,flash);g.fillStyle='#fff';g.fillRect(0,0,W,H);g.restore()}
  };

  const newPhoto=()=>{
    scene++;
    target=Math.round(rr(12,88));
    val=target>50?Math.max(0,target-45):Math.min(100,target+45);
    sl.value=String(val);
    msg='حرّك العدسة لحد ما الصورة تبان واضحة';
    draw();upd();
  };

  const endGame=()=>{
    over=true;flash=0;
    if(score>prevBest&&score>0){best=score;store.set('fcsbest',best)}
    card.style.display='block';
    cV.textContent=verdict();
    cL.textContent='نقطك '+score+' — صوّرت '+shots+' صورة';
    cR.textContent=recLine();
    slRow.style.display='none';shRow.style.display='none';msgEl.style.display='none';
    draw();upd();
  };

  const step=()=>{
    if(over)return false;
    left-=.2;
    if(flash>0)flash=Math.max(0,flash-.06);
    if(left<=0){left=0;endGame();return false}
    upd();
    if(flash>0)draw();
    return true;
  };

  const shoot=()=>{
    if(over)return 0;
    const d=Math.abs(val-target);
    let pts=0,txt='';
    if(d<3){pts=3;txt='صورة احترافية! +3';flash=.5}
    else if(d<8){pts=2;txt='حلوة! +2';flash=.35}
    else if(d<16){pts=1;txt='مقبولة +1';flash=.25}
    else txt='الصورة مش واضحة خالص';
    score+=pts;shots++;
    msg=txt;upd();draw();
    const tok=++photoTok;
    setTimeout(()=>{if(tok!==photoTok||over||paused)return;newPhoto()},900);
    return pts;
  };

  const reset=()=>{
    photoTok++;
    prevBest=store.get('fcsbest',0)||0;best=prevBest;
    score=0;left=MAXT;over=false;flash=0;shots=0;
    msg='حرّك العدسة لحد ما الصورة تبان واضحة';
    card.style.display='none';slRow.style.display='';shRow.style.display='';msgEl.style.display='';
    newPhoto();upd();
  };

  sl.oninput=()=>{if(over)return;val=+sl.value;draw()};
  sh.onclick=shoot;
  agB.onclick=reset;
  shB.onclick=()=>{if(typeof shareResult==='function')shareResult('focus',shareLine())};

  every(200,()=>{if(paused||over)return;step()});

  window.__fs=()=>({st:{score,left,over,paused,shots,target,val,scene,best,prevBest},
    score:()=>score,left:()=>left,over:()=>over,shots:()=>shots,best:()=>best,prevBest:()=>prevBest,
    target:()=>target,val:()=>val,scene:()=>scene,
    verdict:()=>verdict(),recLine:()=>recLine(),shareLine:()=>shareLine(),
    card:()=>card.style.display!=='none',cardText:()=>card.textContent,cardFirst:()=>el.firstElementChild===card,
    hasShare:()=>typeof shareResult==='function',
    share:()=>{shB.click();return true},again:()=>{agB.click();return true},
    slider:()=>sl,shootBtn:()=>sh,againBtn:()=>agB,shareBtn:()=>shB,
    sliderShown:()=>slRow.style.display!=='none',shootShown:()=>shRow.style.display!=='none',
    msgShown:()=>msgEl.style.display!=='none',
    hud:()=>({s:$('#fss',el).textContent,b:$('#fsb',el).textContent,t:$('#fst',el).textContent}),
    setVal:v=>{val=v;sl.value=String(v);draw();return val},
    setScore:v=>{score=v;upd();return score},
    setLeft:v=>{left=v;upd();return left},
    tick:n=>{let k=0;for(let i=0;i<n&&!over;i++){k++;step()}return k},
    step:()=>step(),shoot:()=>shoot(),newPhoto:()=>{newPhoto();return true},
    endGame:()=>{endGame();return true},
    pause:b=>{paused=!!b;return paused},
    canvas:()=>cv,clientOf:(x,y)=>{const r=cv.getBoundingClientRect();return {x:r.left+x*r.width/W,y:r.top+y*r.height/H}}});
  newPhoto();upd();
});
