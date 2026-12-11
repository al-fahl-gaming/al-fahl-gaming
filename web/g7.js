/* ===== تركس (Trix) — ٤ لاعبين فردي، ٥ عقود ===== */
add('trix','تركس','🃏','ألعاب كوتشينة','٥ عقود: قلب الملك، البنات، الديناري، اللمّات، تركس',el=>{
  const ok=alive();const cfg=Object.assign({h:1},store.get('xcfg',{}));
  const CTR=[
    {id:'king',n:'قلب الملك 👑',d:'مين ياخد كسرول القلوب (K♥) يخسر ٧٥ نقطة. اهرب منه!',pts:(tr,w)=>tr.some(c=>c.s===1&&c.r===13)?-75:0},
    {id:'queens',n:'البنات 👸',d:'كل بنت (Q) تاخدها في لمّة = −٢٥ نقطة.',pts:(tr,w)=>tr.filter(c=>c.r===12).length*-25},
    {id:'diamonds',n:'الديناري 💎',d:'كل كارت ديناري (♦) تاخده = −١٠ نقاط.',pts:(tr,w)=>tr.filter(c=>c.s===2).length*-10},
    {id:'slaps',n:'اللمّات 🖐️',d:'كل لمّة تاخدها = −١٥ نقطة. خلّي غيرك ياخدها!',pts:(tr,w)=>-15},
    {id:'trix',n:'تركس 🃏',d:'انزل كروتك على الطاولة بالترتيب حوالين الولد (J) في كل نوع. أول واحد يخلص كروته ياخد ٢٠٠ نقطة، والتاني ١٥٠، والتالت ١٠٠، والأخير ٥٠.'}];
  const setup=()=>{store.set('xcfg',cfg);el.innerHTML=`<div class="panel"><div class="big">تركس 🃏</div><p class="muted" style="line-height:1.8">٤ لاعبين فردي، ٥ عقود ورا بعض: قلب الملك (−٧٥)، البنات (−٢٥ لكل Q)، الديناري (−١٠ لكل ♦)، اللمّات (−١٥ لكل لمّة)، وأخيرًا تركس (+٢٠٠ للأول). الأعلى نقاط في الآخر يكسب.</p></div>
    <div class="panel row" style="justify-content:space-between"><b>عدد اللاعبين البشر</b><span>${stp('h',cfg.h)}</span></div><p class="muted" style="text-align:center">${cfg.h===1?'إنت لوحدك ضد ٣ بوتات.':'بيتلعب على موبايل واحد: كل واحد وقت دوره ياخد الموبايل. الباقي بوتات.'}</p><button class="btn" id="go">ابدأ ▶️</button>`;
    wireStp(el,cfg,{h:[1,4]},setup);$('#go').onclick=play};
  const play=async()=>{const N=seatNames(cfg.h),isH=i=>i<cfg.h,tot=[0,0,0,0];
    const scoreBar=()=>`<div class="panel" style="padding:10px"><div class="seatrow">${N.map((x,i)=>`<div><div class="muted">${esc(x)}</div><b class="${tot[i]<0?'bad':'gold'}">${tot[i]}</b></div>`).join('')}</div></div>`;
    const tableHtml=tr=>`<div class="seatrow">${[0,1,2,3].map(i=>`<div><div class="muted">${esc(N[i])}</div>${tr&&tr[i]?cardEl(tr[i]):'<span class="pcph"></span>'}</div>`).join('')}</div>`;
    /* عقود اللمّات الأربعة */
    const runTrick=async(C,ci)=>{const dk=mkDeck(),H=[0,1,2,3].map(i=>sortHand(dk.slice(i*13,i*13+13)));let leader=ci%4;
      const botCard=(s,led,tr)=>{const h=H[s],f=h.filter(c=>c.s===led),L=led<0||!f.length?h:f;
        if(led<0){let pool=h;if(C.id==='king'&&h.some(c=>c.s===1&&c.r===13)&&h.some(c=>c.s!==1))pool=h.filter(c=>c.s!==1);return [...pool].sort((a,b)=>a.r-b.r)[0]}
        const winI=trWinner(tr,led,-1),winC=tr[winI];
        const safe=L.filter(c=>c.s===winC.s&&c.r<winC.r);
        let pickc=safe.length?[...safe].sort((a,b)=>b.r-a.r)[0]:[...L].sort((a,b)=>b.r-a.r)[0];
        if(C.id==='king'&&pickc.s===1&&pickc.r===13){const alt=L.filter(c=>!(c.s===1&&c.r===13));if(alt.length)pickc=[...alt].sort((a,b)=>a.r-b.r)[0]}
        return pickc};
      for(let t=0;t<13&&ok();t++){const tr=[null,null,null,null];let led=-1;
        for(let k=0;k<4;k++){const s=(leader+k)%4;let c;
          if(isH(s)){if(cfg.h>1)await handoff(el,N[s]);if(!ok())return;
            const f0=H[s].filter(x=>x.s===led),f=led<0||!f0.length?H[s]:f0,okm=H[s].map(x=>f.includes(x));
            el.innerHTML=scoreBar()+`<div class="panel" style="padding:10px"><b>${C.n}</b> <span class="muted">· ${C.d}</span></div>`+tableHtml(tr)+`<div class="panel" style="padding:10px">دورك يا ${esc(N[s])}${led>=0?' · لازم تلعب '+SUITS[led]+' لو معاك':''}</div>`+handHtml(H[s],okm);
            const i=await pickIdx(el);if(!ok())return;if(!okm[i])return;c=H[s].splice(i,1)[0]}
          else{el.innerHTML=scoreBar()+`<div class="panel" style="padding:10px"><b>${C.n}</b></div>`+tableHtml(tr)+`<div class="panel" style="padding:10px">${esc(N[s])} بيلعب...</div>`+(cfg.h===1?handHtml(H[0],H[0].map(()=>false)):'');await sleep(650);if(!ok())return;c=botCard(s,led,tr);H[s].splice(H[s].indexOf(c),1)}
          tr[s]=c;if(led<0)led=c.s;beep(400,.05)}
        const w=trWinner(tr,led,-1);tot[w]+=C.pts(tr,w);
        el.innerHTML=scoreBar()+`<div class="panel" style="padding:10px"><b>${C.n}</b></div>`+tableHtml(tr)+`<div class="panel" style="padding:10px"><b class="gold">${esc(N[w])} خد اللمّة</b>${C.pts(tr,w)?` <span class="bad">(${C.pts(tr,w)})</span>`:''}</div>`+(cfg.h===1?handHtml(H[0],H[0].map(()=>false)):'');
        await sleep(1000);if(!ok())return;leader=w}};
    /* عقد تركس */
    const runTrix=async()=>{const dk=mkDeck(),H=[0,1,2,3].map(i=>sortHand(dk.slice(i*13,i*13+13)));
      const st=[0,1,2,3].map(()=>({on:false,lo:11,hi:11}));let turn=0,order=[];
      const legal=c=>st[c.s].on?(c.r===st[c.s].lo-1||c.r===st[c.s].hi+1):c.r===11;
      const board=(msg,hand,okm)=>{const rows=SUITS.map((S,s)=>{const cells=[];for(let r=14;r>=2;r--){const on=st[s].on&&r>=st[s].lo&&r<=st[s].hi;cells.push(`<span class="pc sm ${on?'':'off'} ${s===1||s===2?'rd':''}">${on?`<b>${RK(r)}</b>`:'·'}</span>`)}return `<div class="txrow"><span class="big" style="${s===1||s===2?'color:#ff6b6b':''}">${S}</span>${cells.join('')}</div>`}).join('');
        el.innerHTML=scoreBar()+`<div class="panel" style="padding:10px"><b>تركس 🃏</b> <span class="muted">· انزل بالترتيب حوالين الـ J</span></div><div class="panel txb">${rows}</div>${msg?`<div class="panel" style="padding:10px">${msg}</div>`:''}${hand?handHtml(hand,okm):''}`};
      while(ok()&&order.length<3){const s=turn,L=H[s].map(legal);
        if(isH(s)){if(cfg.h>1)await handoff(el,N[s]);if(!ok())return;
          if(L.some(x=>x)){board(`دورك يا ${esc(N[s])} — العب كارت`,H[s],L);const i=await pickIdx(el);if(!ok())return;if(!L[i])return;const c=H[s].splice(i,1)[0];
            if(!st[c.s].on){st[c.s]={on:true,lo:11,hi:11}}else if(c.r===st[c.s].hi+1)st[c.s].hi++;else st[c.s].lo--;beep(400,.05)}
          else{board(`${esc(N[s])} مفيش معاه كارت ينزله — باس`,cfg.h===1?H[0]:null,cfg.h===1?H[0].map(()=>false):null);await new Promise(r=>{const b=document.createElement('button');b.className='btn';b.textContent='كمّل';el.appendChild(b);b.onclick=r})}}
        else{board(`${esc(N[s])} بيفكر...`,cfg.h===1?H[0]:null,cfg.h===1?H[0].map(()=>false):null);await sleep(600);if(!ok())return;
          const li=H[s].findIndex((c,k)=>L[k]);
          if(li>=0){const c=H[s].splice(li,1)[0];if(!st[c.s].on){st[c.s]={on:true,lo:11,hi:11}}else if(c.r===st[c.s].hi+1)st[c.s].hi++;else st[c.s].lo--;beep(400,.05)}}
        if(H[s].length===0&&!order.includes(s)){order.push(s);const p=[200,150,100,50][order.length-1];tot[s]+=p;board(`🎉 ${esc(N[s])} خلّص كروته! <b class="gold">+${p}</b>`,cfg.h===1&&H[0].length?H[0]:null,cfg.h===1?H[0].map(()=>false):null);await sleep(1200);if(!ok())return}
        turn=(turn+1)%4}
      const lastS=[0,1,2,3].find(i=>!order.includes(i));if(lastS!==undefined&&lastS!==null&&!order.includes(lastS)){tot[lastS]+=50}};
    for(let ci=0;ci<5&&ok();ci++){const C=CTR[ci];
      await new Promise(r=>{el.innerHTML=scoreBar()+`<div class="panel pop"><div class="big">العقد ${ci+1} من ٥: ${C.n}</div><p class="muted" style="line-height:1.8">${C.d}</p></div><button class="btn" id="nx">ابدأ العقد</button>`;$('#nx').onclick=r});if(!ok())return;
      if(C.id==='trix')await runTrix();else await runTrick(C,ci);if(!ok())return}
    const best=Math.max(...tot),w=tot.indexOf(best);
    el.innerHTML=`<div class="panel pop"><div class="huge">🏆</div><div class="big gold">${esc(N[w])} كسب التركس!</div><div class="muted">${best} نقطة</div></div>`+scoreBar()+`<button class="btn" id="a">لعبة جديدة</button>`;$('#a').onclick=()=>openGame('trix')};
  setup();
});

/* ===== واحد وأربعين (41) ===== */
add('oneforty','واحد وأربعين','4️⃣','ألعاب كوتشينة','فرق · القلوب أتوت دايمًا · أول ٤١',el=>{
  const ok=alive();const cfg=Object.assign({h:1},store.get('fcfg',{}));
  const setup=()=>{store.set('fcfg',cfg);el.innerHTML=`<div class="panel"><div class="big">واحد وأربعين 4️⃣1️⃣</div><p class="muted" style="line-height:1.8">٤ لاعبين في فريقين (١+٣ ضد ٢+٤). القلوب ♥ أتوت طول الوقت. كل واحد يزايد على عدد اللمّات اللي هياخدها (١ لـ ١٣)، ومجموع مزايدة الفريق هو هدفه. لو الفريق حقق هدفه ياخد نقاط لمّاته، لو لأ بيخسر قيمة هدفه. أول فريق يوصل ٤١ يكسب.</p></div>
    <div class="panel row" style="justify-content:space-between"><b>عدد اللاعبين البشر</b><span>${stp('h',cfg.h)}</span></div><p class="muted" style="text-align:center">${cfg.h===1?'إنت لوحدك مع ٣ بوتات (شريكك بوت).':'بيتلعب على موبايل واحد: كل واحد وقت دوره ياخد الموبايل. الباقي بوتات.'}</p><button class="btn" id="go">ابدأ ▶️</button>`;
    wireStp(el,cfg,{h:[1,4]},setup);$('#go').onclick=play};
  const play=async()=>{const N=seatNames(cfg.h),isH=i=>i<cfg.h;let score=[0,0],dealer=rand(4);
    const TN=i=>`${N[i]} و ${N[i+2]}`;
    const head=info=>`<div class="panel" style="padding:10px"><div class="row" style="justify-content:space-around"><span>فريق ١<br><small class="muted">${esc(TN(0))}</small><br><b class="gold big">${score[0]}</b></span><span>فريق ٢<br><small class="muted">${esc(TN(1))}</small><br><b class="gold big">${score[1]}</b></span></div>${info?`<div class="muted" style="margin-top:6px">${info}</div>`:''}</div>`;
    const tableHtml=tr=>`<div class="seatrow">${[0,1,2,3].map(i=>`<div><div class="muted">${esc(N[i])}</div>${tr&&tr[i]?cardEl(tr[i]):'<span class="pcph"></span>'}</div>`).join('')}</div>`;
    const botBid=h=>{const tr=h.filter(c=>c.s===1).length,a=h.filter(c=>c.r===14&&c.s!==1).length,k=h.filter(c=>c.r===13&&c.s!==1).length;return Math.max(1,Math.min(13,Math.round(1.2+tr*.8+a*.9+k*.4)))};
    const legalOf=(h,led)=>{const f=h.filter(c=>c.s===led);return f.length?f:h};
    const botPlay=(seat,tr,led)=>{const L=legalOf(H[seat],led);
      if(led<0){const nt=H[seat].filter(c=>c.s!==1);const pool=nt.length?nt:H[seat];return [...pool].sort((a,b)=>b.r-a.r)[0]}
      const w=trWinner(tr,led,1),cur=tr[w];if(w%2===seat%2)return [...L].sort((a,b)=>(a.s===1)-(b.s===1)||a.r-b.r)[0];
      const wins=L.filter(c=>trBeats(c,cur,1));return wins.length?[...wins].sort((a,b)=>(a.s===1)-(b.s===1)||a.r-b.r)[0]:[...L].sort((a,b)=>(a.s===1)-(b.s===1)||a.r-b.r)[0]};
    let H;
    while(ok()&&score[0]<41&&score[1]<41){dealer=(dealer+1)%4;const dk=mkDeck();H=[0,1,2,3].map(i=>sortHand(dk.slice(i*13,i*13+13)));
      const bids=[0,0,0,0];
      for(let k=1;k<=4;k++){const s=(dealer+k)%4;
        if(isH(s)){if(cfg.h>1)await handoff(el,N[s]);if(!ok())return;
          el.innerHTML=head('المزايدة · القلوب ♥ أتوت')+`<div class="panel" style="padding:10px">${esc(N[s])}، هتاخد كام لمّة؟</div>`+handHtml(H[s],null)+`<div class="row">${[1,2,3,4,5,6,7,8,9,10,11,12,13].map(x=>`<button class="btn sm" data-b="${x}">${x}</button>`).join('')}</div>`;
          bids[s]=await new Promise(r=>$$('button[data-b]',el).forEach(x=>x.onclick=()=>r(+x.dataset.b)))}
        else{el.innerHTML=head('المزايدة')+`<div class="panel" style="padding:10px">${esc(N[s])} بيفكر...</div>`;await sleep(600);if(!ok())return;bids[s]=botBid(H[s]);
          el.innerHTML=head('المزايدة')+`<div class="panel" style="padding:10px">${esc(N[s])}: زايد <b class="gold">${bids[s]}</b></div>`;await sleep(500);if(!ok())return}}
      const tgt=[bids[0]+bids[2],bids[1]+bids[3]];const tricks=[0,0];let leader=(dealer+1)%4;
      for(let t=0;t<13&&ok();t++){const tr=[null,null,null,null];let led=-1;
        for(let k=0;k<4;k++){const s=(leader+k)%4;const info=`الأتوت ♥ دايمًا · لمّات: ${tricks[0]} - ${tricks[1]} · هدف فريقكما: ${tgt[s%2]}`;
          let c;
          if(isH(s)){if(cfg.h>1)await handoff(el,N[s]);if(!ok())return;const L=legalOf(H[s],led),okm=H[s].map(x=>L.includes(x));
            el.innerHTML=head(info)+tableHtml(tr)+`<div class="panel" style="padding:10px">دورك يا ${esc(N[s])}${led>=0?' · لازم تلعب '+SUITS[led]+' لو معاك':''}</div>`+handHtml(H[s],okm);
            const i=await pickIdx(el);if(!ok())return;if(!okm[i])return;c=H[s].splice(i,1)[0]}
          else{el.innerHTML=head(info)+tableHtml(tr)+`<div class="panel" style="padding:10px">${esc(N[s])} بيلعب...</div>`+(cfg.h===1?handHtml(H[0],H[0].map(()=>false)):'');await sleep(600);if(!ok())return;c=botPlay(s,tr,led);H[s].splice(H[s].indexOf(c),1)}
          tr[s]=c;if(led<0)led=c.s;beep(400,.05)}
        const w=trWinner(tr,led,1);tricks[w%2]++;
        el.innerHTML=head(`الأتوت ♥ · لمّات: ${tricks[0]} - ${tricks[1]}`)+tableHtml(tr)+`<div class="panel" style="padding:10px"><b class="gold">${esc(N[w])} كسب اللمّة</b></div>`;await sleep(1000);if(!ok())return;leader=w}
      const d0=tricks[0]>=tgt[0]?tricks[0]:-tgt[0],d1=tricks[1]>=tgt[1]?tricks[1]:-tgt[1];score[0]+=d0;score[1]+=d1;
      await new Promise(r=>{el.innerHTML=head()+`<div class="panel pop"><div class="big">نهاية الجولة</div><div class="muted">فريق ١: ${tricks[0]} لمّة (هدف ${tgt[0]}) → <b class="${d0<0?'bad':'good'}">${d0>0?'+':''}${d0}</b><br>فريق ٢: ${tricks[1]} لمّة (هدف ${tgt[1]}) → <b class="${d1<0?'bad':'good'}">${d1>0?'+':''}${d1}</b></div></div><button class="btn" id="nx">${score[0]>=41||score[1]>=41?'النتيجة النهائية':'الجولة الجاية'}</button>`;$('#nx').onclick=r});if(!ok())return}
    const w=score[0]>=score[1]?0:1;el.innerHTML=head()+`<div class="panel pop"><div class="huge">🏆</div><div class="big gold">فريق ${w+1} كسب!</div><div class="muted">${esc(TN(w))}</div></div><button class="btn" id="a">لعبة جديدة</button>`;$('#a').onclick=()=>openGame('oneforty')};
  setup();
});
