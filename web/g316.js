/* ===== فوتوشيكي ===== */
add('futoshiki','فوتوشيكي','🧮','ألعاب ذكاء','شبكة أرقام: كل رقم مرة واحدة في كل صف وعمود، والعلامات اللي بين المربعات بتقول لك مين أكبر من مين. ٣ ألغاز',el=>{
  const LV=[4,5,5];
  let lvl=0,N=4,SOL=[],G=[],GIVEN=[],CONS=[],sel=null,msg='',phase='play',solved=0;
  let best=store.get('ftBest',0);
  let total=store.get('ftTot',0)||0,cardShown=false,cardInfo=null;
  const plZ=n=>n===0?'ولا لغز':n===1?'لغز واحد':n===2?'لغزين':(n<=10?n+' ألغاز':n+' لغز');
  const bump=()=>{solved++;total++;try{store.set('ftTot',total)}catch(e){}if(solved>best){best=solved;store.set('ftBest',best)}};

  const allCells=n=>{const a=[];for(let r=0;r<n;r++)for(let c=0;c<n;c++)a.push([r,c]);return a};
  const copy=b=>b.map(r=>r.slice());

  const latin=n=>{
    const p=shuffle(Array.from({length:n},(_,i)=>i+1));
    const L=Array.from({length:n},(_,r)=>Array.from({length:n},(_,c)=>p[(r+c)%n]));
    const rows=shuffle(Array.from({length:n},(_,i)=>i));
    const cols=shuffle(Array.from({length:n},(_,i)=>i));
    return Array.from({length:n},(_,r)=>Array.from({length:n},(_,c)=>L[rows[r]][cols[c]]));
  };

  const okCell=(b,n,cons,r,c,v)=>{
    for(let k=0;k<cons.length;k++){
      const q=cons[k];
      const v1=(q.r1===r&&q.c1===c)?v:b[q.r1][q.c1];
      const v2=(q.r2===r&&q.c2===c)?v:b[q.r2][q.c2];
      if(!v1||!v2)continue;
      const small=q.op==='<'?v1:v2, big=q.op==='<'?v2:v1;
      if(!(small<big))return false;
    }
    return true;
  };

  const countSol=(start,n,cons,limit)=>{
    const b=copy(start);
    const rows=Array.from({length:n},()=>new Set());
    const cols=Array.from({length:n},()=>new Set());
    for(let r=0;r<n;r++)for(let c=0;c<n;c++){const v=b[r][c];if(v){rows[r].add(v);cols[c].add(v)}}
    let total=0;
    const rec=idx=>{
      if(total>=limit)return;
      if(idx===n*n){total++;return}
      const r=Math.floor(idx/n),c=idx%n;
      if(b[r][c]){
        if(b[r][c]>n)return;
        if(okCell(b,n,cons,r,c,b[r][c]))rec(idx+1);
        return;
      }
      for(let v=1;v<=n;v++){
        if(rows[r].has(v)||cols[c].has(v))continue;
        if(!okCell(b,n,cons,r,c,v))continue;
        b[r][c]=v;rows[r].add(v);cols[c].add(v);
        rec(idx+1);
        b[r][c]=0;rows[r].delete(v);cols[c].delete(v);
        if(total>=limit)return;
      }
    };
    rec(0);
    return total;
  };

  const gen=()=>{
    const n=LV[lvl];
    for(let attempt=0;attempt<60;attempt++){
      const S=latin(n);
      const C=[];
      for(let r=0;r<n;r++)for(let c=0;c<n;c++){
        if(c+1<n&&Math.random()<0.32)C.push({r1:r,c1:c,r2:r,c2:c+1,op:S[r][c]<S[r][c+1]?'<':'>'});
        if(r+1<n&&Math.random()<0.32)C.push({r1:r,c1:c,r2:r+1,c2:c,op:S[r][c]<S[r+1][c]?'<':'>'});
      }
      const b=copy(S);
      const order=shuffle(allCells(n));
      const target=n===4?5:6;
      let givens=n*n;
      for(let i=0;i<order.length&&givens>target;i++){
        const [r,c]=order[i];
        const keep=b[r][c];
        b[r][c]=0;
        if(countSol(b,n,C,2)!==1)b[r][c]=keep;
        else givens--;
      }
      if(givens>n*n-2)continue;
      if(countSol(b,n,C,2)!==1)continue;
      SOL=S;CONS=C;G=copy(b);GIVEN=b.map(row=>row.map(v=>v?1:0));
      N=n;sel=null;phase='play';
      msg='دوس على مربع وبعدها على الرقم';
      return true;
    }
    return false;
  };

  const badSet=()=>{
    const bad={};
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const v=G[r][c];if(!v)continue;
      for(let k=0;k<N;k++){
        if(k!==c&&G[r][k]===v)bad[r+','+c]=1;
        if(k!==r&&G[k][c]===v)bad[r+','+c]=1;
      }
      CONS.forEach(q=>{
        const v1=(q.r1===r&&q.c1===c)?v:G[q.r1][q.c1];
        const v2=(q.r2===r&&q.c2===c)?v:G[q.r2][q.c2];
        if(!v1||!v2)return;
        const small=q.op==='<'?v1:v2, big=q.op==='<'?v2:v1;
        if(!(small<big)){bad[r+','+c]=1;bad[q.r1+','+q.c1]=1;bad[q.r2+','+q.c2]=1}
      });
    }
    return bad;
  };

  const isWin=()=>{
    for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!G[r][c])return false;
    return Object.keys(badSet()).length===0;
  };

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
      <span style="white-space:nowrap">لغز <b class="gold" id="ftL" style="font-size:18px">1/3</b></span>
      <span style="white-space:nowrap">حلّيت <b id="ftS" style="font-size:18px">0</b></span>
      <span style="white-space:nowrap">أحسن <b id="ftB" style="font-size:18px">${best||'—'}</b></span></div>
    <div class="panel" style="padding:8px"><div id="ftG" style="display:grid;gap:6px;max-width:332px;margin:0 auto"></div></div>
    <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="ftM">—</div>
    <div class="panel" style="padding:8px"><div id="ftP" style="display:grid;gap:6px;max-width:332px;margin:0 auto"></div></div>
    <div class="row" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:332px;margin:8px auto 0">
      <button class="btn alt" id="ftN" style="font-size:15px;padding:12px">لغز جديد</button>
      <button class="btn alt" id="ftR" style="font-size:15px;padding:12px">امسح اللي كتبته</button></div>`;

  const restart=()=>{lvl=0;solved=0;phase='play';cardShown=false;const o=$('#ftCard',el);if(o)o.remove();newPuzzle()};
  const showCard=()=>{
    if(cardShown)return;
    cardShown=true;
    const old=$('#ftCard',el);if(old)old.remove();
    const l='المجموع اللي حليته: '+plZ(total);
    const r='أحسن جولة: '+plZ(best)+' من 3';
    cardInfo={t:'حلّيت الـ3 ألغاز!',l:l,r:r,s:l+' · '+r};
    const d=document.createElement('div');
    d.id='ftCard';d.className='panel';
    d.style.cssText='margin:0 0 8px;text-align:center;padding:10px 8px';
    d.innerHTML='<div class="gold" style="font-size:17px;font-weight:700">'+cardInfo.t+'</div>'
      +'<div style="font-size:14px;margin-top:4px">'+cardInfo.l+'</div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+cardInfo.r+'</div>'
      +'<div style="display:flex;gap:8px;margin-top:9px">'
      +'<button class="btn" id="ftNw" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">العب تاني</button>'
      +'<button class="btn alt" id="ftSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">شارك نتيجتك</button>'
      +'</div>';
    el.insertBefore(d,el.firstChild);
    const nw=$('#ftNw',el);if(nw)nw.onclick=restart;
    const sh=$('#ftSh',el);if(sh)sh.onclick=()=>shareResult('futoshiki','فوتوشيكي · '+cardInfo.s);
  };
  const draw=()=>{
    const bad=badSet();
    const g=$('#ftG');
    g.style.gridTemplateColumns='repeat('+N+',1fr)';
    let html='';
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const v=G[r][c],isG=GIVEN[r][c],isBad=bad[r+','+c],isSel=sel&&sel[0]===r&&sel[1]===c;
      const border=isSel?'2px solid #ffd54a':(isBad?'2px solid #ff5a5a':'1px solid rgba(255,255,255,.12)');
      const bg=isG?'rgba(255,213,74,.16)':'rgba(255,255,255,.06)';
      const col=isBad?'#ff8a8a':(isG?'#ffd54a':'#f2f0ff');
      let marks='';
      CONS.forEach(q=>{
        if(!(q.r1===r&&q.c1===c))return;
        const arrow='position:absolute;font-size:12px;color:#ffd54a;font-weight:700;line-height:1';
        if(q.r2===r&&q.c2===c+1){
          marks+='<span style="'+arrow+';right:-1px;top:50%;transform:translate(50%,-50%);background:#241c48;border-radius:3px;padding:0 1px">'+q.op+'</span>';
        }else if(q.r2===r+1&&q.c2===c){
          marks+='<span style="'+arrow+';bottom:-1px;left:50%;transform:translate(-50%,50%);background:#241c48;border-radius:3px;padding:0 1px">'+(q.op==='<'?'∧':'∨')+'</span>';
        }
      });
      html+='<button class="btn" data-r="'+r+'" data-c="'+c+'" style="position:relative;padding:0;height:50px;font-size:21px;font-weight:700;background:'+bg+';border:'+border+';color:'+col+'">'+(v||'')+marks+'</button>';
    }
    g.innerHTML=html;
    const p=$('#ftP');
    p.style.gridTemplateColumns='repeat('+(N+1)+',1fr)';
    let ph='';
    for(let v=1;v<=N;v++)ph+='<button class="btn" data-n="'+v+'" style="padding:0;height:44px;font-size:19px;font-weight:700">'+v+'</button>';
    ph+='<button class="btn alt" data-n="0" style="padding:0;height:44px;font-size:15px">مسح</button>';
    p.innerHTML=ph;
    $('#ftL').textContent=(lvl+1)+'/3';
    $('#ftS').textContent=solved;
    $('#ftB').textContent=best||'—';
    if(phase==='end'){
      $('#ftM').textContent='';
      showCard();
    }else $('#ftM').textContent=msg;
  };

  const put=(v)=>{
    if(phase!=='play'||!sel)return false;
    if(v>N)return false;
    const [r,c]=sel;
    if(GIVEN[r][c])return false;
    G[r][c]=v;
    if(isWin()){
      bump();
      if(solved>=3){phase='end';msg='حلّيت الـ ٣ ألغاز!'}
      else{phase='over';msg='صح! دوس «لغز جديد» لللي بعده'}
      draw();return true;
    }
    msg=v?'كمّل':'مسحت المربع';
    draw();return true;
  };

  const pick=(r,c)=>{
    if(phase!=='play')return false;
    if(GIVEN[r][c]){sel=null;msg='المربع ده رقم ثابت';draw();return false}
    sel=[r,c];msg='اختار رقم من تحت';draw();return true;
  };

  const newPuzzle=()=>{
    if(phase==='over')lvl=Math.min(2,lvl+1);
    if(!gen()){msg='مش عارف أبني لغز — دوس تاني';draw();return false}
    if(phase!=='play')phase='play';
    draw();return true;
  };

  $('#ftG').onclick=e=>{const b=e.target.closest?e.target.closest('[data-r]'):null;if(b)pick(+b.getAttribute('data-r'),+b.getAttribute('data-c'))};
  $('#ftP').onclick=e=>{const b=e.target.closest?e.target.closest('[data-n]'):null;if(b)put(+b.getAttribute('data-n'))};
  $('#ftN').onclick=()=>newPuzzle();
  $('#ftR').onclick=()=>{for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!GIVEN[r][c])G[r][c]=0;sel=null;msg='مسحت كل اللي كتبته';draw()};

  el.__ft={card:()=>{const c=document.getElementById('ftCard');return c?c.textContent:''},st:()=>({N,lvl,G:copy(G),GIVEN:copy(GIVEN),SOL:copy(SOL),CONS:CONS.slice(),sel,msg,phase,solved,best,total}),
    pick:(r,c)=>pick(r,c),put:v=>put(v),
    solve:()=>{for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!GIVEN[r][c])G[r][c]=SOL[r][c];const w=isWin();if(w){bump();if(solved>=3)phase='end';else phase='over';msg='حل صح'}else msg='مش حال';draw();return w},
    next:()=>newPuzzle(),reset:()=>{lvl=0;solved=0;phase='play';newPuzzle()},
    countSol:(lim)=>countSol(G,N,CONS,lim||2)};
  window.__ft=el.__ft;

  if(!gen())msg='مش عارف أبني لغز';
  draw();
});
