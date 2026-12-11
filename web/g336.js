/* ===== لغز النجمة ===== */
add('starbattle','لغز النجمة','⭐','ألعاب ذكاء','الشبكة مقسومة لمناطق ملوّنة. حط نجمة واحدة في كل صف وكل عمود وكل منطقة، وخد بالك إن النجوم ما ينفعش تتجاور حتى بالقطر. النجوم الذهبية الثابتة جزء من اللغز — كل لغز ليه حل واحد بس',el=>{
  const N=6,RN=6;
  const RC=['#5b3fa8','#2a6fb0','#2f8f6b','#a06a2a','#a03a5e','#5d7a2a'];
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const plL=n=>n===0?'ولا لمسة':n===1?'لمسة واحدة':n===2?'لمستين':(n<=10?ar(n)+' لمسات':ar(n)+' لمسة');
  const plG=n=>n===0?'ولا لغز':n===1?'لغز واحد':n===2?'لغزين':(n<=10?ar(n)+' ألغاز':ar(n)+' لغز');
  const idx=(r,c)=>r*N+c;
  const nbsOf=cell=>{const r=Math.floor(cell/N),c=cell%N,o=[];
    if(r>0)o.push(cell-N);if(r<N-1)o.push(cell+N);if(c>0)o.push(cell-1);if(c<N-1)o.push(cell+1);return o};

  const randSol=()=>{
    const col=new Array(N).fill(0),cur=[];
    const rec=r=>{
      if(r===N)return true;
      for(const c of shuffle([...Array(N).keys()])){
        if(col[c])continue;
        if(r>0&&Math.abs(c-cur[r-1])<2)continue;
        col[c]++;cur.push(c);
        if(rec(r+1))return true;
        cur.pop();col[c]--;
      }
      return false;
    };
    return rec(0)?cur.slice():null;
  };
  const makeRegions=sol=>{
    const reg=new Array(N*N).fill(-1);
    const stars=sol.map((c,r)=>idx(r,c));
    const order=shuffle([...Array(RN).keys()]);
    for(let i=0;i<RN;i++)reg[stars[order[i]]]=i;
    const sz=new Array(RN).fill(1);
    let guard=0;
    while(guard++<500){
      if(!sz.some(x=>x<N))break;
      let bestR=-1,bs=99;
      for(let i=0;i<RN;i++){if(sz[i]>=N)continue;if(sz[i]<bs){bs=sz[i];bestR=i}}
      if(bestR<0)break;
      const fr=[];
      for(let cell=0;cell<N*N;cell++)if(reg[cell]===bestR)for(const nb of nbsOf(cell))if(reg[nb]<0)fr.push(nb);
      if(!fr.length)return null;
      const cell=fr[rand(fr.length)];
      reg[cell]=bestR;sz[bestR]++;
    }
    return (sz.every(x=>x===N)&&!reg.some(v=>v<0))?reg:null;
  };
  const solveAll=(reg,cap,fixed)=>{
    const col=new Array(N).fill(0),rc=new Array(RN).fill(0),sols=[],cur=[];
    const rec=r=>{
      if(sols.length>=cap)return;
      if(r===N){sols.push(cur.slice());return}
      const opts=fixed[r]!==undefined?[fixed[r]]:shuffle([...Array(N).keys()]);
      for(const c of opts){
        if(col[c])continue;
        if(r>0&&Math.abs(c-cur[r-1])<2)continue;
        const ra=reg[idx(r,c)];
        if(rc[ra])continue;
        col[c]++;rc[ra]++;cur.push(c);
        rec(r+1);
        cur.pop();col[c]--;rc[ra]--;
        if(sols.length>=cap)return;
      }
    };
    rec(0);
    return sols;
  };
  const tryGen=maxG=>{
    for(let t=0;t<40;t++){
      const sol=randSol();if(!sol)continue;
      const reg=makeRegions(sol);if(!reg)continue;
      const order=shuffle([...Array(N).keys()]);
      const fixed={};let g=0;
      while(g<maxG){
        if(solveAll(reg,2,fixed).length===1)return {reg,sol,fixed};
        fixed[order[g]]=sol[order[g]];g++;
      }
      if(solveAll(reg,2,fixed).length===1)return {reg,sol,fixed};
    }
    return null;
  };

  let REG=[],SOL=[],FIX={},STARS=[],phase='play',solved=0,gen_=0,msg='',taps=0,need=0,cardShown=false,cardInfo=null;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;padding:8px 6px">
      <span style="white-space:nowrap">لغز <b class="gold" style="font-size:17px" id="sbG">١</b></span>
      <span style="white-space:nowrap">حلّيت <b style="font-size:17px" id="sbS">٠</b></span>
      <span style="white-space:nowrap">نجوم <b style="font-size:17px" id="sbC">٠</b></span></div>
    <div class="panel" id="sbW" style="padding:8px;margin:8px 0"><div id="sbGrid" style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:0"></div></div>
    <div class="panel" id="sbM" style="font-size:14.5px;padding:10px;min-height:20px">—</div>
    <div class="row" style="gap:8px">
      <button class="btn alt" id="sbH" style="flex:1;width:auto;margin:0;font-size:15px;padding:12px">تلميح</button>
      <button class="btn alt" id="sbX" style="flex:1;width:auto;margin:0;font-size:15px;padding:12px">امسح</button>
      <button class="btn alt" id="sbN" style="flex:1;width:auto;margin:0;font-size:15px;padding:12px">لغز جديد</button></div>`;

  const counts=()=>{
    const row=new Array(N).fill(0),col=new Array(N).fill(0),reg=new Array(RN).fill(0);
    for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(STARS[idx(r,c)]){row[r]++;col[c]++;reg[REG[idx(r,c)]]++}
    return {row,col,reg};
  };
  const adjBad=()=>{
    const bad=new Array(N*N).fill(false);
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      if(!STARS[idx(r,c)])continue;
      for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
        if(!dr&&!dc)continue;
        const rr=r+dr,cc=c+dc;
        if(rr<0||rr>=N||cc<0||cc>=N)continue;
        if(STARS[idx(rr,cc)]){bad[idx(r,c)]=true;bad[idx(rr,cc)]=true}
      }
    }
    return bad;
  };
  const isWin=()=>{
    const {row,col,reg}=counts();
    if(row.some(v=>v!==1)||col.some(v=>v!==1)||reg.some(v=>v!==1))return false;
    return !adjBad().some(Boolean);
  };

  const showCard=()=>{
    if(cardShown)return;
    cardShown=true;
    const old=$('#sbCard',el);if(old)old.remove();
    const extra=taps-need;
    cardInfo={t:'حل صحيح!',l:'حليت اللغز في '+plL(taps)+' · أقل عدد '+plL(need),
      r:extra<=0?'لعبت زي الحل الأمثل بالظبط':'زيادة '+plL(extra)+' عن أقل عدد',
      c:solved===1?'أول لغز تحله':'حليت '+plG(solved),
      s:'حليت اللغز في '+plL(taps)};
    const d=document.createElement('div');
    d.id='sbCard';d.className='panel';
    d.style.cssText='margin:0 0 8px;text-align:center;padding:10px 8px';
    d.innerHTML='<div class="gold" style="font-size:17px;font-weight:700">'+cardInfo.t+'</div>'
      +'<div style="font-size:14px;margin-top:4px">'+cardInfo.l+'</div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+cardInfo.r+'</div>'
      +'<div style="font-size:11.5px;color:#9aa6c8;margin-top:4px">'+cardInfo.c+'</div>'
      +'<div style="display:flex;gap:8px;margin-top:9px">'
      +'<button class="btn" id="sbNw" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">العب تاني</button>'
      +'<button class="btn alt" id="sbSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">شارك نتيجتك</button>'
      +'</div>';
    el.insertBefore(d,el.firstChild);
    const nw=$('#sbNw',el);if(nw)nw.onclick=()=>{newPuz()};
    const sh=$('#sbSh',el);if(sh)sh.onclick=()=>shareResult('starbattle','لغز النجمة · '+cardInfo.s);
  };
  const build=()=>{
    const g=tryGen(3)||tryGen(5);
    if(!g){msg='حصلت مشكلة في توليد اللغز';return false}
    REG=g.reg;SOL=g.sol;FIX=g.fixed;
    STARS=new Array(N*N).fill(0);
    for(const r in FIX)STARS[idx(+r,FIX[r])]=1;
    phase='play';gen_++;msg='';taps=0;need=N-Object.keys(FIX).length;cardShown=false;const cd=$('#sbCard',el);if(cd)cd.remove();
    return true;
  };

  const gridHTML=()=>{
    const bad=adjBad(),{row,col,reg}=counts();
    let h='';
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const i=idx(r,c),me=REG[i];
      const bd=(dr,dc)=>{const rr=r+dr,cc=c+dc;if(rr<0||rr>=N||cc<0||cc>=N)return true;return REG[idx(rr,cc)]!==me};
      const bw=w=>w?'3px':'1px',bc=w=>w?'#0b0f22':'#ffffff22';
      const st=STARS[i],giv=FIX[r]===c;
      const over=row[r]>1||col[c]>1||reg[me]>1;
      const col_=bad[i]?'#ff5252':(giv?'#fff3b0':'#ffd54a');
      h+=`<button class="sbC" data-i="${i}" data-g="${giv?1:0}" style="aspect-ratio:1;padding:0;display:flex;align-items:center;justify-content:center;font-size:min(7.4vw,27px);line-height:1;border-style:solid;box-sizing:border-box;background:${RC[me%RC.length]}${over?'cc':'99'};color:${col_};border-width:${bw(bd(-1,0))} ${bw(bd(0,1))} ${bw(bd(1,0))} ${bw(bd(0,-1))};border-color:${bc(bd(-1,0))} ${bc(bd(0,1))} ${bc(bd(1,0))} ${bc(bd(0,-1))};text-shadow:0 1px 3px #00000088${giv?';box-shadow:inset 0 0 0 2px #ffd54a66':''}">${st?'★':''}</button>`;
    }
    return h;
  };

  const paint=()=>{
    $('#sbGrid').innerHTML=gridHTML();
    $$('#sbGrid .sbC').forEach(b=>b.onclick=()=>tap(+b.dataset.i));
    $('#sbG').textContent=ar(gen_);
    $('#sbS').textContent=ar(solved);
    $('#sbC').textContent=ar(STARS.reduce((a,b)=>a+b,0));
    $('#sbM').textContent=msg||'—';
  };

  const tap=i=>{
    if(phase!=='play')return false;
    const r=Math.floor(i/N);
    if(FIX[r]===i%N){msg='النجمة دي ثابتة — مش بتتشال';paint();return false}
    STARS[i]=STARS[i]?0:1;
    taps++;
    beep(STARS[i]?700:400,.05,'triangle',.05);
    const bad=adjBad().some(Boolean),{row,col,reg}=counts();
    const over=row.some(v=>v>1)||col.some(v=>v>1)||reg.some(v=>v>1);
    if(isWin()){
      phase='end';solved++;msg='';
      confetti();beep(880,.12);showCard();
    }else if(bad)msg='في نجمتين جنب بعض — لازم يكون بينهم خلية على الأقل';
    else if(over)msg='في صف أو عمود أو منطقة فيهم أكتر من نجمة';
    else msg='';
    paint();
    return true;
  };

  const hint=()=>{
    if(phase!=='play')return false;
    const want=[];
    for(let r=0;r<N;r++)if(!STARS[idx(r,SOL[r])])want.push(idx(r,SOL[r]));
    if(!want.length){msg='كل النجوم موجودة — امسح أي نجمة غلط';paint();return false}
    const p=want[rand(want.length)];
    STARS[p]=1;beep(900,.06);taps++;
    if(isWin()){phase='end';solved++;msg='';confetti();showCard()}
    else msg='حطينا نجمة من الحل';
    paint();return true;
  };

  const clear=()=>{
    if(phase==='end')return false;
    STARS=new Array(N*N).fill(0);
    for(const r in FIX)STARS[idx(+r,FIX[r])]=1;
    msg='';paint();return true;
  };
  const newPuz=()=>{build();paint();return true};

  $('#sbH').onclick=()=>hint();
  $('#sbX').onclick=()=>clear();
  $('#sbN').onclick=()=>newPuz();

  el.__sb={
    st:()=>({phase,solved,gen:gen_,msg,stars:STARS.slice(),reg:REG.slice(),sol:SOL.map((c,r)=>[c]),fix:JSON.parse(JSON.stringify(FIX)),counts:counts(),bad:adjBad().some(Boolean),win:isWin()}),
    tap:i=>tap(i),
    tapRC:(r,c)=>tap(idx(r,c)),
    tapEl:i=>{const b=$(`#sbGrid .sbC[data-i="${i}"]`);if(!b)return false;b.click();return true},
    hint:()=>hint(),
    clear:()=>clear(),
    newG:()=>newPuz(),
    nSol:cap=>solveAll(REG,cap||2,FIX).length,
    place:()=>{STARS=new Array(N*N).fill(0);for(let r=0;r<N;r++)STARS[idx(r,SOL[r])]=1;const w=isWin();paint();return w}
  };

  window.__sb=el.__sb;
  window.__sb.card=()=>cardShown?((document.getElementById('sbCard')||{}).textContent||''):'';
  window.__sb.taps=()=>taps;window.__sb.need=()=>need;
  build();paint();
});
