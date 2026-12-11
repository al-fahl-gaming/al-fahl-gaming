/* ===== سلسلة الكلمات ===== */
add('wordchain','سلسلة الكلمات','🔗','ألعاب كلمات','كل كلمة بتبدأ بآخر حرف في اللي قبلها — كمّل السلسلة من غير ما تخلص أرواحك',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const BANK=['كتاب','قلم','جبل','سمك','شمس','فيل','عنب','نجم','قمر','بحر','عين','ليل','باب','درس','خبز','زر','تمر','تين','ديك','سوق','طريق','صقر','طبل','ظرف','علم','غزال','فحم','كلب','مطر','نهر','ورد','يد','يوم','حوت','توت','حبل','خيط','رمل','زيت','سيف','شجر','صندوق','ضرس','عصفور','غيوم','قرد','كوب','ملك','نحل','وجه','هلال','موز','ليمون','جدار','بلبل','سحاب','شبكة','فلفل','لحم','حجر'];
  const NORM=c=>c.replace(/[أإآ]/g,'ا').replace(/ة$/,'ه').replace(/ى$/,'ي');
  const first=w=>NORM(w[0]);
  const last=w=>NORM(w[w.length-1]);
  let cur='',chain=[],lives=3,score=0,over=false,answered=false,opts=[],right='',best=store.get('wcbest',0),shareLine='';
  const plWord=n=>n===0?'ولا كلمة':n===1?'كلمة واحدة':n===2?'كلمتين':(n<=10?n+' كلمات':n+' كلمة');

  function deal(){
    answered=false;
    const need=last(cur);
    const good=BANK.filter(w=>w!==cur&&first(w)===need);
    right=good.length?pick(good):'';
    const bad=shuffle(BANK.filter(w=>w!==cur&&first(w)!==need&&w!==right)).slice(0,3);
    opts=shuffle(right?[right,...bad]:bad);
  }

  function chainLine(){
    const shown=chain.slice(-6);
    return shown.length?'<div class="muted" style="font-size:12.5px;line-height:1.9;text-align:center;margin:2px 0 0">'+shown.join(' ← ')+'</div>':'';
  }

  function paint(){
    el.innerHTML='<div class="panel row" style="justify-content:space-around;gap:6px;padding:8px 10px"><span>السلسلة <b class="gold">'+ar(score)+'</b></span><span>أرواح <b>'+ar(Math.max(0,lives))+'</b></span><span>الأفضل <b class="gold">'+ar(best)+'</b></span></div>'+
      '<div class="panel" style="text-align:center;padding:12px 10px 10px"><div class="muted" style="font-size:12px">الكلمة اللي عندك</div>'+
      '<div class="big" style="font-size:32px;line-height:1.5;margin:2px 0 0">'+cur+'</div>'+
      '<div style="font-size:13px;margin-top:4px">آخر حرف <b class="gold" style="font-size:19px">'+last(cur)+'</b> — اختار كلمة تبدأ بيه</div>'+
      chainLine()+'</div>'+
      '<div id="wcOpts" style="display:flex;flex-wrap:wrap;gap:9px;width:min(94vw,340px);margin:0 auto">'+
      opts.map((w,i)=>'<button class="btn alt wco" data-i="'+i+'" style="flex:1 1 calc(50% - 9px);min-width:calc(50% - 9px);margin:0;padding:13px 6px;font-size:17px;font-weight:700;white-space:nowrap">'+w+'</button>').join('')+'</div>'+
      '<div id="wcF" style="min-height:70px;margin-top:10px"></div>';
    document.querySelectorAll('.wco').forEach(b=>b.onclick=()=>pickOpt(+b.dataset.i));
  }

  function pickOpt(i){
    if(answered||over)return;
    answered=true;
    const w=opts[i],ok=w===right;
    document.querySelectorAll('.wco').forEach((b,k)=>{
      b.disabled=true;
      if(opts[k]===right){b.style.background='#2e7d32';b.style.color='#fff';b.style.fontWeight='800'}
      else if(k===i){b.style.background='#e5484d';b.style.color='#fff'}
    });
    if(ok){score++;cur=w;chain.push(w);try{beep(680,.09)}catch(e){}}
    else{lives--;cur=right||cur;chain.push(cur);try{beep(280,.12)}catch(e){}}
    const f=document.getElementById('wcF');
    if(f)f.innerHTML='<div class="panel" style="padding:10px 12px;text-align:center;border:1px solid '+(ok?'#69f0ae':'#ff8a8a')+'">'+
      '<div style="font-size:14px;color:'+(ok?'#69f0ae':'#ffb4b4')+'">'+(ok?'تمام، كمّل':'غلط — الصح «'+right+'»')+'</div>'+
      '<div class="muted" style="margin-top:4px;font-size:12.5px">دلوقتي آخر حرف عندك <b class="gold">'+last(cur)+'</b></div>'+
      '<button class="btn sm" id="wcNext" style="margin-top:8px">'+(lives<=0?'شوف النتيجة':'كمّل السلسلة')+'</button></div>';
    const nb=document.getElementById('wcNext');if(nb)nb.onclick=next;
  }

  function next(){
    if(over)return;
    if(lives<=0){finish();return}
    deal();paint();
  }

  function finish(){
    over=true;
    best=Math.max(best,score);store.set('wcbest',best);
    try{beep(320,.12);setTimeout(()=>beep(660,.14),130)}catch(e){}
    const rec=score>=best&&score>0;
    const title=rec?'أحسن سلسلة ليك!':'خلصت السلسلة';
    const l1='عملت سلسلة من '+plWord(score);
    const l2='أحسن سلسلة عندك: '+plWord(best);
    shareLine='سلسلة الكلمات · '+title+' · '+l1+' · '+l2;
    el.innerHTML='<div class="panel" id="wcCard" style="text-align:center;padding:14px 12px">'+
      '<div class="big good" id="wcT" style="font-size:18px">'+title+'</div>'+
      '<div class="muted" id="wcL" style="font-size:13px;margin-top:6px;line-height:1.8">'+l1+'<br>'+l2+'</div>'+
      (chain.length?'<div class="muted" style="margin-top:8px;font-size:12.5px;line-height:1.9">'+chain.slice(-8).join(' ← ')+'</div>':'')+
      '<div style="display:flex;gap:8px;margin-top:10px">'+
      '<button class="btn" id="wcAgain" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>'+
      '<button class="btn alt" id="wcShare" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>'+
      '</div></div>';
    document.getElementById('wcAgain').onclick=start;
    document.getElementById('wcShare').onclick=()=>{try{shareResult('wordchain',shareLine)}catch(e){}};
  }

  function start(){
    lives=3;score=0;over=false;chain=[];
    cur=pick(BANK);
    chain.push(cur);
    best=store.get('wcbest',0);
    deal();paint();
  }

  window.__wch={
    bank:BANK.length,
    state:()=>({cur,chain:chain.slice(),lives,score,over,answered,opts:opts.slice(),right,need:last(cur),firstOf:(w)=>first(w),lastOf:(w)=>last(w)}),
    pickOpt,next,start,
    rightIdx:()=>opts.indexOf(right),
    card:()=>{const e=document.getElementById('wcCard');return e?e.innerText:''},
    cardFirst:()=>{const e=document.getElementById('wcCard');return !!(e&&e.parentElement&&e.parentElement.firstElementChild===e)},
    share:()=>shareLine,
    answer:(ok)=>{const st=window.__wch.state();if(over||answered)return false;const i=ok?opts.indexOf(right):opts.findIndex(w=>w!==right);if(i<0)return false;const b=document.querySelector('.wco[data-i="'+i+'"]');if(!b)return false;b.click();return true}
  };
  start();
});
