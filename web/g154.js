/* ===== فئة وحرف ===== */
add('catletter','فئة وحرف','🔡','ألعاب كلمات','فيه فئة (زي حيوان) وحرف. اختار الكلمة اللي من الفئة دي وبتبدأ بالحرف ده. ١٠ أسئلة من ٤٥',el=>{
  const Q=[['حيوان','ج','جمل',['قطة','حصان','فيل']],['فاكهة','ت','تفاح',['موز','برتقال','عنب']],['دولة','م','مصر',['تونس','سوريا','لبنان']],['لون','ب','بنفسجي',['أحمر','أخضر','أصفر']],['خضار','ج','جزر',['خيار','طماطم','بصل']],
    ['مهنة','م','معلم',['طبيب','نجار','طيار']],['حيوان','ف','فيل',['جمل','أسد','قرد']],['فاكهة','ع','عنب',['موز','تفاح','خوخ']],['دولة','س','سوريا',['مصر','لبنان','تونس']],['حيوان','ز','زرافة',['أسد','فيل','حصان']],
    ['خضار','ب','بصل',['جزر','خيار','طماطم']],['دولة','ل','لبنان',['مصر','سوريا','تونس']],['فاكهة','م','موز',['تفاح','عنب','برتقال']],['مهنة','ط','طبيب',['معلم','نجار','محامي']],['حيوان','د','دب',['أسد','فيل','جمل']],
    ['طائر','ن','نسر',['صقر','بجع','حمام']],['طائر','ص','صقر',['نسر','حمام','بط']],['رياضة','س','سباحة',['كرة','تنس','جري']],['رياضة','ك','كرة',['سباحة','تنس','جري']],['أداة مدرسية','ق','قلم',['مسطرة','كراس','ممحاة']],
    ['أثاث','ك','كرسي',['سرير','طاولة','دولاب']],['وسيلة مواصلات','ط','طيارة',['سيارة','قطر','باص']],['وسيلة مواصلات','ق','قطر',['سيارة','طيارة','باص']],['مشروب','ش','شاي',['قهوة','عصير','ماء']],['مشروب','ع','عصير',['شاي','قهوة','لبن']],
    ['دولة','ت','تونس',['مصر','سوريا','لبنان']],['حيوان','ق','قرد',['أسد','فيل','جمل']],['فاكهة','ب','بطيخ',['موز','تفاح','عنب']],['جزء من الجسم','ي','يد',['رجل','عين','أنف']],['جزء من الجسم','ع','عين',['يد','رجل','أنف']],
    ['حيوان','ب','بقرة',['جمل','حصان','قطة']],
    ['حيوان','ن','نمر',['أسد','فيل','قرد']],
    ['فاكهة','خ','خوخ',['موز','تفاح','عنب']],
    ['فاكهة','ر','رمان',['موز','تفاح','عنب']],
    ['مدينة','أ','أسوان',['القاهرة','طنطا','دمنهور']],
    ['خضار','ف','فجل',['جزر','بصل','خيار']],
    ['خضار','ل','لفت',['جزر','بصل','طماطم']],
    ['مهنة','ن','نجار',['طبيب','معلم','طيار']],
    ['مهنة','ط','طيار',['نجار','معلم','محامي']],
    ['طائر','ح','حمامة',['نسر','صقر','بطة']],
    ['طائر','ب','بطة',['نسر','صقر','حمامة']],
    ['أداة مدرسية','م','مسطرة',['قلم','كراس','كشكول']],
    ['أثاث','س','سرير',['كرسي','طاولة','دولاب']],
    ['مشروب','ق','قهوة',['شاي','عصير','لبن']],
    ['رياضة','ج','جري',['سباحة','تنس','كرة']]
  ];
  const start=()=>{let q=0,sc=0,lives=3,over=false,cur;const TOT=10,best=store.get('clbest',0);let bestNow=best,shareLine='';
    const plAns=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
    const plQ=n=>n===0?'ولا سؤال':n===1?'سؤال واحد':n===2?'سؤالين':(n<=10?n+' أسئلة':n+' سؤال');const order=Q.map((_,i)=>i).sort(()=>Math.random()-.5).slice(0,TOT);
    el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>سؤال <b class="gold big" id="lq">1</b>/${TOT}</span><span>صح <b class="good big" id="ls">0</b></span><span>أرواح <b class="bad big" id="ll">3</b></span><span>الأفضل <b class="gold big" id="lb">${best}</b></span></div><div class="panel" style="text-align:center">الفئة: <b class="gold" id="lc"></b><br>بتبدأ بحرف: <b class="gold big" id="lh" style="font-size:44px"></b></div><div id="lo" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px"></div><div class="panel" id="lm" style="text-align:center;min-height:22px"></div>`;
    const next=()=>{const d=Q[order[q]];cur={ans:d[2],o:[d[2],...d[3]].sort(()=>Math.random()-.5),lock:false};$('#lc').textContent=d[0];$('#lh').textContent=d[1];
      $('#lo').innerHTML=cur.o.map(v=>`<button class="btn lo" data-v="${v}" style="font-size:22px;padding:14px 4px;background:#2a1b4d;color:#fff;border:2px solid #5b3fa0">${v}</button>`).join('');
      $('#lq').textContent=q+1;$('#lm').textContent='';$$('.lo').forEach(b=>b.onclick=()=>pick(b.dataset.v))};
    const pick=v=>{if(over||cur.lock)return;cur.lock=true;const ok=v===cur.ans;if(ok)sc++;else lives--;beep(ok?800:200,.08);$('#ls').textContent=sc;$('#ll').textContent=lives;
      $('#lm').innerHTML=ok?'<b class="good">صح ✔</b>':`<b class="bad">غلط</b> · الصح ${cur.ans}`;q++;if(lives<=0||q>=TOT)later(1400,end);else later(1400,next)};
    const end=()=>{over=true;const lo=$('#lo');if(lo)lo.style.display='none';const rec=sc>bestNow;if(rec){store.set('clbest',sc);bestNow=sc;const lb=$('#lb');if(lb)lb.textContent=bestNow}
      const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
      const l1='جبت '+plAns(sc)+' صح';
      const l2='من أصل '+plQ(TOT);
      const l3='أحسن نتيجة عندك: '+plAns(bestNow);
      shareLine='فئة وحرف · '+title+' · '+l1+' · '+l2+' · '+l3;
      el.insertAdjacentHTML('afterbegin',`<div class="panel" id="clCard" style="text-align:center;margin:0 0 8px;padding:12px 10px">
        <div class="big good" id="clT" style="font-size:17px">${title}</div>
        <div class="muted" id="clL" style="font-size:12.5px;margin-top:4px;line-height:1.75">${l1}<br>${l2}<br>${l3}</div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn" id="clA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
          <button class="btn alt" id="clSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
        </div>
      </div>`);
      const ra=$('#clA');if(ra)ra.onclick=()=>start();
      const sh=$('#clSh');if(sh)sh.onclick=()=>{try{shareResult('catletter',shareLine)}catch(_){}};
    };
    window.__cl=()=>({cur:()=>cur,pick,sc:()=>sc,Q,over:()=>over,
      card:()=>{const e=$('#clCard');return e?e.innerText:''},
      cardFirst:()=>{const e=$('#clCard');return !!(e&&e.parentElement&&e.parentElement.firstElementChild===e)},
      share:()=>shareLine,best:()=>bestNow,tot:()=>TOT,
      answer:(ok)=>{if(over||cur.lock)return false;const v=ok?cur.ans:cur.o.find(x=>x!==cur.ans);pick(v);return true}});next()};
  start();
});
