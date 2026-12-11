/* ===== رتّب الألوان (Water Sort) ===== */
add('sort','رتّب الألوان','🧪','ألعاب ذكاء','فرّز الألوان في الأنابيب: دوس على أنبوب تاخد اللي فوق، ودوس على أنبوب تاني تصبّه. لازم نفس اللون أو الأنبوب فاضي. فيه زر تراجع وأفضل مستوى بيتحفظ',el=>{
  const COL=['#ef5350','#42a5f5','#66bb6a','#ffd54a','#ab47bc','#ff9800'];
  const LIT=['#ff8a80','#90caf9','#a5d6a7','#ffe082','#ce93d8','#ffcc80'];
  const CAP=4;
  const STYLE=`<style>
#wsroot{max-width:340px;margin:0 auto}
#wsroot *{box-sizing:border-box}
#wsroot .ws-hud{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));text-align:center;font-size:12.5px;padding:8px 6px;border-radius:16px;background:#ffffff0d;border:1px solid #ffffff14;margin-bottom:8px;color:#cfc6ff}
#wsroot .ws-hud b{display:block;font-size:17px;color:#ffd54a;font-weight:800;line-height:1.35;margin-top:2px}
#wsroot .ws-tubes{display:flex;flex-wrap:wrap;gap:14px 16px;justify-content:center;padding:6px 0 10px}
#wsroot .ws-tube{position:relative;width:44px;height:132px;border:3px solid rgba(255,255,255,.30);border-top-color:rgba(255,255,255,.16);border-radius:6px 6px 22px 22px;display:flex;flex-direction:column-reverse;overflow:hidden;background:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,.03));cursor:pointer;transition:transform .16s ease,border-color .16s ease,box-shadow .16s ease}
#wsroot .ws-tube.sel{border-color:#ffd54a;transform:translateY(-9px);box-shadow:0 10px 18px #0006,0 0 0 3px #ffd54a33}
#wsroot .ws-tube.full{border-color:#ffd54a;box-shadow:0 0 14px #ffd54a55}
#wsroot .ws-ball{position:relative;height:32px;width:100%;box-shadow:inset 0 2px 0 rgba(255,255,255,.22),inset 0 -7px 10px rgba(0,0,0,.18)}
#wsroot .ws-ball.pour{animation:wsPour .24s ease-out}
@keyframes wsPour{from{filter:brightness(1.85) saturate(1.35)}to{filter:none}}
#wsroot .ws-shine{position:absolute;left:4px;top:7px;bottom:12px;width:6px;border-radius:4px;background:linear-gradient(180deg,rgba(255,255,255,.42),rgba(255,255,255,.04));pointer-events:none}
#wsroot .ws-row2{display:flex;gap:8px;margin-top:2px}
#wsroot .ws-row2 button{flex:1 1 0;min-width:0;white-space:nowrap;font-size:13px;margin:0;height:40px;padding:0 6px}
#wsroot .ws-msg{text-align:center;font-size:12.5px;min-height:20px;margin-top:8px;opacity:.85}
</style>`;
  let lvl=Math.max(1,Math.min(60,store.get('wslvl',1)||1));
  let tubes=[],sel=-1,done=false,moves=0,hist=[],msg='',shuffleLog=[],lastLine='';
  const plMv=n=>n===0?'ولا حركة':n===1?'حركة واحدة':n===2?'حركتين':(n<=10?n+' حركات':n+' حركة');
  const plLvl=n=>n===1?'مستوى واحد':n===2?'مستويين':(n<=10?n+' مستويات':n+' مستوى');

  // ---------- solver: every level is proven solvable before it is shown ----------
  const stateKey=T=>T.map(t=>t.join('')).sort().join('|');
  const solve=(startT,budget)=>{
    const goal=T=>T.every(t=>t.length===0||(t.length===CAP&&t.every(v=>v===t[0])));
    const seen=new Set();let nodes=0;const path=[];
    const dfs=T=>{
      if(nodes++>budget)return false;
      if(goal(T))return true;
      const k2=stateKey(T);
      if(seen.has(k2))return false;
      seen.add(k2);
      const mv=[];let emptyUsed=false;
      for(let a=0;a<T.length;a++){
        const A=T[a];if(!A.length)continue;
        if(A.length===CAP&&A.every(v=>v===A[0]))continue;
        const col=A[A.length-1];
        let g=1;while(g<A.length&&A[A.length-1-g]===col)g++;
        for(let b=0;b<T.length;b++){
          if(a===b)continue;
          const B=T[b];if(B.length>=CAP)continue;
          if(B.length&&B[B.length-1]!==col)continue;
          if(!B.length){
            if(g===A.length)continue;
            if(emptyUsed)continue;
            emptyUsed=true;
          }
          mv.push([a,b,Math.min(g,CAP-B.length)]);
        }
      }
      for(const m of mv){
        const A=T[m[0]],B=T[m[1]],moved=[];
        for(let q=0;q<m[2];q++){const v=A.pop();B.push(v);moved.push(v)}
        if(dfs(T)){path.push([m[0],m[1]]);return true}
        for(let q=0;q<m[2];q++)B.pop();
        for(let q=moved.length-1;q>=0;q--)A.push(moved[q]);
      }
      return false;
    };
    const copy=startT.map(t=>t.slice());
    return dfs(copy)?path.slice().reverse():null;
  };
  const genLevel=k=>{
    const all=[];for(let c=0;c<k;c++)for(let q=0;q<CAP;q++)all.push(c);
    let T=[],sol=null,tries=0;
    do{
      for(let i=all.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=all[i];all[i]=all[j];all[j]=t}
      T=[];
      for(let i=0;i<k;i++)T.push(all.slice(i*CAP,(i+1)*CAP));
      T.push([],[]);
      if(T.some(t=>t.length===CAP&&t.every(v=>v===t[0]))){sol=null;tries++;continue}
      sol=solve(T,45000);
      tries++;
    }while(!sol&&tries<25);
    if(!sol){
      // الاحتياطي: كل لون على أنبوبين بنص كمية — دايماً بيتحل (صبّ نص في نص)
      T=[];for(let c=0;c<k;c++)T.push([c,c]);
      for(let c=0;c<k;c++)T.push([c,c]);
      T.push([],[]);
      return {T,sol:[]};
    }
    return {T,sol};
  };
  const isSolved=T=>T.every(t=>t.length===0||(t.length===CAP&&t.every(v=>v===t[0])));
  const canPour=(a,b)=>{
    if(a===b||a<0||b<0||a>=tubes.length||b>=tubes.length)return false;
    const A=tubes[a],B=tubes[b];
    if(!A.length||B.length>=CAP)return false;
    return B.length===0||B[B.length-1]===A[A.length-1];
  };
  const groupSize=a=>{
    const A=tubes[a];if(!A.length)return 0;
    const col=A[A.length-1];let g=1;
    while(g<A.length&&A[A.length-1-g]===col)g++;
    return g;
  };

  const anyMove=()=>{
    for(let a=0;a<tubes.length;a++){
      const A=tubes[a];if(!A.length)continue;
      for(let b=0;b<tubes.length;b++){
        if(a===b||!canPour(a,b))continue;
        const B=tubes[b];
        if(!B.length&&A.every(v=>v===A[0]))continue;
        return true;
      }
    }
    return false;
  };
  const stuckNow=()=>!done&&!isSolved(tubes)&&!anyMove();

  const render=()=>{
    const root=$('#wsroot',el);if(!root)return;
    const tb=$('#wst',el);
    if(tb){
      tb.innerHTML='';
      tubes.forEach((t,i)=>{
        const d=document.createElement('div');
        d.className='ws-tube'+(sel===i?' sel':'')+(t.length===CAP&&t.every(v=>v===t[0])?' full':'');
        d.dataset.i=i;
        t.forEach(v=>{const s=document.createElement('div');s.className='ws-ball';s.style.background='linear-gradient(180deg,'+LIT[v%LIT.length]+','+COL[v%COL.length]+')';d.appendChild(s)});
        const sh=document.createElement('div');sh.className='ws-shine';d.appendChild(sh);
        d.onclick=()=>tap(i);
        tb.appendChild(d);
      });
    }
    const m=$('#wsm',el);
    if(m){
      const dead=stuckNow();
      m.textContent=msg||(dead?'مفيش حركة ممكنة — دوس «تراجع» أو «من الأول»':'دوس على أنبوب وبعدين على الأنبوب اللي هتصب فيه');
      m.style.color=dead?'#ffb74d':'';
    }
    const s=$('#wsv',el);if(s)s.textContent=lvl;
    const mv=$('#wsmv',el);if(mv)mv.textContent=moves;
    const bs=$('#wsb',el);if(bs)bs.textContent=store.get('wsbest',1)||1;
    const un=$('#wsu',el);if(un){un.disabled=!hist.length||done;un.style.opacity=(!hist.length||done)?'.45':'1'}
  };

  const start=(l)=>{
    lvl=l||1;
    sel=-1;done=false;moves=0;hist=[];msg='';shuffleLog=[];
    const k=Math.min(3+lvl,6);
    const R=genLevel(k);
    tubes=R.T;shuffleLog=R.sol;
    store.set('wslvl',lvl);
    el.innerHTML=STYLE+`<div id="wsroot">
      <div class="ws-hud"><div>مستوى<b id="wsv">${lvl}</b></div><div>حركات<b id="wsmv">0</b></div><div>أفضل مستوى<b id="wsb">${store.get('wsbest',1)||1}</b></div></div>
      <div class="ws-tubes" id="wst"></div>
      <div class="ws-row2"><button class="btn alt sm" id="wsu">تراجع</button><button class="btn alt sm" id="wsr">من الأول</button></div>
      <div class="ws-msg" id="wsm">دوس على أنبوب وبعدين على الأنبوب اللي هتصب فيه</div>
    </div>`;
    const un=$('#wsu',el);if(un)un.onclick=()=>undo();
    const rs=$('#wsr',el);if(rs)rs.onclick=()=>start(lvl);
    render();
  };

  const winNow=()=>{
    done=true;
    const key='wsm_'+lvl;
    const prev=+(store.get(key,0)||0);
    const rec=!prev||moves<prev;
    if(rec)store.set(key,moves);
    const bestLvl=Math.max(+(store.get('wsbest',1)||1),lvl);
    store.set('wsbest',bestLvl);
    beep(720,.08);later(90,()=>beep(950,.14));
    const root=$('#wsroot',el);if(!root)return;
    const tb=$('#wst',el);if(tb)tb.style.display='none';
    const hud=$('.ws-hud',el);if(hud)hud.style.display='none';
    const row2=$('.ws-row2',el);if(row2)row2.style.display='none';
    const mg=$('#wsm',el);if(mg)mg.style.display='none';
    const title=rec?'رقم قياسي جديد!':'خلصت المستوى';
    const l1='رتّبت الألوان في '+plMv(moves);
    const l2=rec?'أول مرة تخلّص المستوى ده':'أحسن نتيجة عندك في المستوى ده: '+plMv(prev);
    const l3='أعلى مستوى وصلت له: '+plLvl(bestLvl);
    lastLine='رتّب الألوان · '+title+' · '+l1;
    const oldc=$('#wsCard',el);if(oldc)oldc.remove();
    root.insertAdjacentHTML('afterbegin',`<div class="panel" id="wsCard" style="text-align:center;margin:0 0 8px;padding:12px 10px">
      <div class="big good" id="wsT" style="font-size:17px">${title}</div>
      <div class="muted" id="wsL" style="font-size:12.5px;margin-top:5px;line-height:1.75">${l1}<br>${l2}<br>${l3}</div>
      <div style="display:flex;gap:8px;margin-top:10px">
        <button class="btn" id="wsA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
        <button class="btn alt" id="wsSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
      </div></div>`);
    const a=$('#wsA',el);if(a)a.onclick=()=>start(lvl);
    const sh=$('#wsSh',el);if(sh)sh.onclick=()=>shareResult('sort',lastLine);
  };
  const tap=i=>{
    if(done)return false;
    if(sel<0){
      if(!tubes[i]||!tubes[i].length){msg='الأنبوب ده فاضي — اختار أنبوب فيه لون';render();return false}
      if(tubes[i].length===CAP&&tubes[i].every(v=>v===tubes[i][0])){msg='الأنبوب ده متظبط خلاص';render();return false}
      sel=i;msg='';beep(480,.03);render();return true;
    }
    if(sel===i){sel=-1;msg='';render();return true}
    if(!canPour(sel,i)){
      msg='مش هينفع — لازم نفس اللون أو أنبوب فاضي';
      beep(170,.08,'square',.04);
      sel=tubes[i].length?i:-1;render();return false;
    }
    const from=sel;
    hist.push({tubes:tubes.map(t=>t.slice()),moves});
    const g=groupSize(from),room=CAP-tubes[i].length,n=Math.min(g,room);
    for(let q=0;q<n;q++)tubes[i].push(tubes[from].pop());
    moves++;sel=-1;msg='';
    beep(520,.04,'sine',.05);
    render();
    const tb=$('#wst',el);
    if(tb){const d=tb.children[i];if(d){[...d.querySelectorAll('.ws-ball')].slice(-n).forEach(b=>b.classList.add('pour'))}later(340,()=>{[...tb.querySelectorAll('.pour')].forEach(b=>b.classList.remove('pour'))})}
    if(isSolved(tubes)){winNow();return true}
    return true;
  };

  const undo=()=>{
    if(!hist.length||done)return false;
    const h=hist.pop();
    tubes=h.tubes;moves=h.moves;sel=-1;msg='';
    beep(360,.05,'sine',.04);render();return true;
  };

  window.__wsr=()=>({
    st:()=>({lvl,moves,sel,done,best:store.get('wsbest',1)||1,hist:hist.length,tubes:tubes.map(t=>t.slice()),msg}),
    tubes:()=>tubes.map(t=>t.slice()),
    tap,undo,canPour,groupSize,
    solved:()=>isSolved(tubes),
    restart:()=>start(lvl),
    next:()=>start(lvl+1),
    solution:()=>shuffleLog.map(m=>m.slice()),
    solve:()=>solve(tubes,60000),
    moves:()=>moves,
    colors:()=>Math.min(3+lvl,6),
    tubeCount:()=>tubes.length,
    dom:()=>{const tb=$('#wst',el);return tb?[...tb.children].map(d=>({n:d.querySelectorAll('.ws-ball').length,sel:d.classList.contains('sel'),full:d.classList.contains('full')})):null},
    hud:()=>({lvl:$('#wsv',el)?$('#wsv',el).textContent:null,moves:$('#wsmv',el)?$('#wsmv',el).textContent:null,best:$('#wsb',el)?$('#wsb',el).textContent:null}),
    msg:()=>{const m=$('#wsm',el);return m?m.textContent:''},
    won:()=>!!$('#wsCard',el),
    card:()=>!!$('#wsCard',el),
    cardText:()=>{const c=$('#wsCard',el);return c?c.innerText:''},
    cardFirst:()=>{const c=$('#wsCard',el);return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
    line:()=>lastLine,
    share:()=>{const b=$('#wsSh',el);if(b){b.click();return true}return false},
    storedBest:(l)=>+(store.get('wsm_'+(l||lvl),0)||0),
    stuck:()=>stuckNow(),
    setBoard:T=>{const c=$('#wsCard',el);if(c)c.remove();['#wst','.ws-hud','.ws-row2','#wsm'].forEach(q=>{const n=$(q,el);if(n)n.style.display=''});tubes=T.map(t=>t.slice());sel=-1;done=false;moves=0;hist=[];msg='';render();return true},
    finishNow:mv=>{if(typeof mv==='number')moves=mv;done=false;winNow();return true}
  });
  start(lvl);
});
