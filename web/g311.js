/* ===== لعبة اربط الكلمات ===== */
add('groups','اربط الكلمات','📦','ألعاب ذكاء','١٦ كلمة قدامك، فيهم ٤ مجموعات كل مجموعة ٤ كلمات بينهم حاجة مشتركة. اختار ٤ كلمات ودوس «تأكيد» — عندك ٣ محاولات غلط في كل جولة و٣ جولات',el=>{
  const CATS=[
    {n:'فواكه',w:['تفاح','موز','عنب','مانجو']},
    {n:'خضار',w:['طماطم','خيار','جزر','بطاطس']},
    {n:'أدوات مطبخ',w:['سكينة','معلقة','شوكة','طبق']},
    {n:'هدوم',w:['قميص','بنطلون','جاكيت','شراب']},
    {n:'مواصلات',w:['عربية','أتوبيس','قطر','طيارة']},
    {n:'حيوانات',w:['أسد','فيل','قطة','حصان']},
    {n:'ألوان',w:['أحمر','أزرق','أخضر','أصفر']},
    {n:'مشروبات',w:['شاي','قهوة','عصير','لبن']},
    {n:'أدوات مدرسة',w:['قلم','كشكول','مسطرة','شنطة']},
    {n:'مهن',w:['دكتور','مهندس','مدرس','طيار']},
    {n:'أيام الأسبوع',w:['السبت','الحد','الاتنين','التلات']},
    {n:'أدوات كهربا',w:['لمبة','مروحة','تكييف','سخان']}
  ];
  const COL=['#ff6b6b','#06d6a0','#4dd0e1','#ffd166'];
  const ROUNDS=3,MAXWRONG=3;
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>(AR[+c]===undefined?c:AR[+c])).join('');
  const R=n=>Math.floor(Math.random()*n);
  let round=0,words=[],owner=[],solved=[],sel=[],wrongs=0,phase='play',msg='',total=0,rounds=null;
  let best=store.get('grpBest',null);
  let streak=0,bestStreak=0,prevStreak=0,fullRounds=0,prevBest=best,recStreak=false,recBest=false,frozen=false;
  try{prevStreak=+(localStorage.getItem('fg_grpStreak')||0)||0}catch(e){prevStreak=0}

  el.innerHTML=`<div id="grEnd" style="display:none"></div>
  <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:12.5px;text-align:center;padding:8px 4px">
    <span style="white-space:nowrap">مجموعات <b class="gold" id="grS" style="font-size:18px">٠</b></span>
    <span style="white-space:nowrap">جولة <b id="grR" style="font-size:17px">١ من ٣</b></span>
    <span style="white-space:nowrap">غلط <b id="grW" style="font-size:17px">٠ من ٣</b></span></div>
  <div id="grG" style="display:grid;grid-template-columns:repeat(4,1fr);gap:7px;max-width:400px;margin:0 auto"></div>
  <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="grM">اختار ٤ كلمات بينهم حاجة مشتركة</div>
  <div class="row" style="display:grid;grid-template-columns:1fr;gap:8px;max-width:400px;margin:8px auto 0">
    <button class="btn" id="grOk" style="font-size:16px;padding:13px" disabled>تأكيد</button>
    <button class="btn alt" id="grNext" style="font-size:16px;padding:13px;display:none">الجولة اللي بعدها</button></div>
  <div class="panel" style="text-align:center;font-size:12px;margin-top:6px;opacity:.8">أحسن نتيجة: <b id="grBest">—</b></div>`;
  const q=id=>document.getElementById(id);

  const newRound=()=>{
    const pool=CATS.slice();
    const pick=[];
    for(let i=0;i<4;i++)pick.push(pool.splice(R(pool.length),1)[0]);
    rounds=pick;
    words=[];owner=[];
    pick.forEach((c,ci)=>c.w.forEach(w=>{words.push(w);owner.push(ci)}));
    for(let i=words.length-1;i>0;i--){const j=R(i+1);const t=words[i];words[i]=words[j];words[j]=t;const o=owner[i];owner[i]=owner[j];owner[j]=o}
    solved=[false,false,false,false];sel=[];wrongs=0;phase='play';msg='اختار ٤ كلمات بينهم حاجة مشتركة';
    render();
  };

  const streakLine=()=>{
    if(recStreak)return '🏆 رقم جديد في السلسلة';
    return prevStreak>0?('أطول سلسلة قبل كده: '+ar(prevStreak)):'لسه مفيش سلسلة مسجلة';
  };
  const bestLine=()=>{
    if(recBest)return '🏆 أحسن نتيجة جديدة';
    return (prevBest===null||prevBest===undefined)?'لسه مفيش نتيجة مسجلة':('أحسن نتيجة قبل كده: '+ar(prevBest)+' من ١٢');
  };
  const shareLine=()=>'لعبت «اربط الكلمات» 📦\nجمعت '+ar(total)+' من ١٢ مجموعة · أطول سلسلة '+ar(bestStreak)+
    ((recBest||recStreak)?'\n🏆 رقم جديد':'');

  const endAll=()=>{
    recStreak=bestStreak>prevStreak&&bestStreak>0;
    if(recStreak){prevStreak=bestStreak;try{localStorage.setItem('fg_grpStreak',String(bestStreak))}catch(e){}}
    recBest=(best===null||best===undefined)?total>0:total>best;
    if(recBest){best=total;store.set('grpBest',best)}
    const c=q('grEnd');
    if(c){
      c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
        '<div class="big good">خلصت اللعبة</div>'+
        '<div style="margin-top:6px;font-size:15px">جمعت <b class="gold">'+ar(total)+'</b> من <b class="gold">١٢</b> مجموعة</div>'+
        '<div class="muted" style="margin-top:4px">جولات كاملة: <b class="gold">'+ar(fullRounds)+'</b> من <b class="gold">٣</b></div>'+
        '<div class="muted" style="margin-top:2px">أطول سلسلة مجموعات صح: <b class="gold">'+ar(bestStreak)+'</b></div>'+
        '<div class="muted" style="margin-top:2px">'+streakLine()+'</div>'+
        '<div class="muted" style="margin-top:2px">'+bestLine()+'</div>'+
        '<div class="row" style="gap:8px;margin-top:10px">'+
          '<button class="btn" id="grAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
          '<button class="btn alt" id="grSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
        '</div></div>';
      c.style.display='';
      const a=q('grAg');if(a)a.onclick=()=>reset();
      const s=q('grSh');if(s)s.onclick=()=>shareResult('groups',shareLine());
    }
    try{window.scrollTo(0,0)}catch(e){}
  };

  const render=()=>{
    q('grS').textContent=ar(total);
    q('grR').textContent=ar(Math.min(round+1,ROUNDS))+' من '+ar(ROUNDS);
    q('grW').textContent=ar(wrongs)+' من '+ar(MAXWRONG);
    q('grM').textContent=msg;
    q('grBest').textContent=(best===null||best===undefined)?'—':ar(best);
    q('grG').innerHTML=words.map((w,i)=>{
      const ci=owner[i];
      const isSol=solved[ci];
      const isSel=sel.indexOf(i)>=0;
      const bg=isSol?COL[ci]:(isSel?'#7a4bff':'');
      const tc=isSol?'#101020':'';
      return '<button class="btn'+(isSol?'':' alt')+'" data-i="'+i+'" '+(isSol?'disabled':'')+' style="font-size:14px;padding:12px 3px;background:'+(bg||'')+';color:'+(tc||'')+';font-weight:'+(isSol?'bold':'normal')+'">'+w+'</button>';
    }).join('');
    q('grOk').disabled=(sel.length!==4||phase!=='play');
    q('grOk').style.opacity=(sel.length===4&&phase==='play')?'1':'.5';
    q('grOk').style.display=(phase==='play')?'block':'none';
    q('grNext').style.display=(phase==='over')?'block':'none';
    q('grNext').textContent=(round>=ROUNDS-1)?'شوف النتيجة':'الجولة اللي بعدها';
  };

  const tap=i=>{
    if(phase!=='play'||i<0||i>=words.length)return false;
    if(solved[owner[i]])return false;
    const k=sel.indexOf(i);
    if(k>=0)sel.splice(k,1);
    else {if(sel.length>=4)return false;sel.push(i)}
    msg=(sel.length===4)?'دوس تأكيد لو المجموعة صح':'اختار ٤ كلمات — اخترت '+ar(sel.length);
    render();return true;
  };

  const confirm=()=>{
    if(phase!=='play'||sel.length!==4)return false;
    const cs=sel.map(i=>owner[i]);
    const allSame=cs.every(c=>c===cs[0]);
    if(allSame&&!solved[cs[0]]){
      solved[cs[0]]=true;total++;
      streak++;if(streak>bestStreak)bestStreak=streak;
      msg='صح! المجموعة: '+rounds[cs[0]].n;
      sel=[];
      if(solved.every(Boolean)){phase='over';fullRounds++;msg='جمعت الأربع مجموعات! ('+rounds.map(r=>r.n).join(' · ')+')'}
      render();return true;
    }
    wrongs++;sel=[];streak=0;
    if(wrongs>=MAXWRONG){
      phase='over';
      solved=[true,true,true,true];
      msg='خلصت المحاولات — المجموعات كانت: '+rounds.map(r=>r.n).join(' · ');
    } else msg='مش مجموعة — فاضل '+ar(MAXWRONG-wrongs)+' محاولة';
    render();return false;
  };

  const next=()=>{
    if(phase==='end'){reset();return true}
    if(phase!=='over')return false;
    round++;
    if(round>=ROUNDS){
      phase='end';
      msg='خلصت — '+ar(total)+' من ١٢ مجموعة';
      endAll();
      render();return true;
    }
    newRound();return true;
  };
  function reset(){
    round=0;total=0;streak=0;bestStreak=0;fullRounds=0;recStreak=false;recBest=false;
    prevBest=best;
    try{prevStreak=+(localStorage.getItem('fg_grpStreak')||0)||0}catch(e){prevStreak=0}
    const c=q('grEnd');if(c){c.style.display='none';c.innerHTML=''}
    msg='اختار ٤ كلمات بينهم حاجة مشتركة';newRound()
  }

  q('grG').onclick=e=>{const b=e.target.closest?e.target.closest('[data-i]'):null;if(b&&!b.disabled)tap(+b.getAttribute('data-i'))};
  q('grOk').onclick=()=>confirm();
  q('grNext').onclick=()=>next();

  el.__gr={st:()=>({round,total,wrongs,phase,msg,sel:sel.slice(),solved:solved.slice(),words:words.slice(),owner:owner.slice(),cats:rounds?rounds.map(r=>r.n):[],best}),tap:i=>tap(i),confirm:()=>confirm(),next:()=>next(),reset:()=>reset(),draw:()=>render()};

  const doCat=ci=>{const o=[];owner.forEach((c,i)=>{if(c===ci)o.push(i)});o.forEach(i=>tap(i));return confirm()};
  const doWrong=()=>{
    sel=[];
    const groups={};
    owner.forEach((c,i)=>{if(solved[c])return;if(!groups[c])groups[c]=[];groups[c].push(i)});
    const keys=Object.keys(groups);
    const p=[];
    if(keys.length>=2){
      p.push(groups[keys[0]][0]);
      if(groups[keys[0]].length>1)p.push(groups[keys[0]][1]);
      for(let k=1;k<keys.length&&p.length<4;k++)p.push(groups[keys[k]][0]);
      for(let k=1;k<keys.length&&p.length<4;k++){if(groups[keys[k]].length>1)p.push(groups[keys[k]][1])}
    }
    p.forEach(i=>tap(i));
    if(sel.length!==4){sel=[];render();return false}
    return confirm();
  };

  window.__gr=()=>({
    st:()=>({round,total,wrongs,phase,streak,bestStreak,fullRounds,best,prevBest,prevStreak,recStreak,recBest,solved:solved.slice(),sel:sel.slice(),owner:owner.slice(),words:words.slice(),cats:rounds?rounds.map(r=>r.n):[]}),
    round:()=>round,total:()=>total,wrongs:()=>wrongs,phase:()=>phase,streak:()=>streak,
    bestStreak:()=>bestStreak,fullRounds:()=>fullRounds,best:()=>best,prevBest:()=>prevBest,
    prevStreak:()=>prevStreak,recStreak:()=>recStreak,recBest:()=>recBest,
    cats:()=>rounds?rounds.map(r=>r.n):[],owner:()=>owner.slice(),words:()=>words.slice(),
    idxOf:ci=>{const o=[];owner.forEach((c,i)=>{if(c===ci)o.push(i)});return o},
    pick:i=>tap(i),
    pickCat:ci=>{const o=[];owner.forEach((c,i)=>{if(c===ci)o.push(i)});o.forEach(i=>tap(i));return o.length},
    solveCat:ci=>doCat(ci),
    solveAll:()=>{let n=0;for(let ci=0;ci<4;ci++){if(!solved[ci]&&doCat(ci))n++}return n},
    wrongTry:()=>doWrong(),
    next:()=>next(),
    finish:()=>{phase='end';msg='خلصت — '+ar(total)+' من ١٢ مجموعة';endAll();render();return true},
    setTotal:n=>{total=n;render();return total},
    setStreak:n=>{bestStreak=n;return bestStreak},
    setFull:n=>{fullRounds=n;return fullRounds},
    restart:()=>{reset();return true},
    freeze:v=>{frozen=!!v},
    card:()=>{const c=q('grEnd');return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=q('grEnd');return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='grEnd',
    hasShare:()=>!!q('grSh'),
    share:()=>{const b=q('grSh');if(b)b.click();return true},
    shareLine:()=>shareLine(),streakLine:()=>streakLine(),bestLine:()=>bestLine(),
    hud:()=>{const a=q('grS'),b=q('grR'),c=q('grW');return (a?a.textContent:'-')+'|'+(b?b.textContent:'-')+'|'+(c?c.textContent:'-')},
    msg:()=>{const m=q('grM');return m?m.textContent:''},
    nextVisible:()=>{const n=q('grNext');return !!n&&n.style.display!=='none'},
    render:()=>{render();return true}
  });

  reset();
});
