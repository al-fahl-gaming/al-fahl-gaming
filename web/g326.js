/* ===== سوليتير العنكبوت ===== */
add('spider','سوليتير العنكبوت','🕷️','ألعاب كوتشينة','لعبة العنكبوت: ١٠ أعمدة و١٠٤ كارت بلونين. رتّب نازل بنفس اللون (٩ على ١٠، ٨ على ٩...) وتقدر تنقل سلسلة كاملة بنفس اللون. لما تجمّع من K لـ A بنفس اللون بتتشال. اجمع ٨ سلاسل تكسب',el=>{
  const W=332,H=360,PAD=6,CW=30,CH=42,GAP=2,OV=14,BASE=8,COLBOT=298;
  const RK=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  const SU=['♠','♥'];
  let COLS=[],STOCK=[],SEL=null,runs=0,msg='',phase='play',wins=0;
  let best=store.get('spBest',0);
  let hist=[];

  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};
  const snap=()=>JSON.stringify({c:COLS,s:STOCK,r:runs});

  const deal=()=>{
    const d=[];
    for(let s=0;s<2;s++)for(let k=0;k<4;k++)for(let v=1;v<=13;v++)d.push({v,s,up:false});
    shuffle(d);
    COLS=[];for(let i=0;i<10;i++)COLS.push([]);
    let idx=0;
    for(let i=0;i<10;i++){
      const cnt=i<4?6:5;
      for(let k=0;k<cnt;k++)COLS[i].push(d[idx++]);
      COLS[i][COLS[i].length-1].up=true;
    }
    STOCK=d.slice(idx);
    SEL=null;runs=0;hist=[];phase='play';
    msg='اختار كارت من عمود وانقله على كارت أكبر منه بواحد';
  };

  const runFrom=(c,i)=>{
    const col=COLS[c];
    if(i<0||i>=col.length)return false;
    if(!col[i].up)return false;
    for(let k=i;k<col.length-1;k++){
      if(col[k].s!==col[k+1].s)return false;
      if(col[k].v!==col[k+1].v+1)return false;
    }
    return true;
  };
  const topOf=c=>COLS[c].length?COLS[c][COLS[c].length-1]:null;
  const canDrop=(c,card)=>{
    const t=topOf(c);
    if(!t)return true;
    return t.up&&t.v===card.v+1;
  };

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
      <span style="white-space:nowrap">سلاسل <b class="gold" id="spR" style="font-size:18px">0/8</b></span>
      <span style="white-space:nowrap">كسبت <b id="spS" style="font-size:18px">0</b></span>
      <span style="white-space:nowrap">أحسن <b id="spB" style="font-size:18px">${best||'—'}</b></span></div>
    <div style="display:flex;justify-content:center;margin-top:8px"><canvas id="spCv" width="${W}" height="${H}" style="width:100%;max-width:${W}px;height:auto;display:block;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas></div>
    <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="spM">—</div>
    <div class="row" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;max-width:332px;margin:8px auto 0">
      <button class="btn alt" id="spN" style="font-size:14px;padding:11px">لعبة جديدة</button>
      <button class="btn alt" id="spU" style="font-size:14px;padding:11px">تراجع</button>
      <button class="btn alt" id="spD" style="font-size:14px;padding:11px">وزّع كروت</button></div>`;
  const cv=$('#spCv'),c2=cv.getContext('2d');
  const rrect=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};
  const colX=c=>PAD+c*(CW+GAP);
  const ovFor=n=>n<=1?OV:Math.min(OV,Math.max(5,(COLBOT-BASE-CH)/(n-1)));

  const drawCard=(x,y,card,hi,isTop)=>{
    if(!card.up){
      c2.fillStyle='#243055';rrect(x,y,CW,CH,5);c2.fill();
      c2.strokeStyle='#ffffff22';c2.lineWidth=1;rrect(x,y,CW,CH,5);c2.stroke();
      c2.fillStyle='#4d5a86';c2.font='9px system-ui,sans-serif';c2.textAlign='center';c2.textBaseline='middle';
      c2.fillText('✧',x+CW/2,y+CH/2);
      return;
    }
    c2.fillStyle='#f7f4ea';rrect(x,y,CW,CH,5);c2.fill();
    c2.strokeStyle=hi?'#ffd54a':'#00000033';c2.lineWidth=hi?2.4:1;rrect(x,y,CW,CH,5);c2.stroke();
    const ink=card.s===1?'#c62828':'#1a1a1a';
    c2.fillStyle=ink;
    c2.textAlign='left';c2.textBaseline='top';c2.direction='ltr';
    c2.font='bold 8px system-ui,sans-serif';
    c2.fillText(RK[card.v-1]+SU[card.s],x+3,y+4);
    if(isTop){
      c2.textAlign='center';c2.textBaseline='middle';
      c2.font='bold 17px system-ui,sans-serif';
      c2.fillText(SU[card.s],x+CW/2,y+CH/2+5);
    }
  };

  const paint=()=>{
    c2.clearRect(0,0,W,H);
    const bg=c2.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#123a2c');bg.addColorStop(1,'#0a1d16');
    c2.fillStyle=bg;rrect(0,0,W,H,18);c2.fill();
    c2.strokeStyle='rgba(255,255,255,.07)';c2.lineWidth=2;rrect(1,1,W-2,H-2,18);c2.stroke();
    for(let c=0;c<10;c++){
      const x=colX(c);
      c2.strokeStyle='rgba(255,255,255,.10)';c2.lineWidth=1;
      rrect(x,BASE,CW,CH,5);c2.stroke();
      const col=COLS[c];const ov=ovFor(col.length);
      for(let i=0;i<col.length;i++){
        const y=BASE+i*ov;
        const hi=SEL&&SEL.c===c&&i>=SEL.i;
        drawCard(x,y,col[i],hi,i===col.length-1);
      }
    }
    const sx=W-PAD-CW-2,sy=H-CH-8;
    if(STOCK.length){
      c2.fillStyle='#243055';rrect(sx,sy,CW,CH,5);c2.fill();
      c2.strokeStyle='#ffd54a66';c2.lineWidth=1.4;rrect(sx,sy,CW,CH,5);c2.stroke();
      c2.fillStyle='#ffd54a';c2.font='bold 14px system-ui,sans-serif';c2.textAlign='center';c2.textBaseline='middle';
      c2.fillText(String(Math.ceil(STOCK.length/10)),sx+CW/2,sy+CH/2-4);
      c2.font='9px system-ui,sans-serif';c2.fillStyle='#ffffff99';
      c2.fillText('وزّع',sx+CW/2,sy+CH-11);
    }else{
      c2.strokeStyle='#ffffff22';c2.lineWidth=1.2;c2.setLineDash([5,4]);
      rrect(sx,sy,CW,CH,5);c2.stroke();c2.setLineDash([]);
    }
    $('#spR').textContent=runs+'/8';
    $('#spS').textContent=wins;
    $('#spB').textContent=best||'—';
    if(phase==='end'){
      $('#spM').innerHTML='جمعت الـ ٨ سلاسل! كسبت 🎉<br><button class="btn" id="spAgain" style="margin-top:10px;font-size:16px;padding:12px 22px">لعبة جديدة</button>';
      const b=$('#spAgain');if(b)b.onclick=()=>newGame();
    }else if(phase==='stuck'){
      $('#spM').innerHTML='مفيش حركة ممكنة — جرّب تراجع أو لعبة جديدة<br><button class="btn" id="spAgain" style="margin-top:10px;font-size:16px;padding:12px 22px">لعبة جديدة</button>';
      const b=$('#spAgain');if(b)b.onclick=()=>newGame();
    }else $('#spM').textContent=msg;
  };

  const completeRuns=()=>{
    let got=false;
    for(let c=0;c<10;c++){
      const col=COLS[c];
      if(col.length<13)continue;
      const st=col.length-13;
      let ok=true;
      for(let k=0;k<13;k++){
        const card=col[st+k];
        if(!card.up||card.v!==13-k||card.s!==col[st].s){ok=false;break}
      }
      if(!ok)continue;
      col.splice(st,13);
      if(col.length)col[col.length-1].up=true;
      runs++;got=true;
    }
    if(got){
      if(runs>=8){
        wins++;if(wins>best){best=wins;store.set('spBest',best)}
        phase='end';msg='جمعت الـ ٨ سلاسل!';
      }else msg='سلسلة كاملة اتشالت! فاضل '+(8-runs);
    }
    return got;
  };

  const stuckCheck=()=>{
    if(phase!=='play'||STOCK.length)return false;
    for(let a=0;a<10;a++){
      const col=COLS[a];
      for(let i=0;i<col.length;i++){
        if(!col[i].up)continue;
        if(!runFrom(a,i))continue;
        for(let b=0;b<10;b++){
          if(b===a)continue;
          const t=topOf(b);
          if(!t||(t.up&&t.v===col[i].v+1))return false;
        }
      }
    }
    phase='stuck';msg='مفيش حركة ممكنة';
    return true;
  };

  const tapCol=(c,cardIdx)=>{
    if(phase!=='play')return false;
    if(c<0||c>9)return false;
    const col=COLS[c];
    if(!col.length){
      if(SEL){
        hist.push(snap());
        const moved=COLS[SEL.c].splice(SEL.i);
        COLS[c]=moved;
        if(COLS[SEL.c].length)COLS[SEL.c][COLS[SEL.c].length-1].up=true;
        SEL=null;
        if(!completeRuns())msg='اتنقل للعمود الفاضي';
        stuckCheck();paint();return true;
      }
      msg='العمود فاضي';paint();return false;
    }
    let i=cardIdx;
    if(i==null||i<0)i=col.length-1;
    if(i>=col.length)i=col.length-1;
    if(SEL){
      if(SEL.c===c&&SEL.i===i){SEL=null;msg='شيلت الاختيار';paint();return false}
      const card=COLS[SEL.c][SEL.i];
      if(canDrop(c,card)){
        hist.push(snap());
        const moved=COLS[SEL.c].splice(SEL.i);
        COLS[c]=COLS[c].concat(moved);
        if(COLS[SEL.c].length)COLS[SEL.c][COLS[SEL.c].length-1].up=true;
        SEL=null;
        if(!completeRuns())msg='اتنقل — كمّل ترتيب السلاسل';
        stuckCheck();paint();return true;
      }
    }
    if(!col[i].up){msg='الكارت ده مغطي';paint();return false}
    if(!runFrom(c,i)){msg='مش سلسلة نازلة بنفس اللون';paint();return false}
    SEL={c,i};msg='اختار العمود اللي تنقل عليه';paint();return true;
  };

  const dealStock=()=>{
    if(phase!=='play')return false;
    if(!STOCK.length){msg='مفيش كروت فاضلة';paint();return false}
    if(COLS.some(c=>c.length===0)){msg='لازم تملأ الأعمدة الفاضية الأول';paint();return false}
    hist.push(snap());
    for(let c=0;c<10;c++){const card=STOCK.pop();card.up=true;COLS[c].push(card)}
    SEL=null;msg='وزّعت ١٠ كروت';
    completeRuns();stuckCheck();paint();return true;
  };

  const undo=()=>{
    if(!hist.length){msg='مفيش حاجة أرجعها';paint();return false}
    const s=JSON.parse(hist.pop());
    COLS=s.c;STOCK=s.s;runs=s.r;SEL=null;
    if(phase==='stuck')phase='play';
    msg='رجعت خطوة';paint();return true;
  };

  const newGame=()=>{deal();paint();return true};

  cv.addEventListener('pointerdown',e=>{
    const rc=cv.getBoundingClientRect();
    const x=(e.clientX-rc.left)*(W/rc.width),y=(e.clientY-rc.top)*(H/rc.height);
    const sx=W-PAD-CW-2,sy=H-CH-8;
    if(x>=sx&&x<=sx+CW&&y>=sy&&y<=sy+CH&&STOCK.length){dealStock();return}
    let c=Math.floor((x-PAD)/(CW+GAP));
    if(c<0)c=0;if(c>9)c=9;
    const col=COLS[c];
    if(!col.length){tapCol(c,0);return}
    let i=Math.floor((y-BASE)/ovFor(col.length));
    if(i<0)i=0;if(i>col.length-1)i=col.length-1;
    tapCol(c,i);
  });
  $('#spN').onclick=()=>newGame();
  $('#spU').onclick=()=>undo();
  $('#spD').onclick=()=>dealStock();

  el.__sp={st:()=>({COLS:COLS.map(c=>c.map(x=>({v:x.v,s:x.s,up:x.up}))),STOCK:STOCK.map(x=>({v:x.v,s:x.s})),SEL,runs,msg,phase,wins,best,hist:hist.length}),
    tap:(c,i)=>tapCol(c,i),
    deal:()=>dealStock(),
    undo:()=>undo(),
    newG:()=>newGame(),
    runFrom:(c,i)=>runFrom(c,i),
    tall:()=>{for(let k=0;k<16;k++){const cc=STOCK.pop();if(!cc)break;cc.up=true;COLS[0].push(cc)}paint();return COLS[0].length},
    forceRun:()=>{COLS[0]=[];for(let k=0;k<13;k++)COLS[0].push({v:13-k,s:0,up:true});const got=completeRuns();paint();return {got,runs:runs}},
    winAll:()=>{runs=8;wins++;if(wins>best){best=wins;store.set('spBest',best)}phase='end';msg='كسبت';paint();return phase}};

  deal();paint();
});
