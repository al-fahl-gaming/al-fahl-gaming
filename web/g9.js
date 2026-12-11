/* ===== دومينو ===== */
add('domino','دومينو','🎲','ألعاب كوتشينة','2 لـ 4 لاعبين · وصّل الأرقام',el=>{
  const ok=alive();const cfg=Object.assign({h:1,b:1},store.get('dcfg',{}));
  const setup=()=>{store.set('dcfg',cfg);el.innerHTML=`<div class="panel"><div class="big">دومينو</div><p class="muted" style="line-height:1.8">كل واحد معاه 7 قطع. وصّل قطعة بنفس الرقم على أي طرف من الصف. مفيش قطعة تنزلها؟ اسحب من الكومة، ولو الكومة فاضية بتعدّي. أول واحد يخلّص قطعه يكسب، ولو اللعبة اتقفلت اللي معاه نقط أقل يكسب.</p></div><div class="panel row" style="justify-content:space-between"><b>لاعبين بشر</b><span>${stp('h',cfg.h)}</span></div><div class="panel row" style="justify-content:space-between"><b>بوتات</b><span>${stp('b',cfg.b)}</span></div><button class="btn" id="go">ابدأ ▶️</button>`;
    wireStp(el,cfg,{h:[1,4],b:[0,3]},()=>{if(cfg.h+cfg.b<2)cfg.b=2-cfg.h;if(cfg.h+cfg.b>4)cfg.b=4-cfg.h;setup()});$('#go').onclick=play};
  const PIPS={0:[],1:[[.5,.5]],2:[[.28,.3],[.72,.7]],3:[[.28,.28],[.5,.5],[.72,.72]],4:[[.28,.28],[.72,.28],[.28,.72],[.72,.72]],5:[[.28,.28],[.72,.28],[.5,.5],[.28,.72],[.72,.72]],6:[[.3,.22],[.3,.5],[.3,.78],[.7,.22],[.7,.5],[.7,.78]]};
  const drawTile=(cv,a,b,land,last)=>{
    const u=+cv.dataset.u||38,w=land?u*2:u,h=land?u:u*2,R=Math.min(3,window.devicePixelRatio||1);
    cv.width=Math.round(w*R);cv.height=Math.round(h*R);cv.style.width=w+'px';cv.style.height=h+'px';
    const c=cv.getContext('2d');c.setTransform(R,0,0,R,0,0);c.clearRect(0,0,w,h);
    const rad=Math.max(3,u*0.16);
    const rr=(x,y,ww,hh,rd)=>{c.beginPath();c.moveTo(x+rd,y);c.arcTo(x+ww,y,x+ww,y+hh,rd);c.arcTo(x+ww,y+hh,x,y+hh,rd);c.arcTo(x,y+hh,x,y,rd);c.arcTo(x,y,x+ww,y,rd);c.closePath()};
    c.save();
    c.shadowColor=last?'rgba(255,213,74,.9)':'rgba(0,0,0,.55)';c.shadowBlur=last?13:5;c.shadowOffsetY=last?0:2;
    rr(1.2,1.2,w-2.4,h-2.4,rad);
    const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#fffdf4');g.addColorStop(.55,'#f4ecd6');g.addColorStop(1,'#ddd0ae');
    c.fillStyle=g;c.fill();c.restore();
    rr(1.2,1.2,w-2.4,h-2.4,rad);c.strokeStyle=last?'#ffd54a':'rgba(120,100,60,.6)';c.lineWidth=last?2:1;c.stroke();
    c.strokeStyle='rgba(80,64,36,.45)';c.lineWidth=1.2;
    c.beginPath();if(land){c.moveTo(w/2,5);c.lineTo(w/2,h-5)}else{c.moveTo(5,h/2);c.lineTo(w-5,h/2)}c.stroke();
    const pipR=Math.max(1.6,u*0.078);
    const half=(v,cx,cy,hh)=>{
      for(const[px,py]of PIPS[v]){const x=cx+(px-.5)*hh*2,y=cy+(py-.5)*hh*2;
        c.beginPath();c.arc(x,y,pipR,0,7);c.fillStyle='#2b2218';c.fill();
        c.beginPath();c.arc(x-pipR*0.28,y-pipR*0.32,pipR*0.34,0,7);c.fillStyle='rgba(255,255,255,.55)';c.fill()}
    };
    if(land){half(a,u*0.5,u*0.5,u*0.3);half(b,u*1.5,u*0.5,u*0.3)}
    else{half(a,u*0.5,u*0.5,u*0.3);half(b,u*0.5,u*1.5,u*0.3)}
  };
  const tileTag=(t,o)=>`<canvas class="dmt" data-u="${(o&&o.u)||38}" data-a="${t[0]}" data-b="${t[1]}" data-land="${o&&o.land?1:0}" data-last="${o&&o.last?1:0}"></canvas>`;
  const paintTiles=(root)=>{if(!root)return;root.querySelectorAll('canvas.dmt').forEach(cv=>{try{drawTile(cv,+cv.dataset.a,+cv.dataset.b,cv.dataset.land==='1',cv.dataset.last==='1')}catch(e){}});const st=root.querySelector('.dmb2');if(st)st.scrollLeft=st.scrollWidth};
  if(!document.getElementById('dmcss')){const st=document.createElement('style');st.id='dmcss';st.textContent=`
  .dmb2{display:flex;direction:ltr;gap:5px;justify-content:flex-start;align-items:center;padding:12px 10px;min-height:56px;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;border-radius:16px;background:linear-gradient(160deg,#1d5c3a,#124029 60%,#0e3322);box-shadow:inset 0 2px 10px #0006,0 6px 18px #0007;border:1px solid #ffffff1f}
  .dmt{display:block;border-radius:6px;flex:none}
  .dmh{display:flex;direction:ltr;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0}
  .dmbtn{border:0;background:none;padding:0;border-radius:8px;transition:transform .12s}
  .dmbtn:disabled{opacity:.3;filter:grayscale(.6)}
  .dmbtn:not(:disabled):active{transform:translateY(2px)}
  `;document.head.appendChild(st)}
  const play=async()=>{const n=cfg.h+cfg.b,ps=players();const N=Array.from({length:n},(_,i)=>i<cfg.h?(ps[i]||'لاعب '+(i+1)):BOTN[i-cfg.h]);
    let all=[];for(let a=0;a<=6;a++)for(let b=a;b<=6;b++)all.push([a,b]);all=shuffle(all);
    const H=N.map(()=>all.splice(0,7));let yard=all,board=[],L=-1,R=-1,turn=0,pass=0;
    const sum=h=>h.reduce((x,t)=>x+t[0]+t[1],0);
    const pl=(n,one,two,many)=>{if(n===0)return many;const m=n%100;if(n===1)return one;if(n===2)return two;if(m>=3&&m<=10)return many;return one};
    const pts=n=>n+' '+pl(n,'نقطة','نقطتين','نقط');
    const fits=t=>!board.length||t[0]===L||t[1]===L||t[0]===R||t[1]===R;
    const putL=t=>{if(!board.length){board=[t];L=t[0];R=t[1];return}if(t[1]===L){board.unshift([t[0],t[1]]);L=t[0]}else{board.unshift([t[1],t[0]]);L=t[1]}};
    const putR=t=>{if(!board.length){board=[t];L=t[0];R=t[1];return}if(t[0]===R){board.push([t[0],t[1]]);R=t[1]}else{board.push([t[1],t[0]]);R=t[0]}};
    const view=(msg,hand,okm,extra)=>{el.innerHTML=`<div class="panel" style="padding:10px"><div class="seatrow">${N.map((x,i)=>`<div><div class="muted" style="${i===turn?'color:#ffd54a':''}">${esc(x)}</div><b>${H[i].length} قطعة</b></div>`).join('')}</div><div class="muted">الكومة: ${yard.length} · فوزك: ${rec.w} من ${rec.n}</div></div><div class="dmb2">${board.length?board.map((t,i)=>tileTag(t,{u:34,land:1,last:i===board.length-1})).join(''):'<span class="muted" style="margin:auto">الطاولة فاضية</span>'}</div>${msg?`<div class="panel" style="padding:10px">${msg}</div>`:''}${hand?`<div class="dmh">${hand.map((t,i)=>`<button class="dmbtn" data-i="${i}" ${okm&&!okm[i]?'disabled':''}>${tileTag(t,{u:38})}</button>`).join('')}</div>`:''}${extra||''}`;paintTiles(el)};
    let winner=-1,blocked=false;
    let rec=Object.assign({w:0,n:0},store.get('dmrec',{})||{});
    window.__dm={board:()=>board.length,hands:()=>H.map(h=>h.length),turn:()=>turn,winner:()=>winner,
      blocked:()=>blocked,rec:()=>store.get('dmrec',{})||{w:0,n:0},cfg:()=>({h:cfg.h,b:cfg.b}),play:()=>play()};
    while(ok()&&winner<0){const me=turn,isH=me<cfg.h;let acted=false;
      for(let g=0;g<40&&!acted&&ok();g++){const hand=H[me];const okm=hand.map(fits),can=okm.some(x=>x);
        if(isH){if(cfg.h>1&&g===0)await handoff(el,N[me]);if(!ok())return;
          const noMove=!can;const canDraw=yard.length>0;
          view(`دورك يا ${esc(N[me])}`+(noMove?(canDraw?' · مفيش قطعة تنزلها، اسحب':' · مفيش قطعة والكومة فاضية'):''),hand,okm,noMove?(canDraw?'<button class="btn" id="dr">اسحب قطعة 🁣</button>':'<button class="btn" id="ps">عدّي</button>'):'');
          const act=await new Promise(r=>{$$('.dmbtn',el).forEach(b=>b.onclick=()=>r(['p',+b.dataset.i]));const d=$('#dr');if(d)d.onclick=()=>r(['d']);const p=$('#ps');if(p)p.onclick=()=>r(['s'])});if(!ok())return;
          if(act[0]==='d'){hand.push(yard.pop());continue}
          if(act[0]==='s'){pass++;acted=true;break}
          const t=hand[act[1]];let side='R';
          if(!board.length)side='R';else{const cl=t[0]===L||t[1]===L,cr=t[0]===R||t[1]===R;
            if(cl&&cr&&L!==R){view('تحطها على أنهي طرف؟',hand,hand.map(()=>false),`<div class="row"><button class="btn sm" id="sl">◀ الطرف الشمال (${L})</button><button class="btn sm" id="sr">الطرف اليمين (${R}) ▶</button></div>`);side=await new Promise(r=>{$('#sl').onclick=()=>r('L');$('#sr').onclick=()=>r('R')});if(!ok())return}
            else side=cl&&!(cr&&L===R&&false)?(cr?'R':'L'):'R';if(cl&&!cr)side='L';if(cr&&!cl)side='R'}
          hand.splice(act[1],1);side==='L'?putL(t):putR(t);pass=0;acted=true;beep(450,.05)}
        else{view(`${esc(N[me])} بيفكر...`,cfg.h===1?H[0]:null,cfg.h===1?H[0].map(()=>false):null);await sleep(window.__dmFast?0:700);if(!ok())return;
          if(can){const cands=hand.map((t,i)=>({t,i})).filter(x=>okm[x.i]).sort((a,b)=>(b.t[0]+b.t[1])-(a.t[0]+a.t[1]));const {t,i}=cands[0];
            hand.splice(i,1);if(!board.length)putR(t);else if(t[0]===R||t[1]===R)putR(t);else putL(t);pass=0;acted=true;beep(450,.05)}
          else if(yard.length){hand.push(yard.pop())}
          else{pass++;acted=true}}}
      if(!ok())return;
      if(H[me].length===0){winner=me;break}
      if(pass>=n){blocked=true;break}
      turn=(turn+1)%n}
    if(blocked){const s=H.map(sum);const m=Math.min(...s);winner=s.indexOf(m)}
    rec.n++;if(winner===0)rec.w++;store.set('dmrec',{w:rec.w,n:rec.n});
    const scores=N.map((x,i)=>`${esc(x)}: ${pts(sum(H[i]))}`).join(' · ');
    const shareLine='دومينو · '+(winner===0?'كسبت':'خسرت')+' · نتيجتك '+pts(sum(H[0]));
    el.innerHTML=`<div class="panel pop" style="text-align:center">
      <div class="muted" style="font-size:13px">خلصت المباراة</div>
      <div class="big gold" style="margin-top:2px">${winner===0?'كسبت!':esc(N[winner])+' كسب'}</div>
      <div class="muted" style="margin-top:6px">${blocked?'اللعبة اتقفلت واللي معاه نقط أقل كسب · ':''}${scores}</div>
      <div class="muted" style="font-size:12.5px;margin-top:4px">فوزك: ${rec.w} من ${rec.n}</div>
      <div class="row" style="gap:8px;margin-top:9px">
        <button class="btn" id="a" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>
        <button class="btn alt" id="sh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>
      </div></div>
      <div class="dmb2">${board.map((t,i)=>tileTag(t,{u:34,land:1,last:i===board.length-1})).join('')}</div>`;
    paintTiles(el);
    const ab=$('#a',el);if(ab)ab.onclick=()=>play();
    const sb=$('#sh',el);if(sb)sb.onclick=()=>shareResult('domino',shareLine);
    try{const cc=el.querySelector('.panel.pop');if(cc)cc.scrollIntoView({block:'center'})}catch(e){}};
  setup();
});
