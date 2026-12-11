/* ===== زحمة السير ===== */
add('trafficjam','زحمة السير','🚗','ألعاب ذكاء','عربيات واقفة في شبكة ٦×٦، والمطلوب توصل العربية الحمرا للمخرج على اليمين. دوس على العربية وبعدها على السهم اللي تحبه، كل حركة بتتعد. ١٢ مرحلة بتصعب واحدة واحدة',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const N=6,EXIT=2;
  const LEVELS=[
  [[2,2,2,"h"],[2,4,3,"v"],[2,5,2,"v"],[5,3,2,"h"],[3,1,2,"v"],[4,2,2,"v"],[0,0,2,"h"],[1,1,2,"v"]],
  [[2,3,2,"h"],[1,5,3,"v"],[5,4,2,"h"],[0,1,3,"h"],[4,2,2,"h"],[2,1,2,"v"],[3,2,3,"h"],[4,4,2,"h"],[1,1,2,"h"]],
  [[2,0,2,"h"],[4,1,2,"h"],[2,3,3,"v"],[2,5,3,"v"],[0,5,2,"v"],[5,1,3,"h"],[0,0,3,"h"],[2,2,2,"v"],[0,3,2,"v"],[2,4,2,"v"]],
  [[2,1,2,"h"],[2,0,2,"v"],[4,2,2,"v"],[2,5,2,"v"],[4,1,2,"v"],[1,2,2,"h"],[0,5,2,"v"],[5,3,2,"h"],[1,4,3,"v"],[3,1,2,"h"]],
  [[2,0,2,"h"],[4,0,2,"v"],[2,2,2,"v"],[1,4,2,"v"],[2,5,3,"v"],[5,2,3,"h"],[0,0,2,"h"],[1,1,3,"h"],[2,3,3,"v"],[0,3,2,"h"]],
  [[2,2,2,"h"],[3,2,2,"h"],[5,0,3,"h"],[0,5,3,"v"],[0,4,3,"v"],[2,0,2,"v"],[4,3,2,"h"],[0,0,2,"h"],[1,0,2,"h"],[3,4,2,"h"]],
  [[2,0,2,"h"],[0,1,3,"h"],[4,3,3,"h"],[0,4,3,"v"],[3,1,2,"v"],[3,4,2,"h"],[2,3,2,"v"],[4,0,2,"v"],[0,0,2,"v"]],
  [[2,1,2,"h"],[2,0,2,"v"],[0,4,3,"v"],[5,4,2,"h"],[1,3,2,"v"],[4,3,2,"v"],[4,2,2,"v"],[3,3,2,"h"],[0,2,2,"h"],[3,5,2,"v"]],
  [[2,0,2,"h"],[5,2,2,"h"],[3,0,2,"v"],[0,2,3,"v"],[4,1,2,"h"],[4,4,2,"v"],[3,5,2,"v"],[2,3,3,"v"]],
  [[2,2,2,"h"],[1,4,3,"v"],[0,2,2,"h"],[2,1,3,"v"],[1,5,2,"v"],[3,2,2,"v"],[5,1,2,"h"],[4,3,2,"h"],[5,3,2,"h"],[0,0,2,"h"]],
  [[2,2,2,"h"],[5,0,2,"h"],[3,0,2,"v"],[4,2,2,"v"],[4,5,2,"v"],[1,4,3,"v"],[1,1,3,"v"],[5,3,2,"h"],[4,3,2,"h"]],
  [[2,0,2,"h"],[3,4,2,"h"],[3,0,2,"h"],[1,3,3,"v"],[1,2,3,"v"],[0,3,2,"h"],[4,1,2,"v"],[4,4,2,"v"],[4,2,2,"h"]]
];
  const COL=['#e53935','#1e88e5','#43a047','#f9a825','#8e24aa','#fb8c00','#00acc1','#d81b60','#5e35b1','#00897b','#7cb342','#c0ca33'];
  let idx=0,pos=[],moves=0,sel=-1,phase='play',history=[],msg='',best=store.get('tjBest',0)||0,total=0,hintSel=-1,hintDir='';

  const cellsOf=(r,c,l,d)=>{const a=[];for(let k=0;k<l;k++)a.push(d==='h'?[r,c+k]:[r+k,c]);return a};

  const occ=()=>{const m={};pos.forEach((p,i)=>{cellsOf(p[0],p[1],LEVELS[idx][i][2],LEVELS[idx][i][3]).forEach(([r,c])=>{m[r*N+c]=i})});return m};

  const canMove=(i,dr,dc)=>{
    const car=LEVELS[idx][i],r=pos[i][0],c=pos[i][1],l=car[2],d=car[3];
    if(d==='h'&&dr!==0)return false;
    if(d==='v'&&dc!==0)return false;
    const nr=r+dr,nc=c+dc;
    if(nr<0||nc<0)return false;
    if(d==='h'&&nc+l-1>N-1)return false;
    if(d==='v'&&nr+l-1>N-1)return false;
    const m=occ();
    return cellsOf(nr,nc,l,d).every(([rr,cc])=>m[rr*N+cc]===undefined||m[rr*N+cc]===i);
  };

  const paint=()=>{
    const bg=[];for(let i=0;i<N*N;i++)bg.push(`<div style="aspect-ratio:1;background:#1c1740;border-radius:9px"></div>`);
    const cars=LEVELS[idx].map((car,i)=>{
      const r=pos[i][0],c=pos[i][1],l=car[2],d=car[3];
      const ga=d==='h'?`grid-row:${r+1};grid-column:${c+1}/span ${l}`:`grid-row:${r+1}/span ${l};grid-column:${c+1}`;
      const on=(i===hintSel)?'outline:3px solid #ffd54a;outline-offset:-2px;box-shadow:0 0 0 4px rgba(255,213,74,.5)':(i===sel?'outline:3px solid #fff;outline-offset:-2px':'');
      return `<button class="tjcar" data-i="${i}" style="${ga};background:${COL[i%COL.length]};border:0;border-radius:9px;z-index:2;cursor:pointer;${on}"></button>`;
    }).join('');
    $('#tjB').innerHTML=bg.join('')+cars;
    $$('#tjB .tjcar').forEach(b=>b.onclick=()=>select(+b.dataset.i));
    const car=sel>=0?LEVELS[idx][sel]:null;
    const en=(dir)=>{
      if(!car)return false;
      const v=dir==='l'?[0,-1]:dir==='r'?[0,1]:dir==='u'?[-1,0]:[1,0];
      return canMove(sel,v[0],v[1]);
    };
    ['l','u','d','r'].forEach(k=>{const b=$('#tjP_'+k);if(!b)return;const ok=en(k);b.disabled=!ok;b.style.opacity=ok?1:.3});
    $('#tjS').textContent=ar(idx+1)+'/'+ar(LEVELS.length);
    $('#tjMv').textContent=ar(moves);
    $('#tjBs').textContent=best?ar(best):'—';
    $('#tjMsg').textContent=msg||(sel<0?'دوس على عربية الأول':'دوس على سهم');
  };

  const select=i=>{if(phase!=='play')return false;sel=(sel===i?-1:i);msg='';hintSel=-1;paint();return true};

  const doMove=(dir)=>{
    if(phase!=='play'||sel<0)return false;
    const v=dir==='l'?[0,-1]:dir==='r'?[0,1]:dir==='u'?[-1,0]:[1,0];
    if(!canMove(sel,v[0],v[1]))return false;
    pos[sel]=[pos[sel][0]+v[0],pos[sel][1]+v[1]];
    hintSel=-1;hintDir='';
    history.push({i:sel,dr:v[0],dc:v[1]});
    moves++;total++;
    beep(320+Math.random()*60,.03,'square',.03);
    if(pos[0][1]+LEVELS[idx][0][2]-1===N-1){won();return true}
    paint();return true;
  };

  const won=()=>{
    phase='won';paint();
    msg='المرحلة خلصت في '+ar(moves)+' حركة';
    $('#tjMsg').textContent=msg;
    beep(760,.1,'triangle',.07);
    if(idx===LEVELS.length-1){
      if(!best||total<best){best=total;store.set('tjBest',best)}
      confetti();
      $('#tjMsg').innerHTML=`<div style="font-size:17px;font-weight:800">خلصت الـ${ar(LEVELS.length)} مرحلة 🎉</div><div class="muted" style="font-size:13px">إجمالي الحركات: ${ar(total)}</div>`;
      later(1200,()=>{idx=0;load()});
      return;
    }
    later(850,()=>{idx++;load()});
  };

  const load=()=>{
    pos=LEVELS[idx].map(c=>[c[0],c[1]]);moves=0;sel=-1;phase='play';history=[];msg='';hintSel=-1;hintDir='';if(idx===0)total=0;
    paint();
  };

  const undo=()=>{
    if(phase!=='play'||!history.length)return false;
    const h=history.pop();pos[h.i]=[pos[h.i][0]-h.dr,pos[h.i][1]-h.dc];moves=Math.max(0,moves-1);total=Math.max(0,total-1);hintSel=-1;hintDir='';
    paint();return true;
  };

  el.innerHTML=`<div style="display:flex;flex-direction:column;justify-content:center;min-height:48vh">
    <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;padding:8px 6px">
      <span style="white-space:nowrap">المرحلة <b class="gold" style="font-size:17px" id="tjS">١/١٢</b></span>
      <span style="white-space:nowrap">الحركات <b style="font-size:17px" id="tjMv">٠</b></span>
      <span style="white-space:nowrap">أحسن <b style="font-size:17px" id="tjBs">—</b></span></div>
    <div style="position:relative;margin:6px auto 2px;max-width:300px;width:100%">
      <div id="tjB" style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px"></div>
      <div style="position:absolute;right:-5px;top:41.6%;height:16.6%;width:8px;background:#1f8f4a;border-radius:4px"></div></div>
    <div class="panel" dir="ltr" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:8px 6px">
      <button class="btn alt" id="tjP_l" style="margin:0;font-size:19px;padding:10px 0">◀</button>
      <button class="btn alt" id="tjP_u" style="margin:0;font-size:19px;padding:10px 0">▲</button>
      <button class="btn alt" id="tjP_d" style="margin:0;font-size:19px;padding:10px 0">▼</button>
      <button class="btn alt" id="tjP_r" style="margin:0;font-size:19px;padding:10px 0">▶</button></div>
    <div class="row" style="gap:6px;margin-top:8px">
      <button class="btn sm alt" id="tjU" style="flex:1">↺ تراجع</button>
      <button class="btn sm" id="tjH" style="flex:1">تلميح</button></div>
    <div class="panel" style="font-size:13.5px;padding:7px;margin-top:6px;text-align:center" id="tjMsg">—</div></div>`;

  ['l','u','d','r'].forEach(k=>{$('#tjP_'+k).onclick=()=>doMove(k)});
  $('#tjU').onclick=()=>undo();

  const bfsSolve=()=>{
    const start=JSON.stringify(pos);
    const key=p=>JSON.stringify(p);
    const q=[pos.map(p=>p.slice())];const prev={};const how={};
    prev[start]=null;
    let head=0;
    while(head<q.length){
      const st=q[head++];const k=key(st);
      if(st[0][1]+LEVELS[idx][0][2]-1===N-1){
        const path=[];let cur=k;
        while(prev[cur]!==null){path.push(how[cur]);cur=prev[cur]}
        return path.reverse();
      }
      for(let i=0;i<LEVELS[idx].length;i++){
        const car=LEVELS[idx][i],l=car[2],d=car[3];
        for(const v of (d==='h'?[[0,-1],[0,1]]:[[-1,0],[1,0]])){
          const r=st[i][0],c=st[i][1],nr=r+v[0],nc=c+v[1];
          if(nr<0||nc<0)continue;
          if(d==='h'&&nc+l-1>N-1)continue;
          if(d==='v'&&nr+l-1>N-1)continue;
          const occm={};st.forEach((p,j)=>{cellsOf(p[0],p[1],LEVELS[idx][j][2],LEVELS[idx][j][3]).forEach(([rr,cc])=>{occm[rr*N+cc]=j})});
          if(!cellsOf(nr,nc,l,d).every(([rr,cc])=>occm[rr*N+cc]===undefined||occm[rr*N+cc]===i))continue;
          const ns=st.map(p=>p.slice());ns[i]=[nr,nc];
          const nk=key(ns);
          if(nk in prev)continue;
          prev[nk]=k;how[nk]=[i,v[0],v[1]];q.push(ns);
        }
      }
      if(head>60000)break;
    }
    return null;
  };

  const hint=()=>{
    if(phase!=='play')return false;
    const path=bfsSolve();
    if(!path||!path.length){msg='مفيش حل من الوضع ده — دوس «تراجع»';hintSel=-1;paint();return false}
    const [i,dr,dc]=path[0];
    hintSel=i;sel=i;
    hintDir=dr<0?'فوق':dr>0?'تحت':dc<0?'شمال':'يمين';
    msg='حرّك العربية المعلّمة '+hintDir;
    beep(760,.05);
    paint();return true;
  };
  $('#tjH').onclick=()=>hint();

  el.__tj={
    st:()=>({level:idx+1,levels:LEVELS.length,moves,total,sel,phase,red:pos[0]?pos[0].slice():null,pos:pos.map(p=>p.slice()),best,msg:($('#tjMsg')||{}).textContent,cars:LEVELS[idx].length}),
    select:i=>select(i),
    move:d=>doMove(d),
    undo:()=>undo(),
    solve:()=>bfsSolve(),
    hint:()=>hint(),
    hintSel:()=>hintSel,
    cm:(i,dr,dc)=>canMove(i,dr,dc),
    occdump:()=>occ(),
    apply:(mv)=>{sel=mv[0];return doMove(mv[1]===0?(mv[2]<0?'l':'r'):(mv[1]<0?'u':'d'))},
    load:n=>{idx=n;load();return true}
  };

  load();
});
