/* ===== ألعاب جماعية جديدة: محرك مشترك (تسليم الموبايل + تايمر + نقاط) ===== */
const GRP_CATS=['حاجات في المطبخ','ماركات عربيات','أسماء أولاد بحرف الميم','حاجات بتلبسها','أكلات مصرية','أماكن في القاهرة','حيوانات بتطير','حاجات لونها أحمر','أفلام عربية','حاجات في الشنطة','مشروبات','لاعبين كورة','حاجات في الحمام','أدوات مدرسية','حاجات بتتمنى تشتريها','أسماء بلاد','حاجات بتخاف منها','أكلات بحرف الباء','حاجات بتشوفها في الشارع','أسماء بنات بحرف السين','حاجات فيها زراير','مهن','حاجات في التلاجة','ألعاب بتلعبها في الموبايل'];
const GRP_ITEMS=['تفاحة','كرسي','قمر','باب','مفتاح','ساعة','عربية','مدرسة','نهر','كتاب','قلم','شمس','بحر','جبل','قطة','كلب','تليفون','شباك','سجادة','مروحة','مراية','كوباية','طبق','سكينة','شمعة','نجمة','سحابة','مطر','شجرة','وردة','عصفور','سمكة','حلويات','بسكويت','ليمون','فراولة','جزمة','طاقية','شنطة','محفظة'];

const grpBoard=(ps,sc)=>`<div class="panel row" style="justify-content:space-around;flex-wrap:wrap;gap:4px 10px;font-size:13px;padding:8px 6px">${ps.map((p,i)=>`<span style="white-space:nowrap">${esc(p)} <b class="gold" style="font-size:17px">${sc[i]}</b></span>`).join('')}</div>`;
const grpEnd=(ps,sc,title)=>`<div class="panel" style="text-align:center"><div class="big gold">${title||'خلصت اللعبة'}</div><div class="muted" style="margin:6px 0">النتايج</div><div style="display:flex;flex-direction:column;gap:6px">${ps.map((p,i)=>`<div class="row" style="justify-content:space-between;margin:0"><span>${esc(p)}</span><b class="gold">${sc[i]} نقطة</b></div>`).join('')}</div></div>`;

/* ---------- ١) سلسلة الذاكرة: شوف الحاجات بالترتيب وافتَكرها ---------- */
add('grpchain','سلسلة الذاكرة','', 'ألعاب جماعية','اللعبة بتوريك حاجات واحد ورا التاني، ولازم تفتكرها بنفس الترتيب — كل مرة تنجح السلسلة بتطول',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  let turn=0,len=3;
  const next=()=>{
    if(turn>=ps.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الجولة');return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">دور</div><div class="big gold">${esc(ps[turn])}</div><div class="muted">السلسلة فيها ${arNum(len)} حاجات</div></div><div class="row"><button class="btn" id="cshow" style="flex:1">وريني السلسلة</button></div>`;
    $('#cshow').onclick=()=>play();
  };
  const play=()=>{
    const seq=shuffle(GRP_ITEMS.slice()).slice(0,len);
    let i=0;
    const step=()=>{
      if(i>=seq.length){
        el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big">قول السلسلة بصوت عالي</div><div class="muted">بالترتيب اللي شفته</div></div><div class="row"><button class="btn" id="cok" style="flex:1">قالها صح</button><button class="btn alt" id="cno" style="flex:1">غلط</button></div>`;
        $('#cok').onclick=()=>{sc[turn]++;len++;play()};
        $('#cno').onclick=()=>{turn++;len=3;next()};
        return;
      }
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center;padding:26px 10px"><div class="huge gold">${esc(seq[i])}</div><div class="muted">${arNum(i+1)} من ${arNum(seq.length)}</div></div>`;
      i++;
      later(1100,step);
    };
    step();
  };
  window.__gchain=()=>({turn,len,sc:sc.slice(),ps:ps.slice(),next,play,el});
  next();
}));

/* ---------- ٢) تحدي ٣٠ ثانية: فئة وتايمر، اللي يجيب أكتر ياخد النقطة ---------- */
add('grpspeed','تحدي ٣٠ ثانية','', 'ألعاب جماعية','اللعبة بتقول فئة، وعندكم ٣٠ ثانية تقولوا حاجات منها — بعدين دوس على اللي جاب أكتر',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const cats=shuffle(GRP_CATS.slice());
  let round=0,stop=null;
  const go=()=>{
    if(round>=cats.length||round>=5){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت اللعبة')+`<div class="row"><button class="btn" id="sagain" style="flex:1">جولة تانية</button></div>`;$('#sagain').onclick=()=>{round=0;ps.forEach((p,i)=>sc[i]=0);go()};return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">فئة ${arNum(round+1)}</div><div class="big gold" style="line-height:1.5">${esc(cats[round])}</div><div class="huge" id="sleft">30</div><div class="muted">ثانية</div></div><div class="row"><button class="btn" id="sgo" style="flex:1">ابدأ التايمر</button></div>`;
    $('#sgo').onclick=()=>{
      let left=30;
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">${esc(cats[round])}</div><div class="huge gold" id="sleft" style="cursor:pointer">30</div><div class="muted">ثانية — دوس على الرقم لما تخلصوا</div></div>`;
      stop=countdown(30,t=>{const a=$('#sleft');if(a)a.textContent=String(t)},()=>done());
      $('#sleft').onclick=()=>{stop&&stop();done()};
    };
  };
  const done=()=>{
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big">مين جاب أكتر؟</div><div class="muted">${esc(cats[round])}</div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">${esc(p)}</button>`).join('')}</div>`;
    $$('.opt',el).forEach(b=>b.onclick=()=>{sc[+b.dataset.i]++;round++;go()});
  };
  window.__gspeed=()=>({round,sc:sc.slice(),ps:ps.slice(),cats:cats.slice(),go,done,el});
  go();
}));

/* ---------- ٣) حقيقتين وكذبة ---------- */
add('grp2t','حقيقتين وكذبة','', 'ألعاب جماعية','كل لاعب يكتب حقيقتين وكذبة واحدة، والباقي يخمنوا الكذبة — اللي يخمن صح بيكسب نقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  let turn=0;
  const write=()=>{
    if(turn>=ps.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت اللعبة');return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">مرّر الموبايل لـ</div><div class="big gold">${esc(ps[turn])}</div><div class="muted">اكتب حقيقتين وكذبة واحدة</div></div>
      <div class="panel"><input class="search" id="t1" placeholder="أول حقيقة" style="margin:6px 0"><input class="search" id="t2" placeholder="تاني حقيقة" style="margin:6px 0"><input class="search" id="t3" placeholder="الكذبة" style="margin:6px 0"></div>
      <div class="row"><button class="btn" id="tsave" style="flex:1">يلا نخلي الباقي يخمنوا</button></div>`;
    $('#tsave').onclick=()=>{
      const a=$('#t1').value.trim(),b=$('#t2').value.trim(),c=$('#t3').value.trim();
      if(!a||!b||!c){const w=$('#tsave');w.textContent='اكتب التلاتة الأول';return}
      vote(shuffle([{t:a,lie:false},{t:b,lie:false},{t:c,lie:true}]));
    };
  };
  const vote=items=>{
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big">${esc(ps[turn])} قال ٣ حاجات</div><div class="muted">إيه الكذبة؟</div></div><div class="opts">${items.map((it,k)=>`<button class="opt" data-i="${k}">${esc(it.t)}</button>`).join('')}</div>`;
    $$('.opt',el).forEach(b=>b.onclick=()=>{
      const picked=items[+b.dataset.i];
      if(picked.lie)sc[turn]+=2;
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big ${picked.lie?'gold':'bad'}">${picked.lie?'صح! الكذبة كانت: '+esc(picked.t):'لأ دي حقيقة — الكذبة كانت: '+esc(items.find(x=>x.lie).t)}</div></div><div class="row"><button class="btn" id="tnext" style="flex:1">اللي بعده</button></div>`;
      $('#tnext').onclick=()=>{turn++;write()};
    });
  };
  window.__g2t=()=>({turn,sc:sc.slice(),ps:ps.slice(),write,el});
  write();
}));

/* ---------- ٤) الأغلبية ---------- */
const GRP_MAJ=[['قهوة ولا شاي؟','قهوة','شاي'],['بحر ولا جبل؟','بحر','جبل'],['فطار ولا عشا؟','فطار','عشا'],['مدينة ولا ريف؟','مدينة','ريف'],['فيلم ولا مسلسل؟','فيلم','مسلسل'],['مقلي ولا مشوي؟','مقلي','مشوي']];
add('grpmaj','الأغلبية','', 'ألعاب جماعية','سؤال باختيارين، وكل واحد يصوّت في السر — اللي مع الأغلبية بياخد نقطة',el=>needPlayers(3,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const qs=shuffle(GRP_MAJ.slice()).slice(0,4);
  let qi=0,pi=0,votes=[];
  const ask=()=>{
    if(qi>=qs.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الأسئلة');return}
    if(pi>=ps.length){
      const a=votes.filter(v=>v===0).length,b=votes.length-a;
      const win=a>b?0:b>a?1:-1;
      if(win>=0)ps.forEach((p,i)=>{if(votes[i]===win)sc[i]++});
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big">${esc(qs[qi][0])}</div><div class="big gold" style="margin-top:8px">${win<0?'تعادل — محدش خد نقطة':'الأغلبية: '+esc(qs[qi][win+1])}</div><div class="muted">${a} × ${esc(qs[qi][1])} · ${b} × ${esc(qs[qi][2])}</div></div><div class="row"><button class="btn" id="mjnext" style="flex:1">السؤال اللي بعده</button></div>`;
      $('#mjnext').onclick=()=>{qi++;pi=0;votes=[];ask()};
      return;
    }
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">مرّر الموبايل لـ</div><div class="big gold">${esc(ps[pi])}</div><div class="muted" style="margin-top:6px">${esc(qs[qi][0])}</div></div><div class="opts"><button class="opt" data-v="0">${esc(qs[qi][1])}</button><button class="opt" data-v="1">${esc(qs[qi][2])}</button></div>`;
    $$('.opt',el).forEach(b=>b.onclick=()=>{votes.push(+b.dataset.v);pi++;ask()});
  };
  window.__gmaj=()=>({qi,pi,votes:votes.slice(),sc:sc.slice(),ps:ps.slice(),ask,el});
  ask();
}));

/* ---------- ٥) كمّل الجملة ---------- */
const GRP_FILL=['أول حاجة بعملها الصبح…','أكتر حاجة بتخوفني…','لو كسبت مليون جنيه هعمل…','أغرب حاجة حصلتلي…','أكتر أكل بحبه…','لو بقيت رئيس البلد…'];
add('grpfill','كمّل الجملة','', 'ألعاب جماعية','اللعبة بتدي أول جملة، وكل واحد يكتب تكملة — وبعدين كلكم تصوّتوا على الأحلى',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const qs=shuffle(GRP_FILL.slice()).slice(0,3);
  let qi=0,pi=0,texts=[];
  const ask=()=>{
    if(qi>=qs.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت اللعبة');return}
    if(pi>=ps.length){return vote()}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">مرّر الموبايل لـ</div><div class="big gold">${esc(ps[pi])}</div><div class="big" style="margin-top:8px;line-height:1.5">${esc(qs[qi])}</div></div><div class="panel"><input class="search" id="fin" placeholder="اكتب التكملة" style="margin:6px 0"></div><div class="row"><button class="btn" id="fok" style="flex:1">تمام</button></div>`;
    $('#fok').onclick=()=>{const v=$('#fin').value.trim();if(!v){$('#fok').textContent='اكتب حاجة';return}texts.push(v);pi++;ask()};
  };
  const vote=()=>{
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big">${esc(qs[qi])}</div><div class="muted">أحلى تكملة؟</div></div><div class="opts">${texts.map((t,i)=>`<button class="opt" data-i="${i}">${esc(t)}</button>`).join('')}</div>`;
    $$('.opt',el).forEach(b=>b.onclick=()=>{sc[+b.dataset.i]+=2;qi++;pi=0;texts=[];ask()});
  };
  window.__gfill=()=>({qi,pi,texts:texts.slice(),sc:sc.slice(),ps:ps.slice(),ask,vote,el});
  ask();
}));

/* ---------- ٦) الحساب السريع ---------- */
add('grpmath','الحساب السريع','', 'ألعاب جماعية','مسألة حساب بسيطة و١٢ ثانية — كل واحد بياخد دوره، واللي يجاوب صح بياخد نقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  let turn=0,qs=0,stop=null;
  const mk=()=>{const a=2+Math.floor(Math.random()*12),b=2+Math.floor(Math.random()*12),op=Math.random()<.5?'+':'×';return{txt:a+' '+op+' '+b}};
  const next=()=>{
    if(qs>=6){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الأسئلة');return}
    const q=mk();
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">دور</div><div class="big gold">${esc(ps[turn])}</div><div class="huge" style="margin:10px 0">${esc(q.txt)}</div><div class="muted">الوقت: <b id="mleft">12</b> ثانية</div></div><div class="row"><button class="btn" id="mok" style="flex:1">جاوب صح</button><button class="btn alt" id="mno" style="flex:1">غلط</button></div>`;
    const done=ok=>{if(stop){stop();stop=null}if(ok)sc[turn]++;qs++;turn=(turn+1)%ps.length;next()};
    stop=countdown(12,t=>{const a=$('#mleft');if(a)a.textContent=String(t)},()=>{stop=null;done(false)});
    $('#mok').onclick=()=>done(true);
    $('#mno').onclick=()=>done(false);
    window.__gmathDone=done;
  };
  window.__gmath=()=>({turn,qs,sc:sc.slice(),ps:ps.slice(),next,el});
  next();
}));

/* ---------- ٧) تحدي الحروف ---------- */
add('grpletter','تحدي الحروف','', 'ألعاب جماعية','حرف و٢٠ ثانية — كل واحد يقول كلمة بتبدأ بالحرف، وبعدين علّم على اللي عرف',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const letters=shuffle('أبتثجحخدذرزسشصضطظعغفقكلمنهوي'.split('')).slice(0,4);
  let li=0,stop=null,picked=ps.map(()=>false);
  const go=()=>{
    if(li>=letters.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الحروف');return}
    picked=ps.map(()=>false);
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">حرف</div><div class="huge gold">${esc(letters[li])}</div><div class="muted">الوقت: <b id="lleft">20</b> ثانية</div></div><div class="row"><button class="btn" id="lgo" style="flex:1">ابدأ</button></div>`;
    $('#lgo').onclick=()=>{
      stop=countdown(20,t=>{const a=$('#lleft');if(a)a.textContent=String(t)},()=>{stop=null;pick()});
      $('#lleft').onclick=()=>{if(stop){stop();stop=null}pick()};
    };
  };
  const pick=()=>{
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big">مين قال كلمة بحرف «${esc(letters[li])}»؟</div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">${esc(p)}</button>`).join('')}</div><div class="row"><button class="btn" id="ldone" style="flex:1">خلصنا الحرف ده</button></div>`;
    $$('.opt',el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;picked[i]=!picked[i];if(picked[i])sc[i]++;else sc[i]--;b.style.opacity=picked[i]?1:.5;b.style.borderColor=picked[i]?'#ffd54a':'#ffffff22'});
    $('#ldone').onclick=()=>{li++;go()};
  };
  window.__gletter=()=>({li,letters:letters.slice(),sc:sc.slice(),ps:ps.slice(),go,pick,el});
  go();
}));

/* ---------- ٨) تخمين الرقم ---------- */
add('grpguess','تخمين الرقم','', 'ألعاب جماعية','اللعبة بتختار رقم من ١ لـ١٠٠، وكل واحد يخمن بالدور — اللي يوصله بياخد نقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  let turn=0,secret=0,tries=0;
  const newNum=()=>{secret=1+Math.floor(Math.random()*100);tries=0};
  const go=()=>{
    if(tries>=12){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الجولة');return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">دور</div><div class="big gold">${esc(ps[turn])}</div><div class="muted">خمّن رقم من ١ لـ١٠٠</div></div><div class="panel"><input class="search" id="gn" type="number" inputmode="numeric" placeholder="رقم" style="margin:6px 0"></div><div class="row"><button class="btn" id="ggo" style="flex:1">خمّن</button></div><div class="panel" id="gmsg" style="text-align:center;min-height:22px"></div>`;
    $('#ggo').onclick=()=>{
      const v=parseInt($('#gn').value,10);
      if(!(v>=1&&v<=100)){$('#gmsg').textContent='اكتب رقم من ١ لـ١٠٠';return}
      tries++;
      if(v===secret){sc[turn]++;$('#gmsg').innerHTML='<b class="gold">صح! الرقم كان '+secret+'</b>';newNum();later(900,go);return}
      $('#gmsg').textContent=v<secret?'الرقم أكبر من كده':'الرقم أصغر من كده';
      turn=(turn+1)%ps.length;later(700,go);
    };
  };
  window.__gguess=()=>({turn,tries,secret,sc:sc.slice(),ps:ps.slice(),go,newNum,el});
  newNum();go();
}));

/* ---------- ٩) تخمين الوقت ---------- */
add('grptime','تخمين الوقت','', 'ألعاب جماعية','من غير ما تبص على الساعة: دوس ابدأ، واستنى لحد ما تحس إن ١٠ ثواني عدّوا، وبعدين دوس أوقف — الأقرب يكسب',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  let turn=0,round=0,startAt=0,results=[];
  const next=()=>{
    if(round>=2){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الجولة');return}
    if(turn>=ps.length){
      const best=results.reduce((a,b)=>Math.abs(b.ms-10000)<Math.abs(a.ms-10000)?b:a);
      const tie=results.filter(r=>Math.abs(r.ms-10000)===Math.abs(best.ms-10000));
      tie.forEach(r=>sc[r.i]++);
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big gold">${tie.map(r=>esc(ps[r.i])).join(' و ')} أقرب للعشرة</div><div class="muted" style="margin-top:6px">${results.map(r=>esc(ps[r.i])+': '+(r.ms/1000).toFixed(1)+'ث').join(' · ')}</div></div><div class="row"><button class="btn" id="tnext" style="flex:1">${round<1?'جولة تانية':'النتايج'}</button></div>`;
      $('#tnext').onclick=()=>{round++;turn=0;results=[];next()};
      return;
    }
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">مرّر الموبايل لـ</div><div class="big gold">${esc(ps[turn])}</div><div class="muted">دوس ابدأ وسيب الموبايل في إيدك</div></div><div class="row"><button class="btn" id="tgo" style="flex:1">ابدأ</button></div>`;
    $('#tgo').onclick=()=>{
      startAt=Date.now();
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big">استنى ١٠ ثواني في دماغك</div><div class="muted">متبصش على أي ساعة</div></div><div class="row"><button class="btn alt" id="tstop" style="flex:1;font-size:22px;padding:26px">أوقف</button></div>`;
      $('#tstop').onclick=()=>{
        const ms=Date.now()-startAt;
        results.push({i:turn,ms});
        el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big">${esc(ps[turn])}: ${(ms/1000).toFixed(1)} ثانية</div><div class="muted">${Math.abs(ms-10000)<800?'قريب جدًا':'الهدف ١٠ ثواني'}</div></div><div class="row"><button class="btn" id="tnext2" style="flex:1">اللي بعده</button></div>`;
        $('#tnext2').onclick=()=>{turn++;next()};
      };
    };
  };
  window.__gtime=()=>({turn,round,results:results.slice(),sc:sc.slice(),ps:ps.slice(),next,el});
  next();
}));

/* ---------- ١٠) الترتيب الصح ---------- */
const GRP_RANK=[
 {q:'رتبهم من الأقدم للأحدث',items:['التليفون الأرضي','الموبايل','الإنترنت','الذكاء الاصطناعي']},
 {q:'رتبهم من الأرخص للأغلى',items:['كوباية شاي','ساندوتش','تيشيرت','موبايل جديد']},
 {q:'رتبهم من الأسهل للأصعب',items:['أكل','نوم','مذاكرة','رياضة']},
 {q:'رتبهم من الأصغر للأكبر',items:['نملة','قطة','إنسان','فيل']}
];
add('grprank','الترتيب الصح','', 'ألعاب جماعية','كل واحد يرتّب ٤ حاجات بنفسه، وبعدين نشوف مين ترتيبه زي أغلبية اللاعبين',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const rounds=shuffle(GRP_RANK.slice()).slice(0,2);
  let ri=0,pi=0,orders=[];
  const ask=()=>{
    if(ri>=rounds.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت اللعبة');return}
    if(pi>=ps.length){
      const key=o=>o.join('|');
      const cnt={};orders.forEach(o=>{cnt[key(o)]=(cnt[key(o)]||0)+1});
      const bestKey=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];
      orders.forEach((o,i)=>{if(key(o)===bestKey)sc[i]++});
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big">${esc(rounds[ri].q)}</div><div class="muted" style="margin-top:6px">أغلبية اللاعبين رتبوها: ${bestKey.split('|').map(esc).join(' ← ')}</div></div><div class="row"><button class="btn" id="rknext" style="flex:1">السؤال اللي بعده</button></div>`;
      $('#rknext').onclick=()=>{ri++;pi=0;orders=[];ask()};
      return;
    }
    const items=shuffle(rounds[ri].items.slice());
    let picked=[];
    const draw=()=>{
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">مرّر الموبايل لـ</div><div class="big gold">${esc(ps[pi])}</div><div class="muted">${esc(rounds[ri].q)}</div></div><div class="opts">${items.map((it,k)=>`<button class="opt" data-i="${k}" ${picked.includes(it)?'style="opacity:.35"':''}>${picked.indexOf(it)>=0?(picked.indexOf(it)+1)+'. ':''}${esc(it)}</button>`).join('')}</div>`;
      $$('.opt',el).forEach(b=>b.onclick=()=>{
        const it=items[+b.dataset.i];
        if(picked.includes(it))return;
        picked.push(it);
        if(picked.length===items.length){orders.push(picked.slice());pi++;ask()}else draw();
      });
    };
    draw();
  };
  window.__grank=()=>({ri,pi,orders:orders.map(o=>o.slice()),sc:sc.slice(),ps:ps.slice(),ask,el});
  ask();
}));

/* ---------- ١١) الكلمة المقلوبة ---------- */
const GRP_WORDS2=['مدرسة','شباك','مفتاح','برتقال','سكر','كرسي','حاسوب','مطبخ','شمس','قمر','كتاب','قلم','ملعب','سيارة','تليفون','بحر','جبل','مظلة','ساعة','وردة'];
add('grprev','الكلمة المقلوبة','', 'ألعاب جماعية','اللعبة بتكتب الكلمة بالعكس، واللي يعرفها الأول ياخد نقطة — ٢٠ ثانية',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const words=shuffle(GRP_WORDS2.slice()).slice(0,4);
  let wi=0,stop=null;
  const go=()=>{
    if(wi>=words.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الكلمات');return}
    const rev=words[wi].split('').reverse().join('');
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">اقرا الكلمة صح</div><div class="huge gold" id="rv">${esc(rev)}</div><div class="muted">الوقت: <b id="rleft">20</b> ثانية</div></div><div class="row"><button class="btn" id="rgo" style="flex:1">ابدأ</button></div>`;
    $('#rgo').onclick=()=>{
      stop=countdown(20,t=>{const a=$('#rleft');if(a)a.textContent=String(t)},()=>{stop=null;pick()});
      $('#rleft').onclick=()=>{if(stop){stop();stop=null}pick()};
    };
  };
  const pick=()=>{
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big">مين عرفها الأول؟</div><div class="muted">الكلمة: ${esc(words[wi])}</div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">${esc(p)}</button>`).join('')}</div><div class="row"><button class="btn" id="rdone" style="flex:1">محدش عرف</button></div>`;
    $$('.opt',el).forEach(b=>b.onclick=()=>{sc[+b.dataset.i]++;wi++;go()});
    $('#rdone').onclick=()=>{wi++;go()};
  };
  window.__grev=()=>({wi,words:words.slice(),sc:sc.slice(),ps:ps.slice(),go,pick,el});
  go();
}));

/* ---------- ١٢) الأغنية ---------- */
const GRP_SONG=['حاجة فيها كلمة «قلب»','أغنية فيها اسم بلد','أغنية فيها كلمة «ليل»','أغنية عن الأم','أغنية فيها كلمة «شارع»','أغنية عن البحر','أغنية فيها كلمة «حبيب»','أغنية عن الصيف'];
add('grpsong','الأغنية','', 'ألعاب جماعية','اللعبة بتقول موضوع، وكل واحد لازم يغني سطر فيه — علّم على اللي غنّى، ٣٠ ثانية',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const topics=shuffle(GRP_SONG.slice()).slice(0,3);
  let ti=0,stop=null;
  const go=()=>{
    if(ti>=topics.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الجولة');return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">الموضوع</div><div class="big gold">${esc(topics[ti])}</div><div class="muted">الوقت: <b id="sgleft">30</b> ثانية</div></div><div class="row"><button class="btn" id="sggo" style="flex:1">ابدأ الغنا</button></div>`;
    $('#sggo').onclick=()=>{
      stop=countdown(30,t=>{const a=$('#sgleft');if(a)a.textContent=String(t)},()=>{stop=null;pick()});
      $('#sgleft').onclick=()=>{if(stop){stop();stop=null}pick()};
    };
  };
  const pick=()=>{
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big">مين غنّى؟</div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">${esc(p)}</button>`).join('')}</div><div class="row"><button class="btn" id="sgdone" style="flex:1">الموضوع اللي بعده</button></div>`;
    $$('.opt',el).forEach(b=>b.onclick=()=>{sc[+b.dataset.i]++;b.style.opacity=.5;b.disabled=true});
    $('#sgdone').onclick=()=>{ti++;go()};
  };
  window.__gsong=()=>({ti,topics:topics.slice(),sc:sc.slice(),ps:ps.slice(),go,pick,el});
  go();
}));

/* ---------- ١٣) تقليد الأصوات ---------- */
const GRP_SND=['صوت قطة','صوت عربية بتفرمل','صوت باب بيزق','صوت مروحة','صوت واحد بينادي في الشارع','صوت طيارة','صوت مية بتتسكب','صوت نايم بيشخر','صوت فرخة','صوت موبايل بيرن'];
add('grpsound','تقليد الأصوات','', 'ألعاب جماعية','اللعبة بتقول صوت، وكل واحد يقلده بأحسن شكل — وبعدين علّم على الأحسن',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const sounds=shuffle(GRP_SND.slice()).slice(0,4);
  let si=0;
  const go=()=>{
    if(si>=sounds.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الجولة');return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">قلّدوا الصوت ده</div><div class="big gold">${esc(sounds[si])}</div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">${esc(p)} كان الأحسن</button>`).join('')}</div>`;
    $$('.opt',el).forEach(b=>b.onclick=()=>{sc[+b.dataset.i]++;si++;go()});
  };
  window.__gsound=()=>({si,sounds:sounds.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ١٤) ٢١: آخر واحد ياخد يخسر ---------- */
add('grpnim','٢١','', 'ألعاب جماعية','٢١ عود على الأرض، كل واحد بالدور يشيل من ١ لـ٣ — اللي يشيل آخر عود يخسر والبقية بياخدوا نقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  let pile=21,turn=0,round=0;
  const go=()=>{
    if(round>=2){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الجولة');return}
    if(pile<=0){
      ps.forEach((p,i)=>{if(i!==turn)sc[i]++});
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big bad">${esc(ps[turn])} شال آخر عود وخسر</div><div class="muted">الباقي خدوا نقطة</div></div><div class="row"><button class="btn" id="nmnext" style="flex:1">${round<1?'جولة تانية':'النتايج'}</button></div>`;
      $('#nmnext').onclick=()=>{round++;pile=21;turn=0;go()};
      return;
    }
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">فاضل</div><div class="huge gold">${pile}</div><div class="muted">دور <b>${esc(ps[turn])}</b> — خد من ١ لـ٣</div></div><div class="row" dir="ltr" style="gap:8px"><button class="btn" data-n="1" style="flex:1">1</button><button class="btn" data-n="2" style="flex:1">2</button><button class="btn" data-n="3" style="flex:1">3</button></div>`;
    $$('button[data-n]',el).forEach(b=>b.onclick=()=>{
      const n=Math.min(+b.dataset.n,pile);
      pile-=n;
      if(pile<=0){go();return}
      turn=(turn+1)%ps.length;go();
    });
  };
  window.__gnim=()=>({pile,turn,round,sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ١٥) محكمة ---------- */
const GRP_COURT=['مين ياكل آخر قطعة في الطبق؟','مين اللي نسي مفتاح البيت؟','مين اللي سحب البطانية في الليل؟','مين اللي خلّص الشاي وما عملش تاني؟','مين اللي اتأخر على المشوار؟','مين اللي كسر الكوباية وسكت؟'];
add('grpcourt','محكمة','', 'ألعاب جماعية','قضية صغيرة، وكل واحد يدافع عن نفسه، وبعدين تصوّتوا مين أقنعكم — صاحب أعلى صوت بياخد نقطة',el=>needPlayers(3,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const cases=shuffle(GRP_COURT.slice()).slice(0,3);
  let ci=0;
  const go=()=>{
    if(ci>=cases.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الجلسات');return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">القضية ${ci+1} من ${cases.length}</div><div class="big gold" style="line-height:1.6">${esc(cases[ci])}</div><div class="muted">كل واحد يدافع عن نفسه بصوت عالي</div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">${esc(p)} كان الأقنع</button>`).join('')}</div>`;
    $$('.opt',el).forEach(b=>b.onclick=()=>{sc[+b.dataset.i]++;ci++;go()});
  };
  window.__gcourt=()=>({ci,cases:cases.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ١٦) سلسلة الكلمات ---------- */
const GRP_W3=['بيت','تليفون','نحلة','شمس','سما','مفتاح','حجر','رمان','نور','وردة','كوباية'];
add('grpwords','سلسلة الكلمات','', 'ألعاب جماعية','كل واحد يقول كلمة بتبدأ بآخر حرف في الكلمة اللي قبله — اللي يتلكك يخرج',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  let turn=0,chain=[],alive=ps.map(()=>true);
  const start=()=>{chain=[pick(GRP_W3.filter(w=>w.length>2))];turn=0;alive=ps.map(()=>true);go()};
  const go=()=>{
    const living=alive.map((a,i)=>a?i:-1).filter(i=>i>=0);
    if(living.length<=1){const w=living[0];if(w!==undefined)sc[w]+=2;el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت السلسلة');return}
    if(!alive[turn]){turn=(turn+1)%ps.length;return go()}
    const last=chain[chain.length-1];
    const nrm=c=>({'ة':'ه','ه':'ه','ى':'ي','ي':'ي','أ':'ا','إ':'ا','آ':'ا'}[c]||c);
    const need=nrm(last.charAt(last.length-1));
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">آخر كلمة</div><div class="big gold">${esc(last)}</div><div class="muted">دور <b>${esc(ps[turn])}</b> — كلمة بتبدأ بحرف «${esc(need)}»</div></div><div class="panel"><input class="search" id="w3" placeholder="اكتب الكلمة" style="margin:6px 0"></div><div class="row"><button class="btn" id="w3ok" style="flex:1">قولها</button><button class="btn alt" id="w3no" style="flex:1">مش عارف</button></div><div class="panel" style="text-align:center;min-height:20px" id="w3msg"></div>`;
    $('#w3ok').onclick=()=>{
      const v=$('#w3').value.trim();
      if(v.length<2){$('#w3msg').textContent='اكتب كلمة';return}
      if(nrm(v.charAt(0))!==need){$('#w3msg').textContent='لازم تبدأ بحرف «'+need+'»';return}
      chain.push(v);turn=(turn+1)%ps.length;go();
    };
    $('#w3no').onclick=()=>{alive[turn]=false;turn=(turn+1)%ps.length;go()};
  };
  window.__gwords=()=>({turn,chain:chain.slice(),alive:alive.slice(),sc:sc.slice(),ps:ps.slice(),start,go,el});
  start();
}));

/* ---------- ١٧) العد السريع ---------- */
add('grpcount','العد السريع','', 'ألعاب جماعية','كل واحد يعد من ١ لـ٢٠ بصوت عالي بأسرع ما يقدر — الأسرع بياخد نقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  let turn=0,round=0,startAt=0,times=[];
  const go=()=>{
    if(round>=2){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الجولة');return}
    if(turn>=ps.length){
      const best=times.reduce((a,b)=>b.ms<a.ms?b:a);
      const tie=times.filter(t=>t.ms===best.ms);
      tie.forEach(t=>sc[t.i]++);
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big gold">${tie.map(t=>esc(ps[t.i])).join(' و ')} الأسرع</div><div class="muted" style="margin-top:6px">${times.map(t=>esc(ps[t.i])+': '+(t.ms/1000).toFixed(1)+'ث').join(' · ')}</div></div><div class="row"><button class="btn" id="cnext" style="flex:1">${round<1?'جولة تانية':'النتايج'}</button></div>`;
      $('#cnext').onclick=()=>{round++;turn=0;times=[];go()};
      return;
    }
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">مرّر الموبايل لـ</div><div class="big gold">${esc(ps[turn])}</div><div class="muted">عد من ١ لـ٢٠ بصوت عالي</div></div><div class="row"><button class="btn" id="cgo" style="flex:1">ابدأ العد</button></div>`;
    $('#cgo').onclick=()=>{
      startAt=Date.now();
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big">١ … ٢٠ بصوت عالي</div><div class="muted">${esc(ps[turn])} بيكمل</div></div><div class="row"><button class="btn alt" id="cstop" style="flex:1;font-size:22px;padding:26px">خلصت</button></div>`;
      $('#cstop').onclick=()=>{
        const ms=Date.now()-startAt;
        times.push({i:turn,ms});
        el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big">${esc(ps[turn])}: ${(ms/1000).toFixed(1)} ثانية</div></div><div class="row"><button class="btn" id="cnext2" style="flex:1">اللي بعده</button></div>`;
        $('#cnext2').onclick=()=>{turn++;go()};
      };
    };
  };
  window.__gcount=()=>({turn,round,times:times.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ١٨) أطول كلمة ---------- */
add('grplong','أطول كلمة','', 'ألعاب جماعية','حرف لكل واحد و٣٠ ثانية — اكتب أطول كلمة بتبدأ بالحرف، والأطول بياخد النقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const letters=shuffle('أبتجحخدذرزسشصضطظعغفقكلمنهوي'.split('')).slice(0,3);
  let li=0,pi=0,words=[],stop=null;
  const go=()=>{
    if(li>=letters.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الجولة');return}
    if(pi>=ps.length){
      const best=words.reduce((a,b)=>b.w.length>a.w.length?b:a,{i:-1,w:''});
      const tie=words.filter(x=>x.w.length===best.w.length&&x.w.length>0);
      if(tie.length)tie.forEach(x=>sc[x.i]++);
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big gold">${tie.length?tie.map(x=>esc(ps[x.i])).join(' و ')+' كتب أطول كلمة':'محدش كتب كلمة'}</div><div class="muted" style="margin-top:6px">${words.map(x=>esc(ps[x.i])+': '+(x.w?esc(x.w)+' ('+x.w.length+')':'—')).join(' · ')}</div></div><div class="row"><button class="btn" id="lgnext" style="flex:1">الحرف اللي بعده</button></div>`;
      $('#lgnext').onclick=()=>{li++;pi=0;words=[];go()};
      return;
    }
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">مرّر الموبايل لـ</div><div class="big gold">${esc(ps[pi])}</div><div class="muted">كلمة بتبدأ بحرف «${esc(letters[li])}» — ٣٠ ثانية</div></div><div class="panel"><input class="search" id="lgw" placeholder="اكتب كلمتك" style="margin:6px 0"></div><div class="row"><button class="btn" id="lgo2" style="flex:1">ابدأ الـ٣٠ ثانية</button></div><div class="panel" id="lgmsg" style="text-align:center;min-height:20px"></div>`;
    $('#lgo2').onclick=()=>{
      stop=countdown(30,t=>{const a=$('#lgmsg');if(a)a.textContent='فاضل '+t+' ثانية'},()=>{stop=null;save(true)});
      $('#lgo2').textContent='خلصت';
      $('#lgo2').onclick=()=>{if(stop){stop();stop=null}save(false)};
    };
    const nrm=c=>({'ة':'ه','ه':'ه','ى':'ي','ي':'ي','أ':'ا','إ':'ا','آ':'ا'}[c]||c);
    const save=(force)=>{
      const v=($('#lgw')?$('#lgw').value:'').trim();
      if(v.length<2||nrm(v.charAt(0))!==nrm(letters[li])){
        if(force){words.push({i:pi,w:''});pi++;go();return}
        $('#lgmsg').textContent='لازم تبدأ بحرف «'+letters[li]+'»';return;
      }
      words.push({i:pi,w:v});pi++;go();
    };
  };
  window.__glong=()=>({li,pi,words:words.map(w=>({i:w.i,w:w.w})),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ١٩) مين أكتر واحد ---------- */
const GRP_MOST=['مين أكتر واحد بيتأخر؟','مين أكتر واحد بيصرف؟','مين أكتر واحد بيضحك بصوت عالي؟','مين أكتر واحد بيتكلم في التليفون؟','مين أكتر واحد بينسى المواعيد؟','مين أكتر واحد بياكل؟'];
add('grpmost','مين أكتر واحد','', 'ألعاب جماعية','سؤال عن المجموعة، وكل واحد يصوّت على اللي ينطبق عليه أكتر — صاحب أعلى الأصوات بياخد نقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const qs=shuffle(GRP_MOST.slice()).slice(0,4);
  let qi=0,votes=[];
  const go=()=>{
    if(qi>=qs.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الأسئلة');return}
    if(votes.length>=ps.length){
      const cnt=ps.map((_,i)=>votes.filter(v=>v===i).length);
      const mx=Math.max.apply(null,cnt);
      ps.forEach((_,i)=>{if(cnt[i]===mx)sc[i]++});
      const win=ps.filter((_,i)=>cnt[i]===mx).map(p=>esc(p)).join(' و ');
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">${esc(qs[qi])}</div><div class="big gold" style="line-height:1.6">${win}</div><div class="muted">أكتر واحد اتصوّت عليه</div></div><div class="row"><button class="btn" id="mtnext" style="flex:1">السؤال اللي بعده</button></div>`;
      $('#mtnext').onclick=()=>{qi++;votes=[];go()};
      return;
    }
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">سؤال ${arNum(qi+1)} من ${arNum(qs.length)}</div><div class="big gold" style="line-height:1.6">${esc(qs[qi])}</div><div class="muted">التصويت ${arNum(votes.length)} من ${arNum(ps.length)}</div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">${esc(p)}</button>`).join('')}</div>`;
    $$('.opt',el).forEach(b=>b.onclick=()=>{votes.push(+b.dataset.i);go()});
  };
  window.__gmost=()=>({qi,votes:votes.slice(),qs:qs.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٢٠) ولا كده ولا كده ---------- */
const GRP_WOULD=[['تيليفون جديد','سفرة بره البلد'],['تشتغل من البيت','تشتغل في مكان بتحبه'],['تاكل كشري كل يوم','تاكل بيتزا كل يوم'],['تعرف كل أسرار الناس','محدش يعرف عنك حاجة'],['تسكن وسط البلد','تسكن على البحر']];
add('grpwould','ولا كده ولا كده','', 'ألعاب جماعية','اختيارين قدامكم، وكل واحد يصوّت — واللي مع الأغلبية بياخد نقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const qs=shuffle(GRP_WOULD.slice()).slice(0,4);
  let qi=0,votes=[];
  const go=()=>{
    if(qi>=qs.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الاختيارات');return}
    if(votes.length>=ps.length){
      const a=votes.filter(v=>v===0).length,b=votes.length-a;
      const maj=(a===b)?-1:(a>b?0:1);
      if(maj>=0)votes.forEach((v,who)=>{if(v===maj)sc[who]++});
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">النتيجة</div><div class="big gold" style="line-height:1.7">${esc(qs[qi][0])} ${arNum(a)} · ${esc(qs[qi][1])} ${arNum(b)}</div><div class="muted">${maj<0?'تعادل — محدش خد نقطة':'الأغلبية مع '+esc(qs[qi][maj])}</div></div><div class="row"><button class="btn" id="wdnext" style="flex:1">الاختيار اللي بعده</button></div>`;
      $('#wdnext').onclick=()=>{qi++;votes=[];go()};
      return;
    }
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">اختيار ${arNum(qi+1)} من ${arNum(qs.length)} — تصويت ${arNum(votes.length)} من ${arNum(ps.length)}</div><div class="muted">دور <b>${esc(ps[votes.length])}</b></div></div><div class="opts"><button class="opt" data-v="0">${esc(qs[qi][0])}</button><button class="opt" data-v="1">${esc(qs[qi][1])}</button></div>`;
    $$('.opt',el).forEach(b=>b.onclick=()=>{votes.push(+b.dataset.v);go()});
  };
  window.__gwould=()=>({qi,votes:votes.slice(),qs:qs.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٢١) الكلمة الممنوعة ---------- */
const GRP_TABOO=[['شاي','كوباية','سخن','مشروب'],['موبايل','شاشة','لمس','شحن'],['عربية','عجل','بنزين','طريق'],['مدرسة','فصل','تلميذ','مدرس'],['بحر','رمل','مايه','سباحة']];
add('grptaboo','الكلمة الممنوعة','', 'ألعاب جماعية','واحد بيوصف الكلمة من غير ما يقولها ولا الكلمات الممنوعة، والباقي يخمّنوا — اللي يعرف بياخد نقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const cards=shuffle(GRP_TABOO.slice()).slice(0,4);
  let ci=0,desc=0,stop=null;
  const ask=()=>{
    const c=cards[ci];
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">${esc(c[0])}</div><div class="big">مين عرفها؟</div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">${esc(p)}</button>`).join('')}<button class="opt" data-i="-1">محدش عرف</button></div>`;
    $$('.opt',el).forEach(b=>b.onclick=()=>{
      const i=+b.dataset.i;
      if(i>=0)sc[i]++;
      ci++;desc=(desc+1)%ps.length;go();
    });
  };
  const go=()=>{
    if(ci>=cards.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الكروت');return}
    const c=cards[ci];
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">الكارت ${arNum(ci+1)} من ${arNum(cards.length)}</div><div class="big gold">${esc(c[0])}</div><div class="muted" style="margin-top:6px">ممنوع تقول: ${c.slice(1).map(w=>esc(w)).join(' · ')}</div><div class="muted" style="margin-top:8px">اللي بيوصف: <b>${esc(ps[desc])}</b> — ٣٠ ثانية</div><div class="huge" id="tbleft">30</div></div><div class="row"><button class="btn" id="tbgo" style="flex:1">ابدأ التايمر</button></div>`;
    $('#tbgo').onclick=()=>{
      stop=countdown(30,t=>{const a=$('#tbleft');if(a)a.textContent=String(t)},()=>{stop=null;ask()});
      $('#tbgo').textContent='خلصت';
      $('#tbgo').onclick=()=>{if(stop){stop();stop=null}ask()};
    };
  };
  window.__gtaboo=()=>({ci,desc,cards:cards.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٢٢) من غير كلام ---------- */
const GRP_MIME=['بيغسل سنانه','بيسوق عربية','بيرن على حد','بيشرب شاي سخن','بيصطاد سمكة','بينضف البيت','بيعمل رياضة','بيطبخ مكرونة'];
add('grpmime','من غير كلام','', 'ألعاب جماعية','واحد يمثّل الحركة من غير ما يتكلم والباقي يخمّنوا — اللي يعرف بياخد نقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const acts=shuffle(GRP_MIME.slice()).slice(0,4);
  let ai=0,act=0,stop=null;
  const ask=()=>{
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big">مين عرف الحركة؟</div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">${esc(p)}</button>`).join('')}<button class="opt" data-i="-1">محدش عرف</button></div>`;
    $$('.opt',el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i>=0)sc[i]++;ai++;act=(act+1)%ps.length;go()});
  };
  const go=()=>{
    if(ai>=acts.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الحركات');return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">الحركة ${arNum(ai+1)} من ${arNum(acts.length)}</div><div class="big gold">${esc(acts[ai])}</div><div class="muted" style="margin-top:8px">اللي بيمثّل: <b>${esc(ps[act])}</b> — ٣٠ ثانية</div><div class="huge" id="mmleft">30</div></div><div class="row"><button class="btn" id="mmgo" style="flex:1">ابدأ التايمر</button></div>`;
    $('#mmgo').onclick=()=>{
      stop=countdown(30,t=>{const a=$('#mmleft');if(a)a.textContent=String(t)},()=>{stop=null;ask()});
      $('#mmgo').textContent='خلصت';
      $('#mmgo').onclick=()=>{if(stop){stop();stop=null}ask()};
    };
  };
  window.__gmime=()=>({ai,act,acts:acts.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٢٣) قصة مشتركة ---------- */
const GRP_STORY=['في يوم من الأيام كان فيه','الليل كان طويل و','أول ما الشمس طلعت','في نص الطريق لقينا'];
add('grpstory','قصة مشتركة','', 'ألعاب جماعية','الجملة الأولى جاهزة، وكل واحد يزوّد جملة — وبعدين تصوّتوا على أحلى جملة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const starts=shuffle(GRP_STORY.slice()).slice(0,3);
  let si=0,pi=0,lines=[];
  const go=()=>{
    if(si>=starts.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت القصص');return}
    if(pi>=ps.length){
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel"><div class="muted" style="margin-bottom:6px">القصة</div><div style="line-height:1.9">${esc(starts[si])} ${lines.map(l=>esc(l.t)).join(' ')}</div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">أحلى جملة: ${esc(p)}</button>`).join('')}</div>`;
      $$('.opt',el).forEach(b=>b.onclick=()=>{sc[+b.dataset.i]++;si++;pi=0;lines=[];go()});
      return;
    }
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">القصة ${arNum(si+1)} من ${arNum(starts.length)}</div><div class="big gold" style="line-height:1.6">${esc(starts[si])}${lines.length?' '+lines.map(l=>esc(l.t)).join(' '):''}</div><div class="muted" style="margin-top:6px">دور <b>${esc(ps[pi])}</b> — زوّد جملة</div></div><div class="panel"><input class="search" id="stin" placeholder="اكتب جملتك" style="margin:6px 0"></div><div class="row"><button class="btn" id="stok" style="flex:1">ضيفها</button><button class="btn alt" id="stno" style="flex:1">عدّي</button></div><div class="panel" style="text-align:center;min-height:18px" id="stmsg"></div>`;
    $('#stok').onclick=()=>{
      const v=$('#stin').value.trim();
      if(v.length<3){$('#stmsg').textContent='اكتب جملة أطول';return}
      lines.push({i:pi,t:v});pi++;go();
    };
    $('#stno').onclick=()=>{pi++;go()};
  };
  window.__gstory=()=>({si,pi,lines:lines.map(l=>({i:l.i,t:l.t})),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٢٤) اسم حيوان جماد ---------- */
const GRP_LET='أبتجحخدذرزسشصضطظعغفقكلمنهوي'.split('');
add('grpnhj','اسم حيوان جماد','', 'ألعاب جماعية','حرف و٣٠ ثانية — كل واحد يكتب اسم وحيوان وحاجة، واللي يكمّل التلاتة بياخد نقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const letters=shuffle(GRP_LET.slice()).slice(0,3);
  let li=0,pi=0,stop=null,got={};
  const go=()=>{
    if(li>=letters.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الحروف');return}
    if(pi>=ps.length){
      const winners=ps.filter((_,i)=>got[i]===3);
      ps.forEach((_,i)=>{if(got[i]===3)sc[i]++});
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">حرف «${esc(letters[li])}»</div><div class="big gold">${winners.length?winners.map(p=>esc(p)).join(' و '):'محدش كمّل التلاتة'}</div></div><div class="row"><button class="btn" id="nhnext" style="flex:1">الحرف اللي بعده</button></div>`;
      $('#nhnext').onclick=()=>{li++;pi=0;got={};go()};
      return;
    }
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">حرف «${esc(letters[li])}» — دور <b>${esc(ps[pi])}</b></div><div class="huge" id="nhleft">30</div><div class="muted">ثانية</div></div><div class="panel"><input class="search" id="nha" placeholder="اسم" style="margin:4px 0"><input class="search" id="nhb" placeholder="حيوان" style="margin:4px 0"><input class="search" id="nhc" placeholder="جماد" style="margin:4px 0"></div><div class="row"><button class="btn" id="nhok" style="flex:1">خلصت</button></div>`;
    const done=()=>{
      const L=letters[li];
      const ok=v=>!!v&&v.charAt(0)===L;
      let n=0;
      if(ok($('#nha').value.trim()))n++;
      if(ok($('#nhb').value.trim()))n++;
      if(ok($('#nhc').value.trim()))n++;
      got[pi]=n;pi++;go();
    };
    stop=countdown(30,t=>{const a=$('#nhleft');if(a)a.textContent=String(t)},()=>{stop=null;done()});
    $('#nhok').onclick=()=>{if(stop){stop();stop=null}done()};
  };
  window.__gnhj=()=>({li,pi,letters:letters.slice(),got:got,sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٢٥) خمسة على الطاير ---------- */
const GRP_FIVE=['٥ حاجات في المطبخ','٥ ماركات عربيات','٥ أسماء بلاد','٥ حاجات لونها أزرق','٥ لاعبين كورة','٥ أكلات مصرية'];
add('grpfive','خمسة على الطاير','', 'ألعاب جماعية','فئة و٣٠ ثانية — لازم تقول ٥ حاجات منها، واللي يخلص بياخد نقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const cats=shuffle(GRP_FIVE.slice()).slice(0,4);
  let ci=0,pi=0,stop=null;
  const ask=()=>{
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">${esc(cats[ci])}</div><div class="big">${esc(ps[pi])} قال الخمسة؟</div></div><div class="row"><button class="btn" id="fyes" style="flex:1">قالهم كلهم</button><button class="btn alt" id="fno" style="flex:1">لأ</button></div>`;
    $('#fyes').onclick=()=>{sc[pi]++;pi++;go()};
    $('#fno').onclick=()=>{pi++;go()};
  };
  const go=()=>{
    if(ci>=cats.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الفئات');return}
    if(pi>=ps.length){ci++;pi=0;go();return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">الفئة ${arNum(ci+1)} من ${arNum(cats.length)}</div><div class="big gold" style="line-height:1.6">${esc(cats[ci])}</div><div class="muted">دور <b>${esc(ps[pi])}</b></div><div class="huge" id="fleft">30</div></div><div class="row"><button class="btn" id="fgo" style="flex:1">ابدأ</button></div>`;
    $('#fgo').onclick=()=>{
      stop=countdown(30,t=>{const a=$('#fleft');if(a)a.textContent=String(t)},()=>{stop=null;ask()});
      $('#fgo').textContent='خلصت';
      $('#fgo').onclick=()=>{if(stop){stop();stop=null}ask()};
    };
  };
  window.__gfive=()=>({ci,pi,cats:cats.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٢٦) بدون حرف ---------- */
const GRP_NO=['حرف السين','حرف الألف','حرف الميم','حرف الباء','حرف النون'];
add('grpnoletters','بدون حرف','', 'ألعاب جماعية','ممنوع تنطق حرف معيّن وانت بتتكلم — اللي يمسك نفسه بياخد نقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const bans=shuffle(GRP_NO.slice()).slice(0,3);
  let bi=0;
  const go=()=>{
    if(bi>=bans.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الجولات');return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">الجولة ${arNum(bi+1)} من ${arNum(bans.length)}</div><div class="big gold">اتكلموا ${esc(bans[bi])} ممنوع</div><div class="muted" style="margin-top:6px">كل واحد يقول جملتين ورا بعض</div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">${esc(p)} مسك نفسه</button>`).join('')}<button class="opt" data-i="-1">محدش مسك نفسه</button></div>`;
    $$('.opt',el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i>=0)sc[i]++;bi++;go()});
  };
  window.__gnoletters=()=>({bi,bans:bans.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٢٧) أسرع إجابة ---------- */
const GRP_Q=['اكتب أطول كلمة في الدنيا','قول ٣ أسماء بحرف الميم','اذكر عاصمة أوروبية','قول رقم بين ١ و١٠٠ من غير ما تفكر','اذكر ٣ أكلات فيها جبنة'];
add('grpquick','أسرع إجابة','', 'ألعاب جماعية','سؤال يتقال بصوت عالي، وأول واحد يجاوب صح بتعلّم عليه — بياخد نقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const qs=shuffle(GRP_Q.slice()).slice(0,4);
  let qi=0;
  const go=()=>{
    if(qi>=qs.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الأسئلة');return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">سؤال ${arNum(qi+1)} من ${arNum(qs.length)}</div><div class="big gold" style="line-height:1.6">${esc(qs[qi])}</div><div class="muted">مين جاوب الأول؟</div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">${esc(p)}</button>`).join('')}</div>`;
    $$('.opt',el).forEach(b=>b.onclick=()=>{sc[+b.dataset.i]++;qi++;go()});
  };
  window.__gquick=()=>({qi,qs:qs.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٢٨) تخمين المزاج ---------- */
const GRP_MOOD=['زعلان من غير ما تتكلم','فرحان جدًا','خايف','متفاجئ','مبسوط ومكسوف','تعبان وبيتظاهر'];
add('grpmood','تخمين المزاج','', 'ألعاب جماعية','واحد يمثّل المزاج من غير كلام والباقي يخمّنوا — اللي يعرف بياخد نقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const moods=shuffle(GRP_MOOD.slice()).slice(0,4);
  let mi=0,actor=0;
  const go=()=>{
    if(mi>=moods.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الأمزجة');return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">المزاج ${arNum(mi+1)} من ${arNum(moods.length)}</div><div class="big gold">${esc(moods[mi])}</div><div class="muted" style="margin-top:6px">اللي بيمثّل: <b>${esc(ps[actor])}</b></div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">${esc(p)} عرف المزاج</button>`).join('')}<button class="opt" data-i="-1">محدش عرف</button></div>`;
    $$('.opt',el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i>=0)sc[i]++;mi++;actor=(actor+1)%ps.length;go()});
  };
  window.__gmood=()=>({mi,actor,moods:moods.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٢٩) مناظرة ---------- */
const GRP_DEBATE=['القطط أحسن من الكلاب','الصيف أحسن من الشتا','الأكل في البيت أحسن من المطعم','المذاكرة بالليل أحسن من الصبح','السفر بالطيارة أحسن من القطر'];
add('grpdebate','مناظرة','', 'ألعاب جماعية','موضوع وفريقين — كل واحد يدافع عن رأيه ٣٠ ثانية، وفي الآخر تصوّتوا مين كان أقنع',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const topics=shuffle(GRP_DEBATE.slice()).slice(0,3);
  let ti=0,side=0,stop=null;
  const go=()=>{
    if(ti>=topics.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت المناظرات');return}
    if(side>=2){
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">${esc(topics[ti])}</div><div class="big">مين كان أقنع؟</div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">${esc(p)}</button>`).join('')}</div>`;
      $$('.opt',el).forEach(b=>b.onclick=()=>{sc[+b.dataset.i]++;ti++;side=0;go()});
      return;
    }
    const withSide=side===0?'مع':'ضد';
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">الموضوع ${arNum(ti+1)} من ${arNum(topics.length)}</div><div class="big gold" style="line-height:1.6">${esc(topics[ti])}</div><div class="muted" style="margin-top:6px">دور <b>${esc(ps[ti%ps.length])}</b> — اتكلم <b>${withSide}</b> الموضوع</div><div class="huge" id="dbleft">30</div></div><div class="row"><button class="btn" id="dbgo" style="flex:1">ابدأ الكلام</button></div>`;
    $('#dbgo').onclick=()=>{
      stop=countdown(30,t=>{const a=$('#dbleft');if(a)a.textContent=String(t)},()=>{stop=null;next()});
      $('#dbgo').textContent='خلصت';
      $('#dbgo').onclick=()=>{if(stop){stop();stop=null}next()};
    };
    const next=()=>{side++;go()};
  };
  window.__gdebate=()=>({ti,side,topics:topics.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٣٠) الخبير ---------- */
const GRP_EXP=['الفيمتو','الكرسي الكهربائي','الشبشب','الميكروويف','الليمون','المروحة'];
add('grpexpert','الخبير','', 'ألعاب جماعية','واحد يمثّل إنه خبير في حاجة غريبة والباقي يسألوه — وبعدين تصوّتوا مين كان مقنع',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const topics=shuffle(GRP_EXP.slice()).slice(0,3);
  let ti=0,expert=0,stop=null;
  const go=()=>{
    if(ti>=topics.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الجلسات');return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">الجلسة ${arNum(ti+1)} من ${arNum(topics.length)}</div><div class="big gold">الخبير في: ${esc(topics[ti])}</div><div class="muted" style="margin-top:6px">الخبير: <b>${esc(ps[expert])}</b> — والباقي يسألوا</div><div class="huge" id="exleft">45</div><div class="muted">ثانية</div></div><div class="row"><button class="btn" id="exgo" style="flex:1">ابدأ الأسئلة</button></div>`;
    $('#exgo').onclick=()=>{
      stop=countdown(45,t=>{const a=$('#exleft');if(a)a.textContent=String(t)},()=>{stop=null;vote()});
      $('#exgo').textContent='خلصت';
      $('#exgo').onclick=()=>{if(stop){stop();stop=null}vote()};
    };
    const vote=()=>{
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">${esc(topics[ti])}</div><div class="big">مين كان مقنع؟</div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">${esc(p)}</button>`).join('')}</div>`;
      $$('.opt',el).forEach(b=>b.onclick=()=>{sc[+b.dataset.i]++;ti++;expert=(expert+1)%ps.length;go()});
    };
  };
  window.__gexpert=()=>({ti,expert,topics:topics.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٣١) قافية ---------- */
const GRP_RHYME=['باب','شمس','مفتاح','كتاب','قمر','حبل'];
add('grprhyme','قافية','', 'ألعاب جماعية','كلمة، وكل واحد بالدور يقول كلمة على نفس القافية — اللي يتلخبط يخرج',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const seeds=shuffle(GRP_RHYME.slice()).slice(0,2);
  let si=0,turn=0,said=[],alive=ps.map(()=>true);
  const go=()=>{
    const living=alive.map((a,i)=>a?i:-1).filter(i=>i>=0);
    if(si>=seeds.length||living.length<=1){
      if(si<seeds.length&&living.length===1)sc[living[0]]+=2;
      el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت القوافي');return;
    }
    if(!alive[turn]){turn=(turn+1)%ps.length;return go()}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">قافية «${esc(seeds[si])}» — الكلمة ${arNum(said.length+1)}</div><div class="muted" style="margin-top:6px">دور <b>${esc(ps[turn])}</b></div></div><div class="panel"><input class="search" id="rhin" placeholder="اكتب كلمة على نفس القافية" style="margin:6px 0"></div><div class="row"><button class="btn" id="rhok" style="flex:1">قولها</button><button class="btn alt" id="rhno" style="flex:1">مش لاقي</button></div><div class="panel" style="text-align:center;min-height:18px" id="rhmsg"></div>`;
    $('#rhok').onclick=()=>{
      const v=$('#rhin').value.trim();
      if(v.length<2){$('#rhmsg').textContent='اكتب كلمة';return}
      if(said.some(w=>w===v)){$('#rhmsg').textContent='الكلمة دي اتقالت';return}
      said.push(v);turn=(turn+1)%ps.length;go();
    };
    $('#rhno').onclick=()=>{alive[turn]=false;turn=(turn+1)%ps.length;go()};
  };
  window.__grhyme=()=>({si,turn,said:said.slice(),alive:alive.slice(),seeds:seeds.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٣٢) ٥ ثواني ---------- */
const GRP_FAST=['٣ حاجات في التلاجة','٣ أسماء بنات','٣ ماركات موبايل','٣ حاجات بتلبسها في الشتا','٣ أكلات فيها شوكولاتة'];
add('grp5sec','٥ ثواني','', 'ألعاب جماعية','فئة و٥ ثواني بس — لازم تقول ٣ حاجات، واللي يخلص في الوقت بياخد نقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const cats=shuffle(GRP_FAST.slice()).slice(0,4);
  let ci=0,pi=0,stop=null;
  const go=()=>{
    if(ci>=cats.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الفئات');return}
    if(pi>=ps.length){ci++;pi=0;go();return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">${esc(cats[ci])}</div><div class="muted" style="margin-top:4px">دور <b>${esc(ps[pi])}</b></div><div class="huge gold" id="fs5">5</div></div><div class="row"><button class="btn" id="fsgo" style="flex:1">ابدأ</button></div>`;
    $('#fsgo').onclick=()=>{
      stop=countdown(5,t=>{const a=$('#fs5');if(a)a.textContent=String(t)},()=>{stop=null;ask()});
      $('#fsgo').textContent='ابدأ';
      $('#fsgo').onclick=()=>{if(stop){stop();stop=null}ask()};
    };
    const ask=()=>{
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">${esc(cats[ci])}</div><div class="big">${esc(ps[pi])} قال التلاتة؟</div></div><div class="row"><button class="btn" id="fsy" style="flex:1">قالهم</button><button class="btn alt" id="fsn" style="flex:1">لأ</button></div>`;
      $('#fsy').onclick=()=>{sc[pi]++;pi++;go()};
      $('#fsn').onclick=()=>{pi++;go()};
    };
  };
  window.__g5sec=()=>({ci,pi,cats:cats.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٣٣) اللي بعده ---------- */
const GRP_LINK=['بحر','مدرسة','عربية','مطبخ','مصر'];
add('grpline','اللي بعده','', 'ألعاب جماعية','كل واحد يقول كلمة ليها علاقة باللي قبلها — اللي يقطع السلسلة يخرج',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const seeds=shuffle(GRP_LINK.slice()).slice(0,2);
  let si=0,turn=0,chain=[],alive=ps.map(()=>true);
  const go=()=>{
    const living=alive.map((a,i)=>a?i:-1).filter(i=>i>=0);
    if(si>=seeds.length||living.length<=1){
      if(si<seeds.length&&living.length===1)sc[living[0]]+=2;
      el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت السلاسل');return;
    }
    if(!alive[turn]){turn=(turn+1)%ps.length;return go()}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">آخر كلمة</div><div class="big gold">${esc(chain[chain.length-1])}</div><div class="muted" style="margin-top:6px">دور <b>${esc(ps[turn])}</b> — كلمة ليها علاقة</div></div><div class="panel"><input class="search" id="lnin" placeholder="اكتب كلمتك" style="margin:6px 0"></div><div class="row"><button class="btn" id="lnok" style="flex:1">قولها</button><button class="btn alt" id="lnno" style="flex:1">مش لاقي</button></div><div class="panel" style="text-align:center;min-height:18px" id="lnmsg"></div>`;
    $('#lnok').onclick=()=>{
      const v=$('#lnin').value.trim();
      if(v.length<2){$('#lnmsg').textContent='اكتب كلمة';return}
      chain.push(v);turn=(turn+1)%ps.length;go();
    };
    $('#lnno').onclick=()=>{alive[turn]=false;turn=(turn+1)%ps.length;go()};
  };
  const start=()=>{chain=[pick(GRP_LINK)];turn=0;alive=ps.map(()=>true);go()};
  window.__gline=()=>({si,turn,chain:chain.slice(),alive:alive.slice(),sc:sc.slice(),ps:ps.slice(),go,start,el});
  start();
}));

/* ---------- ٣٤) من غير ما تشوف ---------- */
const GRP_BLIND=['كرة القدم','الشمس','العربية','الأكل','المدرسة','البحر'];
add('grpblind','من غير ما تشوف','', 'ألعاب جماعية','واحد بيسيب الموبايل والباقي بيوصفوله حاجة — وهو لازم يعرفها من غير ما يشوفها',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const words=shuffle(GRP_BLIND.slice()).slice(0,4);
  let wi=0,blind=0;
  const go=()=>{
    if(wi>=words.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الكلمات');return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">الكلمة ${arNum(wi+1)} من ${arNum(words.length)}</div><div class="big gold">${esc(words[wi])}</div><div class="muted" style="margin-top:8px">اللي بيخمّن: <b>${esc(ps[blind])}</b> — ميشوفش الشاشة</div><div class="muted">الباقي يوصفوله من غير ما يقولوا الكلمة</div></div><div class="row"><button class="btn" id="blok" style="flex:1">عرفها</button><button class="btn alt" id="blno" style="flex:1">معرفهاش</button></div>`;
    $('#blok').onclick=()=>{sc[blind]++;wi++;blind=(blind+1)%ps.length;go()};
    $('#blno').onclick=()=>{wi++;blind=(blind+1)%ps.length;go()};
  };
  window.__gblind=()=>({wi,blind,words:words.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٣٥) مزاد ---------- */
const GRP_BID=['أطول نهر في العالم','عاصمة اليابان','أسرع حيوان في البر','عدد ألوان قوس قزح','أكبر مدينة في مصر'];
add('grpauction','مزاد','', 'ألعاب جماعية','سؤال ومزاد: كل واحد يزايد بنقطة أو اتنين أو تلاتة — اللي يكسب المزاد يجاوب، صح بياخد زي ما زايد وغلط بيخصم',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const qs=shuffle(GRP_BID.slice()).slice(0,4);
  let qi=0,high=0,bidder=-1,turn=0;
  const go=()=>{
    if(qi>=qs.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلص المزاد');return}
    if(bidder>=0){
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">${esc(qs[qi])}</div><div class="big gold">${esc(ps[bidder])} زايد ${arNum(high)}</div><div class="muted">جاوب صح؟</div></div><div class="row"><button class="btn" id="auy" style="flex:1">صح</button><button class="btn alt" id="aun" style="flex:1">غلط</button></div>`;
      $('#auy').onclick=()=>{sc[bidder]+=high;qi++;high=0;bidder=-1;turn=0;go()};
      $('#aun').onclick=()=>{sc[bidder]=Math.max(0,sc[bidder]-high);qi++;high=0;bidder=-1;turn=0;go()};
      return;
    }
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">سؤال ${arNum(qi+1)} من ${arNum(qs.length)}</div><div class="big gold" style="line-height:1.6">${esc(qs[qi])}</div><div class="muted" style="margin-top:6px">أعلى مزايدة: ${high?arNum(high):'—'}</div><div class="muted">دور <b>${esc(ps[turn])}</b> — زايد أو عدّي</div></div><div class="row" style="gap:6px"><button class="btn" data-b="1" style="flex:1">١</button><button class="btn" data-b="2" style="flex:1">٢</button><button class="btn" data-b="3" style="flex:1">٣</button><button class="btn alt" id="aupass" style="flex:1">عدّي</button></div>`;
    $$('button[data-b]',el).forEach(b=>b.onclick=()=>{const v=+b.dataset.b;if(v>high){high=v;bidder=turn}turn=(turn+1)%ps.length;if(turn===0&&bidder>=0){go();return}go()});
    $('#aupass').onclick=()=>{turn=(turn+1)%ps.length;if(turn===0){go();return}go()};
  };
  window.__gauction=()=>({qi,high,bidder,turn,qs:qs.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٣٦) استطلاع ---------- */
const GRP_SURVEY=[['إيه أكتر حاجة بتعملها في الموبايل؟',['سوشيال','ألعاب','يوتيوب']],['إيه أحلى فاكهة؟',['مانجا','فراولة','موز']],['إيه أحلى وقت للسفر؟',['الصيف','الشتا','الربيع']]];
add('grpsurvey','استطلاع','', 'ألعاب جماعية','سؤال و٣ إجابات — كل واحد يصوّت، واللي مع الأغلبية بياخد نقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const qs=shuffle(GRP_SURVEY.slice()).slice(0,3);
  let qi=0,votes=[];
  const go=()=>{
    if(qi>=qs.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلص الاستطلاع');return}
    if(votes.length>=ps.length){
      const cnt=[0,0,0];votes.forEach(v=>cnt[v]++);
      const mx=Math.max.apply(null,cnt);
      votes.forEach((v,who)=>{if(cnt[v]===mx)sc[who]++});
      const win=qs[qi][1].filter((_,i)=>cnt[i]===mx).map(w=>esc(w)).join(' و ');
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">${esc(qs[qi][0])}</div><div class="big gold">${win}</div><div class="muted">${qs[qi][1].map((w,i)=>esc(w)+' '+arNum(cnt[i])).join(' · ')}</div></div><div class="row"><button class="btn" id="svnext" style="flex:1">السؤال اللي بعده</button></div>`;
      $('#svnext').onclick=()=>{qi++;votes=[];go()};
      return;
    }
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">${esc(qs[qi][0])}</div><div class="muted">تصويت ${arNum(votes.length)} من ${arNum(ps.length)}</div></div><div class="opts">${qs[qi][1].map((w,i)=>`<button class="opt" data-v="${i}">${esc(w)}</button>`).join('')}</div>`;
    $$('.opt',el).forEach(b=>b.onclick=()=>{votes.push(+b.dataset.v);go()});
  };
  window.__gsurvey=()=>({qi,votes:votes.slice(),qs:qs.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٣٧) دقيقة واحدة ---------- */
const GRP_MIN=['حاجات في البيت','أسماء أولاد','حاجات بتاكلها','ماركات عربيات','حاجات بتلبسها'];
add('grpminute','دقيقة واحدة','', 'ألعاب جماعية','فئة و٦٠ ثانية — كل حاجة تقولوها دوسوا «حاجة» لحد ما الوقت يخلص، والهدف ١٠',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const cats=shuffle(GRP_MIN.slice()).slice(0,3);
  let ci=0,got=0,stop=null;
  const go=()=>{
    if(ci>=cats.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الفئات');return}
    got=0;
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">${esc(cats[ci])}</div><div class="huge gold" id="mnleft">60</div><div class="big" id="mncnt">0</div><div class="muted">حاجة</div></div><div class="row"><button class="btn" id="mnstart" style="flex:1">ابدأ الدقيقة</button></div>`;
    $('#mnstart').onclick=()=>{
      stop=countdown(60,t=>{const a=$('#mnleft');if(a)a.textContent=String(t)},()=>{stop=null;done()});
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">${esc(cats[ci])}</div><div class="huge gold" id="mnleft">60</div><div class="big" id="mncnt">0</div></div><div class="row"><button class="btn" id="mnhit" style="flex:1;font-size:22px;padding:26px">حاجة</button><button class="btn alt" id="mnend" style="flex:1">خلصت</button></div>`;
      $('#mnhit').onclick=()=>{got++;const a=$('#mncnt');if(a)a.textContent=String(got)};
      $('#mnend').onclick=()=>{if(stop){stop();stop=null}done()};
    };
    const done=()=>{
      const win=got>=10;
      if(win)ps.forEach((_,i)=>sc[i]++);
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">${esc(cats[ci])}</div><div class="big gold">${arNum(got)} حاجة</div><div class="muted">${win?'الهدف اتحقق — الكل بياخد نقطة':'الهدف كان ١٠'}</div></div><div class="row"><button class="btn" id="mnnext" style="flex:1">الفئة اللي بعدها</button></div>`;
      $('#mnnext').onclick=()=>{ci++;go()};
    };
  };
  window.__gminute=()=>({ci,got,cats:cats.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٣٨) تهجئة معكوسة ---------- */
const GRP_SPELL=['مدرسة','تليفون','كرسي','شباك','مفتاح','برتقان'];
add('grpspell','تهجئة معكوسة','', 'ألعاب جماعية','كلمة تظهر، وكل واحد لازم يقولها بالعكس — واللي يعرف بياخد نقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const words=shuffle(GRP_SPELL.slice()).slice(0,4);
  let wi=0;
  const go=()=>{
    if(wi>=words.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الكلمات');return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">الكلمة ${arNum(wi+1)} من ${arNum(words.length)}</div><div class="big gold">${esc(words[wi])}</div><div class="muted" style="margin-top:6px">قولها بالعكس</div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">${esc(p)} قالها صح</button>`).join('')}<button class="opt" data-i="-1">محدش عرف</button></div>`;
    $$('.opt',el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i>=0)sc[i]++;wi++;go()});
  };
  window.__gspell=()=>({wi,words:words.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٣٩) كمّل المثل ---------- */
const GRP_PROV=[['اللي على راسه بطحا','يحسس عليها'],['القرد في عين أمه','غزال'],['اللي فات','مات'],['القرش الأبيض','لليوم الأسود'],['باب النجار','مخلع'],['الطيور على أشكالها','بتقع']];
add('grpcomplete','كمّل المثل','', 'ألعاب جماعية','نص المثل بيظهر، وكل واحد يكمّله بصوته — وبعدين تشوفوا الإجابة وتعلّموا مين عرفها',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const items=shuffle(GRP_PROV.slice()).slice(0,4);
  let pi=0;
  const go=()=>{
    if(pi>=items.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الأمثال');return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">المثل ${arNum(pi+1)} من ${arNum(items.length)}</div><div class="big gold" style="line-height:1.6">${esc(items[pi][0])} …</div><div class="muted" style="margin-top:6px">قولوا التكملة بصوت عالي</div></div><div class="row"><button class="btn" id="pvshow" style="flex:1">وريني التكملة</button></div>`;
    $('#pvshow').onclick=()=>{
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">${esc(items[pi][0])}</div><div class="big gold">${esc(items[pi][1])}</div><div class="muted">مين عرفها؟</div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">${esc(p)}</button>`).join('')}<button class="opt" data-i="-1">محدش</button></div>`;
      $$('.opt',el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i>=0)sc[i]++;pi++;go()});
    };
  };
  window.__gcomplete=()=>({pi,items:items.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٤٠) بدّل حرف ---------- */
const GRP_SW=[['بيت','سيت'],['قمر','عمر'],['كتاب','شباب'],['مال','حال'],['نور','بور']];
add('grpswitch','بدّل حرف','', 'ألعاب جماعية','كلمة ظاهرة، وكل واحد يغيّر حرف واحد بس ويطلع كلمة جديدة — اللي يقف يخرج',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const seeds=shuffle(['بيت','قمر','كتاب','نور','مال']).slice(0,2);
  let si=0,turn=0,cur='',alive=ps.map(()=>true),used=[];
  const diffOne=(a,b)=>{if(a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)if(a[i]!==b[i])d++;return d===1};
  const start=()=>{cur=pick(seeds);turn=0;alive=ps.map(()=>true);used=[cur];go()};
  const go=()=>{
    const living=alive.map((a,i)=>a?i:-1).filter(i=>i>=0);
    if(si>=seeds.length||living.length<=1){
      if(si<seeds.length&&living.length===1)sc[living[0]]+=2;
      el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الجولات');return;
    }
    if(!alive[turn]){turn=(turn+1)%ps.length;return go()}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">الكلمة</div><div class="big gold">${esc(cur)}</div><div class="muted" style="margin-top:6px">دور <b>${esc(ps[turn])}</b> — غيّر حرف واحد</div></div><div class="panel"><input class="search" id="swin" placeholder="الكلمة الجديدة" style="margin:6px 0"></div><div class="row"><button class="btn" id="swok" style="flex:1">تمام</button><button class="btn alt" id="swno" style="flex:1">مش لاقي</button></div><div class="panel" style="text-align:center;min-height:18px" id="swmsg"></div>`;
    $('#swok').onclick=()=>{
      const v=$('#swin').value.trim();
      if(v.length<2){$('#swmsg').textContent='اكتب كلمة';return}
      if(!diffOne(cur,v)){$('#swmsg').textContent='لازم تغيّر حرف واحد بس وبنفس عدد الحروف';return}
      if(used.indexOf(v)>=0){$('#swmsg').textContent='الكلمة دي اتقالت';return}
      used.push(v);cur=v;turn=(turn+1)%ps.length;go();
    };
    $('#swno').onclick=()=>{alive[turn]=false;turn=(turn+1)%ps.length;go()};
  };
  window.__gswitch=()=>({si,turn,cur,used:used.slice(),alive:alive.slice(),seeds:seeds.slice(),sc:sc.slice(),ps:ps.slice(),go,start,el});
  start();
}));

/* ---------- ٤١) الكلمة المخفية ---------- */
const GRP_HIDE=[['مدرسة','مكان بيتعلم فيه العيال'],['تليفون','بنكلم بيه الناس'],['بحر','مايه مالحة وكبيرة'],['مفتاح','بنفتح بيه الباب'],['شمعة','بتنوّر لما النور يقطع']];
add('grphidden','الكلمة المخفية','', 'ألعاب جماعية','تلميح و٦ حروف ملخبطة — اللي يعرف الكلمة يكتبها وياخد نقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const items=shuffle(GRP_HIDE.slice()).slice(0,3);
  let ii=0;
  const scramble=w=>shuffle(w.split('')).join(' ');
  const go=()=>{
    if(ii>=items.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الكلمات');return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">تلميح</div><div class="big gold" style="line-height:1.6">${esc(items[ii][1])}</div><div class="big" style="margin-top:8px;letter-spacing:4px">${esc(scramble(items[ii][0]))}</div></div><div class="panel"><input class="search" id="hdin" placeholder="اكتب الكلمة" style="margin:6px 0"></div><div class="row"><button class="btn" id="hdok" style="flex:1">تحقق</button><button class="btn alt" id="hdskip" style="flex:1">وريني الإجابة</button></div><div class="panel" style="text-align:center;min-height:18px" id="hdmsg"></div>`;
    $('#hdok').onclick=()=>{
      const v=$('#hdin').value.trim();
      if(v===items[ii][0]){
        el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big gold">${esc(items[ii][0])}</div><div class="muted">صح! مين اللي قالها؟</div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">${esc(p)}</button>`).join('')}<button class="opt" data-i="-1">محدش</button></div>`;
        $$('.opt',el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i>=0)sc[i]++;ii++;go()});
      } else {
        const m=$('#hdmsg');if(m)m.textContent='مش هي — جرّب تاني';
      }
    };
    $('#hdskip').onclick=()=>{
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">${esc(items[ii][1])}</div><div class="big gold">${esc(items[ii][0])}</div></div><div class="row"><button class="btn" id="hdnext" style="flex:1">الكلمة اللي بعدها</button></div>`;
      $('#hdnext').onclick=()=>{ii++;go()};
    };
  };
  window.__ghidden=()=>({ii,items:items.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٤٢) مين ده؟ ---------- */
const GRP_WHO=['لاعب كورة مشهور','ممثل مصري','مطرب','شخصية كرتون','مذيع'];
add('grpwho','مين ده؟','', 'ألعاب جماعية','واحد بيوصف شخصية مشهورة من غير ما يقول اسمها والباقي يخمّنوا — اللي يعرف بياخد نقطة',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  const kinds=shuffle(GRP_WHO.slice()).slice(0,4);
  let ki=0,actor=0;
  const go=()=>{
    if(ki>=kinds.length){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الشخصيات');return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">الدور ${arNum(ki+1)} من ${arNum(kinds.length)}</div><div class="big gold">${esc(kinds[ki])}</div><div class="muted" style="margin-top:6px">اللي بيوصف: <b>${esc(ps[actor])}</b> — من غير ما يقول الاسم</div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">${esc(p)} عرف</button>`).join('')}<button class="opt" data-i="-1">محدش عرف</button></div>`;
    $$('.opt',el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i>=0)sc[i]++;ki++;actor=(actor+1)%ps.length;go()});
  };
  window.__gwho=()=>({ki,actor,kinds:kinds.slice(),sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));

/* ---------- ٤٣) متجمّد ---------- */
add('grpfreeze','متجمّد','', 'ألعاب جماعية','الموسيقى بتشتغل والكل بيرقص، وأول ما تقف كل واحد يتجمّد مكانه — اللي يتحرك يخرج',el=>needPlayers(2,()=>{
  const ps=[...players()],sc=ps.map(()=>0);
  let round=0,stop=null,playing=false;
  const go=()=>{
    if(round>=3){el.innerHTML=grpBoard(ps,sc)+grpEnd(ps,sc,'خلصت الجولات');return}
    el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">الجولة ${arNum(round+1)} من ٣</div><div class="big gold" id="fzstate">${playing?'الموسيقى شغالة — ارقصوا':'استنوا الموسيقى'}</div><div class="muted" style="margin-top:6px">أول ما الموسيقى تقف: تجمّدوا</div></div><div class="row"><button class="btn" id="fzgo" style="flex:1">${playing?'وقّف الموسيقى':'شغّل الموسيقى'}</button></div><div id="fzvote"></div>`;
    $('#fzgo').onclick=()=>{
      if(!playing){
        playing=true;
        try{SFX.startMusic()}catch(e){}
        go();
        return;
      }
      playing=false;
      try{SFX.stopMusic()}catch(e){}
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="big gold">تجمّدوا!</div><div class="muted">مين اتحرك؟</div></div><div class="opts">${ps.map((p,i)=>`<button class="opt" data-i="${i}">${esc(p)} اتحرك</button>`).join('')}<button class="opt" data-i="-1">محدش اتحرك</button></div>`;
      $$('.opt',el).forEach(b=>b.onclick=()=>{
        const i=+b.dataset.i;
        if(i>=0){ps.forEach((_,k)=>{if(k!==i)sc[k]++})}
        round++;go();
      });
    };
  };
  window.__gfreeze=()=>({round,playing,sc:sc.slice(),ps:ps.slice(),go,el});
  go();
}));
