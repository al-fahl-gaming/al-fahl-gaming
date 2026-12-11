/* ===== مين فينا أكتر واحد؟ ===== */
add('mostlikely','مين فينا أكتر واحد؟','👉','ألعاب جماعية','سؤال والكل يشاور على الشخص المناسب في نفس اللحظة (٦٠ سؤال). فيه عد تنازلي بمدة تختارها، والأسئلة اللي شفتها مش بتتكرر لحد ما تخلص كلها.',el=>{
  const Q=['هيتأخر على معاده','هيبقى مليونير','هيفضل نايم لحد الضهر','أكتر واحد بيضحك من غير سبب','هينسى عيد ميلاد حد','أكتر واحد بياكل','هيتوه وهو رايح مكان معروف','أكتر واحد بيكلم نفسه','هيبقى مشهور','هيضيع موبايله','أحسن واحد في الطبخ','هيبقى أحسن أب أو أم','أكتر واحد بيسهر','هيرن عليك الصبح بدري','أكتر واحد بيحب الأكل الحار','هيعيط في فيلم كرتون','هيسافر بره مصر ويستقر','أكتر واحد بيحكي حكايات طويلة','هيعدّي الشارع من غير ما ينتبه','أكتر واحد بيشتري حاجات مش محتاجها','هيكسب مسابقة أكل','أكتر واحد صوته عالي','هيبقى دكتور شاطر','هينام في السينما','أكتر واحد بيحب الشوكولاتة','هيفتح مشروع ناجح','هيضحك في وقت مش مناسب','أكتر واحد بيقول "ثواني وجاي"','هيركب ملاهي من غير خوف','أكتر واحد عنده صور كتير في موبايله','هيحفظ كل النكت','أكتر واحد بيحب القطط','هيفضل صاحي قدام الشاشة طول الليل','هيبقى أحسن مدرب كورة','أكتر واحد بيحب يتصور','هيطبخ أكل محروق','أكتر واحد بيرد على الرسايل متأخر','هيبقى رئيس شركة','هيلعب أحسن في ألعاب الفيديو','أكتر واحد بيحب المفاجآت','هيسلف فلوس وينسى','أكتر واحد بيرتب أوضته كل يوم','هيبقى معلم مشهور','أكتر واحد بيخاف من الحشرات','هيقف يصور كل حاجة في الرحلات','أكتر واحد بيقرأ كتب','هيشتري عربية أول ما يتوظف','أكتر واحد بيروح الجيم بجد','هيفضل يغني في الحمام','أكتر واحد بيحب القهوة','هيعرف يصلّح أي حاجة بايظة','أكتر واحد بيفضل يخطط لكل حاجة','هيفوز في مسابقة رقص','أكتر واحد عنده أغراض كتير في الشنطة','هيتكلم في التليفون ساعات','أكتر واحد بيحب المطر','هيبقى أحسن جار','أكتر واحد بينسى أسماء الناس','هيلبس نفس الهودي أسبوع','أكتر واحد بيعرف يواسي الناس'];
  const CDS=[3,5,10];
  const seenNow=()=>{const a=store.get('mlseen',[]);return Array.isArray(a)?a:[]};
  const cdPref=()=>{const v=store.get('mlcd',3);return CDS.indexOf(v)>-1?v:3};
  let markNow=()=>{};
  const start=()=>{
    const seen=seenNow();
    let pool=Q.map((q,k)=>k).filter(k=>seen.indexOf(k)<0);
    if(pool.length<6){store.set('mlseen',[]);pool=Q.map((q,k)=>k)}
    const deck=pool.slice().sort(()=>Math.random()-.5);
    let i=0,cd=cdPref(),cdT=null;
    const left=()=>{const s=seenNow();return Math.max(0,Q.length-s.filter(k=>k>=0&&k<Q.length).length)};
    const mark=()=>{const s=seenNow();if(deck[i]!==undefined&&s.indexOf(deck[i])<0){s.push(deck[i]);store.set('mlseen',s)}};
    markNow=mark;
    const go=k=>{mark();i=Math.max(0,Math.min(deck.length-1,k));draw()};
    const draw=()=>{
      const total=deck.length;
      el.innerHTML=`<div class="panel row" style="justify-content:space-around;align-items:center"><span>سؤال <b class="gold big">${i+1}</b>/${total}</span><span style="font-size:12.5px;color:#cfc6ff">فاضل <b class="gold">${left()}</b> جديد</span></div>
        <div class="panel" style="text-align:center;padding:28px 12px"><div class="muted">مين فينا...</div><div class="big gold" id="mq" style="font-size:26px;line-height:1.7;margin-top:8px">${Q[deck[i]]}؟</div></div>
        <div style="height:7px;background:#ffffff22;border-radius:4px;overflow:hidden;margin:2px 2px 8px"><div id="mbar" style="height:100%;width:0%;background:#ffd54a;transition:width .2s"></div></div>
        <div class="panel" style="text-align:center;padding:10px 12px"><div class="muted" style="font-size:12.5px">العد التنازلي</div><b class="gold big" id="mcd" style="font-size:30px">${cdPref()}</b></div>
        <div class="panel" style="text-align:center;padding:8px 10px"><div class="muted" style="font-size:12px;margin-bottom:6px">مدة العد</div><div class="row" style="gap:6px">${CDS.map(v=>`<button class="btn${v===cdPref()?'':' alt'}" data-cd="${v}" style="flex:1;font-size:14px;padding:8px 0">${v} ثواني</button>`).join('')}</div></div>
        <div class="panel" style="text-align:center">عدّوا للمدة اللي فوق وكلكم شاوروا على الشخص في نفس اللحظة 👉</div>
        <div class="row" dir="ltr" style="gap:8px"><button class="btn alt" id="mp" style="flex:1">⬅️ اللي قبله</button><button class="btn" id="mn" style="flex:1">اللي بعده ➡️</button></div>
        <button class="btn alt" id="msh" style="margin-top:8px">شارك السؤال 📤</button>
        <button class="btn alt" id="mx" style="margin-top:8px">سؤال عشوائي</button>
        <button class="btn" id="mr" style="margin-top:8px">لفة جديدة 🔀</button>`;
      $('#mp').onclick=()=>{if(i>0)go(i-1)};
      $('#mn').onclick=()=>{if(i<deck.length-1){beep(500,.03);go(i+1)}};
      const mx=$('#mx');if(mx)mx.onclick=()=>{beep(520,.04);go(Math.floor(Math.random()*deck.length))};
      const sh=$('#msh');if(sh)sh.onclick=()=>{try{shareResult('mostlikely','«مين فينا '+Q[deck[i]]+'؟»')}catch(e){}};
      const r=$('#mr');if(r)r.onclick=()=>{mark();start()};
      el.querySelectorAll('button[data-cd]').forEach(b=>b.onclick=()=>{
        const v=+b.dataset.cd;if(CDS.indexOf(v)<0)return;
        store.set('mlcd',v);beep(540,.04);draw()});
      const bar=$('#mbar');if(bar)bar.style.width=Math.round((i+1)*100/total)+'%';
      if(cdT)clearInterval(cdT);
      cd=cdPref();const cde=$('#mcd');if(cde)cde.textContent=String(cd);
      cdT=setInterval(()=>{if(!alive()){clearInterval(cdT);return}cd--;const e2=$('#mcd');if(!e2){clearInterval(cdT);return}
        if(cd>0){e2.textContent=cd;beep(620,.05)}else{e2.textContent='شاوروا!';beep(900,.12);clearInterval(cdT)}},1000);
    };
    window.__mlx={
      st:()=>({i,total:deck.length,cur:Q[deck[i]],cd,cdPref:cdPref(),left:left(),seen:seenNow().length,
        bar:(()=>{const b=$('#mbar');return b?b.style.width:''})(),
        cdText:(()=>{const c=$('#mcd');return c?c.textContent:''})(),
        hud:(()=>{const h=el.querySelector('.panel.row');return h?h.textContent:''})(),
        deck:deck.slice(),cds:CDS.slice()}),
      next:()=>{const b=$('#mn');if(b){b.click();return true}return false},
      prev:()=>{const b=$('#mp');if(b){b.click();return true}return false},
      jump:k=>{go(k);return true},
      setCd:v=>{const b=el.querySelector('button[data-cd="'+v+'"]');if(b){b.click();return true}return false},
      share:()=>{const b=$('#msh');if(b){b.click();return true}return false},
      rand:()=>{const b=$('#mx');if(b){b.click();return true}return false},
      text:()=>Q[deck[i]],
      restart:()=>{const b=$('#mr');if(b){b.click();return true}return false}};
    window.__ml=()=>({deck,i:()=>i,n:()=>deck.length,Q,cd:()=>cd,jump:k=>{go(k)}});
    draw();
  };
  start();
});
