/* ===== فوازير ===== */
add('riddles','فوازير','🧩','ألعاب معلومات','٨٠ فزورة بالعربي، اختار الإجابة الصح من ٤ اختيارات، ٣ أرواح و٣ تلميحات وسلسلة إجابات صح',el=>{
  const Q=[['له أسنان ولا يعض، إيه هو؟','المشط'],['كل ما تاخد منه يكبر، إيه هو؟','الحفرة'],['يمشي من غير رجلين ويبكي من غير عينين، إيه هو؟','السحاب'],['بيت مفيهوش أبواب ولا شبابيك، إيه هو؟','البيضة'],['يكتب ومبيقراش، إيه هو؟','القلم'],['ليه عين ومبيشوفش، إيه هو؟','الإبرة'],['كل ما يزيد ينقص، إيه هو؟','العمر'],['يطير من غير جناحات ويعدي من غير ما نحس، إيه هو؟','الوقت'],['مبيتشافش بس بيتسمع، إيه هو؟','الصوت'],['حاجة بتملكها بس الناس بتستخدمها أكتر منك، إيه هي؟','اسمك'],['كل ما يتبل بيجف، إيه هو؟','المنشفة'],['ليه رقبة ومعندوش راس، إيه هو؟','الزجاجة'],['أكبر منك بس ملوش وزن، إيه هو؟','ضلك'],['بيلف العالم وهو قاعد في مكانه، إيه هو؟','الطابع'],['كل ما يطول عمره يقصر، إيه هي؟','الشمعة'],['ليه عقربين ومبيلدغش، إيه هي؟','الساعة'],['بتقطعها وتبكي عليها، إيه هي؟','البصلة'],['لو نطقت اسمه اتكسر، إيه هو؟','الصمت'],['أخضر في الأرض وأسود عند البقال وأحمر في الكوباية، إيه هو؟','الشاي'],['بيقرصك ومبتشوفوش، إيه هو؟','البرد'],['بيتكلم كل اللغات من غير ما يتعلمها، إيه هو؟','الصدى'],['بينزل من فوق ومبيطلعش تاني من تحت، إيه هو؟','المطر'],['ليه ورق وهو مش شجرة، إيه هو؟','الكتاب'],['بتشوف فيها نفسك ومش بتقدر تلمسها، إيه هي؟','المرآة'],['بيخلي الباب يفتح من غير ما تزقه، إيه هو؟','المفتاح'],['بتطلع كل يوم ومحدش يقدر يبص لها، إيه هي؟','الشمس'],['بتشيل حاجة أكبر منها عشر مرات، إيه هي؟','النملة'],['بيبان كامل ليلة وبعدها ينقص شوية كل ليلة، إيه هو؟','القمر'],['بتطير وتشتغل وبتطلع حاجة حلوة، إيه هي؟','النحلة'],['ثابت في مكانه والريح بتلف حواليه، إيه هو؟','الجبل'],['فيه ميّة كتير ومحدش يقدر يشرب منها، إيه هو؟','البحر'],['واسعة وفيها رمل ومفيش فيها ميّة، إيه هي؟','الصحراء'],['بتدخلها جاهل وبتخرج منها فاهم، إيه هي؟','المدرسة'],['بتسأله فين بتوجع وبيكتبلك دوا، إيه هو؟','الطبيب'],['بتلبسها على عينك عشان تشوف أوضح، إيه هي؟','النظارة'],['بتمشي في الشارع طول اليوم ومبتتعبش، إيه هي؟','الجزمة'],['بتدق على المسمار ومحدش بيزعل منها، إيه هي؟','المطرقة'],['بيدخل في الخشب ومش بيفكر يرجع تاني، إيه هو؟','المسمار'],['بتدفّي وبتحرق في نفس الوقت، إيه هي؟','النار'],['ملهاش لون ولا طعم وبتشربها كل يوم، إيه هي؟','الميّة'],['مش بتشوفها بس بتحس بيها في كل حتة، إيه هي؟','الهوا'],['بياخدك كل ليلة وترجع تصحى تاني، إيه هو؟','النوم'],['بيحصل وانت نايم ومحدش بيشوفه معاك، إيه هو؟','الحلم'],['بيطلع وينزل ومبيتحركش من مكانه، إيه هو؟','المصعد'],['بتطلع عليه درجة درجة، إيه هو؟','السلم'],['ليه إيد وملهوش جسم، إيه هو؟','الباب'],['بيشيلك وانت قاعد ومبيشتكيش، إيه هو؟','الكرسي'],['بيحضنك كل ليلة ومبيطلبش حاجة، إيه هو؟','السرير'],['بتحط راسك عليها عشان تنام مرتاح، إيه هي؟','المخدة'],['بتقطع الأكل ومبتتعبش، إيه هي؟','السكين'],['بتدخل بقها في الأكل ومحدش بيزعل، إيه هي؟','الملعقة'],['بتدينا بيض كل يوم ومش بتخبزه، إيه هي؟','الفرخة'],['بتدينا لبن ومش بتشتريه، إيه هي؟','البقرة'],['حلو وبتبقى النحلة هي اللي تعبت فيه، إيه هو؟','العسل'],['بيتحرق عشان يطلع ونوكّله كل يوم، إيه هو؟','الخبز'],['بتدينا فاكهة وضل ومبتطلبش حاجة، إيه هي؟','الشجرة'],['جميلة وريحتها حلوة وفيها شوك، إيه هي؟','الوردة'],['بتدفّيك في الشتا وبتحتاجها كل ليلة، إيه هي؟','البطانية'],['بيمشي على قضبان ومبيطلعش عن طريقه، إيه هو؟','القطار'],['بيجري طول اليوم ومحدش يقدر يوقفه، إيه هو؟','النهر'],['عنده وشين ومفيش له راس، إيه هو؟','العملة'],['بيدخل المية وما بيتبلش، إيه هو؟','الضوء'],['له راس ومفيش له عينين، إيه هو؟','الدبوس'],['بيتكلم من غير فم، إيه هو؟','التليفون'],['بيتحرك حوالين نفسه ومش بيتحرك من مكانه، إيه هو؟','المروحة'],['بيقفل من غير إيد، إيه هو؟','القفل'],['بيطلع في السما من غير جناحين، إيه هو؟','الدخان'],['بيتضرب ومش بيتألم، إيه هو؟','الطبلة'],['بيشيل الأكل ومش بيأكل، إيه هي؟','الشوكة'],['بتتنفس من غير مناخير، إيه هي؟','السمكة'],['بتنور من غير شمعة، إيه هي؟','النجمة'],['عنده أوراق ومش شجرة، إيه هو؟','الجورنال'],['بيتحط في الشاي ومش سكر، إيه هو؟','النعناع'],['بيشتغل وإنت نايم، إيه هو؟','القلب'],['بتتفتح وبتتقفل ومش باب، إيه هي؟','العين'],['بيمشي العربية ومش سواق، إيه هو؟','البنزين'],['بيتحط على الجرح وبيشفي، إيه هو؟','المرهم'],['بتتحط في الودن وبتسمعك، إيه هي؟','السماعة'],['بينور في الضلمة ومش كهربا، إيه هو؟','الفانوس'],['بتطير في السما وبتشيل ناس، إيه هي؟','الطيارة']];
  const start=()=>{
    const plR=n=>n===0?'ولا فزورة':n===1?'فزورة واحدة':n===2?'فزورتين':(n<=10?n+' فزورات':n+' فزورة');
    const plA=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
    let score=0,lives=3,over=false,cur='',opts=[],used=[],streak=0,longest=0,hints=3,hintUsed=false,rounds=0,hits=0,pend=0,busy=false,cardUp=false;
    let best=store.get('rdbest',0),bestK=store.get('rdstreak',0),bacc=store.get('rdacc',0);
    el.innerHTML='<div id="rdBody">'+`<div class="panel row" style="justify-content:space-around;gap:6px;padding:8px 10px"><span>نقاط <b class="gold" id="rdS">0</b></span><span>سلسلة <b id="rdK">0</b></span><span>الأفضل <b class="gold" id="rdB">${best}</b></span></div><div class="panel" style="text-align:center;padding:7px 10px"><div id="rdL" style="font-size:15px;letter-spacing:2px">❤️❤️❤️</div><div class="muted" id="rdSub" style="font-size:11.5px;margin-top:2px">بنك ${Q.length} فزورة · أطول سلسلة ${bestK} · أحسن دقة ${bacc}٪</div></div><div class="panel" style="text-align:center"><div id="qq" class="big" style="font-size:21px;line-height:1.6"></div><div id="rdAns" style="display:none;margin-top:8px;font-size:16px;font-weight:700;color:#9ff5b4;border:2px solid #2ecc71;background:rgba(46,204,113,.14);border-radius:14px;padding:7px 10px"></div></div><div id="rdO" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px"></div><p class="muted" id="rdMg" style="text-align:center;min-height:20px;margin:6px 0 0"></p><div class="row" style="gap:8px;justify-content:center"><button class="btn alt" id="rdH" style="font-size:15px">تلميح (3)</button><button class="btn alt" id="rdNext" style="font-size:15px;display:none">التالي</button></div></div>`;
    const paint=()=>{
      const s=$('#rdS');if(s)s.textContent=String(score);
      const k=$('#rdK');if(k)k.textContent=String(streak);
      const b=$('#rdB');if(b)b.textContent=String(Math.max(best,score));
      const l=$('#rdL');if(l)l.textContent='❤️'.repeat(Math.max(0,lives))+'🖤'.repeat(Math.max(0,3-lives));
      const sub=$('#rdSub');if(sub)sub.textContent='بنك '+Q.length+' فزورة · أطول سلسلة '+Math.max(bestK,streak)+' · أحسن دقة '+Math.max(bacc,rounds?Math.round(hits*100/rounds):0)+'٪';
      const h=$('#rdH');if(h){h.textContent='تلميح ('+hints+')';h.disabled=over||hintUsed||hints<=0}
    };
    const showCard=()=>{
      if($('#rdC'))return;
      cardUp=true;
      const acc=rounds?Math.round(hits*100/rounds):0;
      const rec=score>best;
      const bd=$('#rdBody');if(bd)bd.style.display='none';
      el.insertAdjacentHTML('afterbegin',`<div class="panel" id="rdC" style="text-align:center;border:1px solid ${rec?'#4dff8766':'#ffffff22'}"><div class="big ${rec?'good':''}">${rec?'رقم قياسي جديد!':'خلصت الجولة'}</div><div>جبت ${plR(score)} صح</div><div class="muted" style="font-size:13px;line-height:1.85">دقة ${acc}٪<br>أطول سلسلة في الجولة: ${plA(longest)}<br>أحسن نتيجة عندك: ${plR(Math.max(best,score))}<br>أحسن دقة عندك: ${Math.max(bacc,acc)}٪</div><div class="row" style="margin-top:9px"><button class="btn sm" id="rdA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button><button class="btn sm" id="rdSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div></div>`);
      const nw=$('#rdA');if(nw)nw.onclick=start;
      const sh=$('#rdSh');if(sh)sh.onclick=()=>shareResult('riddles','جاوبت '+plR(score)+' صح في «فوازير» على الفحل جيمنج');
    };
    const endRun=()=>{
      over=true;busy=false;
      if(score>best)store.set('rdbest',score);
      const acc=rounds?Math.round(hits*100/rounds):0;
      if(acc>bacc){bacc=acc;store.set('rdacc',acc)}
      paint();showCard();
    };
    const next=()=>{
      if(over)return;
      pend=0;busy=false;hintUsed=false;
      const nx=$('#rdNext');if(nx)nx.style.display='none';
      if(used.length>=Q.length)used=[];
      let i;do{i=Math.floor(Math.random()*Q.length)}while(used.includes(i));
      used.push(i);cur=Q[i][1];
      const o=[cur];while(o.length<4){const a=Q[Math.floor(Math.random()*Q.length)][1];if(!o.includes(a))o.push(a)}
      o.sort(()=>Math.random()-.5);opts=o;
      const qq=$('#qq');if(qq)qq.textContent=Q[i][0];
      const al=$('#rdAns');if(al){al.style.display='none';al.textContent=''}
      const mg=$('#rdMg');if(mg)mg.textContent='';
      const op=$('#rdO');
      if(op){op.innerHTML=o.map(a=>`<button class="btn" data-a="${a}" style="font-size:19px;padding:14px 6px">${a}</button>`).join('');
        op.querySelectorAll('button').forEach(b=>b.onclick=()=>pick(b.dataset.a));}
      paint();
    };
    const green=b=>{b.style.background='linear-gradient(180deg,#2ecc71,#1b8f4a)';b.style.border='2px solid #2ecc71';b.style.color='#04170c';b.style.boxShadow='0 4px 0 #0f5c2f'};
    const red=b=>{b.style.background='linear-gradient(180deg,#e74c3c,#8e1b12)';b.style.border='2px solid #e74c3c';b.style.color='#fff';b.style.boxShadow='0 4px 0 #5c0d08'};
    const pick=a=>{
      if(over||busy)return;
      const btns=[...el.querySelectorAll('#rdO button')];
      if(!btns.length||btns.every(b=>b.disabled))return;
      btns.forEach(b=>{b.disabled=true});
      rounds++;
      if(a===cur){
        hits++;score++;streak++;if(streak>longest)longest=streak;busy=true;
        if(streak>bestK){bestK=streak;store.set('rdstreak',streak)}
        btns.forEach(b=>{if(b.dataset.a===cur)green(b)});
        beep(700,.05);
        const mg=$('#rdMg');if(mg)mg.textContent=streak>=3?'صح! سلسلة '+streak+' 🔥':'صح! 👏';
        paint();
        pend=1;later(650,()=>{if(pend){pend=0;if(!over)next()}});
        return;
      }
      lives--;streak=0;
      btns.forEach(b=>{if(b.dataset.a===cur)green(b);else if(b.dataset.a===a)red(b)});
      const al=$('#rdAns');if(al){al.textContent='الإجابة الصح: '+cur;al.style.display='block'}
      const mg=$('#rdMg');if(mg)mg.textContent='غلط — الإجابة الصح بانت فوق في المربع الأخضر';
      beep(150,.15);
      if(lives<=0){endRun();return}
      const nx=$('#rdNext');if(nx)nx.style.display='inline-block';
      busy=false;paint();
    };
    const adv=()=>{const nx=$('#rdNext');if(nx)nx.style.display='none';pend=0;busy=false;if(!over)next()};
    const hint=()=>{
      if(over||hintUsed||hints<=0)return false;
      const btns=[...el.querySelectorAll('#rdO button')].filter(b=>!b.disabled&&b.dataset.a!==cur);
      if(btns.length<2)return false;
      btns.sort(()=>Math.random()-.5).slice(0,2).forEach(b=>{b.disabled=true;b.style.opacity='.28';b.style.textDecoration='line-through'});
      hints--;hintUsed=true;beep(420,.06);paint();
      return true;
    };
    const hb=$('#rdH');if(hb)hb.onclick=hint;
    const nb=$('#rdNext');if(nb)nb.onclick=adv;
    window.__rdz={st:()=>({score,lives,streak,hints,over,cur,opts:opts.slice(),rounds,hits,best,bestK,card:!!$('#rdC'),share:!!$('#rdSh'),msg:(function(){const m=$('#rdMg');return m?m.textContent:''})()}),
      pick,next:adv,adv,hold:()=>{pend=0},reset:start,hint,
      msg:()=>{const m=$('#rdMg');return m?m.textContent:''},
      ansLine:()=>{const a=$('#rdAns');return a?a.textContent:''},
      card:()=>!!$('#rdC'),
      cardText:()=>{const c=$('#rdC');return c?c.innerText:''},
      cardFirst:()=>{const c=$('#rdC');return !!c&&el.firstElementChild===c},
      bodyDisp:()=>{const b=$('#rdBody');return b?b.style.display:''},
      endNow:(o)=>{if(o){if(typeof o.score==='number')score=o.score;if(typeof o.hits==='number')hits=o.hits;if(typeof o.rounds==='number')rounds=o.rounds;if(typeof o.streak==='number')streak=o.streak;if(typeof o.longest==='number')longest=o.longest}if(!over)endRun();return true}};
    next();
  };
  start();
});
