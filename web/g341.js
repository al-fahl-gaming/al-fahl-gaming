/* ===== لمح البصر ===== */
add('glance','لمح البصر','👀','ألعاب ذكاء','شبكة ٤×٤ فيها إيموجي بتظهرلك ثانية ونص وبعدين تختفي، وبنسألك سؤال عنها: كان فيها كام واحد من النوع ده؟ أو أنهي واحد كان موجود؟ ١٠ أسئلة ورا بعض',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const ITEMS=[['🍌','موز'],['🍎','تفاحة'],['🚗','عربية'],['⭐','نجمة'],['🐟','سمكة'],['🎈','بالون'],['🌵','صبار'],['🍩','دونات'],['🐸','ضفدع'],['🔑','مفتاح'],['🍕','بيتزا'],['⚽','كورة']];
  const SHOWMS=1600,ROUNDS=10;
  let grid=[],q=null,score=0,qi=0,best=store.get('glBest',0)||0,phase='show',picked=-1,msg='',timer=null;
  let best0=best,showLeft=1,advT=null,frozen=false;

  const newQ=()=>{
    const pool=shuffle(ITEMS.map((x,i)=>i)).slice(0,3);
    let cells=[];
    pool.forEach(ix=>{const n=1+rand(5);for(let k=0;k<n;k++)cells.push(ix)});
    while(cells.length<16)cells.push(pool[rand(3)]);
    grid=shuffle(cells.slice(0,16));
    if(rand(2)===0){
      const item=pool[rand(3)];
      const truth=grid.filter(x=>x===item).length;
      const opts=[truth];let guard=0;
      while(opts.length<4&&guard++<80){const v=rand(8);if(opts.indexOf(v)<0)opts.push(v)}
      while(opts.length<4)opts.push(9+opts.length);
      q={type:'count',item,truth,opts:shuffle(opts),ans:truth};
    }else{
      const present=pool[rand(3)];
      const absent=shuffle(ITEMS.map((x,i)=>i).filter(i=>grid.indexOf(i)<0)).slice(0,3);
      q={type:'which',item:present,truth:1,opts:shuffle([present].concat(absent)),ans:present};
    }
    phase='show';picked=-1;msg='';showLeft=1;
    paint();
    if(timer)timer();
    timer=later(SHOWMS,()=>{phase='ask';paint()});
  };

  const paint=()=>{
    $('#glS').textContent=ar(score);
    $('#glQ').textContent=ar(Math.min(qi+1,ROUNDS))+' من '+ar(ROUNDS);
    $('#glB').textContent=best?ar(best):'—';
    if(phase==='show'){
      $('#glG').innerHTML=grid.map(ix=>`<div style="aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:25px;background:#2a2350;border-radius:9px;line-height:1.05"><span>${ITEMS[ix][0]}</span><span style="font-size:8.5px;color:#cdbff5;margin-top:2px">${ITEMS[ix][1]}</span></div>`).join('');
      $('#glQn').textContent='بص كويس…';
      $('#glO').innerHTML='';
      $('#glMsg').textContent='احفظ الشبكة';
      const tb=$('#glT');if(tb){tb.style.width='100%';tb.style.background='#6ee7a8'}
    }else if(phase==='ask'){
      $('#glG').innerHTML=`<div style="grid-column:1/-1;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:96px;font-size:38px">❓</div>`;
      const tb2=$('#glT');if(tb2)tb2.style.width='0%';
      $('#glQn').textContent=q.type==='count'?('كان فيها كام '+ITEMS[q.item][1]+'؟'):'أنهي واحد من دول كان موجود في الشبكة؟';
      $('#glO').innerHTML=q.opts.map((o,i)=>{
        let bg='#2a2350';
        if(picked>=0){if(o===q.ans)bg='#1f8f4a';else if(i===picked)bg='#a33'}
        const inner=q.type==='count'?`<span style="font-size:19px">${ar(o)}</span>`:`<span style="font-size:22px;line-height:1">${ITEMS[o][0]}</span><span style="font-size:12px;display:block;margin-top:2px">${ITEMS[o][1]}</span>`;
        return `<button class="glb" data-i="${i}" style="background:${bg};border:0;color:#fff;border-radius:9px;padding:10px 0;font-weight:800;font-family:inherit;cursor:pointer">${inner}</button>`;
      }).join('');
      $$('#glO .glb').forEach(b=>b.onclick=()=>answer(+b.dataset.i));
      if(picked<0)$('#glMsg').textContent='اختار الإجابة';
    }else{
      $('#glG').innerHTML='';
      $('#glQn').textContent='';
      $('#glO').innerHTML='';
      const tb3=$('#glT');if(tb3)tb3.style.width='0%';
      const oldc=el.querySelector('#glEnd');if(oldc)oldc.remove();
      const rec=score>best0;
      el.insertAdjacentHTML('afterbegin','<div class="panel" id="glEnd" style="text-align:center;margin:0 auto 8px;max-width:400px">'+
        '<div style="font-size:18px;font-weight:800">خلصت</div>'+
        '<div class="muted" style="font-size:13px;margin-top:4px">جبت '+ar(score)+' من '+ar(ROUNDS)+' · أحسن '+ar(best)+'</div>'+
        '<div class="muted" style="font-size:13px;margin-top:2px">'+(rec?'🏆 رقم جديد':('لسه مش أحسن من '+ar(best0)))+'</div>'+
        '<button class="btn" id="glA" style="margin-top:10px;font-size:15px;padding:10px;max-width:200px">العب تاني</button>'+
        '<button class="btn alt" id="glSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:200px">شارك نتيجتك</button></div>');
      const b=$('#glA');if(b)b.onclick=()=>start();
      const sb=$('#glSh');if(sb)sb.onclick=()=>{try{shareResult('glance','جبت '+score+' من '+ROUNDS+' في «لمح البصر» 👀')}catch(e){}};
      $('#glMsg').textContent='أحسن نتيجة: '+(best?ar(best):'—');
    }
  };

  const answer=i=>{
    if(phase!=='ask'||picked>=0)return false;
    picked=i;
    const ok=q.opts[i]===q.ans;
    if(ok){score++;beep(680,.07,'triangle',.05)}else{beep(220,.13,'sawtooth',.06);buzz(20)}
    msg=ok?'صح 👍':'الإجابة الصح: '+(q.type==='count'?ar(q.ans):ITEMS[q.ans][1]);
    paint();
    $('#glMsg').textContent=msg;
    advT=later(750,advanceQ);
    return true;
  };

  const advanceQ=()=>{
    qi++;
    if(qi>=ROUNDS){phase='end';if(score>best){best=score;store.set('glBest',best)}if(score>=7)confetti();paint()}
    else newQ();
  };

  const start=()=>{
    const oldc=el.querySelector('#glEnd');if(oldc)oldc.remove();
    if(advT){advT();advT=null}
    score=0;qi=0;phase='show';msg='';picked=-1;showLeft=1;best0=best;
    newQ();
    return true;
  };

  el.innerHTML=`<div style="display:flex;flex-direction:column;justify-content:center;min-height:56vh">
    <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;padding:8px 6px">
      <span style="white-space:nowrap">السؤال <b class="gold" style="font-size:16px" id="glQ">١/١٠</b></span>
      <span style="white-space:nowrap">صح <b style="font-size:17px" id="glS">٠</b></span>
      <span style="white-space:nowrap">أحسن <b style="font-size:16px" id="glB">—</b></span></div>
    <div id="glG" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;margin:10px 0 6px"></div>
    <div style="height:7px;border-radius:4px;background:#241a3d;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);overflow:hidden;margin:0 0 10px"><div id="glT" style="height:100%;width:100%;border-radius:4px;background:#6ee7a8"></div></div>
    <div class="panel" style="font-size:15px;font-weight:800;padding:10px;text-align:center" id="glQn">—</div>
    <div id="glO" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:8px"></div>
    <div class="panel" style="font-size:13px;padding:8px;margin-top:8px;text-align:center" id="glMsg">—</div></div>`;

  el.__gl={
    st:()=>({phase,score,qi,grid:grid.slice(),q:q?{type:q.type,item:q.item,ans:q.ans,opts:q.opts.slice()}:null,msg,best,picked}),
    answer:i=>answer(i),
    newGame:()=>start(),
    reveal:()=>{if(timer)timer();phase='ask';paint();return true},
    forceShow:()=>{if(timer)timer();phase='show';paint();return true},
    answerCorrect:()=>{if(phase!=='ask'||picked>=0)return false;return answer(q.opts.indexOf(q.ans))},
    resetPicked:()=>{picked=-1;paint();return true}
  };

  every(50,()=>{
    if(frozen||phase!=='show')return;
    showLeft=Math.max(0,showLeft-0.03125);
    const b=$('#glT');if(b){b.style.width=(showLeft*100).toFixed(1)+'%';b.style.background=showLeft>.45?'#6ee7a8':(showLeft>.2?'#ffcf4a':'#ff6b5c')}
  });

  window.__gl={
    st:()=>({phase,score,qi,grid:grid.slice(),q:q?{type:q.type,item:q.item,ans:q.ans,opts:q.opts.slice()}:null,
      msg,best,best0,picked,rounds:ROUNDS,showLeft,frozen,barWidth:($('#glT')||{style:{}}).style.width,
      hudQ:($('#glQ')||{}).textContent,hudS:($('#glS')||{}).textContent,hudB:($('#glB')||{}).textContent,
      cardText:(el.querySelector('#glEnd')?el.querySelector('#glEnd').textContent:''),
      cardFirst:(el.querySelector('#glEnd')?el.firstElementChild===el.querySelector('#glEnd'):false),
      hasShare:!!document.getElementById('glSh')}),
    answer:i=>answer(i),
    answerCorrect:()=>{if(phase!=='ask'||picked>=0)return false;return answer(q.opts.indexOf(q.ans))},
    answerWrong:()=>{if(phase!=='ask'||picked>=0)return false;const i=q.opts.findIndex(o=>o!==q.ans);if(i<0)return false;return answer(i)},
    reveal:()=>{if(timer)timer();phase='ask';paint();return true},
    forceShow:()=>{if(timer)timer();phase='show';paint();return true},
    advance:()=>{if(advT){advT();advT=null}advanceQ();return true},
    finish:()=>{if(advT){advT();advT=null}phase='end';if(score>best){best=score;store.set('glBest',best)}paint();return true},
    reset:()=>{start();return true},
    share:()=>{const b=document.getElementById('glSh');if(!b)return false;b.click();return true},
    cardText:()=>{const c=el.querySelector('#glEnd');return c?c.textContent:''},
    freeze:v=>{frozen=(v===undefined?true:!!v);return frozen},
    setLeft:v=>{showLeft=v;return showLeft},
    tickBar:n=>{for(let i=0;i<(n||1);i++){showLeft=Math.max(0,showLeft-0.03125);const b=$('#glT');if(b){b.style.width=(showLeft*100).toFixed(1)+'%';b.style.background=showLeft>.45?'#6ee7a8':(showLeft>.2?'#ffcf4a':'#ff6b5c')}}return showLeft}
  };
  start();
});
