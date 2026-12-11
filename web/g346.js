/* ===== مين الأطول ===== */
add('heightorder','مين الأطول','📏','ألعاب ذكاء','معاك أدلة بتقول مين أطول من مين. رتّب الناس من الأطول للأقصر بالاعتماد على الأدلة بس. 10 جولات، والصعوبة بتزيد',el=>{
  const NAMES=['أحمد','منى','سامي','خالد','نور','يوسف','سلمى','عمر','ليلى','طارق','هالة','كريم'];
  const ROUNDS=10;
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  let round=0,score=0,n=4,people=[],order=[],clues=[],slots=[],locked=false,tok=0;
  let prevBest=store.get('hobest',0)||0,best=prevBest;

  const perms=a=>{
    if(a.length<=1)return [a];
    const out=[];
    for(let i=0;i<a.length;i++){
      const rest=a.slice(0,i).concat(a.slice(i+1));
      perms(rest).forEach(p=>out.push([a[i]].concat(p)));
    }
    return out;
  };

  const consistent=(p,cs)=>{
    const pos={};p.forEach((nm,i)=>pos[nm]=i);
    return cs.every(([a,b])=>pos[people[a]]<pos[people[b]]);
  };

  const unique=(cs,pool)=>{
    let c=0;
    for(const p of pool)if(consistent(p,cs))c++;
    return c===1;
  };

  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=(Math.random()*(i+1))|0;const t=a[i];a[i]=a[j];a[j]=t}return a};

  const build=()=>{
    n=round<5?4:5;
    people=shuffle(NAMES.slice()).slice(0,n);
    order=people.slice();               // order[0] = الأطول
    const idx=nm=>order.indexOf(nm);
    const pool=perms(people);
    const pairs=[];
    for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j)pairs.push([i,j]);
    shuffle(pairs);
    const valid=pairs.filter(([i,j])=>idx(people[i])<idx(people[j]));
    const cs=[];
    for(const c of valid){
      cs.push(c);
      if(unique(cs,pool))break;
    }
    for(let i=cs.length-1;i>=0;i--){
      const t=cs.slice();t.splice(i,1);
      if(unique(t,pool))cs.splice(i,1);
    }
    clues=cs.map(([i,j])=>[people[i],people[j]]);
    slots=new Array(n).fill(null);
    locked=false;
  };

  const bestTxt=()=>best>0?String(best):'—';
  const isBestNow=()=>score>prevBest&&score>0;
  const verdict=()=>score>=8?'مخك مرتب':(score>=5?'تمام، كمّل':'لسه محتاج تدريب');
  const recLine=()=>{if(isBestNow())return 'أحسن نتيجة ليك';if(prevBest>0)return 'أحسن نتيجة قبل كده: '+prevBest+' من '+ROUNDS;return 'لسه مفيش نتيجة مسجلة'};
  const shareLine=()=>'عرفت '+score+' ترتيب من '+ROUNDS+' في لعبة مين الأطول';

  el.innerHTML=`<div id="hoEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div style="font-size:18px;font-weight:800;color:#ffd54a">خلصت الترتيب</div>
      <div id="hoV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="hoL" style="font-size:15px;margin-top:6px"></div>
      <div id="hoRec" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="hoAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">جولة جديدة</button>
        <button id="hoSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div id="hoPlay">
    <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 4px;font-size:12px;padding:7px 6px;white-space:nowrap;text-align:center">
      <span>جولة <b class="gold" style="font-size:15px" id="hoR">1 من 10</b></span>
      <span>صح <b style="font-size:15px" id="hoS">0</b></span>
      <span>أفضل <b style="font-size:15px" id="hoB">—</b></span></div>
    <div class="panel" style="padding:9px 12px;width:min(90vw,340px);margin:10px auto 0;box-sizing:border-box">
      <div class="muted" style="font-size:12px;margin-bottom:3px">الأدلة</div><div id="hoCl"></div></div>
    <div class="muted" style="font-size:12.5px;text-align:center;margin-top:9px">رتّب من <b style="color:#ffd54a">الأطول</b> للأقصر</div>
    <div id="hoSl" style="display:flex;gap:6px;width:min(90vw,340px);direction:rtl;margin:8px auto 0"></div>
    <div id="hoC" style="display:flex;flex-wrap:wrap;gap:7px;justify-content:center;width:min(92vw,350px);margin:10px auto 0"></div>
    <div style="text-align:center"><button class="btn" id="hoK" style="font-size:16px;padding:11px;margin-top:10px;width:min(90vw,340px)">اتأكد</button></div>
    <div class="panel" id="hoM" style="font-size:13px;padding:8px;min-height:38px;margin-top:10px;display:flex;align-items:center;justify-content:center;width:min(90vw,340px);margin-left:auto;margin-right:auto;box-sizing:border-box;text-align:center">دوس على الاسم يحتل المكان اللي بعده</div>
    </div>`;
  const card=$('#hoEnd',el),cV=$('#hoV',el),cL=$('#hoL',el),cR=$('#hoRec',el),agB=$('#hoAg',el),shB=$('#hoSh',el);
  const play=$('#hoPlay',el),slEl=$('#hoSl',el),chEl=$('#hoC',el),clEl=$('#hoCl',el),msgEl=$('#hoM',el),kBtn=$('#hoK',el);

  const paint=()=>{
    if(!slEl)return;
    slEl.innerHTML=slots.map((v,i)=>`<div class="fpH" data-s="${i}" style="flex:1;min-width:0;height:46px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;background:${v?'rgba(255,213,74,.18)':'rgba(255,255,255,.06)'};border:1px ${v?'solid':'dashed'} ${v?'rgba(255,213,74,.6)':'rgba(255,255,255,.18)'};cursor:pointer;padding:2px">${v?v:'<span class="muted" style="font-size:12px">'+(i+1)+'</span>'}</div>`).join('');
    chEl.innerHTML=people.map(nm=>{
      const used=slots.indexOf(nm)>=0;
      return `<button class="fpC" data-n="${nm}" ${used?'disabled':''} style="padding:9px 13px;border-radius:11px;font-size:14px;font-weight:700;border:1px solid rgba(255,255,255,.16);background:${used?'rgba(255,255,255,.04)':'rgba(255,255,255,.1)'};color:${used?'rgba(255,255,255,.32)':'#fff'};cursor:${used?'default':'pointer'}">${nm}</button>`;
    }).join('');
    clEl.innerHTML=clues.map(([a,b])=>`<div style="font-size:13.5px;padding:3px 0">• <b style="color:#ffd54a">${a}</b> أطول من <b>${b}</b></div>`).join('');
    $$('.fpH',el).forEach(s=>s.onclick=()=>{
      const i=+s.dataset.s;
      if(locked||!slots[i])return;
      slots[i]=null;if(typeof beep==='function')beep(300,.04,'square',.04);paint();
    });
    $$('.fpC',el).forEach(b=>b.onclick=()=>{
      if(locked)return;
      const i=slots.indexOf(null);
      if(i<0)return;
      slots[i]=b.dataset.n;if(typeof beep==='function')beep(520,.05,'sine',.06);paint();
    });
    kBtn.onclick=()=>check();
    const rn=$('#hoR',el); if(rn)rn.textContent=(round+1)+' من '+ROUNDS;
    const hs=$('#hoS',el); if(hs)hs.textContent=score;
    const hb=$('#hoB',el); if(hb)hb.textContent=bestTxt();
  };

  const endGame=()=>{
    const line=recLine();
    if(isBestNow()){best=score;store.set('hobest',best)}
    card.style.display='block';play.style.display='none';
    cV.textContent=verdict();
    cL.textContent='صح '+score+' من '+ROUNDS;
    cR.textContent=line;
    paint();
    if(typeof beep==='function')beep(880,.16,'sine',.1);
    if(score>=8&&typeof confetti==='function')confetti();
    return true;
  };

  const next=()=>{
    tok++;clearTimeout(tokTimer);
    round++;
    if(round>=ROUNDS){endGame();return false}
    build();paint();
    msgEl.textContent='دوس على الاسم يحتل المكان اللي بعده';
    return true;
  };
  let tokTimer=0;

  const check=()=>{
    if(locked)return false;
    if(slots.indexOf(null)>=0){msgEl.textContent='لسه فيه أماكن فاضية';if(typeof buzz==='function')buzz(25);return false}
    locked=true;
    const ok=slots.every((v,i)=>v===order[i]);
    if(ok){score++;if(typeof beep==='function')beep(780,.09,'sine',.09);msgEl.textContent='صح'}
    else{if(typeof buzz==='function')buzz(35);msgEl.textContent='لأ. الترتيب الصح: '+order.join(' ← ')}
    $$('.fpH',el).forEach((s,i)=>{
      const right=slots[i]===order[i];
      s.style.background=right?'rgba(109,255,176,.22)':'rgba(255,107,107,.2)';
      s.style.borderColor=right?'rgba(109,255,176,.7)':'rgba(255,107,107,.7)';
    });
    const hs=$('#hoS',el); if(hs)hs.textContent=score;
    const mine=++tok;
    tokTimer=setTimeout(()=>{if(mine===tok&&locked)next()},ok?700:1500);
    return ok;
  };

  const start=()=>{
    round=0;score=0;locked=false;
    prevBest=store.get('hobest',0)||0;best=prevBest;
    card.style.display='none';play.style.display='';
    build();paint();
    msgEl.textContent='دوس على الاسم يحتل المكان اللي بعده';
    return true;
  };

  agB.onclick=()=>start();
  shB.onclick=()=>{if(typeof shareResult==='function')shareResult('heightorder',shareLine())};

  window.__ho=()=>({st:{round,score,n,people:people.slice(),order:order.slice(),clues:clues.map(c=>c.slice()),slots:slots.slice(),locked,best,prevBest},
    round:()=>round,score:()=>score,n:()=>n,people:()=>people.slice(),order:()=>order.slice(),
    clues:()=>clues.map(c=>c.slice()),slots:()=>slots.slice(),locked:()=>locked,best:()=>best,prevBest:()=>prevBest,
    verdict:()=>verdict(),recLine:()=>recLine(),shareLine:()=>shareLine(),
    card:()=>card.style.display!=='none',cardText:()=>card.textContent,cardFirst:()=>el.firstElementChild===card,
    hasShare:()=>typeof shareResult==='function',share:()=>{shB.click();return true},again:()=>{agB.click();return true},
    playShown:()=>play.style.display!=='none',
    hud:()=>({r:$('#hoR',el).textContent,s:$('#hoS',el).textContent,b:$('#hoB',el).textContent}),
    msg:()=>msgEl.textContent,
    slotsEl:()=>Array.prototype.slice.call(slEl.querySelectorAll('.fpH')),
    chips:()=>Array.prototype.slice.call(chEl.querySelectorAll('.fpC')),
    checkBtn:()=>kBtn,againBtn:()=>agB,shareBtn:()=>shB,
    place:nm=>{const i=slots.indexOf(null);if(locked||i<0)return false;slots[i]=nm;paint();return true},
    clearSlot:i=>{if(locked||!slots[i])return false;slots[i]=null;paint();return true},
    check:()=>check(),next:()=>next(),reset:()=>start(),
    setScore:v=>{score=v;paint();return score},setRound:v=>{round=v;paint();return round},
    end:()=>endGame()});
  start();
});
