/* ===== لعبة المترادفات ===== */
add('synonyms','المترادفات','📚','ألعاب كلمات','كل سؤال بيعرضلك كلمة وعايز تعرف مرادفها من 4 اختيارات قبل ما الوقت يخلص. 10 أسئلة في كل جولة، والإجابة الصح بتزود نقاطك — وأعلى نتيجة وصلتها بتتحفظ (بنك ١٢٣ كلمة ومرادفها)',el=>{
  const PAIRS=[
    ['كبير','ضخم','big'],
    ['صغير','ضئيل','small'],
    ['سعيد','مسرور','happy'],
    ['حزين','كئيب','sad'],
    ['شجاع','جسور','brave'],
    ['ذكي','فطن','smart'],
    ['كريم','سخي','generous'],
    ['بخيل','شحيح','stingy'],
    ['قوي','متين','strong'],
    ['ضعيف','واهن','weak'],
    ['صعب','عسير','hard'],
    ['سهل','يسير','easy'],
    ['كثير','وفير','many'],
    ['قديم','عتيق','old'],
    ['جديد','حديث','new'],
    ['نظيف','نقي','clean'],
    ['وسخ','قذر','dirty'],
    ['خائف','وجل','fear'],
    ['غاضب','ثائر','angry'],
    ['هادئ','ساكن','quiet'],
    ['مشغول','منهمك','busy'],
    ['بداية','مطلع','start'],
    ['نهاية','ختام','end'],
    ['طريق','سبيل','path'],
    ['بيت','منزل','house'],
    ['مطر','غيث','rain'],
    ['سيف','حسام','sword'],
    ['أسد','ليث','lion'],
    ['بحر','يم','sea'],
    ['قمر','بدر','moon'],
    ['قلب','فؤاد','heart'],
    ['يد','كف','hand'],
    ['نار','لهب','fire'],
    ['جبل','طود','mountain'],
    ['سريع','عجول','fast'],
    ['بطيء','متمهل','slow'],
    ['طويل','مديد','long'],
    ['قصير','وجيز','short'],
    ['واسع','فسيح','wide'],
    ['عظيم','جليل','big'],
    ['جميل','بديع','beautiful'],
    ['قبيح','شنيع','ugly'],
    ['شديد','عنيف','strong'],
    ['لطيف','ودود','kind'],
    ['صامت','ساكت','quiet'],
    ['جوعان','جائع','hungry'],
    ['عطشان','ظمآن','thirsty'],
    ['مبلل','مبتل','wet'],
    ['جاف','يابس','dry'],
    ['مبتهج','فرحان','happy'],
    ['غني','ثري','rich'],
    ['فقير','معدَم','poor'],
    ['عالم','خبير','scholar'],
    ['مدينة','حاضرة','city'],
    ['ريح','هواء','wind'],
    ['برق','وميض','flash'],
    ['طعام','أكل','food'],
    ['ثوب','رداء','cloth'],
    ['حذاء','نعل','shoe'],
    ['مال','ثروة','money'],
    ['كنز','ذخيرة','treasure'],
    ['عمل','شغل','work'],
    ['تعب','إرهاق','tired'],
    ['نوم','رقاد','sleep'],
    ['صاحي','متنبه','alert'],
    ['ضحك','قهقهة','laugh'],
    ['بكاء','نحيب','cry'],
    ['قول','كلام','speech'],
    ['سؤال','استفسار','question'],
    ['جواب','رد','answer'],
    ['خطأ','غلط','error'],
    ['صواب','صح','correct'],
    ['حقيقة','واقع','truth'],
    ['خيال','وهم','imagine'],
    ['واضح','جلي','clear'],
    ['غامض','مبهم','unclear'],
    ['عجيب','غريب','strange'],
    ['معتاد','مألوف','usual'],
    ['نادر','قليل','few'],
    ['شائع','منتشر','common'],
    ['دائم','أبدي','permanent'],
    ['مؤقت','وقتي','temporary'],
    ['كامل','تام','complete'],
    ['سليم','معافى','healthy'],
    ['مريض','سقيم','sick'],
    ['دواء','علاج','remedy'],
    ['ألم','وجع','pain'],
    ['خوف','رعب','fear'],
    ['غضب','حنق','angry'],
    ['فرح','بهجة','happy'],
    ['حزن','أسى','sad'],
    ['قوة','بأس','strong'],
    ['ضعف','وهن','weak'],
    ['جمال','حسن','beautiful'],
    ['صغر','ضآلة','small'],
    ['بطء','تمهل','slow'],
    ['نظافة','طهارة','clean'],
    ['قذارة','وساخة','dirty'],
    ['ذكاء','نباهة','smart'],
    ['غباء','بلادة','stupid'],
    ['شجاعة','بسالة','brave'],
    ['جبن','خور','coward'],
    ['كرم','سخاء','generous'],
    ['بخل','شح','stingy'],
    ['صعوبة','عسر','hard'],
    ['سهولة','يسر','easy'],
    ['كثرة','وفرة','many'],
    ['قلة','ندرة','few'],
    ['شرف','كرامة','honor'],
    ['أمانة','إخلاص','honesty'],
    ['صداقة','مودة','friendship'],
    ['عداوة','خصومة','enmity'],
    ['نصر','ظفر','victory'],
    ['هزيمة','انكسار','defeat'],
    ['حرب','معركة','war'],
    ['سلام','أمان','peace'],
    ['وعد','عهد','promise'],
    ['خبر','نبأ','news'],
    ['رسالة','خطاب','message'],
    ['قصة','حكاية','story'],
    ['لون','صبغة','color'],
    ['نور','ضياء','light'],
    ['ظلام','عتمة','dark']];
  const NQ=10,TL=12;
  let i=0,score=0,streak=0,phase='ask',left=TL,word='',ans='',opts=[],picked=-1,used=[],improved=false;
  let best=store.get('synbest',0)||0;
  let total=+(store.get('synTot',0)||0),cardShown=false,cardInfo=null;
  const plA=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">سؤال <b class="gold" id="syI" style="font-size:18px">1/10</b></span>
    <span style="white-space:nowrap">نقاط <b id="syS" style="font-size:18px">0</b></span>
    <span style="white-space:nowrap">أفضل <b id="syB" style="font-size:18px">0</b></span></div>
  <div class="panel" id="syQ" style="text-align:center;padding:16px 10px">
    <div style="font-size:13px;opacity:.75">مرادف الكلمة دي إيه؟</div>
    <div id="syW" style="font-size:34px;font-weight:800;margin-top:6px">—</div>
    <div style="height:8px;background:#ffffff1a;border-radius:6px;margin:12px auto 0;max-width:260px;overflow:hidden">
      <div id="syT" style="height:100%;width:100%;background:#ffd54a;border-radius:6px"></div></div>
  </div>
  <div class="row" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:420px;margin:0 auto" id="syO"></div>
  <div class="row" style="max-width:420px;margin:10px auto 0;display:none" id="syNW"><button class="btn alt" id="syN" style="width:100%;font-size:17px;padding:12px">السؤال اللي بعده ➡️</button></div>
  <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="syM"></div>`;
  const q1=id=>document.getElementById(id);

  const render=()=>{
    q1('syI').textContent=Math.min(i+1,NQ)+'/'+NQ;
    q1('syS').textContent=score;
    q1('syB').textContent=best;
    q1('syW').textContent=phase==='end'?'خلصت!':word;
    q1('syT').style.width=Math.max(0,left/TL*100)+'%';
    q1('syT').style.background=left<=4?'#ff6d6d':'#ffd54a';
    const box=q1('syO');
    if(phase==='end'){
      box.innerHTML='';
      q1('syNW').style.display='none';
    }else{
      box.innerHTML=opts.map((o,k)=>{
        let bg='',bd='none';
        if(phase==='done'){
          if(k===picked)bg=(o===ans)?'#1f8a52':'#8a1f2f';
          if(o===ans)bd='2px solid #7ff0b0';
        }
        return '<button class="btn" data-k="'+k+'" style="font-size:19px;padding:14px;background:'+(bg||'')+';border:'+bd+'">'+o+'</button>';
      }).join('');
      box.querySelectorAll('button').forEach(b=>{b.onclick=()=>pick(+b.dataset.k)});
      q1('syNW').style.display=phase==='done'?'block':'none';
      q1('syN').textContent=(i>=NQ-1)?'شوف النتيجة ➡️':'السؤال اللي بعده ➡️';
    }
    q1('syM').textContent=phase==='done'?((picked>=0&&opts[picked]===ans)?'صح! 👏':'المرادف الصح: '+ans):'';
  };

  const newQ=()=>{
    const pool=PAIRS.map((p,k)=>k).filter(k=>used.indexOf(k)<0);
    const pi=pool[Math.floor(Math.random()*pool.length)];
    used.push(pi);
    const pr=PAIRS[pi];
    word=pr[0];ans=pr[1];
    const others=[];
    let guard=0;
    const fam=p=>(p[2]||p[0]);
    while(others.length<3&&guard++<200){
      const q=PAIRS[Math.floor(Math.random()*PAIRS.length)];
      if(q[1]!==ans&&q[0]!==word&&others.indexOf(q[1])<0&&fam(q)!==fam(pr))others.push(q[1]);
    }
    opts=[ans].concat(others);
    for(let k=opts.length-1;k>0;k--){const r=Math.floor(Math.random()*(k+1));const t=opts[k];opts[k]=opts[r];opts[r]=t}
    left=TL;phase='ask';picked=-1;
    render();
  };

  const pick=k=>{
    if(phase!=='ask')return false;
    picked=k;phase='done';
    if(opts[k]===ans){score++;streak++;}else{streak=0;}
    if(score>best){best=score;improved=true;store.set('synbest',best)}
    render();return true;
  };

  const showCard=(nr)=>{
    if(cardShown)return;
    cardShown=true;
    const o=$('#syCard',el);if(o)o.remove();
    const l1='جبت '+score+' من '+NQ;
    const l2='المجموع اللي جاوبته صح: '+plA(total);
    const l3=nr?('رقم قياسي جديد! أحسن نتيجة: '+score+' من '+NQ):('أحسن نتيجة: '+best+' من '+NQ);
    cardInfo={t:'خلصت الـ'+NQ+' أسئلة!',l1:l1,l2:l2,l3:l3,s:l1+' · '+l2+' · '+l3};
    const d=document.createElement('div');
    d.id='syCard';d.className='panel';
    d.style.cssText='margin:0 0 8px;text-align:center;padding:12px 8px';
    d.innerHTML='<div class="gold" style="font-size:19px;font-weight:800">'+cardInfo.t+'</div>'
      +'<div style="font-size:15px;margin-top:6px">'+l1+'</div>'
      +'<div style="font-size:14px;margin-top:3px">'+l2+'</div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:3px">'+l3+'</div>'
      +'<div style="display:flex;gap:8px;margin-top:12px">'
      +'<button class="btn" id="syA" style="flex:1 1 0;white-space:nowrap;font-size:15px;padding:11px">العب تاني</button>'
      +'<button class="btn alt" id="sySh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:11px">شارك نتيجتك</button>'
      +'</div>';
    el.insertBefore(d,el.firstChild);
    const a=$('#syA',el);if(a)a.onclick=()=>reset();
    const sh=$('#sySh',el);if(sh)sh.onclick=()=>shareResult('synonyms','المترادفات · '+cardInfo.s);
    ['syQ','syO','syNW','syM'].forEach(k=>{const n=q1(k);if(n)n.style.display='none'});
  };

  const next=()=>{
    if(phase==='end'){reset();return}
    if(phase!=='done')return;
    i++;
    if(i>=NQ){
      phase='end';
      if(score>best){best=score;improved=true;store.set('synbest',best)}
      total+=score;try{store.set('synTot',total)}catch(e){}
      render();showCard(improved);return;
    }
    newQ();
  };
  const tick=()=>{
    if(phase!=='ask')return;
    left--;
    if(left<=0){left=0;pick(-1)}
    render();
  };
  function reset(){i=0;score=0;streak=0;used=[];phase='ask';improved=false;cardShown=false;const o=$('#syCard',el);if(o)o.remove();['syQ','syO','syNW','syM'].forEach(k=>{const n=q1(k);if(n)n.style.display=''});newQ()}

  q1('syN').onclick=()=>next();
  every(1000,()=>{tick()});

  el.__syn={pairs:PAIRS,card:()=>{const c=document.getElementById('syCard');return c?c.textContent:''},st:()=>({i,score,streak,phase,left,word,ans,opts,picked,best,total}),
    pick:k=>pick(k),next:()=>next(),tick:()=>tick(),reset:()=>reset(),draw:()=>render()};
  window.__syn=el.__syn;

  reset();
});
