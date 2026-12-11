/* ===== مين الشاذ؟ ===== */
add('oddword','مين الشاذ؟','🧐','ألعاب معلومات','اختار الكلمة اللي مش من المجموعة',el=>{
  const D=[['فواكه',['تفاح','موز','برتقال','عنب','مانجو'],['كرسي','سيارة','قلم','جزرة']],['حيوانات',['أسد','حصان','جمل','قطة','ذئب'],['طاولة','تفاحة','سماء','كتاب']],['ألوان',['أحمر','أزرق','أخضر','أصفر','بنفسجي'],['مدرسة','نهر','شجرة','باب']],['مواصلات',['قطر','طيارة','مركب','أتوبيس','دراجة'],['شوكة','وسادة','ساعة','سلم']],['خضار',['طماطم','خيار','جزر','بطاطس','بصل'],['موز','كوب','جبل','حذاء']],['أدوات المطبخ',['معلقة','شوكة','سكينة','طبق','حلة'],['فرشاة','مفتاح','شنطة','مخدة']],['دول عربية',['مصر','الأردن','تونس','عُمان','قطر'],['فرنسا','اليابان','البرازيل','كندا']],['أعضاء الجسم',['إيد','رجل','عين','ودن','أنف'],['باب','شباك','سقف','حيطة']],['رياضات',['كورة','سلة','تنس','سباحة','جري'],['شاي','مطرقة','سجادة','طوبة']],['طيور',['نسر','حمامة','بطة','عصفور','صقر'],['سمكة','أسد','قرد','فيل']],['أثاث',['سرير','كنبة','دولاب','ترابيزة','كرسي'],['قطة','كوب','شمس','نهر']],['ملابس',['قميص','بنطلون','جاكيت','جزمة','طاقية'],['ثلاجة','ملعقة','مخدة','بطيخ']],['مشروبات',['شاي','قهوة','عصير','لبن','مياه'],['خبز','أرز','لحمة','جبنة']],['أجهزة',['تليفون','لاب توب','تلفزيون','ثلاجة','غسالة'],['وردة','حجر','ورقة','رمل']],['كواكب',['الأرض','المريخ','زحل','المشتري','عطارد'],['القمر','الشمس','نجمة','مجرة']],['مهن',['دكتور','مهندس','معلم','نجار','طيار'],['مكتب','قلم','مستشفى','سيارة']],['أنهار وبحار',['النيل','الأمازون','الفرات','المتوسط','الأحمر'],['الأهرامات','سيناء','الصحراء','القاهرة']],['حلويات',['كنافة','بسبوسة','بقلاوة','أم علي','قطايف'],['فول','طعمية','كشري','ملوخية']],['شهور وأيام',['السبت','الأحد','الإثنين','الثلاثاء','الجمعة'],['مارس','يناير','أغسطس','يوليو']],['أشكال',['مربع','دايرة','مثلث','مستطيل','معين'],['كرة','مكعب','أسطوانة','هرم']]];
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const start=()=>{const Q=shuffle(D).slice(0,12).map(([cat,ins,outs])=>{const odd=outs[Math.floor(Math.random()*outs.length)];return{cat,odd,opts:shuffle([odd,...shuffle(ins).slice(0,3)])}});
    let i=0,score=0,locked=false,streak=0,longest=0;const rec=+(store.get('owbest',0)||0);let newRec=false,shareLine='';
    const plAns=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
    const plQ=n=>n===0?'ولا سؤال':n===1?'سؤال واحد':n===2?'سؤالين':(n<=10?n+' أسئلة':n+' سؤال');
    const head=()=>`<div class="panel row" style="justify-content:space-around"><span>سؤال <b class="gold big">${i+1}/${Q.length}</b></span><span>صح <b class="gold big" id="sc">${score}</b></span><span>أفضل <b class="gold big">${Math.max(rec,score)}/${Q.length}</b></span></div>`;
    const show=()=>{if(i>=Q.length){
        if(score>rec){store.set('owbest',score);newRec=true}
        const best=Math.max(rec,score);
      const title=newRec?'رقم قياسي جديد!':'خلصت الجولة';
      const l1='جبت '+plAns(score)+' صح';
      const l2='من أصل '+plQ(Q.length);
      const l3='أطول سلسلة: '+plAns(longest);
      const l4='أحسن نتيجة عندك: '+plAns(best);
      shareLine='مين الشاذ؟ · '+title+' · '+l1+' · '+l2+' · '+l3;
      el.innerHTML=`<div class="panel" id="owCard" style="text-align:center">
        <div class="big good" id="owT" style="font-size:17px">${title}</div>
        <div class="muted" id="owL" style="font-size:12.5px;margin-top:4px;line-height:1.75">${l1}<br>${l2}<br>${l3}<br>${l4}</div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn" id="owA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
          <button class="btn alt" id="owSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
        </div>
      </div>`;
      listen($('#owA'),'click',start);
      listen($('#owSh'),'click',()=>{try{shareResult('oddword',shareLine)}catch(_){}});
      return}
      const q=Q[i];locked=false;
      el.innerHTML=head()+`<div class="panel" style="text-align:center;font-size:20px">مين الكلمة اللي <b class="gold">مش من نفس المجموعة</b>؟</div><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">${q.opts.map(o=>`<button class="btn alt" data-a="${o}">${o}</button>`).join('')}</div><div id="owm" class="panel" style="text-align:center;min-height:26px;font-size:14px"></div>`;
      $$('button[data-a]',el).forEach(b=>listen(b,'click',()=>{if(locked)return;locked=true;const ok=b.dataset.a===q.odd;
        if(ok){score++;streak++;longest=Math.max(longest,streak);beep(800,.08);b.style.background='#2e7d32'}
        else{streak=0;beep(200,.15);b.style.background='#c62828';$$('button[data-a]',el).forEach(x=>{if(x.dataset.a===q.odd)x.style.background='#2e7d32'})}
        const sc=$('#sc');if(sc)sc.textContent=score;
        const m=$('#owm');if(m)m.innerHTML=`<b class="good">المجموعة: ${q.cat}</b> · الشاذ: <b class="gold">${q.odd}</b>`;
        later(1200,()=>{i++;show()})}))};
    window.__ow=()=>({Q,idx:()=>i,score:()=>score,rec:()=>Math.max(rec,score),longest:()=>longest,msg:()=>{const m=$('#owm');return m?m.textContent:''},
      tot:()=>Q.length,over:()=>i>=Q.length,
      card:()=>{const e=$('#owCard');return e?e.innerText:''},
      cardFirst:()=>{const e=$('#owCard');return !!(e&&e.parentElement&&e.parentElement.firstElementChild===e)},
      share:()=>shareLine,
      answer:(ok)=>{const q=Q[i];if(!q||i>=Q.length)return false;const v=ok?q.odd:q.opts.find(x=>x!==q.odd);const btn=[...el.querySelectorAll('button[data-a]')].find(x=>x.dataset.a===v);if(!btn)return false;btn.click();return true}});
    show()};
  start();
});
