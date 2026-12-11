/* ===== لعبة الأضواء ===== */
add('akari','الأضواء','💡','ألعاب ذكاء','حط لمبات في الشبكة بحيث كل مربع فاضي يبقى منوّر، ومن غير ما لمبتين يشوفوا بعض في نفس الصف أو العمود. الحيطة السودة بتحجب النور. ٣ ألغاز',el=>{
  const N=5,ROUNDS=3,NWALL=5;
  const R=n=>Math.floor(Math.random()*n);
  let walls=[],bulbs=[],sol=[],round=0,phase='play',msg='',done=0,helped=0,hinted=false;
  let best=store.get('akBest',0)||0,prevBest=best,rec=false;
  const q=id=>document.getElementById(id);
  const idx=(r,c)=>r*N+c;

  const blockedBetween=(w,a,b)=>{
    if(a===b)return true;
    const ar=Math.floor(a/N),ac=a%N,br=Math.floor(b/N),bc=b%N;
    if(ar===br){const lo=Math.min(ac,bc),hi=Math.max(ac,bc);for(let c=lo+1;c<hi;c++)if(w[idx(ar,c)])return true;return false}
    if(ac===bc){const lo=Math.min(ar,br),hi=Math.max(ar,br);for(let r=lo+1;r<hi;r++)if(w[idx(r,ac)])return true;return false}
    return true;
  };

  const litMapFrom=(w,b)=>{
    const lit=Array.from({length:N*N},()=>false);
    b.forEach((on,i)=>{
      if(!on)return;
      lit[i]=true;
      const r0=Math.floor(i/N),c0=i%N;
      for(let c=c0+1;c<N;c++){const j=idx(r0,c);if(w[j])break;lit[j]=true}
      for(let c=c0-1;c>=0;c--){const j=idx(r0,c);if(w[j])break;lit[j]=true}
      for(let r=r0+1;r<N;r++){const j=idx(r,c0);if(w[j])break;lit[j]=true}
      for(let r=r0-1;r>=0;r--){const j=idx(r,c0);if(w[j])break;lit[j]=true}
    });
    return lit;
  };
  const litMap=()=>litMapFrom(walls,bulbs);

  const conflicts=()=>{
    const bs=[];bulbs.forEach((on,i)=>{if(on)bs.push(i)});
    for(let a=0;a<bs.length;a++)for(let b=a+1;b<bs.length;b++)if(!blockedBetween(walls,bs[a],bs[b]))return true;
    return false;
  };

  const isWin=()=>{
    if(conflicts())return false;
    const lit=litMap();
    for(let i=0;i<N*N;i++)if(!walls[i]&&!lit[i])return false;
    return true;
  };

  const gen=()=>{
    for(let attempt=0;attempt<300;attempt++){
      const w=Array.from({length:N*N},()=>false);
      let placed=0,guard=0;
      while(placed<NWALL&&guard++<200){const i=R(N*N);if(!w[i]){w[i]=true;placed++}}
      const bs=Array.from({length:N*N},()=>false);
      const order=Array.from({length:N*N},(_,i)=>i).sort(()=>Math.random()-.5);
      for(const i of order){
        if(w[i])continue;
        let bad=false;
        for(let j=0;j<N*N;j++)if(bs[j]&&!blockedBetween(w,i,j)){bad=true;break}
        if(bad)continue;
        bs[i]=true;
        const lit=litMapFrom(w,bs);
        let all=true;
        for(let k=0;k<N*N;k++)if(!w[k]&&!lit[k]){all=false;break}
        if(all)break;
      }
      const lit=litMapFrom(w,bs);
      let all=true;
      for(let k=0;k<N*N;k++)if(!w[k]&&!lit[k]){all=false;break}
      if(all&&bs.some(v=>v)){
        walls=w;sol=bs.slice();bulbs=Array.from({length:N*N},()=>false);
        hinted=false;phase='play';msg='دوس على المربع تحط لمبة أو تشيلها';render();return;
      }
    }
    walls=Array.from({length:N*N},()=>false);walls[7]=true;
    sol=Array.from({length:N*N},()=>false);bulbs=Array.from({length:N*N},()=>false);
    hinted=false;phase='play';msg='دوس على المربع تحط لمبة أو تشيلها';render();
  };

  const recLine=()=>rec?'أحسن رقم ليك':(prevBest>0?'أحسن رقم قبل كده: '+prevBest:'لسه مفيش رقم مسجل');
  const shareLine=()=>'الأضواء: نورت '+done+' من '+ROUNDS+' لغز في الفحل جيمنج';
  const hideCard=()=>{const c=$('#akEnd',el);if(c){c.style.display='none';c.innerHTML=''}};
  const showCard=()=>{
    const c=$('#akEnd',el);
    if(!c)return;
    c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
      '<div class="big '+(done>=ROUNDS?'good':'')+'">'+(done>=ROUNDS?'نوّرت كل الألغاز':'خلصت الألغاز')+'</div>'+
      '<div class="big gold" style="margin-top:2px">نورت '+done+' من '+ROUNDS+'</div>'+
      (helped>0?'<div class="muted" style="margin-top:4px">ألغاز اتحلت بمساعدة: '+helped+' — مش محسوبة</div>':'')+
      '<div style="margin-top:4px;font-size:13px">'+recLine()+'</div>'+
      '<div class="row" style="gap:8px;margin-top:10px">'+
        '<button class="btn" id="akAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
        '<button class="btn alt" id="akSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
      '</div></div>';
    c.style.display='';
    const a=$('#akAg',el);if(a)a.onclick=()=>reset();
    const s=$('#akSh',el);if(s)s.onclick=()=>shareResult('akari',shareLine());
    try{window.scrollTo(0,0)}catch(x){}
  };

  const render=()=>{
    q('akR').textContent='لغز '+Math.min(round+1,ROUNDS)+' من '+ROUNDS;
    q('akS').textContent=done;
    q('akM').textContent=msg;
    q('akBest').textContent=(best>0)?best:'—';
    const lit=litMap();
    let html='';
    for(let i=0;i<N*N;i++){
      if(walls[i]){html+='<div style="height:54px;border-radius:10px;background:#08080f;border:1px solid #3d3d58;box-shadow:inset 0 0 0 3px #15151f"></div>';continue}
      const b=bulbs[i],l=lit[i];
      const bg=b?'#ffd166':(l?'#6b5620':'#1a1a2b');
      const dot=b?'<span style="display:inline-block;width:20px;height:20px;border-radius:50%;background:#fff8e1;box-shadow:0 0 12px #ffd166"></span>':(l?'<span style="opacity:.55">•</span>':'');
      html+='<button class="btn" data-i="'+i+'" style="height:54px;padding:0;background:'+bg+';display:flex;align-items:center;justify-content:center">'+dot+'</button>';
    }
    q('akG').innerHTML=html;
    const nx=q('akNext');
    nx.style.display=(phase==='over')?'block':'none';
    nx.textContent=(round>=ROUNDS-1)?'شوف النتيجة':'اللغز اللي بعده';
    const hb=q('akHint');
    if(hb){hb.disabled=(phase!=='play');hb.style.display=(phase==='play')?'':'none'}
  };

  const finish=()=>{
    if(hinted){
      helped++;
      msg='حل بمساعدة — اللغز ده مش بيتحسب';
    } else {
      done++;
      msg='نوّرت الشبكة كلها!';
    }
    phase='over';
    render();
  };

  const tap=i=>{
    if(phase!=='play'||i<0||i>=N*N||walls[i])return false;
    bulbs[i]=!bulbs[i];
    if(conflicts())msg='فيه لمبتين شايفين بعض — شيل واحدة';
    else if(isWin()){finish();return true}
    else {const lit=litMap();let miss=0;for(let k=0;k<N*N;k++)if(!walls[k]&&!lit[k])miss++;msg=miss?(miss+' مربع لسه ضلمة'):'كل المربعات منورة — بس شوف اللمبات';}
    render();return true;
  };

  const hint=()=>{
    if(phase!=='play')return false;
    for(let i=0;i<N*N;i++){
      if(bulbs[i]&&!sol[i]){
        bulbs[i]=false;hinted=true;
        msg='شيلنا لمبة غلط — اللغز ده مش بيتحسب في النتيجة';
        render();return true;
      }
    }
    let put=false;
    for(let i=0;i<N*N;i++){if(sol[i]&&!bulbs[i]){bulbs[i]=true;put=true;break}}
    if(!put)return false;
    hinted=true;
    if(isWin()){finish();return true}
    msg='حطينا لمبة صح — اللغز ده مش بيتحسب في النتيجة';
    render();return true;
  };

  const endRun=()=>{
    phase='end';rec=false;
    if(done>prevBest&&done>0){rec=true;best=done;try{store.set('akBest',done)}catch(e){}}
    msg='خلصت — نورت '+done+' من '+ROUNDS;
    const hl=$('#akM',el);if(hl)hl.style.display='none';
    render();
    showCard();
  };

  const next=()=>{
    if(phase==='end'){reset();return true}
    if(phase!=='over')return false;
    round++;
    if(round>=ROUNDS){endRun();return true}
    gen();return true;
  };
  function reset(){
    round=0;done=0;helped=0;hinted=false;phase='play';rec=false;
    prevBest=store.get('akBest',0)||0;best=prevBest;
    hideCard();
    const hl=$('#akM',el);if(hl)hl.style.display='';
    msg='دوس على المربع تحط لمبة أو تشيلها';
    gen();
  }

  el.innerHTML=`<div id="akEnd" style="display:none"></div>
  <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">نورت <b class="gold" id="akS" style="font-size:18px">0</b></span>
    <span style="white-space:nowrap"><b id="akR" style="font-size:14px">لغز 1 من 3</b></span>
    <span style="white-space:nowrap">أحسن رقم <b id="akBest" style="font-size:18px">—</b></span></div>
  <div class="panel" style="padding:8px"><div id="akG" style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;max-width:330px;margin:0 auto"></div></div>
  <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="akM">—</div>
  <div class="row" style="display:grid;grid-template-columns:1fr;gap:8px;max-width:330px;margin:8px auto 0">
    <button class="btn alt" id="akNext" style="font-size:16px;padding:13px;display:none">اللغز اللي بعده</button>
    <button class="btn alt" id="akHint" style="font-size:14px;padding:11px">شوف لمبة صح (اللغز مش هيتحسب)</button></div>`;

  q('akG').onclick=e=>{const b=e.target.closest?e.target.closest('[data-i]'):null;if(b)tap(+b.getAttribute('data-i'))};
  q('akNext').onclick=()=>next();
  q('akHint').onclick=()=>hint();

  window.__ak=()=>({st:()=>({walls:walls.slice(),bulbs:bulbs.slice(),sol:sol.slice(),lit:litMap(),round,phase,msg,done,helped,hinted,best,prevBest,rec,conf:conflicts()}),
    tap:i=>tap(i),hint:()=>hint(),next:()=>next(),reset:()=>reset(),draw:()=>render(),
    recLine,shareLine,
    card:()=>{const c=$('#akEnd',el);return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#akEnd',el);return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='akEnd',
    hasShare:()=>!!$('#akSh',el),
    share:()=>{const b=$('#akSh',el);if(b){b.click();return true}return false},
    again:()=>{const b=$('#akAg',el);if(b){b.click();return true}return false},
    nextBtn:()=>$('#akNext',el),
    hintBtn:()=>$('#akHint',el),
    cells:()=>Array.from(el.querySelectorAll('[data-i]')),
    clickCell:i=>{const c=el.querySelector('[data-i="'+i+'"]');if(c){c.click();return true}return false},
    hud:()=>({s:$('#akS',el)?$('#akS',el).textContent:'',r:$('#akR',el)?$('#akR',el).textContent:'',b:$('#akBest',el)?$('#akBest',el).textContent:''}),
    msgEl:()=>$('#akM',el),
    msgShown:()=>{const d=$('#akM',el);return !!d&&d.style.display!=='none'}});

  reset();
});
