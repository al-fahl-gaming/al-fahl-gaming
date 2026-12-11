/* ===== إيه اللي اختفى ===== */
add('vanish','إيه اللي اختفى؟','🫥','ألعاب ذكاء','احفظ الصور اللي قدامك، وبعدين قول انهي واحدة اختفت',el=>{
  const COL=['#e53935','#1e88e5','#43a047','#fdd835','#8e24aa','#fb8c00'];
  const POOL=[];for(let i=0;i<12;i++)POOL.push({s:i%6,c:(i*2+Math.floor(i/6))%6});
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  let best=store.get('vnbest',0)||0,prevBest=best;
  let score=0,lives=3,over=false,miss=-1,items=[],busy=false,hidden=false,reveal=-1,shakeUntil=0,flash=-1,flashUntil=0,flashCol='#4dff87',ansOpts=[],done=false,tok=0;

  const verdict=()=>score>=10?'ذاكرة حديدية':(score>=5?'مش وحش':'محتاج تدريب');
  const recLine=()=>{if(score>prevBest&&score>0)return 'أحسن نتيجة ليك: مرحلة '+score;if(prevBest>0)return 'أحسن نتيجة قبل كده: مرحلة '+prevBest;return 'لسه مفيش نتيجة مسجلة'};
  const plStage=n=>n===0?'ولا مرحلة':n===1?'مرحلة واحدة':n===2?'مرحلتين':(n<=10?n+' مراحل':n+' مرحلة');
  let lastLine='';
  const bestTxt=()=>best>0?String(best):'—';

  el.innerHTML=`<div id="vnCard" class="panel" style="display:none;text-align:center;padding:14px 12px;margin-bottom:10px">
      <div class="big good" id="vnT" style="font-size:18px">خلصت الجولة</div>
      <div class="big gold" id="vnV" style="font-size:28px;line-height:1.35;margin-top:4px"></div>
      <div class="muted" id="vnL" style="font-size:13px;margin-top:4px"></div>
      <div class="muted" id="vnRec" style="font-size:13px;margin-top:2px"></div>
      <div style="display:flex;gap:8px;margin-top:10px">
        <button class="btn" id="vnA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
        <button class="btn alt" id="vnSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
      </div></div>
    <div id="vnPlay">
      <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 4px;font-size:12px;padding:7px 6px;white-space:nowrap;text-align:center">
        <span>مرحلة <b class="gold" style="font-size:15px" id="sc">0</b></span>
        <span>أرواح <b style="font-size:15px" id="lv">3</b></span>
        <span>أفضل <b class="gold" style="font-size:15px" id="bs">—</b></span></div>
      <div class="panel" id="hd" style="text-align:center;margin-top:8px">احفظ الصور...</div>
      <div class="row" style="margin-top:8px"><canvas id="vc" width="640" height="430" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas></div>
    </div>`;
  const card=$('#vnCard',el),cT=$('#vnT',el),cV=$('#vnV',el),cL=$('#vnL',el),cR=$('#vnRec',el),agB=$('#vnA',el),shB=$('#vnSh',el);
  const playEl=$('#vnPlay',el),hdEl=$('#hd',el),scEl=$('#sc',el),lvEl=$('#lv',el),bsEl=$('#bs',el);
  const cv=$('#vc'),g=cv.getContext('2d');
  const W=640,H=430;
  const T=()=>performance.now();
  const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
  const symbol=(cx,cy,r,it,alpha)=>{
    const col=COL[it.c];
    g.save();g.globalAlpha=alpha===undefined?1:alpha;
    g.fillStyle=col;g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=Math.max(2,r*0.10);
    if(it.s===0){g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.stroke()}
    else if(it.s===1){rr(cx-r*0.86,cy-r*0.86,r*1.72,r*1.72,r*0.30);g.fill();g.stroke()}
    else if(it.s===2){g.beginPath();g.moveTo(cx,cy-r);g.lineTo(cx+r*0.92,cy+r*0.72);g.lineTo(cx-r*0.92,cy+r*0.72);g.closePath();g.fill();g.stroke()}
    else if(it.s===3){g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rad=i%2?r*0.46:r*1.06;const x=cx+Math.cos(a)*rad,y=cy+Math.sin(a)*rad;i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath();g.fill();g.stroke()}
    else if(it.s===4){g.beginPath();g.moveTo(cx,cy-r);g.lineTo(cx+r*0.78,cy);g.lineTo(cx,cy+r);g.lineTo(cx-r*0.78,cy);g.closePath();g.fill();g.stroke()}
    else{g.beginPath();const s=r*0.98;g.moveTo(cx,cy+s*0.85);g.bezierCurveTo(cx-s*1.4,cy-s*0.15,cx-s*0.45,cy-s*1.15,cx,cy-s*0.45);g.bezierCurveTo(cx+s*0.45,cy-s*1.15,cx+s*1.4,cy-s*0.15,cx,cy+s*0.85);g.closePath();g.fill();g.stroke()}
    g.globalAlpha=(alpha===undefined?1:alpha)*0.55;g.fillStyle='rgba(255,255,255,.85)';
    g.beginPath();g.ellipse(cx-r*0.30,cy-r*0.34,r*0.22,r*0.15,-0.6,0,7);g.fill();
    g.restore();
  };
  const tile=(x,y,w,h,it,opts)=>{
    opts=opts||{};
    g.save();
    if(opts.glow){g.shadowColor=opts.glow;g.shadowBlur=26}
    const bg=g.createLinearGradient(x,y,x+w,y+h);
    bg.addColorStop(0,'#1d2a4e');bg.addColorStop(1,'#0b1222');
    g.fillStyle=bg;rr(x,y,w,h,h*0.18);g.fill();g.shadowBlur=0;
    g.strokeStyle=opts.ring||'rgba(255,255,255,.10)';g.lineWidth=opts.ring?5:2.5;rr(x,y,w,h,h*0.18);g.stroke();
    if(opts.dashed){
      g.setLineDash([12,10]);g.strokeStyle='rgba(212,167,44,.65)';g.lineWidth=4;rr(x+2,y+2,w-4,h-4,h*0.18);g.stroke();g.setLineDash([]);
      g.fillStyle='rgba(240,212,137,.55)';g.font='bold '+Math.round(h*0.44)+'px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
      g.fillText('؟',x+w/2,y+h/2+h*0.02);
    }else if(it){
      symbol(x+w/2,y+h/2,Math.min(w,h)*0.34,it,1);
    }
    g.restore();
  };
  let slotRects=[],ansRects=[];
  const paint=()=>{
    const t=T(),sh=t<shakeUntil?(Math.random()-.5)*10:0;
    g.setTransform(1,0,0,1,0,0);
    g.clearRect(0,0,W,H);
    const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#152244');bg.addColorStop(1,'#070c18');
    g.fillStyle=bg;rr(0,0,W,H,26);g.fill();
    g.save();g.translate(sh,0);
    const n=items.length,cols=n<=5?n:5,rows=Math.ceil(n/cols);
    const ts=n<=5?108:96,gap=12;
    const contentH=rows*(ts+gap)+140+18;
    const y0=Math.max(16,Math.round((H-contentH)/2));
    const rowX=r=>{const cnt=Math.min(cols,n-r*cols);const tw=cnt*ts+(cnt-1)*gap;return (W-tw)/2};
    slotRects=[];
    for(let i=0;i<n;i++){
      const r=Math.floor(i/cols),c=i%cols;
      const x=rowX(r)+c*(ts+gap),y=y0+r*(ts+gap);
      slotRects.push({x:x,y:y,w:ts,h:ts,i:i});
      const isGone=hidden&&i===miss;
      if(isGone){
        if(reveal>=0)tile(x,y,ts,ts,POOL[items[miss]],{ring:'#4dff87',glow:'#4dff87'});
        else tile(x,y,ts,ts,null,{dashed:true});
      }else tile(x,y,ts,ts,POOL[items[i]],{});
    }
    const ay=y0+rows*(ts+gap)+52;
    ansRects=[];
    if(hidden&&ansOpts.length){
      const ats=112,agap=16,aw=3*ats+2*agap,ax=(W-aw)/2;
      g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=2;
      g.beginPath();g.moveTo(70,ay-40);g.lineTo(W-70,ay-40);g.stroke();
      g.fillStyle='rgba(255,255,255,.62)';g.font='bold 18px system-ui,sans-serif';g.textAlign='center';g.textBaseline='alphabetic';
      g.fillText('اختار من التلاتة اللي تحت',W/2,ay-18);
      g.fillStyle='rgba(255,255,255,.06)';rr(ax-14,ay-12,aw+28,ats+26,16);g.fill();
      g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=2;rr(ax-14,ay-12,aw+28,ats+26,16);g.stroke();
      ansOpts.forEach((idx,k)=>{
        const x=ax+k*(ats+agap);
        ansRects.push({x:x,y:ay,w:ats,h:ats,i:k,val:idx});
        let ring=null,glow=null;
        if(flash===k&&t<flashUntil){ring=flashCol;glow=flashCol}
        tile(x,ay,ats,ats,POOL[idx],{ring:ring,glow:glow});
      });
    }
    g.restore();
  };
  const shf=a=>a.sort(()=>Math.random()-.5);

  const next=()=>{busy=true;hidden=false;reveal=-1;flash=-1;ansOpts=[];
    const n=Math.min(10,4+Math.floor(score/2));
    const pool=shf([...Array(12).keys()]);
    items=pool.slice(0,n);
    miss=Math.floor(Math.random()*n);
    if(hdEl)hdEl.textContent='احفظ الصور... ('+n+')';
    paint();
    const wait=Math.max(1500,3200-score*150);
    const mine=++tok;
    later(wait,()=>{
      if(mine!==tok||over||!alive())return;
      hidden=true;busy=false;
      const rest=pool.slice(n,n+2);
      ansOpts=shf([items[miss],...rest]);
      if(hdEl)hdEl.textContent='انهي واحدة اختفت؟';
      paint();
    });
  };

  const finish=()=>{
    if(done)return false;
    done=true;over=true;busy=false;
    const isRec=score>prevBest&&score>0;
    if(isRec){best=score;store.set('vnbest',best)}
    if(bsEl)bsEl.textContent=bestTxt();
    const bestNow=Math.max(prevBest,score);
    const title=isRec?'رقم قياسي جديد!':'خلصت الجولة';
    if(cT){cT.textContent=title;cT.className='big '+(isRec?'good':'gold')}
    card.style.display='block';playEl.style.display='none';
    if(cV)cV.textContent='وصلت '+plStage(score);
    if(cL)cL.textContent='أحسن نتيجة عندك: '+(bestNow>0?plStage(bestNow):'لسه مفيش');
    if(cR)cR.textContent=verdict();
    lastLine='إيه اللي اختفى؟ · '+title+' · وصلت '+plStage(score)+' · أحسن نتيجة عندك: '+(bestNow>0?plStage(bestNow):'لسه مفيش');
    if(typeof beep==='function')beep(220,.2,'sine',.08);
    if(isRec&&typeof confetti==='function')confetti();
    return true;
  };

  const pick=idx=>{
    if(over||busy||!hidden)return false;
    const k=ansOpts.indexOf(idx);
    if(idx===items[miss]){
      score++;if(scEl)scEl.textContent=score;if(score>best){best=score;if(bsEl)bsEl.textContent=String(best)}
      if(typeof beep==='function')beep(700,.05);
      reveal=idx;flash=k;flashCol='#4dff87';flashUntil=T()+520;busy=true;paint();
      if(hdEl)hdEl.textContent='صح!';
      const mine=++tok;
      later(650,()=>{if(mine===tok&&!over)next()});
      return true;
    }
    lives--;if(lvEl)lvEl.textContent=String(Math.max(0,lives));
    if(typeof beep==='function')beep(150,.15);
    flash=k;flashCol='#ff4d4d';flashUntil=T()+520;shakeUntil=T()+380;busy=true;paint();
    if(hdEl)hdEl.textContent='غلط';
    if(lives<=0){finish();return true}
    const mine=++tok;
    later(700,()=>{if(mine===tok&&!over)next()});
    return true;
  };

  const newGame=()=>{
    tok++;score=0;lives=3;over=false;done=false;hidden=false;busy=false;reveal=-1;flash=-1;ansOpts=[];
    prevBest=best;
    if(scEl)scEl.textContent='0';
    if(lvEl)lvEl.textContent='3';
    bsEl.textContent=bestTxt();
    card.style.display='none';playEl.style.display='';
    next();
    return true;
  };

  listen(cv,'click',e=>{
    if(over||!hidden)return;
    const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
    for(const rc of ansRects){if(x>=rc.x&&x<=rc.x+rc.w&&y>=rc.y&&y<=rc.y+rc.h){pick(rc.val);return}}
  });
  every(40,()=>{const t=T();if(t<flashUntil||t<shakeUntil)paint()});

  agB.onclick=()=>newGame();
  shB.onclick=()=>{if(typeof shareResult==='function')shareResult('vanish',lastLine)};

  window.__vanish=()=>({
    st:()=>({score,lives,over,hidden,busy,miss,done,best,prevBest,items:items.slice(),ansOpts:ansOpts.slice()}),
    score:()=>score,lives:()=>lives,over:()=>over,hidden:()=>hidden,busy:()=>busy,
    items:()=>items.slice(),ansOpts:()=>ansOpts.slice(),miss:()=>items[miss],
    ansRects:()=>ansRects.map(r=>({x:r.x,y:r.y,w:r.w,h:r.h,val:r.val})),
    pick:idx=>pick(idx),
    answerRight:()=>pick(items[miss]),
    answerWrong:()=>{const w=ansOpts.filter(v=>v!==items[miss])[0];return pick(w)},
    setScore:n=>{score=n;if(scEl)scEl.textContent=n;return score},
    setLives:n=>{lives=n;if(lvEl)lvEl.textContent=String(n);return lives},
    force:()=>{if(!over)finish();return over},
    reveal:()=>{if(!hidden){hidden=true;busy=false;const pool=shf([...Array(12).keys()].filter(v=>items.indexOf(v)<0));ansOpts=shf([items[miss],pool[0],pool[1]]);paint();return true}return false},
    redraw:paint,canvas:()=>cv,newGame:()=>newGame(),again:()=>{agB.click();return true},againBtn:()=>agB,shareBtn:()=>shB,
    verdict:()=>verdict(),recLine:()=>recLine(),shareLine:()=>lastLine,bestTxt:()=>bestTxt(),plStage:()=>plStage(score),
    card:()=>card.style.display!=='none',cardText:()=>card.textContent,cardFirst:()=>el.firstElementChild===card,
    hasShare:()=>typeof shareResult==='function',share:()=>{shB.click();return true},
    playShown:()=>playEl.style.display!=='none',
    hud:()=>({sc:scEl.textContent,lv:lvEl.textContent,bs:bsEl.textContent}),msg:()=>hdEl.textContent});

  newGame();
});
