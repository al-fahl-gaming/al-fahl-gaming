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
      el.innerHTML=grpBoard(ps,sc)+`<div class="panel" style="text-align:center"><div class="muted">مرّر الموبايل لـ</div><div class="big gold">${esc(ps[pi])}</div><div class="muted">${esc(rounds[ri].q)}</div></div><div class="opts">${items.map((it,k)=>`<button class="opt" data-i="${k}" ${picked.includes(it)?'style="opacity:.35"':''}>${picked.indexOf(it)>=0?(picked.indexOf(it)+1)+'. ':''}}${esc(it)}</button>`).join('')}</div>`;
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
