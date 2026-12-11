/* ===== فري سيل ===== */
add('freecell','فري سيل','🃏','ألعاب كوتشينة','سوليتير فري سيل: ٨ أعمدة و٤ خلايا فاضية. رتّب كل الكروت على الأساسات من الأس للملك. في العمود الكروت بتنزل بالتبادل بين الأحمر والأسود',el=>{
  const SUITS=['♠','♥','♦','♣'],RANKS=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  let free=[null,null,null,null],found=[0,0,0,0],cols=[],sel=null,moves=0,msg='',phase='play';
  let wins=store.get('fcWin',0),hist=[];
  const isRed=c=>c.s===1||c.s===2;
  const cardTxt=c=>RANKS[c.r-1]+SUITS[c.s];

  const deal=()=>{
    const raw=[];
    for(let s=0;s<4;s++)for(let r=1;r<=13;r++)raw.push({r,s});
    const deck=shuffle(raw);
    cols=Array.from({length:8},()=>[]);
    deck.forEach((c,i)=>cols[i%8].push(c));
    free=[null,null,null,null];found=[0,0,0,0];sel=null;moves=0;hist=[];phase='play';
    msg='دوس على كارت وبعدها على مكان تاني';
  };

  const snap=()=>{hist.push(JSON.stringify({free,found,cols,moves}));if(hist.length>60)hist.shift()};
  const restore=()=>{
    if(!hist.length){msg='مفيش حركة ترجعها';return false}
    const s=JSON.parse(hist.pop());
    free=s.free;found=s.found;cols=s.cols;moves=s.moves;sel=null;msg='رجعت حركة';return true;
  };

  const validRun=(ci,i)=>{
    const col=cols[ci];
    if(i<0||i>=col.length)return false;
    for(let k=i;k<col.length-1;k++){
      if(col[k].r!==col[k+1].r+1)return false;
      if(isRed(col[k])===isRed(col[k+1]))return false;
    }
    return true;
  };
  const freeCount=()=>free.filter(x=>!x).length;
  const emptyCols=()=>cols.filter(c=>c.length===0).length;
  const cap=(destEmpty)=>Math.max(1,(freeCount()+1)*Math.pow(2,Math.max(0,emptyCols()-(destEmpty?1:0))));

  const run=()=>{
    if(!sel)return null;
    if(sel.type==='col')return cols[sel.c].slice(sel.i);
    if(sel.type==='free')return free[sel.i]?[free[sel.i]]:null;
    return null;
  };
  const take=()=>{
    if(sel.type==='col')cols[sel.c].splice(sel.i);
    else free[sel.i]=null;
  };

  const toCol=(ci)=>{
    const r=run();
    if(!r||!r.length)return false;
    if(sel.type==='col'&&sel.c===ci)return false;
    const dest=cols[ci];
    if(dest.length===0){
      if(r.length>cap(true)){msg='مش قادر أنقل '+r.length+' كروت — مفيش خلايا فاضية كفاية';return false}
    }else{
      if(!(dest[dest.length-1].r===r[0].r+1&&isRed(dest[dest.length-1])!==isRed(r[0]))){msg='الكارت ده مش بينزل على اللي تحته';return false}
      if(r.length>cap(false)){msg='مش قادر أنقل '+r.length+' كروت — مفيش خلايا فاضية كفاية';return false}
    }
    snap();take();
    r.forEach(c=>dest.push(c));
    moves++;sel=null;msg='تمام';return true;
  };

  const toFree=(fi)=>{
    const r=run();
    if(!r||r.length!==1){msg='الخانة بتاخد كارت واحد بس';return false}
    if(free[fi]){msg='الخانة دي فيها كارت';return false}
    snap();take();free[fi]=r[0];moves++;sel=null;msg='حطيت الكارت في خانة فاضية';return true;
  };

  const toFound=(fi)=>{
    const r=run();
    if(!r||r.length!==1){msg='الأساس بياخد كارت واحد';return false}
    const c=r[0];
    if(c.s!==fi){msg='الأساس ده لنوع تاني';return false}
    if(c.r!==found[fi]+1){msg='لازم '+RANKS[found[fi]]+' الأول';return false}
    snap();take();found[fi]=c.r;moves++;sel=null;msg='كارت على الأساس';
    checkWin();return true;
  };

  const checkWin=()=>{
    if(found.every(v=>v===13)){
      phase='over';wins++;store.set('fcWin',wins);msg='خلصت اللعبة! كل الكروت على الأساسات';
    }
  };

  const auto=()=>{
    let moved=0,guard=0;
    while(guard++<60){
      let did=false;
      for(let ci=0;ci<8&&!did;ci++){
        const col=cols[ci];if(!col.length)continue;
        const c=col[col.length-1];
        if(c.r===found[c.s]+1){
          snap();col.pop();found[c.s]=c.r;moves++;did=true;moved++;
        }
      }
      if(!did)for(let fi=0;fi<4&&!did;fi++){
        const c=free[fi];if(!c)continue;
        if(c.r===found[c.s]+1){snap();free[fi]=null;found[c.s]=c.r;moves++;did=true;moved++}
      }
      if(!did)break;
    }
    sel=null;
    msg=moved?('نقلت '+moved+' كارت للأساس'):'مفيش كارت ينفع يروح الأساس دلوقتي';
    checkWin();
    return moved;
  };

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
      <span style="white-space:nowrap">حركات <b class="gold" id="fcM" style="font-size:18px">0</b></span>
      <span style="white-space:nowrap">كسبت <b id="fcW" style="font-size:18px">${wins||0}</b></span>
      <span style="white-space:nowrap">أساسات <b id="fcF" style="font-size:18px">0/52</b></span></div>
    <div class="panel" style="padding:8px"><div id="fcB" style="max-width:332px;margin:0 auto"></div></div>
    <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="fcMsg">—</div>
    <div class="row" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;max-width:332px;margin:8px auto 0">
      <button class="btn alt" id="fcNew" style="font-size:14px;padding:11px">لعبة جديدة</button>
      <button class="btn alt" id="fcUndo" style="font-size:14px;padding:11px">تراجع</button>
      <button class="btn alt" id="fcAuto" style="font-size:14px;padding:11px">للساس</button></div>`;

  const draw=()=>{
    let top='';
    for(let i=0;i<4;i++){
      const c=free[i];
      const isSel=sel&&sel.type==='free'&&sel.i===i;
      const inner=c?`<div style="background:#f7f7fb;color:${isRed(c)?'#c62828':'#111'};width:100%;height:100%;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;direction:ltr;border:2px solid ${isSel?'#ffd54a':'transparent'}">${RANKS[c.r-1]}${SUITS[c.s]}</div>`:'';
      top+=`<div data-free="${i}" style="height:56px;border-radius:7px;display:flex;align-items:center;justify-content:center;${c?'':'background:rgba(255,255,255,.06);border:1px dashed rgba(255,255,255,.22)'}">${inner}</div>`;
    }
    for(let s2=0;s2<4;s2++){
      const r=found[s2];
      const red=(s2===1||s2===2);
      top+=`<div data-found="${s2}" style="height:56px;border-radius:7px;display:flex;align-items:center;justify-content:center;background:rgba(255,213,74,.10);border:1px solid rgba(255,213,74,.35);color:${r?(red?'#ff8a8a':'#f2f0ff'):(red?'rgba(255,138,138,.45)':'rgba(232,226,255,.45)')};font-size:${r?'14px':'20px'};font-weight:700;direction:ltr">${r?RANKS[r-1]+SUITS[s2]:SUITS[s2]}</div>`;
    }
    let body='';
    cols.forEach((col,ci)=>{
      let inner='';
      if(!col.length)inner=`<div style="height:56px;border-radius:7px;border:1px dashed rgba(255,255,255,.22);background:rgba(255,255,255,.05)"></div>`;
      col.forEach((c,i)=>{
        const isSel=sel&&sel.type==='col'&&sel.c===ci&&i>=sel.i;
        inner+=`<div data-col="${ci}" data-i="${i}" style="height:56px;margin-top:${i?-30:0}px;border-radius:7px;background:#f7f7fb;color:${isRed(c)?'#c62828':'#111'};border:2px solid ${isSel?'#ffd54a':'rgba(0,0,0,.20)'};display:flex;align-items:flex-start;justify-content:center;padding-top:3px;font-size:14px;font-weight:700;letter-spacing:-.5px;direction:ltr">${RANKS[c.r-1]}${SUITS[c.s]}</div>`;
      });
      body+=`<div data-colarea="${ci}" style="min-height:60px">${inner}</div>`;
    });
    $('#fcB').innerHTML=`<div style="display:grid;grid-template-columns:repeat(8,1fr);gap:3px">${top}</div>
      <div style="display:grid;grid-template-columns:repeat(8,1fr);gap:3px;margin-top:8px;align-items:start">${body}</div>`;
    $('#fcM').textContent=moves;
    $('#fcW').textContent=wins||0;
    $('#fcF').textContent=found.reduce((a,b)=>a+b,0)+'/52';
    $('#fcMsg').textContent=msg;
  };

  $('#fcB').onclick=e=>{
    const t=e.target;
    const cardEl=t.closest('[data-col]');
    const freeEl=t.closest('[data-free]');
    const foundEl=t.closest('[data-found]');
    const areaEl=t.closest('[data-colarea]');
    if(cardEl){
      const ci=+cardEl.getAttribute('data-col'),i=+cardEl.getAttribute('data-i');
      if(sel&&!(sel.type==='col'&&sel.c===ci)){toCol(ci)}
      else if(validRun(ci,i)){sel={type:'col',c:ci,i};msg='الكارت مختار — دوس على المكان اللي تحبه'}
      else{msg='الكروت دي مش نازلة بالتبادل — اختار من كارت تحتيهم';sel=null}
      draw();return;
    }
    if(freeEl){
      const fi=+freeEl.getAttribute('data-free');
      if(sel)toFree(fi);
      else if(free[fi]){sel={type:'free',i:fi};msg='الكارت مختار'}
      else msg='الخانة فاضية';
      draw();return;
    }
    if(foundEl){
      const fi=+foundEl.getAttribute('data-found');
      if(sel)toFound(fi);else msg='اختار كارت الأول';
      draw();return;
    }
    if(areaEl){
      const ci=+areaEl.getAttribute('data-colarea');
      if(sel)toCol(ci);else msg='اختار كارت الأول';
      draw();return;
    }
  };
  $('#fcNew').onclick=()=>{deal();draw()};
  $('#fcUndo').onclick=()=>{restore();draw()};
  $('#fcAuto').onclick=()=>{auto();draw()};

  el.__fc={st:()=>({free:free.map(c=>c?cardTxt(c):null),found:found.slice(),cols:cols.map(c=>c.map(cardTxt)),sel,msg,moves,phase,wins,
      freeCount:freeCount(),emptyCols:emptyCols(),capEmpty:cap(true)}),
    sel:(ci,i)=>{sel={type:'col',c:ci,i};draw();return true},
    selFree:i=>{sel={type:'free',i};draw();return true},
    toCol:ci=>{const r=toCol(ci);draw();return r},
    toFree:fi=>{const r=toFree(fi);draw();return r},
    toFound:fi=>{const r=toFound(fi);draw();return r},
    auto:()=>{const n=auto();draw();return n},
    undo:()=>{const r=restore();draw();return r},
    newDeal:()=>{deal();draw();return true},
    validRun:(ci,i)=>validRun(ci,i),
    forceWin:()=>{found=[13,13,13,13];checkWin();draw();return phase}};

  deal();draw();
});
