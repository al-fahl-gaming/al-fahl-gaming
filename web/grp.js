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
