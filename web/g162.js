/* ===== معركة السفن ===== */
add('battleship','معركة السفن','🚢','ألعاب ذكاء','اقصف سفن الخصم قبل ما يقصف سفنك',el=>{
  const N=8,CS=28,W=300,H=522,BX=(W-N*CS)/2,G1Y=28,G2Y=286;
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  const blank=()=>Array.from({length:N},()=>Array(N).fill(0));
  let wins=store.get('bsw',0),loss=store.get('bsl',0),st=store.get('bsst',0),best=store.get('bsbest',0);
  let prevBest=best;
  let stopLoop=null,loops=0,tok=0,botTimer=null;

  const verdict=win=>win?'غرقت كل سفنه':'غرقت سفنك';
  const recLine=win=>{const ns=win?st+1:st;
    if(win&&ns>prevBest&&ns>0)return 'أحسن سلسلة ليك: '+ns+' فوز ورا بعض';
    if(best>0)return 'أحسن سلسلة عندك: '+best+' فوز ورا بعض';
    return 'لسه مفيش فوز'};
  const shareLine=()=>'لعبت معركة السفن: كسبت '+wins+' وخسرت '+loss+'، وأحسن سلسلة '+best+' فوز';
  const bestTxt=()=>best>0?String(best):'—';

  el.innerHTML=`<div id="bsEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div style="font-size:18px;font-weight:800;color:#ffd54a">خلصت الجولة</div>
      <div id="bsV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="bsL" style="font-size:15px;margin-top:6px"></div>
      <div id="bsAcc" style="font-size:13px;opacity:.85;margin-top:4px"></div>
      <div id="bsRec" style="font-size:13px;opacity:.85;margin-top:4px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="bsAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">جولة جديدة</button>
        <button id="bsSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div id="bsPlay">
      <div class="panel" style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0 2px;font-size:11px;padding:7px 4px;white-space:nowrap;text-align:center">
        <span>كسبت <b class="gold" style="font-size:15px" id="bw">0</b></span>
        <span>خسرت <b class="gold" style="font-size:15px" id="bl">0</b></span>
        <span>سفنك <b class="gold" style="font-size:15px" id="bm">4</b></span>
        <span>سفنه <b class="gold" style="font-size:15px" id="be">4</b></span>
        <span>أفضل <b class="gold" style="font-size:15px" id="bb">—</b></span></div>
      <canvas id="cv" width="${W}" height="${H}" style="width:100%;max-width:300px;display:block;margin:8px auto 0;background:#08243f;border-radius:16px;touch-action:none;box-shadow:0 8px 22px #00000066"></canvas>
      <div class="row" style="justify-content:center"><button class="btn sm alt" id="rl">غيّر ترتيب سفني</button></div>
      <p class="muted" style="text-align:center" id="bg">دوس على مربع في شبكة الخصم (تحت) عشان تقصف. الخصم بيضرب بعدك.</p>
    </div>`;
  const card=$('#bsEnd',el),cV=$('#bsV',el),cL=$('#bsL',el),cAcc=$('#bsAcc',el),cR=$('#bsRec',el),agB=$('#bsAg',el),shB=$('#bsSh',el);
  const playEl=$('#bsPlay',el),msgEl=$('#bg',el),cv=$('#cv'),g=cv.getContext('2d');

  let myFleet=[],enFleet=[],myShot=blank(),enShot=blank(),turn=0,over=false,done=false,t=0,booms=[],lastMsg='',q=[];

  const mkFleet=()=>{const f=[];for(const sz of [4,3,3,2]){let ok=false,guard=0;while(!ok&&guard++<400){const dir=Math.random()<.5?0:1;const r=Math.floor(Math.random()*(dir?N-sz+1:N)),c=Math.floor(Math.random()*(dir?N:N-sz+1));const cells=[];for(let i=0;i<sz;i++)cells.push(dir?[r+i,c]:[r,c+i]);if(cells.every(([rr,cc])=>rr<N&&cc<N&&!f.some(s=>s.cells.some(([a,b])=>a===rr&&b===cc)))){f.push({cells,sz,hits:0,sunk:false});ok=true}}}return f};
  const left=f=>f.filter(s=>!s.sunk).length;
  const upd=()=>{const a=$('#bw',el),b=$('#bl',el),c=$('#bm',el),d=$('#be',el),e=$('#bb',el);
    if(a)a.textContent=wins;if(b)b.textContent=loss;if(c)c.textContent=left(myFleet);if(d)d.textContent=left(enFleet);if(e)e.textContent=bestTxt()};
  const say=s=>{lastMsg=s;msgEl.textContent=s};
  const boom=(r,c,gy)=>{for(let i=0;i<14;i++){const a=Math.random()*6.283,v=.7+Math.random()*2.4;booms.push({x:BX+c*CS+CS/2,y:gy+r*CS+CS/2,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:22,c:['#ffd54a','#ff7043','#ffffff'][i%3]})}};
  const shotsStats=()=>{let shots=0,hits=0;for(let r=0;r<N;r++)for(let c=0;c<N;c++){if(enShot[r][c])shots++;if(enShot[r][c]===2)hits++}return{shots,hits}};

  const finish=win=>{
    if(done)return false;
    done=true;over=true;
    const line=recLine(win);
    const {shots,hits}=shotsStats();
    const isRec=win&&(st+1)>prevBest&&(st+1)>0;
    if(win){wins++;st++;if(st>best){best=st;store.set('bsbest',best)}store.set('bsst',st);store.set('bsw',wins)}
    else{loss++;st=0;store.set('bsst',0);store.set('bsl',loss)}
    if(stopLoop){stopLoop();stopLoop=null;loops--}
    card.style.display='block';playEl.style.display='none';
    cV.textContent=verdict(win);
    cL.textContent='كسبت '+wins+' · خسرت '+loss;
    cAcc.textContent='ضربت '+shots+' مرة، فيهم '+hits+' إصابة';
    cR.textContent=line;
    upd();
    if(typeof beep==='function')beep(win?880:300,.14,'sine',.09);
    if(isRec&&typeof confetti==='function')confetti();
    return true;
  };

  const fireAt=(r,c)=>{if(over||turn!==0)return false;if(r<0||c<0||r>=N||c>=N)return false;if(enShot[r][c])return false;
    const sh=enFleet.find(s=>s.cells.some(([a,b])=>a===r&&b===c));
    if(sh){enShot[r][c]=2;sh.hits++;if(sh.hits>=sh.sz){sh.sunk=true;say('غرقت سفينة')}else say('صابة')}else{enShot[r][c]=1;say('في البحر')}
    if(typeof beep==='function')beep(sh?700:260,.07);
    if(sh)boom(r,c,G2Y);
    upd();
    if(left(enFleet)===0){finish(true);return true}
    turn=1;
    const mine=++tok;
    botTimer=later(700,()=>{botTimer=null;if(mine!==tok||over)return;botTurn()});
    return true};

  const botTurn=()=>{if(over)return;let r=null,c=null;
    while(q.length&&r===null){const p=q.shift();if(!myShot[p[0]][p[1]]){r=p[0];c=p[1]}}
    let guard=0;while(r===null&&guard++<300){const rr=Math.floor(Math.random()*N),cc=Math.floor(Math.random()*N);if(!myShot[rr][cc]){r=rr;c=cc}}
    if(r===null){turn=0;return}
    const sh=myFleet.find(s=>s.cells.some(([a,b])=>a===r&&b===c));
    if(sh){myShot[r][c]=2;sh.hits++;[[-1,0],[1,0],[0,-1],[0,1]].forEach(([dr,dc])=>{const rr=r+dr,cc=c+dc;if(rr>=0&&cc>=0&&rr<N&&cc<N&&!myShot[rr][cc])q.push([rr,cc])});
      if(sh.hits>=sh.sz){sh.sunk=true;say('الخصم غرّق سفينتك')}else say('الخصم صابك')}
    else{myShot[r][c]=1;say('الخصم فوّت، دورك')}
    if(sh&&typeof beep==='function')beep(300,.1);
    if(sh)boom(r,c,G1Y);
    upd();if(left(myFleet)===0){finish(false);return}
    turn=0};

  const cellHit=(gy,px,py)=>{const c=Math.floor((px-BX)/CS),r=Math.floor((py-gy)/CS);return (px>=BX&&py>=gy&&r>=0&&c>=0&&r<N&&c<N)?[r,c]:null};

  const grid=(gy,shot,fleet,own)=>{for(let r=0;r<N;r++)for(let c=0;c<N;c++){const x=BX+c*CS,y=gy+r*CS,v=shot[r][c];
      let fill='rgba(255,255,255,.06)';if(v===1)fill='rgba(120,180,230,.20)';else if(v===2)fill='rgba(255,90,60,.35)';
      g.fillStyle=fill;g.beginPath();if(g.roundRect)g.roundRect(x+1.5,y+1.5,CS-3,CS-3,5);else g.rect(x+1.5,y+1.5,CS-3,CS-3);g.fill();
      g.strokeStyle='rgba(255,255,255,.10)';g.lineWidth=1;g.stroke()}
    g.strokeStyle='rgba(144,202,249,.28)';g.lineWidth=1.5;g.beginPath();if(g.roundRect)g.roundRect(BX-3,gy-3,CS*N+6,CS*N+6,8);else g.rect(BX-3,gy-3,CS*N+6,CS*N+6);g.stroke()
    g.save();g.beginPath();g.rect(BX,gy,CS*N,CS*N);g.clip();
    if(own)fleet.forEach(s=>{const[c0,r0]=s.cells[0];const vert=s.cells.length>1&&s.cells[1][0]!==r0;
      const x=BX+c0*CS+(vert?CS/2-5:4),y=gy+r0*CS+(vert?4:CS/2-5),w=vert?10:s.sz*CS-8,h=vert?s.sz*CS-8:10;
      g.fillStyle=s.sunk?'rgba(120,140,160,.45)':'rgba(180,200,215,.75)';g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,5);else g.rect(x,y,w,h);g.fill();
      g.fillStyle='rgba(255,255,255,.25)';if(vert)g.fillRect(x+2,y+3,3,h-6);else g.fillRect(x+3,y+2,w-6,3)});
    g.restore();
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){const x=BX+c*CS+CS/2,y=gy+r*CS+CS/2;
      if(shot[r][c]===1){g.fillStyle='#90caf9';g.beginPath();g.arc(x,y,2.6,0,6.283);g.fill()}
      if(shot[r][c]===2){g.fillStyle='#ff7043';g.beginPath();g.arc(x,y,4.6,0,6.283);g.fill();g.strokeStyle='#ffd54a';g.lineWidth=1.6;for(let i=0;i<6;i++){const a=i*1.047;g.beginPath();g.moveTo(x+Math.cos(a)*6,y+Math.sin(a)*6);g.lineTo(x+Math.cos(a)*9.5,y+Math.sin(a)*9.5);g.stroke()}}}};

  const draw=()=>{t+=.02;
    const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#071c33');bg.addColorStop(.5,'#0a2b4a');bg.addColorStop(1,'#061726');g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.strokeStyle='rgba(120,200,255,.05)';g.lineWidth=1;for(let y=0;y<H;y+=26){g.beginPath();g.moveTo(0,y+Math.sin(t+y*.05)*2);for(let x=0;x<=W;x+=20)g.lineTo(x,y+Math.sin(t*1.4+x*.03+y*.05)*2.5);g.stroke()}
    g.font='bold 13px sans-serif';g.textAlign='center';g.fillStyle='#90caf9';g.fillText('مياهك',W/2,G1Y-9);
    g.fillStyle='#ffcc80';g.fillText('مياه الخصم',W/2,G2Y-9);
    grid(G1Y,myShot,myFleet,true);grid(G2Y,enShot,enFleet,false);
    booms.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.l--;g.globalAlpha=Math.max(0,p.l/18);g.fillStyle=p.c;g.fillRect(p.x,p.y,2.6,2.6)});g.globalAlpha=1;booms=booms.filter(p=>p.l>0)};

  listen(cv,'pointerdown',e=>{if(over||turn!==0)return;e.preventDefault();const rc=cv.getBoundingClientRect();const px=(e.clientX-rc.left)*W/rc.width,py=(e.clientY-rc.top)*H/rc.height;const h=cellHit(G2Y,px,py);if(h)fireAt(h[0],h[1])});
  listen($('#rl',el),'click',()=>{if(over||turn!==0||enShot.some(r=>r.some(v=>v)))return;myFleet=mkFleet();upd();say('اتغيّر ترتيب سفنك');if(typeof beep==='function')beep(500,.05)});

  const newRound=()=>{
    tok++;if(botTimer){botTimer();botTimer=null}
    myFleet=mkFleet();enFleet=mkFleet();
    myShot=blank();enShot=blank();
    q=[];turn=0;over=false;done=false;booms=[];
    prevBest=best;
    card.style.display='none';playEl.style.display='';
    say('دوس على مربع في شبكة الخصم (تحت) عشان تقصف. الخصم بيضرب بعدك.');
    upd();
    if(!stopLoop){stopLoop=every(16,draw);loops++}
    return true;
  };

  agB.onclick=()=>newRound();
  shB.onclick=()=>{if(typeof shareResult==='function')shareResult('battleship',shareLine())};

  window.__bship=()=>({
    st:()=>({turn,over,msg:lastMsg,wins,loss,st,best,done,loops}),
    fire:(r,c)=>fireAt(r,c),
    myFleet:()=>myFleet.map(s=>({cells:s.cells.map(x=>x.slice()),hits:s.hits,sunk:s.sunk})),
    enFleet:()=>enFleet.map(s=>({cells:s.cells.map(x=>x.slice()),hits:s.hits,sunk:s.sunk})),
    shots:()=>({mine:myShot.map(r=>r.slice()),enemy:enShot.map(r=>r.slice())}),
    reroll:()=>{$('#rl',el).click();return true},
    rerollBtn:()=>$('#rl',el),
    winRound:()=>{const cells=[];enFleet.forEach(s=>s.cells.forEach(c=>cells.push(c)));
      for(const [r,c] of cells){if(over)break;turn=0;fireAt(r,c)}
      return over},
    loseRound:()=>{const cells=[];myFleet.forEach(s=>s.cells.forEach(c=>cells.push(c)));
      for(const [r,c] of cells){if(over)break;turn=1;q=[[r,c]];botTurn()}
      return over},
    force:win=>{if(!over)finish(!!win);return over},
    accuracy:()=>shotsStats(),
    verdict:()=>verdict(left(enFleet)===0),recLine:()=>recLine(left(enFleet)===0),shareLine:()=>shareLine(),
    card:()=>card.style.display!=='none',cardText:()=>card.textContent,cardFirst:()=>el.firstElementChild===card,
    hasShare:()=>typeof shareResult==='function',share:()=>{shB.click();return true},
    again:()=>{agB.click();return true},againBtn:()=>agB,shareBtn:()=>shB,
    playShown:()=>playEl.style.display!=='none',
    hud:()=>({w:$('#bw',el).textContent,l:$('#bl',el).textContent,m:$('#bm',el).textContent,e:$('#be',el).textContent,b:$('#bb',el).textContent}),
    canvas:()=>cv,loops:()=>loops,msg:()=>msgEl.textContent,
    newRound:()=>newRound(),reset:()=>newRound(),
    left:()=>({mine:left(myFleet),enemy:left(enFleet)})});

  newRound();
});
