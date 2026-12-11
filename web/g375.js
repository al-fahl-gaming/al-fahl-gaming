/* ===== سودوكو ===== */
add('sudoku','سودوكو','🔢','ألعاب ذكاء','لغز سودوكو ٩×٩ بيتولّد جديد كل مرة: دوس على المربع الفاضي واكتب رقم من ١ ل٩ من غير ما يتكرر في الصف أو العمود أو المربع الصغير. فيه ٣ تلميحات لو احتجت',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  let grid=[],sol=[],givens=[],sel=-1,conf=[],solved=false,msg='',hints=3,level=1;
  let notes=Array.from({length:81},()=>new Set()),notesOn=false;
  try{level=+(localStorage.getItem('fg_sudoku_done')||0)||0}catch(e){level=0}

  const okMove=(g,i,v)=>{
    const r=(i/9)|0,c=i%9;
    for(let k=0;k<9;k++){if(g[r*9+k]===v||g[k*9+c]===v)return false}
    const br=r-r%3,bc=c-c%3;
    for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(g[(br+a)*9+bc+b]===v)return false;
    return true;
  };
  const fill=g=>{
    const i=g.indexOf(0);
    if(i<0)return true;
    const o=[1,2,3,4,5,6,7,8,9].sort(()=>Math.random()-0.5);
    for(const v of o){if(okMove(g,i,v)){g[i]=v;if(fill(g))return true;g[i]=0}}
    return false;
  };
  const countSol=(g,limit)=>{
    const i=g.indexOf(0);
    if(i<0)return 1;
    let n=0;
    for(let v=1;v<=9;v++){
      if(okMove(g,i,v)){g[i]=v;n+=countSol(g,limit-n);g[i]=0;if(n>=limit)break}
    }
    return n;
  };
  const genPuzzle=()=>{
    const g=new Array(81).fill(0);
    fill(g);
    const solution=g.slice();
    const order=[...Array(81).keys()].sort(()=>Math.random()-0.5);
    let removed=0;
    for(const i of order){
      if(removed>=45)break;
      const bak=g[i];g[i]=0;
      if(countSol(g.slice(),2)!==1)g[i]=bak;else removed++;
    }
    return {puzzle:g.slice(),solution};
  };

  const conflicts=()=>{
    const bad=new Array(81).fill(false);
    for(let i=0;i<81;i++){
      const v=grid[i];
      if(!v)continue;
      const r=(i/9)|0,c=i%9;
      for(let k=0;k<9;k++){
        const j=r*9+k;if(j!==i&&grid[j]===v){bad[i]=true;bad[j]=true}
        const j2=k*9+c;if(j2!==i&&grid[j2]===v){bad[i]=true;bad[j2]=true}
      }
      const br=r-r%3,bc=c-c%3;
      for(let a=0;a<3;a++)for(let b=0;b<3;b++){const j=(br+a)*9+bc+b;if(j!==i&&grid[j]===v){bad[i]=true;bad[j]=true}}
    }
    return bad;
  };

  const paint=()=>{
    conf=conflicts();
    const g=$('#sdG');
    if(g){
      let h='';
      for(let i=0;i<81;i++){
        const v=grid[i];
        const isGiv=givens[i];
        const bad=conf[i];
        const isSel=i===sel;
        const r=(i/9)|0,c=i%9;
        let bd='1px solid rgba(255,255,255,.08)';
        if(c%3===2&&c!==8)bd='2px solid rgba(255,255,255,.28)';
        if(r%3===2&&r!==8)bd='2px solid rgba(255,255,255,.28)';
        if(c%3===2&&c!==8&&r%3===2&&r!==8)bd='2px solid rgba(255,255,255,.28)';
        const bg=isSel?'#3b3170':(isGiv?'#221c46':'#1a1538');
        const col=bad?'#ff6b8a':(isGiv?'#ffd54a':'#eae6ff');
        let inner='';
        if(v)inner=ar(v);
        else if(notes[i]&&notes[i].size){
          let nn='';
          for(let k=1;k<=9;k++)nn+='<i style="font-style:normal;color:'+(notes[i].has(k)?'#b9aef0':'transparent')+'">'+ar(k)+'</i>';
          inner='<span style="display:grid;grid-template-columns:repeat(3,1fr);gap:0;font-size:8px;line-height:1.05;font-weight:600">'+nn+'</span>';
        }
        h+='<button data-c="'+i+'" style="aspect-ratio:1;padding:0;border:'+bd+';background:'+bg+';color:'+col+';font-size:17px;font-weight:'+(isGiv?'800':'600')+';border-radius:3px;display:flex;align-items:center;justify-content:center">'+inner+'</button>';
      }
      g.innerHTML=h;
    }
    const mg=$('#sdM');
    if(mg)mg.textContent=msg||'دوس على مربع فاضي واكتب رقم';
    const hn=$('#sdH');
    if(hn)hn.textContent=ar(hints);
    const dn=$('#sdD');
    if(dn)dn.textContent=ar(level);
    const np=$('#sdP');
    if(np&&!solved){
      let h2='';
      for(let v=1;v<=9;v++)h2+='<button data-v="'+v+'" style="width:30px;height:38px;border-radius:8px;border:1px solid rgba(255,255,255,.16);background:#2a2350;color:#fff;font-size:16px;font-weight:700">'+ar(v)+'</button>';
      h2+='<button data-v="0" style="width:52px;height:38px;border-radius:8px;border:1px solid rgba(255,255,255,.16);background:#2a2350;color:#ffd54a;font-size:13px;font-weight:700">مسح</button>';
      h2+='<button id="sdNt" style="width:96px;height:38px;border-radius:8px;border:1px solid rgba(255,255,255,.16);background:'+(notesOn?'#ffd54a':'#2a2350')+';color:'+(notesOn?'#241a00':'#fff')+';font-size:12.5px;font-weight:700">✏️ ملاحظات '+(notesOn?'شغالة':'مقفولة')+'</button>';
      np.innerHTML=h2;
      const nt=$('#sdNt');
      if(nt)nt.onclick=()=>{notesOn=!notesOn;msg=notesOn?'وضع الملاحظات شغال — دوس رقم عشان تسجله احتمال':'رجعنا للكتابة العادية';beep(notesOn?600:400,.05);paint()};
    }
  };

  const checkWin=()=>{
    for(let i=0;i<81;i++)if(grid[i]!==sol[i])return false;
    solved=true;level++;
    try{localStorage.setItem('fg_sudoku_done',String(level))}catch(e){}
    try{store.set('sudoku_save',null)}catch(e){}
    beep(700,.08,'sine',.05);setTimeout(()=>beep(950,.12,'sine',.05),90);
    msg='حليتها! مستوى '+ar(level);
    paint();
    const box=$('#sdEnd');
    if(box)box.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-top:8px">'+
      '<div style="font-size:19px;font-weight:800">اللغز اتحل</div>'+
      '<div class="muted" style="font-size:12.5px;margin-top:5px">لغز جديد مستنيك</div>'+
      '<button class="btn" id="sdN" style="margin-top:10px;font-size:15px;padding:10px;max-width:200px">لغز جديد</button></div>';
    const b=$('#sdN');if(b)b.onclick=()=>newPuzzle();
    return true;
  };

  const toggleNote=(i,v)=>{
    if(solved||givens[i]||grid[i])return false;
    if(notes[i].has(v))notes[i].delete(v);else notes[i].add(v);
    beep(560,.03,'sine',.04);
    saveGame();
    paint();
    return true;
  };

  const setVal=(i,v)=>{
    if(solved||givens[i])return false;
    grid[i]=v;
    notes[i].clear();
    if(v){
      const r=(i/9)|0,c=i%9,br=r-r%3,bc=c-c%3;
      for(let k=0;k<9;k++){notes[r*9+k].delete(v);notes[k*9+c].delete(v)}
      for(let x=0;x<3;x++)for(let y=0;y<3;y++)notes[(br+x)*9+bc+y].delete(v);
    }
    saveGame();
    paint();
    return checkWin();
  };

  const candsOf=i=>{
    if(grid[i])return null;
    const r=(i/9)|0,c=i%9,br=r-r%3,bc=c-c%3,used=new Set();
    for(let k=0;k<9;k++){used.add(grid[r*9+k]);used.add(grid[k*9+c])}
    for(let x=0;x<3;x++)for(let y=0;y<3;y++)used.add(grid[(br+x)*9+bc+y]);
    const out=[];for(let v=1;v<=9;v++)if(!used.has(v))out.push(v);
    return out;
  };
  const hint=()=>{
    if(solved||hints<=0)return false;
    let i=-1,why='';
    for(let k=0;k<81&&i<0;k++){
      const cs=candsOf(k);
      if(cs&&cs.length===1){i=k;why='الرقم '+ar(cs[0])+' هو الاختيار الوحيد في المربع ده'}
    }
    if(i<0){
      const units=[];
      for(let r=0;r<9;r++){const u=[];for(let c=0;c<9;c++)u.push(r*9+c);units.push(u)}
      for(let c=0;c<9;c++){const u=[];for(let r=0;r<9;r++)u.push(r*9+c);units.push(u)}
      for(let br=0;br<3;br++)for(let bc=0;bc<3;bc++){const u=[];for(let x=0;x<3;x++)for(let y=0;y<3;y++)u.push((br*3+x)*9+bc*3+y);units.push(u)}
      for(const u of units){
        if(i>=0)break;
        for(let v=1;v<=9;v++){
          let cnt=0,last=-1;
          for(const cell of u){const cs=candsOf(cell);if(cs&&cs.indexOf(v)>=0){cnt++;last=cell}}
          if(cnt===1){i=last;why='الرقم '+ar(v)+' مالوش مكان تاني في الصف/العمود/المربع ده';break}
        }
      }
    }
    if(i<0){
      const empties=[];
      for(let k=0;k<81;k++)if(grid[k]!==sol[k])empties.push(k);
      if(!empties.length)return false;
      i=empties[rand(empties.length)];why='خد الرقم ده من الحل';
    }
    grid[i]=sol[i];hints--;
    beep(520,.05,'sine',.05);
    sel=i;
    msg=why;
    saveGame();
    paint();
    checkWin();
    return true;
  };

  const newPuzzle=()=>{
    const p=genPuzzle();
    grid=p.puzzle;sol=p.solution;
    givens=grid.map(v=>v!==0);
    sel=-1;solved=false;msg='';hints=3;notesOn=false;notes=Array.from({length:81},()=>new Set());
    try{store.set('sudoku_save',null)}catch(e){}
    saveGame();
    paint();
    const box=$('#sdEnd');if(box)box.innerHTML='';
    return true;
  };

  const saveGame=()=>{
    try{
      if(solved){store.set('sudoku_save',null);return}
      store.set('sudoku_save',{grid:grid.slice(),sol:sol.slice(),hints,level,notes:notes.map(x=>[...x])});
    }catch(e){}
  };
  const loadSave=()=>{
    try{
      const s=store.get('sudoku_save',null);
      if(!s||!Array.isArray(s.grid)||s.grid.length!==81||!Array.isArray(s.sol)||s.sol.length!==81)return false;
      if(s.grid.some(v=>typeof v!=='number'||v<0||v>9))return false;
      grid=s.grid.slice();sol=s.sol.slice();givens=grid.map(v=>v!==0);
      hints=typeof s.hints==='number'&&s.hints>=0?s.hints:3;
      level=typeof s.level==='number'?s.level:level;
      notes=Array.from({length:81},()=>new Set());
      (s.notes||[]).forEach((a,i)=>{if(Array.isArray(a))a.forEach(v=>notes[i].add(v))});
      sel=-1;solved=false;notesOn=false;
      msg='استكملت اللغز اللي كان مفتوح';
      paint();
      return true;
    }catch(e){return false}
  };
  const start=()=>{
    el.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:2px 0">'+
      '<div class="panel" style="display:flex;gap:12px;font-size:12.5px;padding:6px 11px;white-space:nowrap">'+
      '<span>اتحل <b class="gold" style="font-size:14px" id="sdD">٠</b></span>'+
      '<span>تلميحات <b style="font-size:14px" id="sdH">٣</b></span></div>'+
      '<div id="sdG" style="display:grid;grid-template-columns:repeat(9,1fr);gap:1px;width:min(92vw,330px);background:#0f0c26;padding:4px;border-radius:10px;border:1px solid rgba(255,255,255,.12)"></div>'+
      '<div id="sdP" style="display:flex;gap:4px;flex-wrap:wrap;justify-content:center;width:min(92vw,330px)"></div>'+
      '<div class="panel" id="sdM" style="font-size:12px;padding:7px;min-height:30px;display:flex;align-items:center;justify-content:center;width:min(92vw,330px);box-sizing:border-box;text-align:center">دوس على مربع فاضي واكتب رقم</div>'+
      '<div style="display:flex;gap:8px"><button class="btn sm" id="sdHint" style="font-size:14px;padding:10px 18px;white-space:nowrap">تلميح</button><button class="btn sm" id="sdNew" style="font-size:14px;padding:10px 18px;white-space:nowrap">لغز جديد</button></div>'+
      '<div id="sdEnd" style="width:min(92vw,330px)"></div></div>';
    const g=$('#sdG');
    g.addEventListener('pointerdown',e=>{
      const b=e.target.closest('[data-c]');
      if(!b)return;
      e.preventDefault();
      sel=+b.getAttribute('data-c');
      msg='';
      paint();
    });
    const p=$('#sdP');
    p.addEventListener('pointerdown',e=>{
      const b=e.target.closest('[data-v]');
      if(!b)return;
      e.preventDefault();
      if(sel<0){msg='اختار مربع الأول';paint();return}
      const v=+b.getAttribute('data-v');
      if(notesOn&&v>0&&!givens[sel]&&!grid[sel]){toggleNote(sel,v);return}
      setVal(sel,v);
    });
    $('#sdHint').onclick=()=>{if(!hint()){msg=hints<=0?'مفيش تلميحات خلصت':'مفيش حاجة تتلمح';paint()}};
    $('#sdNew').onclick=()=>newPuzzle();
    if(!loadSave())newPuzzle();
    return true;
  };

  el.__sd={
    st:()=>({grid:grid.slice(),sol:sol.slice(),givens:givens.filter(Boolean).length,sel,solved,hints,level,msg,conf:conf.filter(Boolean).length}),
    set:(i,v)=>{const r=setVal(i,v);return {solved,conf:conf.filter(Boolean).length}},
    hint:()=>hint(),
    solveAll:()=>{for(let i=0;i<81;i++)grid[i]=sol[i];paint();return checkWin()},
    reset:()=>newPuzzle(),
    notesOn:()=>notesOn,toggleNotes:()=>{notesOn=!notesOn;paint();return notesOn},
    notesAt:i=>[...notes[i]],clearNote:(i,v)=>toggleNote(i,v),save:()=>saveGame(),load:()=>loadSave(),saved:()=>store.get('sudoku_save',null),cands:candsOf
  };

  start();
});
