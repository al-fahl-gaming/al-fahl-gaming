/* ===== الكاشير ===== */
add('cashier','الكاشير','🧾','ألعاب سرعة','احسب إجمالي المشتريات والباقي للزبون بسرعة (بالجنيه)',el=>{
  const ITEMS=[['عيش',5],['لبن',10],['جبنة',25],['شيبسي',10],['عصير',15],['شاي',20],['سكر',30],['أرز',35],['زيت',60],['مكرونة',15],['بسكويت',10],['شوكولاتة',20],['مياه',5],['صابون',25],['منديل',10]];
  const NOTES=[500,200,100,50,20,10,5,1];
  const R=n=>Math.floor(Math.random()*n);
  const ST=`<style>
  .csrec{position:relative;background:linear-gradient(180deg,#fffdf6,#f5eeda);color:#241a10;border-radius:10px 10px 3px 3px;
    padding:9px 12px 7px;box-shadow:0 6px 18px #0006;margin:0 auto 14px;max-width:330px;font-family:system-ui,sans-serif}
  .csrec::after{content:'';position:absolute;left:0;right:0;bottom:-7px;height:7px;
    background:repeating-linear-gradient(90deg,#f5eeda 0 9px,transparent 9px 18px)}
  .csrec h4{margin:0 0 6px;text-align:center;font-size:13px;letter-spacing:.5px;color:#6b5a3a}
  .csrow{display:flex;justify-content:space-between;gap:8px;font-size:13px;padding:2px 0;border-bottom:1px dotted #c9bda0}
  .csrow b{white-space:nowrap}
  .cstot{display:flex;justify-content:space-between;margin-top:6px;font-size:14.5px;font-weight:800}
  .csnote{display:flex;align-items:center;justify-content:center;gap:6px;margin:0 auto 8px;width:132px;height:52px;
    border-radius:8px;background:linear-gradient(150deg,#1f6f4a,#0f4a30);border:1.5px solid #2f9d68;
    box-shadow:0 4px 14px #0007,inset 0 0 0 4px #ffffff14;color:#eafff2;font-weight:800}
  .csnote .n{font-size:22px;letter-spacing:.5px}
  .csnote .u{font-size:11px;opacity:.85}
  .csbar{height:7px;border-radius:99px;background:#ffffff18;overflow:hidden;margin-top:7px}
  .csbar i{display:block;height:100%;background:linear-gradient(90deg,#69f0ae,#ffd54a);border-radius:99px}
  .csbar i.low{background:linear-gradient(90deg,#ff8a80,#ff5252)}
  #op{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px}
  #op button{font-size:23px;font-weight:800;padding:12px 0;margin:0}
  #op button.ok{background:linear-gradient(160deg,#2e7d32,#1b5e20);color:#fff;border-color:#69f0ae}
  #op button.bad{background:linear-gradient(160deg,#b03a3a,#7f2222);color:#fff;border-color:#ff8a80}
  .csc{display:inline-block;min-width:30px;text-align:center;padding:1px 7px;margin:0 2px;border-radius:7px;
    background:#ffffff1a;border:1px solid #ffffff2a;font-weight:700;font-size:12.5px}
  </style>`;
  let gen=0;
  const start=()=>{
    const g=++gen;
    const plZ=n=>n===0?'ولا زبون':n===1?'زبون واحد':n===2?'زبونين':(n<=10?n+' زباين':n+' زبون');
    const plA=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
    let score=0,left=45,over=false,locked=false,ans=0,total=0,paid=0,rows=[],streak=0,longest=0,HOLD=false,hits=0,rounds=0,bonus=0;
    const best=store.get('csbest',0);
    let bestK=store.get('csstreak',0),bacc=store.get('csacc',0);
    el.innerHTML=ST+
      '<div id="csres"></div>'+
      '<div id="csBody">'+
      '<div class="panel" style="padding:8px 10px;margin-top:0">'+
        '<div class="row" style="justify-content:space-between;font-size:12px;gap:4px">'+
          '<span>وقت <b class="gold big" id="tm">45</b></span>'+
          '<span>نقاط <b class="gold big" id="sc">0</b></span>'+
          '<span>سلسلة <b id="sk">0</b></span>'+
          '<span>الأفضل <b class="gold" id="bs">'+best+'</b></span>'+
        '</div>'+
        '<div class="csbar"><i id="bar" style="width:100%"></i></div>'+
      '</div>'+
      '<div class="csrec" id="rec"></div>'+
      '<div class="csnote" id="note"><span class="n">0</span><span class="u">جنيه</span></div>'+
      '<div class="big" id="qq" style="text-align:center;font-size:19px;line-height:1.5;margin:2px 0 4px">الباقي كام؟</div>'+
      '<div id="op" dir="ltr"></div>'+
      '<div id="fb" style="min-height:0"></div>'+
      '</div>';
    const $=s=>el.querySelector(s);
    const paint=()=>{
      const t=$('#tm');if(t)t.textContent=String(Math.max(0,left));
      const b=$('#bar');if(b){b.style.width=Math.max(0,Math.min(100,left/45*100))+'%';b.className=left<=10?'low':''}
      const s=$('#sc');if(s)s.textContent=String(score);
      const bs=$('#bs');if(bs)bs.textContent=String(Math.max(store.get('csbest',0),score));
      const sk=$('#sk');if(sk)sk.textContent=String(streak);
    };
    const breakdown=n=>{const out=[];for(const v of NOTES){while(n>=v){out.push(v);n-=v}}return out};
    const end=()=>{
      over=true;
      const rec=score>best;
      if(score>store.get('csbest',0))store.set('csbest',score);
      const acc=rounds?Math.round(hits*100/rounds):0;
      if(acc>bacc){bacc=acc;store.set('csacc',acc)}
      if(streak>bestK){bestK=streak;store.set('csstreak',streak)}
      const bd=$('#csBody');if(bd)bd.style.display='none';
      const box=$('#csres');
      if(box)box.innerHTML='<div id="csend" class="panel" style="text-align:center;padding:12px 10px;margin:0 0 8px;border:1px solid '+(rec?'#4dff8766':'#ffffff22')+'">'+
        '<div class="big '+(rec?'good':'')+'">'+(rec?'رقم قياسي جديد!':'خلصت الجولة')+'</div>'+
        '<div style="font-size:14px;margin-top:5px">خدمت '+plZ(score)+' صح</div>'+
        '<div class="muted" style="font-size:12.5px;line-height:1.85;margin-top:3px">دقة '+acc+'٪<br>أطول سلسلة في الجولة: '+plA(longest)+'<br>أحسن نتيجة عندك: '+plZ(Math.max(best,score))+'<br>أحسن دقة عندك: '+Math.max(bacc,acc)+'٪</div>'+
        '<div class="row" style="margin-top:9px">'+
        '<button class="btn sm" id="csA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>'+
        '<button class="btn sm" id="csSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div></div>';
      const a=$('#csA');if(a)a.onclick=()=>start();
      const sh=$('#csSh');if(sh)sh.onclick=()=>shareResult('cashier','خدمت '+plZ(score)+' صح في «الكاشير» على الفحل جيمنج');
      paint();
    };
    const next=()=>{
      if(g!==gen||over)return;
      locked=false;
      const lv=Math.min(2,Math.floor(score/6));
      const n=lv===0?1:lv===1?2:3;
      const used=[];rows=[];total=0;
      for(let i=0;i<n;i++){
        let it,guard=0;
        do{it=ITEMS[R(ITEMS.length)];guard++}while(used.indexOf(it[0])>-1&&guard<40);
        used.push(it[0]);
        const qty=lv===0?1:1+R(lv===1?2:3);
        rows.push({name:it[0],price:it[1],qty});
        total+=it[1]*qty;
      }
      const above=NOTES.filter(v=>v>total);
      const tail=above.slice(-2);
      paid=tail.length?tail[R(tail.length)]:Math.ceil((total+1)/100)*100;
      ans=paid-total;
      const set=[ans];
      const deltas=lv===0?[5,10,15,25]:[5,10,15,20,25,30];
      let guard2=0;
      while(set.length<4&&guard2++<200){
        const d=deltas[R(deltas.length)]*(Math.random()<.5?-1:1);
        const v=ans+d;
        if(v>0&&set.indexOf(v)<0)set.push(v);
      }
      while(set.length<4){const v=ans+set.length*5+1;if(set.indexOf(v)<0)set.push(v)}
      const arr=set.slice().sort(()=>Math.random()-.5);
      const rec=$('#rec');
      if(rec)rec.innerHTML='<h4>بقالة الفحل</h4>'+
        rows.map(r=>'<div class="csrow"><span>'+r.name+' × '+r.qty+'</span><b>'+(r.price*r.qty)+' ج</b></div>').join('')+
        '<div class="cstot"><span>الإجمالي</span><b>'+total+' جنيه</b></div>';
      const nt=$('#note');
      if(nt)nt.innerHTML='<span class="n">'+paid+'</span><span class="u">جنيه</span>';
      const qq=$('#qq');if(qq)qq.textContent='الزبون دفع '+paid+' جنيه — الباقي كام؟';
      const fb=$('#fb');if(fb)fb.innerHTML='';
      const op=$('#op');
      if(op)op.innerHTML=arr.map(a=>'<button class="btn" data-a="'+a+'">'+a+'</button>').join('');
      if(op)op.querySelectorAll('button').forEach(b=>b.onclick=()=>pick(+b.dataset.a));
      paint();
    };
    const pick=a=>{
      if(over||locked||g!==gen)return false;
      rounds++;bonus=0;
      if(a===ans){
        score++;streak++;hits++;if(streak>longest)longest=streak;locked=true;
        if(streak>bestK){bestK=streak;store.set('csstreak',streak)}
        try{beep(700,.03)}catch(e){}
        if(streak%5===0){left+=3;bonus=3;try{beep(950,.08)}catch(e){}}
        const opc=$('#op');
        if(opc)opc.querySelectorAll('button').forEach(b=>{if(+b.dataset.a===ans)b.classList.add('ok')});
        const parts=breakdown(ans);
        const fb=$('#fb');
        if(fb)fb.innerHTML='<div class="panel" style="text-align:center;padding:8px 10px;border:1px solid #69f0ae66">'+
          '<div class="good" style="font-weight:700">صح — الباقي '+ans+' جنيه'+(bonus?' · +'+bonus+' ثانية 🔥':'')+'</div>'+
          '<div class="muted" style="margin-top:4px;font-size:12.5px">'+parts.map(v=>'<span class="csc">'+v+'</span>').join('+')+'</div></div>';
        paint();
        later(750,()=>{if(g===gen&&!HOLD)next()});
        return true;
      }
      streak=0;locked=true;
      try{beep(150,.1)}catch(e){}
      left=Math.max(0,left-4);
      const op=$('#op');
      if(op){
        op.querySelectorAll('button').forEach(b=>{
          const v=+b.dataset.a;
          if(v===ans)b.classList.add('ok');
          else if(v===a)b.classList.add('bad');
        });
      }
      const sum=rows.map(r=>r.qty>1?(r.price+'×'+r.qty):(''+r.price)).join(' + ');
      const fb=$('#fb');
      if(fb)fb.innerHTML='<div class="panel" style="text-align:right;padding:8px 10px;border:1px solid #ff8a8066">'+
        '<div class="bad" style="font-weight:700">الباقي '+ans+' جنيه</div>'+
        '<div class="muted" style="font-size:12.5px;margin-top:3px">الإجمالي <span dir="ltr" style="unicode-bidi:isolate">'+sum+' = '+total+'</span></div>'+
        '<div class="muted" style="font-size:12.5px">الباقي <span dir="ltr" style="unicode-bidi:isolate">'+paid+' − '+total+' = '+ans+'</span></div></div>';
      paint();
      if(left<=0){end();return true}
      later(2100,()=>{if(g===gen&&!HOLD)next()});
      return true;
    };
    every(1000,()=>{
      if(over||g!==gen)return;
      left--;paint();
      if(left<=0)end();
    });
    window.__cash={
      state:()=>({score,left,over,locked,ans,total,paid,streak,longest,hits,rounds,bonus,best:store.get('csbest',0),bestK,acc:(rounds?Math.round(hits*100/rounds):0),card:!!el.querySelector('#csend'),share:!!el.querySelector('#csSh'),
        rows:rows.map(r=>({name:r.name,price:r.price,qty:r.qty})),
        opts:Array.prototype.map.call(el.querySelectorAll('#op button'),b=>+b.dataset.a),
        q:(el.querySelector('#qq')||{}).textContent||'',
        bar:(el.querySelector('#bar')||{style:{}}).style.width,
        fb:(el.querySelector('#fb')||{}).textContent||''}),
      pick:a=>pick(a),
      setLeft:n=>{left=n;paint();return left},
      next:()=>{next();return true},
      breakdown:n=>breakdown(n),
      cardText:()=>{const c=el.querySelector('#csend');return c?c.innerText:''},
      cardFirst:()=>{const c=el.querySelector('#csend');return !!c&&[...el.children].filter(n=>n.tagName!=='STYLE')[0].id==='csres'},
      bodyDisp:()=>{const b=$('#csBody');return b?b.style.display:''},
      endNow:(o)=>{if(o){if(typeof o.score==='number')score=o.score;if(typeof o.hits==='number')hits=o.hits;if(typeof o.rounds==='number')rounds=o.rounds;if(typeof o.streak==='number')streak=o.streak;if(typeof o.longest==='number')longest=o.longest}if(!over)end();return true},
      hold:v=>{HOLD=!!v;return HOLD}
    };
    next();
  };
  start();
});
