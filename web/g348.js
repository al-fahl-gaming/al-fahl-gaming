/* ===== عواصم المحافظات ===== */
add('govcaps','عواصم المحافظات','🗺️','ألعاب معلومات','مصر فيها ٢٧ محافظة. شوف اسم المحافظة واختار عاصمتها، أو العكس. ١٠ أسئلة في كل جولة',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const DATA=[
    ['القاهرة','القاهرة'],['الجيزة','الجيزة'],['الإسكندرية','الإسكندرية'],['الدقهلية','المنصورة'],
    ['البحر الأحمر','الغردقة'],['البحيرة','دمنهور'],['الفيوم','الفيوم'],['الغربية','طنطا'],
    ['الإسماعيلية','الإسماعيلية'],['المنوفية','شبين الكوم'],['المنيا','المنيا'],['القليوبية','بنها'],
    ['الوادي الجديد','الخارجة'],['السويس','السويس'],['أسوان','أسوان'],['أسيوط','أسيوط'],
    ['بني سويف','بني سويف'],['بورسعيد','بورسعيد'],['دمياط','دمياط'],['الشرقية','الزقازيق'],
    ['جنوب سيناء','الطور'],['كفر الشيخ','كفر الشيخ'],['مطروح','مرسى مطروح'],['الأقصر','الأقصر'],
    ['قنا','قنا'],['شمال سيناء','العريش'],['سوهاج','سوهاج']
  ];
  const ROUNDS=10;
  let round=0,score=0,cur=null,type='cap',opts=[],picked=-1,locked=false,streak=0,bestStreak=0,miss=[],pend=0,over=false;

  const shuffle=a=>{for(let i=a.length-1;i>0;--i){const j=(Math.random()*(i+1))|0;const t=a[i];a[i]=a[j];a[j]=t}return a};

  const setup=()=>{
    type=round%2===0?'cap':'gov';
    cur=DATA[(Math.random()*DATA.length)|0];
    const pool=DATA.filter(d=>d!==cur);
    shuffle(pool);
    const wrong=[];
    for(const d of pool){
      const v=type==='cap'?d[1]:d[0];
      const right=type==='cap'?cur[1]:cur[0];
      if(v!==right&&wrong.indexOf(v)<0)wrong.push(v);
      if(wrong.length===3)break;
    }
    opts=shuffle([type==='cap'?cur[1]:cur[0]].concat(wrong));
    picked=-1;locked=false;pend=0;
  };

  const paint=()=>{
    const ask=type==='cap'?`إيه عاصمة محافظة <b class="gold">${cur[0]}</b>؟`:`<b class="gold">${cur[1]}</b> دي عاصمة أنهي محافظة؟`;
    el.innerHTML=`<div style="display:flex;flex-direction:column;align-items:center;gap:10px;padding-top:2px">
      <div class="panel" style="display:flex;gap:12px;font-size:13px;padding:7px 12px;white-space:nowrap">
        <span>سؤال <b class="gold" style="font-size:16px;unicode-bidi:bidi-override;direction:ltr" dir="ltr" id="gcR">١/١٠</b></span>
        <span>صح <b style="font-size:16px" id="gcS">٠</b></span>
        <span>متتالي <b class="gold" style="font-size:16px" id="gcK">٠</b></span></div>
      <div class="panel" style="padding:14px 12px;width:min(90vw,340px);box-sizing:border-box;text-align:center;font-size:16px;line-height:1.6">${ask}</div>
      <div id="gcO" style="display:flex;flex-direction:column;gap:8px;width:min(90vw,340px)"></div>
      <div class="panel" id="gcM" style="font-size:13px;padding:8px;min-height:40px;display:flex;align-items:center;justify-content:center;width:min(90vw,340px);box-sizing:border-box;text-align:center">اختار الإجابة الصح</div>
      <div class="muted" style="font-size:11.5px">مصر فيها ٢٧ محافظة</div></div>`;
    const wrap=$('#gcO');
    opts.forEach((v,i)=>{
      const b=document.createElement('button');
      b.className='btn gcB';
      b.style.cssText='font-size:15px;padding:12px;margin:0;width:100%';
      b.textContent=v;
      b.onclick=()=>pick(i);
      wrap.appendChild(b);
    });
    $('#gcR').textContent=ar(round+1)+'/'+ar(ROUNDS);
    $('#gcS').textContent=ar(score);
    $('#gcK').textContent=ar(streak);
  };

  const finish=()=>{
    over=true;
    const best=store.get('gcbest',0),bstr=store.get('gcstreak',0);
    const rec=score>best;if(rec)store.set('gcbest',score);
    if(bestStreak>bstr)store.set('gcstreak',bestStreak);
    const acc=Math.round(score*100/ROUNDS);
    const uniq=[];miss.forEach(m=>{if(!uniq.some(u=>u[0]===m[0]))uniq.push(m)});
    const rev=uniq.length?('<div class="muted" style="font-size:13px;margin-top:8px;line-height:1.9">اللي غلطت فيه:<br>'+uniq.map(m=>m[0]+': '+m[1]).join('<br>')+'</div>'):'<div class="muted" style="font-size:13px;margin-top:8px">مفيش غلطة واحدة 👏</div>';
    el.innerHTML=`<div style="display:flex;flex-direction:column;justify-content:center;min-height:56vh">
      <div class="panel" id="gcC" style="padding:16px;text-align:center">
        <div style="font-size:19px;font-weight:800">${score>=8?'ابن مصر بجد':(score>=5?'كويس، كمّل':'لسه محتاج تدريب')}</div>
        <div class="muted" style="font-size:13.5px;margin-top:6px">${ar(score)} من ${ar(ROUNDS)} صح${rec?' 🏆 رقم قياسي':''}</div>
        <div style="font-size:13.5px;margin-top:4px">أطول متتالي <b class="gold">${ar(bestStreak)}</b> · دقة <b class="gold">${ar(acc)}٪</b></div>
        <div class="muted" style="font-size:12.5px;margin-top:3px">أحسن نتيجة عندك <b class="gold">${ar(Math.max(best,score))}</b> · أحسن متتالي <b class="gold">${ar(Math.max(bstr,bestStreak))}</b></div>
        ${rev}
        <div class="row" style="gap:8px;margin-top:12px;justify-content:center">
          <button class="btn" id="gcA" style="font-size:16px;padding:11px;max-width:180px">العب تاني</button>
          <button class="btn" id="gcSh" style="font-size:15px;padding:11px;max-width:180px">شارك نتيجتك</button></div>
      </div></div>`;
    if(score>=8)confetti();
    $('#gcA').onclick=()=>start();
    $('#gcSh').onclick=()=>shareResult('govcaps','جبت '+ar(score)+' من '+ar(ROUNDS)+' في «عواصم المحافظات» على الفحل جيمنج');
  };

  const next=()=>{
    pend=0;
    round++;
    if(round>=ROUNDS){finish();return false}
    setup();paint();return true;
  };

  const pick=i=>{
    if(locked)return false;
    locked=true;picked=i;
    const right=type==='cap'?cur[1]:cur[0];
    const ok=opts[i]===right;
    const pair=cur[0]+': '+cur[1];
    if(ok){score++;streak++;if(streak>bestStreak)bestStreak=streak;beep(760,.09,'sine',.09)}
    else{streak=0;miss.push(cur.slice());buzz(30);beep(240,.13,'square',.06)}
    $$('.gcB',el).forEach((b,j)=>{
      if(opts[j]===right){b.style.background='#1c5c3a';b.style.border='2px solid #2ecc71'}
      else if(j===i){b.style.background='#6b1f2c';b.style.border='2px solid #e74c3c'}
    });
    $('#gcS').textContent=ar(score);
    $('#gcK').textContent=ar(streak);
    $('#gcM').innerHTML=ok?('<b class="good">صح ✓</b> · '+pair):('<b class="bad">لأ، الصح '+right+'</b> · '+pair);
    pend=1;setTimeout(()=>{if(pend)next()},ok?700:1400);
    return ok;
  };

  const start=()=>{round=0;score=0;streak=0;bestStreak=0;miss=[];over=false;pend=0;setup();paint();return true};

  el.__gc=window.__gcx={
    st:()=>({round,score,streak,bestStreak,cur:cur?cur.slice():[],type,opts:opts.slice(),picked,locked,miss:miss.map(m=>m.slice()),over}),
    pick:i=>pick(i),
    next:()=>{if(!pend)return 'noop';return next()},
    reset:()=>start(),
    hold:()=>{pend=0},
    skip:()=>{pend=0;return next()},
    msg:()=>{const m=$('#gcM');return m?m.textContent:''},
    card:()=>!!$('#gcC'),
    cardText:()=>{const c=$('#gcC');return c?c.textContent:''}
  };

  start();
});
