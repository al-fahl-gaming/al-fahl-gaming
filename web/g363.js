/* ===== اتبع الاتجاهات ===== */
add('directions','اتبع الاتجاهات','🗺️','ألعاب ذكاء','الخريطة قدامك وعلامة البداية محددة. اتبع خطوات الاتجاهات في دماغك (شمال فوق، جنوب تحت، شرق يمين، غرب شمال) ودوس على المربع اللي هتخلص فيه',el=>{
  const ROUNDS=10,N=5;
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  const DIRS=[{k:'n',w:'شمال',d:'↑',dr:-1,dc:0},{k:'s',w:'جنوب',d:'↓',dr:1,dc:0},{k:'e',w:'شرق',d:'→',dr:0,dc:1},{k:'w',w:'غرب',d:'←',dr:0,dc:-1}];
  let sr=2,sc=2,tr=2,tc=2,inst=[],pick=null,round=1,ok=0,miss=0,over=false,msg='',secs=0,paused=false,timer=0;
  let prev={miss:0,secs:0},best={miss:0,secs:0};
  try{const r=store.get('drbest',null);if(r&&typeof r==='object'){prev={miss:+r.miss||0,secs:+r.secs||0};best={miss:prev.miss,secs:prev.secs}}}catch(e){}

  const stepsFor=()=>round<=3?3:(round<=7?4:5);

  el.innerHTML=`<div id="drEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div style="font-size:18px;font-weight:800;color:#ffd54a">وصلت لآخر الخريطة</div>
      <div id="drV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="drL" style="font-size:15px;margin-top:6px"></div>
      <div id="drRec" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="drAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">خريطة جديدة</button>
        <button id="drSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div id="drPlay">
    <div class="panel" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 4px;font-size:12px;padding:7px 6px;white-space:nowrap;text-align:center">
      <span>جولة <b class="gold" style="font-size:15px" id="drR">1 من 10</b></span>
      <span>صح <b style="font-size:15px" id="drOk">0</b></span>
      <span>ثواني <b style="font-size:15px" id="drT">0</b></span>
      <span>أفضل <b style="font-size:15px" id="drB">—</b></span></div>
    <div class="panel" style="padding:9px 10px;width:min(92vw,340px);margin:10px auto 0;box-sizing:border-box">
      <div class="muted" style="font-size:11px;margin-bottom:6px">الخطوات</div>
      <div id="drI" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center"></div>
      <div class="muted" style="font-size:11px;margin-top:7px">شمال فوق · جنوب تحت · شرق يمين · غرب شمال</div></div>
    <div id="drG" dir="ltr" style="display:flex;justify-content:center;margin-top:10px"></div>
    <div style="text-align:center"><button id="drC" style="font-size:17px;padding:10px;width:min(88vw,308px);margin-top:10px;font-weight:800;border:0;border-radius:14px;background:linear-gradient(180deg,#ffd76a,#e8b32e);color:#2a1d00;cursor:pointer">تحقق</button></div>
    <div class="panel" id="drM" style="font-size:12.5px;padding:8px;min-height:34px;margin-top:10px;display:flex;align-items:center;justify-content:center;width:min(94vw,352px);margin-left:auto;margin-right:auto;box-sizing:border-box;text-align:center">دوس على المربع اللي هتخلص فيه</div>
    </div>`;
  const card=$('#drEnd',el),cV=$('#drV',el),cL=$('#drL',el),cR=$('#drRec',el),agB=$('#drAg',el),shB=$('#drSh',el);
  const play=$('#drPlay',el),gEl=$('#drG',el),msgEl=$('#drM',el),chkBtn=$('#drC',el);

  const hasRec=()=>best.secs>0||best.miss>0;
  const better=()=>secs>0&&(!hasRec()||miss<best.miss||(miss===best.miss&&secs<best.secs));
  const verdict=()=>miss===0?'خريطة في دماغك':miss<=2?'مش وحش':'محتاج تدريب';
  const recLine=()=>{if(better())return 'أحسن نتيجة ليك';if(prev.secs>0||prev.miss>0)return 'أحسن نتيجة قبل كده: '+prev.miss+' غلطة في '+prev.secs+' ثانية';return 'لسه مفيش نتيجة مسجلة'};
  const shareLine=()=>'وصلت لآخر الخريطة في '+secs+' ثانية'+(miss?' ب'+miss+' غلطة':' من غير ولا غلطة')+' في لعبة اتبع الاتجاهات';
  const bestTxt=()=>(best.secs>0||best.miss>0)?(best.miss+' غلطة'):'—';

  const newRound=()=>{
    let r=1+rand(N-2),c=1+rand(N-2);
    sr=r;sc=c;
    inst=[];
    const n=stepsFor();
    for(let i=0;i<n;i++){
      const opts=DIRS.filter(d=>{
        const nr=r+d.dr,nc=c+d.dc;
        return nr>=0&&nr<N&&nc>=0&&nc<N;
      });
      if(!opts.length)break;
      const d=opts[rand(opts.length)];
      const maxLen=Math.min(3,d.dr<0?r:(d.dr>0?N-1-r:(d.dc>0?N-1-c:c)));
      const len=1+rand(Math.max(1,maxLen));
      r+=d.dr*len;c+=d.dc*len;
      inst.push({d,len});
    }
    tr=r;tc=c;pick=null;msg='';
  };

  const gridHTML=()=>{
    let h='<div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;width:min(90vw,308px)">';
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const isStart=(r===sr&&c===sc);
      const isPick=(pick&&pick.r===r&&pick.c===c);
      let bg='rgba(255,255,255,.07)',bd='1px solid rgba(255,255,255,.13)';
      if(isPick){bg='rgba(255,213,74,.22)';bd='2px solid #ffd54a'}
      h+='<div data-gr="'+r+'" data-gc="'+c+'" style="position:relative;aspect-ratio:1;border-radius:11px;background:'+bg+';border:'+bd+';display:flex;align-items:center;justify-content:center;cursor:pointer">'+
        (isStart?'<span style="width:12px;height:12px;border-radius:50%;background:#7ce0b0;box-shadow:0 0 0 3px rgba(124,224,176,.22)"></span>':'')+
        (isPick&&!isStart?'<span style="width:12px;height:12px;border-radius:50%;background:#ffd54a"></span>':'')+
        (isPick&&isStart?'<span style="position:absolute;right:5px;top:5px;width:8px;height:8px;border-radius:50%;background:#ffd54a"></span>':'')+
        '</div>';
    }
    h+='</div>';
    return h;
  };

  const paint=()=>{
    if(!gEl)return;
    gEl.innerHTML=gridHTML();
    $$('[data-gr]',gEl).forEach(b=>{b.onclick=()=>tap(+b.dataset.gr,+b.dataset.gc)});
    const ins=$('#drI',el);
    if(ins){
      ins.innerHTML=inst.map(x=>'<span style="display:inline-flex;align-items:center;gap:4px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.14);border-radius:9px;padding:3px 7px;font-size:13px;font-weight:700">'+x.len+' <span style="opacity:.75">'+x.d.d+'</span> '+x.d.w+'</span>').join('');
    }
    const rn=$('#drR',el); if(rn)rn.textContent=round+' من '+ROUNDS;
    const okl=$('#drOk',el); if(okl)okl.textContent=ok;
    const tl=$('#drT',el); if(tl)tl.textContent=secs;
    const bl=$('#drB',el); if(bl)bl.textContent=bestTxt();
    if(msgEl)msgEl.textContent=msg||'دوس على المربع اللي هتخلص فيه';
  };

  const end=()=>{
    if(over)return false;
    over=true;clearInterval(timer);
    const line=recLine();
    if(better()){best={miss:miss,secs:secs};store.set('drbest',{miss:best.miss,secs:best.secs})}
    card.style.display='block';play.style.display='none';
    cV.textContent=verdict();
    cL.textContent='عرفت '+ok+' من '+ROUNDS+' في '+secs+' ثانية — '+(miss?'غلطت '+miss+' مرة':'من غير ولا غلطة');
    cR.textContent=line;
    paint();
    if(typeof beep==='function')beep(880,.16,'sine',.1);
    if(typeof confetti==='function')confetti();
    return true;
  };

  const tap=(r,c)=>{
    if(over)return false;
    pick={r,c};msg='';paint();return true;
  };

  const check=()=>{
    if(over)return false;
    if(!pick){msg='دوس على مربع الأول';paint();return false}
    if(pick.r===tr&&pick.c===tc){
      ok++;if(typeof beep==='function')beep(660+ok*25,.07,'sine',.06);msg='صح!';
      if(ok>=ROUNDS){paint();end();return true}
      round++;newRound();paint();return true;
    }
    miss++;if(typeof buzz==='function')buzz(60);
    msg='مش المكان الصح — المكان الصح اللي فيه الإطار الدهبي';
    paint();
    if(gEl){const cell=gEl.querySelector('[data-gr="'+tr+'"][data-gc="'+tc+'"]');if(cell){cell.style.border='2px solid #ffd54a';cell.style.boxShadow='0 0 0 3px rgba(255,213,74,.18)'}}
    return false;
  };

  const tick=()=>{
    if(over||paused)return false;
    secs++;
    const tl=$('#drT',el); if(tl)tl.textContent=secs;
    return true;
  };

  const start=()=>{
    round=1;ok=0;miss=0;over=false;msg='';secs=0;paused=false;
    try{const r=store.get('drbest',null);if(r&&typeof r==='object'){prev={miss:+r.miss||0,secs:+r.secs||0};best={miss:prev.miss,secs:prev.secs}}}catch(e){}
    card.style.display='none';play.style.display='';
    newRound();paint();
    clearInterval(timer);
    timer=setInterval(tick,1000);
    return true;
  };

  chkBtn.onclick=()=>check();
  agB.onclick=()=>start();
  shB.onclick=()=>{if(typeof shareResult==='function')shareResult('directions',shareLine())};

  window.__dr=()=>({st:{sr,sc,tr,tc,pick,round,ok,miss,over,secs,best:{miss:best.miss,secs:best.secs},prev:{miss:prev.miss,secs:prev.secs},inst:inst.map(x=>x.d.k+':'+x.len)},
    target:()=>({tr,tc}),start:()=>({sr,sc}),pick:()=>pick,round:()=>round,ok:()=>ok,miss:()=>miss,over:()=>over,secs:()=>secs,
    best:()=>best,prev:()=>prev,verdict:()=>verdict(),recLine:()=>recLine(),shareLine:()=>shareLine(),
    card:()=>card.style.display!=='none',cardText:()=>card.textContent,cardFirst:()=>el.firstElementChild===card,
    hasShare:()=>typeof shareResult==='function',share:()=>{shB.click();return true},again:()=>{agB.click();return true},
    playShown:()=>play.style.display!=='none',msgShown:()=>msgEl.style.display!=='none',
    cells:()=>Array.prototype.slice.call(gEl.querySelectorAll('[data-gr]')),
    cellAt:(r,c)=>gEl.querySelector('[data-gr="'+r+'"][data-gc="'+c+'"]'),
    checkBtn:()=>chkBtn,againBtn:()=>agB,shareBtn:()=>shB,
    hud:()=>({r:$('#drR',el).textContent,ok:$('#drOk',el).textContent,t:$('#drT',el).textContent,b:$('#drB',el).textContent}),
    tap:(r,c)=>tap(r,c),check:()=>check(),reset:()=>start(),
    setMiss:v=>{miss=v;paint();return miss},setSecs:v=>{secs=v;paint();return secs},setOk:v=>{ok=v;paint();return ok},
    tick:n=>{let k=0;for(let i=0;i<n;i++){if(over)break;secs++;k++}const tl=$('#drT',el);if(tl)tl.textContent=secs;return k},
    pause:b=>{paused=!!b;return paused},end:()=>end()});
  start();
});
