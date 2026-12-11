/* ===== بصرة (٢ لاعبين) ===== */
add('basra','بصرة','🃏','ألعاب كوتشينة','لاعبين · لمّ الكروت من الطاولة وعمل بصرة',el=>{
  const ok=alive();const cfg=Object.assign({h:1},store.get('bscfg',{}));
  if(!document.getElementById('bscss'))document.head.insertAdjacentHTML('beforeend',`<style id="bscss">
.bs-top{display:flex;gap:8px;align-items:stretch;margin-bottom:8px}
.bs-seat{flex:1;background:linear-gradient(180deg,#2b2454,#1c1737);border:1px solid #4a3f7d;border-radius:14px;padding:8px 6px;text-align:center;transition:.2s}
.bs-seat.act{border-color:#ffd54a;box-shadow:0 0 0 1px #ffd54a inset,0 0 14px #ffd54a33}
.bs-nm{font-weight:800;font-size:12px;margin-top:2px;color:#f3ecff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bs-num{font-size:22px;font-weight:900;color:#ffd54a;line-height:1.1;margin-top:3px}
.bs-lbl{font-size:10px;color:#b9aee0;line-height:1.5}
.bs-backs{display:flex;justify-content:center;margin-top:6px;height:22px;align-items:center}
.bs-bk{width:14px;height:20px;border-radius:3px;background:repeating-linear-gradient(45deg,#4b3f8f,#4b3f8f 3px,#3a3070 3px,#3a3070 6px);border:1px solid #6a5ab0;margin-left:-5px;box-shadow:0 1px 2px #0007}
.bs-bk:first-child{margin-left:0}
.bs-deck{width:64px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#191331;border:1px solid #3a3068;border-radius:14px;padding:6px 2px}
.bs-deck .n{font-weight:900;color:#ffd54a;font-size:17px;line-height:1}
.bs-deck .l{font-size:10px;color:#b9aee0}
.bs-deck .stk{position:relative;width:26px;height:34px;margin-bottom:4px}
.bs-deck .stk i{position:absolute;inset:0;border-radius:4px;background:linear-gradient(140deg,#4b3f8f,#2a2358);border:1px solid #6a5ab0;box-shadow:0 1px 3px #0008}
.bs-deck .stk i:nth-child(2){transform:translate(2px,-2px)}
.bs-deck .stk i:nth-child(3){transform:translate(4px,-4px)}
.bs-msg{background:linear-gradient(180deg,#2b2454,#1c1737);border:1px solid #4a3f7d;border-radius:12px;padding:8px 10px;text-align:center;font-size:13px;margin:8px 0;color:#efe9ff}
.bs-log{background:#191331;border:1px solid #3a3068;border-radius:10px;padding:6px 9px;margin:6px 0;font-size:12px;line-height:1.75;color:#cfc4ee}
</style>`);
  const setup=()=>{store.set('bscfg',cfg);el.innerHTML=`<div class="panel"><div class="big">بصرة 🃏</div><p class="muted" style="line-height:1.8">لاعبين. كل واحد ٤ كروت والطاولة ٤. العب كارت: يلمّ الكروت اللي بنفس رقمه، أو كروت أرقام مجموعها مع كارتك ١١ (الأس = ١). الولد (J) يلمّ الطاولة كلها. لو لمّيت الطاولة كلها بكارت غير الولد دي <b>بصرة</b> (+١٠). في الآخر: الأكتر كروتًا +٣٠، وسبعة الديناري +٣.</p></div><div class="panel row" style="justify-content:space-between"><b>عدد اللاعبين البشر</b><span>${stp('h',cfg.h)}</span></div><p class="muted" style="text-align:center">${cfg.h===1?'إنت ضد بوت.':'اتنين على موبايل واحد بالتمرير.'}</p><button class="btn" id="go">ابدأ ▶️</button>`;wireStp(el,cfg,{h:[1,2]},setup);$('#go').onclick=play};
  const val=c=>c.r===14?1:(c.r<=10?c.r:0);
  const opts=(c,tb)=>{const o=[];if(c.r===11){if(tb.length)o.push(tb.map((_,i)=>i));return o}
    const same=tb.map((x,i)=>x.r===c.r?i:-1).filter(i=>i>=0);if(same.length)o.push(same);
    const v=val(c);if(v){const need=11-v;const idx=tb.map((x,i)=>val(x)?i:-1).filter(i=>i>=0);
      for(let m=1;m<1<<idx.length;m++){let s=0,sub=[];idx.forEach((ti,k)=>{if(m>>k&1){s+=val(tb[ti]);sub.push(ti)}});if(s===need&&!o.some(q=>q.length===sub.length&&q.every(x=>sub.includes(x))))o.push(sub)}}
    return o};
  const play=async()=>{const N=cfg.h===2?(()=>{const p=players();return[p[0]||'لاعب 1',p[1]||'لاعب 2']})():[(players()[0]||'إنت'),'سيف 🤖'];
    const isH=i=>i<cfg.h;const dk=mkDeck();let tb=dk.splice(0,4);const cap=[[],[]],bs=[0,0];let last=-1,log=[];
    const pushLog=e=>{log.unshift(e);if(log.length>3)log.pop()};
    const hands=[[],[]];
    const backFan=k=>Array.from({length:Math.min(k,4)},()=>'<i class="bs-bk"></i>').join('');
    const capStack=i=>`<div class="bs-num">${cap[i].length}</div><div class="bs-lbl">كارت · بصرة ${bs[i]}</div>`;
    /* ---- رسم الكروت على كانفس ---- */
    const W=330,PAD=12,TW=44,TC=64,TG=5,HW=56,HC=82,HG=8,COLS=6;
    const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    const drawCard=(x,y,w,h,card,hot)=>{
      const f=w/56;
      rr(ctx,x+2,y+3,w,h,7);ctx.fillStyle='rgba(0,0,0,.38)';ctx.fill();
      const g=ctx.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#e6e1f4');
      rr(ctx,x,y,w,h,7);ctx.fillStyle=g;ctx.fill();
      ctx.lineWidth=hot?2.6:1.3;ctx.strokeStyle=hot?'#ffd54a':'rgba(0,0,0,.28)';ctx.stroke();
      const col=(card.s===1||card.s===2)?'#e53935':'#1f2937';
      ctx.fillStyle=col;ctx.textAlign='left';ctx.textBaseline='top';
      ctx.font='bold '+Math.round(15*f)+'px system-ui,-apple-system,sans-serif';
      ctx.fillText(RK(card.r),x+4*f,y+3*f);
      ctx.font=Math.round(12*f)+'px system-ui,-apple-system,sans-serif';
      ctx.fillText(SUITS[card.s],x+4*f,y+19*f);
      ctx.textAlign='right';ctx.textBaseline='bottom';ctx.globalAlpha=.92;
      ctx.font=Math.round(26*f)+'px system-ui,-apple-system,sans-serif';
      ctx.fillText(SUITS[card.s],x+w-4*f,y+h-3*f);ctx.globalAlpha=1;
      ctx.textAlign='left';ctx.textBaseline='alphabetic';
    };
    let ctx=null,hRects=[],hH=0;
    const layout=()=>{
      const n=tb.length;const rows=Math.max(1,Math.ceil(n/COLS));
      const tH=n?PAD*2+rows*TC+(rows-1)*TG:96;
      return {tH,rows};
    };
    const paint=(o)=>{
      const cv=$('#bsc',el);if(!cv)return;ctx=cv.getContext('2d');
      const hand=o.hand||[],L=layout();
      hH=hand.length?26+HC+12:10;
      const H=L.tH+hH;
      cv.width=W*2;cv.height=H*2;cv.style.height='auto';
      ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,W,H);
      const felt=ctx.createRadialGradient(W/2,L.tH*0.35,20,W/2,L.tH*0.6,W*0.85);
      felt.addColorStop(0,'#2f8a5b');felt.addColorStop(.6,'#16512f');felt.addColorStop(1,'#0d3320');
      rr(ctx,0,0,W,L.tH,16);ctx.fillStyle=felt;ctx.fill();
      ctx.lineWidth=2;ctx.strokeStyle='rgba(255,213,79,.30)';rr(ctx,5,5,W-10,L.tH-10,12);ctx.stroke();
      if(!tb.length){
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
        ctx.font='13px system-ui,-apple-system,sans-serif';ctx.fillStyle='#bfe9cf';
        ctx.fillText('الطاولة فاضية',W/2,L.tH/2);ctx.textAlign='left';ctx.direction='ltr';
      }
      for(let i=0;i<tb.length;i++){
        const r=Math.floor(i/COLS),c=i%COLS,cnt=Math.min(COLS,tb.length-r*COLS);
        const x=(W-(cnt*TW+(cnt-1)*TG))/2+c*(TW+TG),y=PAD+r*(TC+TG);
        drawCard(x,y,TW,TC,tb[i],o.hot&&o.hot.has(i));
      }
      hRects=[];
      if(hand.length){
        const y0=L.tH+26;
        rr(ctx,0,L.tH+6,W,H-L.tH-6,14);ctx.fillStyle='#1b1638';ctx.fill();
        ctx.lineWidth=1.4;ctx.strokeStyle='rgba(255,213,79,.28)';ctx.stroke();
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
        ctx.font='12px system-ui,-apple-system,sans-serif';ctx.fillStyle='rgba(255,255,255,.60)';
        ctx.fillText('إيدك ('+hand.length+')',W/2,L.tH+16);ctx.textAlign='left';ctx.direction='ltr';
        const tw=hand.length*HW+(hand.length-1)*HG,x0=(W-tw)/2;
        for(let i=0;i<hand.length;i++){
          const x=x0+i*(HW+HG);
          drawCard(x,y0,HW,HC,hand[i],false);
          hRects.push({x:x,y:y0,w:HW,h:HC});
        }
      }
    };
    const view=(o)=>{
      o=o||{};
      el.innerHTML=`
      <div class="bs-top">
        <div class="bs-seat ${o.me===1?'act':''}"><div class="bs-nm">${esc(N[1])}</div>${capStack(1)}<div class="bs-backs">${hands[1].length?backFan(hands[1].length):''}</div></div>
        <div class="bs-deck"><div class="stk"><i></i><i></i><i></i></div><div class="n">${dk.length}</div><div class="l">الكومة</div></div>
        <div class="bs-seat ${o.me===0?'act':''}"><div class="bs-nm">${esc(N[0])}</div>${capStack(0)}</div>
      </div>
      <canvas id="bsc" style="width:100%;max-width:340px;display:block;margin:0 auto;border-radius:16px"></canvas>
      ${o.msg?`<div class="bs-msg">${o.msg}</div>`:''}
      ${log.length?`<div class="bs-log">${log.map(e=>`<div>${esc(N[e.me])}: ${e.took.length?(('لمّ '+(e.took.length===1?'كارت':e.took.length===2?'كارتين':e.took.length+' كروت'))+(e.basra?' · بصرة!':'')+(e.took.length<=4?` <span dir="ltr">${e.took.map(c=>RK(c.r)+SUITS[c.s]).join(' ')}</span>`:'')):`رمى <span dir="ltr">${RK(e.c.r)}${SUITS[e.c.s]}</span>`}</div>`).join('')}</div>`:''}${o.extra||''}`;
      paint(o);
    };
    const pickCard=()=>new Promise(r=>{
      const cv=$('#bsc',el);if(!cv)return r(0);
      cv.addEventListener('click',ev=>{
        const b=cv.getBoundingClientRect();
        const x=(ev.clientX-b.left)/b.width*W,y=(ev.clientY-b.top)/b.height*(cv.height/2);
        for(let i=0;i<hRects.length;i++){const q=hRects[i];
          if(x>=q.x-4&&x<=q.x+q.w+4&&y>=q.y-6&&y<=q.y+q.h+4){beep(600,.04);r(i);return}}
      });
    });
    const take=(me,c,set)=>{const got=set.map(i=>tb[i]);tb=tb.filter((_,i)=>!set.includes(i));const isBs=!tb.length&&c.r!==11;cap[me].push(c,...got);last=me;if(isBs)bs[me]++;pushLog({me,c,took:got,basra:isBs})};
    while(ok()&&(dk.length||hands[0].length||hands[1].length)){
      if(!hands[0].length&&!hands[1].length){hands[0]=sortHand(dk.splice(0,4));hands[1]=sortHand(dk.splice(0,4))}
      for(let me=0;me<2&&ok();me++){if(!hands[me].length)continue;const hand=hands[me];
        if(isH(me)){if(cfg.h>1)await handoff(el,N[me]);if(!ok())return;
          const hot=new Set();hand.forEach(c=>opts(c,tb).forEach(s=>s.forEach(i=>hot.add(i))));
          view({msg:`دورك يا ${esc(N[me])} — دوس على كارت من إيدك`,hand,me,hot});const i=await pickCard();if(!ok())return;const c=hand.splice(i,1)[0];const o=opts(c,tb);
          if(!o.length){tb.push(c);pushLog({me,c,took:[]})}
          else if(o.length===1)take(me,c,o[0]);
          else{view({msg:`الكارت ${RK(c.r)}${SUITS[c.s]} يلمّ أكتر من طريقة — اختار:`,hand,me,extra:`<div class="col">${o.map((s,k)=>`<button class="btn sm alt" data-o="${k}">${s.map(x=>RK(tb[x].r)+SUITS[tb[x].s]).join(' + ')}</button>`).join('')}</div>`});const k=await new Promise(r=>$$('button[data-o]',el).forEach(b=>b.onclick=()=>r(+b.dataset.o)));if(!ok())return;take(me,c,o[k])}}
        else{view({msg:`${esc(N[me])} بيلعب...`,hand:cfg.h===1?hands[0]:null,me});await sleep(800);if(!ok())return;
          let best=null;hand.forEach((c,i)=>opts(c,tb).forEach(s=>{const sc=s.length+(s.length===tb.length&&c.r!==11?6:0)-(c.r===11&&tb.length<3?5:0);if(!best||sc>best.sc)best={i,s,sc}}));
          if(best){const c=hand.splice(best.i,1)[0];take(me,c,best.s)}else{const i=hand.map((c,k)=>k).sort((a,b)=>hand[a].r-hand[b].r)[0];const cc=hand.splice(i,1)[0];tb.push(cc);pushLog({me,c:cc,took:[]})}}
        beep(450,.05);view({hand:cfg.h===1?hands[0]:null,me:1-me});}}
    if(tb.length&&last>=0)cap[last].push(...tb);
    const pts=[0,1].map(i=>bs[i]*10+(cap[i].some(c=>c.s===2&&c.r===7)?3:0));if(cap[0].length>cap[1].length)pts[0]+=30;else if(cap[1].length>cap[0].length)pts[1]+=30;
    const w=pts[0]===pts[1]?-1:pts[0]>pts[1]?0:1;
    el.innerHTML=`<div class="panel pop"><div class="huge">${w<0?'🤝':'🏆'}</div><div class="big gold">${w<0?'تعادل':esc(N[w])+' كسب!'}</div><div class="muted">${N.map((x,i)=>`${esc(x)}: ${pts[i]} نقطة (${cap[i].length} كارت · ${bs[i]} بصرة)`).join('<br>')}</div></div><button class="btn" id="a">لعبة جديدة</button>`;$('#a').onclick=()=>openGame('basra')};
  setup();
});
