/* ===== كوتشينة: محرك مشترك ===== */
const SUITS=['♠','♥','♦','♣'],RK=r=>({11:'J',12:'Q',13:'K',14:'A'}[r]||r);
const mkDeck=()=>shuffle(SUITS.flatMap((_,s)=>Array.from({length:13},(_,i)=>({s,r:i+2}))));
const cardEl=(c,x)=>`<span class="pc ${c.s===1||c.s===2?'rd':''} ${x||''}"><b>${RK(c.r)}</b><i>${SUITS[c.s]}</i></span>`;
const backEl=()=>`<span class="pc back">🂠</span>`;
const sortHand=h=>[...h].sort((a,b)=>a.s-b.s||b.r-a.r);
const handHtml=(h,ok,sel)=>`<div class="hand">${h.map((c,i)=>`<button class="pcb ${sel&&sel.has(i)?'up':''}" data-i="${i}" ${ok&&!ok[i]?'disabled':''}>${cardEl(c)}</button>`).join('')}</div>`;
const BOTN=['سيف 🤖','ريان 🤖','هادي 🤖'];
const seatNames=h=>{const ps=players();return Array.from({length:4},(_,i)=>i<h?(ps[i]||'لاعب '+(i+1)):BOTN[i-h]||'بوت')};
const handoff=(el,name)=>new Promise(r=>{el.innerHTML=`<div class="panel"><div class="muted">مرّر الموبايل إلى</div><div class="huge gold">${esc(name)}</div><div class="muted">وبقية اللاعبين يبعدوا عيونهم 🙈</div></div><button class="btn" id="hk">أنا ${esc(name)}، اعرض كروتي</button>`;$('#hk').onclick=r});
const pickIdx=(el)=>new Promise(r=>{$$('.pcb',el).forEach(b=>b.onclick=()=>r(+b.dataset.i))});

/* ===== طرنيب ===== */
function trWinner(tr,led,trump){let best=-1;for(let i=0;i<4;i++){const c=tr[i];if(!c)continue;if(best<0){best=i;continue}const b=tr[best];if(c.s===b.s?c.r>b.r:(c.s===trump&&b.s!==trump))best=i}return best}
function trBeats(a,b,trump){return a.s===b.s?a.r>b.r:(a.s===trump&&b.s!==trump)}
/* ===== طرنيب (طاولة كانفس) ===== */
add('tarneeb','طرنيب','♠️','ألعاب كوتشينة','4 لاعبين فريقين · مزايدة وأتوت',el=>{
  const ok=alive();const cfg=Object.assign({h:1},store.get('tcfg',{}));
  if(!document.getElementById('tncss'))document.head.insertAdjacentHTML('beforeend',`<style id="tncss">
.tn-sc{display:flex;justify-content:space-around;background:linear-gradient(180deg,#2b2454,#1c1737);border:1px solid #4a3f7d;border-radius:14px;padding:8px 6px;margin-bottom:8px}
.tn-sc>div{text-align:center;flex:1 1 0;min-width:0}
.tn-sc .l{font-size:10px;color:#b9aee0}
.tn-sc .n{font-size:20px;font-weight:900;color:#ffd54a;line-height:1.15}
.tn-sc .t{font-size:10px;color:#cdbff5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tn-info{background:linear-gradient(180deg,#2b2454,#1c1737);border:1px solid #4a3f7d;border-radius:12px;padding:7px 9px;text-align:center;font-size:12px;margin-bottom:8px;color:#efe9ff;line-height:1.6}
.tn-msg{background:linear-gradient(180deg,#2b2454,#1c1737);border:1px solid #4a3f7d;border-radius:12px;padding:8px 10px;text-align:center;font-size:13px;margin-top:8px;color:#efe9ff;line-height:1.65}
.tn-msg b{color:#ffd54a}
.tn-bids{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:8px 0}
.tn-bids .btn{margin:0;padding:13px 0;font-size:17px}
</style>`);
  const setup=()=>{store.set('tcfg',cfg);el.innerHTML=`<div class="panel"><div class="big">طرنيب ♠️</div><p class="muted" style="line-height:1.8">٤ لاعبين في فريقين (١+٣ ضد ٢+٤). كل واحد يزايد على عدد اللمّات (٧ لـ ١٣)، الأعلى يختار الأتوت. الفريق اللي يوصل ٣١ نقطة يكسب.</p></div>
    <div class="panel row" style="justify-content:space-between"><b>عدد اللاعبين البشر</b><span>${stp('h',cfg.h)}</span></div><p class="muted" style="text-align:center">${cfg.h===1?'إنت لوحدك مع ٣ بوتات (شريكك بوت).':'بيتلعب على موبايل واحد: كل واحد وقت دوره بياخد الموبايل ويشوف كروته. الباقي بوتات.'}</p><button class="btn" id="go">ابدأ ▶️</button>`;
    wireStp(el,cfg,{h:[1,4]},setup);$('#go').onclick=play};
  const play=async()=>{const N=seatNames(cfg.h);const isH=i=>i<cfg.h;let score=[0,0],dealer=rand(4);
    const TN=i=>`${N[i]} و ${N[i+2]}`;
    const head=(o)=>`<div class="tn-sc"><div><div class="l">فريق ١</div><div class="n">${score[0]}</div><div class="t">${esc(TN(0))}</div></div><div><div class="l">فريق ٢</div><div class="n">${score[1]}</div><div class="t">${esc(TN(1))}</div></div></div>${o.info?`<div class="tn-info">${o.info}</div>`:''}`;
    const botBid=(h,cur)=>{let hcp=0,len=[0,0,0,0];h.forEach(c=>{len[c.s]++;hcp+={14:4,13:3,12:2,11:1}[c.r]||0});const est=Math.floor(3+hcp/4.2+(Math.max(...len)-4)*.8+Math.random()*.9);const b=Math.min(13,est);return b>cur&&b>=7?b:0};
    const botTrump=h=>{const sc=[0,0,0,0];h.forEach(c=>{sc[c.s]+=3+({14:4,13:3,12:2,11:1}[c.r]||0)});return sc.indexOf(Math.max(...sc))};
    const legalOf=(h,led)=>{const f=h.filter(c=>c.s===led);return f.length?f:h};
    const cn=s=>String(s).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu,'').trim();
    const botPlay=(seat,h,tr,led,trump)=>{const L=legalOf(h,led);const lowest=a=>[...a].sort((x,y)=>(x.s===trump)-(y.s===trump)||x.r-y.r)[0];
      if(led<0){const nt=h.filter(c=>c.s!==trump);const pool=nt.length?nt:h;return [...pool].sort((a,b)=>b.r-a.r)[0]}
      const w=trWinner(tr,led,trump),cur=tr[w];if(w%2===seat%2)return lowest(L);
      const wins=L.filter(c=>trBeats(c,cur,trump));return wins.length?[...wins].sort((a,b)=>(a.s===trump)-(b.s===trump)||a.r-b.r)[0]:lowest(L)};
    /* ---------- كانفس ---------- */
    const W=330,TH=280,SW2=52,SH2=74,HW=42,HC=62;
    const SLOT=[{x:(W-SW2)/2,y:TH-SH2-24,lx:W/2,ly:TH-11},{x:16,y:(TH-SH2)/2,lx:42,ly:(TH-SH2)/2-15},{x:(W-SW2)/2,y:26,lx:W/2,ly:13},{x:W-SW2-16,y:(TH-SH2)/2,lx:W-42,ly:(TH-SH2)/2-15}];
    let ctx=null,hRects=[],tileRects=[],H=[],high=0,decl=-1,trump=-1;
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
    const paint=(o)=>{
      o=o||{};
      const cv=$('#tnc',el);if(!cv)return;ctx=cv.getContext('2d');
      const hand=o.hand||[],n2=hand.length;
      cv.dataset.n=n2;cv.dataset.mode=o.mode||'';cv.dataset.turn=(o.turn==null?'':o.turn);cv.dataset.tr=(o.tr?o.tr.filter(Boolean).length:0);
      const hh=n2?24+HC+14:0,HH=TH+hh;
      cv.width=W*2;cv.height=HH*2;cv.style.height='auto';
      ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,W,HH);
      const felt=ctx.createRadialGradient(W/2,TH*0.32,24,W/2,TH*0.6,W*0.92);
      felt.addColorStop(0,'#2f8a5b');felt.addColorStop(.6,'#16512f');felt.addColorStop(1,'#0d3320');
      rr(ctx,0,0,W,TH,16);ctx.fillStyle=felt;ctx.fill();
      ctx.lineWidth=2;ctx.strokeStyle='rgba(255,213,79,.30)';rr(ctx,5,5,W-10,TH-10,12);ctx.stroke();
      hRects=[];tileRects=[];
      for(let i=0;i<4;i++){
        const sl=SLOT[i],act=o.turn===i;
        if(act){ctx.shadowColor='rgba(255,213,79,.6)';ctx.shadowBlur=14}
        if(o.tr&&o.tr[i])drawCard(sl.x,sl.y,SW2,SH2,o.tr[i],act);
        else{rr(ctx,sl.x,sl.y,SW2,SH2,7);ctx.setLineDash([4,4]);ctx.lineWidth=1.4;ctx.strokeStyle=act?'rgba(255,213,79,.85)':'rgba(255,255,255,.22)';ctx.stroke();ctx.setLineDash([])}
        ctx.shadowBlur=0;
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
        ctx.font='bold 11px system-ui,-apple-system,sans-serif';
        ctx.fillStyle=act?'#ffd54a':'rgba(255,255,255,.74)';
        ctx.fillText(cn(N[i])+' · '+(H[i]?H[i].length:0),sl.lx,sl.ly);
        ctx.direction='ltr';ctx.textAlign='left';ctx.textBaseline='alphabetic';
      }
      if(o.mode==='trump'){
        const tw=42,tz=56,gap=6,tot=tw*4+gap*3,x0=(W-tot)/2,y0=(TH-tz)/2;
        SUITS.forEach((s,i)=>{const x=x0+i*(tw+gap);
          rr(ctx,x+2,y0+3,tw,tz,9);ctx.fillStyle='rgba(0,0,0,.35)';ctx.fill();
          rr(ctx,x,y0,tw,tz,9);ctx.fillStyle='#fffaf0';ctx.fill();
          ctx.lineWidth=2;ctx.strokeStyle='rgba(255,213,79,.85)';ctx.stroke();
          ctx.textAlign='center';ctx.textBaseline='middle';
          ctx.font='bold 30px system-ui,-apple-system,sans-serif';
          ctx.fillStyle=(i===1||i===2)?'#e53935':'#1f2937';
          ctx.fillText(s,x+tw/2,y0+tz/2+2);
          ctx.textAlign='left';ctx.textBaseline='alphabetic';
          tileRects.push({x:x-3,y:y0-3,w:tw+6,h:tz+6,i:i});
        });
      }else{
        const bw=68,bh=68,bx=(W-bw)/2,by=(TH-bh)/2;
        rr(ctx,bx,by,bw,bh,16);ctx.fillStyle='rgba(8,28,18,.55)';ctx.fill();
        ctx.lineWidth=1.5;ctx.strokeStyle='rgba(255,213,79,.45)';ctx.stroke();
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
        ctx.font='10px system-ui,-apple-system,sans-serif';ctx.fillStyle='rgba(255,255,255,.6)';
        ctx.fillText(trump>=0?'الأتوت':'المزايدة',bx+bw/2,by+12);ctx.direction='ltr';
        if(trump>=0){
          ctx.font='bold 26px system-ui,-apple-system,sans-serif';
          ctx.fillStyle=(trump===1||trump===2)?'#ff7b72':'#fff';
          ctx.fillText(SUITS[trump],bx+bw/2,by+34);
        }
        ctx.font='bold 17px system-ui,-apple-system,sans-serif';ctx.fillStyle='#ffd54a';
        ctx.fillText(high?String(high):'—',bx+bw/2,by+bh-15);
        ctx.textAlign='left';ctx.textBaseline='alphabetic';
      }
      if(n2){
        const step=n2>1?Math.min(HW+7,(W-16-HW)/(n2-1)):0;
        const tw2=n2>1?HW+(n2-1)*step:HW;
        const x0=(W-tw2)/2,y0=TH+20;
        rr(ctx,0,TH+4,W,hh-4,14);ctx.fillStyle='#1b1638';ctx.fill();
        ctx.lineWidth=1.4;ctx.strokeStyle='rgba(255,213,79,.28)';ctx.stroke();
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
        ctx.font='11px system-ui,-apple-system,sans-serif';ctx.fillStyle='rgba(255,255,255,.55)';
        ctx.fillText('إيدك ('+n2+')',W/2,TH+13);ctx.direction='ltr';ctx.textAlign='left';
        for(let i=0;i<n2;i++){
          const x=x0+i*step,lg=o.legal?!!o.legal[i]:false,hot=o.mode==='hand'&&lg;
          if(o.mode==='hand'&&!lg)ctx.globalAlpha=.5;
          if(hot){ctx.shadowColor='rgba(255,213,79,.95)';ctx.shadowBlur=12}
          drawCard(x,y0,HW,HC,hand[i],hot);
          ctx.shadowBlur=0;ctx.globalAlpha=1;
          hRects.push({x:x-2,y:y0-4,w:(i===n2-1?HW:step)+4,h:HC+8});
        }
      }
    };
    const view=(o)=>{el.innerHTML=head(o)+`<canvas id="tnc" style="width:100%;max-width:340px;display:block;margin:0 auto;border-radius:16px"></canvas>`+(o.msg?`<div class="tn-msg">${o.msg}</div>`:'')+(o.extra||'');paint(o)};
    const ask=(o)=>new Promise(r=>{
      view(o);
      const cv=$('#tnc',el);if(!cv)return r(-1);
      cv.addEventListener('click',ev=>{
        const b=cv.getBoundingClientRect();
        const x=(ev.clientX-b.left)/b.width*W,y=(ev.clientY-b.top)/b.height*(cv.height/2);
        if(o.mode==='trump'){for(const s of tileRects)if(x>=s.x&&x<=s.x+s.w&&y>=s.y&&y<=s.y+s.h){beep(680,.05);return r(s.i)}return}
        for(let i=hRects.length-1;i>=0;i--){const q=hRects[i];
          if(x>=q.x&&x<=q.x+q.w&&y>=q.y&&y<=q.y+q.h){
            if(o.legal&&!o.legal[i]){beep(220,.05);return}
            beep(620,.05);return r(i);
          }}
      });
    });
    while(ok()&&score[0]<31&&score[1]<31){
      dealer=(dealer+1)%4;const dk=mkDeck();H=[0,1,2,3].map(i=>sortHand(dk.slice(i*13,i*13+13)));
      high=0;decl=-1;trump=-1;
      /* مزايدة */
      for(let k=1;k<=4;k++){const s=(dealer+k)%4;let b=0;
        if(isH(s)){if(cfg.h>1)await handoff(el,N[s]);if(!ok())return;
          view({info:`المزايدة · أعلى مزايدة: ${high?high+' ('+esc(N[decl])+')':'لسه'}`,hand:H[s],turn:s,msg:`${esc(N[s])}، مزايدتك؟`,extra:`<div class="tn-bids">${[7,8,9,10,11,12,13].filter(x=>x>high).map(x=>`<button class="btn" data-b="${x}">${x}</button>`).join('')}<button class="btn alt" data-b="0">باس</button></div>`});
          b=await new Promise(r=>$$('button[data-b]',el).forEach(x=>x.onclick=()=>r(+x.dataset.b)))}
        else{view({info:'المزايدة',hand:cfg.h===1?H[0]:null,turn:s,msg:`${esc(N[s])} بيفكر...`});await sleep(700);if(!ok())return;b=botBid(H[s],high);view({info:'المزايدة',hand:cfg.h===1?H[0]:null,turn:s,msg:`${esc(N[s])}: ${b?b:'باس'}`});await sleep(600)}
        if(b>high){high=b;decl=s}}
      if(!high){high=7;decl=dealer}
      /* أتوت */
      if(isH(decl)){if(cfg.h>1)await handoff(el,N[decl]);if(!ok())return;
        const tp=await ask({info:`${esc(N[decl])} كسب المزايدة بـ ${high}`,hand:H[decl],turn:decl,mode:'trump',msg:'اختار الأتوت:'});
        if(!ok())return;if(tp>=0)trump=tp}
      else{trump=botTrump(H[decl]);
        view({info:`${esc(N[decl])} كسب المزايدة بـ ${high}`,hand:cfg.h===1?H[0]:null,turn:decl,msg:`${esc(N[decl])} اختار الأتوت ${SUITS[trump]}`});await sleep(800)}
      /* اللمّات */
      const tricks=[0,0];let leader=decl;
      for(let t=0;t<13&&ok();t++){const tr=[null,null,null,null];let led=-1;
        for(let k=0;k<4;k++){const s=(leader+k)%4;const info=`الأتوت ${SUITS[trump]} · المزايدة ${high} (${esc(N[decl])}) · لمّات: ${tricks[0]} - ${tricks[1]}`;
          let c;
          if(isH(s)){if(cfg.h>1)await handoff(el,N[s]);if(!ok())return;const L=legalOf(H[s],led),okm=H[s].map(x=>L.includes(x));
            const i=await ask({info:info,tr:tr,turn:s,hand:H[s],legal:okm,mode:'hand',msg:`دورك يا ${esc(N[s])}${led>=0?' · لازم تلعب '+SUITS[led]+' لو معاك':''}`});
            if(!ok())return;if(i<0)return;c=H[s].splice(i,1)[0]}
          else{view({info:info,tr:tr,turn:s,hand:cfg.h===1?H[0]:null,legal:cfg.h===1?H[0].map(()=>false):null,msg:`${esc(N[s])} بيلعب...`});await sleep(650);if(!ok())return;c=botPlay(s,H[s],tr,led,trump);H[s].splice(H[s].indexOf(c),1)}
          tr[s]=c;if(led<0)led=c.s;beep(400,.05)}
        const w=trWinner(tr,led,trump);tricks[w%2]++;
        view({info:`الأتوت ${SUITS[trump]} · المزايدة ${high} (${esc(N[decl])}) · لمّات: ${tricks[0]} - ${tricks[1]}`,tr:tr,turn:w,hand:cfg.h===1?H[0]:null,legal:cfg.h===1?H[0].map(()=>false):null,msg:`<b class="gold">${esc(N[w])} كسب اللمّة</b>`});
        await sleep(1100);if(!ok())return;leader=w}
      const dt=decl%2,made=tricks[dt]>=high;score[dt]+=made?tricks[dt]:-high;score[1-dt]+=tricks[1-dt];
      await new Promise(r=>{el.innerHTML=head({})+`<div class="panel pop"><div class="big">${made?'✅ المزايد نجح':'❌ المزايد وقع'}</div><div class="muted">${esc(N[decl])} زايد ${high} وفريقه كسب ${tricks[dt]} لمّة</div></div><button class="btn" id="nx">${score[0]>=31||score[1]>=31?'النتيجة النهائية':'الجولة الجاية'}</button>`;$('#nx').onclick=r});if(!ok())return}
    const w=score[0]>=score[1]?0:1;el.innerHTML=head({})+`<div class="panel pop"><div class="huge">🏆</div><div class="big gold">فريق ${w+1} كسب!</div><div class="muted">${esc(TN(w))}</div></div><button class="btn" id="a">لعبة جديدة</button>`;$('#a').onclick=()=>openGame('tarneeb')};
  setup();
});

/* ===== كوتشينة ٨ (Crazy Eights) ===== */
/* ===== كوتشينة ٨ المجنونة (طاولة كانفس) ===== */
add('eights','كوتشينة ٨ المجنونة','8️⃣','ألعاب كوتشينة','2 لـ 4 لاعبين · الـ 8 تغيّر النوع',el=>{
  const ok=alive();const cfg=Object.assign({h:1,b:1},store.get('ecfg',{}));
  if(!document.getElementById('ecss'))document.head.insertAdjacentHTML('beforeend',`<style id="ecss">
.ec-top{display:flex;gap:6px;margin-bottom:8px}
.ec-seat{flex:1 1 0;min-width:0;background:linear-gradient(180deg,#2b2454,#1c1737);border:1px solid #4a3f7d;border-radius:13px;padding:7px 3px;text-align:center;transition:.18s}
.ec-seat.act{border-color:#ffd54a;box-shadow:0 0 0 1px #ffd54a inset,0 0 16px #ffd54a3d}
.ec-nm{font-weight:800;font-size:11px;color:#f3ecff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ec-n{font-size:19px;font-weight:900;color:#ffd54a;line-height:1.15}
.ec-lbl{font-size:9px;color:#b9aee0;margin-top:-1px}
.ec-backs{display:flex;justify-content:center;height:12px;margin-top:4px}
.ec-backs i{width:8px;height:11px;border-radius:2px;background:repeating-linear-gradient(45deg,#4b3f8f,#4b3f8f 2px,#3a3070 2px,#3a3070 4px);border:1px solid #6a5ab0;margin-left:-4px}
.ec-backs i:first-child{margin-left:0}
.ec-msg{background:linear-gradient(180deg,#2b2454,#1c1737);border:1px solid #4a3f7d;border-radius:12px;padding:8px 10px;text-align:center;font-size:13px;margin-top:8px;color:#efe9ff;line-height:1.65}
.ec-msg b{color:#ffd54a}
</style>`);
  const setup=()=>{store.set('ecfg',cfg);el.innerHTML=`<div class="panel"><div class="big">كوتشينة ٨ 8️⃣</div><p class="muted" style="line-height:1.8">العب كارت من نفس النوع أو نفس الرقم اللي على الطاولة. الـ ٨ تلعبه في أي وقت وتختار النوع الجديد. مفيش كارت ينفع؟ دوس على الكومة واسحب. أول واحد يخلص كروته يكسب.</p></div><div class="panel row" style="justify-content:space-between"><b>لاعبين بشر</b><span>${stp('h',cfg.h)}</span></div><div class="panel row" style="justify-content:space-between"><b>بوتات</b><span>${stp('b',cfg.b)}</span></div><p class="muted" style="text-align:center">${cfg.h===1?'إنت لوحدك ضد البوتات.':'بيتلعب على موبايل واحد بالتمرير.'}</p><button class="btn" id="go">ابدأ ▶️</button>`;wireStp(el,cfg,{h:[1,4],b:[0,3]},()=>{if(cfg.h+cfg.b<2)cfg.b=2-cfg.h;if(cfg.h+cfg.b>4)cfg.b=4-cfg.h;setup()});$('#go').onclick=play};
  const play=async()=>{
    const n=cfg.h+cfg.b;const ps=players();
    const N=Array.from({length:n},(_,i)=>i<cfg.h?(ps[i]||'لاعب '+(i+1)):BOTN[i-cfg.h]);
    let deck=mkDeck();const H=N.map(()=>sortHand(deck.splice(0,n===2?7:5)));
    let top=deck.pop();while(top.r===8){deck.unshift(top);top=deck.pop()}
    let disc=[top],suit=top.s,turn=0;
    const legal=c=>c.r===8||c.s===suit||c.r===disc[disc.length-1].r;
    const draw1=()=>{if(!deck.length){const t=disc.pop();deck=shuffle(disc);disc=[t]}return deck.pop()};
    /* ---------- كانفس ---------- */
    const W=330,TH=190,PAD=10,HW=46,HC=68;
    let ctx=null,hRects=[],suitRects=[],drawRect=null;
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
    const drawBack=(x,y,w,h)=>{
      rr(ctx,x+2,y+3,w,h,7);ctx.fillStyle='rgba(0,0,0,.38)';ctx.fill();
      const g=ctx.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#514491');g.addColorStop(1,'#2a2358');
      rr(ctx,x,y,w,h,7);ctx.fillStyle=g;ctx.fill();
      ctx.save();rr(ctx,x,y,w,h,7);ctx.clip();
      ctx.strokeStyle='rgba(255,213,79,.20)';ctx.lineWidth=1.6;
      for(let k=-h;k<w+h;k+=7){ctx.beginPath();ctx.moveTo(x+k,y);ctx.lineTo(x+k+h,y+h);ctx.stroke()}
      ctx.restore();
      rr(ctx,x,y,w,h,7);ctx.lineWidth=1.2;ctx.strokeStyle='#8a78d0';ctx.stroke();
      rr(ctx,x+3,y+3,w-6,h-6,4);ctx.lineWidth=1;ctx.strokeStyle='rgba(255,213,79,.30)';ctx.stroke();
    };
    const paint=(o)=>{
      o=o||{};
      const cv=$('#ecc',el);if(!cv)return;ctx=cv.getContext('2d');
      const hand=o.hand||[],n2=hand.length;
      const hh=n2?26+HC+16:0,HH=TH+hh;
      cv.width=W*2;cv.height=HH*2;cv.style.height='auto';
      ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,W,HH);
      const felt=ctx.createRadialGradient(W/2,TH*0.3,20,W/2,TH*0.62,W*0.92);
      felt.addColorStop(0,'#2f8a5b');felt.addColorStop(.6,'#16512f');felt.addColorStop(1,'#0d3320');
      rr(ctx,0,0,W,TH,16);ctx.fillStyle=felt;ctx.fill();
      ctx.lineWidth=2;ctx.strokeStyle='rgba(255,213,79,.30)';rr(ctx,5,5,W-10,TH-10,12);ctx.stroke();
      hRects=[];suitRects=[];drawRect=null;
      if(o.mode==='suit'){
        const tw=62,tz=78,gap=9,tot=tw*4+gap*3,x0=(W-tot)/2,y0=(TH-tz)/2;
        SUITS.forEach((s,i)=>{const x=x0+i*(tw+gap);
          rr(ctx,x+2,y0+3,tw,tz,10);ctx.fillStyle='rgba(0,0,0,.35)';ctx.fill();
          rr(ctx,x,y0,tw,tz,10);ctx.fillStyle='#fffaf0';ctx.fill();
          ctx.lineWidth=2;ctx.strokeStyle='rgba(255,213,79,.85)';ctx.stroke();
          ctx.textAlign='center';ctx.textBaseline='middle';
          ctx.font='bold 40px system-ui,-apple-system,sans-serif';
          ctx.fillStyle=(i===1||i===2)?'#e53935':'#1f2937';
          ctx.fillText(s,x+tw/2,y0+tz/2+2);
          ctx.textAlign='left';ctx.textBaseline='alphabetic';
          suitRects.push({x:x-3,y:y0-3,w:tw+6,h:tz+6,i:i});
        });
      }else{
        const DW=46,DH=66,DX=24,DY=(TH-DH)/2-8;
        drawBack(DX+6,DY-5,DW,DH);drawBack(DX+3,DY-2,DW,DH);drawBack(DX,DY,DW,DH);
        drawRect={x:DX-6,y:DY-10,w:DW+16,h:DH+34};
        const cnt=deck.length+'';
        ctx.font='bold 12px system-ui,-apple-system,sans-serif';
        const pw=Math.max(26,ctx.measureText(cnt).width+16);
        rr(ctx,DX+DW/2-pw/2,DY+DH-11,pw,17,8);ctx.fillStyle='#120a2a';ctx.fill();
        ctx.lineWidth=1;ctx.strokeStyle='rgba(255,213,79,.55)';ctx.stroke();
        ctx.fillStyle='#ffd54a';ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillText(cnt,DX+DW/2,DY+DH-2);
        ctx.direction='rtl';ctx.font='11px system-ui,-apple-system,sans-serif';ctx.fillStyle='rgba(255,255,255,.62)';
        ctx.fillText('السحب',DX+DW/2,DY+DH+18);ctx.direction='ltr';
        const CW=58,CH2=82,CX=W*0.5-29-4,CY=(TH-CH2)/2-10;
        const st=disc.slice(-3);
        st.forEach((c,i)=>{const k=i-st.length+1;drawCard(CX+k*6,CY-k*5,CW,CH2,c,false)});
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
        ctx.font='11px system-ui,-apple-system,sans-serif';ctx.fillStyle='rgba(255,255,255,.62)';
        ctx.fillText('الطاولة',CX+CW/2,CY+CH2+16);ctx.direction='ltr';ctx.textAlign='left';
        const SW=60,SX=W-SW-18,SY=(TH-SW)/2-14;
        rr(ctx,SX,SY,SW,SW,14);ctx.fillStyle='rgba(8,28,18,.55)';ctx.fill();
        ctx.lineWidth=1.5;ctx.strokeStyle='rgba(255,213,79,.45)';ctx.stroke();
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
        ctx.font='11px system-ui,-apple-system,sans-serif';ctx.fillStyle='rgba(255,255,255,.62)';
        ctx.fillText('المطلوب',SX+SW/2,SY-12);ctx.direction='ltr';
        ctx.font='bold 34px system-ui,-apple-system,sans-serif';
        ctx.fillStyle=(suit===1||suit===2)?'#ff7b72':'#fff';
        ctx.fillText(SUITS[suit],SX+SW/2,SY+SW/2+2);
        ctx.textAlign='left';ctx.textBaseline='alphabetic';
      }
      if(n2){
        const step=n2>1?Math.min(HW+7,(W-2*PAD-HW)/(n2-1)):0;
        const tw2=n2>1?HW+(n2-1)*step:HW;
        const x0=(W-tw2)/2,y0=TH+24;
        rr(ctx,0,TH+4,W,hh-4,14);ctx.fillStyle='#1b1638';ctx.fill();
        ctx.lineWidth=1.4;ctx.strokeStyle='rgba(255,213,79,.28)';ctx.stroke();
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
        ctx.font='11px system-ui,-apple-system,sans-serif';ctx.fillStyle='rgba(255,255,255,.55)';
        ctx.fillText('إيدك ('+n2+')',W/2,TH+15);ctx.direction='ltr';ctx.textAlign='left';
        for(let i=0;i<n2;i++){
          const x=x0+i*step,lg=o.legal?!!o.legal[i]:false,hot=o.mode==='hand'&&lg;
          if(o.dim&&!lg)ctx.globalAlpha=.5;
          if(hot){ctx.shadowColor='rgba(255,213,79,.95)';ctx.shadowBlur=12}
          drawCard(x,y0,HW,HC,hand[i],hot);
          ctx.shadowBlur=0;ctx.globalAlpha=1;
          hRects.push({x:x-2,y:y0-4,w:(i===n2-1?HW:step)+4,h:HC+8});
        }
      }
    };
    const view=(o)=>{el.innerHTML=`<div class="ec-top">${N.map((x,i)=>`<div class="ec-seat ${i===turn?'act':''}"><div class="ec-nm">${esc(x)}</div><div class="ec-n">${H[i].length}</div><div class="ec-lbl">كارت</div><div class="ec-backs">${Array.from({length:Math.min(H[i].length,5)},()=>'<i></i>').join('')}</div></div>`).join('')}</div><canvas id="ecc" style="width:100%;max-width:340px;display:block;margin:0 auto;border-radius:16px"></canvas>${o.msg?`<div class="ec-msg">${o.msg}</div>`:''}`;paint(o)};
    const ask=(o)=>new Promise(r=>{
      view(o||{});
      const cv=$('#ecc',el);if(!cv)return r({kind:'none'});
      cv.addEventListener('click',ev=>{
        const b=cv.getBoundingClientRect();
        const x=(ev.clientX-b.left)/b.width*W,y=(ev.clientY-b.top)/b.height*(cv.height/2);
        if(o.mode==='suit'){for(const s of suitRects)if(x>=s.x&&x<=s.x+s.w&&y>=s.y&&y<=s.y+s.h){beep(680,.05);return r({kind:'suit',i:s.i})}return}
        for(let i=hRects.length-1;i>=0;i--){const q=hRects[i];
          if(x>=q.x&&x<=q.x+q.w&&y>=q.y&&y<=q.y+q.h){
            if(o.legal&&!o.legal[i]){beep(220,.05);return}
            beep(620,.05);return r({kind:'card',i:i});
          }}
        if(drawRect&&x>=drawRect.x&&x<=drawRect.x+drawRect.w&&y>=drawRect.y&&y<=drawRect.y+drawRect.h){beep(480,.05);return r({kind:'draw'})}
      });
    });
    /* ---------- الدورات ---------- */
    while(ok()){
      const me=turn,isH=me<cfg.h;let played=false;
      for(let g=0;g<40&&!played&&ok();g++){
        const hand=H[me],L=hand.map(legal);
        if(isH){
          if(cfg.h>1&&g===0)await handoff(el,N[me]);
          if(!ok())return;
          const can=L.some(x=>x);
          const r=await ask({hand:hand,legal:L,dim:true,mode:'hand',msg:`دورك يا <b>${esc(N[me])}</b> · ${can?'دوس على كارت من الكروت المضيئة':'مفيش كارت ينفع، دوس على الكومة واسحب'}`});
          if(!ok())return;
          if(r.kind==='draw'){
            if(!deck.length&&disc.length<2){played=true;break}
            H[me]=sortHand([...H[me],draw1()]);continue;
          }
          if(r.kind!=='card')continue;
          const c=hand.splice(r.i,1)[0];disc.push(c);suit=c.s;
          if(c.r===8){
            const p=await ask({hand:H[me],mode:'suit',msg:'الـ ٨! اختار النوع الجديد:'});
            if(!ok())return;
            if(p.kind==='suit')suit=p.i;
          }
          played=true;
        }else{
          view({hand:cfg.h===1?H[0]:null,mode:'none',msg:`${esc(N[me])} بيفكر...`});
          await sleep(700);if(!ok())return;
          let i=hand.findIndex((c,k)=>L[k]&&c.r!==8);if(i<0)i=hand.findIndex((c,k)=>L[k]);
          if(i<0){if(!deck.length&&disc.length<2){played=true;break}H[me]=sortHand([...hand,draw1()]);continue}
          const c=hand.splice(i,1)[0];disc.push(c);suit=c.s;
          if(c.r===8){const cnt=[0,0,0,0];hand.forEach(x=>cnt[x.s]++);suit=cnt.indexOf(Math.max(...cnt))}
          played=true;
        }
      }
      if(!ok())return;beep(450,.05);
      if(H[me].length===0){
        const rest=H.reduce((a,h,i)=>i===me?a:a+h.length,0);
        el.innerHTML=`<div class="panel pop"><div class="huge">🏆</div><div class="big gold">${esc(N[me])} كسب!</div><p class="muted">خلّص كروته الأول · الباقي معاهم ${rest} كارت</p></div><button class="btn" id="a">لعبة جديدة</button>`;
        $('#a').onclick=()=>openGame('eights');return;
      }
      turn=(turn+1)%n;
    }
  };
  setup();
});

/* ===== كذاب (Bluff / Cheat) ===== */
/* ===== كذاب (طاولة كانفس) ===== */
add('bluff','كذاب','🤥','ألعاب كوتشينة','العب كروت مقلوبة وقول إنها ...',el=>{
  const ok=alive();const cfg=Object.assign({h:2,b:1},store.get('bcfg',{}));
  if(!document.getElementById('blcss'))document.head.insertAdjacentHTML('beforeend',`<style id="blcss">
.bl-top{display:flex;gap:6px;margin-bottom:8px}
.bl-seat{flex:1 1 0;min-width:0;background:linear-gradient(180deg,#2b2454,#1c1737);border:1px solid #4a3f7d;border-radius:13px;padding:7px 3px;text-align:center;transition:.18s}
.bl-seat.act{border-color:#ffd54a;box-shadow:0 0 0 1px #ffd54a inset,0 0 16px #ffd54a3d}
.bl-nm{font-weight:800;font-size:11px;color:#f3ecff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bl-n{font-size:18px;font-weight:900;color:#ffd54a;line-height:1.15}
.bl-lbl{font-size:9px;color:#b9aee0;margin-top:-1px}
.bl-backs{display:flex;justify-content:center;height:11px;margin-top:4px}
.bl-backs i{width:7px;height:10px;border-radius:2px;background:repeating-linear-gradient(45deg,#4b3f8f,#4b3f8f 2px,#3a3070 2px,#3a3070 4px);border:1px solid #6a5ab0;margin-left:-4px}
.bl-backs i:first-child{margin-left:0}
.bl-msg{background:linear-gradient(180deg,#2b2454,#1c1737);border:1px solid #4a3f7d;border-radius:12px;padding:8px 10px;text-align:center;font-size:13px;margin-top:8px;color:#efe9ff;line-height:1.65}
.bl-msg b{color:#ffd54a}
.bl-msg b.bad{color:#ff9a9a}
.bl-msg b.good{color:#8dffbd}
.bl-btns{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
.bl-btns .btn{margin:0;padding:13px 0;font-size:16px}
</style>`);
  const setup=()=>{store.set('bcfg',cfg);el.innerHTML=`<div class="panel"><div class="big">كذاب 🤥</div><p class="muted" style="line-height:1.8">كل دور بتلعب ١ لـ ٤ كروت مقلوبة وتقول إنها من الرقم المطلوب (A ثم 2 ثم 3 ... وهكذا). اللي بعدك يا يصدّقك يا يقول "كذاب!". لو كنت كداب بتاخد كل الكروت اللي على الطاولة، ولو صادق هو اللي ياخدها. أول واحد يخلص كروته يكسب.</p></div><div class="panel row" style="justify-content:space-between"><b>لاعبين بشر</b><span>${stp('h',cfg.h)}</span></div><div class="panel row" style="justify-content:space-between"><b>بوتات</b><span>${stp('b',cfg.b)}</span></div><button class="btn" id="go">ابدأ ▶️</button>`;wireStp(el,cfg,{h:[1,5],b:[0,3]},()=>{if(cfg.h+cfg.b<3)cfg.b=3-cfg.h;if(cfg.h+cfg.b>6)cfg.b=6-cfg.h;setup()});$('#go').onclick=play};
  const play=async()=>{const n=cfg.h+cfg.b;const ps=players();const N=Array.from({length:n},(_,i)=>i<cfg.h?(ps[i]||'لاعب '+(i+1)):BOTN[(i-cfg.h)%3]);
    const dk=mkDeck();const H=N.map(()=>[]);dk.forEach((c,i)=>H[i%n].push(c));H.forEach((h,i)=>H[i]=sortHand(h));
    let pile=[],rank=14,turn=0,last=null,claimed=0;const rn=()=>RK(rank);const nextRank=()=>rank=rank===14?2:rank+1;
    /* ---------- كانفس ---------- */
    const W=330,TH=250,HW=42,HC=62;
    let ctx=null,hRects=[];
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
    const drawBack=(x,y,w,h)=>{
      rr(ctx,x+2,y+3,w,h,7);ctx.fillStyle='rgba(0,0,0,.38)';ctx.fill();
      const g=ctx.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#514491');g.addColorStop(1,'#2a2358');
      rr(ctx,x,y,w,h,7);ctx.fillStyle=g;ctx.fill();
      ctx.save();rr(ctx,x,y,w,h,7);ctx.clip();
      ctx.strokeStyle='rgba(255,213,79,.20)';ctx.lineWidth=1.6;
      for(let k=-h;k<w+h;k+=7){ctx.beginPath();ctx.moveTo(x+k,y);ctx.lineTo(x+k+h,y+h);ctx.stroke()}
      ctx.restore();
      rr(ctx,x,y,w,h,7);ctx.lineWidth=1.2;ctx.strokeStyle='#8a78d0';ctx.stroke();
      rr(ctx,x+3,y+3,w-6,h-6,4);ctx.lineWidth=1;ctx.strokeStyle='rgba(255,213,79,.30)';ctx.stroke();
    };
    const seats=()=>`<div class="bl-top">${N.map((x,i)=>`<div class="bl-seat ${i===turn?'act':''}"><div class="bl-nm">${esc(x)}</div><div class="bl-n">${H[i].length}</div><div class="bl-lbl">كارت</div><div class="bl-backs">${Array.from({length:Math.min(H[i].length,5)},()=>'<i></i>').join('')}</div></div>`).join('')}</div>`;
    const paint=(o)=>{
      o=o||{};
      const cv=$('#blc',el);if(!cv)return;ctx=cv.getContext('2d');
      const hand=o.hand||[],n2=hand.length,sel=o.sel||new Set();
      const rowsN=n2?Math.ceil(n2/10):0;
      const hh=n2?(30+rowsN*HC+(rowsN-1)*6+10):0,HH=TH+hh;
      cv.width=W*2;cv.height=HH*2;cv.style.height='auto';
      ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,W,HH);
      const felt=ctx.createRadialGradient(W/2,TH*0.32,24,W/2,TH*0.6,W*0.92);
      felt.addColorStop(0,'#2f8a5b');felt.addColorStop(.6,'#16512f');felt.addColorStop(1,'#0d3320');
      rr(ctx,0,0,W,TH,16);ctx.fillStyle=felt;ctx.fill();
      ctx.lineWidth=2;ctx.strokeStyle='rgba(255,213,79,.30)';rr(ctx,5,5,W-10,TH-10,12);ctx.stroke();
      hRects=[];
      if(o.reveal&&o.reveal.length){
        const st=o.reveal.slice(0,4),cw=52,ch=74,gap=6,tot=st.length*cw+(st.length-1)*gap,x0=(W-tot)/2,y0=(TH-ch)/2;
        st.forEach((c,i)=>drawCard(x0+i*(cw+gap),y0,cw,ch,c,false));
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
        ctx.font='11px system-ui,-apple-system,sans-serif';ctx.fillStyle='rgba(255,255,255,.7)';
        ctx.fillText('الكروت اللي اتلعبت',W/2,y0+ch+16);ctx.direction='ltr';ctx.textAlign='left';ctx.textBaseline='alphabetic';
      }else{
        const DW=48,DH=70,DX=24,DY=(TH-DH)/2-8;
        if(pile.length){
          drawBack(DX+6,DY-5,DW,DH);drawBack(DX+3,DY-2,DW,DH);drawBack(DX,DY,DW,DH);
          const cnt=pile.length+'';
          ctx.font='bold 12px system-ui,-apple-system,sans-serif';
          const pw=Math.max(26,ctx.measureText(cnt).width+16);
          rr(ctx,DX+DW/2-pw/2,DY+DH-11,pw,17,8);ctx.fillStyle='#120a2a';ctx.fill();
          ctx.lineWidth=1;ctx.strokeStyle='rgba(255,213,79,.55)';ctx.stroke();
          ctx.fillStyle='#ffd54a';ctx.textAlign='center';ctx.textBaseline='middle';
          ctx.fillText(cnt,DX+DW/2,DY+DH-2);
        }else{
          rr(ctx,DX,DY,DW,DH,7);ctx.setLineDash([4,4]);ctx.lineWidth=1.4;ctx.strokeStyle='rgba(255,255,255,.25)';ctx.stroke();ctx.setLineDash([]);
        }
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
        ctx.font='11px system-ui,-apple-system,sans-serif';ctx.fillStyle='rgba(255,255,255,.62)';
        ctx.fillText('الطاولة',DX+DW/2,DY+DH+18);ctx.direction='ltr';
        const bw=88,bh=92,bx=(W-bw)/2,by=(TH-bh)/2;
        rr(ctx,bx,by,bw,bh,18);ctx.fillStyle='rgba(8,28,18,.55)';ctx.fill();
        ctx.lineWidth=1.6;ctx.strokeStyle='rgba(255,213,79,.5)';ctx.stroke();
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
        ctx.font='11px system-ui,-apple-system,sans-serif';ctx.fillStyle='rgba(255,255,255,.62)';
        ctx.fillText('المطلوب',bx+bw/2,by+14);ctx.direction='ltr';
        ctx.font='bold 42px system-ui,-apple-system,sans-serif';ctx.fillStyle='#ffd54a';
        ctx.fillText(rn(),bx+bw/2,by+45);
        ctx.font='11px system-ui,-apple-system,sans-serif';ctx.fillStyle='rgba(255,255,255,.7)';
        ctx.fillText(claimed?claimed+' كروت':'—',bx+bw/2,by+bh-16);
        ctx.textAlign='left';ctx.textBaseline='alphabetic';
      }
      if(n2){
        rr(ctx,0,TH+4,W,hh-4,14);ctx.fillStyle='#1b1638';ctx.fill();
        ctx.lineWidth=1.4;ctx.strokeStyle='rgba(255,213,79,.28)';ctx.stroke();
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
        ctx.font='11px system-ui,-apple-system,sans-serif';ctx.fillStyle='rgba(255,255,255,.55)';
        ctx.fillText('إيدك ('+n2+')',W/2,TH+14);ctx.direction='ltr';ctx.textAlign='left';
        for(let r=0;r<rowsN;r++){
          const start=r*10,cnt=Math.min(10,n2-start);
          const step=cnt>1?Math.min(HW+7,(W-16-HW)/(cnt-1)):0;
          const tw2=cnt>1?HW+(cnt-1)*step:HW;
          const x0=(W-tw2)/2,y=TH+30+r*(HC+6);
          for(let k=0;k<cnt;k++){
            const i=start+k,x=x0+k*step,on=sel.has(i),lift=on?9:0;
            if(on){ctx.shadowColor='rgba(255,213,79,.95)';ctx.shadowBlur=14}
            drawCard(x,y-lift,HW,HC,hand[i],on);
            ctx.shadowBlur=0;
            hRects.push({x:x-2,y:y-lift-4,w:(k===cnt-1?HW:step)+4,h:HC+8});
          }
        }
      }
    };
    const render=(o)=>{el.innerHTML=seats()+`<canvas id="blc" style="width:100%;max-width:340px;display:block;margin:0 auto;border-radius:16px"></canvas>`+(o.msg?`<div class="bl-msg">${o.msg}</div>`:'')+(o.extra||'');paint(o)};
    const pickSel=(o)=>new Promise(res=>{
      const sel=new Set();
      render(o);
      const cv=$('#blc',el);if(!cv)return res([]);
      const upd=()=>{paint({hand:o.hand,mode:'pick',sel:sel});const b=$('#pl');
        if(b){b.textContent=sel.size?('العب '+sel.size+' كروت مقلوبة'):'اختار من 1 لـ 4 كروت';b.disabled=!sel.size;b.style.opacity=sel.size?1:.45}};
      cv.addEventListener('click',ev=>{
        const b=cv.getBoundingClientRect();
        const x=(ev.clientX-b.left)/b.width*W,y=(ev.clientY-b.top)/b.height*(cv.height/2);
        for(let i=hRects.length-1;i>=0;i--){const q=hRects[i];
          if(x>=q.x&&x<=q.x+q.w&&y>=q.y&&y<=q.y+q.h){
            if(sel.has(i))sel.delete(i);else if(sel.size<4)sel.add(i);else{beep(220,.05);return}
            beep(620,.04);upd();return;
          }}
      });
      $('#pl').onclick=()=>{if(sel.size)res([...sel])};
      upd();
    });
    while(ok()){const me=turn,isH=me<cfg.h;
      let chosen;
      if(isH){if(cfg.h>1)await handoff(el,N[me]);if(!ok())return;
        const idx=await pickSel({hand:H[me],mode:'pick',msg:`دورك يا ${esc(N[me])}: اختار 1 لـ 4 كروت وقول إنها <b>${rn()}</b>`,extra:`<button class="btn" id="pl" disabled style="opacity:.45">اختار من 1 لـ 4 كروت</button>`});
        if(!ok())return;if(!idx.length)return;
        chosen=idx.sort((a,b)=>b-a).map(i=>H[me].splice(i,1)[0])}
      else{render({hand:cfg.h>=1?H[0]:null,msg:`${esc(N[me])} بيلعب...`});await sleep(800);if(!ok())return;const h=H[me];const have=h.filter(c=>c.r===rank);
        if(have.length){chosen=have.slice(0,Math.min(have.length,1+rand(3)));chosen.forEach(c=>h.splice(h.indexOf(c),1))}
        else{const k=1+(Math.random()<.3?1:0);chosen=shuffle(h).slice(0,Math.min(k,h.length));chosen.forEach(c=>h.splice(h.indexOf(c),1))}}
      pile.push(...chosen);claimed=chosen.length;last={who:me,cards:chosen,claim:rank,truth:chosen.every(c=>c.r===rank)};beep(400,.06);
      const nx=(me+1)%n;let call;
      if(nx<cfg.h){if(cfg.h>1)await handoff(el,N[nx]);if(!ok())return;
        render({hand:H[nx],msg:`${esc(N[me])} لعب <b>${chosen.length}</b> كروت وقال إنها <b>${rn()}</b> — تصدّقه ولا تقوله كذاب؟`,extra:`<div class="bl-btns"><button class="btn" id="lie" style="background:linear-gradient(90deg,#ff5f5f,#c62828);color:#fff">كذاب!</button><button class="btn alt" id="ok2">صدّقته</button></div>`});
        call=await new Promise(r=>{$('#lie').onclick=()=>r(true);$('#ok2').onclick=()=>r(false)})}
      else{render({hand:cfg.h>=1?H[0]:null,msg:`${esc(N[nx])} بيفكر في كلام ${esc(N[me])}...`});await sleep(900);if(!ok())return;const mine=H[nx].filter(c=>c.r===rank).length;call=(chosen.length+mine>4)||(H[me].length===0&&Math.random()<.8)||Math.random()<.18+chosen.length*.08}
      if(!ok())return;
      let loser=null;
      if(call){loser=last.truth?nx:me;
        await new Promise(r=>{render({reveal:last.cards,msg:`<b>${esc(N[nx])}</b> قال: كذاب!<br><b class="${last.truth?'good':'bad'}">${last.truth?'كان صادق':'كان بيكدب'}</b> · ${esc(N[loser])} ياخد ${pile.length} كروت`,extra:'<button class="btn" id="cn">كمّل</button>'});$('#cn').onclick=r});
        if(!ok())return;
        H[loser]=sortHand([...H[loser],...pile]);pile=[];claimed=0;beep(last.truth?300:800,.2)}
      if(!ok())return;
      if(H[me].length===0&&!(call&&loser===me)){
        const rest=H.reduce((a,h,i)=>i===me?a:a+h.length,0);
        el.innerHTML=`<div class="panel pop"><div class="huge">🏆</div><div class="big gold">${esc(N[me])} كسب!</div><p class="muted">خلص كروته الأول · الباقي معاهم ${rest} كروت</p></div><button class="btn" id="a">لعبة جديدة</button>`;$('#a').onclick=()=>openGame('bluff');return}
      nextRank();turn=nx}
  };
  setup();
});
