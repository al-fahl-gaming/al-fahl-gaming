/* ===== ٣١ ===== */
add('t31','٣١','🃏','ألعاب كوتشينة','لعبة الـ٣١: ٣ كروت في إيدك، و٣ كروت مكشوفة في النص. بدّل كارت من إيدك بواحد من النص، وهدفك أعلى مجموع بنفس اللون (الآس ١١ + ١٠ + K = ٣١)، وتلاتة زي بعض = ٣٠.٥. اطلب لما تحس إن مجموعك الأعلى — اللي مجموعه أقل يخسر قلب من ٣ قلوب',el=>{
  const RK=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  const SU=['♠','♥','♦','♣'];
  const NAMES=['إنت','سالم','نور','كريم'];
  const VAL=c=>c.v===1?11:(c.v>=10?10:c.v);
  let DECK=[],ME=[],AIS=[[],[],[]],CEN=[],lives=[3,3,3,3],turn=0,knocked=-1,finals=[],phase='play',msg='',sel=-1,round=1,log=[],wins=0;
  wins=store.get('t31Wins',0)||0;
  let bestR=store.get('t31Best',0)||0,cardShown=false,cardInfo=null;
  const plJ=n=>n===1?'جولة واحدة':n===2?'جولتين':(n<=10?n+' جولات':n+' جولة');
  const plQ=n=>n===1?'قلب واحد':n===2?'قلبين':(n<=10?n+' قلوب':n+' قلب');

  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};
  const score=h=>{
    const cnt={};h.forEach(c=>{cnt[c.v]=(cnt[c.v]||0)+1});
    if(Object.keys(cnt).some(k=>cnt[k]===3))return 30.5;
    const by=[[],[],[],[]];
    h.forEach(c=>by[c.s].push(VAL(c)));
    let best=0;
    by.forEach(a=>{if(a.length){const s=a.reduce((x,y)=>x+y,0);if(s>best)best=s}});
    return best;
  };
  const fmt=n=>String(n);

  const deal=()=>{
    DECK=[];
    for(let s=0;s<4;s++)for(let v=1;v<=13;v++)DECK.push({v,s});
    shuffle(DECK);
    ME=DECK.splice(0,3);
    AIS=[DECK.splice(0,3),DECK.splice(0,3),DECK.splice(0,3)];
    CEN=DECK.splice(0,3);
    sel=-1;knocked=-1;finals=[];turn=0;phase='play';
    log=['وزّعنا كروت جديدة — دورك'];
    msg='اختار كارت من إيدك وبعدين كارت من النص تبدّل';
  };
  const newGame=()=>{lives=[3,3,3,3];round=1;deal();paint();return true};
  const newRound=()=>{round++;deal();paint()};

  const cardHTML=(c,faceUp,cls,idx)=>{
    if(!faceUp)return `<div class="t31c back ${cls||''}" data-i="${idx}"></div>`;
    const red=(c.s===1||c.s===2);
    return `<div class="t31c ${cls||''}" data-i="${idx}" style="background:#f7f4ea;color:${red?'#c62828':'#1a1a1a'}"><span class="r">${RK[c.v-1]}</span><span class="s">${SU[c.s]}</span></div>`;
  };

  const resultCard=()=>{
    if(!cardShown||!cardInfo)return '';
    return '<div class="panel" id="t31Card" style="text-align:center;padding:10px 8px;margin:0 0 8px">'
      +'<div class="gold" style="font-size:17px;font-weight:700">'+cardInfo.t+'</div>'
      +'<div style="font-size:13.5px;margin-top:4px">'+cardInfo.l+'</div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+cardInfo.r+'</div>'
      +(cardInfo.st?'<div style="font-size:11.5px;color:#9aa6c8;margin-top:4px">'+cardInfo.st+'</div>':'')
      +'<div style="display:flex;gap:8px;margin-top:9px">'
      +'<button class="btn" id="t31Nw" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">العب تاني</button>'
      +'<button class="btn alt" id="t31Sh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">شارك نتيجتك</button>'
      +'</div></div>';
  };

  const paint=()=>{
    const sMe=score(ME);
    el.innerHTML=resultCard()+`
      <style>
        .t31c{width:44px;height:62px;border-radius:9px;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;font-weight:800;box-shadow:0 4px 10px #00000055;position:relative;user-select:none;flex:0 0 auto}
        .t31c .r{font-size:17px;line-height:1}
        .t31c .s{font-size:15px;line-height:1}
        .t31c.back{background:linear-gradient(135deg,#3a2c7a,#1d1745);border:1px solid #ffffff22}
        .t31c.back:after{content:'';position:absolute;inset:7px;border-radius:6px;border:1px dashed #ffffff33}
        .t31c.sel{outline:3px solid #ffd54a;transform:translateY(-6px)}
        .t31c.sm{width:20px;height:30px;border-radius:5px}
        .t31c.sm:after{inset:4px}
        .t31c.pick{cursor:pointer}
        .t31row{display:flex;gap:6px;justify-content:center;align-items:center}
        .t31p{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:12px}
      </style>
      <div class="panel" style="display:flex;gap:6px;justify-content:space-between;padding:8px 4px;font-size:11px">
        ${AIS.map((h,i)=>`<div class="t31p" style="flex:1;min-width:0"><b>${NAMES[i+1]}</b><span style="color:#ff8a9b;font-size:11px">${'♥'.repeat(Math.max(0,lives[i+1]))||'—'}</span><div style="display:flex;gap:2px;justify-content:center">${h.map(c=>cardHTML(c,false,'sm')).join('')}</div></div>`).join('')}
      </div>
      <div class="panel" style="text-align:center;padding:10px 6px;margin-top:8px">
        <div style="font-size:12px;color:#ffd54a;margin-bottom:6px">كروت النص</div>
        <div class="t31row" id="t31Cen">${CEN.map((c,j)=>cardHTML(c,true,'pick'+(sel>=0?'':' dim'),j)).join('')}</div>
      </div>
      <div class="panel" style="text-align:center;padding:10px 6px;margin-top:8px">
        <div style="font-size:12px;color:#ffd54a;margin-bottom:6px">إيدك — مجموعك <b style="font-size:15px">${fmt(sMe)}</b> · ${'♥'.repeat(Math.max(0,lives[0]))||'—'}</div>
        <div class="t31row" id="t31Me">${ME.map((c,i)=>cardHTML(c,true,'pick'+(sel===i?' sel':''),i)).join('')}</div>
      </div>
      <div class="row" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;max-width:332px;margin:8px auto 0">
        <button class="btn alt" id="t31Pass" style="font-size:14px;padding:11px">باص</button>
        <button class="btn" id="t31Knock" style="font-size:14px;padding:11px">اطلب</button>
        <button class="btn alt" id="t31New" style="font-size:14px;padding:11px">لعبة جديدة</button></div>
      <div class="panel" style="text-align:center;font-size:13px;margin-top:8px;min-height:44px;padding:8px 6px">
        <div id="t31M">${phase==='end'?msg:msg}</div>
        <div style="color:#9aa6c8;font-size:11px;margin-top:4px">${log.slice(-2).join(' · ')}</div>
        <div style="color:#9aa6c8;font-size:11px;margin-top:2px">جولة ${round} · كسبت ${wins}${bestR?' · أفضل كسب بعد '+plJ(bestR):''}</div>
      </div>`;
    const my=el.querySelectorAll('#t31Me .t31c');
    my.forEach(d=>{d.onclick=()=>{if(phase!=='play'||turn!==0)return;sel=(sel===+d.dataset.i)?-1:+d.dataset.i;paint()}});
    el.querySelectorAll('#t31Cen .t31c').forEach(d=>{
      d.onclick=()=>{if(phase!=='play'||turn!==0)return;if(sel<0){msg='اختار كارت من إيدك الأول';paint();return}playerSwap(sel,+d.dataset.i)};
    });
    $('#t31Pass').onclick=()=>{if(phase!=='play'||turn!==0)return;playerPass()};
    $('#t31Knock').onclick=()=>{if(phase!=='play'||turn!==0||knocked>=0)return;playerKnock()};
    $('#t31New').onclick=()=>newGame();
    const nw=$('#t31Nw');if(nw)nw.onclick=()=>{cardShown=false;cardInfo=null;newGame()};
    const sh=$('#t31Sh');if(sh)sh.onclick=()=>{if(cardInfo)shareResult('t31','٣١ · '+cardInfo.s)};
  };

  const doSwap=(h,i,j)=>{const t=h[i];h[i]=CEN[j];CEN[j]=t};
  const nextOf=p=>(p+1)%4;

  const afterMove=p=>{
    if(knocked>=0){
      finals=finals.filter(x=>x!==p);
      if(!finals.length){showdown();return}
      turn=finals[0];
    }else turn=nextOf(p);
    if(turn!==0)runAIs();
    else paint();
  };

  const playerSwap=(i,j)=>{
    if(phase!=='play'||turn!==0)return false;
    doSwap(ME,i,j);sel=-1;
    log.push('إنت بدّلت كارت');
    msg='دور الخصوم...';
    afterMove(0);return true;
  };
  const playerPass=()=>{
    if(phase!=='play'||turn!==0)return false;
    sel=-1;log.push('إنت باص');
    afterMove(0);return true;
  };
  const playerKnock=()=>{
    if(phase!=='play'||turn!==0)return false;
    knocked=0;finals=[1,2,3];
    log.push('إنت طلبت!');
    msg='كل واحد له دور أخير...';
    afterMove(0);return true;
  };
  const knock=p=>{knocked=p;finals=[0,1,2,3].filter(x=>x!==p);log.push(NAMES[p]+' طلب!')};

  const aiMove=p=>{
    const h=AIS[p-1],cur=score(h);
    let gain=0,bi=-1,bj=-1;
    for(let i=0;i<3;i++)for(let j=0;j<CEN.length;j++){
      const nh=h.slice();nh[i]=CEN[j];
      const sc=score(nh);
      if(sc-cur>gain){gain=sc-cur;bi=i;bj=j}
    }
    const finalTurn=knocked>=0;
    if(bi>=0&&gain>0){doSwap(h,bi,bj);log.push(NAMES[p]+' بدّل كارت')}
    else if(!finalTurn&&(cur>=24||round>=5)){knock(p)}
    else log.push(NAMES[p]+' باص');
    afterMove(p);
  };
  const runAIs=()=>{
    let guard=0;
    while(phase==='play'&&turn!==0&&guard++<40)aiMove(turn);
    if(phase==='play')paint();
  };

  const showdown=()=>{
    const hands=[ME,AIS[0],AIS[1],AIS[2]];
    const sc=hands.map(score);
    let min=Infinity;
    sc.forEach((v,i)=>{if(lives[i]>0&&v<min)min=v});
    const losers=[];
    sc.forEach((v,i)=>{if(lives[i]>0&&v===min)losers.push(i)});
    const parts=sc.map((v,i)=>NAMES[i]+' '+fmt(v));
    losers.forEach(i=>{lives[i]=Math.max(0,lives[i]-(i===knocked?2:1))});
    log.push('النتيجة: '+parts.join(' · '));
    knocked=-1;finals=[];
    const standings=parts.join(' · ');
    if(lives[0]<=0){
      phase='end';msg='خسرت كل القلوب';
      cardShown=true;
      cardInfo={t:'خسرت كل القلوب',l:'لعبت '+plJ(round),r:bestR?('أفضل كسب ليك: بعد '+plJ(bestR)):'لسه مفيش كسبان ليك',st:standings,s:'خسرت بعد '+plJ(round)};
      paint();return;
    }
    const alive=lives.filter(l=>l>0).length;
    if(alive<=1&&lives[0]>0){
      wins++;store.set('t31Wins',wins);
      const prev=bestR;let line='';
      if(!prev||round<prev){bestR=round;store.set('t31Best',bestR);line=prev?('أفضل كسب جديد! كان بعد '+plJ(prev)):'أول كسبان ليك'}
      else line='أفضل كسب ليك: بعد '+plJ(prev);
      phase='end';msg='كسبت اللعبة كلها!';
      const how='كسبت بعد '+plJ(round)+' وفضل معاك '+plQ(lives[0]);
      cardShown=true;
      cardInfo={t:'كسبت اللعبة كلها!',l:how,r:line,st:standings,s:how};
      paint();return;
    }
    newRound();
  };

  el.__t31={
    st:()=>({ME:ME.map(c=>({v:c.v,s:c.s})),AIS:AIS.map(h=>h.map(c=>({v:c.v,s:c.s}))),CEN:CEN.map(c=>({v:c.v,s:c.s})),lives:lives.slice(),turn,phase,knocked,round,msg,log:log.slice(),sel,wins}),
    swap:(i,j)=>playerSwap(i,j),
    pass:()=>playerPass(),
    knock:()=>playerKnock(),
    scoreOf:h=>score(h),
    newG:()=>newGame(),
    forceLives:a=>{lives=a.slice();paint();return lives.slice()},
    showdown:()=>{showdown();return phase},
    setHand:(h)=>{ME=h.map(c=>({v:c.v,s:c.s}));paint();return score(ME)},
    card:()=>cardShown?((document.getElementById('t31Card')||{}).textContent||''):'',
    best:()=>bestR,
    hearts:()=>lives.slice()
  };
  window.__t31=el.__t31;

  deal();paint();
});
