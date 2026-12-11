/* ===== لوحة الرحلات ===== */
add('airport','لوحة الرحلات','✈️','ألعاب معلومات','اقرا لوحة الرحلات: رقم الرحلة، الوجهة، الميعاد، البوابة، والحالة — وبعدين جاوب على السؤال',el=>{
  const CITIES=['دبي','الرياض','جدة','إسطنبول','لندن','باريس','أسوان','الأقصر','شرم الشيخ','الغردقة','الكويت','الدوحة','عمّان','بيروت','تونس','المغرب'];
  const AIR=['MS','EK','SV','TK','BA','AF','QR','KU'];
  const STATUS=[{k:'ontime',t:'في الميعاد'},{k:'delayed',t:'متأخرة'},{k:'cancel',t:'ملغية'},{k:'boarding',t:'صاعدة الآن'}];
  const GATES=['A1','A2','A3','A4','A5','B1','B2','B3','B4'];
  const NQ=10;
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  const rnd=n=>(Math.random()*n)|0;
  const shuf=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=rnd(i+1);const t=b[i];b[i]=b[j];b[j]=t}return b};
  const pad=n=>(n<10?'0':'')+n;

  const makeBoard=()=>{
    const cities=shuf(CITIES).slice(0,5);
    const gates=shuf(GATES).slice(0,5);
    const times=shuf([6,7,8,9,11,13,15,17,19,21]).slice(0,5).map(h=>pad(h)+':'+pad(rnd(12)*5)).sort();
    const mixed=shuf(['ontime','ontime','ontime','delayed','cancel']);
    return cities.map((c,i)=>({no:AIR[rnd(AIR.length)]+(100+rnd(900)),city:c,gate:gates[i],time:times[i],st:mixed[i]}));
  };
  const stName=k=>{const s=STATUS.find(x=>x.k===k);return s?s.t:k};
  const shuffledOptions=(all,correct)=>{
    const others=shuf(all.filter(x=>x!==correct)).slice(0,2);
    return shuf([correct].concat(others)).map(v=>({v:v,t:v}));
  };
  const makeQ=(b)=>{
    const type=rnd(6);
    if(type===0){
      const f=b[rnd(b.length)];
      return {text:'الرحلة اللي رايحة '+f.city+' على أي بوابة؟',opts:shuffledOptions(b.map(x=>x.gate),f.gate),ans:f.gate};
    }
    if(type===1){
      const f=b[rnd(b.length)];
      return {text:'الرحلة '+f.no+' رايحة فين؟',opts:shuffledOptions(b.map(x=>x.city),f.city),ans:f.city};
    }
    if(type===2){
      const f=b.find(x=>x.st==='delayed');
      return {text:'أنهي رحلة متأخرة؟',opts:shuffledOptions(b.map(x=>x.no),f.no),ans:f.no};
    }
    if(type===3){
      const f=b[rnd(b.length)];
      return {text:'الرحلة اللي على بوابة '+f.gate+' ميعادها كام؟',opts:shuffledOptions(b.map(x=>x.time),f.time),ans:f.time};
    }
    if(type===4){
      const on=b.filter(x=>x.st==='ontime');
      const f=on[rnd(on.length)];
      return {text:'أنهي رحلة لسه في الميعاد؟',opts:shuffledOptions(b.map(x=>x.no),f.no),ans:f.no};
    }
    const f=b[rnd(b.length)];
    return {text:'حالة الرحلة '+f.no+' إيه؟',opts:shuffledOptions(STATUS.map(x=>x.t),stName(f.st)),ans:stName(f.st)};
  };

  const readBest=()=>{const v=store.get('air_best',null);return (typeof v==='number'&&v>0)?v:null};
  let qi=0,score=0,done=false,lock=false,msg='',cur=null,best=null,prevBest=0,tok=0;
  const verdict=()=>score>=NQ?'كابتن المطار':(score>=7?'مش وحش':'محتاج تدريب');
  const recLine=()=>{
    if(score>0&&(prevBest===0||score>prevBest))return 'أحسن نتيجة ليك: '+score+' من '+NQ;
    if(prevBest>0)return 'أحسن نتيجة قبل كده: '+prevBest+' من '+NQ;
    return 'لسه مفيش نتيجة مسجلة';
  };
  const shareLine=()=>'جاوبت '+score+' من '+NQ+' صح في لوحة الرحلات';
  const bestTxt=()=>{const b=readBest();return b?b+' من '+NQ:'—'};

  el.innerHTML=`<div id="apEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div style="font-size:18px;font-weight:800;color:#ffd54a">خلصت الأسئلة</div>
      <div id="apV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="apSc" style="font-size:15px;margin-top:6px"></div>
      <div id="apRec" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="apAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">جولة جديدة</button>
        <button id="apSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div id="apPlay" style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:4px 0">
      <div class="panel" style="display:flex;gap:12px;font-size:13px;padding:7px 12px;white-space:nowrap">
        <span>سؤال <b class="gold" style="font-size:16px" id="apL">1</b> من ${NQ}</span>
        <span>صح <b style="font-size:16px" id="apS">0</b></span>
        <span>أحسن <b style="font-size:16px" id="apBs">—</b></span></div>
      <div id="apB"></div>
      <div class="panel" id="apQ" style="font-size:13.5px;font-weight:800;padding:9px 12px;width:min(94vw,352px);box-sizing:border-box;text-align:center"></div>
      <div id="apO" style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;width:min(94vw,352px)"></div>
      <div class="panel" id="apM" style="font-size:12.5px;padding:8px;min-height:34px;display:flex;align-items:center;justify-content:center;width:min(94vw,352px);box-sizing:border-box">بص على اللوحة وجاوب</div>
    </div>`;
  const card=$('#apEnd',el),cV=$('#apV',el),cS=$('#apSc',el),cR=$('#apRec',el),agB=$('#apAg',el),shB=$('#apSh',el);
  const playEl=$('#apPlay',el);
  const q=id=>el.querySelector('#'+id);
  if(typeof shareResult!=='function')shB.style.display='none';
  agB.onclick=()=>{reset()};
  shB.onclick=()=>{try{shareResult('airport',shareLine())}catch(e){}};

  const boardHTML=(b)=>{
    let h='<div style="width:min(94vw,352px);box-sizing:border-box;display:flex;flex-direction:column;gap:4px">';
    h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;font-size:10.5px;opacity:.65;padding:0 8px"><span>الرحلة / الوجهة</span><span style="text-align:left">الميعاد · البوابة · الحالة</span></div>';
    b.forEach(f=>{
      const col=f.st==='cancel'?'#ff8a80':(f.st==='delayed'?'#ffd54a':'#fff');
      h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;align-items:center;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.14);border-radius:10px;padding:7px 9px">'+
        '<div style="font-size:11.5px;line-height:1.45;text-align:right"><b style="color:'+col+'">'+f.no+'</b><br><span style="opacity:.85">'+f.city+'</span></div>'+
        '<div style="font-size:11.5px;line-height:1.45;text-align:left"><b>'+f.time+'</b> · '+f.gate+'<br><span style="color:'+col+';opacity:.9">'+stName(f.st)+'</span></div></div>';
    });
    return h+'</div>';
  };

  const paint=()=>{
    if(!cur)return;
    q('apB').innerHTML=boardHTML(cur.board);
    q('apQ').textContent=cur.text;
    q('apO').innerHTML=cur.opts.map(o=>'<div class="btn" data-a="'+o.v+'" style="font-size:13px;padding:10px 8px;flex:1 1 45%;max-width:48%;text-align:center;white-space:nowrap;overflow:hidden">'+o.t+'</div>').join('');
    $$('[data-a]',el).forEach(x=>{x.onclick=()=>answer(x.dataset.a)});
    q('apL').textContent=Math.min(qi+1,NQ);
    q('apS').textContent=score;
    q('apBs').textContent=bestTxt();
    q('apM').textContent=msg||'بص على اللوحة وجاوب';
  };

  const showCard=()=>{
    cV.textContent=verdict();
    cS.textContent='جاوبت '+score+' من '+NQ+' صح';
    cR.textContent=recLine();
    q('apBs').textContent=bestTxt();
    card.style.display='block';
    playEl.style.display='none';
  };

  const finish=()=>{
    done=true;
    if(score>0&&(prevBest===0||score>prevBest)){best=score;store.set('air_best',best)}
    if(score>=8){beep(880,.16,'sine',.1);confetti()}else{beep(420,.14,'sine',.06)}
    showCard();
    return true;
  };

  const newBoard=()=>{
    const b=makeBoard();
    cur={board:b,...makeQ(b)};
    msg='';lock=false;
  };

  const next=()=>{
    if(done)return false;
    qi++;
    if(qi>=NQ){finish();return true}
    newBoard();paint();return true;
  };

  const answer=v=>{
    if(lock||done||!cur)return false;
    if(!cur.opts.some(o=>o.v===v))return false;
    lock=true;
    if(v===cur.ans){
      score++;msg='صح';beep(880,.1,'sine',.07);paint();
      const t=++tok;
      later(800,()=>{if(tok===t&&!done)next()});
      return true;
    }
    buzz(60);beep(200,.14,'square',.05);
    msg='لأ — الصح: '+cur.ans;
    paint();
    const t=++tok;
    later(1500,()=>{if(tok===t&&!done)next()});
    return false;
  };

  const reset=()=>{
    qi=0;score=0;done=false;lock=false;msg='';tok++;
    prevBest=readBest()||0;
    best=prevBest||null;
    card.style.display='none';playEl.style.display='block';
    newBoard();paint();
    return true;
  };

  window.__air=()=>({
    qi:qi,score:score,best:best,prevBest:prevBest,done:done,lock:lock,
    ans:cur?cur.ans:'',opts:cur?cur.opts.map(o=>o.v):[],text:cur?cur.text:'',
    board:cur?cur.board.map(x=>({...x})):[],nq:NQ,
    verdict:verdict(),recLine:recLine(),shareLine:shareLine(),bestTxt:bestTxt(),
    cardText:card.textContent.replace(/\s+/g,' ').trim(),
    cardFirst:!!(el.firstElementChild&&el.firstElementChild.id==='apEnd'),
    card:card.style.display!=='none',
    playShown:playEl.style.display!=='none',
    hasShare:typeof shareResult==='function',
    hud:()=>({q:q('apL').textContent,s:q('apS').textContent,b:q('apBs').textContent}),
    answer:v=>answer(v),right:()=>cur?answer(cur.ans):false,
    wrong:()=>{const o=cur?cur.opts.find(x=>x.v!==cur.ans):null;return o?answer(o.v):false},
    next:()=>next(),reset:()=>reset(),finish:()=>finish(),paint:()=>paint(),
    setScore:v=>{score=v;return true},setQi:v=>{qi=v;return true},setDone:v=>{done=v;return true},setLock:v=>{lock=v;return true},
    again:()=>reset(),
    share:()=>{try{shareResult('airport',shareLine())}catch(e){return false}return true},
    againBtn:agB,shareBtn:shB,cardEl:card
  });

  reset();
});
