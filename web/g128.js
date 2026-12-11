/* ===== صيد المضاعفات ===== */
add('multiples','صيد المضاعفات','🎯','ألعاب سرعة','دوس على كل مضاعفات الرقم المطلوب قبل ما الوقت يخلص (٦٠ ثانية). لو غلطت الوقت بينقص ٢ ثانية، ولو خلصت جولة من غير غلطة بتاخد ٣ ثواني زيادة',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ad=n=>String(n).replace(/[0-9]/g,d=>AR[d]);
  const ltr=v=>'<span dir="ltr" style="unicode-bidi:bidi-override;direction:ltr">'+v+'</span>';
  const COLS=4,CELLS=12;
  const cnt=n=>n===0?'ولا واحدة':n===1?'واحدة':n===2?'اتنين':''+n;
  const plRound=n=>n===0?'ولا جولة':n===1?'جولة واحدة':n===2?'جولتين':(n<=10?n+' جولات':n+' جولة');
  const plMiss=n=>n===0?'ولا غلطة':n===1?'غلطة واحدة':n===2?'غلطتين':(n<=10?n+' غلطات':n+' غلطة');
  const plSec=n=>n===0?'ولا ثانية':n===1?'ثانية واحدة':n===2?'ثانيتين':(n<=10?n+' ثواني':n+' ثانية');

  let t=60,score=0,over=false,cur=null,found=0,streak=0,bestStreak=0,misses=0,rw=0,bonus=0,hinted=false,msg='',t0=Date.now();
  let best=+(store.get('mpbest',0)||0),sbest=+(store.get('mpstreak',0)||0),lastShare='';

  const multsOf=n=>{const a=[];for(let k=n;k<=999;k+=n)a.push(k);return a};

  const hud=()=>{
    const mt=$('#mt',el);if(!mt)return;
    mt.textContent=ad(Math.max(0,t));
    const ms=$('#ms',el);if(ms)ms.textContent=ad(score);
    const mpb=$('#mpb',el);if(mpb)mpb.textContent=ad(Math.max(best,score));
    const k=$('#mk',el);
    if(k){if(streak>=2&&!over){k.style.display='';k.innerHTML='متتالي '+ad(streak)}else{k.style.display='none';k.textContent=''}}
    const sk=$('#msk',el);
    if(sk)sk.textContent='لاقيت '+ad(found)+' من '+ad(cur?cur.need:0)+' · غلطاتك '+ad(misses);
  };

  const setMsg=html=>{msg=html;const m=$('#mm',el);if(m){m.innerHTML=html}};

  const hintStrip=()=>{
    const box=$('#mh',el);if(!box||!cur)return;
    const ms=multsOf(cur.n).slice(0,6);
    box.innerHTML='<span class="muted" style="font-size:12px">مضاعفات '+ad(cur.n)+':</span> '+ms.map(v=>ad(v)).join(' ')+' …';
    box.style.display='';
  };

  const paint=()=>{
    const g=$('#mg',el);if(!g||!cur)return;
    g.innerHTML=cur.list.map((v,i)=>{
      const done=cur.done.has(i);
      return '<button class="btn mgc" data-i="'+i+'" style="font-size:23px;font-weight:800;padding:13px 2px;'+(done?'background:#2e7d32;color:#eaffea;':'')+'">'+ad(v)+'</button>';
    }).join('');
    Array.prototype.forEach.call(g.querySelectorAll('button'),b=>{listen(b,'click',()=>tap(+b.dataset.i))});
    hud();
  };

  const mk=()=>{
    const n=score<4?2+rand(4):score<8?3+rand(6):4+rand(6);
    const hi=score<4?30:score<8?60:99;
    const mulOK=v=>v%n===0;
    const nums=new Set();
    const k=3+rand(3);
    let g=0;
    while(nums.size<k&&g++<300){const v=n*(1+rand(Math.floor(hi/n)));if(v<=hi&&v>0)nums.add(v)}
    let h=0;
    while(nums.size<CELLS&&h++<2000){const v=1+rand(hi);if(!mulOK(v))nums.add(v)}
    const list=Array.from(nums).sort(()=>rand(3)-1);
    cur={n,list,need:list.filter(mulOK).length,done:new Set()};
    found=0;rw=0;hinted=false;
    const mn=$('#mn',el);if(mn)mn.textContent=ad(n);
    const box=$('#mh',el);if(box){box.style.display='none';box.innerHTML=''}
    const hb=$('#mhb',el);if(hb){hb.disabled=false;hb.style.opacity='';hb.textContent='مساعدة: مضاعفاته إيه؟ · تاخد ثانيتين'}
    setMsg('');
    paint();
  };

  const tap=i=>{
    if(over||!cur||cur.done.has(i))return null;
    const v=cur.list[i];
    const btn=el.querySelector('#mg button[data-i="'+i+'"]');
    if(v%cur.n===0){
      cur.done.add(i);found++;
      if(btn){btn.style.background='#2e7d32';btn.style.color='#eaffea';btn.disabled=true}
      beep(700,.04);
      setMsg('');
      hud();
      if(found>=cur.need){
        score++;
        const nDone=cur.n;
        const mine=cur.list.filter((x,idx)=>cur.done.has(idx)).sort((a,b)=>a-b).map(ad).join(' ');
        let mhtml='';
        if(rw===0){
          streak++;if(streak>bestStreak)bestStreak=streak;
          if(streak%2===0){
            const give=Math.max(0,Math.min(3,120-t));t+=give;bonus+=give;
            const gtxt=give===0?'':(give===1?'الوقت زاد ثانية واحدة':give===2?'الوقت زاد ثانيتين':'الوقت زاد '+ad(give)+' ثواني');
            mhtml='<b class="good">جولة نضيفة</b>'+(gtxt?'<div style="margin-top:3px">'+gtxt+'</div>':'');
          }
          else mhtml='<b class="good">جولة نضيفة</b><div style="margin-top:3px">كل مضاعفات '+ad(nDone)+': '+mine+'</div>';
        }else{
          streak=0;
          mhtml='<b class="good">خلصت الجولة</b><div style="margin-top:3px">كل مضاعفات '+ad(nDone)+': '+mine+'</div>';
        }
        hud();
        if(t<=0){finish();return true}
        mk();
        setMsg(mhtml);
        hud();
      }
      return true;
    }
    rw++;misses++;streak=0;t=Math.max(0,t-2);
    if(btn){btn.style.background='#c62828';btn.style.color='#fff'}
    buzz(60);beep(150,.12,'square',.05);
    const near=Math.max(cur.n,Math.round(v/cur.n)*cur.n);
    setMsg('<b class="bad">'+ad(v)+' مش من مضاعفات '+ad(cur.n)+'</b><div style="margin-top:3px">الوقت ناقص ثانيتين · أقرب مضاعف '+ad(near)+'</div>');
    hud();
    if(t<=0){finish();return false}
    return false;
  };

  const useHint=()=>{
    if(over||!cur||hinted)return null;
    hinted=true;t=Math.max(0,t-2);
    const hb=$('#mhb',el);if(hb){hb.disabled=true;hb.style.opacity='.55';hb.textContent='المساعدة اتاخدت الجولة دي'}
    hintStrip();
    setMsg('<span class="muted">المساعدة كلفتك ثانيتين</span>');
    hud();
    if(t<=0){finish();return false}
    return true;
  };

  const finish=()=>{
    if(over)return;
    over=true;
    const bestStored=+(store.get('mpbest',0)||0);
    const rec=score>Math.max(best,bestStored);
    if(score>bestStored){best=score;try{store.set('mpbest',best)}catch(e){}}
    const streakStored=+(store.get('mpstreak',0)||0);
    if(bestStreak>streakStored){sbest=bestStreak;try{store.set('mpstreak',sbest)}catch(e){}}
    hud();
    const body=$('#mpBody',el);if(body)body.style.display='none';
    const oldc=$('#mpCard',el);if(oldc)oldc.remove();
    const lRound='خلصت '+plRound(score);
    const lStreak='أطول متتالية نضيفة في الجولة: '+cnt(bestStreak);
    const lBest='أحسن نتيجة عندك: '+plRound(Math.max(bestStored,score));
    const L=[lRound,'غلطاتك: '+plMiss(misses),lStreak];
    if(bonus>0)L.push('وقت إضافي: '+plSec(bonus));
    L.push(lBest);
    L.push('أحسن متتالية عندك: '+cnt(Math.max(streakStored,bestStreak)));
    const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
    lastShare='🎯 صيد المضاعفات · '+title+' · '+lRound+' · '+lStreak+' · '+lBest;
    const card=document.createElement('div');
    card.className='panel';card.id='mpCard';
    card.style.cssText='text-align:center;margin:0 0 8px;padding:12px 10px';
    card.innerHTML='<div class="'+(rec?'big good':'big gold')+'" id="mpT" style="font-size:17px">'+title+'</div>'+
      '<div class="muted" id="mpL" style="font-size:12.5px;margin-top:5px;line-height:1.75">'+L.join('<br>')+'</div>'+
      '<div style="display:flex;gap:8px;margin-top:10px">'+
      '<button class="btn" id="mpA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>'+
      '<button class="btn alt" id="mpSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div>';
    el.insertBefore(card,el.firstChild);
    listen($('#mpA',el),'click',()=>start());
    listen($('#mpSh',el),'click',()=>shareResult('multiples',lastShare));
    confetti();
  };

  const tick=secs=>{
    if(over)return t;
    t=Math.max(0,t-secs);
    hud();
    if(t<=0)finish();
    return t;
  };

  const start=()=>{
    t=60;score=0;over=false;found=0;streak=0;bestStreak=0;misses=0;rw=0;bonus=0;hinted=false;msg='';t0=Date.now();
    best=+(store.get('mpbest',0)||0);sbest=+(store.get('mpstreak',0)||0);
    const old=$('#mpCard',el);if(old)old.remove();
    el.innerHTML='<div id="mpBody" style="display:flex;flex-direction:column;align-items:center;gap:9px;padding:2px 0 6px">'+
      '<div class="panel" id="mpH" style="display:flex;gap:6px 10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px;width:min(94vw,352px);box-sizing:border-box">'+
      '<span>الوقت <b class="gold" id="mt">٦٠</b></span><span>جولات <b id="ms">٠</b></span><span id="mk" style="display:none;color:#f0c040"></span><span>أحسن <b class="gold" id="mpb">٠</b></span></div>'+
      '<div class="panel" style="text-align:center;width:min(94vw,352px);box-sizing:border-box;padding:9px">'+
      '<div class="muted" style="font-size:12px">دوس على كل مضاعفات</div>'+
      '<div style="font-size:34px;font-weight:800;color:#ffd54a" id="mn">—</div></div>'+
      '<div class="muted" id="msk" style="font-size:12px;text-align:center">—</div>'+
      '<div id="mh" style="display:none;font-size:13px;text-align:center;width:min(94vw,352px);box-sizing:border-box"></div>'+
      '<div id="mg" dir="ltr" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;width:min(94vw,352px)"></div>'+
      '<button class="btn sm alt" id="mhb" style="font-size:13px;padding:7px 14px">مساعدة: مضاعفاته إيه؟ · تاخد ثانيتين</button>'+
      '<div class="panel" id="mm" style="font-size:12.5px;padding:8px;min-height:34px;display:flex;flex-direction:column;align-items:center;justify-content:center;width:min(94vw,352px);box-sizing:border-box;text-align:center"></div></div>';
    const hb=$('#mhb',el);if(hb)listen(hb,'click',()=>useHint());
    mk();
    return true;
  };

  every(1000,()=>{if(!over){t=Math.max(0,t-1);hud();if(t<=0)finish()}});

  window.__mx={
    st:()=>({t,score,found,streak,bestStreak,misses,bonus,over,hinted,need:cur?cur.need:0,n:cur?cur.n:0}),
    cur:()=>cur?{n:cur.n,list:cur.list.slice(),need:cur.need,done:Array.from(cur.done)}:null,
    tap:i=>tap(i),
    tapValue:v=>{if(!cur)return null;const i=cur.list.indexOf(v);if(i<0)return null;return tap(i)},
    hint:()=>{const b=$('#mhb',el);if(b){b.click();return true}return null},
    mults:()=>cur?cur.list.filter(v=>v%cur.n===0).sort((a,b)=>a-b):[],
    grid:()=>cur?cur.list.slice():[],
    tick:secs=>tick(secs),
    setT:v=>{t=v;hud();return t},
    ready:()=>!over,
    msg:()=>{const m=$('#mm',el);return m?m.textContent:''},
    hudText:()=>{const h=$('#mpH',el);return h?h.textContent:''},
    hintText:()=>{const h=$('#mh',el);return h?h.textContent:''},
    card:()=>!!$('#mpCard',el),
    cardText:()=>{const c=$('#mpCard',el);return c?c.textContent:''},
    cardFirst:()=>{const c=$('#mpCard',el);return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
    bodyDisp:()=>{const b=$('#mpBody',el);return b?b.style.display:'MISSING'},
    restart:()=>{const b=$('#mpA',el);if(b){b.click();return true}return false},
    share:()=>{const b=$('#mpSh',el);if(b){b.click();return true}return false},
    line:()=>lastShare,
    hintBtn:()=>{const b=$('#mhb',el);return b?{disabled:!!b.disabled,text:b.textContent}:null},
    setScore:v=>{score=v;return score},
    finishNow:(sc,st)=>{if(typeof sc==='number')score=sc;if(typeof st==='number'){bestStreak=st}over=false;finish();return true},
    bestSaved:()=>sbest,
    best:()=>Math.max(best,score),
    finish:()=>{finish();return true}
  };

  start();
});
