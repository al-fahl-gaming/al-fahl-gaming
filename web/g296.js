/* ===== لعبة كاكورو ===== */
add('kakuro','كاكورو','🔢','ألعاب ذكاء','الكاكورو: كلمات متقاطعة بالأرقام. كل مجموعة خانات في صف أو عمود لازم مجموعها يساوي الرقم المكتوب في الخانة السودة، ومن غير ما يتكرر نفس الرقم جوه المجموعة',el=>{
  const PUZ=[{"n": 7, "w": 18, "nsol": 2, "c": [[0, 0], [0, 24], [0, 25], [0, 0], [0, 0], [0, 0], [0, 0], [10, 0], null, null, [0, 11], [0, 12], [0, 0], [0, 0], [18, 0], null, null, null, null, [0, 10], [0, 0], [18, 0], null, null, null, null, null, [0, 0], [26, 0], null, null, null, null, null, [0, 0], [10, 0], null, null, [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]]}, {"n": 7, "w": 18, "nsol": 2, "c": [[0, 0], [0, 0], [0, 0], [0, 0], [0, 21], [0, 25], [0, 0], [0, 0], [0, 21], [0, 12], [12, 0], null, null, [0, 0], [14, 0], null, null, [12, 0], null, null, [0, 0], [5, 0], null, null, [8, 8], null, null, [0, 0], [21, 0], null, null, null, null, null, [0, 0], [15, 0], null, null, null, [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]]}, {"n": 7, "w": 19, "nsol": 2, "c": [[0, 0], [0, 0], [0, 0], [0, 10], [0, 30], [0, 0], [0, 0], [0, 0], [0, 13], [10, 22], null, null, [0, 0], [0, 0], [21, 0], null, null, null, null, [0, 21], [0, 0], [14, 0], null, null, [15, 10], null, null, [0, 0], [31, 0], null, null, null, null, null, [0, 0], [0, 0], [15, 0], null, null, null, null, [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]]}, {"n": 7, "w": 19, "nsol": 2, "c": [[0, 0], [0, 0], [0, 26], [0, 11], [0, 19], [0, 18], [0, 0], [0, 0], [18, 11], null, null, null, null, [0, 0], [20, 0], null, null, null, null, null, [0, 0], [11, 0], null, null, [13, 14], null, null, [0, 0], [0, 0], [15, 0], null, null, null, [0, 0], [0, 0], [0, 0], [22, 0], null, null, null, [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]]}, {"n": 7, "w": 19, "nsol": 2, "c": [[0, 0], [0, 0], [0, 26], [0, 7], [0, 0], [0, 0], [0, 0], [0, 0], [10, 7], null, null, [0, 14], [0, 22], [0, 0], [21, 0], null, null, null, null, null, [0, 0], [9, 0], null, null, [9, 5], null, null, [0, 0], [0, 0], [14, 0], null, null, null, null, [0, 0], [0, 0], [18, 0], null, null, null, null, [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]]}, {"n": 7, "w": 19, "nsol": 2, "c": [[0, 0], [0, 0], [0, 0], [0, 7], [0, 19], [0, 28], [0, 0], [0, 0], [0, 0], [17, 0], null, null, null, [0, 0], [0, 0], [0, 5], [6, 14], null, null, null, [0, 0], [9, 0], null, null, [10, 12], null, null, [0, 0], [21, 0], null, null, null, null, null, [0, 0], [0, 0], [22, 0], null, null, null, null, [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]]}];
  let pi=0,sel=-1,vals=[],solved=0,wrong=[],done=false,msg='';
  let best=store.get('kkbest',0)||0;

  const N=()=>PUZ[pi].n;

  const runsOf=()=>{
    const n=N(),g=PUZ[pi].c,out=[];
    for(let r=0;r<n;r++){
      let c=0;
      while(c<n){
        if(g[r*n+c]!==null){c++;continue}
        const s=c;while(c<n&&g[r*n+c]===null)c++;
        const cells=[];for(let k=s;k<c;k++)cells.push(r*n+k);
        const clue=s-1>=0?r*n+(s-1):-1;
        out.push({cells,clue,dir:0});
      }
    }
    for(let c=0;c<n;c++){
      let r=0;
      while(r<n){
        if(g[r*n+c]!==null){r++;continue}
        const s=r;while(r<n&&g[r*n+c]===null)r++;
        const cells=[];for(let k=s;k<r;k++)cells.push(k*n+c);
        const clue=s-1>=0?(s-1)*n+c:-1;
        out.push({cells,clue,dir:1});
      }
    }
    return out;
  };
  const target=(run)=>PUZ[pi].c[run.clue][run.dir];

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">لغز <b class="gold" id="kkn" style="font-size:18px">1</b></span>
    <span style="white-space:nowrap">حلّيت <b id="kks" style="font-size:18px">0</b></span>
    <span style="white-space:nowrap">أحسن <b id="kkb" style="font-size:18px">0</b></span></div>
  <div id="kkg" style="display:grid;gap:3px;max-width:400px;margin:0 auto;background:#150f22;padding:6px;border-radius:14px;box-shadow:0 10px 24px #0006"></div>
  <div id="kkp" style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;max-width:400px;margin:10px auto 0"></div>
  <div class="row" style="max-width:400px;margin:8px auto 0;display:flex;gap:8px">
    <button class="btn" id="kkc" style="flex:1;font-size:17px;padding:12px">✅ تحقق</button>
    <button class="btn alt" id="kkr" style="flex:1;font-size:17px;padding:12px">🔄 من جديد</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="kkm"></div>`;
  const gEl=$('#kkg',el),pEl=$('#kkp',el);

  for(let i=1;i<=9;i++){
    const b=document.createElement('button');
    b.className='btn alt';b.textContent=i;b.style.cssText='font-size:20px;padding:12px 0;border-radius:12px';
    b.onclick=()=>key(i);
    pEl.appendChild(b);
  }
  const eb=document.createElement('button');
  eb.className='btn alt';eb.textContent='مسح';eb.style.cssText='font-size:16px;padding:12px 0;border-radius:12px';
  eb.onclick=()=>key(0);
  pEl.appendChild(eb);

  const upd=()=>{
    const a=$('#kkn',el);if(a)a.textContent=pi+1;
    const b=$('#kks',el);if(b)b.textContent=solved;
    const c=$('#kkb',el);if(c)c.textContent=best;
    const d=$('#kkm',el);if(d)d.textContent=msg;
  };

  const render=()=>{
    const n=N(),g=PUZ[pi].c;
    gEl.style.gridTemplateColumns='repeat('+n+',1fr)';
    gEl.innerHTML='';
    for(let i=0;i<n*n;i++){
      const cell=g[i];
      const d=document.createElement('div');
      d.style.cssText='aspect-ratio:1;border-radius:6px;position:relative;display:flex;align-items:center;justify-content:center';
      if(cell===null){
        const v=vals[i];
        const isSel=sel===i,isW=wrong.indexOf(i)>=0;
        d.style.background=isSel?'#4d3180':'#38235e';
        d.style.boxShadow=isSel?'inset 0 0 0 3px #ffd54a':'inset 0 0 0 1px #ffffff12';
        d.style.fontSize='21px';
        d.style.fontWeight='700';
        d.style.color=isW?'#ff8080':(v?'#ffffff':'#ffffff55');
        d.textContent=v?v:'';
        d.onclick=()=>{if(done)return;sel=i;render()};
      }else{
        const hasC=cell[0]||cell[1];
        d.style.background=hasC?'#2a1f45':'#100c1c';
        d.style.boxShadow='inset 0 0 0 1px #ffffff10';
        const a=document.createElement('span');
        a.style.cssText='position:absolute;top:2px;right:5px;font-size:14px;color:#e6dcff;font-weight:800;line-height:1';
        a.textContent=cell[0]?cell[0]:'';
        const b=document.createElement('span');
        b.style.cssText='position:absolute;bottom:2px;left:5px;font-size:14px;color:#e6dcff;font-weight:800;line-height:1';
        b.textContent=cell[1]?cell[1]:'';
        d.appendChild(a);d.appendChild(b);
      }
      gEl.appendChild(d);
    }
    upd();
  };

  const load=()=>{
    const n=N();
    vals=new Array(n*n).fill(0);
    sel=-1;wrong=[];done=false;
    msg='دوس على خانة فاضية واكتب رقم';
    render();
  };

  const key=(k)=>{
    if(done)return;
    if(sel<0||PUZ[pi].c[sel]!==null){msg='اختار خانة فاضية الأول';upd();return}
    vals[sel]=k;
    wrong=[];
    let nx=-1;
    for(let i=sel+1;i<vals.length;i++)if(PUZ[pi].c[i]===null&&!vals[i]){nx=i;break}
    if(nx<0)for(let i=0;i<sel;i++)if(PUZ[pi].c[i]===null&&!vals[i]){nx=i;break}
    sel=nx;
    msg='';
    render();
  };

  const check=()=>{
    if(done)return false;
    const runs=runsOf();
    let bad=[],allFilled=true;
    vals.forEach((v,i)=>{if(PUZ[pi].c[i]===null&&!v)allFilled=false});
    runs.forEach(r=>{
      const filled=r.cells.filter(i=>vals[i]).length;
      if(!filled)return;
      const ds=r.cells.map(i=>vals[i]).filter(Boolean);
      const dup=ds.length!==new Set(ds).size;
      const sum=ds.reduce((a,b)=>a+b,0);
      if(dup||sum>target(r)||(filled===r.cells.length&&sum!==target(r))){
        r.cells.forEach(i=>{if(vals[i])bad.push(i)});
      }
    });
    if(!allFilled){
      msg=bad.length?'فيه أرقام غلط — شوف الخانات الحمرا':'لسه فيه خانات فاضية';
      wrong=bad;render();
      return false;
    }
    if(bad.length){
      msg='فيه أرقام غلط — شوف الخانات الحمرا';
      wrong=bad;render();
      setTimeout(()=>{wrong=[];render()},1600);
      return false;
    }
    done=true;solved++;
    if(solved>best){best=solved;store.set('kkbest',best)}
    if(pi+1<PUZ.length){
      msg='حلّيتها! اللغز اللي بعده…';
      upd();
      setTimeout(()=>{pi++;load()},900);
    }else{
      msg='حلّيت كل الألغاز! برافو 🎉';
      upd();
    }
    return true;
  };

  const solveNow=()=>{
    const n=N();
    vals=new Array(n*n).fill(0);
    const runs=runsOf();
    runs.forEach(r=>{});
    // fill from stored solution if present, else brute force simple backtrack
    const sol=PUZ[pi].sol;
    if(sol){for(let i=0;i<n*n;i++)vals[i]=sol[i]||0}
    else{
      const assign=(k)=>{
        if(k>=n*n)return true;
        if(PUZ[pi].c[k]!==null)return assign(k+1);
        for(let v=1;v<=9;v++){
          vals[k]=v;
          let ok=true;
          runs.forEach(r=>{
            if(r.cells.indexOf(k)<0)return;
            const ds=r.cells.map(i=>vals[i]).filter(Boolean);
            const sm=ds.reduce((a,b)=>a+b,0);
            if(new Set(ds).size!==ds.length)ok=false;
            if(sm>target(r))ok=false;
            if(ds.length===r.cells.length&&sm!==target(r))ok=false;
          });
          if(ok&&assign(k+1))return true;
        }
        vals[k]=0;return false;
      };
      assign(0);
    }
    render();
  };

  $('#kkc',el).onclick=()=>check();
  $('#kkr',el).onclick=()=>{if(pi+1<PUZ.length&&done){}load()};

  el.__kk={st:()=>({pi,sel,vals:vals.slice(),solved,best,done,wrong:wrong.slice(),msg,puz:PUZ.length}),
    tap:i=>{if(PUZ[pi].c[i]===null&&!done){sel=i;render()}},
    key:k=>key(k),
    check:()=>check(),
    load:()=>load(),
    go:n=>{pi=n;load()},
    solve:()=>solveNow(),
    render:()=>render(), upd:()=>upd()};

  load();
});
