/* ===== عمري ما ===== */
add('neverhave','عمري ما','🙊','ألعاب جماعية','لعبة أصحاب: كل واحد بيقول الحقيقة — عمل الحاجة ولا لأ. اللي عملها بتتحسبله نقطة، وفي الآخر بنطلع الأجرأ فيكم والأنقى. من ٢ لـ ٨ لاعبين على نفس الموبايل (٧٠ موقف)',el=>{
  const LINES=[
    'سهرت لحد الفجر',
    'سافرت لوحدي',
    'ضحكت في مكان مينفعش فيه',
    'نسيت عيد ميلاد حد قريب مني',
    'اتأخرت على معاد مهم',
    'نمت في الشغل أو في الكلية',
    'قفلت في وش حد في التليفون',
    'عملت رياضة شهر متواصل',
    'خرجت من غير ما أقول لحد',
    'كدبت عشان أطلع من موقف',
    'بكيت من فيلم',
    'غنيت في الشارع أو في العربية',
    'ركبت حاجة سريعة أوي وخفت',
    'كلت أكل وقع على الأرض',
    'قلت «أنا جاي» وأنا لسه في السرير',
    'نسيت اسم حد وأنا بكلمه',
    'عملت مشروع في آخر ليلة',
    'اتصورت سيلفي في مكان مش مسموح',
    'ضحكت على حد وقلت «بهزر»',
    'اتكلمت في نومي',
    'شربت قهوة بعد العشاء وصحيت للفجر',
    'خدت حاجة مش بتاعتي ونسيت أرجعها',
    'عملت حساب سوشيال مش باسمي',
    'قلت رأيي بصراحة وجرح حد',
    'اتكلمت على حد في غيبته',
    'ساعدت حد غريب في الشارع',
    'اتأخرت على مكالمة شغل',
    'لبست حاجة مكوية بالعافية',
    'نسيت مفتاح البيت واتقفلت برة',
    'رحت مكان غلط بالعنوان',
    'طلبت أكل وقلت «مش أنا»',
    'خسرت في لعبة وقلبت الطرابيزة',
    'عملت حساب للعبة وسبتها بعد يوم',
    'سافرت من غير ما أحجز',
    'قلت «أنا في الطريق» وأنا لسه بستحمى',
    'ضحكت على نكتة مش فاهمها',
    'نسيت فلوسي في البيت',
    'شربت مية من إزازة حد تاني',
    'عملت شاي ونسيت أشربه',
    'خدت غفوة ٥ دقايق وصحيت بعد ساعة',
    'اتكلمت في التليفون وأنا في الحمام',
    'قلت «أنا مش زعلان» وأنا زعلان',
    'عملت حاجة عشان أعجب حد',
    'كتبت رسالة ومسحتها',
    'رحت فرح ووقفت في النص',
    'عملت أكل وحرقت الطبيخ',
    'نسيت موعد دكتور',
    'قلت لصاحبك «أنا عندي ظرف» وأنا في البيت',
    'شكرت حد على حاجة مجانًا',
    'ضحكت على حد وقع',
    'خدت حاجة من التلاجة وقلت «مش أنا»',
    'نسيت أشحن موبايلي في وقت مهم',
    'عملت رياضة يوم واحد وقلت «بقيت رياضي»',
    'اتصلت برقم غلط واتكلمت عادي',
    'نسيت أرد على رسالة مهمة أيام',
    'سافرت ونسيت محفظتي',
    'شربت ٣ أكواب شاي في يوم واحد',
    'غيّرت رأيي في آخر لحظة',
    'عملت حساب جديد على تطبيق عشان خصم',
    'اتفرجت على مسلسل كامل في يوم',
    'ضحكت في وسط حاجة محزنة',
    'اتعلمت حاجة من فيديو ووقفت بعد أول دقيقة',
    'اشتريت حاجة وندمت عليها',
    'نسيت إني وعدت حد بحاجة',
    'نمت في المواصلات وعديت المحطة',
    'قلت «شكرًا» وأنا مش فاهم الحاجة',
    'عملت أكل أول مرة وطلع حلو',
    'وقفت في طابور طويل وسبته',
    'نسيت أقول لحد إني وصلت',
    'صوّرت فيديو ومسحته بعد ما شفته'];
  const CNT=8;
  const plR=n=>n===0?'ولا جولة':n===1?'جولة واحدة':n===2?'جولتين':(n<=10?n+' جولات':n+' جولة');
  const plN=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':(n<=10?n+' نقاط':n+' نقطة');
  let n=4,tally=[],deck=[],idx=0,cur=0,phase='setup',flash='',cardInfo=null;

  const names=()=>Array.from({length:n},(_,i)=>'لاعب '+(i+1));
  const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

  const start=()=>{
    tally=new Array(n).fill(0);
    deck=shuffle(LINES).slice(0,CNT);
    idx=0;cur=0;phase='play';flash='';
    render();
  };

  const answer=yes=>{
    if(phase!=='play')return false;
    if(yes)tally[cur]++;
    flash=yes?'🙊':'🙅';
    cur++;
    if(cur>=n){
      cur=0;idx++;
      if(idx>=CNT)phase='result';
    }
    render();
    return true;
  };

  const ranking=()=>{
    const rows=names().map((nm,i)=>({nm,i,c:tally[i]}));
    rows.sort((a,b)=>b.c-a.c||a.i-b.i);
    return rows;
  };

  const render=()=>{
    if(phase==='setup'){
      el.innerHTML=`<div class="panel" style="text-align:center;padding:16px 12px">
          <div style="font-size:16px;font-weight:700">كام لاعب؟</div>
          <div style="display:flex;justify-content:center;align-items:center;gap:20px;margin-top:12px">
            <button class="btn alt" id="nhMinus" style="font-size:22px;padding:4px 18px">−</button>
            <div class="gold" style="font-size:38px;font-weight:800;min-width:60px">${n}</div>
            <button class="btn alt" id="nhPlus" style="font-size:22px;padding:4px 18px">+</button>
          </div>
          <div class="muted" style="font-size:12px;margin-top:8px">من ٢ لـ ٨ لاعبين على نفس الموبايل</div>
          <button class="btn" id="nhStart" style="margin-top:14px;font-size:17px;padding:12px 30px">يلا نبدأ</button>
        </div>
        <div class="panel" style="text-align:center;padding:10px;margin-top:8px;font-size:13px;line-height:1.7">
          كل واحد بيقول الحقيقة: عمل الحاجة ولا لأ؟<br>اللي عملها بتتحسبله نقطة</div>`;
      $('#nhMinus').onclick=()=>{if(n>2){n--;render()}};
      $('#nhPlus').onclick=()=>{if(n<8){n++;render()}};
      $('#nhStart').onclick=()=>start();
      return;
    }
    if(phase==='result'){
      const rows=ranking();
      const rk=(c)=>rows.filter(o=>o.c>c).length+1;
      const topC=rows[0].c,lowC=rows[rows.length-1].c;
      const who=c=>{const a=rows.filter(o=>o.c===c).map(o=>o.nm);return a.length>3?a.slice(0,2).join(' و ')+' وكمان '+(a.length-2):a.join(' و ')};
      const pts=c=>c===0?'من غير أي نقطة':'بـ'+plN(c);
      const l='الأجرأ فيكم: '+who(topC)+' '+pts(topC);
      const r='الأنقى: '+who(lowC)+' '+pts(lowC);
      cardInfo={t:'خلصت الـ'+plR(CNT),l:l,r:r,s:l+' · '+r};
      el.innerHTML=`<div class="panel" id="nhCard" style="text-align:center;padding:12px">
          <div class="gold" style="font-size:17px;font-weight:800">${cardInfo.t}</div>
          <div style="font-size:14px;margin-top:5px">${l}</div>
          <div style="font-size:13px;margin-top:3px;color:#bda9ff">${r}</div>
          <div style="display:flex;gap:8px;margin-top:10px">
            <button class="btn" id="nhAgain" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:11px">العب تاني</button>
            <button class="btn alt" id="nhSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:11px">شارك نتيجتك</button>
          </div>
        </div>
        <div class="panel" style="padding:12px;margin-top:8px">
          <div style="text-align:center;font-size:15px;font-weight:800;margin-bottom:8px">الترتيب</div>
          ${rows.map(o=>`<div style="display:flex;justify-content:space-between;font-size:15px;padding:5px 2px;border-bottom:1px solid #ffffff14">
            <span>${rk(o.c)}. ${o.nm}</span><span class="gold" style="font-weight:800">${o.c}</span></div>`).join('')}
        </div>
        <div class="row" style="display:grid;grid-template-columns:1fr;gap:8px;margin-top:8px">
          <button class="btn alt" id="nhSetup" style="font-size:15px;padding:12px">غيّر اللاعبين</button></div>`;
      $('#nhAgain').onclick=()=>start();
      $('#nhSh').onclick=()=>shareResult('neverhave','عمري ما · '+cardInfo.s);
      $('#nhSetup').onclick=()=>{phase='setup';render()};
      return;
    }
    const nm=names()[cur];
    el.innerHTML=`<div class="panel" style="text-align:center;padding:16px 12px;min-height:104px;display:flex;align-items:center;justify-content:center">
        <div style="font-size:19px;font-weight:800;line-height:1.7">عمري ما ${deck[idx]}</div>
      </div>
      <div class="panel" style="text-align:center;padding:12px;margin-top:8px">
        <div class="muted" style="font-size:13px">دور</div>
        <div class="gold" style="font-size:20px;font-weight:800">${nm}</div>
        <div class="row" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">
          <button class="btn" id="nhYes" style="font-size:15px;padding:13px">عملتها 🙋</button>
          <button class="btn alt" id="nhNo" style="font-size:15px;padding:13px">لأ</button></div>
      </div>
      <div class="muted" style="text-align:center;font-size:13px;margin-top:8px">جولة ${idx+1} من ${CNT}${flash?' · '+flash:''}</div>
      <div class="rcnt" style="margin-top:8px">${names().map((x,i)=>`<span class="chip" style="font-size:12px">${x}: ${tally[i]}</span>`).join('')}</div>`;
    $('#nhYes').onclick=()=>answer(true);
    $('#nhNo').onclick=()=>answer(false);
  };

  el.__nh={card:()=>{const c=document.getElementById('nhCard');return c?c.textContent:''},st:()=>({n,phase,idx,cur,CNT,line:phase==='play'?deck[idx]:'',tally:tally.slice(),flash}),
    setP:v=>{n=Math.max(2,Math.min(8,v));render();return n},
    start:()=>{start();return true},
    answer:yes=>answer(yes),
    rows:()=>ranking().map(o=>({nm:o.nm,c:o.c})),
    reset:()=>{n=4;phase='setup';tally=[];render()}};
  window.__nh=el.__nh;

  render();
});
