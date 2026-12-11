/* ===== صنّف الكلمة ===== */
add('sortbasket','صنّف الكلمة','🧺','ألعاب سرعة','كلمة وصورة بتظهرلك، وانت تحطها في السلة الصح بأسرع ما تقدر. ٦٠ ثانية، وكل غلطة بتوقفك لحظة وبتوريك السلة الصح',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const CATS=[
    {n:'فاكهة',items:[['تفاح','🍎'],['موز','🍌'],['عنب','🍇'],['برتقان','🍊'],['فراولة','🍓'],['مانجا','🥭'],['بطيخ','🍉'],['خوخ','🍑']]},
    {n:'خضار',items:[['طماطم','🍅'],['خيار','🥒'],['جزر','🥕'],['بصل','🧅'],['بطاطس','🥔'],['باذنجان','🍆'],['فلفل','🌶️'],['ذرة','🌽']]},
    {n:'حيوان',items:[['قطة','🐈'],['كلب','🐕'],['أسد','🦁'],['فيل','🐘'],['قرد','🐒'],['حصان','🐎'],['فرخة','🐔'],['سمكة','🐟']]},
    {n:'أدوات',items:[['مفتاح','🔑'],['مطرقة','🔨'],['مقص','✂️'],['قلم','✏️'],['ساعة','⏰'],['تليفون','📱'],['مسطرة','📏'],['مسمار','🔩']]},
    {n:'مواصلات',items:[['عربية','🚗'],['أتوبيس','🚌'],['طيارة','✈️'],['قطر','🚆'],['عجلة','🚲'],['مركب','⛵'],['موتوسيكل','🏍️'],['توك توك','🚕']]},
    {n:'لبس',items:[['قميص','👕'],['بنطلون','👖'],['جزمة','👞'],['كاب','🧢'],['نظارة','🕶️'],['جاكت','🧥'],['شراب','🧦'],['فستان','👗']]}
  ];
  const TIME=60;
  let cats=[],queue=[],cur=null,score=0,phase='play',startTs=0,left=TIME,best=0,lock=false,msg='',shown=0,wrongs=0;
  best=store.get('sbBest',0)||0;
  let best0=best,combo=0,bestCombo=0;

  el.innerHTML=`<div style="display:flex;flex-direction:column;justify-content:center;min-height:58vh"><div class="panel" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 4px;font-size:12.5px;padding:8px 4px">
      <span style="white-space:nowrap">الوقت <b class="gold" style="font-size:16px" id="sbtT">٦٠</b></span>
      <span style="white-space:nowrap">نقطتك <b style="font-size:16px" id="sbtS">٠</b></span>
      <span style="white-space:nowrap">سلسلة <b style="font-size:16px" id="sbtK">٠</b></span>
      <span style="white-space:nowrap">أحسن <b style="font-size:16px" id="sbtB">—</b></span></div>
    <div style="height:10px;border-radius:6px;background:#241a3d;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);overflow:hidden;margin:0 2px 2px">
      <div id="sbtFill" style="height:100%;width:100%;border-radius:6px;background:#3fae7a"></div></div>
    <div class="panel" id="sbtC" style="padding:16px 12px;margin:10px 0;min-height:150px;display:flex;flex-direction:column;align-items:center;justify-content:center">
      <div id="sbtE" style="font-size:52px;line-height:1.1">🧺</div>
      <div id="sbtW" style="font-size:24px;font-weight:800;margin-top:6px">—</div></div>
    <div id="sbtM" class="panel" style="font-size:14px;padding:9px;min-height:18px">—</div>
    <div class="row" id="sbtO" style="gap:6px;display:grid;grid-template-columns:repeat(3,1fr)"></div></div>`;

  const buildQueue=()=>{
    cats=shuffle(CATS.slice()).slice(0,3);
    queue=[];
    cats.forEach((c,ci)=>c.items.forEach(([w,e])=>queue.push({w,e,ci})));
    queue=shuffle(queue);
    return queue.length>0;
  };

  const nextItem=()=>{
    if(!queue.length)buildQueue();
    cur=queue.pop();
    $('#sbtE').textContent=cur.e;
    $('#sbtW').textContent=cur.w;
    lock=false;
    $('#sbtO').innerHTML=cats.map((c,i)=>`<button class="btn alt sbtB" data-i="${i}" style="width:auto;margin:0;padding:14px 4px;font-size:15px">${c.n}</button>`).join('');
    $$('#sbtO .sbtB').forEach(b=>b.onclick=()=>pick(+b.dataset.i));
  };

  const paintHud=()=>{
    $('#sbtT').textContent=ar(Math.max(0,Math.ceil(left)));
    $('#sbtS').textContent=ar(score);
    $('#sbtB').textContent=best?ar(best):'—';
    const kEl=$('#sbtK');if(kEl){kEl.textContent=ar(combo);kEl.style.color=combo>=5?'#ffd54a':''}
    const f=$('#sbtFill');
    if(f){const p=Math.max(0,Math.min(1,left/TIME));
      f.style.width=(p*100).toFixed(1)+'%';
      f.style.background=(left<=10)?'#ff6b6b':(left<=25?'#ffd54a':'#3fae7a')}
    $('#sbtM').textContent=msg||'—';
  };

  const endGame=()=>{
    phase='end';
    if(score>best){best=score;store.set('sbBest',best)}
    $('#sbtO').innerHTML='';
    $('#sbtE').textContent='🏁';
    $('#sbtW').textContent='';
    $('#sbtC').innerHTML=`<div id="sbtEnd" style="text-align:center"><div style="font-size:20px;font-weight:800">خلص الوقت — ${ar(score)} نقطة</div>
      <div class="muted" style="font-size:13.5px;margin-top:4px">الصح ${ar(shown)} · الغلط ${ar(wrongs)} · أطول سلسلة ${ar(bestCombo)}</div>
      <div class="muted" style="font-size:13.5px;margin-top:2px">أحسن نتيجة: ${ar(best)}</div>
      <div class="muted" style="font-size:13px;margin-top:2px">${(score>best0)?'🏆 رقم جديد':('لسه مش أحسن من '+ar(best0))}</div>
      <button class="btn" id="sbtA" style="margin-top:12px;font-size:16px;padding:12px;max-width:240px">العب تاني</button>
      <button class="btn alt" id="sbtSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:240px">شارك نتيجتك</button></div>`;
    $('#sbtA').onclick=()=>start();
    const shb=$('#sbtSh');
    if(shb)shb.onclick=()=>{try{shareResult('sortbasket','جبت '+ar(score)+' صح وأطول سلسلة '+ar(bestCombo)+' في «صنّف الكلمة» 🧺')}catch(e){}};
    paintHud();
    if(score>=15)confetti();
  };

  const tick=()=>{
    if(phase!=='play')return;
    left=TIME-(Date.now()-startTs)/1000;
    if(left<=0){left=0;paintHud();endGame();return}
    paintHud();
  };
  const stopT=every(100,tick);

  const pick=i=>{
    if(phase!=='play'||lock)return false;
    if(i===cur.ci){
      score++;shown++;combo++;if(combo>bestCombo)bestCombo=combo;
      beep(700+Math.min(score,12)*25,.05,'triangle',.05);
      paintHud();
      nextItem();
      return true;
    }
    wrongs++;combo=0;lock=true;
    beep(200,.14,'sawtooth',.08);buzz(25);
    const btns=$$('#sbtO .sbtB');
    if(btns[i]){btns[i].classList.add('no');btns[i].style.background='#a33';btns[i].style.borderColor='#f66'}
    if(btns[cur.ci]){btns[cur.ci].classList.add('ok');btns[cur.ci].style.background='#1f8f4a';btns[cur.ci].style.borderColor='#5dff9a'}
    msg='الصح: '+cats[cur.ci].n;
    paintHud();
    later(750,()=>{if(phase==='play'){msg='';paintHud();nextItem()}});
    return false;
  };

  const start=()=>{
    score=0;shown=0;wrongs=0;msg='';phase='play';lock=false;combo=0;bestCombo=0;best0=best;
    startTs=Date.now();left=TIME;
    $('#sbtC').innerHTML=`<div id="sbtE" style="font-size:52px;line-height:1.1">🧺</div><div id="sbtW" style="font-size:24px;font-weight:800;margin-top:6px">—</div>`;
    buildQueue();nextItem();paintHud();
    return true;
  };

  const endEl=()=>document.getElementById('sbtEnd');
  window.__sbw={
    st:()=>({score,shown,wrongs,phase,left:Math.round(left),best,best0,combo,bestCombo,msg,lock,
      cats:cats.map(c=>c.n),item:cur?cur.w:'',e:cur?cur.e:'',ci:cur?cur.ci:-1,
      hudCombo:($('#sbtK')?$('#sbtK').textContent:''),hudComboColor:($('#sbtK')?$('#sbtK').style.color:''),
      fillWidth:($('#sbtFill')?$('#sbtFill').style.width:''),fillColor:($('#sbtFill')?$('#sbtFill').style.background:''),
      endText:(endEl()?endEl().textContent:''),hasShare:!!document.getElementById('sbtSh')}),
    pick:i=>pick(i),start:()=>start(),forceEnd:()=>{endGame();return true},
    setLeft:v=>{left=v;startTs=Date.now()-(TIME-v)*1000;paintHud();return true},
    share:()=>{const b=document.getElementById('sbtSh');if(!b)return false;b.click();return true},
    endText:()=>{const c=endEl();return c?c.textContent:''},
    freeze:()=>{try{stopT()}catch(e){}}
  };

  el.__sbt={
    st:()=>({score,shown,wrongs,phase,left:Math.round(left),best,msg,lock,cats:cats.map(c=>c.n),item:cur?cur.w:'',e:cur?cur.e:'',ci:cur?cur.ci:-1}),
    pick:i=>pick(i),
    start:()=>start(),
    forceEnd:()=>{endGame();return true},
    setLeft:v=>{left=v;startTs=Date.now()-(TIME-v)*1000;return true}
  };

  start();
});
