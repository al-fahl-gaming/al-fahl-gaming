/* ===== خمن من الإيموجي ===== */
add('emojiguess','خمن من الإيموجي','🤔','ألعاب ذكاء','خمن الكلمة أو المثل من الإيموجي — ولو غلطت هنقولك الإجابة الصح',el=>{
  const Q=[['🌙⭐','ليل'],['☀️🏖️','صيف'],['🐪🏜️','صحرا'],['🚀🌕','رحلة للقمر'],['📚🎓','مدرسة'],['⚽🥅','جول'],['🍕🇮🇹','بيتزا'],['🕌🌙','رمضان'],['🔺🇪🇬','الأهرامات'],['🐟🍚','سمك وأرز'],['🎂🎈','عيد ميلاد'],['💍👰','فرح'],['✈️🧳','سفر'],['🏥👨‍⚕️','دكتور'],['🚓👮','شرطة'],['🔥🚒','حريق'],['🌧️☂️','مطر'],['❄️⛄','شتا'],['🐝🍯','عسل'],['☕📖','قهوة'],['🎬🍿','سينما'],['📱💬','رسالة'],['🏆🥇','بطل'],['🐘🐭','فيل وفار'],['🎸🎤','حفلة'],['🛒🛍️','سوق'],['🔑🚪','مفتاح'],['🌹💔','حب'],['👑🦁','الأسد الملك'],['🧊🥤','عصير بارد'],['🚗⛽','بنزين'],['⏰😴','منبه'],['🍉☀️','بطيخ'],['🐓🥚','بيض'],['🌳🍎','تفاح'],['🏊‍♂️🌊','سباحة'],['💻👨‍💻','مبرمج'],['🎮🕹️','ألعاب'],['🧕📖','كتاب'],['🥁🎶','طبلة'],['🐑🔪','عيد الأضحى'],['🕯️🎂','تورتة'],['🧼🫧','غسيل'],['🏠🔨','بناء'],['🎧🎵','سماعات'],['📸🏞️','تصوير'],['🚌🏫','أتوبيس المدرسة'],['🍔🍟','وجبة سريعة'],['🍵🌿','شاي بالنعناع'],['🦷🪥','تنظيف الأسنان'],['🌋🔥','بركان'],['🐢🐇','السلحفاة والأرنب'],['🌊🚢','سفينة'],['🛌🌙','نوم'],['🔒💰','خزنة'],['🧠💡','فكرة'],['🎯🏹','سهم وهدف'],['🏍️💨','سرعة'],['🥶🧥','برد'],['🌽🔥','درة مشوي'],['🐪🌴','واحة'],['🧳🏨','فندق'],['📦🚚','شحن'],['🎨🖌️','رسم'],['🎹🎼','بيانو'],['🏋️💪','جيم'],['🚴‍♂️⛰️','سباق دراجات'],['🍫🍦','حلويات'],['🥖🧀','فطار'],['🦈🌊','قرش'],['🐜🍬','نمل وسكر'],['🔦🌑','ضلمة'],['📡🛰️','قمر صناعي'],['🧪🔬','معمل'],['🌍✈️','سفر حول العالم'],['👨‍🍳🍲','طبخ'],['🧵🪡','خياطة'],['🎤🏆','مسابقة غنا'],['🥇🇪🇬','ميدالية لمصر'],['🌙🕌📿','تسبيح'],['🚑🏥','إسعاف'],['🍋🍹','ليمون'],['🍳🥓','فطار إنجليزي'],['🐟🎣','صيد سمك'],['🐄🥛','لبن'],['🐔🌾','مزرعة فراخ'],['🌻🌱','زرع'],['🐕🍖','كلب وعضم'],['👟👕','لبس رياضي'],['🚿🛁','دش'],['🌡️🤒','حرارة'],['💉😷','تطعيم'],['🚬🚫','تدخين ممنوع'],['🚦🚗','إشارة مرور'],['🅿️🚗','باركنج'],['⛽🛢️','محطة بنزين'],['🛴👦','سكوتر'],['🚲🏞️','فسحة بالعجلة'],['⚽🏟️','ماتش كورة'],['🏀⛹️','كرة سلة'],['🎾🎾','تنس'],['🎳🎳','بولينج'],['🎲🎲','نرد'],['♟️♚','شطرنج'],['🃏🃏','كوتشينة'],['🎪🤡','سيرك'],['🎭🎬','مسرح'],['🎨🖼️','لوحة'],['🎻🎼','كمان'],['⛺🔥','تخييم'],['🐄🧀','جبنة'],['🚰💧','مياه'],['🧯🔥','طفاية حريق'],['🔌⚡','كهربا'],['🐣🐤','كتكوت'],['🦆🌊','بطة'],['🐐⛰️','معزة'],['🥔🍟','بطاطس'],['🍇🧃','عصير عنب'],['🍌🐒','موز'],['🥭🥤','عصير مانجو'],['🍊🧃','عصير برتقال'],['🥚🍳','بيض مقلي'],['🧅😭','بصل'],['🌶️🔥','شطة'],['🍲🥄','شوربة'],['🧆🥙','فلافل'],['🍗🍚','فراخ ورز'],['🥗🍅','سلطة'],['🧊💧','تلج'],['🚿🧼','استحمام'],['👓👀','نظارة'],['🎩🐇','ساحر'],['👞🧦','جزمة'],['👜💄','شنطة'],['⌚📅','ساعة يد'],['🪑🪵','كرسي'],['🚪🔔','جرس الباب'],['🪟🌧️','شباك'],['🧹🧽','تنضيف'],['📺🎮','بلايستيشن'],['💻⌨️','كمبيوتر'],['🖨️📄','طباعة'],['📚🤓','مذاكرة'],['✏️📄','واجب'],['🧮🔢','حساب'],['🗺️🧭','خريطة'],['🚕💛','تاكسي'],['✈️🛫','مطار'],['🚢⚓','مركب'],['🛵🛵','موتوسيكل'],['🚜🌾','تراكتور'],['🛠️🔩','عدة'],['💡🔌','لمبة'],['🔋⚡','بطارية'],['📱🔋','شاحن موبايل'],['📷🌅','صورة'],['🎥🎬','فيلم'],['📻🎙️','راديو'],['🎤🎶','غنا'],['💊😷','دوا'],['🩹🤕','بلاستر'],['🦴🐕','عضم'],['🐁🧀','فار وجبنة'],['🦁🌳','أسد'],['🐯🐅','نمر'],['🐻🍯','دب'],['🦊🌲','ثعلب'],['🐺🌕','ذيب'],['🐒🌴','قرد'],['🦒🌳','زرافة'],['🦓⚫⚪','حمار وحشي'],['🐧❄️','بطريق'],['🦅🏔️','نسر'],['🦉🌙','بومة'],['🐍🍎','حية'],['🕷️🕸️','عنكبوت'],['🐝🌸','نحلة'],['🦋🌸','فراشة'],['🐟🌊','سمكة'],['🐙🌊','أخطبوط'],['🐢🥚','سلحفاة'],['🌵🏜️','صبار'],['🌈🌧️','قوس قزح'],['⛈️🌩️','رعد'],['🌪️🏠','إعصار'],['🌊🏄','موج'],['🏔️❄️','جبل تلج'],['🏝️🌴','جزيرة'],['🌾🌾','قمح'],['🌻🌞','عباد الشمس'],['🍂🍁','خريف'],['🌸🌱','ربيع'],['🕌🕋','مكة'],['🕋✈️','عمرة'],['🌙🍽️','إفطار'],['🎁🎀','هدية'],['💌📮','جواب'],['🏦💰','بنك'],['💵💳','فلوس'],['🛒🧾','فاتورة'],['⚖️👨‍⚖️','محكمة'],['🎓📜','تخرج'],['🧑‍🏫📚','مدرس'],['👨‍🌾🌾','فلاح'],['👷🏗️','عمال بناء'],['🚀🌌','فضاء'],['👽🛸','كائن فضائي'],['🔭🌟','تلسكوب'],['🧲🔩','مغناطيس'],['🔬🦠','ميكروب'],['🧪💥','تجربة'],['🔦🔋','كشاف'],['🔨🔩','مسمار'],['🪚🪵','منشار'],['🧰🔧','صندوق عده'],['🪜🧱','سلم'],['🛗🏢','أسانسير'],['🧊🍹','مشروب ساقع'],['🎯🔫','تصويب'],['🪁🌬️','طايرة ورق'],['🧸👶','لعبة أطفال']];
  const start=()=>{let score=0,lives=3,over=false,cur=null,curE='',used=[],streak=0,lock=false,gen=0,missed=[];let best=store.get('egbest',0),prevBest=0,lastLine='';prevBest=best;
    el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>نقاط <b class="gold big" id="sc">0</b></span><span>أرواح <b class="big" id="lv">❤️❤️❤️</b></span><span>الأفضل <b class="gold big" id="egb">${best}</b></span></div><div class="panel" style="text-align:center"><div id="em" style="font-size:64px;line-height:1.3"></div><div id="fb" style="min-height:26px;font-size:15px;margin-top:4px"></div></div><div id="op" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px"></div>`;
    const plAns=k=>k===0?'ولا إجابة':k===1?'إجابة واحدة':k===2?'إجابتين':(k<=10?k+' إجابات':k+' إجابة');
    const end=()=>{
      over=true;gen++;
      const rec=score>prevBest;
      if(rec){best=score;store.set('egbest',score)}
      const bestNow=rec?score:prevBest;
      const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
      const l1='عملت '+plAns(score)+' صح';
      const l2='أحسن نتيجة عندك: '+plAns(bestNow);
      const l3='راجع اللي غلطت فيه ('+plAns(missed.length)+')';
      lastLine='خمن من الإيموجي · '+title+' · '+l1;
      el.innerHTML=`<div class="panel" id="egCard" style="text-align:center;padding:12px 10px">
        <div class="big good" id="egT" style="font-size:17px">${title}</div>
        <div class="muted" id="egL" style="font-size:12.5px;margin-top:5px;line-height:1.75">${l1}<br>${l2}</div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn" id="egA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
          <button class="btn alt" id="egSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
        </div></div>`+
        (missed.length?`<div class="panel"><div style="font-size:13px;margin-bottom:6px">${l3}</div>`+
          missed.slice(0,6).map(m=>`<div class="row" style="justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px solid #ffffff14"><span style="font-size:26px;line-height:1.2">${m.e}</span><b class="gold" style="font-size:14px">${m.a}</b></div>`).join('')+`</div>`:'');
      $('#egA').onclick=start;
      const sg=$('#egSh');if(sg)sg.onclick=()=>shareResult('emojiguess',lastLine);
    };
    const next=()=>{if(used.length>=Q.length)used=[];let i;do{i=Math.floor(Math.random()*Q.length)}while(used.includes(i));used.push(i);cur=Q[i][1];
      curE=Q[i][0];
      const o=[cur];while(o.length<4){const a=Q[Math.floor(Math.random()*Q.length)][1];if(!o.includes(a))o.push(a)}o.sort(()=>Math.random()-.5);
      $('#em').textContent=Q[i][0];$('#fb').innerHTML='';$('#op').innerHTML=o.map(a=>`<button class="btn" data-a="${a}">${a}</button>`).join('');$('#op').querySelectorAll('button').forEach(b=>b.onclick=()=>pick(b.dataset.a))};
    const pick=a=>{if(over||lock)return;lock=true;const g=++gen;const ok=a===cur;
      const btns=[...$('#op').querySelectorAll('button')];
      btns.forEach(b=>{b.disabled=true;if(b.dataset.a===cur)b.style.cssText='background:#1b5e20;border-color:#66bb6a;color:#eaffea';else if(b.dataset.a===a)b.style.cssText='background:#5c1a1a;border-color:#ef5350;color:#ffe8e8'});
      if(ok){score++;streak++;$('#sc').textContent=score;{const eb=$('#egb');if(eb&&score>best)eb.textContent=score}beep(700,.05);
        $('#fb').innerHTML='<b class="good">✔ صح</b>'+(streak>1?'<span style="color:#ffd54a"> · 🔥 '+streak+' ورا بعض</span>':'');
      }else{streak=0;lives--;missed.push({e:curE,a:cur});$('#lv').textContent='❤️'.repeat(Math.max(0,lives));beep(150,.15);
        $('#fb').innerHTML='<b class="bad">✖ الإجابة الصح: '+cur+'</b>'};
      setTimeout(()=>{if(g!==gen)return;lock=false;if(lives<=0)end();else next()},ok?650:1200)};
    window.__eg=()=>({pick,cur:()=>cur,curE:()=>curE,score:()=>score,over:()=>over,n:Q.length,lock:()=>lock,fb:()=>$('#fb').textContent,lives:()=>lives,missed:()=>missed.slice(),opts:()=>[...$('#op').querySelectorAll('button')].map(b=>b.dataset.a),
      card:()=>!!$('#egCard'),cardText:()=>{const c=$('#egCard');return c?c.innerText:''},
      cardFirst:()=>{const c=$('#egCard');return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
      line:()=>lastLine,storedBest:()=>+(store.get('egbest',0)||0),
      finishNow:n=>{if(typeof n==='number')score=n;over=false;gen++;end();return true}});next()};
  start();
});
