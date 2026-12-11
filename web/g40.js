/* ===== منقلة (مانكالا) ===== */
add('mancala','منقلة','🫘','ألعاب ذكاء','لعبة الحُفر والبذور ضد بوت بيفكر كذا حركة قدام',el=>{
  const ok=alive();
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  const sow=(s0,i,pl)=>{const s=s0.slice(),own=pl?6:13,opp=pl?13:6;let n=s[i];s[i]=0;let p=i;while(n>0){p=(p+1)%14;if(p===opp)continue;s[p]++;n--}
    let extra=p===own,cap=0;if(!extra&&s[p]===1&&(pl?p<6:(p>6&&p<13))&&s[12-p]>0){cap=s[12-p]+1;s[own]+=cap;s[p]=0;s[12-p]=0}
    return{s,extra,cap}};
  const moves=(s,pl)=>{const o=pl?0:7,r=[];for(let k=0;k<6;k++)if(s[o+k]>0)r.push(o+k);return r};
  const fin=s=>{const a=s.slice(0,6).reduce((x,y)=>x+y,0),b=s.slice(7,13).reduce((x,y)=>x+y,0);if(a&&b)return null;const t=s.slice();for(let k=0;k<6;k++){t[6]+=t[k];t[k]=0;t[13]+=t[7+k];t[7+k]=0}return t};
  const ev=s=>s[13]-s[6];
  const srch=(s,d,pl,al,be)=>{const f=fin(s);if(f)return ev(f)*2;if(d===0)return ev(s);const ms=moves(s,pl);
    if(!pl){let b=-1e9;for(const m of ms){const r=sow(s,m,false);const v=srch(r.s,r.extra?d:d-1,r.extra?false:true,al,be);b=Math.max(b,v);al=Math.max(al,b);if(al>=be)break}return b}
    let b=1e9;for(const m of ms){const r=sow(s,m,true);const v=srch(r.s,r.extra?d:d-1,r.extra?true:false,al,be);b=Math.min(b,v);be=Math.min(be,b);if(al>=be)break}return b};

  let lvl=store.get('mnlvl','hard');
  const W=344,H=232,M=8,SW=44,PX=58,STEP=38,PR=17;
  let s=[4,4,4,4,4,4,0,4,4,4,4,4,4,0],turn=true,over='',msg='دورك: اختار حفرة من تحت',busy=false,tok=0;
  let best=null,prevBest=0,justBest=false,wonLast=false,drewLast=false;

  const readBest=()=>{const v=store.get('mnbest',null);return (typeof v==='number'&&v>0)?v:null};
  const bestTxt=()=>{const b=readBest();return b?String(b):'—'};
  const margin=()=>Math.abs(s[6]-s[13]);
  const verdict=()=>{if(drewLast)return 'تعادل';if(!wonLast)return 'البوت غلبك';return margin()>=10?'سيد المنقلة':'كسبت، تمام'};
  const recLine=()=>{
    if(justBest)return 'أحسن فرق ليك: '+margin();
    if(prevBest>0)return 'أحسن فرق قبل كده: '+prevBest;
    return 'لسه مفيش فوز مسجل';
  };
  const scoreLine=()=>{
    if(drewLast)return 'تعادل '+s[6]+' مقابل '+s[13];
    if(wonLast)return 'كسبت '+s[6]+' مقابل '+s[13];
    return 'البوت كسب '+s[13]+' مقابل '+s[6];
  };
  const shareLine=()=>{
    if(drewLast)return 'تعادلت في المنقلة '+s[6]+' مقابل '+s[13];
    if(wonLast)return 'كسبت في المنقلة '+s[6]+' مقابل '+s[13];
    return 'البوت غلبني في المنقلة '+s[13]+' مقابل '+s[6];
  };

  el.innerHTML=`<div id="mnEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div id="mnT" style="font-size:18px;font-weight:800;color:#ffd54a">خلصت اللعبة</div>
      <div id="mnV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="mnSc" style="font-size:15px;margin-top:6px"></div>
      <div id="mnRec" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="mnAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">لعبة جديدة</button>
        <button id="mnSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div id="mnPlay">
      <div class="row" style="flex-wrap:nowrap;gap:6px"><button class="tab ${lvl==='easy'?'on':''}" id="lz" style="flex:1;min-width:0">سهل</button><button class="tab ${lvl==='hard'?'on':''}" id="lh" style="flex:1;min-width:0">صعب</button></div>
      <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 4px;text-align:center;padding:8px 6px;font-size:12.5px">
        <span style="white-space:nowrap">أنت <b class="gold" style="font-size:17px" id="mnMe">0</b></span>
        <span style="white-space:nowrap">البوت <b style="font-size:17px" id="mnBo">0</b></span>
        <span style="white-space:nowrap">أحسن فرق <b class="gold" style="font-size:15px" id="mnBe">—</b></span></div>
      <div class="panel" style="text-align:center;padding:8px" id="mnm"><b>دورك: اختار حفرة من تحت</b></div>
      <div style="display:flex;justify-content:center;margin-top:6px"><canvas id="mnc" width="${W}" height="${H}" style="max-width:100%;border-radius:16px;touch-action:none;box-shadow:0 10px 24px rgba(0,0,0,.5)"></canvas></div>
      <div class="row" style="justify-content:center;margin-top:10px"><button class="btn sm alt" id="nw" style="white-space:nowrap">لعبة جديدة</button></div>
      <div style="text-align:center;opacity:.7;font-size:13px;margin-top:6px">مخزنك على اليمين · مخزن البوت على الشمال</div>
    </div>`;
  const card=el.querySelector('#mnEnd'),cT=el.querySelector('#mnT'),cV=el.querySelector('#mnV'),
        cS=el.querySelector('#mnSc'),cR=el.querySelector('#mnRec'),
        agB=el.querySelector('#mnAg'),shB=el.querySelector('#mnSh'),playEl=el.querySelector('#mnPlay');
  if(typeof shareResult!=='function')shB.style.display='none';
  agB.onclick=()=>start();
  shB.onclick=()=>{try{shareResult('mancala',shareLine())}catch(e){}};
  const q=id=>el.querySelector('#'+id);
  const cv=q('mnc'),c=cv.getContext('2d');

  const pitXY=i=>{if(i===6)return[290+SW/2,H/2];if(i===13)return[M+SW/2,H/2];
    if(i<6)return[PX+PR+i*STEP,204];return[PX+PR+(12-i)*STEP,46]};
  const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  let pop={};
  const stones=(cx,cy,n,r)=>{
    const put=(x,y,rr2,k)=>{c.fillStyle=['#e8d3a9','#d9b98a','#c9a06b','#f0e0bf'][k%4];
      c.beginPath();c.ellipse(x,y+1.2,rr2,rr2*.86,0,0,7);c.fill();
      c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(x-rr2*.3,y-rr2*.25,rr2*.36,rr2*.3,0,0,7);c.fill();
      c.strokeStyle='rgba(60,35,10,.35)';c.lineWidth=.8;c.beginPath();c.ellipse(x,y+1.2,rr2,rr2*.86,0,0,7);c.stroke()};
    if(n<=0)return;
    if(n<=5){const spots=[[0,0],[-1,0],[1,0],[0,-1],[0,1]];
      for(let k=0;k<n;k++)put(cx+spots[k][0]*r*.62,cy+spots[k][1]*r*.62,r*.42,k);
    }else if(n<=9){const ring=[[0,0],[-1,-.6],[1,-.6],[-1,.6],[1,.6],[0,-1],[0,1],[-.6,0],[.6,0]];
      for(let k=0;k<n;k++)put(cx+ring[k][0]*r*.6,cy+ring[k][1]*r*.6,r*.34,k);
    }else{const cnt=Math.min(n,14);
      for(let k=0;k<cnt;k++){const a=k*2.4,rad=r*.62*Math.sqrt(k/cnt);put(cx+Math.cos(a)*rad,cy+Math.sin(a)*rad,r*.28,k)}}
  };

  const paint=()=>{
    const g0=c.createLinearGradient(0,0,0,H);g0.addColorStop(0,'#6b4a24');g0.addColorStop(.5,'#5a3c1c');g0.addColorStop(1,'#3d2711');
    c.fillStyle=g0;rr(0,0,W,H,16);c.fill();
    c.strokeStyle='#2a1a0a';c.lineWidth=2;rr(1,1,W-2,H-2,15);c.stroke();
    c.fillStyle='rgba(255,255,255,.07)';rr(6,6,W-12,3,2);c.fill();
    const store=(i,x)=>{const n=s[i];c.fillStyle='#3a2410';rr(x,10,SW,H-20,12);c.fill();
      c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=2;rr(x,10,SW,H-20,12);c.stroke();
      c.fillStyle='rgba(255,255,255,.06)';rr(x+3,13,SW-6,6,3);c.fill();
      stones(x+SW/2,H/2+26,n,17);
      c.fillStyle='#ffd54a';c.font='bold 20px sans-serif';c.textAlign='center';c.textBaseline='middle';
      c.fillText(String(n),x+SW/2,H/2-26);
      c.fillStyle='rgba(255,255,255,.35)';c.font='9px sans-serif';
      c.fillText(i===6?'مخزنك':'البوت',x+SW/2,H-18)};
    store(13,M);store(6,290);
    for(let i=0;i<14;i++){
      if(i===6||i===13)continue;
      const[x,y]=pitXY(i),mine=i<6,playable=mine&&turn&&!over&&s[i]>0;
      c.fillStyle='#2e1c0c';c.beginPath();c.arc(x,y,PR+3,0,7);c.fill();
      const gr=c.createRadialGradient(x-4,y-5,3,x,y,PR+3);
      gr.addColorStop(0,'#3a2410');gr.addColorStop(1,'#160c04');
      c.fillStyle=gr;c.beginPath();c.arc(x,y,PR,0,7);c.fill();
      c.strokeStyle='rgba(255,255,255,.10)';c.lineWidth=1.5;c.beginPath();c.arc(x,y,PR,0,7);c.stroke();
      if(playable){c.strokeStyle='rgba(255,213,74,.9)';c.lineWidth=2.5;c.beginPath();c.arc(x,y,PR+3.5,0,7);c.stroke()}
      const pv=pop[i]||0;
      stones(x,y,s[i],PR*(1+pv*.22));
      if(s[i]>0){c.fillStyle=mine?'rgba(255,255,255,.85)':'rgba(255,255,255,.5)';
        c.font='bold 10px sans-serif';c.textAlign='center';c.textBaseline='middle';
        c.fillText(String(s[i]),x,y-PR-8)}
    }
    if(over){c.fillStyle='rgba(10,6,20,.62)';rr(0,0,W,H,16);c.fill();
      c.textAlign='center';c.textBaseline='middle';c.font='bold 22px sans-serif';
      c.fillStyle=wonLast?'#7ce38b':(drewLast?'#ffe082':'#ff9b9b');
      c.fillText(drewLast?'تعادل':(wonLast?'كسبت':'البوت كسب'),W/2,H/2)}
  };

  const hud=()=>{
    const m=q('mnm');if(m)m.innerHTML='<b>'+(over||msg)+'</b>';
    const a=q('mnMe');if(a)a.textContent=s[6];
    const b=q('mnBo');if(b)b.textContent=s[13];
    const e=q('mnBe');if(e)e.textContent=bestTxt();
  };

  const bump=keys=>{keys.forEach(k=>pop[k]=1);
    const t0=Date.now();
    const f=()=>{const k=1-(Date.now()-t0)/300;keys.forEach(j=>pop[j]=Math.max(0,k));paint();if(k>0)requestAnimationFrame(f)};
    try{f()}catch(e){}};

  const showCard=()=>{
    cT.textContent='خلصت اللعبة';
    cV.textContent=verdict();
    cS.textContent=scoreLine();
    cR.textContent=recLine();
    hud();
    card.style.display='block';
    playEl.style.display='none';
  };

  const end=()=>{
    const f=fin(s);
    if(!f)return false;
    s=f;
    wonLast=s[6]>s[13];drewLast=s[6]===s[13];
    over=wonLast?'كسبت':(drewLast?'تعادل':'البوت كسب');
    if(wonLast){const m=s[6]-s[13];
      if(prevBest===0||m>prevBest){best=m;justBest=true;store.set('mnbest',m)}}
    try{beep(wonLast?880:240,.16)}catch(e){}
    showCard();
    return true;
  };

  const diffPits=(a,b)=>{const o=[];for(let i=0;i<14;i++)if(a[i]!==b[i])o.push(i);return o};
  const after=(r,changed)=>{s=r.s;try{beep(r.cap?250:500,.06)}catch(e){}bump(changed);if(end()){hud();paint();return false}return true};

  const botTurn=()=>{
    if(!ok()||over||!busy)return;
    const my=tok;
    const ms=moves(s,false);if(!ms.length){hud();return}
    let bm=ms[0],bv=-1e9;const dd=lvl==='easy'?1:5;
    for(const m of ms){const r=sow(s,m,false);const v=srch(r.s,r.extra?dd+1:dd,r.extra?false:true,-1e9,1e9)+Math.random()*(lvl==='easy'?3:.5);if(v>bv){bv=v;bm=m}}
    if(lvl==='easy'&&Math.random()<.3)bm=ms[Math.floor(Math.random()*ms.length)];
    const before=s.slice();const r=sow(s,bm,false);
    if(!after(r,diffPits(before,r.s)))return;
    if(r.extra){msg='البوت لعب تاني';hud();paint();later(700,()=>{if(tok===my)botTurn()})}
    else{turn=true;busy=false;msg='دورك: اختار حفرة من تحت';hud();paint()}
  };

  const play=i=>{
    if(!turn||busy||over||i>5||s[i]===0)return false;
    const before=s.slice();const r=sow(s,i,true);
    if(!after(r,diffPits(before,r.s)))return true;
    if(r.extra){msg='لعبة تاني!';hud();paint();return true}
    turn=false;busy=true;msg='دور البوت...';hud();paint();
    const my=tok;
    later(700,()=>{if(tok===my)botTurn()});
    return true;
  };

  const start=()=>{
    tok++;
    s=[4,4,4,4,4,4,0,4,4,4,4,4,4,0];
    turn=true;over='';busy=false;msg='دورك: اختار حفرة من تحت';
    justBest=false;wonLast=false;drewLast=false;
    prevBest=readBest()||0;best=prevBest||null;
    pop={};
    card.style.display='none';playEl.style.display='block';
    q('lz').className='tab '+(lvl==='easy'?'on':'');
    q('lh').className='tab '+(lvl==='hard'?'on':'');
    hud();paint();
    return true;
  };

  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    const b=cv.getBoundingClientRect();
    const x=(e.clientX-b.left)/b.width*W,y=(e.clientY-b.top)/b.height*H;
    for(let i=0;i<6;i++){const[px,py]=pitXY(i);if(Math.hypot(x-px,y-py)<PR+8){play(i);return}}
  });
  listen(q('nw'),'click',()=>start());
  listen(q('lz'),'click',()=>{lvl='easy';store.set('mnlvl',lvl);start()});
  listen(q('lh'),'click',()=>{lvl='hard';store.set('mnlvl',lvl);start()});

  window.__mn=()=>({
    s:s.slice(),turn:turn,over:over,busy:busy,msg:msg,lvl:lvl,me:s[6],bot:s[13],
    best:best,prevBest:prevBest,justBest:justBest,wonLast:wonLast,drewLast:drewLast,
    verdict:verdict(),recLine:recLine(),shareLine:shareLine(),bestTxt:bestTxt(),scoreLine:scoreLine(),
    cardText:card.textContent.replace(/\s+/g,' ').trim(),
    cardFirst:!!(el.firstElementChild&&el.firstElementChild.id==='mnEnd'),
    card:card.style.display!=='none',
    playShown:playEl.style.display!=='none',
    hasShare:typeof shareResult==='function',
    hud:()=>({me:q('mnMe').textContent,bo:q('mnBo').textContent,be:q('mnBe').textContent,m:q('mnm').textContent}),
    play:i=>play(i),
    setS:a=>{s=a.slice();hud();paint();return true},
    endGame:()=>{const r=end();hud();paint();return r},
    botMove:()=>{busy=true;turn=false;botTurn();return true},
    newGame:()=>start(),
    share:()=>{try{shareResult('mancala',shareLine())}catch(e){return false}return true},
    draw:()=>paint(),
    canvas:()=>cv,pitXY:i=>pitXY(i),againBtn:agB,shareBtn:shB,cardEl:card
  });

  start();
});
