/* ===== رامي ===== */
add('rummy','رامي','🃏','ألعاب كوتشينة','رامي: ٧ كروت في إيدك. اسحب من الكومة أو من المرمى، وارمي كارت واحد. لمّ كل كروتك في مجموعات (٣+ نفس الرقم) أو سلاسل (٣+ نفس اللون ورا بعض). أول واحد يلمّ كل كروته ويطلب يكسب',el=>{
  const RK=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  const SU=['♠','♥','♦','♣'];
  const NAMES=['إنت','سالم','نور'];
  const VAL=c=>c.v===1?1:(c.v>=10?10:c.v);
  let DECK=[],HANDS=[[],[],[]],DISC=[],turn=0,phase='draw',msg='',sel=-1,wins=0,log=[],declaredBy=-1;
  wins=store.get('rummyWins',0)||0;

  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};
  const isSet=cs=>{
    if(cs.length<3||cs.length>4)return false;
    if(new Set(cs.map(c=>c.v)).size!==1)return false;
    return new Set(cs.map(c=>c.s)).size===cs.length;
  };
  const isRun=cs=>{
    if(cs.length<3)return false;
    if(new Set(cs.map(c=>c.s)).size!==1)return false;
    const vs=cs.map(c=>c.v).sort((a,b)=>a-b);
    for(let i=1;i<vs.length;i++)if(vs[i]!==vs[i-1]+1)return false;
    return true;
  };
  const meldMasks=hand=>{
    const n=hand.length,out=[];
    for(let mask=1;mask<(1<<n);mask++){
      let cnt=0;const cs=[];
      for(let i=0;i<n;i++)if(mask&(1<<i)){cnt++;cs.push(hand[i])}
      if(cnt<3)continue;
      if(isSet(cs)||isRun(cs))out.push(mask);
    }
    return out;
  };
  const canDeclare=hand=>{
    const n=hand.length;
    if(n<3)return false;
    const melds=meldMasks(hand),full=(1<<n)-1,seen=new Set();
    const dfs=mask=>{
      if(mask===full)return true;
      if(seen.has(mask))return false;
      seen.add(mask);
      for(const m of melds)if((m&mask)===0&&dfs(mask|m))return true;
      return false;
    };
    return dfs(0);
  };
  const covered=hand=>{
    const n=hand.length,melds=meldMasks(hand),seen=new Set();
    let best=0;
    const dfs=(mask,count)=>{
      if(count>best)best=count;
      if(seen.has(mask))return;
      seen.add(mask);
      for(const m of melds)if((m&mask)===0)dfs(mask|m,count+ (m.toString(2).split('1').length-1));
    };
    dfs(0,0);
    return best;
  };

  const deal=()=>{
    DECK=[];
    for(let s=0;s<4;s++)for(let v=1;v<=13;v++)DECK.push({v,s});
    shuffle(DECK);
    HANDS=[DECK.splice(0,7),DECK.splice(0,7),DECK.splice(0,7)];
    DISC=[DECK.splice(0,1)[0]];
    turn=0;phase='draw';sel=-1;declaredBy=-1;
    log=['وزّعنا كروت جديدة — اسحب كارت'];
    msg='اسحب من الكومة أو من المرمى';
  };
  const newGame=()=>{deal();paint();return true};

  const cardHTML=(c,faceUp,cls,idx,small)=>{
    if(!faceUp)return `<div class="rmc back ${cls||''}"></div>`;
    const red=(c.s===1||c.s===2);
    return `<div class="rmc ${cls||''}" ${idx!=null?'data-i="'+idx+'"':''} style="background:#f7f4ea;color:${red?'#c62828':'#1a1a1a'}"><span class="r">${RK[c.v-1]}</span><span class="s">${SU[c.s]}</span></div>`;
  };

  const paint=()=>{
    const top=DISC[DISC.length-1];
    el.innerHTML=`
      <style>
        .rmc{width:38px;height:56px;border-radius:8px;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;font-weight:800;box-shadow:0 3px 8px #00000055;flex:0 0 auto;position:relative}
        .rmc .r{font-size:14px;line-height:1}
        .rmc .s{font-size:13px;line-height:1}
        .rmc.back{background:linear-gradient(135deg,#3a2c7a,#1d1745);border:1px solid #ffffff22}
        .rmc.back:after{content:'';position:absolute;inset:5px;border-radius:5px;border:1px dashed #ffffff33}
        .rmc.sel{outline:3px solid #ffd54a;transform:translateY(-6px)}
        .rmc.pick{cursor:pointer}
        .rmrow{display:flex;gap:4px;justify-content:center;flex-wrap:wrap}
      </style>
      <div class="panel" style="display:flex;gap:8px;justify-content:space-around;padding:8px 4px;font-size:12px">
        ${[1,2].map(i=>`<div style="display:flex;flex-direction:column;align-items:center;gap:4px"><b>${NAMES[i]}</b><span style="color:#9aa6c8;font-size:11px">${HANDS[i].length} كروت</span><div style="display:flex;gap:2px">${HANDS[i].map(()=>`<div class="rmc back" style="width:18px;height:26px;border-radius:4px"></div>`).join('')}</div></div>`).join('')}
      </div>
      <div class="panel" style="display:flex;gap:14px;justify-content:center;align-items:center;padding:12px 6px;margin-top:8px">
        <div style="text-align:center"><div style="font-size:11px;color:#ffd54a;margin-bottom:5px">الكومة (${DECK.length})</div>
          <div id="rmStock" class="rmc back ${phase==='draw'&&turn===0?'pick':''}" style="width:44px;height:62px"></div></div>
        <div style="text-align:center"><div style="font-size:11px;color:#ffd54a;margin-bottom:5px">المرمى</div>
          <div id="rmDisc" class="${phase==='draw'&&turn===0?'pick':''}">${top?cardHTML(top,true,'',null):'<div class="rmc" style="border:1px dashed #ffffff33"></div>'}</div></div>
      </div>
      <div class="panel" style="text-align:center;padding:10px 6px;margin-top:8px">
        <div style="font-size:11px;color:#ffd54a;margin-bottom:6px">إيدك (${HANDS[0].length}) ${phase==='discard'&&turn===0?'— دوس على كارت ترميه':''}</div>
        <div class="rmrow" id="rmMe">${HANDS[0].map((c,i)=>cardHTML(c,true,'pick'+(sel===i?' sel':''),i)).join('')}</div>
      </div>
      <div class="row" style="display:grid;grid-template-columns:1fr 1fr;gap:6px;max-width:332px;margin:8px auto 0">
        <button class="btn" id="rmDecl" style="font-size:14px;padding:11px">اطلب (لمّيت كلي)</button>
        <button class="btn alt" id="rmNew" style="font-size:14px;padding:11px">لعبة جديدة</button></div>
      <div class="panel" style="text-align:center;font-size:13px;margin-top:8px;min-height:44px;padding:8px 6px">
        <div id="rmM">${msg}</div>
        <div style="color:#9aa6c8;font-size:11px;margin-top:4px">${log.slice(-2).join(' · ')}</div>
        <div style="color:#9aa6c8;font-size:11px;margin-top:2px">كسبت ${wins}</div>
        ${phase==='end'?`<button class="btn" id="rmAgain" style="margin-top:8px;font-size:15px;padding:10px 20px">لعبة جديدة</button>`:''}
      </div>`;
    const st=$('#rmStock');if(st)st.onclick=()=>{if(phase==='draw'&&turn===0)playerDraw('stock')};
    const dc=$('#rmDisc');if(dc)dc.onclick=()=>{if(phase==='draw'&&turn===0)playerDraw('disc')};
    el.querySelectorAll('#rmMe .rmc').forEach(d=>{
      d.onclick=()=>{if(turn!==0||phase!=='discard')return;playerDiscard(+d.dataset.i)};
    });
    $('#rmDecl').onclick=()=>{if(turn===0&&phase!=='end')playerDeclare()};
    $('#rmNew').onclick=()=>newGame();
    const ag=$('#rmAgain');if(ag)ag.onclick=()=>newGame();
  };

  const drawCard=(who,from)=>{
    if(from==='disc'&&DISC.length){
      HANDS[who].push(DISC.pop());
      return true;
    }
    if(!DECK.length){
      if(DISC.length>1){
        const top=DISC.pop();
        DECK=shuffle(DISC.slice());
        DISC=[top];
      }else return false;
    }
    HANDS[who].push(DECK.pop());
    return true;
  };

  const endGame=(winner)=>{
    declaredBy=winner;phase='end';
    if(winner===0){wins++;store.set('rummyWins',wins);msg='لمّيت كروتك كلها — كسبت! 🏆'}
    else msg=NAMES[winner]+' لمّ كروته وطلب — خسرت الجولة';
  };

  const playerDraw=from=>{
    if(turn!==0||phase!=='draw')return false;
    if(!drawCard(0,from)){msg='مفيش كروت';paint();return false}
    phase='discard';sel=-1;
    log.push(from==='disc'?'إنت سحبت من المرمى':'إنت سحبت من الكومة');
    msg='ارمى كارت من إيدك';
    paint();return true;
  };
  const playerDiscard=i=>{
    if(turn!==0||phase!=='discard')return false;
    const c=HANDS[0].splice(i,1)[0];
    if(!c)return false;
    DISC.push(c);sel=-1;
    log.push('إنت رميت '+RK[c.v-1]+SU[c.s]);
    turn=1;phase='draw';
    runAIs();
    return true;
  };
  const playerDeclare=()=>{
    if(turn!==0||phase==='end')return false;
    if(canDeclare(HANDS[0])){endGame(0);paint();return true}
    msg='كروتك مش كلها في مجموعات — لسه';
    log.push('حاولت تطلب ومش مظبوط');
    paint();return false;
  };

  const aiDiscardIndex=p=>{
    const h=HANDS[p];
    let bestI=0,bestCov=-1,bestVal=99;
    for(let i=0;i<h.length;i++){
      const rest=h.slice(0,i).concat(h.slice(i+1));
      const cov=covered(rest);
      const val=VAL(h[i]);
      if(cov>bestCov||(cov===bestCov&&val<bestVal)){bestCov=cov;bestI=i;bestVal=val}
    }
    return bestI;
  };
  const aiTurn=p=>{
    const h=HANDS[p];
    // draw decision
    const top=DISC[DISC.length-1];
    let from='stock';
    if(top){
      const trial=h.concat([top]);
      if(canDeclare(trial)||covered(trial)>covered(h))from='disc';
    }
    if(!drawCard(p,from)){from='stock';if(!drawCard(p,'stock')){endGame(p===0?1:0);return}}
    log.push(NAMES[p]+(from==='disc'?' سحب من المرمى':' سحب من الكومة'));
    if(canDeclare(HANDS[p])){endGame(p);return}
    const di=aiDiscardIndex(p);
    const c=HANDS[p].splice(di,1)[0];
    DISC.push(c);
    log.push(NAMES[p]+' رمى كارت');
  };
  const runAIs=()=>{
    let guard=0;
    while(phase!=='end'&&turn!==0&&guard++<20){
      aiTurn(turn);
      if(phase==='end')break;
      turn=(turn+1)%3;
      phase='draw';
    }
    if(phase!=='end'){turn=0;phase='draw';msg='دورك — اسحب كارت'}
    paint();
  };

  el.__rm={
    st:()=>({HANDS:HANDS.map(h=>h.map(c=>({v:c.v,s:c.s}))),DECK:DECK.length,DISC:DISC.map(c=>({v:c.v,s:c.s})),turn,phase,msg,wins,sel,log:log.slice()}),
    draw:from=>playerDraw(from),
    discard:i=>playerDiscard(i),
    declare:()=>playerDeclare(),
    canDecl:h=>canDeclare(h.map(c=>({v:c.v,s:c.s}))),
    cov:h=>covered(h.map(c=>({v:c.v,s:c.s}))),
    setHand:h=>{HANDS[0]=h.map(c=>({v:c.v,s:c.s}));paint();return HANDS[0].length},
    newG:()=>newGame()
  };

  deal();paint();
});
