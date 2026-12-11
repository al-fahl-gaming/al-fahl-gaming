/* ===== خمن المدينة ===== */
add('cityclues','خمن المدينة','🏙️','ألعاب معلومات','3 تلميحات عن مدينة مصرية أو عربية، وانت تختار المدينة الصح من 4 اختيارات. 10 أسئلة في الجولة، وأحسن نتيجة بتتحفظ',el=>{
  const CITIES=[
    {n:'القاهرة',c:['عاصمة مصر','يمر فيها نهر النيل','فيها برج القاهرة']},
    {n:'الإسكندرية',c:['على ساحل البحر المتوسط','فيها مكتبة الإسكندرية','أسسها الإسكندر الأكبر']},
    {n:'أسوان',c:['أقصى جنوب مصر','فيها السد العالي','فيها ثقافة نوبية وفلكلور']},
    {n:'الأقصر',c:['فيها معبد الكرنك','فيها وادي الملوك','كانت عاصمة مصر القديمة (طيبة)']},
    {n:'الغردقة',c:['على ساحل البحر الأحمر','مشهورة بالغوص والشعاب المرجانية','في محافظة البحر الأحمر']},
    {n:'شرم الشيخ',c:['في جنوب سيناء','على البحر الأحمر','فيها خليج نعمة']},
    {n:'بورسعيد',c:['على مدخل قناة السويس الشمالي','مطلة على البحر المتوسط','مدينة ميناء']},
    {n:'السويس',c:['على الطرف الجنوبي لقناة السويس','على خليج السويس','فيها ميناء وبترول']},
    {n:'الإسماعيلية',c:['في منتصف قناة السويس','مدينة حدائق وقناطر','فيها هيئة قناة السويس']},
    {n:'طنطا',c:['في وسط الدلتا','فيها مسجد السيد البدوي','مشهورة بالمولد']},
    {n:'المنصورة',c:['على فرع دمياط من النيل','فيها جامعة المنصورة','في محافظة الدقهلية']},
    {n:'دمياط',c:['على البحر المتوسط','مشهورة بصناعة الأثاث والخشب','قريبة من رأس البر']},
    {n:'الفيوم',c:['فيها بحيرة قارون','فيها وادي الحيتان','فيها سواقي وأشجار كثيرة']},
    {n:'أسيوط',c:['في الصعيد','فيها جامعة أسيوط','فيها باراج أسيوط']},
    {n:'مرسى مطروح',c:['على البحر المتوسط في أقصى الغرب','فيها شاطئ عجيبة','فيها مياه فيروزية']},
    {n:'مكة المكرمة',c:['فيها الكعبة المشرفة','في السعودية','فيها المسجد الحرام']},
    {n:'المدينة المنورة',c:['فيها المسجد النبوي','في السعودية','هاجر إليها النبي ﷺ']},
    {n:'دبي',c:['فيها برج خليفة','في الإمارات','مدينة تجارية على الخليج']},
    {n:'بيروت',c:['عاصمة لبنان','على البحر المتوسط','فيها كورنيش عين المريسة']},
    {n:'دمشق',c:['عاصمة سوريا','فيها الجامع الأموي','من أقدم مدن الدنيا']},
    {n:'بغداد',c:['عاصمة العراق','على نهر دجلة','فيها شارع المتنبي']},
    {n:'الخرطوم',c:['عاصمة السودان','يلتقي فيها النيل الأزرق والأبيض','فيها ملتقى النيلين']},
    {n:'الدار البيضاء',c:['أكبر مدينة في المغرب','فيها مسجد الحسن الثاني','على المحيط الأطلسي']},
    {n:'القدس',c:['فيها المسجد الأقصى','فيها قبة الصخرة','مدينة مقدسة عند المسلمين']}
  ];
  const ROUNDS=10;
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  let best=store.get('ccBest',0)||0,prevBest=best;
  let q=null,score=0,qi=0,picked=-1,phase='play',msg='',used=[],tok=0;

  const verdict=()=>score>=8?'خبير مدن':(score>=5?'مش وحش':'محتاج تدريب');
  const recLine=()=>{if(score>prevBest&&score>0)return 'أحسن نتيجة ليك: '+score+' من '+ROUNDS;if(prevBest>0)return 'أحسن نتيجة قبل كده: '+prevBest+' من '+ROUNDS;return 'لسه مفيش نتيجة مسجلة'};
  const shareLine=()=>'عرفت '+score+' من '+ROUNDS+' في خمن المدينة؟';
  const bestTxt=()=>best>0?String(best):'—';

  el.innerHTML=`<div id="ccEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div style="font-size:18px;font-weight:800;color:#ffd54a">خلصت اللعبة</div>
      <div id="ccV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="ccL" style="font-size:15px;margin-top:6px"></div>
      <div id="ccRec" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="ccAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">جولة جديدة</button>
        <button id="ccSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div id="ccPlay">
      <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 4px;font-size:12px;padding:7px 6px;white-space:nowrap;text-align:center">
        <span>السؤال <b class="gold" style="font-size:15px" id="ccQ">1/10</b></span>
        <span>صح <b style="font-size:15px" id="ccS">0</b></span>
        <span>أحسن <b class="gold" style="font-size:15px" id="ccB">—</b></span></div>
      <div class="panel" style="padding:11px 10px;margin:9px 0;display:flex;flex-direction:column;gap:5px" id="ccCl"></div>
      <div id="ccO" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px"></div>
      <div class="panel" style="font-size:13px;padding:8px;margin-top:9px;text-align:center" id="ccMsg">اختار المدينة الصح</div>
    </div>`;
  const card=$('#ccEnd',el),cV=$('#ccV',el),cL=$('#ccL',el),cR=$('#ccRec',el),agB=$('#ccAg',el),shB=$('#ccSh',el);
  const playEl=$('#ccPlay',el),qEl=$('#ccQ',el),sEl=$('#ccS',el),bEl=$('#ccB',el),clEl=$('#ccCl',el),oEl=$('#ccO',el),mEl=$('#ccMsg',el);
  if(typeof shareResult!=='function')shB.style.display='none';
  agB.onclick=()=>{start()};
  shB.onclick=()=>{try{shareResult('cityclues',shareLine())}catch(e){}};

  const paintCard=()=>{
    cV.textContent=verdict();
    cL.textContent='عرفت '+score+' من '+ROUNDS;
    cR.textContent=recLine();
    bEl.textContent=bestTxt();
    card.style.display='block';
    playEl.style.display='none';
  };

  const paint=()=>{
    qEl.textContent=Math.min(qi+1,ROUNDS)+'/'+ROUNDS;
    sEl.textContent=String(score);
    bEl.textContent=bestTxt();
    const city=CITIES[q.ci];
    clEl.innerHTML=city.c.map(t=>`<div style="display:flex;gap:6px;align-items:flex-start;font-size:14.5px;line-height:1.5"><span class="gold">•</span><span>${t}</span></div>`).join('');
    oEl.innerHTML=q.opts.map((o,i)=>{
      let bg='#2a2350';
      if(picked>=0){if(o===q.ans)bg='#1f8f4a';else if(i===picked)bg='#a33'}
      return `<button class="ccb" data-i="${i}" style="background:${bg};border:0;color:#fff;border-radius:9px;padding:12px 4px;font-size:15px;font-weight:800;font-family:inherit;cursor:pointer">${CITIES[o].n}</button>`;
    }).join('');
    $$('#ccO .ccb',el).forEach(b=>b.onclick=()=>answer(+b.dataset.i));
    mEl.textContent=msg||'اختار المدينة الصح';
  };

  const finish=()=>{
    phase='end';
    if(score>prevBest&&score>0){best=score;store.set('ccBest',best)}
    paintCard();
    if(score>=7)confetti();
    return true;
  };

  const answer=i=>{
    if(phase!=='play'||picked>=0||!q)return false;
    picked=i;
    const ok=q.opts[i]===q.ans;
    if(ok){score++;beep(690,.07,'triangle',.05)}else{beep(230,.13,'sawtooth',.06);buzz(20)}
    msg=ok?'صح':'الصح: '+CITIES[q.ans].n;
    paint();
    const my=++tok;
    later(800,()=>{
      if(my!==tok||phase!=='play')return;
      qi++;
      if(qi>=ROUNDS)finish();
      else newQ();
    });
    return true;
  };

  const newQ=()=>{
    if(used.length>=CITIES.length)used=[];
    let ci=rand(CITIES.length),guard=0;
    while(used.indexOf(ci)>=0&&guard++<80)ci=rand(CITIES.length);
    used.push(ci);
    const others=shuffle(CITIES.map((x,i)=>i).filter(i=>i!==ci)).slice(0,3);
    q={ci,opts:shuffle([ci].concat(others)),ans:ci};
    picked=-1;msg='';
    paint();
  };

  const start=()=>{
    tok++;
    score=0;qi=0;phase='play';picked=-1;msg='';used=[];q=null;
    prevBest=store.get('ccBest',0)||0;best=prevBest;
    card.style.display='none';
    playEl.style.display='block';
    newQ();
    return true;
  };

  window.__cityclues=()=>({
    phase:phase,score:score,qi:qi,best:best,prevBest:prevBest,rounds:ROUNDS,total:CITIES.length,picked:picked,msg:msg,
    ans:q?q.ans:null,ansName:q?CITIES[q.ans].n:'',opts:q?q.opts.map(o=>CITIES[o].n):[],clues:q?CITIES[q.ci].c.slice():[],
    verdict:verdict(),recLine:recLine(),shareLine:shareLine(),bestTxt:bestTxt(),
    cardText:card.textContent.replace(/\s+/g,' ').trim(),
    cardFirst:!!(el.firstElementChild&&el.firstElementChild.id==='ccEnd'),
    card:card.style.display!=='none',
    playShown:playEl.style.display!=='none',
    hasShare:typeof shareResult==='function',
    hud:()=>({q:qEl.textContent,s:sEl.textContent,b:bEl.textContent}),
    answer:i=>answer(i),
    answerCorrect:()=>{if(phase!=='play'||picked>=0||!q)return false;return answer(q.opts.indexOf(q.ans))},
    answerWrong:()=>{if(phase!=='play'||picked>=0||!q)return false;const i=q.opts.findIndex(o=>o!==q.ans);return i<0?false:answer(i)},
    setScore:v=>{score=v;return true},
    force:sc=>{if(phase!=='play')return false;score=sc;qi=ROUNDS;return finish()},
    again:()=>start(),
    share:()=>{try{shareResult('cityclues',shareLine())}catch(e){return false}return true},
    cities:()=>CITIES.map(c=>({n:c.n,c:c.c})),
    againBtn:agB,shareBtn:shB,cardEl:card
  });

  start();
});
