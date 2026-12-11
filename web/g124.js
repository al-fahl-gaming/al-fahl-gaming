/* ===== عدّاد الحروف ===== */
add('lettercount','عدّاد الحروف','🔤','ألعاب ذكاء','كام مرة الحرف ده ظهر في الجملة؟ (١٠ أسئلة من بنك ٥٦ جملة)',el=>{
  const S=['الصبر مفتاح الفرج','اللي يزرع يحصد','العلم نور والجهل ظلام','الوقت من ذهب','يد واحدة ما تصفقش','القرد في عين أمه غزال','الجار قبل الدار','من جد وجد ومن زرع حصد','اللي ما يعرفش يقول عدس','خير الكلام ما قل ودل','الطيور على أشكالها تقع','الحلو ما يكملش','العصفور في اليد خير من عشرة على الشجرة','كل تأخيرة فيها خيرة','ضربة معلم تساوي ألف','القناعة كنز لا يفنى','المية تكدب الغطاس','اطلب العلم من المهد إلى اللحد','ابن الوز عوّام','الحاجة أم الاختراع','من شب على شيء شاب عليه','الصديق وقت الضيق','الشمس ما تتغطاش بالغربال','العين بصيرة والإيد قصيرة','الجسم السليم في العقل السليم','الكلمة الطيبة صدقة','خير الأمور أوسطها','حبل الكذب قصير','الديك الفصيح من بيضته يصيح','في الصيف ضيعت اللبن','الغنى غنى النفس','اللي فات مات','الباب اللي يجيلك منه الريح سده واستريح','العين ما تعلى على الحاجب','رأس الحكمة مخافة الله','اتق شر من أحسنت إليه','من يزرع الريح يحصد العاصفة','الشاطرة تغزل برجل حمار','الضرب في الميت حرام','القرعة تتباهى بشعر بنت أختها','العجلة من الشيطان','من طلب العلا سهر الليالي','الصمت حكمة','العلم في الصغر كالنقش على الحجر','الحسد ما بيبنيش قصور','اللي بيته من إزاز ما يحدفش الناس بالطوب','الوقت كالسيف إن لم تقطعه قطعك','الدنيا دوارة','لا تؤجل عمل اليوم إلى الغد','خير جليس في الزمان كتاب','اللي ما يعرف الصقر يشويه','الحيطان لها ودان','إن غاب القط العب يا فار','الأقربون أولى بالمعروف','القرش الأبيض لليوم الأسود','المكتوب على الجبين لازم تشوفه العين'];
  const L=['ا','ل','ي','م','ن','و','ر','ع','ه','ت','ب','د'];
  const R=n=>Math.floor(Math.random()*n);
  const cnt=(s,c)=>[...s].filter(x=>x===c).length;
  const HL='background:#ffd54a;color:#1a1030;border-radius:5px;padding:0 2px;font-weight:bold';
  const start=()=>{let q=0,score=0,wrong=0,over=false,cur,pend=0,lastLine='';const TOT=10;
    const best0=+(store.get('lcbest',0)||0);let liveBest=best0,recBase=best0,accBest=+(store.get('lcacc',0)||0);
    const plQ=n=>n===0?'ولا سؤال':n===1?'سؤال واحد':n===2?'سؤالين':(n<=10?n+' أسئلة':n+' سؤال');
    const ss=[...S].sort(()=>Math.random()-.5);
    el.innerHTML=`<div class="panel" id="lcCard" style="display:none;text-align:center;margin:0 0 8px;padding:12px 10px"></div>
      <div id="lcBody">
      <div class="panel row" style="justify-content:space-around"><span>سؤال <b class="gold big" id="lq">1</b>/${TOT}</span><span>صح <b class="good big" id="ls">0</b></span><span>الأفضل <b class="gold big" id="lb">${best0}</b></span></div>
      <div class="panel" style="text-align:center"><div class="big gold" id="lt" style="font-size:24px;line-height:1.8"></div><div id="lqp" style="margin-top:8px">كام مرة ظهر حرف <b class="gold big" id="lc" style="font-size:34px"></b> ؟</div></div>
      <div id="lo" dir="ltr" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px"></div>
      <div class="panel" id="lm" style="text-align:center;min-height:22px"></div>
      </div>`;
    const next=()=>{pend=0;const s=ss[q%ss.length];let c,n,g=0;do{c=L[R(L.length)];n=cnt(s,c)}while((n<1||n>6)&&g++<200);if(n<1){c='ا';n=cnt(s,c)}
      const set=new Set([n]);let g2=0;while(set.size<4&&g2++<60){const k=Math.max(0,n+R(5)-2);set.add(k)}while(set.size<4)set.add(n+set.size)
      cur={s,c,a:n,opts:[...set].sort((x,y)=>x-y),done:false};$('#lt').textContent=s;$('#lc').textContent=c;$('#lq').textContent=q+1;$('#lm').textContent='';
      $('#lo').innerHTML=cur.opts.map(o=>`<button class="btn" data-v="${o}" style="font-size:26px;padding:14px 4px">${o}</button>`).join('');$('#lo').querySelectorAll('button').forEach(b=>b.onclick=()=>pick(+b.dataset.v))};
    const reveal=()=>{$('#lt').innerHTML=[...cur.s].map(ch=>ch===cur.c?`<span style="${HL}">${ch}</span>`:ch).join('')};
    const advance=()=>{pend=0;if(q>=TOT)end();else next()};
    const pick=v=>{if(over||cur.done)return;cur.done=true;const ok=v===cur.a;if(ok){score++;$('#ls').textContent=score;beep(700,.05);
        if(score>liveBest){liveBest=score;store.set('lcbest',liveBest);const lb=$('#lb');if(lb)lb.textContent=Math.max(liveBest,score)}}
      else{wrong++;beep(150,.15)}
      $('#lo').querySelectorAll('button').forEach(b=>{if(+b.dataset.v===cur.a){b.style.background='#1c5c3a';b.style.border='2px solid #2ecc71'}else if(+b.dataset.v===v){b.style.background='#6b1f2c';b.style.border='2px solid #e74c3c'}});
      reveal();
      $('#lm').innerHTML=ok?`<b class="good">صح ✅</b> · الحرف ظهر ${plTimes(cur.a)}`:`<b class="bad">غلط ❌ الصح: ${cur.a}</b> — الحرف ظهر ${plTimes(cur.a)}، شوفه ملوّن في الجملة`;
      q++;pend=1;later(1200,()=>{if(pend)advance()})};
    const plAns=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
    const plTimes=n=>n===0?'ولا مرة':n===1?'مرة واحدة':n===2?'مرتين':(n<=10?n+' مرات':n+' مرة');
    const end=()=>{over=true;
      const rec=score>recBase&&score>0;
      if(rec){recBase=score;store.set('lcbest',score);liveBest=score}
      const best=Math.max(recBase,score);
      const acc=Math.round(score*100/TOT);
      if(acc>accBest){accBest=acc;store.set('lcacc',acc)}
      const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
      const cardEl=$('#lcCard');
      if(cardEl){
        cardEl.innerHTML='<div class="big '+(rec?'good':'gold')+'" id="lcT">'+title+'</div>'+
          '<div style="font-size:14.5px;margin-top:6px">جبت '+plAns(score)+' صح من '+plQ(TOT)+'</div>'+
          '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">غلط: <b class="gold">'+plAns(wrong)+'</b></div>'+
          '<div style="font-size:13.5px;margin-top:4px;color:#cfc6ff">دقة <b class="gold">'+acc+'٪</b></div>'+
          '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">أحسن دقة عندك: <b class="gold">'+accBest+'٪</b></div>'+
          '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">أحسن نتيجة عندك: <b class="gold">'+plAns(best)+' صح</b></div>'+
          '<div class="row" style="gap:8px;margin-top:10px"><button class="btn" id="lcA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button><button class="btn alt" id="lcSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div>';
        cardEl.style.display='block';
      }
      const bodyEl=$('#lcBody');if(bodyEl)bodyEl.style.display='none';
      const lb=$('#lb');if(lb)lb.textContent=best;
      lastLine='عدّاد الحروف · '+title+' · جبت '+score+' من '+TOT+' · دقة '+acc+'٪';
      const a=$('#lcA');if(a)a.onclick=start;
      const sh=$('#lcSh');if(sh)sh.onclick=()=>shareResult('lettercount',lastLine)};
    window.__lcx={st:()=>({q,score,over,done:!!(cur&&cur.done),s:cur?cur.s:'',c:cur?cur.c:'',a:cur?cur.a:0,opts:cur?cur.opts.slice():[]}),
      pick,adv:()=>{if(pend)advance()},hold:()=>{pend=0},reset:start,
      msg:()=>{const m=$('#lm');return m?m.textContent:''},
      card:()=>{const c=$('#lcCard');return !!c&&c.style.display!=='none'},
      cardText:()=>{const c=$('#lcCard');return c?c.innerText:''},
      cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='lcCard',
      bodyDisp:()=>{const b=$('#lcBody');return b?b.style.display:''},
      setScore:n=>{score=n;return score},
      setQ:n=>{q=n;return q},
      setWrong:n=>{wrong=n;return wrong},
      line:()=>lastLine,best:()=>Math.max(liveBest,score),
      share:()=>{const b=$('#lcSh');if(b){b.click();return true}return false},
      finishNow:(sc,wr)=>{if(typeof sc==='number')score=sc;if(typeof wr==='number')wrong=wr;over=false;end();return true},
      marked:()=>{const t=$('#lt');return t?t.querySelectorAll('span').length:0}};
    window.__lc=()=>({pick,cur:()=>cur,score:()=>score,over:()=>over});
    next()};
  start();
});
