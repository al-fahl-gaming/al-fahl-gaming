/* ===== رتّب المثل ===== */
add('sentorder','رتّب المثل','🧵','ألعاب كلمات','الكلمات متلخبطة، دوس عليها بالترتيب الصح عشان تكمّل المثل (٨ أمثال في الجولة من بنك ٤٢)',el=>{
  const P=['الصبر مفتاح الفرج','الوقت من ذهب','اللي يزرع يحصد','العلم نور والجهل ظلام','الجار قبل الدار','يد واحدة ما تصفقش','خير الكلام ما قل ودل','القناعة كنز لا يفنى','الطيور على أشكالها تقع','الحلو ما يكملش','العصفور في اليد خير من عشرة على الشجرة','كل تأخيرة فيها خيرة','اطلب العلم من المهد إلى اللحد','من جد وجد ومن زرع حصد','الغايب حجته معاه','اللي اختشوا ماتوا','قيراط حظ ولا فدان شطارة','الباب اللي يجيلك منه الريح سده واستريح','ابن الوز عوّام','الحاجة أم الاختراع','من شب على شيء شاب عليه','رأس الحكمة مخافة الله','الصديق وقت الضيق','اتق شر من أحسنت إليه','الشمس ما تتغطاش بالغربال','العين بصيرة والإيد قصيرة','الجسم السليم في العقل السليم','الضرب في الميت حرام','الكلمة الطيبة صدقة','خير الأمور أوسطها','من يزرع الريح يحصد العاصفة','الشاطرة تغزل برجل حمار','المية تكدب الغطاس','العين ما تعلى على الحاجب','حبل الكذب قصير','الديك الفصيح من بيضته يصيح','في الصيف ضيعت اللبن','اللي معاه قرش محيره يجيب حمام ويطيره','اللي ياكل على ضرسه ينفع نفسه','القرعة تتباهى بشعر بنت أختها','الغنى غنى النفس','اللي فات مات'];
  const sh=a=>[...a].sort(()=>Math.random()-.5);
  const TOT=8;
  let gen=0;
  const start=()=>{
    gen++;const G=gen;
    const list=sh(P).slice(0,TOT);
    let q=0,score=0,mist=0,totMist=0,streak=0,bestStreak=0,over=false,cur=null,pos=0,phase='play',held=false,t0=Date.now();
    const rec=+(store.get('sobest',0)||0),oldC=+(store.get('socombo',0)||0);
    const Qs=s=>el.querySelector(s);
    el.innerHTML=`<div class="panel" id="soh" style="display:flex;gap:6px 10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px">
        <span id="soq">مثل 1/8</span><span id="sos">من غير غلط 0</span><span id="socb" style="display:none;color:#f0c040"></span><span id="sobs">أفضل 0</span></div>
      <div style="display:flex;gap:8px;align-items:center;justify-content:space-between;font-size:13px;margin:0 0 6px;padding:0 2px">
        <span id="som" class="muted">غلطات 0</span><span class="muted">دوس بالترتيب</span></div>
      <div style="height:6px;background:rgba(255,255,255,.13);border-radius:99px;overflow:hidden;margin:0 0 10px"><div id="sob" style="height:100%;width:0%;background:#f0c040;border-radius:99px;transition:width .25s"></div></div>
      <div class="panel" id="sosl" dir="rtl" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;min-height:46px;align-items:center"></div>
      <div id="sow" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:8px"></div>
      <div class="panel" id="somm" style="display:none;text-align:center;min-height:22px;margin-top:8px"></div>`;
    const hud=()=>{
      const a=Qs('#soq'),b=Qs('#sos'),c=Qs('#socb'),d=Qs('#sobs'),m=Qs('#som'),bar=Qs('#sob');
      if(!a)return;
      a.textContent=over?'خلصت':('مثل '+(q+1)+'/'+TOT);
      b.textContent='من غير غلط '+score;
      d.textContent='أفضل '+Math.max(rec,score);
      if(m)m.textContent='غلطات '+totMist;
      if(streak>=2&&!over){c.style.display='';c.innerHTML='متتالي <span dir="ltr" style="unicode-bidi:isolate">×'+streak+'</span>'}
      else{c.style.display='none';c.textContent=''}
      if(bar)bar.style.width=Math.round(100*Math.min(q,TOT)/TOT)+'%';
    };
    const renderSlots=()=>{
      const sl=Qs('#sosl');if(!sl||!cur)return;
      sl.innerHTML=cur.words.map((w,k)=>k<pos
        ? '<span style="padding:6px 10px;border-radius:9px;background:#2e7d32;color:#fff;font-size:17px">'+w+'</span>'
        : '<span style="padding:6px 10px;border-radius:9px;border:2px dashed rgba(255,255,255,.22);color:rgba(255,255,255,.35);font-size:17px">؟</span>').join('');
    };
    const next=()=>{
      if(G!==gen||over)return;
      const s=list[q];const words=s.split(' ');
      let order;do{order=sh(words.map((w,i)=>i))}while(words.length>1&&order.every((v,i)=>v===i));
      cur={s:s,words:words,order:order};pos=0;mist=0;phase='play';
      const m=Qs('#somm');if(m){m.style.display='none';m.innerHTML=''}
      renderSlots();
      const ow=Qs('#sow');
      if(ow){ow.innerHTML=order.map(i=>'<button class="btn sox" data-i="'+i+'" style="font-size:20px;padding:10px 14px;background:#14092e;border:2px solid #5c4a99;color:#ffd54a;width:auto;flex:0 0 auto">'+words[i]+'</button>').join('');
        Array.prototype.forEach.call(ow.querySelectorAll('.sox'),b=>listen(b,'click',()=>tap(+b.dataset.i,b)));}
      hud();
    };
    const complete=()=>{
      phase='done';
      if(mist===0){score++;streak++;if(streak>bestStreak)bestStreak=streak}
      else{streak=0}
      q++;hud();
      const m=Qs('#somm');
      if(m){m.style.display='';m.innerHTML='<div>'+(mist===0?'<b class="good">كملته من غير غلط</b>':'<b class="gold">كملته (فيه غلطات)</b>')+'</div><div style="font-size:15px;margin-top:4px">'+cur.s+'</div>'}
      if(held)return;
      if(q>=TOT)later(1500,()=>{if(G===gen)end()});
      else later(1500,()=>{if(G===gen)next()});
    };
    const tap=(i,b)=>{
      if(over||phase!=='play'||!cur||b.disabled)return;
      const w=cur.words;
      if(i===pos){
        b.disabled=true;b.style.opacity='.35';pos++;renderSlots();beep(600,.03);
        if(pos>=w.length)complete();
      }else{
        mist++;totMist++;beep(150,.12);b.style.background='#c62828';
        later(400,()=>{b.style.background='#14092e'});
        const m=Qs('#somm');if(m){m.style.display='';m.innerHTML='<b class="bad">لأ، مش ده اللي بعده</b>'}
        hud();
      }
    };
    const end=()=>{
      if(over)return;over=true;
      if(score>rec)store.set('sobest',score);
      if(bestStreak>oldC)store.set('socombo',bestStreak);
      const nr=score>rec,secs=Math.max(1,Math.round((Date.now()-t0)/1000));
      const card=document.createElement('div');
      card.className='panel pop';card.id='socard';card.style.textAlign='center';
      card.innerHTML='<div class="big gold">خلصت</div>'+
        '<div class="big">نتيجتك '+score+'/'+TOT+'</div>'+
        '<div class="muted" style="margin:5px 0">من غير غلط · غلطات '+totMist+'</div>'+
        '<div class="muted">أحسن متتالية '+bestStreak+'</div>'+
        '<div style="margin:7px 0">'+(nr?'<b class="good">رقم قياسي جديد</b>':'<span class="muted">أفضل نتيجة '+Math.max(rec,score)+'/'+TOT+'</span>')+'</div>'+
        '<div class="muted" style="font-size:13px">الوقت '+secs+' ثانية</div>'+
        '<button class="btn" id="sonw" style="margin-top:11px">العب تاني</button>'+
        '<button class="btn alt" id="sosh" style="margin-top:8px">شارك نتيجتك</button>';
      el.insertBefore(card,el.firstChild);
      listen(Qs('#sonw'),'click',start);
      listen(Qs('#sosh'),'click',()=>shareResult('sentorder','كملت '+score+' من '+TOT+' أمثال في «رتّب المثل»'));
      hud();
    };
    window.__sox={q:()=>q,score:()=>score,mist:()=>mist,totMist:()=>totMist,streak:()=>streak,bestStreak:()=>bestStreak,best:()=>Math.max(rec,score),over:()=>over,
      phase:()=>phase,pos:()=>pos,ready:()=>phase==='play'&&!over,words:()=>cur?cur.words.slice():[],order:()=>cur?cur.order.slice():[],slots:()=>{const out=[];const sl=Qs('#sosl');if(sl)Array.prototype.forEach.call(sl.children,c=>out.push(c.textContent));return out},
      tap:i=>{const bs=el.querySelectorAll('.sox');for(let k=0;k<bs.length;k++){if(+bs[k].dataset.i===i){if(bs[k].disabled)return false;bs[k].click();return true}}return false},
      wrongTap:()=>{const bs=el.querySelectorAll('.sox');for(let k=0;k<bs.length;k++){if(!bs[k].disabled&&+bs[k].dataset.i!==pos){bs[k].click();return +bs[k].dataset.i}}return -1},
      msg:()=>{const m=Qs('#somm');return m?m.textContent:''},hudText:()=>{const h=Qs('#soh');return h?h.textContent:''},bar:()=>{const b=Qs('#sob');return b?b.style.width:''},
      hold:v=>{if(v!==undefined)held=!!v;return held},
      card:()=>!!Qs('#socard'),cardText:()=>{const c=Qs('#socard');return c?c.textContent:''}};
    next();
  };
  start();
});
