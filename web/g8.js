/* ===== واحد وأربعين (41) ===== */
add('spades','سبيد','♠️','ألعاب كوتشينة','فرق · البستوني أتوت دايمًا · أول ٥٠',el=>{
  const ok=alive();const cfg=Object.assign({h:1},store.get('scfg',{}));
  const setup=()=>{store.set('scfg',cfg);el.innerHTML=`<div class="panel"><div class="big">سبيد ♠️</div><p class="muted" style="line-height:1.8">٤ لاعبين في فريقين (١+٣ ضد ٢+٤). البستوني ♠ أتوت طول الوقت. كل واحد يزايد على عدد اللمّات اللي هياخدها (١ لـ ١٣)، ومجموع مزايدة الفريق هو هدفه. لو الفريق حقق هدفه ياخد نقاط لمّاته، لو لأ بيخسر قيمة هدفه. أول فريق يوصل ٥٠ يكسب.</p></div>
    <div class="panel row" style="justify-content:space-between"><b>عدد اللاعبين البشر</b><span>${stp('h',cfg.h)}</span></div><p class="muted" style="text-align:center">${cfg.h===1?'إنت لوحدك مع ٣ بوتات (شريكك بوت).':'بيتلعب على موبايل واحد: كل واحد وقت دوره ياخد الموبايل. الباقي بوتات.'}</p><button class="btn" id="go">ابدأ ▶️</button>`;
    wireStp(el,cfg,{h:[1,4]},setup);$('#go').onclick=play};
  const play=async()=>{const N=seatNames(cfg.h),isH=i=>i<cfg.h;let score=[0,0],dealer=rand(4);
    let rounds=0,over=false,finished=false,lastLine='';let auto=!!window.__spAuto;
    const best0=store.get('spbest',0);
    const plPt=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':(n<=10?n+' نقاط':n+' نقطة');
    const plRound=n=>n===0?'ولا جولة':n===1?'جولة واحدة':n===2?'جولتين':(n<=10?n+' جولات':n+' جولة');
    const S=ms=>auto?70:ms;
    const num=n=>String.fromCharCode(0x2066)+String(n)+String.fromCharCode(0x2069);
    const TN=i=>`${N[i]} و ${N[i+2]}`;
    const head=info=>`<div class="panel" style="padding:10px"><div class="row" style="justify-content:space-around"><span>فريق ١<br><small class="muted">${esc(TN(0))}</small><br><b class="gold big" dir="ltr" style="display:inline-block">${num(score[0])}</b></span><span>فريق ٢<br><small class="muted">${esc(TN(1))}</small><br><b class="gold big" dir="ltr" style="display:inline-block">${num(score[1])}</b></span></div>${info?`<div class="muted" style="margin-top:6px">${info}</div>`:''}</div>`;
    const tableHtml=tr=>`<div class="seatrow">${[0,1,2,3].map(i=>`<div><div class="muted">${esc(N[i])}</div>${tr&&tr[i]?cardEl(tr[i]):'<span class="pcph"></span>'}</div>`).join('')}</div>`;
    const botBid=h=>{const tr=h.filter(c=>c.s===0).length,a=h.filter(c=>c.r===14&&c.s!==0).length,k=h.filter(c=>c.r===13&&c.s!==0).length;return Math.max(1,Math.min(13,Math.round(1.2+tr*.8+a*.9+k*.4)))};
    const legalOf=(h,led)=>{const f=h.filter(c=>c.s===led);return f.length?f:h};
    const botPlay=(seat,tr,led)=>{const L=legalOf(H[seat],led);
      if(led<0){const nt=H[seat].filter(c=>c.s!==0);const pool=nt.length?nt:H[seat];return [...pool].sort((a,b)=>b.r-a.r)[0]}
      const w=trWinner(tr,led,0),cur=tr[w];if(w%2===seat%2)return [...L].sort((a,b)=>(a.s===0)-(b.s===0)||a.r-b.r)[0];
      const wins=L.filter(c=>trBeats(c,cur,0));return wins.length?[...wins].sort((a,b)=>(a.s===0)-(b.s===0)||a.r-b.r)[0]:[...L].sort((a,b)=>(a.s===0)-(b.s===0)||a.r-b.r)[0]};
    const finish=(force)=>{
      if(finished&&!force)return;finished=true;over=true;
      const tie=score[0]===score[1],w=score[0]>score[1]?0:1,margin=Math.abs(score[0]-score[1]);
      const stored=store.get('spbest',0);
      const rec=!tie&&margin>stored;if(rec)store.set('spbest',margin);
      const bestNow=Math.max(stored,rec?margin:0);
      const title=tie?'تعادل!':'فريق '+(w===0?'١':'٢')+' كسب!';
      const l1='فريق ١: '+num(score[0])+' — فريق ٢: '+num(score[1]);
      const l2='عدد الجولات: '+plRound(rounds);
      const l3='أحسن فارق فوز عندك: '+plPt(bestNow);
      lastLine='سبيد ♠ · '+title+' · '+l1+' · '+l2;
      el.innerHTML=head();
      el.insertAdjacentHTML('afterbegin',`<div class="panel" id="spCard" style="text-align:center;margin:0 0 8px;padding:12px 10px">
        <div class="big ${tie?'gold':'good'}" id="spT" style="font-size:17px">${title}</div>
        <div class="muted" id="spL" style="font-size:12.5px;margin-top:5px;line-height:1.75">${l1}<br>${l2}<br>${l3}</div>
        ${tie?'':'<div class="muted" style="margin-top:6px;font-size:12px">'+esc(TN(w))+'</div>'}
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn" id="spA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">لعبة جديدة</button>
          <button class="btn alt" id="spSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
        </div></div>`);
      const ab=$('#spA');if(ab)ab.onclick=()=>openGame('spades');
      const sb=$('#spSh');if(sb)sb.onclick=()=>{try{shareResult('spades',lastLine)}catch(e){}}};
    window.__sp=()=>({auto:v=>{auto=!!v;return auto},score:()=>[score[0],score[1]],rounds:()=>rounds,over:()=>over,best:()=>store.get('spbest',0),best0:best0,
      card:()=>{const c=$('#spCard');return c?c.innerText:''},
      cardFirst:()=>{const c=$('#spCard');return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
      line:()=>lastLine,
      share:()=>{const b=$('#spSh');if(b){b.click();return true}return false},
      finishNow:(a,b,r)=>{if(typeof r==='number')rounds=r;score=[a,b];finish(true);return true}});
    let H;
    while(ok()&&score[0]<50&&score[1]<50){rounds++;dealer=(dealer+1)%4;const dk=mkDeck();H=[0,1,2,3].map(i=>sortHand(dk.slice(i*13,i*13+13)));
      const bids=[0,0,0,0];
      for(let k=1;k<=4;k++){const s=(dealer+k)%4;
        if(isH(s)){if(cfg.h>1&&!auto)await handoff(el,N[s]);if(!ok())return;
          el.innerHTML=head('المزايدة · البستوني ♠ أتوت')+`<div class="panel" style="padding:10px">${esc(N[s])}، هتاخد كام لمّة؟</div>`+handHtml(H[s],null)+`<div class="row">${[1,2,3,4,5,6,7,8,9,10,11,12,13].map(x=>`<button class="btn sm" data-b="${x}">${x}</button>`).join('')}</div>`;
          if(auto){await sleep(70);bids[s]=1}
          else bids[s]=await new Promise(r=>$$('button[data-b]',el).forEach(x=>x.onclick=()=>r(+x.dataset.b)))}
        else{el.innerHTML=head('المزايدة')+`<div class="panel" style="padding:10px">${esc(N[s])} بيفكر...</div>`;await sleep(S(600));if(!ok())return;bids[s]=botBid(H[s]);
          el.innerHTML=head('المزايدة')+`<div class="panel" style="padding:10px">${esc(N[s])}: زايد <b class="gold">${bids[s]}</b></div>`;await sleep(S(500));if(!ok())return}}
      const tgt=[bids[0]+bids[2],bids[1]+bids[3]];const tricks=[0,0];let leader=(dealer+1)%4;
      for(let t=0;t<13&&ok();t++){const tr=[null,null,null,null];let led=-1;
        for(let k=0;k<4;k++){const s=(leader+k)%4;const info=`الأتوت ♠ دايمًا · لمّات: ${tricks[0]} - ${tricks[1]} · هدف فريقكما: ${tgt[s%2]}`;
          let c;
          if(isH(s)){if(cfg.h>1&&!auto)await handoff(el,N[s]);if(!ok())return;const L=legalOf(H[s],led),okm=H[s].map(x=>L.includes(x));
            el.innerHTML=head(info)+tableHtml(tr)+`<div class="panel" style="padding:10px">دورك يا ${esc(N[s])}${led>=0?' · لازم تلعب '+SUITS[led]+' لو معاك':''}</div>`+handHtml(H[s],okm);
            let i;
            if(auto){await sleep(60);i=okm.indexOf(true)}
            else i=await pickIdx(el);
            if(!ok())return;if(!okm[i])return;c=H[s].splice(i,1)[0]}
          else{el.innerHTML=head(info)+tableHtml(tr)+`<div class="panel" style="padding:10px">${esc(N[s])} بيلعب...</div>`+(cfg.h===1?handHtml(H[0],H[0].map(()=>false)):'');await sleep(S(600));if(!ok())return;c=botPlay(s,tr,led);H[s].splice(H[s].indexOf(c),1)}
          tr[s]=c;if(led<0)led=c.s;beep(400,.05)}
        const w=trWinner(tr,led,0);tricks[w%2]++;
        el.innerHTML=head(`الأتوت ♠ · لمّات: ${tricks[0]} - ${tricks[1]}`)+tableHtml(tr)+`<div class="panel" style="padding:10px"><b class="gold">${esc(N[w])} كسب اللمّة</b></div>`;await sleep(S(1000));if(!ok())return;leader=w}
      const d0=tricks[0]>=tgt[0]?tricks[0]:-tgt[0],d1=tricks[1]>=tgt[1]?tricks[1]:-tgt[1];score[0]+=d0;score[1]+=d1;
      await new Promise(r=>{el.innerHTML=head()+`<div class="panel pop"><div class="big">نهاية الجولة</div><div class="muted">فريق ١: ${tricks[0]} لمّة (هدف ${tgt[0]}) → <b class="${d0<0?'bad':'good'}" dir="ltr" style="display:inline-block">${d0>0?'+':''}${num(d0)}</b><br>فريق ٢: ${tricks[1]} لمّة (هدف ${tgt[1]}) → <b class="${d1<0?'bad':'good'}" dir="ltr" style="display:inline-block">${d1>0?'+':''}${num(d1)}</b></div></div><button class="btn" id="nx">${score[0]>=50||score[1]>=50?'النتيجة النهائية':'الجولة الجاية'}</button>`;$('#nx').onclick=r;if(auto)setTimeout(()=>{const b=$('#nx');if(b)b.click()},90)});if(!ok())return}
    finish()};
  setup();
});

/* ===== هارتس (Hearts) ===== */
add('hearts','هارتس','♥️','ألعاب كوتشينة','كل واحد لنفسه · اهرب من القلوب وبنت البستوني',el=>{
  const ok=alive();const cfg=Object.assign({h:1},store.get('hcfg',{}));
  const setup=()=>{store.set('hcfg',cfg);el.innerHTML=`<div class="panel"><div class="big">هارتس ♥️</div><p class="muted" style="line-height:1.8">٤ لاعبين، كل واحد لنفسه. الهدف إنك تاخد أقل نقاط: كل قلب ♥ = ١ نقطة، وبنت البستوني Q♠ = ١٣ نقطة. اللعبة بتخلص لما حد يوصل ٥٠ نقطة، واللي معاه أقل نقاط يكسب. لو حد أخد كل القلوب وبنت البستوني (تصويب القمر) الباقيين ياخدوا ٢٦ نقطة.</p></div><div class="panel row" style="justify-content:space-between"><b>عدد اللاعبين البشر</b><span>${stp('h',cfg.h)}</span></div><p class="muted" style="text-align:center">${cfg.h===1?'إنت لوحدك ضد ٣ بوتات.':'بيتلعب على موبايل واحد: كل واحد وقت دوره ياخد الموبايل. الباقي بوتات.'}</p><button class="btn" id="go">ابدأ ▶️</button>`;wireStp(el,cfg,{h:[1,4]},setup);$('#go').onclick=play};
  const play=async()=>{const N=seatNames(cfg.h),isH=i=>i<cfg.h,tot=[0,0,0,0];let rnd=0;
    const bar=()=>`<div class="panel" style="padding:10px"><div class="seatrow">${N.map((x,i)=>`<div><div class="muted">${esc(x)}</div><b class="gold">${tot[i]}</b></div>`).join('')}</div></div>`;
    const tableHtml=tr=>`<div class="seatrow">${[0,1,2,3].map(i=>`<div><div class="muted">${esc(N[i])}</div>${tr&&tr[i]?cardEl(tr[i]):'<span class="pcph"></span>'}</div>`).join('')}</div>`;
    const pts=c=>c.s===1?1:(c.s===0&&c.r===12?13:0);
    while(ok()&&Math.max(...tot)<50){rnd++;const dk=mkDeck(),H=[0,1,2,3].map(i=>sortHand(dk.slice(i*13,i*13+13)));
      const taken=[[],[],[],[]];let leader=H.findIndex(h=>h.some(c=>c.s===3&&c.r===2)),broken=false;
      for(let t=0;t<13&&ok();t++){const tr=[null,null,null,null];let led=-1;
        for(let k=0;k<4;k++){const s=(leader+k)%4;
          const legal=h=>{if(t===0&&k===0)return h.filter(c=>c.s===3&&c.r===2);const f=h.filter(c=>c.s===led);if(led>=0)return f.length?f:h;const nh=h.filter(c=>c.s!==1);return broken||!nh.length?h:nh};
          let c;const L=legal(H[s]);
          if(isH(s)){if(cfg.h>1)await handoff(el,N[s]);if(!ok())return;const okm=H[s].map(x=>L.includes(x));
            el.innerHTML=bar()+`<div class="panel" style="padding:10px">جولة ${rnd} · لمّة ${t+1}</div>`+tableHtml(tr)+`<div class="panel" style="padding:10px">دورك يا ${esc(N[s])}${led>=0?' · لازم تلعب '+SUITS[led]+' لو معاك':''}</div>`+handHtml(H[s],okm);
            const i=await pickIdx(el);if(!ok())return;if(!okm[i])return;c=H[s].splice(i,1)[0]}
          else{el.innerHTML=bar()+tableHtml(tr)+`<div class="panel" style="padding:10px">${esc(N[s])} بيلعب...</div>`+(cfg.h===1?handHtml(H[0],H[0].map(()=>false)):'');await sleep(600);if(!ok())return;
            let pool=[...L];
            if(led<0)c=[...pool].sort((a,b)=>a.r-b.r)[0];
            else{const w=trWinner(tr,led,-1),wc=tr[w];const fol=pool.filter(x=>x.s===led);
              if(fol.length){const low=fol.filter(x=>x.r<wc.r);c=low.length?[...low].sort((a,b)=>b.r-a.r)[0]:[...fol].sort((a,b)=>b.r-a.r)[0];
                if(!low.length&&tr.filter(Boolean).length<3&&fol.length>1)c=[...fol].sort((a,b)=>a.r-b.r)[0]}
              else c=[...pool].sort((a,b)=>(pts(b)-pts(a))||b.r-a.r)[0]}
            H[s].splice(H[s].indexOf(c),1)}
          tr[s]=c;if(led<0)led=c.s;if(c.s===1)broken=true;beep(400,.05)}
        const w=trWinner(tr,led,-1);taken[w].push(...tr);
        el.innerHTML=bar()+tableHtml(tr)+`<div class="panel" style="padding:10px"><b class="gold">${esc(N[w])} خد اللمّة</b></div>`;await sleep(900);if(!ok())return;leader=w}
      const rp=taken.map(a=>a.reduce((x,c)=>x+pts(c),0));const moon=rp.findIndex(p=>p===26);
      const add2=moon>=0?rp.map((_,i)=>i===moon?0:26):rp;add2.forEach((p,i)=>tot[i]+=p);
      await new Promise(r=>{el.innerHTML=`<div class="panel pop"><div class="big">نهاية الجولة ${rnd}</div>${moon>=0?`<div class="gold big">🌙 ${esc(N[moon])} صوّب القمر!</div>`:''}<div class="muted">${N.map((x,i)=>`${esc(x)}: +${add2[i]}`).join('<br>')}</div></div>`+bar()+`<button class="btn" id="nx">${Math.max(...tot)>=50?'النتيجة النهائية':'الجولة الجاية'}</button>`;$('#nx').onclick=r});if(!ok())return}
    const best=Math.min(...tot),w=tot.indexOf(best);
    el.innerHTML=`<div class="panel pop"><div class="huge">🏆</div><div class="big gold">${esc(N[w])} كسب!</div><div class="muted">${best} نقطة (الأقل)</div></div>`+bar()+`<button class="btn" id="a">لعبة جديدة</button>`;$('#a').onclick=()=>openGame('hearts')};
  setup();
});
