/* ===== قيمة س ===== */
add('equation','قيمة س','✖️','ألعاب ذكاء','حل معادلات بخطوات مشروحة، ٣ مستويات ووقت لكل سؤال، ومراجعة غلطاتك ورقم لكل مستوى',el=>{
  const R=n=>Math.floor(Math.random()*n);
  const ar=n=>String(n);
  const DIFFS=[['easy','سهل'],['normal','عادي'],['hard','صعب']];
  const TOT=10,QT=20;
  let GEN=0;
  const start=()=>{const my=++GEN;
    let diff='normal';try{const d=store.get('eqdiff','');if(d==='easy'||d==='normal'||d==='hard')diff=d}catch(e){}
    const dname=()=>{const f=DIFFS.filter(x=>x[0]===diff)[0];return f?f[1]:'عادي'};
    const bkey=()=>'eqbest_'+diff;
    const skey=()=>'eqstreak_'+diff;
    let q=0,sc=0,lives=3,over=false,cur=null,tleft=QT,combo=0;
    let best=0,prevBest=0,bestcombo=0,prevCombo=0;
    try{best=store.get(bkey(),0)||0}catch(e){}
    try{bestcombo=store.get(skey(),0)||0}catch(e){}
    prevBest=best;prevCombo=bestcombo;
    let lastMsg='',frozen=false,wrongs=[],rec=false,recCombo=false,pending=null;
    const gen=(idx,d)=>{
      const hard=d==='hard';
      let kind;
      if(d==='easy')kind=R(2)?'sub':'add';
      else if(hard)kind=['mul','div','two','two'][R(4)];
      else kind=idx<3?(idx%2?'sub':'add'):(idx<6?'mul':'two');
      const x=1+R(hard?15:12);
      let txt,steps,ans=x;
      if(kind==='add'){const a=1+R(hard?30:20);txt=`س + ${a} = ${x+a}`;steps=['اطرح '+ar(a)+' من الطرفين: س = '+ar(x+a)+' − '+ar(a)+' = '+ar(x)]}
      else if(kind==='sub'){const a=1+R(Math.min(x,hard?30:20));txt=`س − ${a} = ${x-a}`;steps=['اجمع '+ar(a)+' على الطرفين: س = '+ar(x-a)+' + '+ar(a)+' = '+ar(x)]}
      else if(kind==='mul'){const a=2+R(hard?11:8);txt=`${a} × س = ${a*x}`;steps=['اقسم الطرفين على '+ar(a)+': س = '+ar(a*x)+' ÷ '+ar(a)+' = '+ar(x)]}
      else if(kind==='div'){const a=2+R(hard?9:6);const qq=1+R(12);txt=`س ÷ ${a} = ${qq}`;ans=a*qq;steps=['اضرب الطرفين في '+ar(a)+': س = '+ar(qq)+' × '+ar(a)+' = '+ar(ans)]}
      else{const a=2+R(8),b=1+R(Math.max(1,Math.min(a*x-1,20)));
        if(R(2)){txt=`${a} × س + ${b} = ${a*x+b}`;steps=['اطرح '+ar(b)+' من الطرفين: '+ar(a)+'س = '+ar(a*x),'اقسم على '+ar(a)+': س = '+ar(a*x)+' ÷ '+ar(a)+' = '+ar(x)]}
        else{txt=`${a} × س − ${b} = ${a*x-b}`;steps=['اجمع '+ar(b)+' على الطرفين: '+ar(a)+'س = '+ar(a*x),'اقسم على '+ar(a)+': س = '+ar(a*x)+' ÷ '+ar(a)+' = '+ar(x)]}}
      const o=[ans];[ans+1,ans-1,ans+2,ans-2,ans+10,ans*2].forEach(v=>{if(v>0&&o.indexOf(v)<0&&o.length<4)o.push(v)});
      let k=3;while(o.length<4){if(o.indexOf(ans+k)<0)o.push(ans+k);k++}
      return {x:ans,txt,o:o.sort(()=>Math.random()-.5),steps}};
    const bar=()=>{const b=$('#xbar');if(b)b.style.width=Math.round(Math.max(0,tleft)/QT*100)+'%';const t=$('#xtl');if(t)t.textContent=tleft};
    const stop=every(1000,()=>{if(my!==GEN||over||!cur||cur.lock)return;tleft--;bar();if(tleft<=0)timeout()});
    const sync=()=>{
      const xs=$('#xs');if(xs)xs.textContent=sc;
      const xl=$('#xl');if(xl)xl.textContent=lives;
      const sk=$('#xsk');if(sk)sk.textContent='متتالي '+combo+' · أحسن '+bestcombo;
      const bb=$('#xbc');if(bb)bb.textContent=bestcombo||'—';
    };
    const drawShell=()=>{el.innerHTML=`<div id="eqEnd" style="display:none"></div>
<div class="panel row" style="justify-content:space-around"><span>سؤال <b class="gold big" id="xq">1</b> من ${TOT}</span><span>صح <b class="good big" id="xs">0</b></span><span>أرواح <b class="bad big" id="xl">3</b></span><span>أحسن متتالي <b class="gold big" id="xbc">${bestcombo||'—'}</b></span></div>
<div class="row" style="margin:0 0 4px">${DIFFS.map(([k,t])=>`<button class="btn sm" data-d="${k}" style="margin:2px;color:#fff;background:${diff===k?'#5e35b1':'#241640'};box-shadow:${diff===k?'inset 0 0 0 2px #b39ddb':'0 3px 0 #12082a'}">${t}</button>`).join('')}</div>
<p class="muted" id="xsk" style="text-align:center;margin:0 0 4px">متتالي ${combo} · أحسن ${bestcombo}</p>
<div class="panel" style="padding:8px 10px;text-align:center"><div style="height:8px;background:#241640;border-radius:4px;overflow:hidden"><div id="xbar" style="height:100%;width:100%;background:linear-gradient(90deg,#66bb6a,#ffd54a);transition:width .2s"></div></div><div class="muted" style="font-size:12px;margin-top:4px">الوقت <b id="xtl">${QT}</b> ثانية</div></div>
<div class="panel" style="text-align:center">قيمة س = ؟<div class="big gold" id="xt" style="font-size:36px"></div><div id="xm" style="font-size:13px;margin-top:6px"></div></div>
<div id="xo" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px"></div>`;
      $$('[data-d]',el).forEach(b=>listen(b,'click',()=>{try{store.set('eqdiff',b.dataset.d)}catch(e){}start()}));
      bar();sync()};
    const next=()=>{if(my!==GEN)return;cur=gen(q,diff);cur.lock=false;tleft=QT;
      const t=$('#xt');if(t)t.textContent=cur.txt;
      const xo=$('#xo');if(xo)xo.innerHTML=cur.o.map(v=>`<button class="btn xo" data-v="${v}" style="font-size:24px;padding:14px 0;background:#2a1b4d;color:#fff;border:2px solid #5b3fa0">${v}</button>`).join('');
      const xq=$('#xq');if(xq)xq.textContent=q+1;
      const xm=$('#xm');if(xm)xm.textContent='';
      $$('.xo',el).forEach(b=>listen(b,'click',()=>pick(+b.dataset.v)));bar()};
    const after=()=>{if(my!==GEN||frozen)return;q++;if(lives<=0||q>=TOT)end();else pending=later(1400,()=>{pending=null;if(my===GEN&&!frozen)next()})};
    const pick=v=>{if(over||!cur||cur.lock)return;cur.lock=true;const ok=v===cur.x;
      if(ok){sc++;combo++;if(combo>bestcombo){bestcombo=combo;try{store.set(skey(),bestcombo)}catch(e){}}}
      else{combo=0;lives--;wrongs.push({txt:cur.txt,x:cur.x,steps:cur.steps})}
      beep(ok?800:200,.08);
      const xm=$('#xm');
      if(xm)xm.innerHTML=ok?('<b class="good">صح</b> · س = '+ar(cur.x)+'<br><span style="font-size:12.5px;opacity:.92">'+cur.steps.join('<br>')+'</span>'):('<b class="bad">غلط</b> · س = '+ar(cur.x)+'<br><span style="font-size:12.5px;opacity:.92">'+cur.steps.join('<br>')+'</span>');
      lastMsg=xm?xm.textContent:'';
      sync();after()};
    const timeout=()=>{if(over||!cur||cur.lock)return;cur.lock=true;combo=0;lives--;
      wrongs.push({txt:cur.txt,x:cur.x,steps:cur.steps});
      beep(180,.12);
      const xm=$('#xm');if(xm)xm.innerHTML='<b class="bad">خلص الوقت</b> · س = '+ar(cur.x)+'<br><span style="font-size:12.5px;opacity:.92">'+cur.steps.join('<br>')+'</span>';
      lastMsg=xm?xm.textContent:'';
      sync();after()};
    const recLine=()=>rec?'رقم جديد في المستوى ده':(prevBest>0?'أفضل رقم قبل كده: '+prevBest:'لسه مفيش رقم للمستوى ده');
    const shareLine=()=>'قيمة س: صح '+sc+' من '+TOT+' في المستوى '+dname()+' · أحسن متتالي '+bestcombo;
    const end=()=>{if(over)return;over=true;stop();
      const finished=q>=TOT&&lives>0;
      rec=false;
      if(sc>prevBest){rec=true;best=sc;try{store.set(bkey(),sc)}catch(e){}}
      else if(sc>best)best=sc;
      recCombo=false;
      if(combo>prevCombo){recCombo=true;bestcombo=combo;try{store.set(skey(),combo)}catch(e){}}
      else if(combo>bestcombo)bestcombo=combo;
      beep(700,.3);
      const e=$('#eqEnd');
      if(e){
        let rev='';
        if(wrongs.length){
          rev='<div class="muted" style="margin-top:8px">راجع غلطاتك ('+wrongs.length+')</div>'+
            wrongs.slice(0,3).map(w=>'<div style="font-size:12.5px;margin-top:3px;opacity:.95">'+w.txt+' · س = '+ar(w.x)+'<br><span style="opacity:.8">'+w.steps[0]+'</span></div>').join('')+
            (wrongs.length>3?'<div class="muted" style="font-size:12px;margin-top:2px">وفيه '+(wrongs.length-3)+' كمان</div>':'');
        }else if(sc>0){rev='<div class="good" style="margin-top:8px">مفيش ولا غلطة</div>'}
        e.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
          '<div class="big '+(finished?'good':'bad')+'">'+(finished?'نجحت':'خلصت الأرواح')+'</div>'+
          '<div class="big gold" style="margin-top:2px">صح '+sc+' من '+TOT+'</div>'+
          '<div class="muted" style="margin-top:4px">المستوى: '+dname()+' · أسئلة: '+ar(q)+' من '+TOT+'</div>'+
          '<div class="muted" style="margin-top:2px">أحسن متتالي في المستوى ده: <b class="gold">'+ar(bestcombo)+'</b></div>'+
          '<div style="margin-top:4px;font-size:13px">'+recLine()+'</div>'+rev+
          '<div class="row" style="gap:8px;margin-top:10px">'+
            '<button class="btn" id="xw" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
            '<button class="btn alt" id="xSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
          '</div></div>';
        e.style.display='';
        const w=$('#xw');if(w)w.onclick=()=>start();
        const s=$('#xSh');if(s)s.onclick=()=>shareResult('equation',shareLine());
      }
      sync();
      try{window.scrollTo(0,0)}catch(x){}
    };
    window.__eq=()=>({cur:()=>cur,pick,gen,sc:()=>sc,lives:()=>lives,q:()=>q,over:()=>over,diff:()=>diff,dname,
      combo:()=>combo,bestcombo:()=>bestcombo,best:()=>best,prevBest:()=>prevBest,rec:()=>rec,
      wrongs:()=>wrongs.slice(),time:()=>tleft,setTime:v=>{tleft=v;bar()},
      freeze:()=>{frozen=true;stop()},endNow:()=>{end()},last:()=>lastMsg,pause:()=>{frozen=true},
      hud:()=>{const e=$('#xsk');return e?e.textContent:''},
      card:()=>{const c=$('#eqEnd');return !!c&&c.style.display!=='none'},
      cardText:()=>{const c=$('#eqEnd');return c?c.textContent:''},
      cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='eqEnd',
      hasShare:()=>!!$('#xSh'),
      share:()=>{const b=$('#xSh');if(b){b.click();return true}return false},
      shareLine,recLine,
      setDiff:d=>{try{store.set('eqdiff',d)}catch(e){}start()},
      restart:()=>{start()},
      advance:()=>{if(over||!pending)return false;try{pending()}catch(e){}pending=null;next();return true},
      opts:()=>$$('.xo',el).map(b=>+b.dataset.v),
      clickRight:()=>{const b=$$('.xo',el).filter(x=>+x.dataset.v===cur.x)[0];if(b){b.click();return true}return false},
      clickWrong:()=>{const b=$$('.xo',el).filter(x=>+x.dataset.v!==cur.x)[0];if(b){b.click();return true}return false},
      diffBtn:d=>{const b=$('[data-d="'+d+'"]',el);if(b){b.click();return true}return false}});
    drawShell();next()};
  start();
});
