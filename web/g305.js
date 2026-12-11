/* ===== لعبة مين الكاذب ===== */
add('liar','مين الكاذب؟','🕵️','ألعاب ذكاء','3 صناديق وواحد فيهم الكنز، وكل واحد من التلاتة بيقول كلام عن مكان الكنز. انت عارف إن عدد معين منهم كاذب — استخدم المنطق واعرف الكنز في أنهي صندوق قبل ما تخسر قلوبك التلاتة',el=>{
  const NAMES=['أحمد','سامي','كريم'],BOX=['١','٢','٣'],NR=5;
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  let round=0,lives=3,loc=0,stmts=[],liars=1,phase='ask',picked=-1,msg='',pickedTruth=false;
  let best=store.get('liarbest',0)||0;
  let crossed=new Set(),correct=0,played=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">جولة <b class="gold" id="lrR" style="font-size:18px">1/5</b></span>
    <span style="white-space:nowrap">قلوب <b id="lrL" style="font-size:18px">3</b></span>
    <span style="white-space:nowrap">أفضل <b id="lrB" style="font-size:18px">0</b></span></div>
  <div class="panel" style="text-align:center;padding:10px;font-size:14px" id="lrC"></div>
  <div class="panel" style="padding:10px 12px;font-size:15px;line-height:1.9" id="lrS"></div>
  <div class="muted" id="lrX" style="text-align:center;font-size:12px;padding:2px 0 6px"></div>
  <div class="row" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:420px;margin:0 auto" id="lrO"></div>
  <div class="row" style="max-width:420px;margin:10px auto 0;display:none" id="lrNW"><button class="btn alt" id="lrN" style="width:100%;font-size:17px;padding:12px">الجولة اللي بعدها ➡️</button></div>
  <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="lrM"></div>`;
  const q=id=>document.getElementById(id);

  const gen=()=>{
    const k=round<2?1:2;
    for(let t=0;t<400;t++){
      const s=[];
      for(let i=0;i<3;i++)s.push({box:Math.floor(Math.random()*3),neg:Math.random()<0.5});
      const sols=[];
      for(let x=0;x<3;x++){
        let f=0;
        s.forEach(st=>{const truth=st.neg?(x!==st.box):(x===st.box);if(!truth)f++});
        if(f===k)sols.push(x);
      }
      if(sols.length===1){loc=sols[0];stmts=s;liars=k;crossed=new Set();return true}
    }
    return false;
  };

  const toggle=i=>{
    if(phase!=='ask')return;
    crossed.has(i)?crossed.delete(i):crossed.add(i);
    render();
  };

  const showCard=()=>{
    if(q('lrE'))return;
    const acc=played?Math.round(correct*100/played):0;
    el.insertAdjacentHTML('afterbegin',`<div class="panel pop" id="lrE" style="text-align:center;padding:14px">
      <div class="big gold">وصلت ${round} من ${NR}</div>
      <div style="font-size:14px;margin-top:6px">جولات صح <b class="good">${correct}</b> من ${played} · دقة <b class="gold">${acc}٪</b></div>
      <div class="muted" style="font-size:13px;margin-top:3px">أفضل نتيجة عندك <b class="gold">${best}</b> جولة</div>
      <div class="row" style="gap:8px;margin-top:10px;justify-content:center">
        <button class="btn" id="lrA" style="font-size:16px">العب تاني</button>
        <button class="btn" id="lrSh" style="font-size:15px">شارك نتيجتك</button></div></div>`);
    q('lrA').onclick=()=>reset();
    q('lrSh').onclick=()=>shareResult('liar','وصلت '+round+' من '+NR+' جولة في «مين الكاذب؟» على الفحل جيمنج');
  };

  const render=()=>{
    q('lrR').textContent=Math.min(round+1,NR)+'/'+NR;
    q('lrL').textContent=lives>0?('❤️'.repeat(lives)):'—';
    q('lrB').textContent=best;
    if(phase==='end'){
      ['lrC','lrS','lrX','lrO','lrNW','lrM'].forEach(id=>{const e=q(id);if(e)e.style.display='none'});
      showCard();
    }else{
      ['lrC','lrS','lrX','lrO','lrM'].forEach(id=>{const e=q(id);if(e)e.style.display=''});
      q('lrC').textContent=(liars===1?'واحد بس من التلاتة كاذب':'اتنين من التلاتة كذابين')+' — الكنز في أنهي صندوق؟';
      q('lrS').innerHTML=stmts.map((st,i)=>{
        const t='«'+(st.neg?'الكنز مش في الصندوق ':'الكنز في الصندوق ')+BOX[st.box]+'»';
        const truth=st.neg?(loc!==st.box):(loc===st.box);
        const out=crossed.has(i);
        const mark=(phase==='done')?(truth?' <b class="good">✓ صادق</b>':' <b class="bad">✗ كاذب</b>'):'';
        const deco=out&&phase==='ask'?'text-decoration:line-through;opacity:.45;':'';
        return '<div class="lrS" data-i="'+i+'" style="margin:3px 0;padding:3px 4px;border-radius:8px;cursor:pointer;'+deco+'">'+NAMES[i]+': '+t+mark+'</div>';
      }).join('');
      q('lrS').querySelectorAll('.lrS').forEach(r=>{r.onclick=()=>toggle(+r.dataset.i)});
      q('lrX').textContent=phase==='ask'?(crossed.size?('شطبت '+ar(crossed.size)+' من ٣ — دوس تاني على الجملة ترجّعها'):'لو استبعدت جملة دوس عليها تشطبها'):'';
      q('lrO').innerHTML=BOX.map((b,k)=>{
        let bg='',bd='';
        if(phase==='done'&&k===loc){bg='#1c5c3a';bd='2px solid #2ecc71'}
        else if(phase==='done'&&k===picked){bg='#6b1f2c';bd='2px solid #e74c3c'}
        return '<button class="btn" data-k="'+k+'" style="font-size:20px;padding:16px;background:'+(bg||'')+';border:'+(bd||'')+'">📦 '+b+'</button>';
      }).join('');
      q('lrO').querySelectorAll('button').forEach(b=>{b.onclick=()=>pick(+b.dataset.k)});
      q('lrNW').style.display=phase==='done'?'block':'none';
      q('lrN').textContent=(round>=NR-1)?'شوف النتيجة ➡️':'الجولة اللي بعدها ➡️';
    }
    q('lrM').textContent=msg;
  };

  const liarsNow=()=>stmts.map((st,i)=>({i,t:st.neg?(loc!==st.box):(loc===st.box)})).filter(o=>!o.t).map(o=>NAMES[o.i]);

  const pick=k=>{
    if(phase!=='ask')return false;
    picked=k;phase='done';played++;
    const ok=(k===loc);
    pickedTruth=ok;
    const who=liarsNow().join(' و ');
    if(ok){
      round++;correct++;
      msg='صح! الكنز كان في الصندوق '+BOX[loc]+' · الكاذب: '+who;
      if(round>best){best=round;store.set('liarbest',best)}
      if(round>=NR){msg='كسبت اللعبة كلها! 🎉';phase='end'}
    }else{
      lives--;
      msg='غلط — الكنز كان في الصندوق '+BOX[loc]+' · الكاذب: '+who;
      if(lives<=0){phase='end';msg='خسرت كل قلوبك — الكنز كان في الصندوق '+BOX[loc]}
    }
    render();return ok;
  };

  const next=()=>{
    if(phase==='end'){reset();return}
    if(phase!=='done')return;
    phase='ask';picked=-1;msg='';
    gen();
    render();
  };
  function reset(){
    const c=q('lrE');if(c)c.remove();
    round=0;lives=3;phase='ask';picked=-1;msg='';correct=0;played=0;crossed=new Set();
    gen();render();
  }

  q('lrN').onclick=()=>next();

  window.__liarx={st:()=>({round,lives,loc,stmts:stmts.map(s=>({box:s.box,neg:s.neg})),liars,phase,picked,msg,best,crossed:[...crossed],correct,played}),
    pick:k=>pick(k),next:()=>next(),reset:()=>reset(),gen:()=>gen(),
    toggle:i=>{toggle(i);return [...crossed]},
    msg:()=>{const m=q('lrM');return m?m.textContent:''},
    card:()=>!!q('lrE'),
    cardText:()=>{const c=q('lrE');return c?c.textContent:''},
    setPuzzle:(l,s,k)=>{loc=l;stmts=s;liars=k;phase='ask';picked=-1;msg='';crossed=new Set();render()},
    solutions:()=>{const out=[];for(let x=0;x<3;x++){let f=0;stmts.forEach(st=>{const t=st.neg?(x!==st.box):(x===st.box);if(!t)f++});if(f===liars)out.push(x)}return out}};
  el.__liar=window.__liarx;

  reset();
});
