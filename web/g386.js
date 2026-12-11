/* ===== المفرد والجمع ===== */
add('plural','المفرد والجمع','≈','ألعاب كلمات','كلمة بتظهرلك — اختار جمعها الصح أو مفردها من ٤ اختيارات',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const BANK=[
    {s:'كتاب',p:'كتب'},{s:'ولد',p:'أولاد'},{s:'بيت',p:'بيوت'},{s:'قلم',p:'أقلام'},
    {s:'باب',p:'أبواب'},{s:'درس',p:'دروس'},{s:'نهر',p:'أنهار'},{s:'جبل',p:'جبال'},
    {s:'شجرة',p:'أشجار'},{s:'طالب',p:'طلاب'},{s:'طبيب',p:'أطباء'},{s:'صديق',p:'أصدقاء'},
    {s:'كلمة',p:'كلمات'},{s:'مدينة',p:'مدن'},{s:'قرية',p:'قرى'},{s:'بحر',p:'بحار'},
    {s:'سمكة',p:'أسماك'},{s:'طائر',p:'طيور'},{s:'حصان',p:'خيول'},{s:'كلب',p:'كلاب'},
    {s:'عين',p:'عيون'},{s:'يد',p:'أيدي'},{s:'رجل',p:'رجال'},{s:'يوم',p:'أيام'},
    {s:'شهر',p:'شهور'},{s:'سنة',p:'سنوات'},{s:'ساعة',p:'ساعات'},{s:'مفتاح',p:'مفاتيح'},
    {s:'نافذة',p:'نوافذ'},{s:'كرسي',p:'كراسي'},{s:'ملعقة',p:'ملاعق'},{s:'طبق',p:'أطباق'},
    {s:'زهرة',p:'زهور'},{s:'نجم',p:'نجوم'},{s:'سوق',p:'أسواق'},{s:'شارع',p:'شوارع'},
    {s:'مسجد',p:'مساجد'},{s:'مدرسة',p:'مدارس'},{s:'حديقة',p:'حدائق'},{s:'غرفة',p:'غرف'}
  ];
  const ROUNDS=10;
  let qs=[],qi=0,score=0,lives=3,over=false,answered=false,best=store.get('pluralbest',0),chosen=-1;
  let best0=best,shareLine='';
  const plAns=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');

  const cur=()=>qs[qi]||null;

  function make(){
    const picks=shuffle(BANK).slice(0,ROUNDS);
    return picks.map((pair,i)=>{
      const askP=(i%2===0);
      const right=askP?pair.p:pair.s;
      const pool=BANK.filter(x=>x!==pair).map(x=>askP?x.p:x.s).filter(w=>w!==right);
      const opts=shuffle([right,...shuffle(pool).slice(0,3)]);
      return {ask:askP?pair.s:pair.p,right:right,opts:opts,pair:pair,askP:askP};
    });
  }

  function hud(){
    el.innerHTML='<div class="panel row" style="justify-content:space-around;gap:6px;padding:8px 10px"><span>سؤال <b class="gold">'+ar(Math.min(qi+1,ROUNDS))+'</b> من '+ar(ROUNDS)+'</span><span>صح <b class="gold">'+ar(score)+'</b></span><span>أرواح <b>'+ar(Math.max(0,lives))+'</b></span><span>الأفضل <b class="gold" id="plBest">'+ar(best)+'</b></span></div>';
  }

  function render(){
    const q=cur();answered=false;chosen=-1;
    hud();
    el.insertAdjacentHTML('beforeend','<div class="panel" style="text-align:center;padding:14px 12px 12px">'+
      '<div class="muted" style="font-size:12.5px">'+q.ask+' دي '+(q.askP?'مفرد':'جمع')+' — '+(q.askP?'اختار جمعها الصح':'اختار مفردها الصح')+'</div>'+
      '<div class="big" style="font-size:34px;line-height:1.6;margin:6px 0 2px">'+q.ask+'</div></div>'+
      '<div id="plOpts" style="display:flex;flex-wrap:wrap;gap:9px;width:min(94vw,340px);margin:0 auto">'+
      q.opts.map((w,i)=>'<button class="btn alt plo" data-i="'+i+'" style="flex:1 1 calc(50% - 9px);min-width:calc(50% - 9px);margin:0;padding:14px 6px;font-size:17px;font-weight:700;white-space:nowrap">'+w+'</button>').join('')+'</div>'+
      '<div id="plF" style="min-height:76px;margin-top:10px"></div>');
    document.querySelectorAll('.plo').forEach(b=>b.onclick=()=>pick(+b.dataset.i));
  }

  function pick(i){
    if(answered||over)return;
    answered=true;chosen=i;
    const q=cur(),ok=q.opts[i]===q.right;
    if(ok){score++;try{beep(660,.09)}catch(e){}}
    else{lives--;try{beep(280,.12)}catch(e){}}
    document.querySelectorAll('.plo').forEach((b,k)=>{
      b.disabled=true;
      if(q.opts[k]===q.right){b.style.background='#2e7d32';b.style.color='#fff';b.style.fontWeight='800'}
      else if(k===i){b.style.background='#e5484d';b.style.color='#fff'}
    });
    const f=document.getElementById('plF');
    if(f)f.innerHTML='<div class="panel" style="padding:10px 12px;text-align:center;border:1px solid '+(ok?'#69f0ae':'#ff8a8a')+'">'+
      '<div style="font-size:14px;color:'+(ok?'#69f0ae':'#ffb4b4')+'">'+(ok?'صح':'غلط')+'</div>'+
      '<div style="margin-top:4px">المفرد <b>'+q.pair.s+'</b> وجمعه <b class="gold">'+q.pair.p+'</b></div>'+
      '<button class="btn sm" id="plNext" style="margin-top:8px">'+(lives<=0||qi+1>=ROUNDS?'شوف النتيجة':'السؤال اللي بعده')+'</button></div>';
    const nb=document.getElementById('plNext');if(nb)nb.onclick=next;
  }

  function next(){
    if(over)return;
    if(lives<=0||qi+1>=ROUNDS){finish();return}
    qi++;render();
  }

  function finish(){
    over=true;
    const rec=score>best0;
    const bestNow=Math.max(best0,score);
    best=bestNow;store.set('pluralbest',bestNow);
    try{beep(320,.12);setTimeout(()=>beep(660,.14),130)}catch(e){}
    const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
    const l1='جبت '+plAns(score)+' صح من '+ROUNDS;
    const l2='أحسن نتيجة عندك: '+plAns(bestNow);
    shareLine='المفرد والجمع · '+title+' · '+l1+' · '+l2;
    el.innerHTML='<div class="panel" id="plCard" style="text-align:center;padding:16px 12px">'+
      '<div class="big good" id="plT" style="font-size:20px">'+title+'</div>'+
      '<div class="muted" id="plL" style="font-size:13.5px;margin-top:6px;line-height:1.8">'+l1+'<br>'+l2+'</div>'+
      '<div class="muted" style="margin-top:8px;font-size:12.5px;line-height:1.7">افتكر: الجمع مش دايماً بيزيد حرف — كتاب بتبقى كتب، ومدينة بتبقى مدن.</div>'+
      '<div style="display:flex;gap:8px;margin-top:10px">'+
      '<button class="btn" id="plA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>'+
      '<button class="btn alt" id="plSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>'+
      '</div></div>';
    const rb=document.getElementById('plA');if(rb)rb.onclick=start;
    const sb=document.getElementById('plSh');if(sb)sb.onclick=()=>{try{shareResult('plural',shareLine)}catch(e){}};
  }

  function start(){
    qs=make();qi=0;score=0;lives=3;over=false;
    best=store.get('pluralbest',0);best0=best;
    render();
  }

  window.__mfg={
    bank:BANK.length,rounds:ROUNDS,
    state:()=>({qi,score,lives,over,answered,chosen,
      ask:cur()?cur().ask:'',askP:cur()?cur().askP:null,right:cur()?cur().right:'',
      opts:cur()?cur().opts.slice():[],pair:cur()?[cur().pair.s,cur().pair.p]:[]}),
    pick,next,start,
    rightIdx:()=>{const q=cur();return q?q.opts.indexOf(q.right):-1},
    card:()=>{const c=document.getElementById('plCard');return c?c.innerText:''},
    cardFirst:()=>{const c=document.getElementById('plCard');return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
    line:()=>shareLine,
    share:()=>{const b=document.getElementById('plSh');if(b){b.click();return true}return false},
    best0:()=>best0,
    answer:(ok)=>{const q=cur();if(!q||answered||over)return false;const idx=ok?q.opts.indexOf(q.right):q.opts.findIndex(w=>w!==q.right);if(idx<0)return false;pick(idx);return true},
    advance:()=>{const b=document.getElementById('plNext');if(b){b.click();return true}return false}
  };
  start();
});
