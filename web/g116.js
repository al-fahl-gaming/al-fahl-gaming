/* ===== معنى الكلمة بالإنجليزي ===== */
add('engword','معنى الكلمة بالإنجليزي','🔤','ألعاب معلومات','اختار المعنى العربي الصح للكلمة الإنجليزي (10 أسئلة)',el=>{
  const W=[
    ['apple','تفاحة','حاجات'],['house','بيت','حاجات'],['water','مية','حاجات'],['book','كتاب','حاجات'],['window','شباك','حاجات'],['door','باب','حاجات'],['chair','كرسي','حاجات'],['table','ترابيزة','حاجات'],['key','مفتاح','حاجات'],['phone','تليفون','حاجات'],['car','عربية','حاجات'],['train','قطر','حاجات'],['plane','طيارة','حاجات'],['bridge','كوبري','حاجات'],['bread','عيش','حاجات'],['milk','لبن','حاجات'],['cheese','جبنة','حاجات'],['egg','بيضة','حاجات'],['cup','كوباية','حاجات'],['spoon','معلقة','حاجات'],['knife','سكينة','حاجات'],['plate','طبق','حاجات'],['bag','شنطة','حاجات'],['shoes','جزمة','حاجات'],['shirt','قميص','حاجات'],['hat','طاقية','حاجات'],['watch','ساعة إيد','حاجات'],['mirror','مراية','حاجات'],['towel','فوطة','حاجات'],['soap','صابونة','حاجات'],['pillow','مخدة','حاجات'],['blanket','بطانية','حاجات'],['lamp','لمبة','حاجات'],['fan','مروحة','حاجات'],['fridge','تلاجة','حاجات'],['pen','قلم','حاجات'],['paper','ورقة','حاجات'],['money','فلوس','حاجات'],['ticket','تذكرة','حاجات'],['umbrella','شمسية','حاجات'],['glasses','نظارة','حاجات'],['ring','خاتم','حاجات'],['wallet','محفظة','حاجات'],['box','صندوق','حاجات'],['bottle','إزازة','حاجات'],
    ['dog','كلب','حيوانات'],['cat','قطة','حيوانات'],['bird','عصفور','حيوانات'],['fish','سمكة','حيوانات'],['horse','حصان','حيوانات'],['cow','بقرة','حيوانات'],['sheep','خروف','حيوانات'],['goat','عنزة','حيوانات'],['lion','أسد','حيوانات'],['tiger','نمر','حيوانات'],['elephant','فيل','حيوانات'],['monkey','قرد','حيوانات'],['rabbit','أرنب','حيوانات'],['mouse','فار','حيوانات'],['snake','تعبان','حيوانات'],['duck','بطة','حيوانات'],['chicken','فرخة','حيوانات'],['bee','نحلة','حيوانات'],['ant','نملة','حيوانات'],['camel','جمل','حيوانات'],
    ['happy','سعيد','صفات'],['angry','زعلان','صفات'],['cold','برد','صفات'],['hot','سخن','صفات'],['big','كبير','صفات'],['small','صغير','صفات'],['fast','سريع','صفات'],['slow','بطيء','صفات'],['tired','مرهق','صفات'],['hungry','جعان','صفات'],['thirsty','عطشان','صفات'],['brave','شجاع','صفات'],['lazy','كسلان','صفات'],['early','بدري','صفات'],['late','متأخر','صفات'],['dangerous','خطر','صفات'],['difficult','صعب','صفات'],['empty','فاضي','صفات'],['clean','نضيف','صفات'],['dirty','وسخ','صفات'],['cheap','رخيص','صفات'],['expensive','غالي','صفات'],['strong','قوي','صفات'],['weak','ضعيف','صفات'],['quiet','هادي','صفات'],['beautiful','جميل','صفات'],['ugly','وحش','صفات'],['easy','سهل','صفات'],['heavy','تقيل','صفات'],['light','خفيف','صفات'],['tall','طويل','صفات'],['short','قصير','صفات'],
    ['borrow','يستلف','أفعال'],['forget','ينسى','أفعال'],['remember','يفتكر','أفعال'],['arrive','يوصل','أفعال'],['believe','يصدّق','أفعال'],['choose','يختار','أفعال'],['buy','يشتري','أفعال'],['sell','يبيع','أفعال'],['open','يفتح','أفعال'],['close','يقفل','أفعال'],['run','يجري','أفعال'],['walk','يمشي','أفعال'],['swim','يعوم','أفعال'],['eat','ياكل','أفعال'],['drink','يشرب','أفعال'],['sleep','ينام','أفعال'],['write','يكتب','أفعال'],['read','يقرا','أفعال'],['listen','يسمع','أفعال'],['speak','يتكلم','أفعال'],['help','يساعد','أفعال'],['wait','يستنى','أفعال'],['try','يحاول','أفعال'],['laugh','يضحك','أفعال'],['cry','يعيط','أفعال'],['jump','ينط','أفعال'],['carry','يشيل','أفعال'],['build','يبني','أفعال'],
    ['school','مدرسة','مدرسة وشغل'],['teacher','مدرس','مدرسة وشغل'],['doctor','دكتور','مدرسة وشغل'],['student','طالب','مدرسة وشغل'],['exam','امتحان','مدرسة وشغل'],['homework','واجب','مدرسة وشغل'],['lesson','درس','مدرسة وشغل'],['office','مكتب','مدرسة وشغل'],['meeting','اجتماع','مدرسة وشغل'],['salary','مرتب','مدرسة وشغل'],['company','شركة','مدرسة وشغل'],['manager','مدير','مدرسة وشغل'],['engineer','مهندس','مدرسة وشغل'],['lawyer','محامي','مدرسة وشغل'],
    ['sun','شمس','طبيعة'],['moon','قمر','طبيعة'],['star','نجمة','طبيعة'],['rain','مطر','طبيعة'],['river','نهر','طبيعة'],['mountain','جبل','طبيعة'],['sea','بحر','طبيعة'],['tree','شجرة','طبيعة'],['flower','وردة','طبيعة'],['sky','سما','طبيعة'],['wind','ريح','طبيعة'],['snow','تلج','طبيعة'],['sand','رمل','طبيعة'],['island','جزيرة','طبيعة'],['forest','غابة','طبيعة'],['cloud','سحابة','طبيعة'],
    ['road','طريق','سفر'],['journey','رحلة','سفر'],['market','سوق','سفر'],['airport','مطار','سفر'],['hotel','فندق','سفر'],['passport','جواز سفر','سفر'],['luggage','شنط','سفر'],['map','خريطة','سفر'],['beach','شاطئ','سفر'],['city','مدينة','سفر'],['village','قرية','سفر'],['neighbor','جار','سفر'],['weather','الجو','سفر'],['kitchen','مطبخ','حاجات']];
  const MODES=[['الكل',null],['حاجات',['حاجات']],['صفات',['صفات']],['أفعال',['أفعال']]];
  const R=n=>Math.floor(Math.random()*n);
  const plA=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
  const plQ=n=>n===0?'ولا سؤال':n===1?'سؤال واحد':n===2?'سؤالين':(n<=10?n+' أسئلة':n+' سؤال');
  const start=(modeIdx)=>{
    const mi=(modeIdx===undefined)?store.get('ewmode',0):modeIdx;
    store.set('ewmode',mi);
    const cats=MODES[mi][1];
    const bank=cats?W.filter(x=>cats.indexOf(x[2])>=0):W.slice();
    const seen={};const pool=bank.filter(x=>{if(seen[x[1]])return false;seen[x[1]]=1;return true});
    let q=0,score=0,over=false,cur=null;
    const TOT=10;let best=+(store.get('ewbest',0)||0);let liveBest=best;
    const order=pool.map((_,i)=>i).sort(()=>Math.random()-.5).slice(0,TOT);
    el.innerHTML=`<div class="panel" id="ewCard" style="display:none;text-align:center;padding:12px;margin:0 0 8px"></div>
      <div id="ewBody"><div class="panel row" style="justify-content:space-around"><span>سؤال <b class="gold big" id="eq">1</b>/10</span><span>صح <b class="good big" id="es">0</b></span><span>أفضل <b class="gold big" id="eb">${best}</b></span></div>
      <div id="mt" class="row" style="gap:6px;margin:10px 0;flex-wrap:wrap"></div>
      <div id="wp" class="panel" style="text-align:center"><div class="muted" style="font-size:14px">معنى الكلمة دي إيه؟</div><div class="big gold" id="ew" dir="ltr" style="font-size:34px;margin:6px 0"></div></div>
      <div id="eo" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px"></div>
      <div id="em" style="text-align:center;min-height:24px;font-size:15px;padding:8px 2px"></div>
      <div id="end"></div>
      </div>`;
    const tabs=()=>{$('#mt').innerHTML=MODES.map((m,i)=>`<button class="btn" data-m="${i}" style="width:auto;flex:0 1 auto;padding:8px 12px;font-size:14px;white-space:nowrap;${i===mi?'background:#ffd54a;color:#1a0b2e;font-weight:800':'background:#2a1b4d;border:2px solid #5b3fa0'}">${m[0]}</button>`).join('');
      $('#mt').querySelectorAll('button[data-m]').forEach(b=>b.onclick=()=>{const i=+b.dataset.m;if(i!==mi)start(i)})};
    const paint=()=>{$('#es').textContent=score;if(score>liveBest){liveBest=score;store.set('ewbest',liveBest)}const b=$('#eb');if(b)b.textContent=Math.max(liveBest,score)};
    const next=()=>{if(over)return;
      const w=pool[order[q]];const set=new Set([w[1]]);let n=0;
      while(set.size<4&&n<200){const cand=pool[R(pool.length)][1];if(cand!==w[1])set.add(cand);n++}
      const opts=Array.from(set).sort(()=>Math.random()-.5);
      cur={w:w[0],a:w[1],cat:w[2],opts:opts,done:false};
      $('#ew').textContent=w[0];$('#eq').textContent=q+1;$('#em').innerHTML='';
      $('#eo').innerHTML=opts.map(o=>`<button class="btn" data-v="${o}" style="font-size:19px;padding:15px 6px;background:#2a1b4d;color:#fff;border:2px solid #5b3fa0">${o}</button>`).join('');
      $('#eo').querySelectorAll('button').forEach(b=>b.onclick=()=>pick(b.dataset.v,b))};
    const pick=(v,btn)=>{if(over||!cur||cur.done)return;cur.done=true;
      const ok=v===cur.a;
      if(ok){score++;beep(700,.05)}else beep(150,.15);
      $('#eo').querySelectorAll('button').forEach(b=>{if(b.dataset.v===cur.a){b.style.background='#1b5e20';b.style.borderColor='#5dff9a'}else if(b.dataset.v===v){b.style.background='#7f1d1d';b.style.borderColor='#ff6b6b'}});
      $('#em').innerHTML=ok?`<div><b class="good">صح</b> <span class="muted">· ${cur.w} = ${cur.a}</span></div>`:`<div><b class="bad">غلط</b> <span class="muted">· الصح: ${cur.a}</span></div>`;
      paint();q++;
      const nb=`<button class="btn" id="nx" style="width:100%;margin-top:10px">${q>=TOT?'شوف نتيجتك':'السؤال اللي بعده'}</button>`;
      $('#em').insertAdjacentHTML('beforeend',nb);
      $('#nx').onclick=()=>{if(q>=TOT)end();else next()}};
    const end=()=>{if(over)return;over=true;
      const rec=score>best;
      if(rec){store.set('ewbest',score);liveBest=score}
      const b0=$('#eb');if(b0)b0.textContent=Math.max(liveBest,score);
      const played=Math.max(1,q),pct=Math.round(score*100/played);
      const cardEl=$('#ewCard',el),bodyEl=$('#ewBody',el);
      if(cardEl){
        cardEl.innerHTML=`<div class="big ${rec?'good':'gold'}">${rec?'رقم قياسي جديد!':'خلصت الجولة'}</div>
          <div style="font-size:14.5px;margin-top:6px">جبت ${plA(score)} صح من ${plQ(played)}</div>
          <div style="font-size:13.5px;margin-top:4px;color:#cfc6ff">دقة <b class="gold">${pct}٪</b></div>
          <div style="font-size:13px;margin-top:4px;color:#cfc6ff">أحسن نتيجة عندك: <b class="gold">${plA(Math.max(best,score))} صح</b></div>
          <p class="muted" style="margin:6px 0 8px;font-size:12.5px">الوضع: ${MODES[mi][0]}</p>
          <div class="row" style="gap:8px"><button class="btn" id="ewA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button><button class="btn alt" id="ewSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div>`;
        cardEl.style.display='block';
      }
      if(bodyEl)bodyEl.style.display='none';
      if(rec&&score>0){SFX.play('win');confetti()}
      const a=$('#ewA',el);if(a)a.onclick=()=>start(mi);
      const sh=$('#ewSh',el);if(sh)sh.onclick=()=>shareResult('engword','🔤 معنى الكلمة بالإنجليزي: '+score+' من '+TOT)};
    window.__ew=()=>({pick:pick,cur:()=>cur,score:()=>score,over:()=>over,q:()=>q,mode:()=>mi,modeName:()=>MODES[mi][0],bank:pool.length,total:()=>W.length,best:()=>+(store.get('ewbest',0)||0),
      card:()=>{const c=$('#ewCard',el);return !!c&&c.style.display!=='none'},
      cardFirst:()=>{const c=$('#ewCard',el);return !!c&&el.firstElementChild===c},
      bodyDisp:()=>{const b=$('#ewBody',el);return b?b.style.display:''},
      cardText:()=>{const c=$('#ewCard',el);return c&&c.style.display!=='none'?c.innerText:''},
      restart:()=>start(mi),
      endNow:o=>{o=o||{};if(typeof o.score==='number')score=o.score;if(typeof o.q==='number')q=o.q;end()}});
    tabs();paint();next()};
  start();
});
