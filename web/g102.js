/* ===== الحرف الناقص ===== */
add('missingletter','الحرف الناقص','🔤','ألعاب كلمات','اختار الحرف الناقص من ٤ حروف — ٣ مستويات ووضعين (تحدي الوقت أو ١٠ كلمات)، وآخر اللعبة تشوف اللي غلطت فيه',el=>{
  const ALL=["تفاحة", "برتقال", "موز", "عنب", "بطيخ", "جزر", "طماطم", "بصل", "ثوم", "خيار", "بطاطس", "بامية", "ملوخية", "كوسة", "فلفل", "ليمون", "مانجا", "فراولة", "رمان", "تين", "مشمش", "خوخ", "كمثرى", "جوافة", "شمام", "برقوق", "مكرونة", "رز", "خبز", "لحم", "فراخ", "سمك", "شوربة", "سلطة", "كباب", "كفتة", "محشي", "فطير", "بسكويت", "شوكولاتة", "حلوى", "مثلجات", "عصير", "شاي", "قهوة", "لبن", "جبنة", "زبدة", "عسل", "مربى", "سكر", "ملح", "كمون", "قرفة", "زعتر", "أسد", "نمر", "فيل", "حصان", "جمل", "قطة", "كلب", "عصفور", "سمكة", "فراشة", "نحلة", "نملة", "ذبابة", "بعوضة", "صرصار", "عقرب", "ثعبان", "سلحفاة", "أرنب", "غزال", "قرد", "دب", "ذئب", "ثعلب", "ضفدع", "بطة", "ديك", "دجاجة", "حمامة", "بومة", "صقر", "نسر", "غراب", "كنغر", "زرافة", "تمساح", "قرش", "دلفين", "حوت", "أخطبوط", "سرطان", "جمبري", "مدرسة", "جامعة", "مكتبة", "حديقة", "مطعم", "مستشفى", "ملعب", "مسجد", "كنيسة", "متحف", "مسرح", "سينما", "مطار", "محطة", "ميناء", "فندق", "شاطئ", "غابة", "وادي", "جزيرة", "بركة", "قناة", "سد", "عمارة", "برج", "قلعة", "هرم", "معبد", "سوق", "بنك", "مصنع", "مزرعة", "محكمة", "نادي", "صيدلية", "مخبز", "مغسلة", "حلاق", "مصر", "القاهرة", "الإسكندرية", "أسوان", "الأقصر", "طنطا", "المنصورة", "أسيوط", "بورسعيد", "السويس", "دمياط", "سيناء", "الجيزة", "الإسماعيلية", "مدرس", "طالب", "مهندس", "محاسب", "طبيب", "نجار", "حداد", "سباك", "فلاح", "طيار", "لاعب", "مغني", "ممثل", "صحفي", "شرطي", "قاضي", "جندي", "طباخ", "خباز", "بقال", "سائق", "صيدلي", "ممرض", "مزارع", "صياد", "مفتاح", "ساعة", "نظارة", "حقيبة", "حذاء", "قميص", "قبعة", "شنطة", "محفظة", "مظلة", "مشط", "فرشاة", "مرايا", "صابون", "منشفة", "وسادة", "بطانية", "سجادة", "ستارة", "لمبة", "نجفة", "تكييف", "غسالة", "مروحة", "مكيف", "تلفزيون", "راديو", "كاميرا", "طابعة", "شاحن", "سماعة", "لوحة", "شاشة", "تليفون", "كمبيوتر", "لابتوب", "ماوس", "كيبورد", "كرسي", "سرير", "طاولة", "دولاب", "ثلاجة", "بوتاجاز", "فرن", "ميكروويف", "خلاط", "غلاية", "عربية", "دراجة", "موتوسيكل", "مركب", "صاروخ", "قطار", "أتوبيس", "طيارة", "سفينة", "شاحنة", "ترام", "مترو", "عجلة", "ميكروباص", "شمس", "قمر", "نجمة", "سحاب", "مطر", "شتا", "صيف", "خريف", "ربيع", "برد", "حر", "ريح", "عاصفة", "رعد", "برق", "ثلج", "ضباب", "فيضان", "زلزال", "بركان", "صحرا", "نهر", "بحر", "جبل", "شجرة", "وردة", "زهرة", "نبات", "عشب", "حجر", "رمل", "تراب", "كتاب", "كراسة", "قلم", "رصاص", "ممحاة", "مسطرة", "مقص", "لزق", "حاسبة", "سبورة", "واجب", "امتحان", "درس", "فصل", "عين", "أنف", "فم", "ودن", "راس", "شعر", "ايد", "رجل", "صباع", "سنان", "لسان", "قلب", "كتف", "ركبة", "البرتقال", "الفراولة", "الباذنجان", "الملوخية", "الفاصوليا", "المكرونة", "الشوكولاتة", "الكمبيوتر", "التليفزيون", "الميكروويف", "الموتوسيكل", "الأوتوبيس", "الأتوبيس", "البلكونة", "الترابيزة", "الكهربا", "الأسانسير", "البروجيكتور", "المستشفى", "الاستراحة", "الطماطم", "البسكوت", "الحلزونة", "الخضروات", "البطاطس", "الميكروباص", "الترمومتر", "البلايستيشن", "السلحفاة", "الأخطبوط", "العصفور", "الكاميرا", "التليفون", "الكيبورد", "اللابتوب", "البوتاجاز", "البطانية", "البرقوق", "المانجا", "الصيدلية"];
  const AL='ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split('');
  const AS={};AL.forEach(c=>AS[c]=1);
  const nlet=w=>[...w].filter(c=>AS[c]).length;
  const LV={easy:{n:'سهل',a:2,b:4},mid:{n:'متوسط',a:5,b:6},hard:{n:'صعب',a:7,b:99}};
  const bank=l=>{const L=LV[l],b=ALL.filter(w=>{const k=nlet(w);return k>=L.a&&k<=L.b});return b.length>=25?b:ALL};
  const KEY=(m,l)=>'mlb_'+m+'_'+l;
  const bestOf=(m,l)=>{const v=store.get(KEY(m,l),null);return (v&&typeof v==='object')?v:null};
  let stop=null,GEN=0,sel=store.get('mlsel','mid')||'mid',cur=null;

  const menu=()=>{
    GEN++;if(stop){stop();stop=null}
    el.innerHTML=`<div class="panel" style="text-align:center">
      <div class="big gold">اختار المستوى</div>
      <div class="row" id="lvs" style="gap:8px;margin-top:10px"></div>
      <div id="bst" style="margin-top:10px;font-size:13px;opacity:.9;line-height:1.8"></div>
    </div>
    <div class="panel" style="text-align:center">
      <button class="btn" id="m1">تحدي الوقت · 45 ثانية</button>
      <button class="btn alt" id="m2" style="margin-top:8px">10 كلمات · من غير وقت</button>
    </div>
    <div class="panel" style="text-align:center;font-size:14px;line-height:1.9">صح = نقطة · غلط = بتخصم وقت<br>كل 5 صح ورا بعض = +3 ثواني</div>`;
    const draw=()=>{
      $('#lvs').innerHTML=Object.keys(LV).map(k=>`<button class="btn${k===sel?'':' alt'}" data-l="${k}" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px 4px">${LV[k].n}</button>`).join('');
      $$('#lvs button').forEach(b=>b.onclick=()=>{sel=b.dataset.l;store.set('mlsel',sel);draw()});
      const bt=bestOf('time',sel),b10=bestOf('ten',sel);
      $('#bst').innerHTML=`الكلمات: ${bank(sel).length} · أفضل نتيجة: ${bt?bt.s:0} · أفضل 10: ${b10?b10.s+'/10':'—'}`;
    };
    draw();
    $('#m1').onclick=()=>start('time',sel);
    $('#m2').onclick=()=>start('ten',sel);
  };

  const start=(mode,lvl)=>{
    GEN++;const g=GEN;if(stop){stop();stop=null}
    const B=bank(lvl);
    let q=[],last=null;
    const nextWord=()=>{if(!q.length)q=shuffle(B).filter(w=>w!==last);if(!q.length)q=shuffle(B);const w=q.shift();last=w;return w};
    let score=0,left=45,idx=0,streak=0,bestStreak=0,over=false,lock=false,misses=[],t0=Date.now(),lastLine='';
    const best=bestOf(mode,lvl),prevS=best?best.s:0;
    const bestTxt=mode==='ten'?(prevS?prevS+'/10':'—'):(prevS||'—');
    el.innerHTML=`<div id="pa"><div class="panel row" style="justify-content:space-around">
        <span>${mode==='time'?'وقت':'سؤال'} <b class="gold big" id="tm">${mode==='time'?45:'1/10'}</b></span>
        <span>نقاط <b class="gold big" id="sc">0</b></span>
        <span>الأفضل <b class="gold big" id="mlb">${bestTxt}</b></span>
      </div>
      <div class="panel" style="text-align:center;padding:18px 8px">
        <div id="wd" style="font-size:36px;line-height:1.7;letter-spacing:1px"></div>
        <div id="fb" style="height:24px;font-size:15px;margin-top:6px"></div>
      </div>
      <div id="op" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px"></div>
      <div id="cb" style="text-align:center;margin-top:12px;font-size:14px;opacity:.9"></div></div>`;

    const end=()=>{
      if(over)return;over=true;if(stop){stop();stop=null}
      const pa=$('#pa');if(pa)pa.style.display='none';
      const secs=Math.round((Date.now()-t0)/1000);
      let rec=false;
      if(score>prevS){rec=true;store.set(KEY(mode,lvl),{s:score,t:secs})}
      else if(mode==='ten'&&best&&score===prevS&&secs<best.t){store.set(KEY(mode,lvl),{s:score,t:secs})}
      const plWord=k=>k===0?'ولا كلمة':k===1?'كلمة واحدة':k===2?'كلمتين':(k<=10?k+' كلمات':k+' كلمة');
      const plSec=k=>k===1?'ثانية واحدة':k===2?'ثانيتين':(k<=10?k+' ثواني':k+' ثانية');
      const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
      const bestNow=Math.max(prevS,score);
      const l1=mode==='ten'?('جبت '+score+' من 10'):('جبت '+plWord(score)+' صح');
      const l2='أحسن نتيجة عندك: '+(mode==='ten'?(bestNow+'/10'):plWord(bestNow));
      const l3=(mode==='time'?('أطول سلسلة في الجولة: '+plWord(bestStreak)+' · الوقت اللي لعبته: '+plSec(secs)):('الوقت: '+plSec(secs)));
      lastLine='الحرف الناقص · '+title+' · '+l1;
      const rev=misses.length?'<div class="panel" style="margin-top:8px"><div class="gold" style="font-size:13px;margin-bottom:6px">راجع اللي غلطت فيه ('+plWord(misses.length)+')</div>'+misses.slice(-6).map(m=>{
          const w2=[...m.w].map((c,i)=>i===m.p?'<b class="gold">'+esc(c)+'</b>':esc(c)).join('');
          return `<div style="font-size:14px;line-height:1.9;opacity:.95">${w2} <span style="opacity:.7">— انت اخترت ${esc(m.got)}</span></div>`;
        }).join('')+'</div>':'';
      el.insertAdjacentHTML('afterbegin',`<div class="panel" id="mlCard" style="text-align:center;padding:12px 10px">
        <div class="big good" id="mlT" style="font-size:17px">${title}</div>
        <div class="muted" id="mlL" style="font-size:12.5px;margin-top:5px;line-height:1.75">${l1}<br>${l2}<br>${l3}</div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn" id="mlA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
          <button class="btn alt" id="mlSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
        </div>
        <button class="btn alt" id="mlMn" style="margin-top:8px;width:100%">تغيير المستوى</button>
      </div>`);
      if(rev)el.insertAdjacentHTML('beforeend',rev);
      $('#mlA').onclick=()=>start(mode,lvl);
      $('#mlMn').onclick=menu;
      $('#mlSh').onclick=()=>shareResult('missingletter',lastLine);
    };

    const ask=()=>{
      if(over)return;
      const w=nextWord();
      const pos=[];[...w].forEach((c,i)=>{if(AS[c])pos.push(i)});
      const p=pick(pos),ch=w[p];
      cur={w,p,ch};
      $('#wd').innerHTML=[...w].map((c,i)=>i===p?'<span style="display:inline-block;width:.92em;height:.92em;line-height:.92em;font-size:.78em;text-align:center;border:2px dashed #ffd54a;border-radius:8px;color:#ffd54a;vertical-align:.08em">؟</span>':esc(c)).join('');
      const inWord=[...new Set([...w].filter((c,i)=>i!==p&&AS[c]))];
      const o=[ch];
      if(inWord.length){const a=pick(inWord);if(a!==ch)o.push(a)}
      while(o.length<4){const a=pick(AL);if(!o.includes(a))o.push(a)}
      $('#op').innerHTML=shuffle(o).map(a=>`<button class="btn" data-a="${a}" style="font-size:26px;padding:10px 0">${a}</button>`).join('');
      $$('#op button').forEach(b=>b.onclick=()=>tap(b,b.dataset.a));
      $('#cb').textContent=streak>1?('ورا بعض: '+streak):'';
      if(mode==='ten')$('#tm').textContent=(Math.min(idx+1,10))+'/10';
    };

    const tap=(btn,a)=>{
      if(over||lock)return;
      const right=a===cur.ch;
      if(right){
        score++;streak++;bestStreak=Math.max(bestStreak,streak);beep(720,.05);
        $('#sc').textContent=score;{const mb=$('#mlb');if(mb&&score>prevS)mb.textContent=(mode==='ten'?score+'/10':score)}
        $('#fb').style.color='#66bb6a';
        $('#fb').textContent='صح';
        if(mode==='time'&&streak%5===0){left+=3;$('#tm').textContent=left;$('#fb').textContent='صح! +3 ثواني';beep(900,.07)}
      }else{
        streak=0;beep(150,.1);
        misses.push({w:cur.w,p:cur.p,ch:cur.ch,got:a});
        $('#fb').style.color='#ef5350';$('#fb').textContent='الصح: '+cur.ch;
        $$('#op button').forEach(b=>{if(b.dataset.a===cur.ch)b.style.background='#2e7d32'});
        if(mode==='time'){left=Math.max(0,left-4);$('#tm').textContent=left}
      }
      idx++;lock=true;
      later(right?260:640,()=>{
        if(g!==GEN||over)return;
        lock=false;
        if(mode==='ten'&&idx>=10){end();return}
        if(mode==='time'&&left<=0){end();return}
        ask();
      });
    };

    if(mode==='time')stop=every(1000,()=>{
      if(g!==GEN||over)return;
      left--;$('#tm').textContent=Math.max(0,left);
      if(left<=0)end();
    });

    window.__ml={
      pick:a=>{const b=[...el.querySelectorAll('#op button')].find(x=>x.dataset.a===a);if(b)b.click();return a},
      right:()=>cur?cur.ch:null, word:()=>cur?cur.w:null, pos:()=>cur?cur.p:-1,
      score:()=>score, left:()=>left, over:()=>over, misses:()=>misses.length, streak:()=>streak,
      mode,lvl, bank:()=>B.length, all:ALL.length, menu, end,
      card:()=>!!$('#mlCard'),cardText:()=>{const c=$('#mlCard');return c?c.innerText:''},
      cardFirst:()=>{const c=$('#mlCard');return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
      line:()=>lastLine,storedBest:()=>{const b=bestOf(mode,lvl);return b?b.s:0},
      finishNow:n=>{if(typeof n==='number')score=n;over=false;end();return true}
    };
    ask();
  };
  menu();
});
