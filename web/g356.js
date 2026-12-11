/* ===== شبكة المنطق ===== */
add('logicgrid','شبكة المنطق','🧠','ألعاب ذكاء','اقرا الدلائل واعرف كل واحد بيشرب إيه وعنده إيه وساكن في أي دور. دوس على الخانة عشان تغيّر القيمة',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const PEOPLE=['سارة','كريم','منى','طارق'];
  const DRINKS=['شاي','قهوة','عصير','لبن'];
  const ANIMALS=['قطة','كلب','عصفور','سمكة'];
  const FLOORS=['الأول','التاني','التالت','الرابع'];
  const COLS=[{k:'d',name:'بيشرب',vals:DRINKS},{k:'a',name:'عنده',vals:ANIMALS},{k:'f',name:'الدور',vals:FLOORS}];
  const NLEV=5;
  const plG=n=>n===0?'ولا شبكة':n===1?'شبكة واحدة':n===2?'شبكتين':(n<=10?ar(n)+' شبكات':ar(n)+' شبكة');
  const rnd=n=>(Math.random()*n)|0;
  const shuf=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=rnd(i+1);const t=b[i];b[i]=b[j];b[j]=t}return b};
  const perms=a=>{
    if(a.length<=1)return [a];
    const out=[];
    a.forEach((x,i)=>{
      const rest=a.slice(0,i).concat(a.slice(i+1));
      perms(rest).forEach(p=>{out.push([x].concat(p))});
    });
    return out;
  };
  const P4=perms([0,1,2,3]);

  const countSolutions=(clues)=>{
    let n=0;
    for(const d of P4)for(const a of P4)for(const f of P4){
      let ok=true;
      for(const c of clues){if(!c.t(d,a,f)){ok=false;break}}
      if(ok)n++;
    }
    return n;
  };

  const makePool=(d,a,f)=>{
    const pool=[];
    const add=(text,t)=>pool.push({text,t});
    for(let i=0;i<4;i++)add(PEOPLE[i]+' بيشرب '+DRINKS[d[i]]+'.',(D,A,F)=>D[i]===d[i]);
    for(let i=0;i<4;i++)add(PEOPLE[i]+' عنده '+ANIMALS[a[i]]+'.',(D,A,F)=>A[i]===a[i]);
    for(let i=0;i<4;i++)add(PEOPLE[i]+' ساكن في الدور '+FLOORS[f[i]]+'.',(D,A,F)=>F[i]===f[i]);
    for(let i=0;i<4;i++)for(let k=0;k<4;k++){
      if(d[i]!==k)add(PEOPLE[i]+' مش بيشرب '+DRINKS[k]+'.',(D,A,F)=>D[i]!==k);
      if(a[i]!==k)add(PEOPLE[i]+' مش عنده '+ANIMALS[k]+'.',(D,A,F)=>A[i]!==k);
      if(f[i]!==k)add(PEOPLE[i]+' مش ساكن في الدور '+FLOORS[k]+'.',(D,A,F)=>F[i]!==k);
    }
    for(let k=0;k<4;k++){
      const own=a.indexOf(k);
      for(let j=0;j<4;j++)if(own!==j)add('اللي عنده '+ANIMALS[k]+' ساكن فوق '+PEOPLE[j]+'.',(D,A,F)=>F[A.indexOf(k)]>F[j]);
      for(let t=0;t<4;t++)add('اللي بيشرب '+DRINKS[k]+' ساكن في الدور '+FLOORS[t]+'.',(D,A,F)=>F[D.indexOf(k)]===t);
      for(let kk=0;kk<4;kk++)add('اللي بيشرب '+DRINKS[k]+' عنده '+ANIMALS[kk]+'.',(D,A,F)=>A[D.indexOf(k)]===kk);
    }
    for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j)add(PEOPLE[i]+' ساكن فوق '+PEOPLE[j]+'.',(D,A,F)=>F[i]>F[j]);
    return pool.filter(c=>c.t(d,a,f));
  };

  const ALL=[];
  for(const d of P4)for(const a of P4)for(const f of P4)ALL.push([d,a,f]);

  const gen=()=>{
    for(let attempt=0;attempt<12;attempt++){
      const d=shuf([0,1,2,3]),a=shuf([0,1,2,3]),f=shuf([0,1,2,3]);
      const pool=makePool(d,a,f);
      const remaining=pool.slice();
      let cands=ALL;
      const clues=[];
      while(cands.length>1&&clues.length<10&&remaining.length){
        let best=null,bestN=cands.length+1,bestIdx=-1;
        const tries=Math.min(26,remaining.length);
        for(let s=0;s<tries;s++){
          const idx=rnd(remaining.length);
          const c=remaining[idx];
          let n=0;
          for(let q=0;q<cands.length;q++){const x=cands[q];if(c.t(x[0],x[1],x[2]))n++}
          if(n<bestN&&n>0){bestN=n;best=c;bestIdx=idx}
        }
        if(!best||bestN>=cands.length)break;
        remaining.splice(bestIdx,1);
        clues.push(best);
        cands=cands.filter(x=>best.t(x[0],x[1],x[2]));
      }
      if(cands.length!==1)continue;
      for(let i=clues.length-1;i>=0;i--){
        const t2=clues.slice(0,i).concat(clues.slice(i+1));
        if(t2.length>=3&&countSolutions(t2)===1)clues.splice(i,1);
      }
      return {d,a,f,clues};
    }
    const d=[0,1,2,3],a=[0,1,2,3],f=[0,1,2,3];
    const pool=makePool(d,a,f);
    const clues=[];
    for(const c of pool){clues.push(c);if(countSolutions(clues)===1)break}
    return {d,a,f,clues};
  };

  let levels=[],li=0,solved=0,cur=null,grid=[],msg='',done=false,cardInfo=null;
  let best=store.get('lgbest',0)||0;

  const paint=()=>{
    const box=$('#lgBox');
    if(!box||!cur)return;
    let h='<div style="display:grid;grid-template-columns:64px repeat(3,1fr);gap:6px;align-items:center;width:min(94vw,352px);box-sizing:border-box">';
    h+='<div></div>';
    COLS.forEach(c=>{h+='<div class="muted" style="font-size:11.5px;text-align:center">'+c.name+'</div>'});
    for(let r=0;r<4;r++){
      h+='<div style="font-size:13.5px;font-weight:700;text-align:right;padding-left:2px">'+PEOPLE[r]+'</div>';
      for(let c=0;c<3;c++){
        const v=grid[r][c];
        const filled=v!==null;
        const good=filled&&v===cur[COLS[c].k][r];
        h+='<div data-r="'+r+'" data-c="'+c+'" style="font-size:12.5px;font-weight:700;padding:10px 2px;text-align:center;white-space:nowrap;overflow:hidden;border-radius:10px;cursor:pointer;'+
          (filled?'background:linear-gradient(180deg,#3b3163,#272043);border:1px solid rgba(255,255,255,.22);color:#fff;':'background:rgba(255,255,255,.04);border:1px dashed rgba(255,255,255,.22);color:#7d7698;')+
          '">'+(filled?COLS[c].vals[v]:'؟')+'</div>';
      }
    }
    h+='</div>';
    box.innerHTML=h;
    $$('[data-r]',el).forEach(b=>{b.onclick=()=>cycle(+b.dataset.r,+b.dataset.c)});
    $('#lgL').textContent=ar(li+1);
    $('#lgS').textContent=ar(solved);
    $('#lgM').textContent=msg||'كمّل الجدول من الدلائل';
    const cl=$('#lgClues');
    cl.innerHTML=cur.clues.map((c,i)=>'<div style="display:flex;gap:7px;font-size:12.5px;line-height:1.65"><span class="gold" style="font-weight:800">'+ar(i+1)+'</span><span>'+c.text+'</span></div>').join('');
  };

  const complete=()=>grid.every(row=>row.every(v=>v!==null));
  const allRight=()=>grid.every((row,r)=>row.every((v,c)=>v===cur[COLS[c].k][r]));

  const check=()=>{
    if(!complete())return false;
    if(allRight()){
      solved++;msg='صح! كله مظبوط';beep(880,.12,'sine',.08);paint();
      setTimeout(()=>{if(!done)nextLevel()},900);
      return true;
    }
    msg='فيه خانة غلط — راجع الدلائل';buzz(60);beep(200,.14,'square',.05);paint();
    return false;
  };

  const cycle=(r,c)=>{
    if(done)return false;
    const v=grid[r][c];
    grid[r][c]=v===null?0:(v===3?null:v+1);
    msg='';beep(520,.03,'sine',.02);
    paint();
    check();
    return true;
  };

  const nextLevel=()=>{
    li++;
    if(li>=NLEV){finish();return}
    if(!levels[li])levels[li]=gen();
    load();
  };

  const finish=()=>{
    done=true;
    beep(880,.16,'sine',.1);confetti();
    const isNew=solved>best;
    if(isNew){best=solved;store.set('lgbest',best)}
    const line=solved===0?'ولا شبكة اتحلت من '+plG(NLEV):'حليت '+ar(solved)+' من '+plG(NLEV);
    const rec=isNew?'أحسن نتيجة ليك!':(best>0?'أحسن نتيجة: '+ar(best)+' من '+plG(NLEV):'أول مرة تلعب');
    cardInfo={t:'خلصت الـ'+plG(NLEV),l:line,r:rec,s:line+' · '+rec};
    el.innerHTML='<div style="display:flex;flex-direction:column;justify-content:center;min-height:56vh">'+
      '<div class="panel" id="lgCard" style="padding:16px;text-align:center">'+
      '<div class="gold" style="font-size:19px;font-weight:800">'+cardInfo.t+'</div>'+
      '<div style="font-size:14px;margin-top:6px">'+cardInfo.l+'</div>'+
      '<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+cardInfo.r+'</div>'+
      '<div style="display:flex;gap:8px;margin-top:12px">'+
      '<button class="btn" id="lgA" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">العب تاني</button>'+
      '<button class="btn alt" id="lgSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">شارك نتيجتك</button>'+
      '</div></div></div>';
    $('#lgA').onclick=()=>start();
    $('#lgSh').onclick=()=>shareResult('logicgrid','شبكة المنطق · '+cardInfo.s);
  };

  const load=()=>{
    cur=levels[li];
    grid=[0,1,2,3].map(()=>[null,null,null]);
    msg='';paint();
  };

  const start=()=>{
    levels=[];li=0;solved=0;done=false;msg='';
    levels.push(gen());
    el.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;min-height:76vh;padding:4px 0">'+
      '<div class="panel" style="display:flex;gap:14px;font-size:13px;padding:7px 12px;white-space:nowrap">'+
      '<span>شبكة <b class="gold" style="font-size:16px" id="lgL">١</b> من ٥</span>'+
      '<span>حليت <b style="font-size:16px" id="lgS">٠</b></span></div>'+
      '<div id="lgBox"></div>'+
      '<div class="panel" id="lgClues" style="display:flex;flex-direction:column;gap:5px;padding:10px 12px;width:min(94vw,352px);box-sizing:border-box"></div>'+
      '<div class="panel" id="lgM" style="font-size:12.5px;padding:8px;min-height:34px;display:flex;align-items:center;justify-content:center;width:min(94vw,352px);box-sizing:border-box">كمّل الجدول من الدلائل</div></div>';
    load();
    return true;
  };

  el.__lg={
    st:()=>({li,solved,done,grid:grid.map(r=>r.slice()),sol:cur?{d:cur.d,a:cur.a,f:cur.f}:null,clues:cur?cur.clues.map(c=>c.text):[],count:levels.length}),
    cycle:(r,c)=>cycle(r,c),
    fill:()=>{
      const li0=li;
      for(let r=0;r<4;r++)for(let c=0;c<3;c++){
        if(done||li!==li0)return true;
        const want=cur[COLS[c].k][r];
        let guard=0;
        while(grid[r][c]!==want&&guard++<8){
          if(done||li!==li0)return true;
          cycle(r,c);
        }
      }
      return true;
    },
    solCount:()=>cur?countSolutions(cur.clues):-1,
    card:()=>{const c=document.getElementById('lgCard');return c?c.textContent:''},
    regen:()=>{levels[li]=gen();load();return levels.length},
    reset:()=>start()
  };
  window.__lg=el.__lg;

  start();
});
