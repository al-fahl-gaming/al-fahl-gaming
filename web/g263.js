/* ===== عكس الكلمة ===== */
add('opposites','عكس الكلمة','🔁','ألعاب كلمات','اختار عكس الكلمة الصح من الأربع اختيارات قبل ما الوقت يخلص (بنك ٨٥ كلمة وعكسها)',el=>{
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const PAIRS=[['كبير','صغير'],['طويل','قصير'],['سريع','بطيء'],['حار','بارد'],['جديد','قديم'],['سعيد','حزين'],['قوي','ضعيف'],['ثقيل','خفيف'],['غني','فقير'],['نظيف','وسخ'],['فوق','تحت'],['ليل','نهار'],['فتح','قفل'],['بداية','نهاية'],['سهل','صعب'],['قريب','بعيد'],['واسع','ضيق'],['عالي','واطي'],['حلو','مر'],['ساكن','متحرك'],['أول','آخر'],['صحيح','غلط'],['سؤال','جواب'],['بيع','شرا'],['ضحك','عيط'],['نام','صحى'],['لبس','قلع'],['داخل','برا'],['سخن','ساقع'],['كتير','قليل'],['طالع','نازل'],['قدام','ورا'],['غالي','رخيص'],['سميك','رقيق'],['ناشف','مبلول'],['شبعان','جعان'],['عطشان','رويان'],['ذكي','غبي'],['شجاع','جبان'],['كريم','بخيل'],['صادق','كذاب'],['أمين','خاين'],['ناعم','خشن'],['مليان','فاضي'],['رفيع','تخين'],['عميق','سطحي'],['مظلم','منور'],['نادر','شائع'],['حرام','حلال'],['نصر','هزيمة'],['ربح','خسارة'],['قاسي','طري'],['صيف','شتا'],['قبل','بعد'],['شمال','يمين'],['دخول','خروج'],['صعود','هبوط'],['حياة','موت'],['عز','ذل'],['تقدم','تأخر'],['صحة','مرض'],['أمان','خطر'],['حضور','غياب'],['زيادة','نقصان'],['هدوء','ضوضاء'],['مبكر','متأخر'],['دائم','مؤقت'],['كامل','ناقص'],['متساوي','مختلف'],['صديق','عدو'],['سلام','حرب'],['حب','كره'],['أمل','يأس'],['علم','جهل'],['عدل','ظلم'],['نفع','ضرر'],['نجاح','فشل'],['عاقل','مجنون'],['واضح','غامض'],['سري','علني'],['إرسال','استلام'],['بائع','مشتري'],['صادر','وارد'],['مستقيم','مايل'],['قبول','رفض']];
  let best=store.get('oppbest',0)||0;
  const best0=best;
  let shareLine='';
  const plAns=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
  let score=0,left=60,over=false,msg='اختار عكس الكلمة',wrong=0;
  let cur=null,opts=[],locked=false,flash=0,flashCol='#6ee7a8';

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>صح <b class="gold" id="ops" style="font-size:19px">0</b></span>
    <span>أحسن <b id="opb" style="font-size:19px">${best}</b></span>
    <span>الوقت <b class="gold" id="opt" style="font-size:19px">60</b></span></div>
  <div class="panel" id="opq" style="text-align:center;padding:18px 8px;margin-top:4px">
    <div style="font-size:14px;color:#9db0cc">إيه عكس</div>
    <div id="opw" style="font-size:40px;font-weight:800;color:#ffd54a;margin-top:4px">—</div></div>
  <div id="opg" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;max-width:400px;margin:10px auto 0"></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:10px" id="oph">${msg}</div>`;
  const grid=$('#opg',el);

  const upd=()=>{
    const a=$('#ops',el);if(a)a.textContent=score;
    const b=$('#opb',el);if(b)b.textContent=best;
    const c=$('#opt',el);if(c)c.textContent=Math.max(0,Math.ceil(left));
    const d=$('#oph',el);if(d)d.textContent=over?'فات الوقت':msg;
  };

  const newRound=()=>{
    locked=false;
    const p=PAIRS[Math.floor(rr(0,PAIRS.length))];
    const flip=Math.random()<.5;
    cur={q:flip?p[1]:p[0],a:flip?p[0]:p[1]};
    const pool=[];
    PAIRS.forEach(x=>{if(x[0]!==cur.a&&x[1]!==cur.a&&x[0]!==cur.q&&x[1]!==cur.q){pool.push(x[0]);pool.push(x[1])}});
    opts=[cur.a];
    while(opts.length<4&&pool.length){
      const i=Math.floor(rr(0,pool.length));
      const w=pool.splice(i,1)[0];
      if(opts.indexOf(w)<0)opts.push(w);
    }
    for(let i=opts.length-1;i>0;i--){const j=Math.floor(rr(0,i+1));const t=opts[i];opts[i]=opts[j];opts[j]=t}
    $('#opw',el).textContent=cur.q;
    grid.innerHTML='';
    opts.forEach(w=>{
      const b=document.createElement('button');
      b.textContent=w;
      b.style.cssText='padding:18px 8px;border:0;border-radius:16px;font-size:22px;font-weight:800;color:#eaf3ff;background:#22344a;box-shadow:0 4px 10px #0006;cursor:pointer';
      b.onclick=()=>pick(w,b);
      grid.appendChild(b);
    });
    upd();
  };

  const pick=(w,btn)=>{
    if(over||locked)return;
    locked=true;
    if(w===cur.a){
      score++;msg='صح! +1';
      if(score>best){best=score;store.set('oppbest',best)}
      btn.style.background='#2f7a4f';
      setTimeout(()=>{if(!over)newRound()},450);
    }else{
      wrong++;left=Math.max(0,left-2);
      msg='غلط — الصح: '+cur.a;
      btn.style.background='#a72c22';
      [...grid.children].forEach(b=>{if(b.textContent===cur.a)b.style.background='#2f7a4f'});
      setTimeout(()=>{if(!over)newRound()},1000);
    }
    upd();
  };

  const reset=()=>{score=0;left=60;over=false;wrong=0;msg='اختار عكس الكلمة';newRound()};

  const finish=()=>{over=true;locked=true;
    const rec=score>best0;
    const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
    const l1='جبت '+plAns(score)+' صح';
    const l2='أحسن نتيجة عندك: '+plAns(best);
    shareLine='عكس الكلمة · '+title+' · '+l1+' · '+l2;
    upd();
    const g=$('#opg',el);if(g)g.style.display='none';
    const qp=$('#opq',el);if(qp)qp.style.display='none';
    const hp=$('#oph',el);if(hp){hp.innerHTML='';hp.style.display='none'}
    el.insertAdjacentHTML('afterbegin',`<div class="panel" id="opCard" style="text-align:center;margin:0 0 8px;padding:12px 10px">
      <div class="big good" id="opT" style="font-size:17px">${title}</div>
      <div class="muted" id="opL" style="font-size:12.5px;margin-top:5px;line-height:1.75">${l1}<br>${l2}</div>
      <div style="display:flex;gap:8px;margin-top:10px">
        <button class="btn" id="opA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
        <button class="btn alt" id="opSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
      </div></div>`);
    const r=$('#opA',el);if(r)r.onclick=()=>openGame('opposites');
    const sh=$('#opSh',el);if(sh)sh.onclick=()=>{try{shareResult('opposites',shareLine)}catch(e){}}};

  every(200,()=>{
    if(over)return;
    left-=.2;
    if(left<=0)finish();
    upd();
  });

  window.__opdbg=()=>({cur,opts:opts.slice(),score,left,over,locked,pairs:PAIRS,best,best0,
    card:()=>{const c=$('#opCard',el);return c?c.innerText:''},
    cardFirst:()=>{const c=$('#opCard',el);return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
    line:()=>shareLine,
    share:()=>{const b=$('#opSh',el);if(b){b.click();return true}return false},
    answer:(ok)=>{if(over||locked)return false;const w=ok?cur.a:opts.find(x=>x!==cur.a);const b=[...grid.children].find(x=>x.textContent===w);if(!b)return false;b.click();return true},
    tick:()=>{if(over)return false;left=.2;return true}});
  newRound();upd();
});
