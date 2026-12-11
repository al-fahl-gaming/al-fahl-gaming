/* ===== لعبة اوصل للهدف ===== */
add('nums','أرقام وعمليات','🪙','ألعاب ذكاء','6 أرقام ورقم هدف: اختار رقم، بعدين العملية، بعدين رقم تاني — والناتج بياخد مكانهم. وصّل لرقم الهدف بالظبط قبل ما الوقت يخلص',el=>{
  const OPS=['+','-','×','÷'];
  const POOL=[1,2,3,4,5,6,7,8,9,10,25,50,75,100];
  const NR=3,LIMIT=90;
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  const R=n=>Math.floor(Math.random()*n);
  let nums=[],target=0,round=0,phase='play',sel=-1,op=null,left=LIMIT,msg='',won=0,hist=[];
  let best=store.get('numBest',null);
  if(best===0)best=null;
  let prevBest=(best===null?0:best);

  const verdict=()=>won>=NR?'حاسب شاطر':(won>=2?'مش وحش':'محتاج تدريب');
  const recLine=()=>{if(won>prevBest&&won>0)return 'أحسن نتيجة ليك: '+won+' من '+NR;if(prevBest>0)return 'أحسن نتيجة قبل كده: '+prevBest+' من '+NR;return 'لسه مفيش نتيجة مسجلة'};
  const shareLine=()=>'وصلت للهدف '+won+' من '+NR+' في أرقام وعمليات؟';
  const bestTxt=()=>best>0?best+' من '+NR:'—';

  el.innerHTML=`<div id="nmEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div style="font-size:18px;font-weight:800;color:#ffd54a">خلصت اللعبة</div>
      <div id="nmV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="nmL" style="font-size:15px;margin-top:6px"></div>
      <div id="nmRec" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="nmAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">جولة جديدة</button>
        <button id="nmSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div id="nmPlay">
      <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
        <span style="white-space:nowrap">الهدف <b class="gold" id="nmT" style="font-size:20px">0</b></span>
        <span style="white-space:nowrap">جولة <b id="nmR" style="font-size:18px">1/3</b></span>
        <span style="white-space:nowrap">الوقت <b id="nmC" style="font-size:18px">90</b></span></div>
      <div class="panel" style="padding:8px 10px"><div style="height:12px;border-radius:8px;background:#ffffff22;overflow:hidden">
        <div id="nmBar" style="height:100%;width:100%;background:linear-gradient(90deg,#ffb347,#ff7b00)"></div></div></div>
      <div id="nmN" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:400px;margin:10px auto 0"></div>
      <div class="row" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:400px;margin:10px auto 0" id="nmO"></div>
      <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="nmM">اختار رقم وبعدها العملية</div>
      <div class="row" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:400px;margin:8px auto 0">
        <button class="btn alt" id="nmU" style="font-size:15px;padding:12px">تراجع</button>
        <button class="btn alt" id="nmNext" style="font-size:15px;padding:12px;display:none">الجولة اللي بعدها</button></div>
      <div class="panel" style="text-align:center;font-size:12px;margin-top:6px;opacity:.8">أحسن نتيجة: <b id="nmBest">—</b></div>
    </div>`;
  const card=$('#nmEnd',el),cV=$('#nmV',el),cL=$('#nmL',el),cR=$('#nmRec',el),agB=$('#nmAg',el),shB=$('#nmSh',el);
  const playEl=$('#nmPlay',el);
  const q=id=>el.querySelector('#'+id);
  if(typeof shareResult!=='function')shB.style.display='none';
  agB.onclick=()=>{reset()};
  shB.onclick=()=>{try{shareResult('nums',shareLine())}catch(e){}};

  const apply=(x,y,o)=>{
    if(o==='+')return x+y;
    if(o==='-')return (x-y>0)?(x-y):null;
    if(o==='×')return (x*y<=9999)?(x*y):null;
    if(o==='÷')return (y>0&&x%y===0&&x/y>=1)?(x/y):null;
    return null;
  };

  const genTarget=arr=>{
    for(let g=0;g<40;g++){
      let b=arr.slice();
      let bad=false;
      while(b.length>1){
        let done=false;
        for(let t=0;t<40&&!done;t++){
          const i=R(b.length),j=R(b.length);
          if(i===j)continue;
          const o=OPS[R(4)];
          const r=apply(b[i],b[j],o);
          if(r===null)continue;
          b[i]=r;b.splice(j,1);done=true;
        }
        if(!done){bad=true;break}
      }
      if(!bad&&b.length===1&&b[0]>10&&b[0]<=999)return b[0];
    }
    return 42;
  };

  const newRound=()=>{
    nums=[];
    for(let i=0;i<6;i++)nums.push(POOL[R(POOL.length)]);
    target=genTarget(nums.slice());
    let guard=0;
    while(nums.indexOf(target)>=0&&guard++<20)target=genTarget(nums.slice());
    sel=-1;op=null;phase='play';left=LIMIT;hist=[];
    msg='اختار رقم وبعدها العملية';
    render();
  };

  const showCard=()=>{
    cV.textContent=verdict();
    cL.textContent='وصلت للهدف '+won+' من '+NR;
    cR.textContent=recLine();
    const bb=q('nmBest');if(bb)bb.textContent=bestTxt();
    card.style.display='block';
    playEl.style.display='none';
  };

  const render=()=>{
    q('nmT').textContent=target;
    q('nmR').textContent=Math.min(round+1,NR)+'/'+NR;
    q('nmC').textContent=Math.max(0,Math.ceil(left));
    q('nmM').textContent=msg;
    const bb=q('nmBest');if(bb)bb.textContent=bestTxt();
    q('nmBar').style.width=(Math.max(left,0)/LIMIT*100).toFixed(1)+'%';
    q('nmN').innerHTML=nums.map((v,i)=>{
      if(v===null)return '<div style="height:56px"></div>';
      const on=(i===sel);
      const hit=(v===target);
      const bg=hit?'#1f8a52':(on?'#7a4bff':'');
      return '<button class="btn'+(bg?'':' alt')+'" data-n="'+i+'" '+(phase==='play'?'':'disabled')+' style="height:56px;font-size:19px;font-weight:bold;background:'+(bg||'')+'">'+v+'</button>';
    }).join('');
    q('nmO').innerHTML=OPS.map(o=>'<button class="btn alt" data-o="'+o+'" '+(phase==='play'?'':'disabled')+' style="font-size:20px;padding:12px 4px;background:'+(op===o?'#7a4bff':'')+'">'+o+'</button>').join('');
    q('nmU').style.opacity=(hist.length&&phase==='play')?'1':'.45';
    q('nmU').disabled=!(hist.length&&phase==='play');
    q('nmNext').style.display=(phase==='over')?'block':'none';
    q('nmNext').textContent=(round>=NR-1)?'شوف النتيجة':'الجولة اللي بعدها';
    q('nmU').style.gridColumn=(phase==='over')?'auto':'1/-1';
  };

  const checkWin=()=>{
    if(nums.some(v=>v===target)){
      won++;phase='over';msg='وصلت للهدف! '+target;
      render();return true;
    }
    const alive=nums.filter(v=>v!==null);
    if(alive.length<=1){phase='over';msg='مقدرتش توصل للهدف — كان '+target;render();return true}
    return false;
  };

  const tapNum=i=>{
    if(phase!=='play'||i<0||i>=nums.length||nums[i]===null)return false;
    if(sel<0){sel=i;msg='اختار العملية ('+nums[i]+')';render();return true}
    if(sel===i){sel=-1;op=null;msg='لاغي — اختار رقم تاني';render();return true}
    if(!op){sel=i;msg='اختار العملية ('+nums[i]+')';render();return true}
    const r=apply(nums[sel],nums[i],op);
    if(r===null){msg='العملية دي مش بتنفع — جرّب غيرها';op=null;render();return false}
    hist.push({nums:nums.slice(),sel:sel,op:op});
    const a=sel;
    nums[a]=r;nums[i]=null;sel=-1;op=null;
    nums=nums.filter(v=>v!==null);
    msg=r+' — كمل';
    render();
    checkWin();
    return true;
  };

  const tapOp=o=>{
    if(phase!=='play'||sel<0)return false;
    op=o;msg='اختار الرقم التاني';render();return true;
  };

  const undo=()=>{
    if(phase!=='play'||!hist.length)return false;
    const h=hist.pop();
    nums=h.nums;sel=h.sel;op=h.op;msg='رجعت خطوة';
    render();return true;
  };

  const next=()=>{
    if(phase==='end'){reset();return true}
    if(phase!=='over')return false;
    round++;
    if(round>=NR){
      phase='end';msg='خلصت — '+won+' من '+NR;
      if(won>prevBest&&won>0){best=won;store.set('numBest',best)}
      showCard();
      return true;
    }
    newRound();return true;
  };

  const reset=()=>{
    round=0;won=0;msg='اختار رقم وبعدها العملية';
    prevBest=store.get('numBest',null);
    if(prevBest===0||prevBest===null)prevBest=0;
    best=(prevBest>0?prevBest:null);
    card.style.display='none';playEl.style.display='block';
    newRound();
    return true;
  };

  const tick=ms=>{
    if(phase!=='play')return false;
    left-=ms/1000;
    if(left<=0){left=0;phase='over';msg='الوقت خلص — كان الهدف '+target;render();return true}
    q('nmC').textContent=Math.max(0,Math.ceil(left));
    q('nmBar').style.width=(Math.max(left,0)/LIMIT*100).toFixed(1)+'%';
    return false;
  };

  q('nmN').onclick=e=>{const b=e.target.closest?e.target.closest('[data-n]'):null;if(b)tapNum(+b.getAttribute('data-n'))};
  q('nmO').onclick=e=>{const b=e.target.closest?e.target.closest('[data-o]'):null;if(b)tapOp(b.getAttribute('data-o'))};
  q('nmU').onclick=()=>undo();
  q('nmNext').onclick=()=>next();
  every(1000,()=>tick(1000));

  window.__nums=()=>({
    nums:nums.slice(),target:target,round:round,phase:phase,sel:sel,op:op,left:left,msg:msg,won:won,hist:hist.length,
    best:best,prevBest:prevBest,rounds:NR,
    verdict:verdict(),recLine:recLine(),shareLine:shareLine(),bestTxt:bestTxt(),
    cardText:card.textContent.replace(/\s+/g,' ').trim(),
    cardFirst:!!(el.firstElementChild&&el.firstElementChild.id==='nmEnd'),
    card:card.style.display!=='none',
    playShown:playEl.style.display!=='none',
    hasShare:typeof shareResult==='function',
    hud:()=>({t:q('nmT').textContent,r:q('nmR').textContent,c:q('nmC').textContent,b:q('nmBest').textContent}),
    tapNum:i=>tapNum(i),tapOp:o=>tapOp(o),undo:()=>undo(),next:()=>next(),reset:()=>reset(),tick:ms=>tick(ms),
    setWon:v=>{won=v;return true},
    setRound:v=>{round=v;return true},
    setPhase:p=>{phase=p;return true},
    load:(arr,t)=>{nums=arr.slice();target=t;phase='play';sel=-1;op=null;hist=[];msg='تحميل تجربة';render();return true},
    again:()=>reset(),
    share:()=>{try{shareResult('nums',shareLine())}catch(e){return false}return true},
    againBtn:agB,shareBtn:shB,cardEl:card
  });

  reset();
});
