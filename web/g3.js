const timerBar=(sec,onEnd)=>{};
const WORDS=['مدرسة','سيارة','طائرة','كمبيوتر','موبايل','شوكولاتة','بطيخ','فراولة','زرافة','دلفين','القاهرة','ملعب','حديقة','عصفور','مكتبة','مستشفى','تلفزيون','ساعة','مفتاح','كرسي','برتقال','تمساح','صاروخ','بنطلون','مطبخ','شباك','حاسوب','مظلة','قطار','شجرة','وردة','ثعلب','غواصة','مصباح','سلحفاة','نافذة','دراجة','حلويات','قمر','نجمة','بحيرة','صحراء','جزيرة','فنجان','مقعد','سنجاب','حصان','ببغاء','فستان','حذاء','ميزان','مسطرة','دفتر','مدفأة','مروحة','غسالة','ثلاجة','سماعة','كاميرا','بركان','شلال','خيمة','قلعة','مدينة','محطة','مطار'];
const nrm=s=>s.replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي');

/* ===== المشنقة ===== */
add('hangman','المشنقة','🪢','ألعاب كلمات','خمّن الكلمة حرف حرف — اختار فئة ومستوى صعوبة، والتلميح بيكشف حرف بس بياخد من قلبك',el=>{
  const RAW={
    animals:'قطة كلب حصان جمل بقرة خروف دجاجة حمامة نملة نحلة عنكبوت تمساح ثعبان سلحفاة زرافة غزالة عصفور فراشة سمكة قرش دلفين حوت بطريق كنغر قرد ضفدع خنزير ماعز بطة وزة نمر غوريلا أرنب ثعلب ذئب دب فيل أسد خفاش سنجاب طاووس بومة عقرب جرادة ديناصور أخطبوط كابوريا',
    food:'فول كشري ملوخية مكرونة شوربة سلطة بطاطس طماطم خيار جزر بصل ثوم ليمون برتقال تفاح موز عنب مانجو فراولة كنافة بسبوسة قطايف عيش جبنة زبدة عسل شاي قهوة عصير سكر ملح شوكولاتة فطير محشي كبدة رز بلح فسيخ بامية',
    places:'مدرسة مستشفى مطار محطة مسجد كنيسة سوق شارع حديقة ملعب سينما متحف مكتبة بحر نهر جبل غابة قرية مدينة برج قلعة جزيرة كهف وادي بستان مزرعة مصنع فندق مطعم كوبري شاطئ صيدلية بنك جراج مستوصف محافظة محكمة',
    things:'كتاب قلم كرسي طاولة سرير باب شباك مفتاح ساعة مراية شنطة جزمة نظارة تليفون تلفزيون راديو مروحة مكنسة ملعقة شوكة سكينة طبق كوباية صينية سجادة مخدة بطانية خزانة شمعة لمبة مكواة مقص مسطرة كشكول محفظة سلسلة خاتم بوتاجاز ترابيزة',
    sport:'كورة تنس سباحة ملاكمة جري مصارعة شطرنج بلياردو بولينج هوكي تزلج سباق رماية جمباز كريكيت اسكواش دارت يوجا كاراتيه جودو مبارزة دراجة مشي قفز',
    jobs:'طبيب مهندس معلم محاسب طباخ سائق نجار حداد خباز صيدلي محامي ممرض فلاح تاجر شرطي جزار حلاق رسام مغني ممثل بحار طيار ساعي مستشار سكرتير كهربائي ميكانيكي محاسبة مبرمجة صحافي مدير مذيع مراسل مصور صباغ سباك قاضي وزير باحث نحات خطاط جراح بيطري مضيف'
  };
  const NAMES={all:'كل الكلمات',animals:'حيوانات',food:'أكل وشرب',places:'أماكن',things:'حاجات',sport:'رياضة',jobs:'مهن'};
  const bank=k=>k==='all'?Object.keys(RAW).reduce((a,x)=>a.concat(RAW[x].split(' ')),[]).filter((v,i,a)=>a.indexOf(v)===i):RAW[k].split(' ');
  const cat=NAMES[store.get('hmcat','all')]?store.get('hmcat','all'):'all';
  const lv=['easy','mid','hard'].includes(store.get('hmlvl','mid'))?store.get('hmlvl','mid'):'mid';
  const lenOk=x=>lv==='easy'?x.length<=4:lv==='hard'?x.length>=6:true;
  let pl=bank(cat).filter(lenOk);
  if(pl.length<6)pl=bank(cat);
  const w=pick(pl),n=[...nrm(w)],L=n.length,MAX={easy:8,mid:6,hard:5}[lv];
  let got=new Set(),wrong=0,fin=false,won=false;
  let streak=store.get('hmstreak',0),wins=store.get('hmwins',0),best=store.get('hmbest',0);
  const AR='ضصثقفغعهخحجشسيبلاتنمكظطذدزرو'.split('');
  const fs=L<=4?34:L<=6?28:L<=8?23:19;
  const svg=`<svg viewBox="0 0 150 150" width="150" height="150" style="max-width:150px;display:block"><g stroke="#9a89e0" stroke-width="6" stroke-linecap="round" opacity=".5"><line x1="16" y1="140" x2="94" y2="140"/><line x1="40" y1="140" x2="40" y2="16"/><line x1="40" y1="16" x2="106" y2="16"/><line x1="106" y1="16" x2="106" y2="34"/></g><g stroke="#ff6b6b" stroke-width="5" stroke-linecap="round" fill="none"><circle id="hg1" cx="106" cy="49" r="13" style="opacity:0;transition:opacity .18s"/><line id="hg2" x1="106" y1="63" x2="106" y2="98" style="opacity:0;transition:opacity .18s"/><line id="hg3" x1="106" y1="72" x2="87" y2="88" style="opacity:0;transition:opacity .18s"/><line id="hg4" x1="106" y1="72" x2="125" y2="88" style="opacity:0;transition:opacity .18s"/><line id="hg5" x1="106" y1="98" x2="89" y2="122" style="opacity:0;transition:opacity .18s"/><line id="hg6" x1="106" y1="98" x2="123" y2="122" style="opacity:0;transition:opacity .18s"/></g></svg>`;
  el.innerHTML=`<div class="row" style="gap:5px">${Object.keys(NAMES).map(k=>`<button class="tab ${cat===k?'on':''}" data-cat="${k}" style="font-size:12px;padding:6px 9px;margin:0">${NAMES[k]}</button>`).join('')}</div><div class="row" style="gap:6px;margin-top:6px">${[['easy','سهل'],['mid','عادي'],['hard','صعب']].map(([k,x])=>`<button class="tab ${lv===k?'on':''}" data-lv="${k}" style="font-size:12px;padding:6px 12px;margin:0">${x}</button>`).join('')}</div><div class="panel" id="hpanel" style="padding:8px 8px 12px"><div style="display:flex;justify-content:center">${svg}</div><div id="hw" style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;direction:rtl;margin:6px 0 12px;min-height:${fs+8}px"></div><div id="hlives" style="display:flex;gap:7px;justify-content:center;margin:2px 0 10px"></div><div id="hmeta" class="muted" style="font-size:12.5px"></div></div><div class="kb" id="hkb">${AR.map(c=>`<button data-c="${c}">${c}</button>`).join('')}</div><div class="row" id="hrow" style="margin-top:10px;gap:8px"><button class="btn sm alt" id="hhint" style="margin:0;font-size:14px;padding:9px 14px">تلميح حرف</button><button class="btn sm alt" id="hnew" style="margin:0;font-size:14px;padding:9px 14px">كلمة جديدة</button></div><div id="hend" class="panel" style="display:none"></div>`;
  const q=s=>el.querySelector(s);
  const wEl=q('#hw'),kbEl=q('#hkb'),livesEl=q('#hlives'),metaEl=q('#hmeta'),endEl=q('#hend');
  const tiles=[...w].map((ch,i)=>{const s=document.createElement('span');s.style.cssText='display:inline-flex;align-items:center;justify-content:center;font-weight:800;border-bottom:3px solid #ffffff3d;border-radius:4px;line-height:1.4;min-width:'+(fs>24?24:20)+'px;padding:0 1px';s.style.fontSize=fs+'px';s.textContent='';wEl.appendChild(s);return s});
  const dots=[];for(let i=0;i<MAX;i++){const d=document.createElement('span');d.style.cssText='width:12px;height:12px;border-radius:50%;background:#ff6b6b;box-shadow:0 0 8px #ff6b6b66';livesEl.appendChild(d);dots.push(d)}
  const sync=()=>{
    const shown=wrong<=0?0:Math.min(6,Math.ceil(wrong/MAX*6));
    for(let i=1;i<=6;i++)q('#hg'+i).style.opacity=i<=shown?1:0;
    tiles.forEach((s,i)=>{const on=got.has(n[i])||fin;s.textContent=on?[...w][i]:'';s.style.color=got.has(n[i])?'#5dff9a':'#fff';s.style.borderBottomColor=on?'#5dff9a55':'#ffffff3d'});
    const left=Math.max(0,MAX-wrong);
    dots.forEach((d,i)=>{d.style.background=i<left?'#ff6b6b':'#ffffff1f';d.style.boxShadow=i<left?'0 0 8px #ff6b6b66':'none'});
    [...kbEl.children].forEach(b=>{const c=b.dataset.c,used=got.has(c);b.disabled=used||fin;b.style.background=used?(n.includes(c)?'#2e7d5b':'#7a2b2b'):'';b.style.color=used?'#fff':''});
    metaEl.innerHTML=`${NAMES[cat]} · ${L} حروف · سلسلة <b class="gold">${streak}</b> · أحسن سلسلة ${best}`;
    q('#hhint').style.display=fin?'none':'';q('#hrow').style.display=fin?'none':'';kbEl.style.display=fin?'none':'';
  };
  const endPanel=()=>{
    endEl.style.display='block';
    endEl.innerHTML=`<div class="big ${won?'good':'bad'}">${won?'كسبت!':'خسرت'}</div><div class="muted" style="margin:8px 0 6px">الكلمة كانت <b style="color:#fff;font-size:19px">${w}</b></div><div class="muted" style="font-size:13px">سلسلة ${streak} · كسبت ${wins} مرة</div><div class="row" style="margin-top:12px;gap:8px"><button class="btn sm" id="hagain" style="margin:0;font-size:15px;padding:10px 16px">كلمة جديدة</button><button class="btn sm alt" id="hshare" style="margin:0;font-size:15px;padding:10px 16px">شارك نتيجتك</button></div>`;
    q('#hagain').onclick=()=>openGame('hangman');
    q('#hshare').onclick=()=>shareResult('hangman',won?`كسبت «${w}» في المشنقة وفاضلي ${MAX-wrong} قلوب · سلسلة ${streak}`:`مقدرتش أخمّن «${w}» في المشنقة`);
  };
  const finish=ok=>{fin=true;won=ok;
    if(ok){streak++;wins++;if(streak>best)best=streak;store.set('hmstreak',streak);store.set('hmwins',wins);store.set('hmbest',best);beep(900,.12)}
    else{streak=0;store.set('hmstreak',0);beep(160,.4,'sawtooth')}
    endPanel()};
  const check=()=>{if(fin)return;if([...n].every(c=>got.has(c)))finish(true);else if(wrong>=MAX)finish(false)};
  const press=c=>{if(fin||got.has(c))return;got.add(c);const hit=n.includes(c);if(!hit)wrong++;beep(hit?820:240,.07);check();sync()};
  [...kbEl.children].forEach(b=>b.onclick=()=>press(b.dataset.c));
  q('#hhint').onclick=()=>{if(fin)return;const left=[...new Set(n)].filter(c=>!got.has(c));if(!left.length)return;got.add(pick(left));wrong++;beep(520,.08);check();sync()};
  q('#hnew').onclick=()=>openGame('hangman');
  el.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{store.set('hmcat',b.dataset.cat);openGame('hangman')});
  el.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{store.set('hmlvl',b.dataset.lv);openGame('hangman')});
  window.__hm=()=>({w,n,got,wrong,MAX,cat,lv,pool:()=>pl.length,fin:()=>fin,won:()=>won,streak:()=>streak,wins:()=>wins,
    tiles:()=>tiles.map(t=>t.textContent),parts:()=>[1,2,3,4,5,6].filter(i=>q('#hg'+i).style.opacity==='1').length,
    keys:()=>[...kbEl.children].map(b=>({c:b.dataset.c,dis:b.disabled})),
    press:c=>{const b=[...kbEl.children].find(x=>x.dataset.c===c);if(b)b.click()},
    hint:()=>{const b=q('#hhint');if(b&&b.style.display!=='none')b.click()},
    endShown:()=>endEl.style.display!=='none',endText:()=>endEl.textContent});
  sync();
});

/* ===== رتّب الحروف ===== */
add('scramble','رتّب الحروف','🔤','ألعاب كلمات','دوس على الحروف بالترتيب وكمّل الكلمة — أكبر عدد كلمات في 60 ثانية (3 مستويات)',el=>{
  const LVN={easy:'سهل',mid:'عادي',hard:'صعب'};
  const pool=l=>WORDS.filter(w=>l==='easy'?w.length<=4:l==='mid'?w.length===5:w.length>=6);
  const bestOf=l=>{const v=store.get('scbest_'+l,0);return typeof v==='number'?v:0};
  let lv=store.get('sclvl','mid')||'mid';
  let sc=0,streak=0,over=false,phase='play',word='',tiles=[],placed=[],cdStop=null,left=60,msg='';
  const STYLE=`<style>
#scrroot{max-width:360px;margin:0 auto}
#scrroot *{box-sizing:border-box}
#scrroot .tabs{display:flex;gap:6px;margin-bottom:8px}
#scrroot .tab{flex:1 1 0;padding:8px 0;border-radius:12px;border:2px solid #ffffff1f;background:#ffffff10;color:#cfc7e8;font-size:13.5px;font-family:inherit;cursor:pointer}
#scrroot .tab.on{background:#ffd54a;color:#241a4a;border-color:#ffd54a;font-weight:700}
#scrroot .hud{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));text-align:center;font-size:12.5px;padding:8px 6px;border-radius:16px;background:#ffffff0d;border:1px solid #ffffff14}
#scrroot .bar{height:6px;border-radius:6px;background:#ffffff18;margin:8px 0 8px;overflow:hidden}
#scrroot .bar i{display:block;height:100%;background:linear-gradient(90deg,#4fc3f7,#ffd54a);width:100%}
#scrroot .slots{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;min-height:50px;align-items:center;margin:4px 0 10px}
#scrroot .slot{width:38px;height:46px;border-radius:10px;background:#ffffff0f;border:2px solid #ffffff20;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:800;color:#fff}
#scrroot .slot.f{border-color:#ffd54a;background:#ffd54a1f;cursor:pointer}
#scrroot .tray{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:2px 0 8px}
#scrroot .tl{width:44px;height:50px;border-radius:12px;background:linear-gradient(180deg,#ffffff,#ded7f5);color:#241a4a;font-size:22px;font-weight:800;border:0;box-shadow:0 5px 0 #8f86b8,0 8px 14px #0006;font-family:inherit;cursor:pointer;padding:0}
#scrroot .tl.used{opacity:.2;pointer-events:none;box-shadow:none}
#scrroot .msg{text-align:center;min-height:26px;font-size:15px;margin-top:2px}
#scrroot .tools{display:flex;gap:8px;margin-top:6px}
#scrroot .tools button{flex:1 1 0;white-space:nowrap;font-size:13.5px;padding:10px 4px;border-radius:12px;border:2px solid #ffffff22;background:#ffffff0d;color:#cfc7e8;font-family:inherit;cursor:pointer}
@keyframes scshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
#scrroot .slots.bad{animation:scshake .3s}
</style>`;
  const paint=()=>{
    const S=$('#scslots',el),T=$('#sctray',el);
    if(S)S.innerHTML=Array.from({length:word.length},(_,i)=>`<div class="slot ${placed[i]?'f':''}" data-p="${i}">${placed[i]?placed[i].ch:''}</div>`).join('');
    if(S)$$('.slot.f',S).forEach(d=>d.onclick=()=>undo());
    if(T)T.innerHTML=tiles.map((t,i)=>`<button class="tl ${t.used?'used':''}" data-i="${i}">${t.ch}</button>`).join('');
    if(T)$$('.tl',T).forEach(b=>b.onclick=()=>tap(+b.dataset.i));
    const s=$('#scs',el);if(s)s.textContent=sc;
    const b=$('#scb',el);if(b)b.textContent=bestOf(lv);
    const m=$('#scm',el);if(m)m.innerHTML=msg;
  };
  const render=()=>{
    el.innerHTML=STYLE+`<div id="scrroot">
      <div class="tabs">${[['easy','سهل'],['mid','عادي'],['hard','صعب']].map(([k,n])=>`<button class="tab ${lv===k?'on':''}" data-lv="${k}">${n}</button>`).join('')}</div>
      <div class="hud"><span>الوقت <b class="gold" id="sct" style="font-size:18px">60</b></span><span>نقط <b class="gold" id="scs" style="font-size:18px">0</b></span><span>أحسن <b id="scb" style="font-size:18px">${bestOf(lv)}</b></span></div>
      <div class="bar"><i id="scbar"></i></div>
      <div class="slots" id="scslots"></div>
      <div class="tray" id="sctray"></div>
      <div class="msg" id="scm"></div>
      <div class="tools"><button id="sch">تلميح -1</button><button id="sck">تخطي -1</button></div>
    </div>`;
    $$('[data-lv]',el).forEach(b=>b.onclick=()=>{if(over)return;store.set('sclvl',b.dataset.lv);openGame('scramble')});
    $('#sch',el).onclick=()=>hint();
    $('#sck',el).onclick=()=>skip();
    paint();
  };
  const newWord=()=>{
    const pl=pool(lv);
    let w=pick(pl),n=0;
    while(w===word&&n++<10)w=pick(pl);
    word=w;
    const chars=[...word];
    const mk=ord=>ord.map(i=>({ch:chars[i],used:false}));
    tiles=mk(shuffle(chars.map((_,i)=>i)));
    for(let k=0;k<12;k++){
      if(tiles.map(t=>t.ch).join('')!==word)break;
      tiles=mk(shuffle(chars.map((_,i)=>i)));
    }
    placed=[];msg='';phase='play';paint();
  };
  const undo=()=>{
    if(over||phase!=='play'||!placed.length)return;
    const p=placed.pop();if(tiles[p.i])tiles[p.i].used=false;paint();
  };
  const tap=i=>{
    if(over||phase!=='play')return;
    const t=tiles[i];if(!t||t.used)return;
    if(placed.length>=word.length)return;
    t.used=true;placed.push({ch:t.ch,i});paint();
    if(placed.length===word.length)check();
  };
  const check=()=>{
    const guess=placed.map(p=>p.ch).join('');
    if(guess===word){
      sc++;streak++;
      let extra='';
      if(streak%5===0){sc+=2;extra=' · مكافأة 5 ورا بعض 2 نقط'}
      msg=`<b class="good">صح!</b>${streak>1?' سلسلة '+streak:''}${extra}`;
      beep(900,.12);phase='wait';paint();
      later(420,()=>{if(!over)newWord()});
    }else{
      streak=0;msg='<b class="bad">مش صح</b> — جرّب ترتيب تاني';buzz(60);beep(220,.1);
      const S=$('#scslots',el);if(S){S.classList.add('bad');later(320,()=>{if(S)S.classList.remove('bad')})}
      placed=[];tiles.forEach(t=>{t.used=false});paint();
    }
  };
  const hint=()=>{
    if(over||phase!=='play'||!word)return;
    const p=placed[0];
    if(p&&p.ch===word[0]){msg='أول حرف ظاهر خلاص';paint();return}
    sc=Math.max(0,sc-1);
    placed=[];tiles.forEach(t=>{t.used=false});
    const idx=tiles.findIndex(t=>t.ch===word[0]);
    if(idx>=0){tiles[idx].used=true;placed.push({ch:tiles[idx].ch,i:idx})}
    msg=`<b class="gold">تلميح:</b> أول حرف هو ${word[0]} · الكلمة ${word.length} حروف`;paint();
  };
  const skip=()=>{
    if(over||phase!=='play'||!word)return;
    sc=Math.max(0,sc-1);streak=0;
    msg=`الكلمة كانت <b class="gold">${word}</b>`;phase='wait';paint();
    const w0=word;
    later(950,()=>{if(!over&&word===w0)newWord()});
  };
  const end=()=>{
    over=true;phase='over';
    if(cdStop){cdStop();cdStop=null}
    const prev=bestOf(lv),rec=sc>prev;
    if(rec)store.set('scbest_'+lv,sc);
    el.innerHTML=`<div id="scrroot"><div class="panel pop" style="padding:18px"><div class="big gold">${sc} كلمة</div><div class="muted" style="margin-top:8px">في 60 ثانية · مستوى ${LVN[lv]}</div><div class="muted" style="font-size:13px;margin-top:4px">${rec?'رقم قياسي جديد':'أحسن نتيجة ليك '+prev}</div><div class="row" style="margin-top:14px;gap:8px"><button class="btn sm" id="sca" style="margin:0">العب تاني</button><button class="btn sm alt" id="scsh" style="margin:0">شارك نتيجتك</button></div></div></div>`;
    $('#sca',el).onclick=()=>start();
    $('#scsh',el).onclick=()=>shareResult('scramble',`رتّبت ${sc} كلمة في 60 ثانية على مستوى ${LVN[lv]} في «رتّب الحروف» — العب على الفحل جيمنج`);
  };
  const onKey=e=>{
    if(over||phase!=='play')return;
    if(e.key==='Backspace'){e.preventDefault();undo();return}
    if(e.key&&e.key.length===1){
      const i=tiles.findIndex(t=>!t.used&&t.ch===e.key);
      if(i>=0)tap(i);
    }
  };
  const start=()=>{
    if(cdStop){cdStop();cdStop=null}
    sc=0;streak=0;over=false;phase='play';word='';tiles=[];placed=[];msg='';left=60;
    render();
    cdStop=countdown(60,t=>{
      left=t;
      const x=$('#sct',el);if(x)x.textContent=t;
      const b=$('#scbar',el);if(b)b.style.width=Math.max(0,Math.min(100,t/60*100))+'%';
    },()=>{end()});
    window.removeEventListener('keydown',onKey);
    window.addEventListener('keydown',onKey);
    onLeave(()=>window.removeEventListener('keydown',onKey));
    newWord();
  };
  window.__scr=()=>({word:()=>word,sc:()=>sc,streak:()=>streak,over:()=>over,phase:()=>phase,left:()=>left,
    tiles:()=>tiles.map(t=>({ch:t.ch,used:t.used})),placed:()=>placed.map(p=>p.ch),
    tap:i=>tap(i),undo:()=>undo(),hint:()=>hint(),skip:()=>skip(),end:()=>end(),start:()=>start(),
    again:()=>{const b=$('#sca',el);if(b)b.click()},
    tray:()=>$$('.tl',el),slots:()=>$$('.slot',el),msg:()=>msg,best:()=>bestOf(lv),lv:()=>lv,
    words:l=>pool(l).length});
  start();
});

/* ===== اختبارات ===== */
function quiz(id,name,icon,desc,data,make,cat){
  add(id,name,icon,cat||'ألعاب كلمات',desc,el=>{
    const qs=shuffle(data);let i=0,sc=0;
    const show=()=>{if(i>=qs.length){el.innerHTML=`<div class="panel"><div class="muted">النتيجة</div><div class="huge gold">${sc} / ${qs.length}</div></div><button class="btn" id="a">تاني</button>`;$('#a').onclick=()=>openGame(id);return}
      const [q,ok,opts]=make(qs[i],data);const os=shuffle([ok,...opts]);
      el.innerHTML=`<div class="panel"><div class="muted">${i+1} / ${qs.length} · نقاطك ${sc}</div><div class="big" style="line-height:1.7">${q}</div></div><div class="opts">${os.map(o=>`<button class="opt">${o}</button>`).join('')}</div>`;
      $$('.opt').forEach(b=>b.onclick=()=>{$$('.opt').forEach(x=>{x.onclick=null;if(x.textContent===ok)x.classList.add('ok')});if(b.textContent===ok){sc++;beep(900,.1)}else{b.classList.add('no');beep(200,.2)}later(1100,()=>{i++;show()})})};show();
  });
}
const TRIVIA=[
['عاصمة مصر؟','القاهرة',['الإسكندرية','الجيزة','أسوان']],['أكبر كوكب في المجموعة الشمسية؟','المشتري',['زحل','الأرض','المريخ']],['كم لاعب في فريق كرة القدم داخل الملعب؟','11',['10','9','12']],
['مين رسم الموناليزا؟','ليوناردو دا فينشي',['بيكاسو','فان جوخ','مايكل أنجلو']],['أسرع حيوان بري؟','الفهد',['الأسد','الحصان','الغزال']],['كم عدد قلوب الأخطبوط؟','3',['1','2','4']],
['الكوكب الأحمر؟','المريخ',['الزهرة','عطارد','نبتون']],['كم عدد قارات العالم؟','7',['5','6','8']],['مين فاز بكأس العالم 2022؟','الأرجنتين',['فرنسا','البرازيل','كرواتيا']],
['أكبر دولة بالمساحة؟','روسيا',['الصين','كندا','أمريكا']],['أكبر محيط؟','الهادئ',['الأطلسي','الهندي','المتجمد']],['عاصمة اليابان؟','طوكيو',['كيوتو','أوساكا','سيول']],
['عاصمة السعودية؟','الرياض',['جدة','مكة','الدمام']],['عاصمة فرنسا؟','باريس',['ليون','مارسيليا','بروكسل']],['كم ضلع للمسدس؟','6',['5','7','8']],['12 × 12 = ؟','144',['124','132','156']],
['أعلى جبل في العالم؟','إيفرست',['K2','كليمنجارو','مونت بلان']],['أقرب كوكب للشمس؟','عطارد',['الزهرة','الأرض','المريخ']],['الهرم الأكبر موجود في؟','الجيزة',['الأقصر','أسوان','سقارة']],
['لقب "الفرعون المصري" لأي لاعب؟','محمد صلاح',['محمد أبو تريكة','أحمد حسام ميدو','محمد النني']],['كم لاعب في فريق السلة داخل الملعب؟','5',['6','7','4']],['أزرق + أصفر = ؟','أخضر',['بنفسجي','برتقالي','بني']],
['كم عدد حروف اللغة العربية؟','28',['26','29','30']],['مين مؤلف مانجا جوجوتسو كايسن؟','غيغي أكوتامي',['ماساشي كيشيموتو','إيتشيرو أودا','أكيرا تورياما']],['خريطة الصحراء في ببجي موبايل اسمها؟','ميرامار',['إيرانجل','سانهوك','فيكندي']],
['أكبر صحراء حارة في العالم؟','الصحراء الكبرى',['صحراء جوبي','صحراء كالاهاري','صحراء الربع الخالي']],['كم يوم في السنة العادية؟','365',['360','364','366']],['الغاز اللي بنتنفسه؟','الأكسجين',['النيتروجين','الهيدروجين','الهيليوم']],
['أطول نهر في أفريقيا؟','النيل',['الكونغو','النيجر','الزامبيزي']],['كم لون في قوس قزح؟','7',['5','6','8']],['عاصمة تركيا؟','أنقرة',['إسطنبول','إزمير','بورصة']],['كم عدد أضلاع المثلث؟','3',['4','5','6']],['عاصمة ألمانيا؟','برلين',['ميونخ','فرانكفورت','هامبورج']],['عاصمة إيطاليا؟','روما',['ميلانو','نابولي','فلورنسا']],['عاصمة إسبانيا؟','مدريد',['برشلونة','إشبيلية','فالنسيا']],['عاصمة المغرب؟','الرباط',['الدار البيضاء','مراكش','فاس']],['عاصمة الإمارات؟','أبوظبي',['دبي','الشارقة','العين']],['أكبر قارة في العالم؟','آسيا',['أفريقيا','أوروبا','أمريكا الشمالية']],['أصغر كوكب في المجموعة الشمسية؟','عطارد',['المريخ','الزهرة','أورانوس']],['إيه الغاز اللي بنتنفسه عشان نعيش؟','الأكسجين',['النيتروجين','ثاني أكسيد الكربون','الهيليوم']],['كم دقيقة في الساعة؟','60',['50','100','30']],['أسرع طائر في العالم؟','الشاهين',['النسر','الطاووس','البجع']],['كم عدد أسنان الإنسان البالغ؟','32',['28','30','36']],['أكبر عضو في جسم الإنسان؟','الجلد',['الكبد','القلب','الرئة']],['في أي بلد برج إيفل؟','فرنسا',['إيطاليا','إسبانيا','ألمانيا']],['كم لاعب بيلعب من فريق السلة جوه الملعب؟','5',['6','7','11']],['إيه اللغة الرسمية في البرازيل؟','البرتغالية',['الإسبانية','الإنجليزية','الفرنسية']],['أي عنصر رمزه H؟','الهيدروجين',['الهيليوم','الحديد','الزئبق']],['كم يوم في شهر فبراير في السنة العادية؟','28',['29','30','31']],['مين أول إنسان مشى على القمر؟','نيل أرمسترونج',['يوري جاجارين','باز ألدرين','جون جلين']]];
quiz('trivia','أسئلة عامة','❓','معلومات وثقافة',TRIVIA,d=>d);
const PROV=[['الصبر','مفتاح الفرج'],['من جدّ','وجد'],['العلم في الصغر','كالنقش على الحجر'],['الوقت','كالسيف إن لم تقطعه قطعك'],['الجار','قبل الدار'],['الطيور على أشكالها','تقع'],['إن كان الكلام من فضة','فالسكوت من ذهب'],['اطلب العلم','ولو في الصين'],['الحاجة','أم الاختراع'],['ما حك جلدك','مثل ظفرك'],['يد واحدة','لا تصفق'],['الصديق وقت','الضيق'],['جاء يكحلها','فأعماها'],['كل تأخيرة','فيها خيرة'],['في التأني','السلامة وفي العجلة الندامة'],['العصفور في اليد','خير من عشرة على الشجرة'],['درهم وقاية','خير من قنطار علاج'],['لكل مجتهد','نصيب'],['من زرع','حصد'],['قل خيرًا','أو اصمت'],['القناعة','كنز لا يفنى'],['خير الكلام','ما قل ودل'],['الوقاية','خير من العلاج'],['إيد واحدة','ما تصقفش'],['اللي يزرع','يحصد'],['الغايب','عذره معاه'],['رب ضارة','نافعة']];
quiz('proverb','أمثال عربية','📜','أمثال عربية',PROV,(x,d)=>{const w=shuffle(d.filter(y=>y!==x)).slice(0,3).map(y=>y[1]);return ['كمّل المثل: «'+x[0]+' ...»',x[1],w]});

/* ===== ثعبان ===== */
add('snake','الثعبان','🐍','ألعاب أركيد','سوايب أو أزرار',el=>{
  const S=15,Z=20,W=300;let sn=[[7,7],[6,7],[5,7]],d=[1,0],nd=[1,0],f=[10,7],sc=0,dead=false;const md=store.get('snmode','wall'),BK=()=>md==='wall'?'snbest':md==='wrap'?'snbest_wrap':'snbest_rocks',best=store.get(BK(),0);let gold=null,gAge=0,shk=0,pop=[];
  el.innerHTML=`<div class="row">${[['wall','جدران 🧱'],['wrap','من غير جدران 🌀'],['rocks','عوائق 🪨']].map(([k,n])=>`<button class="tab ${md===k?'on':''}" data-md="${k}">${n}</button>`).join('')}</div><div class="panel row" style="justify-content:space-around"><span>النقاط <b class="gold big" id="s">0</b></span><span class="gold">الأفضل <b>${best}</b></span></div><div class="row"><canvas id="cv" width="${W}" height="${W}" style="width:100%;max-width:320px;display:block;margin:0 auto;border-radius:14px;touch-action:none;box-shadow:0 8px 22px #00000066"></canvas></div><div class="row" style="direction:ltr"><button class="btn sm alt" data-d="0,-1">⬆️</button></div><div class="row" style="direction:ltr"><button class="btn sm alt" data-d="-1,0">⬅️</button><button class="btn sm alt" data-d="0,1">⬇️</button><button class="btn sm alt" data-d="1,0">➡️</button></div><button class="btn" id="r">من الأول</button>`;
  const rocks=[];if(md==='rocks'){while(rocks.length<10){const p=[rand(S),rand(S)];if(p[0]>=2&&p[0]<=12&&p[1]>=5&&p[1]<=9)continue;if(rocks.some(q=>q[0]===p[0]&&q[1]===p[1]))continue;rocks.push(p)}}
  const onRock=p=>rocks.some(q=>q[0]===p[0]&&q[1]===p[1]);
  const cv=$('#cv'),c=cv.getContext('2d');
  const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const turn=(x,y)=>{if(x!==-d[0]||y!==-d[1])nd=[x,y]};
  $$('[data-md]',el).forEach(b=>b.onclick=()=>{store.set('snmode',b.dataset.md);openGame('snake')});
  $$('button[data-d]').forEach(b=>b.onclick=()=>{const [x,y]=b.dataset.d.split(',').map(Number);turn(x,y)});
  listen(document,'keydown',e=>{const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(m)turn(...m)});
  let sx,sy;cv.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY;e.preventDefault()},{passive:false});
  cv.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>Math.abs(dy))turn(Math.sign(dx),0);else turn(0,Math.sign(dy))});
  const apple=(x,y,r,t)=>{const pu=1+.09*Math.sin(t/190);c.save();c.translate(x,y);c.scale(pu,pu);
    c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(0,r*.75,r*.8,r*.32,0,0,7);c.fill();
    const ag=c.createRadialGradient(-r*.3,-r*.35,r*.2,0,0,r*1.1);
    ag.addColorStop(0,'#ff8a80');ag.addColorStop(.5,'#e53935');ag.addColorStop(1,'#8e0000');
    c.fillStyle=ag;c.beginPath();c.arc(-r*.22,0,r*.85,0,7);c.fill();c.beginPath();c.arc(r*.22,0,r*.85,0,7);c.fill();
    c.fillStyle='#ffffff55';c.beginPath();c.ellipse(-r*.35,-r*.3,r*.24,r*.14,-.6,0,7);c.fill();
    c.strokeStyle='#6d4c41';c.lineWidth=2.4;c.beginPath();c.moveTo(0,-r*.85);c.lineTo(r*.12,-r*1.35);c.stroke();
    c.fillStyle='#43a047';c.beginPath();c.ellipse(r*.55,-r*1.3,r*.42,r*.22,-.5,0,7);c.fill();c.restore()};
  const star=(x,y,r,t)=>{const pu=1+.12*Math.sin(t/150);c.save();c.translate(x,y);c.scale(pu,pu);
    c.shadowColor='#ffd54a';c.shadowBlur=14;
    const sg=c.createLinearGradient(-r,-r,r,r);sg.addColorStop(0,'#fff9c4');sg.addColorStop(.5,'#ffd54a');sg.addColorStop(1,'#f9a825');
    c.fillStyle=sg;c.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rad=k%2?r*.45:r;c.lineTo(Math.cos(a)*rad,Math.sin(a)*rad)}c.closePath();c.fill();
    c.shadowBlur=0;c.restore()};
  const rock=(x,y,r)=>{c.save();c.translate(x,y);
    c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(0,r*.6,r*.9,r*.3,0,0,7);c.fill();
    const rg=c.createLinearGradient(-r,-r,r,r);rg.addColorStop(0,'#b0bec5');rg.addColorStop(.55,'#78909c');rg.addColorStop(1,'#37474f');
    c.fillStyle=rg;c.beginPath();c.moveTo(-r*.9,r*.5);c.lineTo(-r*.5,-r*.75);c.lineTo(r*.35,-r*.9);c.lineTo(r*.92,r*.2);c.lineTo(r*.5,r*.7);c.closePath();c.fill();
    c.strokeStyle='#263238';c.lineWidth=1.2;c.stroke();
    c.fillStyle='#ffffff44';c.beginPath();c.moveTo(-r*.4,-r*.5);c.lineTo(r*.2,-r*.62);c.lineTo(-r*.1,-r*.1);c.closePath();c.fill();c.restore()};
  const draw=()=>{const t=performance.now();
    c.setTransform(1,0,0,1,0,0);
    const bg=c.createLinearGradient(0,0,W,W);
    bg.addColorStop(0,'#122a33');bg.addColorStop(.5,'#0c1d26');bg.addColorStop(1,'#08141b');
    c.fillStyle=bg;c.fillRect(0,0,W,W);
    for(let r2=0;r2<S;r2++)for(let q=0;q<S;q++){if((r2+q)%2===0){c.fillStyle='rgba(255,255,255,.028)';c.fillRect(q*Z,r2*Z,Z,Z)}}
    c.strokeStyle='rgba(120,220,180,.07)';c.lineWidth=1;
    for(let i=1;i<S;i++){c.beginPath();c.moveTo(i*Z,0);c.lineTo(i*Z,W);c.stroke();c.beginPath();c.moveTo(0,i*Z);c.lineTo(W,i*Z);c.stroke()}
    const vg=c.createRadialGradient(W/2,W/2,W*.28,W/2,W/2,W*.78);
    vg.addColorStop(0,'#00000000');vg.addColorStop(1,'#00000088');
    c.fillStyle=vg;c.fillRect(0,0,W,W);
    c.save();
    if(shk>0){c.translate((Math.random()-.5)*shk,(Math.random()-.5)*shk);shk*=.86;if(shk<.5)shk=0}
    rocks.forEach(p=>rock(p[0]*Z+Z/2,p[1]*Z+Z/2,Z*.44));
    if(gold)star(gold[0]*Z+Z/2,gold[1]*Z+Z/2,Z*.46,t);
    apple(f[0]*Z+Z/2,f[1]*Z+Z/2,Z*.40,t);
    const n=sn.length;
    sn.forEach((p,i)=>{
      const x=p[0]*Z+1.5,y=p[1]*Z+1.5,w=Z-3,tt=n>1?i/(n-1):0;
      c.save();
      if(i===0){c.shadowColor='#ffd54a';c.shadowBlur=12}
      const sg2=c.createLinearGradient(x,y,x+w,y+w);
      if(i===0){sg2.addColorStop(0,'#ffe082');sg2.addColorStop(1,'#ffa000')}
      else{const hu=150-tt*55;sg2.addColorStop(0,'hsl('+hu+',72%,60%)');sg2.addColorStop(1,'hsl('+hu+',68%,34%)')}
      c.fillStyle=sg2;rr(x,y,w,w,i===0?7:5.5);c.fill();
      c.shadowBlur=0;
      c.strokeStyle='rgba(0,0,0,.38)';c.lineWidth=1;c.stroke();
      c.fillStyle='rgba(255,255,255,.20)';rr(x+2.5,y+2.5,w-5,3.6,2);c.fill();
      c.restore();
      if(i===0){
        const hx=p[0]*Z+Z/2,hy=p[1]*Z+Z/2,ox=-d[1]*4.4,oy=-d[0]*4.4,fx=d[0]*3.4,fy=d[1]*3.4;
        [[ox,oy],[-ox,-oy]].forEach(o=>{
          c.fillStyle='#fff';c.beginPath();c.arc(hx+o[0]+fx,hy+o[1]+fy,3.1,0,7);c.fill();
          c.fillStyle='#1b1b1b';c.beginPath();c.arc(hx+o[0]+fx+d[0]*1.3,hy+o[1]+fy+d[1]*1.3,1.5,0,7);c.fill();
        });
      }
    });
    for(let i=pop.length-1;i>=0;i--){const q=pop[i];q.y-=.9;q.l--;if(q.l<=0){pop.splice(i,1);continue}
      c.globalAlpha=Math.min(1,q.l/12);c.fillStyle='#ffd54a';c.font='bold 17px sans-serif';c.textAlign='center';c.fillText(q.txt,q.x,q.y);c.globalAlpha=1}
    if(dead){
      c.fillStyle='rgba(4,8,16,.74)';rr(34,96,232,108,18);c.fill();
      c.strokeStyle='#ffffff33';c.lineWidth=1.5;c.stroke();
      c.textAlign='center';c.fillStyle='#ffd54a';c.font='bold 22px sans-serif';c.fillText('خسرت!',150,134);
      c.fillStyle='#e3f2fd';c.font='bold 16px sans-serif';c.fillText('نقاطك: '+sc,150,166);
      c.fillStyle='#90caf9';c.font='13px sans-serif';c.fillText('دوس من الأول',150,190);
    }
    c.restore()};
  const tick=()=>{if(dead)return;d=nd;let h=[sn[0][0]+d[0],sn[0][1]+d[1]];if(md==='wrap')h=[(h[0]+S)%S,(h[1]+S)%S];if(h[0]<0||h[1]<0||h[0]>=S||h[1]>=S||sn.some(p=>p[0]===h[0]&&p[1]===h[1])||onRock(h)){dead=true;beep(150,.5,'sawtooth');shk=10;if(sc>best)store.set(BK(),sc);draw();return}
    sn.unshift(h);if(gold){gAge++;if(gAge>45)gold=null}
    if(gold&&h[0]===gold[0]&&h[1]===gold[1]){sc+=3;gold=null;$('#s').textContent=sc;beep(1100,.08);sn.push(sn[sn.length-1].slice());pop.push({x:h[0]*Z+Z/2,y:h[1]*Z,l:24,txt:'+3'})}
    if(h[0]===f[0]&&h[1]===f[1]){sc++;$('#s').textContent=sc;beep(800,.05);pop.push({x:h[0]*Z+Z/2,y:h[1]*Z,l:24,txt:'+1'});do{f=[rand(S),rand(S)]}while(sn.some(p=>p[0]===f[0]&&p[1]===f[1])||onRock(f));if(!gold&&sc%4===0){do{gold=[rand(S),rand(S)]}while(sn.some(p=>p[0]===gold[0]&&p[1]===gold[1])||onRock(gold)||(gold[0]===f[0]&&gold[1]===f[1]));gAge=0}}else sn.pop();draw()};
  window.__sk=()=>({rocks,onRock,sn:()=>sn,gold:()=>gold,md,turn,tick,dead:()=>dead,f:()=>f,sc:()=>sc});
  const loop=()=>{tick();if(!dead)later(Math.max(60,125-sc*3),loop)};later(125,loop);draw();$('#r').onclick=()=>openGame('snake');
});
add('2048','2048','🔢','ألعاب أركيد','اسحب بإصبعك أو استخدم الأسهم لضم الأرقام',el=>{
  const N=4,W=332,PAD=10,GAP=8,S=(W-PAD*2-GAP*(N-1))/N;
  const px=i=>PAD+i*(S+GAP);
  const coord=(d,i,k)=>d==='L'?[i,k]:d==='R'?[i,N-1-k]:d==='U'?[k,i]:[N-1-k,i];
  let g=Array.from({length:N},()=>Array(N).fill(0)),sc=0,best=store.get('b2048',0),undos=3,hist=null,dead=false,won=false,anim=null,pop=null;
  const COLS={2:['#f5efe6','#ded2bf','#4a3f31'],4:['#f1e7d3','#d9cbae','#4a3f31'],8:['#f8bb8c','#ee9350','#fff8ef'],16:['#f8a371','#ef7838','#fff8ef'],32:['#f88063','#ee5832','#fff8ef'],64:['#f4613c','#d73d18','#fff8ef'],128:['#f2d47c','#e5ba3f','#fff8ef'],256:['#f1cf66','#e2b325','#fff8ef'],512:['#f0c952','#e0ac10','#fff8ef'],1024:['#efc441','#dfa103','#fff8ef'],2048:['#eebe30','#dc9a00','#fff8ef']};
  const style=v=>COLS[v]||['#5a5470','#332d47','#fff8ef'];
  const fs=v=>{const n=String(v).length;return n<=2?34:n===3?28:n===4?23:19};
  el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>النقاط <b class="gold" id="s48">0</b></span><span>الأفضل <b class="gold" id="b48">0</b></span></div><div style="display:flex;justify-content:center"><canvas id="c48" width="332" height="332" style="width:100%;max-width:332px;height:auto;display:block;border-radius:20px;box-shadow:0 12px 30px #00000066;touch-action:none"></canvas></div><div id="m48" class="big" style="text-align:center;min-height:28px;margin-top:6px"></div><div class="row" style="gap:8px;margin-top:4px"><button class="btn alt" id="un48" style="flex:1 1 0;white-space:nowrap;font-size:15px;margin:0">تراجع (3)</button><button class="btn alt" id="r48" style="flex:1 1 0;white-space:nowrap;font-size:15px;margin:0">من الأول</button></div>`;
  const cv=$('#c48'),c2=cv.getContext('2d');
  const rr=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};
  const tile=(v,x,y,sz,ps)=>{const st=style(v);c2.save();if(ps&&ps!==1){const cx=x+sz/2,cy=y+sz/2;c2.translate(cx,cy);c2.scale(ps,ps);c2.translate(-cx,-cy)}
    c2.fillStyle='rgba(0,0,0,.38)';rr(x+1.5,y+3.5,sz,sz,sz*0.15);c2.fill();
    const gr=c2.createLinearGradient(x,y,x,y+sz);gr.addColorStop(0,st[0]);gr.addColorStop(1,st[1]);c2.fillStyle=gr;rr(x,y,sz,sz,sz*0.15);c2.fill();
    c2.fillStyle='rgba(255,255,255,.20)';rr(x+sz*0.09,y+sz*0.075,sz*0.82,sz*0.26,sz*0.10);c2.fill();
    c2.fillStyle=st[2];c2.font='bold '+fs(v)+'px system-ui,sans-serif';c2.textAlign='center';c2.textBaseline='middle';c2.direction='ltr';c2.fillText(String(v),x+sz/2,y+sz/2+1);c2.restore()};
  const bg=()=>{c2.clearRect(0,0,W,W);const b=c2.createLinearGradient(0,0,W,W);b.addColorStop(0,'#261d4a');b.addColorStop(1,'#141029');c2.fillStyle=b;rr(0,0,W,W,20);c2.fill();c2.strokeStyle='rgba(255,255,255,.08)';c2.lineWidth=2;rr(1,1,W-2,W-2,20);c2.stroke();
    for(let r=0;r<N;r++)for(let cc=0;cc<N;cc++){c2.fillStyle='rgba(255,255,255,.055)';rr(px(cc),px(r),S,S,S*0.15);c2.fill()}};
  const popS=(r,cc)=>{if(!pop||!pop.cells.has(r+','+cc))return 1;return 1+0.17*Math.sin(Math.PI*pop.f/6)};
  const draw=(prog)=>{bg();
    if(anim&&prog!==null&&prog!==undefined){anim.tiles.forEach(t=>{const x=px(t.c0)+(px(t.c1)-px(t.c0))*prog,y=px(t.r0)+(px(t.r1)-px(t.r0))*prog;tile(t.v,x,y,S,1)})}
    else{for(let r=0;r<N;r++)for(let cc=0;cc<N;cc++)if(g[r][cc])tile(g[r][cc],px(cc),px(r),S,popS(r,cc))}};
  const hud=()=>{$('#s48').textContent=sc;$('#b48').textContent=Math.max(best,sc);const u=$('#un48');u.disabled=!(hist&&undos>0&&!dead);u.textContent='تراجع ('+undos+')'};
  const addTile=()=>{const e=[];for(let r=0;r<N;r++)for(let cc=0;cc<N;cc++)if(!g[r][cc])e.push([r,cc]);if(!e.length)return null;const q=pick(e);g[q[0]][q[1]]=Math.random()<.9?2:4;return q};
  const checkEnd=()=>{if(!won&&g.some(r=>r.some(v=>v>=2048))){won=true;$('#m48').innerHTML='<span class="good">وصلت 2048! كمّل لو عايز</span>'}
    const can=g.some((row,r)=>row.some((v,cc)=>!v||(cc<N-1&&v===row[cc+1])||(r<N-1&&v===g[r+1][cc])));
    if(!can){dead=true;try{store.set('b2048s',null)}catch(e){}$('#m48').innerHTML='<span class="bad">خلصت الحركات! اضغط «من الأول»</span>'}
    hud()};
  const popRun=()=>{let f=0;const step=()=>{pop.f=f;draw(null);f++;if(f<=6)later(16,step);else{pop=null;draw(null)}};step()};
  const mv=d=>{
    if(dead||anim)return;
    const before=g.map(r=>[...r]),bsc=sc,mergeCells=[],tiles=[];
    const ng=Array.from({length:N},()=>Array(N).fill(0));
    let gain=0;
    for(let i=0;i<N;i++){
      const cells=[];
      for(let k=0;k<N;k++){const p=coord(d,i,k);if(g[p[0]][p[1]])cells.push({v:g[p[0]][p[1]],r:p[0],c:p[1]})}
      const out=[];let k=0;
      while(k<cells.length){
        if(k+1<cells.length&&cells[k].v===cells[k+1].v){out.push({v:cells[k].v*2,src:[cells[k],cells[k+1]],merged:true});gain+=cells[k].v*2;k+=2}
        else{out.push({v:cells[k].v,src:[cells[k]],merged:false});k++}
      }
      out.forEach((o,idx)=>{const p=coord(d,i,idx);ng[p[0]][p[1]]=o.v;o.src.forEach(s=>tiles.push({v:s.v,r0:s.r,c0:s.c,r1:p[0],c1:p[1]}));if(o.merged)mergeCells.push(p[0]+','+p[1])});
    }
    if(JSON.stringify(ng)===JSON.stringify(g))return;
    g=ng;sc+=gain;if(sc>best){best=sc;store.set('b2048',best)}
    hist={g:before,sc:bsc};anim={tiles};
    let f=0;const FN=9;
    const step=()=>{f++;const t=Math.min(1,f/FN),e=1-Math.pow(1-t,2.2);draw(e);
      if(f<FN)later(16,step);
      else{anim=null;const nt=addTile();pop={cells:new Set(mergeCells),f:0};if(nt)pop.cells.add(nt[0]+','+nt[1]);popRun();checkEnd();saveState();beep(430,.05)}};
    step();
  };
  $('#un48').onclick=()=>{if(hist&&undos>0&&!dead){g=hist.g;sc=hist.sc;hist=null;undos--;pop=null;anim=null;draw(null);$('#m48').textContent='';hud();saveState()}};
  $('#r48').onclick=()=>{try{store.set('b2048s',null)}catch(e){}openGame('2048')};
  listen(document,'keydown',e=>{const m={ArrowUp:'U',ArrowDown:'D',ArrowLeft:'L',ArrowRight:'R'}[e.key];if(m){e.preventDefault();mv(m)}});
  let sx=0,sy=0,down=false;
  cv.addEventListener('pointerdown',e=>{down=true;sx=e.clientX;sy=e.clientY;try{cv.setPointerCapture(e.pointerId)}catch(x){}});
  cv.addEventListener('pointerup',e=>{if(!down)return;down=false;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<18)return;mv(Math.abs(dx)>Math.abs(dy)?(dx>0?'R':'L'):(dy>0?'D':'U'))});
  cv.addEventListener('pointercancel',()=>{down=false});
  const SKEY='b2048s';
  const saveState=()=>{try{store.set(SKEY,{g:g.map(r=>r.slice()),sc,undos})}catch(e){}};
  const clearState=()=>{try{store.set(SKEY,null)}catch(e){}};
  let resumed=false;
  try{
    const sv=store.get(SKEY,null);
    if(sv&&Array.isArray(sv.g)&&sv.g.length===N&&sv.g.every(r=>Array.isArray(r)&&r.length===N&&r.every(v=>typeof v==='number'&&v>=0))){
      const cand=sv.g.map(r=>r.slice());
      const hasTile=cand.some(r=>r.some(v=>v>0));
      const canMove=cand.some((row,r)=>row.some((v,cc)=>!v||(cc<N-1&&v===row[cc+1])||(r<N-1&&v===cand[r+1][cc])));
      if(hasTile&&canMove){g=cand;sc=+sv.sc||0;undos=(typeof sv.undos==='number'?sv.undos:undos);resumed=true}
    }
  }catch(e){}
  if(resumed){$('#m48').innerHTML='<span class="muted" style="font-size:12.5px">استكملت آخر لعبة — «من الأول» لو عايز تبدأ جديد</span>'}
  else{addTile();addTile()}
  window.__g48=()=>({mv,g:()=>g,sc:()=>sc,busy:()=>!!anim,undos:()=>undos,dead:()=>dead,chk:()=>checkEnd(),resumed:()=>resumed,save:saveState,clear:clearState,set:x=>{g=x;draw(null)}});
  draw(null);hud();
});

/* ===== اضرب الخلد ===== */
add('mole','اضرب الخلد','🐹','ألعاب أركيد','٦٠ ثانية على ٣ موجات: خلد ذهبي وكومبو و٣ أرواح — واحذر القنابل',el=>{
  const lv=store.get('molelvl','mid'),SP={easy:900,mid:650,hard:430}[lv],BP={easy:.10,mid:.18,hard:.26}[lv];
  const key='molebest'+(lv==='mid'?'':'_'+lv);
  const W=360,H=430,CX=[60,180,300],CY=[110,235,360];
  const TOTAL=60,WAVE=20,NW=3;
  let sc=0,cur=-1,bomb=false,gold=false,hit=false,age=0,fx=[],flash=0,tk=0,over=false,spawnIn=0,tleft=TOTAL;
  let lives=3,combo=0,maxCombo=0,hits=0,miss=0,golds=0,wave=1,banner=0,frz=false;
  const best=store.get(key,0)||0;
  const dots=n=>{let s='';for(let i=0;i<3;i++){const on=i<n;s+='<i style="display:inline-block;width:13px;height:13px;border-radius:50%;margin:0 3px;vertical-align:-1px;background:'+(on?'#ff5252':'#2a2a3a')+';border:1px solid '+(on?'#ff8a80':'#4a4a5e')+'"></i>'}return s};
  el.innerHTML=`<div class="row">${[['easy','سهل'],['mid','عادي'],['hard','صعب']].map(([k,n])=>`<button class="tab ${lv===k?'on':''}" data-lv="${k}">${n}</button>`).join('')}</div>`
   +`<div class="panel row" style="justify-content:space-around;padding:8px 4px;gap:2px;font-size:12px;flex-wrap:nowrap"><span>موجة <b class="gold" id="mw" style="font-size:16px">1</b></span><span>النقاط <b class="gold" id="s" style="font-size:16px">0</b></span><span>كومبو <b class="gold" id="mc" style="font-size:16px">0</b></span><span>الوقت <b class="gold" id="t" style="font-size:16px">60</b></span><span>أحسن <b class="gold" style="font-size:16px">${best}</b></span></div>`
   +`<div class="row" id="mohud2" style="justify-content:space-between;align-items:center;padding:0 8px;margin:2px 0 4px"><span id="mlv">${dots(3)}</span><span class="muted" style="font-size:11px">خلد +1 · ذهبي +5 · كل 5 كومبو +2</span></div>`
   +`<div id="mowrap" style="position:relative;width:100%;max-width:330px;margin:0 auto;aspect-ratio:${W}/${H}"><canvas id="mocv" width="${W}" height="${H}" style="position:absolute;inset:0;width:100%;height:100%;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas>`
   +`<div style="position:absolute;top:0;left:0;right:0;height:6px;background:#00000066;border-radius:18px 18px 0 0;overflow:hidden"><div id="mobar" style="height:100%;width:100%;background:linear-gradient(90deg,#7ccf5b,#ffd54f)"></div></div>`
   +`<div id="mobn" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;opacity:0;transition:opacity .3s"><div id="mobnt" style="background:#000000c0;color:#ffd54f;font-weight:800;font-size:26px;padding:12px 28px;border-radius:16px">الموجة 2</div></div>`
   +`<div id="mot" style="position:absolute;left:0;right:0;bottom:64px;text-align:center;pointer-events:none;opacity:0;transition:opacity .3s"><span id="mott" style="background:#000000b0;color:#fff;font-weight:700;font-size:15px;padding:5px 14px;border-radius:12px"></span></div></div>`
   +`<p class="muted" id="mohint" style="text-align:center;margin:6px 0 0;font-size:12px">القنبلة تاخد روح — والضربة الفاضية بتصفّر الكومبو</p>`
   +`<div id="moe" style="display:none"></div>`;
  $$('[data-lv]',el).forEach(b=>b.onclick=()=>{store.set('molelvl',b.dataset.lv);openGame('mole')});
  const cv=$('#mocv'),g=cv.getContext('2d');
  const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
  (()=>{const c=bgc.getContext('2d');const s=c.createLinearGradient(0,0,0,H);s.addColorStop(0,'#7ccf5b');s.addColorStop(1,'#3f8f3a');c.fillStyle=s;c.fillRect(0,0,W,H);
    for(let i=0;i<260;i++){const x=Math.random()*W,y=Math.random()*H;c.strokeStyle='rgba('+(30+Math.random()*40|0)+','+(90+Math.random()*60|0)+',40,.45)';c.lineWidth=1.5;c.beginPath();c.moveTo(x,y);c.lineTo(x+(Math.random()-.5)*5,y-5-Math.random()*5);c.stroke()}
    for(let r=0;r<3;r++)for(let k=0;k<3;k++){const x=CX[k],y=CY[r];
      c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(x,y+8,52,22,0,0,7);c.fill();
      const dg=c.createLinearGradient(0,y-18,0,y+22);dg.addColorStop(0,'#2a1a10');dg.addColorStop(1,'#5a3a22');c.fillStyle='#8a5a34';c.beginPath();c.ellipse(x,y+4,48,20,0,0,7);c.fill();
      c.fillStyle=dg;c.beginPath();c.ellipse(x,y,42,16,0,0,7);c.fill()}})();
  const front=(x,y)=>{g.fillStyle='#9a6a3e';g.beginPath();g.ellipse(x,y+10,46,13,0,0,Math.PI);g.fill();g.fillStyle='#b8834f';g.beginPath();g.ellipse(x,y+8,44,9,0,0,Math.PI);g.fill()};
  const drawMole=(x,y,dz,c1,c2)=>{c1=c1||'#b07a4c';c2=c2||'#6a4424';
    g.fillStyle=c2;g.beginPath();g.ellipse(x,y-6,34,40,0,0,7);g.fill();
    const hg=g.createRadialGradient(x-10,y-34,4,x,y-20,40);hg.addColorStop(0,c1);hg.addColorStop(1,c2);g.fillStyle=hg;g.beginPath();g.ellipse(x,y-18,32,30,0,0,7);g.fill();
    g.fillStyle='#e8a0a0';g.beginPath();g.ellipse(x,y-10,14,10,0,0,7);g.fill();g.fillStyle='#3b1e1e';g.beginPath();g.ellipse(x,y-14,6,4,0,0,7);g.fill();
    g.fillStyle='#fff';g.fillRect(x-5,y-6,4.5,7);g.fillRect(x+.5,y-6,4.5,7);g.strokeStyle='#999';g.lineWidth=1;g.strokeRect(x-5,y-6,4.5,7);g.strokeRect(x+.5,y-6,4.5,7);
    if(dz){g.strokeStyle='#1a1a1a';g.lineWidth=3;g.lineCap='round';for(const s of[-1,1]){g.beginPath();g.moveTo(x+s*14-5,y-34);g.lineTo(x+s*14+5,y-24);g.moveTo(x+s*14+5,y-34);g.lineTo(x+s*14-5,y-24);g.stroke()}}
    else{for(const s of[-1,1]){g.fillStyle='#fff';g.beginPath();g.arc(x+s*14,y-29,7,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(x+s*14+s*1.5,y-28,3.6,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+s*14+s*2.5,y-29.5,1.2,0,7);g.fill()}}
    g.fillStyle='#e8a0a0';for(const s of[-1,1]){g.beginPath();g.ellipse(x+s*24,y-46,8,6,s*.5,0,7);g.fill()}
    g.fillStyle='#e0b080';for(const s of[-1,1]){g.beginPath();g.ellipse(x+s*30,y+6,9,6,0,0,7);g.fill()}};
  const drawBomb=(x,y)=>{const gr=g.createRadialGradient(x-10,y-24,3,x,y-14,30);gr.addColorStop(0,'#666');gr.addColorStop(1,'#111');g.fillStyle=gr;g.beginPath();g.arc(x,y-12,28,0,7);g.fill();
    g.fillStyle='#444';g.fillRect(x-7,y-44,14,9);g.strokeStyle='#c9a15a';g.lineWidth=3;g.beginPath();g.moveTo(x,y-44);g.quadraticCurveTo(x+10,y-54,x+18,y-48);g.stroke();
    g.fillStyle=tk%6<3?'#ffeb3b':'#ff7043';g.beginPath();g.arc(x+19,y-48,5,0,7);g.fill();
    g.fillStyle='#fff';g.font='bold 18px sans-serif';g.textAlign='center';g.direction='ltr';g.fillText('X',x,y-6)};
  const star=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.45:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.closePath();g.fill()};
  const upd=()=>{const a=$('#s');if(a)a.textContent=sc;const b=$('#mc');if(b)b.textContent=combo;const c=$('#mw');if(c)c.textContent=wave;const d=$('#mlv');if(d)d.innerHTML=dots(lives)};
  const toast=(t)=>{const a=$('#mott');if(a)a.textContent=t;const b=$('#mot');if(b)b.style.opacity=1;toastT=50};
  let toastT=0;
  const spdMs=()=>Math.max(250,SP-(wave-1)*120);
  const bombP=()=>Math.min(.45,BP+(wave-1)*.06);
  const spawn=()=>{let n;do{n=rand(9)}while(n===cur);cur=n;bomb=Math.random()<bombP();gold=!bomb&&Math.random()<.10;hit=false;age=0;spawnIn=Math.round(spdMs()/16)};
  const tap=i=>{if(over||i!==cur||hit)return false;hit=true;age=0;
    if(bomb){lives--;combo=0;flash=12;buzz(90);beep(140,.22,'square',.1);fx.push({k:'boom',x:CX[i%3],y:CY[(i/3)|0]-10,l:22});toast('قنبلة! ـ روح');upd();if(lives<=0)fin('lives');return true}
    const g0=gold,pt=(g0?5:1)+((combo+1)%5===0?2:0);
    sc+=pt;combo++;maxCombo=Math.max(maxCombo,combo);hits++;if(g0)golds++;
    if(g0)toast('ذهبي +5');else if(pt>1)toast('كومبو +2');
    beep(g0?1050:700,.06);for(let a=0;a<3;a++)fx.push({k:'star',x:CX[i%3]-22+a*22,y:CY[(i/3)|0]-70,l:22,a});
    upd();buzz(20);return true};
  const pt=e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;let bi=-1,bd=1e9;
    for(let r2=0;r2<3;r2++)for(let c2=0;c2<3;c2++){const d=Math.hypot(x-CX[c2],(y-(CY[r2]-25))*.8);if(d<bd){bd=d;bi=r2*3+c2}}return bd<62?bi:-1};
  listen(cv,'pointerdown',e=>{const i=pt(e);if(i>=0){tap(i)}else if(!over){miss++;combo=0;upd();beep(200,.05,'square',.04)}e.preventDefault()});
  const onTick=t=>{tleft=t;const e=$('#t');if(e)e.textContent=t;const bar=$('#mobar');if(bar)bar.style.width=(t/TOTAL*100)+'%';
    const w=Math.min(NW,Math.floor((TOTAL-t)/WAVE)+1);
    if(w!==wave){wave=w;banner=60;const bn=$('#mobnt');if(bn)bn.textContent='الموجة '+w;const b0=$('#mobn');if(b0)b0.style.opacity=1;beep(600,.12);upd()}};
  const fin=why=>{if(over)return;over=true;if(stopCd)stopCd();const nb=sc>0&&sc>best;if(nb)store.set(key,sc);
    const acc=hits+miss>0?Math.round(hits*100/(hits+miss)):0;
    const w=$('#mowrap');if(w)w.style.display='none';const h=$('#mohint');if(h)h.style.display='none';const h2=$('#mohud2');if(h2)h2.style.display='none';
    const e=$('#moe');if(!e)return;e.style.display='block';
    e.innerHTML=`<div class="panel pop" style="text-align:center"><div class="muted">${why==='lives'?'خلصت الأرواح — وصلت للموجة '+wave:'خلصت 3 موجات'}</div><div class="huge gold" style="font-size:44px">${sc}</div>${nb?'<div class="good">رقم قياسي جديد</div>':`<div class="muted">أحسن: ${best}</div>`}`
     +`<div class="row" style="justify-content:space-around;margin-top:8px;font-size:13px;flex-wrap:wrap;gap:6px"><span>ضربات <b>${hits}</b></span><span>أطول كومبو <b>${maxCombo}</b></span><span>ذهبي <b>${golds}</b></span><span>دقة <b>${acc}%</b></span></div>`
     +`<div class="row" style="justify-content:center;margin-top:10px"><button class="btn" id="moagain">العب تاني</button></div></div>`;
    const b=$('#moagain');if(b)b.onclick=()=>openGame('mole');
    beep(880,.25)};
  window.__mo2=()=>({cur:()=>cur,bomb:()=>bomb,gold:()=>gold,sc:()=>sc,lives:()=>lives,combo:()=>combo,wave:()=>wave,hits:()=>hits,miss:()=>miss,maxCombo:()=>maxCombo,over:()=>over,tap,pt,fin,tick:onTick,freeze:v=>{frz=!!v},frz:()=>frz,
    setNext:(i,b,gl)=>{cur=i;bomb=!!b;gold=!!gl;hit=false;age=0;spawnIn=9999},hud:()=>({sc:$('#s').textContent,combo:$('#mc').textContent,wave:$('#mw').textContent,time:$('#t').textContent,lives:$('#mlv').children.length}),endEl:()=>$('#moe'),canvas:()=>cv});
  upd();spawn();
  let stopCd=countdown(TOTAL,onTick,()=>fin('time'));
  every(16,()=>{if(!frz){tk++;age++;fx.forEach(f=>f.l--);fx=fx.filter(f=>f.l>0);if(flash>0)flash--;
    if(banner>0){banner--;if(banner===0){const b0=$('#mobn');if(b0)b0.style.opacity=0}}
    if(toastT>0){toastT--;if(toastT===0){const t0=$('#mot');if(t0)t0.style.opacity=0}}
    if(!over){spawnIn--;if(spawnIn<=0)spawn()}}
    g.drawImage(bgc,0,0);
    for(let r=0;r<3;r++)for(let c=0;c<3;c++){const i=r*3+c,x=CX[c],y=CY[r];
      if(i===cur&&!over){let u=Math.min(1,age/7);const life=Math.round(spdMs()/16);if(hit)u=Math.max(0,1-age/8);else if(age>life-7)u=Math.max(0,(life-age)/7);
        g.save();g.beginPath();g.rect(x-70,y-130,140,130+10);g.clip();
        const oy=(1-u)*80;if(bomb)drawBomb(x,y+oy);else if(gold){drawMole(x,y+oy,hit,'#ffd76a','#b8860b');g.globalAlpha=.5;g.strokeStyle='#ffe082';g.lineWidth=3;g.beginPath();g.arc(x,y+oy-18,40,0,7);g.stroke();g.globalAlpha=1}else drawMole(x,y+oy,hit);g.restore()}
      front(x,y)}
    fx.forEach(f=>{const t=f.l/22;if(f.k==='boom'){g.globalAlpha=t;g.fillStyle='#ffb300';g.beginPath();g.arc(f.x,f.y,60*(1-t)+10,0,7);g.fill();g.fillStyle='#ff5722';g.beginPath();g.arc(f.x,f.y,34*(1-t)+6,0,7);g.fill();g.globalAlpha=1}
      else{g.globalAlpha=Math.min(1,t*1.5);star(f.x,f.y-(1-t)*16,9,'#ffeb3b');g.globalAlpha=1}});
    if(flash>0){g.fillStyle='rgba(255,60,40,'+flash*.03+')';g.fillRect(0,0,W,H)}});
});

/* ===== حساب سريع ===== */
/* ===== حساب سريع ===== */
add('math','حساب سريع','➕','ألعاب سرعة','30 ثانية حسابات',el=>{
  let sc=0,streak=0,bestStreak=0,right=0,wrong=0,missed=[],over=false,busy=false,gen=0;
  const lv=store.get('mathlvl','mid');
  const bestKey='mathbest_'+lv;
  const best=store.get(bestKey,store.get('mathbest',0));
  const fb=t=>{const e=$('#fb',el);if(e)e.textContent=t||''};
  const upd=()=>{const a=$('#s',el),b=$('#st',el);if(a)a.textContent=sc;if(b)b.textContent=streak};
  el.innerHTML=`<div class="row">${[['easy','سهل 🙂'],['mid','عادي 😎'],['hard','صعب 🔥']].map(([k,n])=>`<button class="tab ${lv===k?'on':''}" data-lv="${k}">${n}</button>`).join('')}</div>`+
    `<div class="panel row" style="justify-content:space-around;gap:4px;padding:8px 6px;font-size:13px;flex-wrap:wrap"><span>الوقت <b id="t">30</b></span><span>النقاط <b id="s">0</b></span><span>السلسلة <b id="st">0</b></span><span class="gold">الأفضل ${best}</span></div>`+
    `<div class="panel" style="padding:10px 8px"><div class="huge" id="q" style="direction:ltr"></div></div>`+
    `<div class="opts" id="o" style="grid-template-columns:1fr 1fr;display:grid"></div>`+
    `<div id="fb" style="text-align:center;min-height:24px;font-size:14px;margin-top:6px"></div>`;
  $$('[data-lv]',el).forEach(b=>b.onclick=()=>{store.set('mathlvl',b.dataset.lv);openGame('math')});
  const nq=()=>{
    const op=pick(lv==='easy'?['+','-']:lv==='mid'?['+','-','×']:['+','-','×','÷']);
    const big=lv==='hard'?2:sc>8?1.5:1;
    let a=rand(Math.round((lv==='easy'?10:12)*big))+1,b=rand(Math.round(10*big))+1;
    if(op==='-'&&b>a){const t=a;a=b;b=t}
    let r=op==='+'?a+b:op==='-'?a-b:op==='×'?a*b:0;
    if(op==='÷'){r=a;a=a*b}
    const os=new Set([r]);while(os.size<4)os.add(r+pick([-1,1])*(1+rand(6)));
    const qt=a+' '+op+' '+b;
    const qe=$('#q',el);if(qe)qe.textContent=qt;
    window.__ma=r;window.__qtext=qt;
    const oe=$('#o',el);
    if(oe){oe.innerHTML=shuffle([...os]).map(v=>`<button class="opt" data-v="${v}">${v}</button>`).join('');
      $$('#o button',el).forEach(b=>b.onclick=()=>answer(b,+b.dataset.v))}
  };
  const answer=(btn,v)=>{
    if(over||busy)return;
    const r=window.__ma;
    if(v===r){
      sc++;right++;streak++;if(streak>bestStreak)bestStreak=streak;
      if(streak%5===0){sc++;fb('سلسلة '+streak+' صح — نقطة زيادة');try{beep(940,.07)}catch(e){}}
      else{fb('');try{beep(800,.04)}catch(e){}}
      upd();nq();return;
    }
    wrong++;streak=0;sc=Math.max(0,sc-1);
    missed.push({q:window.__qtext,r:r,v:v});
    busy=true;const g=gen;
    try{beep(200,.1)}catch(e){}
    btn.style.background='#e5484d';btn.style.color='#fff';
    $$('#o button',el).forEach(b=>{if(+b.dataset.v===r){b.style.background='#2e7d32';b.style.color='#fff';b.style.fontWeight='800'}});
    fb('الصح '+r);upd();
    setTimeout(()=>{if(g!==gen||over)return;busy=false;fb('');nq()},480);
  };
  const finish=()=>{
    over=true;gen++;
    const nb=Math.max(best,sc);store.set(bestKey,nb);
    const tot=right+wrong,acc=tot?Math.round(right*100/tot):0;
    el.innerHTML=`<div class="panel" style="text-align:center;padding:14px 10px"><div class="muted">خلص الوقت</div><div class="huge gold" style="font-size:44px">${sc}</div>`+
      `<div style="font-size:14px;margin-top:2px">صح ${right} · غلط ${wrong} · دقة ${acc}٪</div>`+
      `<div class="muted" style="margin-top:6px;font-size:12.5px">أطول سلسلة ${bestStreak} · الأفضل في المستوى ${nb}</div></div>`+
      (missed.length?`<div class="panel"><div style="font-size:13px;margin-bottom:6px">راجع غلطاتك</div>`+
        missed.slice(0,6).map(m=>`<div style="font-size:14px;line-height:2;display:flex;justify-content:space-between;gap:8px"><span dir="ltr">${m.q} = <b class="gold">${m.r}</b></span><span class="muted">انت اخترت <b dir="ltr">${m.v}</b></span></div>`).join('')+`</div>`:'')+
      `<div class="row"><button class="btn" id="a" style="flex:1 1 0;white-space:nowrap">العب تاني</button><button class="btn alt" id="sh" style="flex:1 1 0;white-space:nowrap">📤 شارك نتيجتك</button></div>`;
    const ab=$('#a',el);if(ab)ab.onclick=()=>openGame('math');
    const sb=$('#sh',el);if(sb)sb.onclick=()=>shareResult('math','عملت '+sc+' نقطة في «حساب سريع» على الفحل جيمنج');
    try{beep(320,.12);setTimeout(()=>beep(660,.14),140)}catch(e){}
  };
  window.__mth={state:()=>({sc,streak,bestStreak,right,wrong,missed:missed.slice(),over,busy,right_value:window.__ma,q:window.__qtext,lv,bestKey,best,nb:Math.max(best,sc)}),answer,finish,opts:()=>$$('#o button',el).map(b=>+b.dataset.v)};
  nq();
  countdown(30,t=>{const e=$('#t',el);if(e)e.textContent=t},finish);
});

/* ===== سايمون ===== */
add('simon','تذكّر الألوان','🟢','ألعاب ذكاء','كرر التسلسل',el=>{
  const lv=store.get('simlvl','mid'),SP={easy:[520,180],mid:[380,120],hard:[200,60]}[lv];
  let seq=[],step=0,busy=true,best=store.get('simbest_'+lv,0),replays=2;
  const PADN=['أحمر','أخضر','أزرق','أصفر'];
  el.innerHTML=`<div class="row">${[['easy','بطيء 🐢'],['mid','عادي 😎'],['hard','سريع ⚡']].map(([k,n])=>`<button class="tab ${lv===k?'on':''}" data-lv="${k}">${n}</button>`).join('')}</div><div class="panel" id="m" style="text-align:center">شوف التسلسل...</div><canvas id="smc" width="640" height="640" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:50%;touch-action:manipulation;box-shadow:0 12px 28px #00000077"></canvas><div class="row" style="justify-content:center;margin-top:8px"><button class="btn sm alt" id="rp">شوف التسلسل تاني (2)</button></div><div class="muted" style="text-align:center;margin-top:6px">الأفضل: <b class="gold">${best}</b></div>`;
  $$('[data-lv]',el).forEach(b=>b.onclick=()=>{store.set('simlvl',b.dataset.lv);openGame('simon')});
  const cv=$('#smc'),g=cv.getContext('2d'),S=640,CX=320,CY=320,R=298,HOLE=100,GAP=3.4;
  const F=[330,415,520,620];
  const COL=[['#7a1f1f','#ff4d4d'],['#175c2c','#4dff87'],['#123f6b','#4da6ff'],['#6d5c14','#ffd93d']];
  const RANGES=[[180,270],[270,360],[90,180],[0,90]];
  const lit=[0,0,0,0],dur=[1,1,1,1];let badUntil=0,goodUntil=0;
  const T=()=>performance.now();
  const padPath=(q)=>{const a0=(RANGES[q][0]+GAP)*Math.PI/180,a1=(RANGES[q][1]-GAP)*Math.PI/180;g.beginPath();g.arc(CX,CY,R,a1,a0,true);g.arc(CX,CY,HOLE,a0,a1,false);g.closePath()};
  const lvl=q=>{const v=1-(T()-lit[q])/dur[q];return v<0?0:v>1?1:v};
  const paint=()=>{
    const t=T();
    g.clearRect(0,0,S,S);
    const bg=g.createRadialGradient(CX,CY-90,40,CX,CY,R+50);
    bg.addColorStop(0,'#1b2649');bg.addColorStop(1,'#060a14');
    g.beginPath();g.arc(CX,CY,R+20,0,7);g.fillStyle=bg;g.fill();
    g.save();g.shadowColor='#000';g.shadowBlur=26;g.strokeStyle='#0a1226';g.lineWidth=10;
    g.beginPath();g.arc(CX,CY,R+6,0,7);g.stroke();g.restore();
    for(let q=0;q<4;q++){
      const on=lvl(q);
      padPath(q);g.fillStyle='#0b1120';g.fill();
      g.save();padPath(q);g.clip();
      g.globalAlpha=.30;g.fillStyle=COL[q][1];g.fillRect(0,0,S,S);
      if(on>0){g.globalAlpha=.28+.72*on;g.fillStyle=COL[q][1];g.fillRect(0,0,S,S)}
      const dk=g.createRadialGradient(CX,CY,HOLE,CX,CY,R);
      dk.addColorStop(0,'rgba(0,0,0,0)');dk.addColorStop(.55,'rgba(0,0,0,.13)');dk.addColorStop(1,'rgba(0,0,0,.52)');
      g.globalAlpha=1;g.fillStyle=dk;g.fillRect(0,0,S,S);
      g.strokeStyle='rgba(255,255,255,.07)';g.lineWidth=3;
      g.beginPath();g.arc(CX,CY,R-8,0,7);g.stroke();
      g.beginPath();g.arc(CX,CY,HOLE+8,0,7);g.stroke();
      if(on>0){
        g.shadowColor=COL[q][1];g.shadowBlur=55*on;
        g.strokeStyle='rgba(255,255,255,'+(.8*on)+')';g.lineWidth=7;
        g.beginPath();g.arc(CX,CY,R-12,0,7);g.stroke();
        g.shadowBlur=0;
        g.strokeStyle='rgba(255,255,255,'+(.35*on)+')';g.lineWidth=4;
        g.beginPath();g.arc(CX,CY,HOLE+12,0,7);g.stroke();
      }
      g.restore();
      padPath(q);g.strokeStyle='#05080f';g.lineWidth=7;g.stroke();
    }
    const hub=g.createRadialGradient(CX-24,CY-30,10,CX,CY,HOLE-4);
    hub.addColorStop(0,'#22305a');hub.addColorStop(1,'#0a1020');
    g.beginPath();g.arc(CX,CY,HOLE-4,0,7);g.fillStyle=hub;g.fill();
    const gp=T()<goodUntil;
    g.save();g.shadowColor=gp?'#4dff87':'#d4a72c';g.shadowBlur=gp?46:18;
    g.beginPath();g.arc(CX,CY,HOLE-6,0,7);g.strokeStyle=gp?'#4dff87':'#d4a72c';g.lineWidth=6;g.stroke();g.restore();
    if(T()<badUntil){
      const a=(badUntil-T())/600;
      g.save();g.strokeStyle='rgba(255,70,70,'+(.9*a)+')';g.lineWidth=12;g.shadowColor='#ff4444';g.shadowBlur=40*a;
      g.beginPath();g.arc(CX,CY,R-2,0,7);g.stroke();g.restore();
    }
    g.fillStyle=gp?'#4dff87':'#f0d489';
    g.font='bold 76px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
    g.fillText(String(seq.length||0),CX,CY-12);
    g.fillStyle='rgba(240,212,137,.55)';g.font='bold 19px system-ui,sans-serif';
    g.fillText('مستوى',CX,CY+44);
  };
  every(16,paint);
  const centerOf=i=>{const a=((RANGES[i][0]+RANGES[i][1])/2)*Math.PI/180,r=(R+HOLE)/2;return{x:CX+Math.cos(a)*r,y:CY+Math.sin(a)*r}};
  const hit=(x,y)=>{const dx=x-CX,dy=y-CY,d=Math.sqrt(dx*dx+dy*dy);if(d<HOLE*.92||d>R+24)return -1;let a=Math.atan2(dy,dx)*180/Math.PI;if(a<0)a+=360;if(a>=180&&a<270)return 0;if(a>=270)return 1;if(a>=90&&a<180)return 2;return 3};
  const flash=(i,d)=>{lit[i]=T();dur[i]=d||300;beep(F[i],.3)};
  const ok=alive();
  const updRp=()=>{const b=$('#rp');if(!b)return;b.textContent='شوف التسلسل تاني ('+replays+')';const off=busy||replays<=0;b.disabled=off;b.style.opacity=off?.45:1};
  const hint=()=>{const m=$('#m');if(m)m.textContent=step>0?'دورك! ('+step+' من '+seq.length+')':'دورك!'};
  const showSeq=async(msg)=>{busy=true;updRp();$('#m').textContent=msg;await sleep(520);for(const i of seq){if(!ok())return;flash(i,SP[0]);await sleep(SP[0]+SP[1])}busy=false;updRp();hint()};
  const play=async()=>{step=0;await showSeq('شوف التسلسل... ('+seq.length+')')};
  const nxt=()=>{seq.push(rand(4));replays=2;play()};
  const replay=()=>{if(busy||replays<=0||!seq.length)return;replays--;showSeq('بص تاني... ('+seq.length+')')};
  const tapPad=i=>{
    if(busy||i<0||i>3)return false;
    flash(i,260);
    if(seq[step]!==i){
      const want=seq[step];
      busy=true;badUntil=T()+600;updRp();
      if(seq.length-1>best){best=seq.length-1;store.set('simbest_'+lv,best)}
      $('#m').innerHTML=`<span class="bad">غلط! الصح كان <b>${PADN[want]}</b>${seq.length-1>0?' · وصلت لـ '+(seq.length-1):''}</span>`;
      flash(want,620);
      seq=[];step=0;later(1900,nxt);return false;
    }
    step++;
    if(step===seq.length){
      busy=true;goodUntil=T()+520;step=0;updRp();
      $('#m').textContent='تمام! 👏';
      sleep(650).then(()=>{if(ok())nxt()});
      return true;
    }
    hint();
    return true;
  };
  const rpB=$('#rp');if(rpB)rpB.onclick=replay;
  cv.onclick=e=>{const r=cv.getBoundingClientRect();const x=(e.clientX-r.left)*S/r.width,y=(e.clientY-r.top)*S/r.height;tapPad(hit(x,y))};
  window.__sm=()=>({seq:()=>seq,step:()=>step,busy:()=>busy,tap:i=>tapPad(i),center:i=>centerOf(i),light:(i,d)=>flash(i,d||400),level:()=>seq.length,best:()=>best,replays:()=>replays,expected:()=>seq[step],replay:()=>replay(),msg:()=>{const m=$('#m');return m?m.textContent:''},rpOff:()=>{const b=$('#rp');return !b||b.disabled}});
  later(450,nxt);
});


/* ===== ستروب ===== */
add('stroop','لون الكلمة','🌈','ألعاب سرعة','اختار لون الخط مش الكلمة — 30 ثانية والألوان بتزيد كل ما تجيب نقاط',el=>{
  const ALL=[['أحمر','#e53935'],['أخضر','#43a047'],['أزرق','#1e88e5'],['أصفر','#fdd835'],['بنفسجي','#8e24aa'],['برتقالي','#fb8c00']];
  const T=30;
  let ncol=4,sc=0,over=false,best=store.get('stbest',0),correct=0,wrong=0,streak=0,longest=0,left=T,cur={a:0,ans:0};
  el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>الوقت <b id="t">${T}</b></span><span>النقاط <b id="s">0</b></span><span class="gold">الأفضل ${best||'—'}</span></div><div style="height:8px;border-radius:5px;background:#ffffff22;overflow:hidden;margin:8px 0"><div id="tb" style="height:100%;width:100%;background:linear-gradient(90deg,#4dff87,#ffd93d,#ff8a8a)"></div></div><div class="panel muted">اضغط على <b>لون</b> الكلمة مش معناها! <span id="lk" class="gold"></span></div><div class="panel" style="text-align:center"><div class="huge" id="w"></div><div class="muted" id="sk" style="min-height:18px"></div></div><div class="board" id="bd" style="grid-template-columns:1fr 1fr"></div><div class="panel" id="sm2" style="text-align:center;min-height:42px;display:flex;align-items:center;justify-content:center;font-size:13px">اختار لون الخط</div>`;
  const buildBoard=()=>{
    const bd=$('#bd');if(!bd)return;
    bd.style.gridTemplateColumns='repeat('+(ncol>4?3:2)+',1fr)';
    bd.innerHTML=ALL.slice(0,ncol).map((n,i)=>`<button class="cell tile" data-i="${i}" style="height:64px;background:${n[1]};font-size:17px;color:#000">${n[0]}</button>`).join('');
    $$('.tile',el).forEach(b=>b.onclick=()=>hit(+b.dataset.i,b));
  };
  const nw=()=>{
    const a=rand(ncol);let ans=rand(ncol);let guard=0;
    while(ans===a&&guard++<12)ans=rand(ncol);
    cur={a,ans};
    const w=$('#w');if(!w)return;
    w.textContent=ALL[a][0];w.style.color=ALL[ans][1];
  };
  const sync=()=>{
    const s=$('#s');if(s)s.textContent=sc;
    const k=$('#sk');if(k)k.textContent=streak>1?('سلسلة '+streak+' صح على التوالي'):'';
  };
  const hit=(i,btn)=>{
    if(over)return;
    const ok=i===cur.ans,m=$('#sm2');
    if(ok){correct++;streak++;if(streak>longest)longest=streak;sc+=(streak%5===0)?2:1;beep(800,.04);
      if(btn){btn.style.outline='3px solid #4dff87';later(150,()=>{if(btn)btn.style.outline=''})}}
    else{wrong++;streak=0;sc=Math.max(0,sc-1);beep(200,.1);
      if(btn){btn.style.outline='3px solid #ff6b6b';later(150,()=>{if(btn)btn.style.outline=''})}}
    if(m)m.innerHTML=ok?('<b class="good">صح</b> · لونها <b>'+ALL[cur.ans][0]+'</b>'):('<b class="bad">غلط</b> · الكلمة «<b>'+ALL[cur.a][0]+'</b>» لكن لونها <b>'+ALL[cur.ans][0]+'</b>');
    const want=sc>=10?6:4;
    if(want!==ncol){ncol=want;buildBoard();const lk=$('#lk');if(lk)lk.textContent='· '+ncol+' ألوان'}
    sync();nw();
  };
  buildBoard();nw();sync();
  const finish=()=>{
    if(over)return;
    over=true;
    const tot=correct+wrong,acc=tot?Math.round(100*correct/tot):0;
    const rec=best>0&&sc>best;
    if(sc>best){best=sc;store.set('stbest',sc)}
    el.innerHTML='<div id="res"><div class="panel" style="text-align:center;border:1px solid #4dff8766"><div class="muted">خلص الوقت</div><div class="huge gold">'+sc+'</div><div>'+correct+' صح · '+wrong+' غلط · دقة '+acc+'%</div><div class="muted">أطول سلسلة '+longest+(rec?' · رقم قياسي جديد':'')+'</div><div class="muted">الأفضل: '+best+'</div></div><div class="row"><button class="btn" id="a" style="flex:1 1 0;white-space:nowrap">العب تاني</button><button class="btn" id="sh" style="flex:1 1 0;white-space:nowrap">شارك</button></div></div>';
    const a=$('#a');if(a)a.onclick=()=>openGame('stroop');
    const sh=$('#sh');if(sh)sh.onclick=()=>shareResult('stroop','جبت '+sc+' نقطة في «لون الكلمة» على الفحل جيمنج');
    later(60,()=>{const r=$('#res');if(r&&r.scrollIntoView)r.scrollIntoView({block:'center'})});
  };
  countdown(T,t=>{left=t;const e=$('#t');if(e)e.textContent=t;const b=$('#tb');if(b)b.style.width=Math.max(0,Math.round(100*t/T))+'%'},finish);
  window.__st=()=>({cur:()=>({a:cur.a,ans:cur.ans}),txt:()=>{const m=$('#sm2');return m?m.textContent:''},sc:()=>sc,over:()=>over,
    best:()=>best,correct:()=>correct,wrong:()=>wrong,streak:()=>streak,longest:()=>longest,ncol:()=>ncol,tiles:()=>$$('.tile',el).length,
    tap:(i)=>{const b=el.querySelector('.tile[data-i="'+i+'"]');if(b)b.click();return !!b},
    finish:finish,res:()=>{const r=$('#res');return r?r.textContent.trim():''},
    bar:()=>{const b=$('#tb');return b?b.style.width:''},
    setTime:(n)=>{left=n;const e=$('#t');if(e)e.textContent=n;const b=$('#tb');if(b)b.style.width=Math.max(0,Math.round(100*n/T))+'%'}});
});

/* ===== بازل منزلق ===== */
add('slide','بازل الأرقام','🧩','ألعاب ذكاء','رتب الأرقام بالترتيب: 3×3 أو 4×4 مع عدّاد وقت وأفضل حركات',el=>{
  const start=()=>{
    let N=store.get('slN',3);N=N===4?4:3;
    let t=[],mv=0,sec=0,won=false,started=false,anim=null;
    const SZ=320,PAD=8,GAP=5,CELL=(SZ-PAD*2-GAP*(N-1))/N;
    const bk=()=>'slbest'+N;
    const shuf=()=>{t=Array.from({length:N*N},(_,i)=>(i+1)%(N*N));let z=N*N-1,last=-1;for(let k=0;k<(N===3?150:400);k++){const r=Math.floor(z/N),c=z%N,n=[];if(r>0)n.push(z-N);if(r<N-1)n.push(z+N);if(c>0)n.push(z-1);if(c<N-1)n.push(z+1);const m=pick(n.filter(x=>x!==last).length?n.filter(x=>x!==last):n);[t[z],t[m]]=[t[m],t[z]];last=z;z=m}
      if(t.every((v,i)=>v===(i+1)%(N*N))){shuf()}};
    const bm=store.get(bk(),0);
    el.innerHTML=`<div class="row" dir="ltr" style="justify-content:center;gap:6px;margin-bottom:6px"><button class="tab ${N===3?'on':''}" data-n="3">3×3</button><button class="tab ${N===4?'on':''}" data-n="4">4×4</button></div><div class="panel row" style="justify-content:space-around"><span>حركات <b class="gold big" id="slm">0</b></span><span>وقت <b class="gold big" id="slt">0</b>ث</span><span>أفضل <b class="gold" id="slb">${bm||'-'}</b></span></div><div id="slw"></div><div style="display:flex;justify-content:center"><canvas id="slcv" width="${SZ}" height="${SZ}" style="width:100%;max-width:${SZ}px;height:auto;display:block;border-radius:16px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas></div><button class="btn alt" id="r" style="margin-top:10px">لعبة جديدة</button>`;
    const cv=$('#slcv'),c2=cv.getContext('2d');
    const rr=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};
    const pos=i=>[PAD+(i%N)*(CELL+GAP),PAD+Math.floor(i/N)*(CELL+GAP)];
    const tile=(v,x,y)=>{
      const gold=won;
      c2.fillStyle='rgba(0,0,0,.35)';rr(x+1,y+3.5,CELL,CELL,CELL*0.16);c2.fill();
      const g2=c2.createLinearGradient(x,y,x,y+CELL);
      if(gold){g2.addColorStop(0,'#f3d98a');g2.addColorStop(1,'#d99f0e')}
      else{g2.addColorStop(0,'#7b5cf0');g2.addColorStop(1,'#4a2fbd')}
      c2.fillStyle=g2;rr(x,y,CELL,CELL,CELL*0.16);c2.fill();
      c2.fillStyle='rgba(255,255,255,.22)';rr(x+CELL*0.09,y+CELL*0.08,CELL*0.82,CELL*0.24,CELL*0.1);c2.fill();
      c2.fillStyle=gold?'#4a3300':'#ffffff';c2.font='bold '+Math.round(CELL*0.42)+'px system-ui,sans-serif';
      c2.textAlign='center';c2.textBaseline='middle';c2.direction='ltr';
      c2.fillText(String(v),x+CELL/2,y+CELL/2+1);
    };
    const paint=()=>{
      c2.clearRect(0,0,SZ,SZ);
      const bg=c2.createLinearGradient(0,0,SZ,SZ);bg.addColorStop(0,'#241b47');bg.addColorStop(1,'#110e26');c2.fillStyle=bg;rr(0,0,SZ,SZ,16);c2.fill();
      c2.strokeStyle='rgba(255,255,255,.07)';c2.lineWidth=2;rr(1,1,SZ-2,SZ-2,16);c2.stroke();
      for(let i=0;i<N*N;i++){const p=pos(i);c2.fillStyle='rgba(255,255,255,.05)';rr(p[0],p[1],CELL,CELL,CELL*0.16);c2.fill()}
      for(let i=0;i<N*N;i++){const v=t[i];if(!v)continue;if(anim&&anim.to===i)continue;const p=pos(i);tile(v,p[0],p[1])}
      if(anim){const a=pos(anim.from),b=pos(anim.to);const e=1-Math.pow(1-anim.f/7,2);
        tile(anim.v,a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e)}
    };
    const checkWin=()=>{if(t.every((v,k)=>v===(k+1)%(N*N))){
        won=true;const b=store.get(bk(),0);if(!b||mv<b){store.set(bk(),mv);const bl=$('#slb');if(bl)bl.textContent=mv}
        $('#slw').innerHTML='<div class="panel pop" style="padding:10px"><div class="big good">مبروك! '+mv+' حركة في '+sec+' ثانية</div></div>';
        beep(900,.2);paint()}};
    const move=i=>{
      if(won||anim)return;
      const e=t.indexOf(0);
      const ok=(Math.abs(i-e)===N)||(Math.abs(i-e)===1&&Math.floor(i/N)===Math.floor(e/N));
      if(!ok)return;
      const v=t[i];[t[i],t[e]]=[t[e],t[i]];mv++;started=true;beep(400,.04);
      $('#slm').textContent=mv;
      anim={from:e,to:i,v,f:0};
      let f=0;const FN=7;
      const st=()=>{f++;anim.f=Math.min(f,FN);paint();
        if(f<FN)later(16,st);else{anim=null;paint();checkWin()}};
      st();
    };
    cv.addEventListener('click',e=>{const q=cv.getBoundingClientRect();const sc=SZ/q.width;
      const x=(e.clientX-q.left)*sc,y=(e.clientY-q.top)*sc;
      const c=Math.floor((x-PAD)/(CELL+GAP)),r=Math.floor((y-PAD)/(CELL+GAP));
      if(r<0||r>=N||c<0||c>=N)return;move(r*N+c)});
    $$('.tab',el).forEach(b=>b.onclick=()=>{store.set('slN',+b.dataset.n);start()});
    $('#r').onclick=()=>start();
    every(1000,()=>{if(started&&!won){sec++;const e=$('#slt');if(e)e.textContent=sec}});
    window.__sl=()=>({t:()=>t,N:()=>N,mv:()=>mv,won:()=>won,move,anim:()=>!!anim,set:x=>{t=x.slice();paint()},canvas:()=>cv.width,cell:i=>{const p=pos(i);return [p[0]+CELL/2,p[1]+CELL/2]}});
    shuf();paint();
  };
  start();
});
/* ===== كاسحة الألغام ===== */
add('mines','كاسحة الألغام','💣','ألعاب ذكاء','٣ مستويات (٧×٧ و٨×٨ و١٠×١٠) مع عدّاد وقت وأحسن وقت، ودوس على الرقم عشان تفتح اللي حواليه لو العلامات مظبوطة',el=>{
  const lv=store.get('minelv','mid'),CF={easy:[7,6,40],mid:[8,10,40],hard:[10,18,32]}[lv],N=CF[0],M=CF[1],CH=CF[2];
  let g,first=true,over=false,flag=false,t0=0,sec=0,rec=false;const bt=store.get('minebest_'+lv,0);
  const mk=()=>g=Array.from({length:N*N},()=>({m:0,o:0,f:0,n:0}));mk();
  const nb=i=>{const r=Math.floor(i/N),c=i%N,o=[];for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;const rr=r+a,cc=c+b;if(rr>=0&&rr<N&&cc>=0&&cc<N)o.push(rr*N+cc)}return o};
  const place=s=>{const ok=shuffle([...Array(N*N).keys()].filter(i=>i!==s&&!nb(s).includes(i))).slice(0,M);ok.forEach(i=>g[i].m=1);g.forEach((x,i)=>x.n=nb(i).filter(j=>g[j].m).length)};
  const open=i=>{const s=[i];while(s.length){const k=s.pop();const x=g[k];if(x.o||x.f)continue;x.o=1;if(x.n===0&&!x.m)nb(k).forEach(j=>s.push(j))}};
  const act=i=>{const x=g[i];if(over)return;if(flag){if(!x.o)x.f=!x.f;return}
    if(x.o){if(x.n>0&&nb(i).filter(j=>g[j].f).length===x.n){nb(i).forEach(j=>{const y=g[j];if(y.f||y.o)return;if(y.m){over=true;y.o=1}else open(j)})}return}
    if(x.f)return;if(first){place(i);first=false;t0=Date.now()}if(x.m){over=true;x.o=1;beep(150,.5,'sawtooth')}else open(i)};
  const CELL=72,S=N*CELL;
  el.innerHTML=`<div class="row">${[['easy','سهل 🙂'],['mid','عادي 😎'],['hard','صعب 🔥']].map(([k,n])=>`<button class="tab ${lv===k?'on':''}" data-lv="${k}">${n}</button>`).join('')}</div><div class="panel row" style="justify-content:space-between;gap:6px"><span><svg width="15" height="15" viewBox="0 0 24 24" style="vertical-align:-3px"><path d="M6 3v18" stroke="#e8eefc" stroke-width="2.6" stroke-linecap="round"/><path d="M6.5 4.5l12 4-12 4z" fill="#ff5252"/></svg> <b id="ml">${M}</b></span><span>⏱ <b id="mt">0</b> ث</span><span class="gold" style="font-size:13px">أحسن: <b id="mb">${bt||'—'}</b></span><button class="btn sm ${flag?'':'alt'}" id="fl" style="flex:0 0 auto">${flag?'🚩 علم':'👆 فتح'}</button></div><div id="mbn"></div><canvas id="mc" width="${S}" height="${S}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:16px;touch-action:manipulation;box-shadow:0 10px 26px #00000066"></canvas><p class="muted" style="text-align:center;margin:6px 0 0">دوسة طويلة على المربع تحط علم</p><button class="btn alt" id="r">من الأول</button>`;
  const cv=$('#mc'),ctx=cv.getContext('2d');
  const revealAt=new Array(N*N).fill(0),flashAt=new Array(N*N).fill(0);
  const NUM=['','#4da6ff','#4dff87','#ff6b6b','#b18cff','#ffb347','#4de1e1','#ffffff','#9aa4b2'];
  const T=()=>performance.now();
  const rr=(x,y,w,h,r)=>{ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()};
  const flagGlyph=(cx,cy,s,alpha)=>{ctx.save();ctx.globalAlpha=alpha===undefined?1:alpha;
    ctx.strokeStyle='#e8eefc';ctx.lineWidth=s*.11;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(cx+s*.22,cy-s*.42);ctx.lineTo(cx+s*.22,cy+s*.40);ctx.stroke();
    ctx.fillStyle='#ff5252';ctx.beginPath();ctx.moveTo(cx+s*.22,cy-s*.40);ctx.lineTo(cx-s*.36,cy-s*.16);ctx.lineTo(cx+s*.22,cy+s*.06);ctx.closePath();ctx.fill();
    ctx.fillStyle='#8fa0c4';ctx.beginPath();ctx.moveTo(cx-s*.30,cy+s*.42);ctx.lineTo(cx+s*.34,cy+s*.42);ctx.lineTo(cx+s*.26,cy+s*.30);ctx.lineTo(cx-s*.22,cy+s*.30);ctx.closePath();ctx.fill();ctx.restore()};
  const mineGlyph=(cx,cy,s,alpha)=>{ctx.save();ctx.globalAlpha=alpha===undefined?1:alpha;
    ctx.strokeStyle='#0a1020';ctx.lineWidth=s*.09;ctx.lineCap='round';
    for(let k=0;k<8;k++){const a=k*Math.PI/4;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*s*.22,cy+Math.sin(a)*s*.22);ctx.lineTo(cx+Math.cos(a)*s*.40,cy+Math.sin(a)*s*.40);ctx.stroke()}
    const mg=ctx.createRadialGradient(cx-s*.09,cy-s*.10,s*.04,cx,cy,s*.30);
    mg.addColorStop(0,'#5a6a8c');mg.addColorStop(1,'#0b1220');
    ctx.fillStyle=mg;ctx.beginPath();ctx.arc(cx,cy,s*.28,0,7);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.arc(cx-s*.09,cy-s*.10,s*.06,0,7);ctx.fill();ctx.restore()};
  const won=()=>!over&&!first&&g.every(x=>x.m||x.o);
  const paint=()=>{
    const t=T();
    const bg=ctx.createLinearGradient(0,0,S,S);
    bg.addColorStop(0,'#16203c');bg.addColorStop(1,'#0a1020');
    ctx.clearRect(0,0,S,S);ctx.fillStyle=bg;ctx.fillRect(0,0,S,S);
    const w=won();
    for(let i=0;i<N*N;i++){
      const x=g[i],r=Math.floor(i/N),c=i%N,px=c*CELL+3,py=r*CELL+3,sz=CELL-6;
      if(!x.o){
        const hg=ctx.createLinearGradient(px,py,px+sz,py+sz);
        hg.addColorStop(0,'#4b5f92');hg.addColorStop(.5,'#33456f');hg.addColorStop(1,'#22304f');
        rr(px,py,sz,sz,sz*.18);ctx.fillStyle=hg;ctx.fill();
        ctx.strokeStyle='rgba(255,255,255,.16)';ctx.lineWidth=2;
        rr(px+1.5,py+1.5,sz-3,sz-3,sz*.16);ctx.stroke();
        ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(px+sz*.16,py+sz-2.5);ctx.lineTo(px+sz-2.5,py+sz-2.5);ctx.lineTo(px+sz-2.5,py+sz*.16);ctx.stroke();
        if(x.f)flagGlyph(px+sz/2,py+sz/2,sz*.82);
        if(over&&x.m&&!x.f)mineGlyph(px+sz/2,py+sz/2,sz,.85);
        if(over&&x.m&&x.f)flagGlyph(px+sz/2,py+sz/2,sz*.82,.75);
        if(t-flashAt[i]<170){ctx.fillStyle='rgba(255,255,255,'+(.30*(1-(t-flashAt[i])/170))+')';rr(px,py,sz,sz,sz*.18);ctx.fill()}
      }else{
        if(!revealAt[i])revealAt[i]=t;
        rr(px,py,sz,sz,sz*.18);ctx.fillStyle='#0d1526';ctx.fill();
        ctx.strokeStyle='rgba(255,255,255,.05)';ctx.lineWidth=2;
        rr(px+1.5,py+1.5,sz-3,sz-3,sz*.16);ctx.stroke();
        const age=t-(revealAt[i]||0);const pop=revealAt[i]&&age<180?1.14-.14*(age/180):1;
        ctx.save();ctx.translate(px+sz/2,py+sz/2);ctx.scale(pop,pop);ctx.translate(-(px+sz/2),-(py+sz/2));
        if(x.m){mineGlyph(px+sz/2,py+sz/2,sz)}
        else if(x.n){ctx.fillStyle=NUM[x.n];ctx.font='bold '+Math.round(sz*.52)+'px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(x.n),px+sz/2,py+sz/2+sz*.03)}
        ctx.restore();
      }
    }
    if(w){
      ctx.save();ctx.shadowColor='#4dff87';ctx.shadowBlur=26;ctx.strokeStyle='#4dff87';ctx.lineWidth=6;
      rr(3,3,S-6,S-6,16);ctx.stroke();ctx.restore();
    }else if(over){
      ctx.save();ctx.shadowColor='#ff4444';ctx.shadowBlur=26;ctx.strokeStyle='#ff4444';ctx.lineWidth=6;
      rr(3,3,S-6,S-6,16);ctx.stroke();ctx.restore();
    }
  };
  const draw=()=>{
    const w=won();
    if(w&&!rec){rec=true;sec=Math.round((Date.now()-t0)/1000);if(sec>0&&(!bt||sec<bt))store.set('minebest_'+lv,sec);beep(900,.2)}
    if(over&&t0&&!sec)sec=Math.round((Date.now()-t0)/1000);
    const left=M-g.filter(x=>x.f).length;
    const l=$('#ml');if(l)l.textContent=left;
    const mt=$('#mt');if(mt)mt.textContent=(w||over)?sec:0;
    const mb=$('#mb');if(mb)mb.textContent=store.get('minebest_'+lv,0)||'—';
    const fl=$('#fl');if(fl){fl.textContent=flag?'🚩 علم':'👆 فتح';fl.className='btn sm '+(flag?'':'alt')}
    const bn=$('#mbn');
    if(bn)bn.innerHTML=over?'<div class="panel bad big">💥 خسرت</div>':w?`<div class="panel good big">🎉 كسبت في ${sec} ثانية!${bt&&sec>=bt?'':' 🏆'}</div>`:'';
    paint();
  };
  const tap=i=>{if(over||rec)return;flashAt[i]=T();act(i);draw()};
  const toggleFlag=i=>{if(over)return;const x=g[i];if(!x.o)x.f=!x.f;draw()};
  const cellAt=e=>{const r=cv.getBoundingClientRect();const x=(e.clientX-r.left)*S/r.width,y=(e.clientY-r.top)*S/r.height;if(x<0||y<0||x>=S||y>=S)return -1;return Math.floor(y/CELL)*N+Math.floor(x/CELL)};
  let lp=null,sup=false;
  cv.addEventListener('pointerdown',e=>{const i=cellAt(e);if(i<0)return;lp=setTimeout(()=>{lp=null;sup=true;toggleFlag(i)},420)});
  const cc=()=>{if(lp){clearTimeout(lp);lp=null}};
  cv.addEventListener('pointerup',cc);cv.addEventListener('pointercancel',cc);cv.addEventListener('pointerleave',cc);
  cv.addEventListener('click',e=>{if(sup){sup=false;return}const i=cellAt(e);if(i>=0)tap(i)});
  $('#r').onclick=()=>openGame('mines');
  $('#fl').onclick=()=>{flag=!flag;draw()};
  $$('[data-lv]',el).forEach(b=>b.onclick=()=>{store.set('minelv',b.dataset.lv);openGame('mines')});
  every(500,()=>{if(t0&&!over&&!rec){const e=$('#mt');if(e)e.textContent=Math.round((Date.now()-t0)/1000)}});
  every(60,()=>{const t=T();let need=won()||over;if(!need){for(let i=0;i<N*N;i++){if(t-flashAt[i]<170||(g[i].o&&t-(revealAt[i]||0)<200)){need=true;break}}}if(need)paint()});
  window.__mn=()=>({g,N,M,lv,act,draw,tap,flag:()=>flag,toggle:toggleFlag,over:()=>over,won:()=>rec,nb,first:()=>first,sec:()=>sec});
  draw();
});

/* ===== أعلى أو أقل ===== */
add('hilo','أعلى ولا أقل؟','🃏','ألعاب حظ','خمّن: الورقة الجاية أعلى ولا أقل؟ النقط على حسب صعوبة التخمين — وخزّن اللي في إيدك قبل ما تغلط',el=>{
  const RN=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  const SU=['♠','♥','♦','♣'];
  const SESSION=15;
  const fresh=()=>shuffle([...Array(13).keys()].flatMap(i=>SU.map(s=>({v:i+1,s:s}))));
  let deck=fresh(),cur=deck.pop(),pts=0,pot=0,streak=0,maxStreak=0,calls=0,phase='play',msg='',lastPts=0;
  let best=store.get('hipoints',0)||0;
  const bestInit=best;
  const odds=()=>{let hi=0,lo=0;deck.forEach(c=>{if(c.v>cur.v)hi++;else if(c.v<cur.v)lo++});const t=hi+lo;return {hi:hi,lo:lo,t:t,ph:t?Math.round(hi*100/t):0,pl:t?100-Math.round(hi*100/t):0}};
  const pay=p=>Math.max(1,Math.round(100/Math.max(1,p)));
  const cardHTML=c=>{const red=c.s==='♥'||c.s==='♦';
    return `<div class="pop" style="display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:96px;height:136px;border-radius:14px;background:linear-gradient(160deg,#ffffff,#e9e5fb);color:${red?'#d81b60':'#241a4a'};font-weight:800;box-shadow:0 10px 24px #0008"><span style="font-size:44px;line-height:1">${RN[c.v]}</span><span style="font-size:30px;line-height:1.1">${c.s}</span></div>`};
  const paint=()=>{
    const b=$('#hibox');if(!b)return;
    if(phase==='over'){
      b.innerHTML=`<div class="panel pop" style="text-align:center;padding:12px 8px"><div class="muted">خلص الشوط</div><div class="huge gold" style="font-size:42px">${pts}</div>${pts>0&&pts>bestInit?'<div class="good">رقم قياسي جديد</div>':`<div class="muted">أحسن: ${best}</div>`}`
       +`<div class="row" style="justify-content:space-around;margin-top:8px;font-size:13px;flex-wrap:wrap;gap:6px"><span>سحبات <b>${calls}</b></span><span>أطول سلسلة <b>${maxStreak}</b></span><span>أكبر سحبة <b>${lastPts}</b></span></div>`
       +`<div class="row" style="justify-content:center;margin-top:10px"><button class="btn" id="hiAgain">العب تاني</button></div></div>`;
      const g=$('#hiAgain');if(g)g.onclick=()=>openGame('hilo');
      return;
    }
    const o=odds(),ph=pay(o.ph),pl=pay(o.pl),canH=o.hi>0,canL=o.lo>0;
    b.innerHTML=`<div class="panel row" style="justify-content:space-around;padding:7px 4px;font-size:12px;flex-wrap:nowrap"><span>نقط <b class="gold" style="font-size:16px">${pts}</b></span><span>في إيدك <b class="gold" style="font-size:16px">${pot}</b></span><span>سلسلة <b class="gold" style="font-size:16px">${streak}</b></span><span>أحسن <b class="gold" style="font-size:16px">${best}</b></span></div>`
     +`<div class="reveal" style="margin-top:8px"><div class="row" style="justify-content:center">${cardHTML(cur)}</div><div class="big" style="margin-top:8px;min-height:26px">${msg}</div></div>`
     +`<div class="row" style="justify-content:center;gap:8px"><button class="btn" id="h"${canH?'':' disabled style="opacity:.45"'}>أعلى${canH?' +'+ph:''}</button><button class="btn alt" id="l"${canL?'':' disabled style="opacity:.45"'}>أقل${canL?' +'+pl:''}</button></div>`
     +`<div class="row" style="justify-content:center;margin-top:6px"><button class="btn alt" id="bank" style="font-size:14px"${pot>0?'':' disabled style="opacity:.45"'}>خزّن${pot>0?' +'+pot:''}</button></div>`
     +`<p class="muted" style="text-align:center;font-size:12px;margin-top:6px">فرصة الأعلى ${o.ph}% · فرصة الأقل ${o.pl}% — محسوبة من الكروت الباقية</p>`
     +`<p class="muted" style="text-align:center;font-size:12px;margin:2px 0 0">السحبة ${Math.min(calls+1,SESSION)} من ${SESSION} · باقي ${deck.length} كارت</p>`;
    const h=$('#h'),l=$('#l'),bk=$('#bank');
    if(h)h.onclick=()=>guess(true);
    if(l)l.onclick=()=>guess(false);
    if(bk)bk.onclick=bank;
  };
  const bank=()=>{
    if(phase!=='play'||pot<=0)return;
    pts+=pot;msg='خزّنت +'+pot;pot=0;beep(950,.1);
    if(pts>best){best=pts;store.set('hipoints',best)}
    paint();
  };
  const fin=()=>{
    if(phase==='over')return;
    if(pot>0){pts+=pot;pot=0}
    phase='over';
    if(pts>best){best=pts;store.set('hipoints',best)}
    paint();beep(880,.25);
  };
  const guess=up=>{
    if(phase!=='play')return;
    const o=odds();
    if(up&&o.hi===0)return;
    if(!up&&o.lo===0)return;
    if(!deck.length){deck=fresh();msg='شدة جديدة';paint();return}
    const n=deck.pop();
    if(n.v===cur.v){msg='نفس الرقم — بنعيد السحب';beep(500,.06);paint();return}
    const earn=pay(up?o.ph:o.pl),right=(n.v>cur.v)===up;
    if(right){pot+=earn;lastPts=earn;streak++;if(streak>maxStreak)maxStreak=streak;calls++;msg='صح! +'+earn;beep(800,.1)}
    else{const lost=pot;pot=0;streak=0;calls++;msg=lost>0?('غلط — ضاع '+lost):'غلط';beep(200,.3);buzz(50)}
    cur=n;
    if(calls>=SESSION)return fin();
    paint();
  };
  el.innerHTML=`<div id="hibox"></div>`;
  window.__hi=()=>({cur:()=>cur,deck:()=>deck.length,odds:odds,pts:()=>pts,pot:()=>pot,streak:()=>streak,maxStreak:()=>maxStreak,
    calls:()=>calls,phase:()=>phase,msg:()=>msg,best:()=>best,bestInit:()=>bestInit,pay:pay,guess:guess,bank:bank,fin:fin,
    setCur:c=>{cur=c;paint()},setDeck:l=>{deck=l.slice();paint()},setCalls:n=>{calls=n},
    box:()=>$('#hibox')});
  paint();
});

/* ===== بلاك جاك 21 ===== */
add('bj','واحد وعشرين','♠️','ألعاب حظ','اقرب لـ 21 من غير ما تعدي — ورق مرسوم، دبل، وسلسلة انتصارات',el=>{
  const ST=`<style>
  .bjhand{display:flex;justify-content:center;align-items:center;min-height:76px;direction:ltr}
  .bjc,.bjb{position:relative;width:48px;height:68px;border-radius:8px;flex:0 0 auto;margin-left:4px;
    box-shadow:0 3px 10px #0007,inset 0 0 0 1px #0002}
  .bjc:first-child,.bjb:first-child{margin-left:0}
  .bjc{background:linear-gradient(160deg,#ffffff,#ece7fb)}
  .bjb{background:repeating-linear-gradient(45deg,#3b3170 0 6px,#4a3f8a 6px 12px);
    box-shadow:0 3px 10px #0007,inset 0 0 0 2px rgba(255,213,74,.35)}
  .bjc .rk{position:absolute;font:800 11px/1 system-ui,sans-serif;letter-spacing:-.3px}
  .bjc .rk.t{top:3px;left:4px}
  .bjc .rk.b{bottom:3px;right:4px;transform:rotate(180deg)}
  .bjc .cn{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
  .bjc .cn svg{width:22px;height:22px}
  .bjc .fc{font:800 25px/1 system-ui,sans-serif}
  .bjc.in,.bjb.in{animation:bjin .26s ease both}
  @keyframes bjin{from{transform:translateY(-18px) scale(.82)}to{transform:none}}
  @media (prefers-reduced-motion:reduce){.bjc.in,.bjb.in{animation:none}}
  .bjpill{display:inline-block;padding:2px 9px;border-radius:999px;background:#ffffff14;font-size:12px;border:1px solid #ffffff1f}
  </style>`;
  const SUITS={
    '♠':'M12 2.5c3.2 3.6 7.5 6.4 7.5 9.6 0 2.3-1.7 3.7-3.4 3.7-1 0-1.9-.4-2.5-1 .2 1.9.9 3 2 3.8H8.4c1.1-.8 1.8-1.9 2-3.8-.6.6-1.5 1-2.5 1-1.7 0-3.4-1.4-3.4-3.7 0-3.2 4.3-6 7.5-9.6z',
    '♥':'M12 20.8 4.7 13.4a4.8 4.8 0 016.8-6.8l.5.5.5-.5a4.8 4.8 0 016.8 6.8z',
    '♦':'M12 2.3 20 12l-8 9.7L4 12z',
    '♣':'M12 2.4a4 4 0 00-3.3 6.2 4 4 0 10-2 7.5c1 0 1.9-.4 2.6-1-.2 1.7-.8 2.8-1.7 3.5h8.8c-.9-.7-1.5-1.8-1.7-3.5.7.6 1.6 1 2.6 1a4 4 0 10-2-7.5A4 4 0 0012 2.4z'
  };
  const RED={'♥':1,'♦':1};
  let deck,ph,dh,state,scored=false,streak=store.get('bjstreak',0),best=store.get('bjbest',0),lastRes='',pNew=-1,dNew=-1;
  const val=h=>{let s=0,a=0;h.forEach(c=>{if(c.v===1){a++;s+=11}else s+=Math.min(c.v,10)});while(s>21&&a){s-=10;a--}return s};
  const cv=v=>['','A',2,3,4,5,6,7,8,9,10,'J','Q','K'][v];
  const fresh=()=>shuffle([...Array(13).keys()].flatMap(i=>['♠','♥','♦','♣'].map(s=>({v:i+1,s}))));
  const need=()=>{if(!deck||deck.length<8)deck=(deck||[]).concat(fresh())};
  const pip=c=>'<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:'+(RED[c.s]?'#d81b60':'#241a4a')+'"><path d="'+SUITS[c.s]+'"/></svg>';
  const card=(c,isNew)=>{const col=RED[c.s]?'#d81b60':'#241a4a',rk=cv(c.v);
    return '<span class="bjc'+(isNew?' in':'')+'">'+
      '<b class="rk t" style="color:'+col+'">'+rk+'</b>'+
      '<b class="rk b" style="color:'+col+'">'+rk+'</b>'+
      '<span class="cn">'+(c.v>10?'<span class="fc" style="color:'+col+'">'+rk+'</span>':pip(c))+'</span>'+
    '</span>'};
  const back=isNew=>'<span class="bjb'+(isNew?' in':'')+'"></span>';
  const start=()=>{need();ph=[deck.pop(),deck.pop()];dh=[deck.pop(),deck.pop()];state='play';scored=false;lastRes='';pNew=0;dNew=0;draw()};
  const hit=()=>{if(state!=='play')return false;need();ph.push(deck.pop());try{beep(500,.05)}catch(e){}
    pNew=ph.length-1;dNew=-1;
    if(val(ph)>21){state='done'}draw();return true};
  const stand=()=>{if(state!=='play')return false;while(val(dh)<17){need();dh.push(deck.pop())}state='done';pNew=-1;dNew=1;draw();return true};
  const dbl=()=>{if(state!=='play'||ph.length!==2)return false;need();ph.push(deck.pop());try{beep(640,.07)}catch(e){}
    while(val(dh)<17){need();dh.push(deck.pop())}state='done';pNew=2;dNew=1;draw();return true};
  const draw=()=>{
    const pv=val(ph),dv=val(dh),pn=ph.length;
    let cls='good',res='';
    if(state==='done'){
      const win=pv<=21&&(dv>21||pv>dv),push=pv<=21&&dv<=21&&pv===dv;
      if(!scored){scored=true;if(win){streak++;if(streak>best)best=streak}else if(!push){streak=0}
        store.set('bjstreak',streak);store.set('bjbest',best)}
      if(pv>21){res='عديت 21 وخسرت';cls='bad'}
      else if(dv>21){res='الموبايل عدى 21 — كسبت'}
      else if(pv>dv){res='كسبت'}
      else if(pv===dv){res='تعادل';cls=''}
      else{res='الموبايل كسب';cls='bad'}
      if(pv===21&&pn===2&&!push)res+=' · بلاك جاك';
      lastRes=res;
    }
    const pill=v=>'<span class="bjpill">'+(v>21?'عدى 21 · ':'')+v+'</span>';
    el.innerHTML=ST+
      (state==='done'?('<div id="bjres" class="panel pop" style="text-align:center;padding:12px 10px;margin-bottom:8px;border:1px solid rgba(255,213,74,.35)">'+
        '<div class="big '+cls+'">'+res+'</div>'+
        '<div class="muted" style="font-size:12.5px;margin-top:3px">إنت <b class="gold">'+pv+'</b> · الموبايل <b class="gold">'+dv+'</b></div>'+
        '<button class="btn sm" id="bja" style="margin-top:9px">جولة جديدة</button>'+
      '</div>'):'')+
      '<div class="panel row" style="justify-content:space-around;padding:8px 8px;font-size:12.5px">'+
        '<span>سلسلة <b class="gold big">'+streak+'</b></span>'+
        '<span>أحسن سلسلة <b class="gold">'+best+'</b></span>'+
      '</div>'+
      '<div class="panel" style="padding:10px 8px">'+
        '<div class="row" style="justify-content:space-between;padding:0 6px 4px"><span class="muted" style="font-size:12.5px">الموبايل</span>'+(state==='done'?pill(dv):'<span class="bjpill">؟</span>')+'</div>'+
        '<div class="bjhand">'+dh.map((c,i)=>(state==='play'&&i===1)?back(i===dNew):card(c,i===dNew)).join('')+'</div>'+
      '</div>'+
      '<div class="panel" style="padding:10px 8px">'+
        '<div class="row" style="justify-content:space-between;padding:0 6px 4px"><span class="muted" style="font-size:12.5px">إنت</span>'+pill(pv)+'</div>'+
        '<div class="bjhand">'+ph.map((c,i)=>card(c,i===pNew)).join('')+'</div>'+
      '</div>'+
      (state==='play'
        ?('<div class="row" style="gap:7px;margin-top:2px">'+
          '<button class="btn sm" id="bhit" style="flex:1 1 0;white-space:nowrap;font-size:13px;margin:0">هات ورقة</button>'+
          '<button class="btn sm alt" id="bst" style="flex:1 1 0;white-space:nowrap;font-size:13px;margin:0">كفاية</button>'+
          (ph.length===2?'<button class="btn sm alt" id="bdb" style="flex:1 1 0;white-space:nowrap;font-size:13px;margin:0">دبل</button>':'')+
        '</div>')
        :'');
    if(state==='play'){
      el.querySelector('#bhit').onclick=()=>hit();
      el.querySelector('#bst').onclick=()=>stand();
      const db=el.querySelector('#bdb');if(db)db.onclick=()=>dbl();
    }else{
      const a=el.querySelector('#bja');if(a)a.onclick=()=>start();
    }
  };
  window.__bj=()=>({
    state:()=>state,ph:()=>ph.slice(),dh:()=>dh.slice(),pv:()=>val(ph),dv:()=>val(dh),
    streak:()=>streak,best:()=>best,result:()=>lastRes,
    cards:()=>el.querySelectorAll('.bjc').length,hole:()=>el.querySelectorAll('.bjb').length,
    suits:()=>el.querySelectorAll('.bjc svg').length,
    hit,stand,dbl,
    set:(p,d)=>{ph=p.slice();dh=d.slice();state='play';scored=false;lastRes='';pNew=0;dNew=0;draw();return true}
  });
  start();
});

/* ===== أطفي الأنوار ===== */
add('lights','أطفي الأنوار','💡','ألعاب ذكاء','اطفي كل الأنوار: ٣×٣ أو ٤×٤ أو ٥×٥ — بمستويات، تلميح من الحل المثالي، تراجع، وأقل حل محسوب بالظبط',el=>{
  const ST=`<style>
  .lgwrap{display:grid;gap:7px;justify-content:center;margin:0 auto;width:min(318px,86vw)}
  .lgb{position:relative;aspect-ratio:1;border:0;padding:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
  .lgb i{position:absolute;inset:0;border-radius:50%;display:block;transition:background .18s ease,box-shadow .18s ease,transform .12s ease;
    background:radial-gradient(circle at 34% 28%,#3b2a70,#1b1136 72%);
    box-shadow:inset 0 0 0 1px rgba(255,255,255,.09),inset 0 -6px 12px rgba(0,0,0,.35)}
  .lgb i::after{content:'';position:absolute;left:50%;top:40%;width:32%;height:20%;transform:translateX(-50%);
    border-radius:45%;border:2px solid rgba(255,255,255,.10)}
  .lgb.on i{background:radial-gradient(circle at 34% 28%,#fffdf0,#ffe27a 42%,#f5a800 78%);
    box-shadow:0 0 16px 3px rgba(255,205,60,.55),0 0 44px 10px rgba(255,170,0,.16),inset 0 0 0 1px rgba(255,255,255,.45)}
  .lgb.on i::after{border-color:rgba(120,70,0,.4)}
  .lgb.hit i{transform:scale(.88)}
  .lgb.tip i{box-shadow:0 0 0 3px #7ef0c0,0 0 18px 4px rgba(126,240,192,.5)}
  .lgb:active i{transform:scale(.92)}
  </style>`;
  const start=()=>{
    let N=store.get('lgN',5);if(![3,4,5].includes(N))N=5;
    let g=[],g0=[],mv=0,par=0,won=false,hist=[],sol={min:0,presses:null},level=1,hints=3,tip=-1,gen=0;
    const tgArr=(b,r,c)=>{[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,d])=>{const rr=r+a,cc=c+d;if(rr>=0&&rr<N&&cc>=0&&cc<N)b[rr*N+cc]^=1})};
    const tg=i=>tgArr(g,Math.floor(i/N),i%N);
    const cross=i=>{const r=Math.floor(i/N),c=i%N,out=[];[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,d])=>{const rr=r+a,cc=c+d;if(rr>=0&&rr<N&&cc>=0&&cc<N)out.push(rr*N+cc)});return out};
    const minSolve=b=>{
      let best=null,bp=null;
      for(let mask=0;mask<(1<<N);mask++){
        const p=new Array(N*N).fill(0),b2=b.slice();
        const pr=(r,c)=>{p[r*N+c]^=1;tgArr(b2,r,c)};
        for(let c=0;c<N;c++)if(mask>>c&1)pr(0,c);
        for(let r=1;r<N;r++)for(let c=0;c<N;c++)if(b2[(r-1)*N+c])pr(r,c);
        if(b2.every(v=>!v)){const k=p.reduce((a,v)=>a+v,0);if(best===null||k<best){best=k;bp=p}}
      }
      return {min:best,presses:bp};
    };
    const bkOf=n=>'lgbest'+n;
    const newBoard=()=>{
      gen++;const my=gen;
      const k=Math.min(N*N,3+Math.floor((level-1)*0.8));
      do{
        g=Array(N*N).fill(0);
        const set=new Set();
        while(set.size<k)set.add(rand(N*N));
        set.forEach(i=>tg(i));
      }while(g.every(x=>!x));
      g0=g.slice();sol=minSolve(g0);par=sol.min===null?0:sol.min;hist=[];mv=0;won=false;hints=3;tip=-1;
      draw();
    };
    const lit=()=>g.filter(v=>v).length;
    const flash=idx=>{
      const my=gen;
      idx.forEach((ix,n)=>later(n*22,()=>{
        if(my!==gen||!ok())return;
        const b=el.querySelector('.lgb[data-i="'+ix+'"]');
        if(!b)return;b.classList.add('hit');later(130,()=>{if(b)b.classList.remove('hit')});
      }));
    };
    const draw=()=>{
      const bm=store.get(bkOf(N),0);
      el.innerHTML=ST+
        (won?('<div id="lgwin" class="panel pop" style="text-align:center;padding:12px 10px;margin-bottom:8px;border:1px solid rgba(255,213,74,.35)">'+
          '<div class="big good">كل الأنوار طفت</div>'+
          '<div class="muted" style="font-size:13px;margin-top:3px">حركات <b class="gold">'+mv+'</b> · أقل حل <b class="gold">'+par+'</b>'+(mv<=par?' · <b class="gold">حل مثالي</b>':'')+'</div>'+
          '<button class="btn sm" id="lgnx" style="margin-top:9px">المستوى الجاي</button>'+
        '</div>'):'')+
        '<div class="row" dir="ltr" style="justify-content:center;gap:6px;margin-bottom:7px">'+[3,4,5].map(n=>'<button class="tab '+(N===n?'on':'')+'" data-n="'+n+'">'+n+'×'+n+'</button>').join('')+'</div>'+
        '<div class="panel row" style="justify-content:space-around;padding:8px 8px;font-size:12.5px;text-align:center">'+
          '<span>مستوى <b class="gold big">'+level+'</b></span>'+
          '<span>حركات <b class="gold big">'+mv+'</b></span>'+
          '<span>أقل حل <b class="gold big">'+par+'</b></span>'+
        '</div>'+
        '<div class="lgwrap" id="lgbd" style="grid-template-columns:repeat('+N+',minmax(0,1fr))">'+
          g.map((v,i)=>'<button class="lgb'+(v?' on':'')+(i===tip?' tip':'')+'" data-i="'+i+'" aria-label="'+(v?'نور شغال':'نور طافي')+'"><i></i></button>').join('')+
        '</div>'+
        '<div class="muted" style="text-align:center;font-size:12px;margin-top:8px">فاضل <b class="gold">'+lit()+'</b> نور'+(bm?(' · أفضل <b class="gold">'+bm+'</b> حركة'):' · مفيش أفضل نتيجة لسه')+'</div>'+
        '<div class="row" style="gap:7px;margin-top:9px">'+
          '<button class="btn sm alt" id="lgh" style="flex:1 1 0;white-space:nowrap;font-size:12.5px;margin:0'+(hints&&!won?'':';opacity:.45')+'"'+(hints&&!won?'':' disabled')+'>تلميح ('+hints+')</button>'+
          '<button class="btn sm alt" id="lgu" style="flex:1 1 0;white-space:nowrap;font-size:12.5px;margin:0'+(hist.length&&!won?'':';opacity:.45')+'"'+(hist.length&&!won?'':' disabled')+'>تراجع</button>'+
        '</div>'+
        '<div class="row" style="gap:7px;margin-top:7px">'+
          '<button class="btn sm alt" id="lgs" style="flex:1 1 0;white-space:nowrap;font-size:12.5px;margin:0">من الأول</button>'+
          '<button class="btn sm" id="lgr" style="flex:1 1 0;white-space:nowrap;font-size:12.5px;margin:0">لعبة جديدة</button>'+
        '</div>';
      const sp=el.querySelector('#lgnx');if(sp)sp.onclick=()=>{level++;newBoard()};
      el.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(n===N)return;store.set('lgN',n);N=n;level=1;newBoard()});
      el.querySelectorAll('.lgb').forEach(b=>b.onclick=()=>press(+b.dataset.i));
      const h=el.querySelector('#lgh');if(h)h.onclick=()=>hint();
      const u=el.querySelector('#lgu');if(u)u.onclick=()=>undo();
      const s=el.querySelector('#lgs');if(s)s.onclick=()=>restart();
      const r=el.querySelector('#lgr');if(r)r.onclick=()=>newBoard();
    };
    const press=i=>{
      if(won||i<0||i>=N*N)return false;
      tg(i);mv++;hist.push(i);tip=-1;
      try{beep(500,.04)}catch(e){}
      const done=g.every(x=>!x);
      if(done){won=true;const bm=store.get(bkOf(N),0);if(!bm||mv<bm)store.set(bkOf(N),mv);try{beep(900,.2)}catch(e){}}
      draw();flash(cross(i));
      return true;
    };
    const undo=()=>{
      if(won||!hist.length)return false;
      const i=hist.pop();tg(i);mv=Math.max(0,mv-1);tip=-1;
      try{beep(380,.04)}catch(e){}
      draw();flash(cross(i));
      return true;
    };
    const restart=()=>{g=g0.slice();mv=0;hist=[];won=false;tip=-1;draw();return true};
    const hint=()=>{
      if(won||!hints)return -1;
      const s2=minSolve(g);
      if(!s2.presses)return -1;
      let pick=-1;
      for(let i=0;i<s2.presses.length;i++)if(s2.presses[i]){pick=i;break}
      if(pick<0)return -1;
      hints--;tip=pick;draw();
      const b=el.querySelector('.lgb[data-i="'+pick+'"]');
      if(b){b.classList.add('hit');later(160,()=>{if(b)b.classList.remove('hit')})}
      return pick;
    };
    window.__lg={
      state:()=>({N,level,mv,par,won,lit:lit(),hints,hist:hist.length,tip,g:g.slice(),g0:g0.slice(),onCells:el.querySelectorAll('.lgb.on').length,cells:el.querySelectorAll('.lgb').length}),
      press:i=>press(i),
      hint:()=>hint(),
      undo:()=>undo(),
      restart:()=>restart(),
      nextLevel:()=>{level++;newBoard();return level},
      setLevel:n=>{level=n;newBoard();return level},
      solve:()=>({min:sol.min,presses:sol.presses?sol.presses.slice():null}),
      solver:()=>{const r=minSolve(g);return {min:r.min,presses:r.presses?r.presses.slice():null}},
      bestOf:b=>minSolve(b||g).min
    };
    newBoard();
  };
  start();
});

/* ===== فلابي ===== */
add('flappy','الطيّار','🐦','ألعاب أركيد','اضغط عشان تطير',el=>{
  el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>النقاط <b class="gold big" id="s">0</b></span><span class="gold">الأفضل <b id="fb">${store.get('flbest',0)}</b></span></div><div class="row"><canvas id="cv" width="300" height="400" style="width:100%;max-width:320px;display:block;margin:0 auto;border-radius:14px;touch-action:none;box-shadow:0 8px 22px #00000066"></canvas></div><p class="muted" style="text-align:center">اضغط على الشاشة أو المسافة. الفتحة بتضيق والسرعة بتزيد كل ما تجيب نقاط</p>`;
  const cv=$('#cv'),c=cv.getContext('2d');const HG=n=>Math.max(42,60-Math.floor(n/5)*3);let y=200,v=0,pipes=[{x:320,g:120+rand(160),h:60}],sc=0,dead=false,started=false,flapT=0,shk=0,parts=[],pop=[],W=300,H=400;
  const cl=[];for(let i=0;i<7;i++)cl.push({x:rand(320),y:14+rand(130),s:.55+Math.random()*.9,sp:.15+Math.random()*.45});
  const rr=(x,yy,w,h,r)=>{c.beginPath();c.moveTo(x+r,yy);c.arcTo(x+w,yy,x+w,yy+h,r);c.arcTo(x+w,yy+h,x,yy+h,r);c.arcTo(x,yy+h,x,yy,r);c.arcTo(x,yy,x+w,yy,r);c.closePath()};
  const puff=(x,yy,n)=>{for(let i=0;i<n;i++){const a=Math.random()*6.28,s=.6+Math.random()*2;parts.push({x,y:yy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:16+Math.random()*10,l0:26,r:1.2+Math.random()*1.8})}};
  const flap=()=>{if(dead){openGame('flappy');return}started=true;v=-6.2;flapT=1;puff(58,y+8,3);beep(500,.04)};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();flap()});listen(document,'keydown',e=>{if(e.code==='Space'){e.preventDefault();flap()}});
  window.__fl=()=>({pipes,sc:()=>sc,flap,setsc:n=>{sc=n},dead:()=>dead,started:()=>started,y:()=>y,parts:()=>parts.length});
  const bird=(x,yy,rot,t)=>{
    c.save();c.translate(x,yy);c.rotate(rot);
    c.fillStyle='#f9a825';c.beginPath();c.moveTo(-13,0);c.lineTo(-25,-7);c.lineTo(-24,5);c.closePath();c.fill();
    const bg=c.createRadialGradient(-5,-5,2,0,0,18);
    bg.addColorStop(0,'#fff9c4');bg.addColorStop(.5,'#ffd54a');bg.addColorStop(1,'#f9a825');
    c.fillStyle=bg;c.beginPath();c.ellipse(0,0,16,13,0,0,7);c.fill();
    c.strokeStyle='#8d6e00';c.lineWidth=1.4;c.stroke();
    c.fillStyle='#fff8d6';c.beginPath();c.ellipse(1.5,4,10,6.5,0,0,7);c.fill();
    const wa=Math.sin(t/85)*.55*(flapT>.02?1:.4)+.35;
    c.save();c.translate(-2,2);c.rotate(-wa);
    c.fillStyle='#ffca28';c.beginPath();c.ellipse(0,0,9.5,6,0,0,7);c.fill();
    c.strokeStyle='#8d6e00';c.lineWidth=1.1;c.stroke();c.restore();
    c.fillStyle='#fff';c.beginPath();c.arc(7,-5.5,5,0,7);c.fill();
    c.fillStyle='#263238';c.beginPath();c.arc(8.6,-5.5,2.3,0,7);c.fill();
    c.fillStyle='#ff7043';c.beginPath();c.moveTo(14,0);c.lineTo(25,4);c.lineTo(14,8);c.closePath();c.fill();
    c.strokeStyle='#bf360c';c.lineWidth=1;c.stroke();
    c.restore()};
  every(16,()=>{const t=performance.now();flapT*=.88;if(flapT<.02)flapT=0;
    if(started&&!dead){v+=.38;y+=v;pipes.forEach(p=>p.x-=2.2+Math.min(1.2,sc/25));
      if(pipes[pipes.length-1].x<150){const h=HG(sc);pipes.push({x:320,g:h+50+rand(300-2*h+10),h})}
      if(pipes[0].x<-50){pipes.shift()}
      pipes.forEach(p=>{if(!p.s&&p.x+40<70){p.s=1;sc++;$('#s').textContent=sc;beep(900,.05);pop.push({x:84,y:y-18,l:26})}
        if(70+14>p.x&&70-14<p.x+44&&(y-14<p.g-p.h||y+14>p.g+p.h))dead=true});
      if(y>386||y<14)dead=true;
      if(dead){beep(150,.5,'sawtooth');shk=12;puff(70,y,12);if(sc>store.get('flbest',0))store.set('flbest',sc);$('#fb').textContent=Math.max(sc,store.get('flbest',0))}}
    c.setTransform(1,0,0,1,0,0);
    const sky=c.createLinearGradient(0,0,0,H);
    sky.addColorStop(0,'#4fc3f7');sky.addColorStop(.55,'#81d4fa');sky.addColorStop(1,'#b3e5fc');
    c.fillStyle=sky;c.fillRect(0,0,W,H);
    const sg=c.createRadialGradient(246,44,4,246,44,70);
    sg.addColorStop(0,'#fffde7');sg.addColorStop(.35,'#fff59d55');sg.addColorStop(1,'#fff59d00');
    c.fillStyle=sg;c.beginPath();c.arc(246,44,70,0,7);c.fill();
    c.fillStyle='#fff9c4';c.beginPath();c.arc(246,44,17,0,7);c.fill();
    cl.forEach(k=>{k.x-=(started&&!dead?k.sp*(2.2+Math.min(1.2,sc/25)):k.sp);if(k.x<-50)k.x=320+rand(60);
      c.fillStyle='rgba(255,255,255,.78)';
      c.beginPath();c.ellipse(k.x,k.y,26*k.s,13*k.s,0,0,7);c.fill();
      c.beginPath();c.ellipse(k.x+18*k.s,k.y+4*k.s,17*k.s,10*k.s,0,0,7);c.fill();
      c.beginPath();c.ellipse(k.x-17*k.s,k.y+4*k.s,15*k.s,9*k.s,0,0,7);c.fill()});
    c.fillStyle='#a5d6a7';c.beginPath();c.moveTo(0,330);c.quadraticCurveTo(70,286,150,330);c.quadraticCurveTo(230,290,300,330);c.lineTo(300,400);c.lineTo(0,400);c.closePath();c.fill();
    c.fillStyle='#81c784';c.beginPath();c.moveTo(0,352);c.quadraticCurveTo(90,318,180,352);c.quadraticCurveTo(250,326,300,352);c.lineTo(300,400);c.lineTo(0,400);c.closePath();c.fill();
    c.save();
    if(shk>0){c.translate((Math.random()-.5)*shk,(Math.random()-.5)*shk);shk*=.86;if(shk<.5)shk=0}
    pipes.forEach(p=>{
      const topH=p.g-p.h,botY=p.g+p.h;
      const pg=c.createLinearGradient(p.x,0,p.x+44,0);
      pg.addColorStop(0,'#1b5e20');pg.addColorStop(.3,'#66bb6a');pg.addColorStop(.6,'#43a047');pg.addColorStop(1,'#2e7d32');
      c.fillStyle=pg;
      rr(p.x,0,44,Math.max(6,topH-14),5);c.fill();
      c.strokeStyle='#0d3d12';c.lineWidth=1.5;c.stroke();
      c.fillStyle=pg;rr(p.x-4,topH-16,52,16,5);c.fill();c.stroke();
      c.fillStyle='#ffffff33';rr(p.x+6,2,6,Math.max(4,topH-18),3);c.fill();
      c.fillStyle=pg;
      rr(p.x,botY+14,44,Math.max(6,H-botY-14),5);c.fill();c.strokeStyle='#0d3d12';c.stroke();
      c.fillStyle=pg;rr(p.x-4,botY,52,16,5);c.fill();c.strokeStyle='#0d3d12';c.stroke();
      c.fillStyle='#ffffff33';rr(p.x+6,botY+16,6,Math.max(4,H-botY-18),3);c.fill();
    });
    const gy=386;
    const gg=c.createLinearGradient(0,gy,0,H);
    gg.addColorStop(0,'#7cb342');gg.addColorStop(.35,'#558b2f');gg.addColorStop(1,'#33691e');
    c.fillStyle=gg;c.fillRect(0,gy,W,H-gy);
    c.fillStyle='#aed581';c.fillRect(0,gy,W,3);
    for(let i=0;i<12;i++){c.fillStyle='#00000012';c.fillRect((i*29+((t/40)%29))%W,gy+8,7,2)}
    for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.x+=q.vx;q.y+=q.vy;q.vy+=.12;q.l--;if(q.l<=0){parts.splice(i,1);continue}
      c.globalAlpha=Math.max(0,q.l/q.l0);c.fillStyle='#fff59d';c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill();c.globalAlpha=1}
    bird(70,y,Math.max(-.5,Math.min(.9,v/14)),t);
    for(let i=pop.length-1;i>=0;i--){const q=pop[i];q.y-=.9;q.l--;if(q.l<=0){pop.splice(i,1);continue}
      c.globalAlpha=Math.min(1,q.l/12);c.fillStyle='#fff';c.font='bold 18px sans-serif';c.textAlign='center';c.fillText('+1',q.x,q.y);c.globalAlpha=1}
    if(!started){
      c.fillStyle='rgba(0,0,0,.28)';rr(60,104,180,74,14);c.fill();
      c.fillStyle='#fff';c.font='bold 20px sans-serif';c.textAlign='center';c.fillText('اضغط للبدء',150,136);
      const pu=1+.18*Math.sin(t/220);
      c.strokeStyle='#ffffffaa';c.lineWidth=2;c.beginPath();c.arc(150,160,6*pu,0,7);c.stroke();
    }
    if(dead){
      c.fillStyle='rgba(8,10,25,.72)';rr(38,138,224,124,18);c.fill();
      c.strokeStyle='#ffffff33';c.lineWidth=1.5;c.stroke();
      c.textAlign='center';
      const med=sc>=30?'🥇':sc>=15?'🥈':sc>=5?'🥉':'';
      c.font='bold 21px sans-serif';c.fillStyle=med?'#ffd54a':'#fff';
      c.fillText(med?(med+' خسرت!'):'خسرت!',150,180);
      c.font='bold 15px sans-serif';c.fillStyle='#e3f2fd';c.fillText('نقاطك: '+sc,150,208);
      c.font='13px sans-serif';c.fillStyle='#90caf9';c.fillText('اضغط للإعادة',150,236);
    }
    c.restore();
  });
});
