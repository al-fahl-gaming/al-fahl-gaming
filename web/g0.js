window.GAMES=window.GAMES||[];
const add=(id,name,icon,cat,desc,run)=>GAMES.push({id,name,icon,cat,desc,run});

/* ===== أدوات مشتركة: توقيع بالإصبع + قوائم اختيار + عدادات ===== */
function signPad(el,name,done,label){
  el.innerHTML=`<div class="panel"><div class="muted">${label||'امضي باسمك بإصبعك عشان تشوف دورك ✍️'}</div><div class="big gold">${esc(name)}</div></div>
  <div class="row"><canvas id="sg" width="320" height="190" style="width:100%;max-width:340px;background:#fffdf5;touch-action:none;border-radius:16px;border:3px dashed #ffb300"></canvas></div>
  <div class="row"><button class="btn sm alt" id="sc">مسح 🧽</button><button class="btn sm" id="so" disabled style="opacity:.4">تأكيد ✅</button></div><div class="muted" id="sh" style="text-align:center">ارسم أي توقيع أو اكتب اسمك</div>`;
  const cv=$('#sg'),c=cv.getContext('2d');let ink=0,last=null,down=false;
  c.lineWidth=5;c.lineCap='round';c.lineJoin='round';c.strokeStyle='#1a1040';
  const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
  const on=()=>{const b=$('#so');if(ink>=160){b.disabled=false;b.style.opacity=1;$('#sh').textContent='تمام! اضغط تأكيد'}};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();down=true;last=pt(e);try{cv.setPointerCapture(e.pointerId)}catch(x){}c.beginPath();c.arc(last[0],last[1],2,0,7);c.fill()});
  cv.addEventListener('pointermove',e=>{if(!down)return;e.preventDefault();const p=pt(e);c.beginPath();c.moveTo(last[0],last[1]);c.lineTo(p[0],p[1]);c.stroke();ink+=Math.hypot(p[0]-last[0],p[1]-last[1]);last=p;on()});
  const up=()=>{down=false};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  $('#sc').onclick=()=>{c.clearRect(0,0,320,190);ink=0;const b=$('#so');b.disabled=true;b.style.opacity=.4;$('#sh').textContent='ارسم أي توقيع أو اكتب اسمك'};
  $('#so').onclick=()=>{if(ink>=160)done()};
}
function scratchCard(el,name,secret,next,btn,hideName){
  el.innerHTML=(hideName?'':`<div class="panel"><div class="muted">مرّر الموبايل إلى</div><div class="big gold">${esc(name)}</div></div>`)+`<div class="muted" style="text-align:center">إفرك الكارت بإصبعك عشان تشوف 👇</div>
  <div style="position:relative;width:100%;max-width:340px;height:230px;margin:10px auto"><div class="reveal" style="position:absolute;inset:0;margin:0;background:#1d1040;border-style:solid;padding:8px">${secret}</div><canvas id="sc" width="340" height="230" style="position:absolute;inset:0;width:100%;height:100%;touch-action:none;border-radius:20px;background:transparent;transition:opacity .5s"></canvas></div><div class="bar" style="max-width:340px;margin:8px auto"><i id="sb" style="width:0"></i></div><div id="pc" class="muted" style="text-align:center">إفرك الكارت لحد ما يظهر دورك</div><div id="nxw"></div>`;
  const cv=$('#sc'),c=cv.getContext('2d',{willReadFrequently:true});
  const gr=c.createLinearGradient(0,0,340,230);gr.addColorStop(0,'#b9b9c9');gr.addColorStop(.5,'#e8e8f2');gr.addColorStop(1,'#9a9ab0');c.fillStyle=gr;c.fillRect(0,0,340,230);
  c.fillStyle='#6b6b85';c.font='bold 26px sans-serif';c.textAlign='center';c.direction='rtl';for(let y=45;y<230;y+=60)c.fillText('✨ إفرك هنا ✨',170,y);
  c.globalCompositeOperation='destination-out';c.lineWidth=46;c.lineCap='round';c.lineJoin='round';
  let down=false,last=null,mv=0,done=false;
  const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*340/r.width,(e.clientY-r.top)*230/r.height]};
  const pct=()=>{const d=c.getImageData(0,0,340,230).data;let t=0,n=0;for(let y=0;y<230;y+=6)for(let x=0;x<340;x+=6){n++;if(d[(y*340+x)*4+3]<40)t++}return t/n};
  const check=()=>{if(done)return;const p=pct();$('#pc').textContent='اتكشف '+Math.round(Math.min(1,p/.45)*100)+' من 100';$('#sb').style.width=Math.min(100,p/.45*100)+'%';if(p>=.45){done=true;cv.style.opacity=0;cv.style.pointerEvents='none';$('#pc').textContent='';$('#nxw').innerHTML=`<button class="btn alt" id="nx">${btn||'إخفاء وتمرير للتالي 🙈'}</button>`;$('#nx').onclick=next;beep(700,.1)}};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();down=true;last=pt(e);try{cv.setPointerCapture(e.pointerId)}catch(x){}c.beginPath();c.arc(last[0],last[1],23,0,7);c.fill()});
  cv.addEventListener('pointermove',e=>{if(!down)return;e.preventDefault();const p=pt(e);c.beginPath();c.moveTo(last[0],last[1]);c.lineTo(p[0],p[1]);c.stroke();last=p;if(++mv%4===0)check()});
  const up=()=>{down=false;check()};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
}
function revealFor(el,name,secret,next,btn){scratchCard(el,name,secret,next,btn,false)}
function pickList(el,title,sub,items,cb){
  el.innerHTML=`<div class="panel"><div class="big" style="line-height:1.6">${title}</div><div class="muted">${sub||''}</div></div><div class="opts">${items.map(it=>`<button class="opt" data-i="${it.i}">${esc(it.t)}</button>`).join('')}</div>`;
  $$('.opt',el).forEach(b=>b.onclick=()=>cb(+b.dataset.i));
}
const stp=(k,v)=>`<button class="btn sm alt" data-k="${k}" data-d="-1">−</button><b class="big gold" style="margin:0 10px">${v}</b><button class="btn sm alt" data-k="${k}" data-d="1">+</button>`;
function wireStp(el,cfg,lim,redraw){$$('button[data-k]',el).forEach(b=>b.onclick=()=>{const k=b.dataset.k;cfg[k]=Math.max(lim[k][0],Math.min(lim[k][1],cfg[k]+ +b.dataset.d));redraw()})}
const chips=(ps,dead)=>ps.map((p,i)=>`<span class="chip" style="${dead&&dead[i]?'opacity:.4;text-decoration:line-through':''}">${esc(p)}</span>`).join('');

/* ===== من الجاسوس (أسئلة + توقيع + تصويت) ===== */
const SPY_WORDS=['مطعم','مستشفى','مدرسة','مطار','شاطئ','سينما','ملعب كرة','مسجد','سوبر ماركت','حديقة حيوان','قطار','فندق','سيرك','مزرعة','بنك','صالون حلاقة','جيم','كافيه نت','مدينة ملاهي','محطة بنزين','مول','جامعة','سفينة','مخبز'];
add('spy','من الجاسوس؟','🕵️','ألعاب جماعية','توقيع + أسئلة + تصويت',el=>needPlayers(3,()=>{
  const ps=[...players()],n=ps.length,maxS=Math.max(1,Math.floor(n/2));
  const cfg=Object.assign({spies:1,q:2},store.get('spycfg',{}));cfg.spies=Math.min(cfg.spies,maxS);
  const setup=()=>{store.set('spycfg',cfg);
    el.innerHTML=`<div class="panel"><div class="big">إعدادات الجولة</div><div>${chips(ps)}</div></div>
    <div class="panel row" style="justify-content:space-between"><b>عدد الجواسيس</b><span>${stp('spies',cfg.spies)}</span></div>
    <div class="panel row" style="justify-content:space-between"><b>أسئلة لكل لاعب</b><span>${stp('q',cfg.q)}</span></div>
    <p class="muted" style="text-align:center">كل لاعب بيفرك كارت عشان يعرف دوره، وبعدين كل واحد يسأل ${cfg.q} أسئلة لحد، وبعدها تصويت.</p><button class="btn" id="go">ابدأ 🕵️</button>`;
    wireStp(el,cfg,{spies:[1,maxS],q:[1,5]},setup);$('#go').onclick=start};
  let word,spies,i;
  const start=()=>{word=pick(SPY_WORDS);spies=shuffle([...Array(n).keys()]).slice(0,cfg.spies);i=0;rev()};
  const rev=()=>{if(i>=n)return asks();
    const sp=spies.includes(i);
    revealFor(el,ps[i],sp?`<div class="huge">🕵️</div><div class="big bad">أنت جاسوس!</div><div class="muted">اعرف المكان من أسئلتهم وماتتكشفش</div>`:`<div class="big good">🙂 أنت مواطن</div><div class="muted">المكان السري</div><div class="huge gold" style="font-size:44px">${word}</div>`,()=>{i++;rev()})};
  const asks=()=>{let list=[];ps.forEach((p,a)=>{const others=shuffle([...Array(n).keys()].filter(x=>x!==a));for(let k=0;k<cfg.q;k++)list.push([a,others[k%others.length]])});
    list=shuffle(list);let k=0;
    const show=()=>{if(k>=list.length)return vote();const [a,t]=list[k];
      el.innerHTML=`<div class="panel"><div class="muted">سؤال ${k+1} من ${list.length}</div><div class="big" style="line-height:1.9"><span class="gold">${esc(ps[a])}</span> يسأل <span class="gold">${esc(ps[t])}</span></div><div class="muted">اسأل سؤال عن المكان ولا تكشفه 🤫</div></div><button class="btn" id="nx">${k+1<list.length?'السؤال التالي':'خلصت الأسئلة، يلا التصويت'}</button>`;
      $('#nx').onclick=()=>{k++;show()}};show()};
  const vote=()=>{const votes=Array(n).fill(0);let v=0;
    const step=()=>{if(v>=n)return result();
      pickList(el,`${esc(ps[v])}، مين تشك إنه الجاسوس؟`,`صوت ${v+1} من ${n} · اختيارك سرّي`,ps.map((p,k)=>({i:k,t:p})).filter(o=>o.i!==v),k=>{votes[k]++;v++;step()})};step();
    const result=()=>{const mx=Math.max(...votes),top=votes.map((c,k)=>c===mx?k:-1).filter(k=>k>=0),caught=top.length===1&&spies.includes(top[0]);
      el.innerHTML=`<div class="panel"><div class="big">نتيجة التصويت</div>${ps.map((p,k)=>`<div class="row" style="justify-content:space-between;margin:6px 0"><span>${esc(p)} ${spies.includes(k)?'🕵️':''}</span><b class="gold">${votes[k]} صوت</b></div>`).join('')}</div>
      <div class="panel pop"><div class="muted">الجواسيس كانوا</div><div class="big bad">${spies.map(k=>esc(ps[k])).join(' و ')}</div><div class="muted">والمكان: <b class="gold">${word}</b></div><div class="huge">${caught?'🎉':'😈'}</div><div class="big">${caught?'المواطنين كسبوا! اتمسك الجاسوس':top.length>1?'تعادل في التصويت، الجواسيس كسبوا':'التصويت وقع على بريء، الجواسيس كسبوا'}</div></div><button class="btn" id="a">جولة جديدة</button>`;
      $('#a').onclick=()=>openGame('spy');beep(caught?900:250,.3)}};
  setup();
}));

/* ===== مافيا ===== */
add('mafia','مافيا','🔪','ألعاب جماعية','توقيع + ليل ونهار + تصويت',el=>needPlayers(5,()=>{
  const ps=[...players()],n=ps.length,maxM=Math.max(1,Math.floor((n-1)/3)+ (n>=8?1:0));
  const cfg=Object.assign({m:1,doc:1,det:n>=6?1:0},store.get('mafcfg',{}));cfg.m=Math.min(cfg.m,maxM);
  const setup=()=>{store.set('mafcfg',cfg);
    el.innerHTML=`<div class="panel"><div class="big">إعدادات المافيا</div><div>${chips(ps)}</div></div>
    <div class="panel row" style="justify-content:space-between"><b>عدد المافيا</b><span>${stp('m',cfg.m)}</span></div>
    <div class="panel row" style="justify-content:space-between"><b>💉 دكتور</b><button class="btn sm ${cfg.doc?'':'alt'}" id="d">${cfg.doc?'موجود':'مش موجود'}</button></div>
    <div class="panel row" style="justify-content:space-between"><b>🔎 محقق</b><button class="btn sm ${cfg.det?'':'alt'}" id="t">${cfg.det?'موجود':'مش موجود'}</button></div>
    <p class="muted" style="text-align:center">الباقي مواطنين 🙂. الموبايل هو الراوي: بيقولك مين يصحى وبيعدّ الأصوات.</p><button class="btn" id="go">وزّع الأدوار 🎭</button>`;
    wireStp(el,cfg,{m:[1,maxM]},setup);$('#d').onclick=()=>{cfg.doc^=1;setup()};$('#t').onclick=()=>{cfg.det^=1;setup()};$('#go').onclick=start};
  const RN={M:'🔪 مافيا',D:'💉 دكتور',T:'🔎 محقق',C:'🙂 مواطن'};
  const DS={M:'اقتل واحد كل ليلة من غير ما حد يكشفك',D:'كل ليلة اختار واحد تنقذه من القتل',T:'كل ليلة اختار واحد وهتعرف هو مافيا ولا لأ',C:'اكتشف المافيا وصوّت عليهم في النهار'};
  let roles,alive,round;
  const start=()=>{const base=[...Array(cfg.m).fill('M')];if(cfg.doc)base.push('D');if(cfg.det)base.push('T');while(base.length<n)base.push('C');roles=shuffle(base);alive=Array(n).fill(true);round=1;let i=0;
    const rev=()=>{if(i>=n){el.innerHTML=`<div class="panel"><div class="huge">✅</div><div class="big">كله عرف دوره</div><p class="muted">الكل يقعد وييجي الليل. الراوي هو الموبايل.</p></div><button class="btn" id="n">ابدأ الليلة الأولى 🌙</button>`;$('#n').onclick=night;return}
      const r=roles[i],mates=r==='M'?ps.filter((p,k)=>roles[k]==='M'&&k!==i):[];
      revealFor(el,ps[i],`<div class="muted">أنت</div><div class="huge" style="font-size:46px">${RN[r]}</div><div class="muted">${DS[r]}</div>${mates.length?`<div class="muted">زمايلك: <b class="gold">${mates.map(esc).join('، ')}</b></div>`:''}`,()=>{i++;rev()})};rev()};
  const al=()=>ps.map((_,k)=>k).filter(k=>alive[k]);
  const win=()=>{const m=al().filter(k=>roles[k]==='M').length,c=al().length-m;return m===0?'C':m>=c?'M':null};
  const end=w=>{el.innerHTML=`<div class="panel pop"><div class="huge">${w==='C'?'🎉':'😈'}</div><div class="big">${w==='C'?'المواطنين كسبوا!':'المافيا كسبوا!'}</div></div><div class="panel">${ps.map((p,k)=>`<div class="row" style="justify-content:space-between;margin:5px 0;${alive[k]?'':'opacity:.5'}"><span>${esc(p)}</span><b>${RN[roles[k]]}</b></div>`).join('')}</div><button class="btn" id="a">لعبة جديدة</button>`;$('#a').onclick=()=>openGame('mafia');beep(w==='C'?900:250,.4)};
  const hdr=()=>`<div style="text-align:center">${chips(ps,alive.map(a=>!a))}</div>`;
  const night=()=>{let kill=-1,save=-1;
    el.innerHTML=hdr()+`<div class="panel"><div class="huge">🌙</div><div class="big">الليلة ${round}</div><div class="muted">الراوي: "الكل يغمض عينيه ويبعد عن الموبايل"</div></div><button class="btn" id="g">المافيا تصحى 🔪</button>`;
    $('#g').onclick=()=>pickList(el,'🔪 المافيا: اختاروا الضحية','باقي اللاعبين عيونهم مقفولة',al().filter(k=>roles[k]!=='M').map(k=>({i:k,t:ps[k]})),k=>{kill=k;doctor()});
    const doctor=()=>{if(!(cfg.doc&&al().some(k=>roles[k]==='D')))return detective();
      el.innerHTML=`<div class="panel"><div class="huge">💉</div><div class="muted">الراوي: "المافيا تنام. الدكتور يصحى"</div></div><button class="btn" id="g">الدكتور صحي</button>`;
      $('#g').onclick=()=>pickList(el,'💉 الدكتور: مين تنقذ الليلة؟','',al().map(k=>({i:k,t:ps[k]})),k=>{save=k;detective()})};
    const detective=()=>{if(!(cfg.det&&al().some(k=>roles[k]==='T')))return morning();
      el.innerHTML=`<div class="panel"><div class="huge">🔎</div><div class="muted">الراوي: "الدكتور ينام. المحقق يصحى"</div></div><button class="btn" id="g">المحقق صحي</button>`;
      $('#g').onclick=()=>pickList(el,'🔎 المحقق: مين تشك فيه؟','',al().filter(k=>roles[k]!=='T').map(k=>({i:k,t:ps[k]})),k=>{
        el.innerHTML=`<div class="panel pop"><div class="big">${esc(ps[k])}</div><div class="huge">${roles[k]==='M'?'🔪':'🙂'}</div><div class="big ${roles[k]==='M'?'bad':'good'}">${roles[k]==='M'?'مافيا!':'مش مافيا'}</div></div><button class="btn" id="n">تمام، المحقق ينام</button>`;$('#n').onclick=morning})};
    const morning=()=>{const died=kill>=0&&kill!==save?kill:-1;if(died>=0)alive[died]=false;
      el.innerHTML=hdr()+`<div class="panel pop"><div class="huge">☀️</div><div class="big">صباح الخير، الكل يفتح عينيه</div>${died>=0?`<div class="big bad" style="margin-top:10px">💀 ${esc(ps[died])} اتقتل الليلة</div><div class="muted">وكان ${RN[roles[died]]}</div>`:`<div class="big good" style="margin-top:10px">محدش مات الليلة 😮</div>`}</div><button class="btn" id="n">كمّل</button>`;
      $('#n').onclick=()=>{const w=win();if(w)return end(w);discuss()}};
  };
  const discuss=()=>{el.innerHTML=hdr()+`<div class="panel"><div class="big">💬 وقت النقاش</div><div class="huge" id="t">2:00</div><div class="muted">اتناقشوا مين المافيا</div></div><button class="btn" id="v">بدء التصويت 🗳️</button>`;
    countdown(120,t=>{const e=$('#t');if(e)e.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')},()=>beep(300,.5));$('#v').onclick=voting};
  const voting=()=>{const a=al(),votes=Array(n).fill(0);let v=0;
    const step=()=>{if(v>=a.length)return tally();const me=a[v];
      pickList(el,`${esc(ps[me])}، صوّت على اللي تشك فيه`,`صوت ${v+1} من ${a.length} · سرّي`,a.filter(k=>k!==me).map(k=>({i:k,t:ps[k]})),k=>{votes[k]++;v++;step()})};step();
    const tally=()=>{const mx=Math.max(...votes),top=votes.map((c,k)=>c===mx&&mx>0?k:-1).filter(k=>k>=0);let out=-1;if(top.length===1){out=top[0];alive[out]=false}
      el.innerHTML=`<div class="panel"><div class="big">نتيجة التصويت</div>${a.map(k=>`<div class="row" style="justify-content:space-between;margin:6px 0"><span>${esc(ps[k])}</span><b class="gold">${votes[k]}</b></div>`).join('')}</div><div class="panel pop">${out>=0?`<div class="big bad">${esc(ps[out])} طلع بره 🚪</div><div class="muted">وكان ${RN[roles[out]]}</div>`:'<div class="big">تعادل! محدش خرج</div>'}</div><button class="btn" id="n">كمّل</button>`;
      $('#n').onclick=()=>{const w=win();if(w)return end(w);round++;night()}}};
  setup();
}));

/* ===== عجلة الحظ (اختيارات حرة) ===== */
add('wheel','عجلة الحظ','🎡','ألعاب جماعية','اكتب أي اختيارات: أسماء أو أشياء، ولف العجلة وهي تختار',el=>{
  const DEF=['بيتزا','برجر','كشري','شاورما'];
  const COL=['#ff5252','#ffb300','#40c4ff','#69f0ae','#e040fb','#ff6e40','#7c4dff','#ffd740','#26c6da','#ec407a'];
  const ST=`<style>
#whwrap{position:relative;width:100%;max-width:318px;margin:0 auto}
#whwrap canvas{display:block;width:100%;height:auto;border-radius:50%;box-shadow:0 12px 28px #0009}
#whptr{position:absolute;top:-3px;left:50%;transform:translateX(-50%);width:0;height:0;border-left:11px solid transparent;border-right:11px solid transparent;border-top:19px solid #ffd54a;filter:drop-shadow(0 2px 4px #000a);z-index:3}
#whchips{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px;justify-content:center}
#whchips span{display:inline-flex;align-items:center;gap:4px;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.16);border-radius:14px;padding:3px 4px 3px 8px;font-size:12.5px;color:#efe9ff}
#whchips span button{border:0;background:rgba(255,255,255,.14);color:#fff;width:20px;height:20px;border-radius:50%;font-family:inherit;font-size:12px;line-height:1;padding:0}
</style>`;
  let items=store.get('wheelItems',DEF.slice());
  if(!Array.isArray(items)||!items.length)items=DEF.slice();
  items=items.filter(x=>typeof x==='string'&&x.trim()).slice(0,24);
  let hist=store.get('wheelwin',[]);if(!Array.isArray(hist))hist=[];
  let spins=+(store.get('wheelspins',0)||0);
  let rot=0,spinning=false,winner=-1,frames=0,HOLD=false;
  const save=()=>store.set('wheelItems',items);
  const ok=alive();
  const segs=()=>Math.max(2,items.length);
  const idxAt=r=>{const n=segs(),s=2*Math.PI/n;return Math.floor((((-r)%(2*Math.PI))+2*Math.PI)%(2*Math.PI)/s)%n};
  const paint=()=>{
    const cv=$('#cv');if(!cv)return;
    const g=cv.getContext('2d'),W=340,C=170,R=160;
    g.clearRect(0,0,W,W);
    if(items.length<2){
      g.beginPath();g.arc(C,C,R+6,0,7);g.fillStyle='#2a1c56';g.fill();
      g.fillStyle='#ffffffcc';g.font='bold 15px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
      g.fillText('ضيف اختيارين على الأقل',C,C);
      return;
    }
    g.beginPath();g.arc(C,C,R+6,0,7);g.fillStyle='#2a1c56';g.fill();
    const n=segs(),s=2*Math.PI/n;
    for(let i=0;i<n;i++){
      const a=rot+i*s-Math.PI/2;
      g.beginPath();g.moveTo(C,C);g.arc(C,C,R,a,a+s);g.closePath();
      g.fillStyle=COL[i%COL.length];g.fill();
      g.strokeStyle='rgba(18,10,42,.85)';g.lineWidth=2;g.stroke();
    }
    g.save();g.direction='rtl';
    for(let i=0;i<n;i++){
      const mid=rot+i*s-Math.PI/2+s/2;
      const txt=items[i]||'';
      const flip=Math.cos(mid)<0;
      g.save();g.translate(C,C);g.rotate(flip?mid+Math.PI:mid);
      g.fillStyle='#fff';g.font='bold 17px system-ui,sans-serif';g.textAlign=flip?'left':'right';g.textBaseline='middle';
      g.shadowColor='#000';g.shadowBlur=4;
      const t=txt.length>12?txt.slice(0,11)+'…':txt;
      g.fillText(t,flip?-(R-16):(R-16),0);
      g.restore();
    }
    g.restore();
    g.beginPath();g.arc(C,C,26,0,7);g.fillStyle='#120a2a';g.fill();
    g.beginPath();g.arc(C,C,26,0,7);g.strokeStyle='#ffd54a';g.lineWidth=3;g.stroke();
    g.fillStyle='#ffd54a';g.font='bold 12px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
    g.fillText('الفحل',C,C+1);
  };
  const meta=()=>{
    const e=$('#whmeta');if(!e)return;
    e.innerHTML='لفيت <b class="gold">'+spins+'</b> مرة'+(hist.length?(' · آخر الفايزين: <b class="gold">'+esc(hist.slice(0,4).join(' · '))+'</b>'):'');
  };
  const draw=()=>{
    const win=winner>=0&&items[winner]?items[winner]:'';
    el.innerHTML=ST+
      (win?('<div id="whend" class="panel" style="text-align:center;padding:12px 10px;margin-bottom:8px;border:1px solid rgba(255,213,74,.35)">'+
        '<div class="muted" style="font-size:12.5px">الفايز</div>'+
        '<div class="huge gold" style="font-size:40px;line-height:1.2">'+esc(win)+'</div>'+
        '<button class="btn sm alt" id="whrm" style="margin-top:8px">شيل الفايز من العجلة</button>'+
      '</div>'):'')+
      '<div id="whwrap"><canvas id="cv" width="340" height="340"></canvas><div id="whptr"></div></div>'+
      '<button class="btn" id="whsp" style="margin-top:10px'+(items.length<2?';opacity:.45':'')+'"'+(items.length<2?' disabled':'')+'>لف العجلة</button>'+
      '<div class="muted" id="whmeta" style="text-align:center;font-size:11.5px;margin-top:6px"></div>'+
      '<div class="panel" style="margin-top:10px;padding:10px 12px">'+
        '<div class="row" style="gap:6px"><input class="t" id="whnm" placeholder="اكتب اختيار جديد" maxlength="24" style="flex:1 1 0;min-width:0"><button class="btn sm" id="whad" style="margin:0;flex:0 0 auto;padding:0 14px">ضيف</button></div>'+
        '<div id="whchips"></div>'+
        '<div class="row" style="gap:6px;margin-top:8px"><button class="btn sm alt" id="whfr" style="flex:1 1 0;white-space:nowrap;font-size:12.5px;margin:0">ضيف الأصحاب</button><button class="btn sm alt" id="whcl" style="flex:1 1 0;white-space:nowrap;font-size:12.5px;margin:0">مسح الكل</button></div>'+
      '</div>';
    paint();meta();
    const sp=$('#whsp');if(sp)sp.onclick=()=>spin();
    const rm=$('#whrm');if(rm)rm.onclick=()=>{if(winner<0)return;items.splice(winner,1);winner=-1;save();draw()};
    const ad=$('#whad');if(ad)ad.onclick=addI;
    const nm=$('#whnm');if(nm)nm.onkeydown=e=>{if(e.key==='Enter')addI()};
    const fr=$('#whfr');if(fr)fr.onclick=()=>{const ps=players();if(!ps.length)return openPlayers(()=>{});ps.forEach(p=>{if(items.indexOf(p)<0&&items.length<24)items.push(p)});save();draw()};
    const cl=$('#whcl');if(cl)cl.onclick=()=>{items=[];winner=-1;save();draw()};
    const chips=$('#whchips');
    if(chips){
      chips.innerHTML=items.map((p,i)=>'<span>'+esc(p)+'<button data-i="'+i+'">×</button></span>').join('');
      $$('#whchips button',el).forEach(b=>b.onclick=()=>{items.splice(+b.dataset.i,1);winner=-1;save();draw()});
    }
  };
  const addI=()=>{
    const nm=$('#whnm');if(!nm)return;
    const v=nm.value.trim();
    if(v&&items.length<24){items.push(v);save();nm.value='';winner=-1;draw()}
    try{nm.focus()}catch(e){}
  };
  const spin=()=>{
    if(spinning||items.length<2)return;
    spinning=true;winner=-1;
    const n=items.length,sg=Math.PI*2/n;
    const pick=Math.floor(Math.random()*n);
    const jitter=(Math.random()*0.5-0.25)*sg;
    const start=rot,turns=5+Math.floor(Math.random()*3);
    let delta=(-(pick*sg+sg/2)+jitter)-start;
    delta=((delta%(Math.PI*2))+Math.PI*2)%(Math.PI*2);
    const total=Math.PI*2*turns+delta;
    const D=34;frames=0;
    const step=()=>{
      if(!ok())return;
      frames++;
      const k=Math.min(1,frames/D),e2=1-Math.pow(1-k,3);
      rot=start+total*e2;
      paint();
      if(k<1){later(28,step);return}
      spinning=false;
      if(HOLD)return;
      const i2=idxAt(rot);
      winner=i2;
      spins++;store.set('wheelspins',spins);
      hist=[items[i2]].concat(hist).slice(0,5);store.set('wheelwin',hist);
      try{beep(820,.22)}catch(e){}
      draw();
    };
    step();
  };
  window.__wh={
    state:()=>({items:items.slice(),rot,spinning,winner,win:winner>=0?items[winner]:'',idx:idxAt(rot),spins,hist:hist.slice(),frames}),
    spin:()=>{spin();return true},
    add:v=>{const nm=$('#whnm');if(nm){nm.value=v;addI()}return true},
    remove:i2=>{items.splice(i2,1);winner=-1;save();draw();return true},
    clear:()=>{items=[];winner=-1;save();draw();return true},
    setRot:v=>{rot=v;paint();return true},
    hold:v=>{HOLD=!!v;return true}
  };
  draw();
});

add('cup','لعبة الكاسة','🥤','ألعاب ذكاء','فين الكورة؟ اتبع الكاسة الصح — فردي أو مع الأصحاب',el=>{
  const ok=alive();
  const BEST=()=>store.get('cupbest',0);
  let score=0,lives=3,level=1,prevBest=0,dead=false,lastLine='',lastBall=-1;
  const plCup=n=>n===0?'ولا كاسة':n===1?'كاسة واحدة':n===2?'كاستين':(n<=10?n+' كاسات':n+' كاسة');
  const plLvl=n=>n===1?'مستوى واحد':n===2?'مستويين':(n<=10?n+' مستويات':n+' مستوى');
  const hearts=n=>[0,1,2].map(i=>`<span style="display:inline-block;width:11px;height:11px;border-radius:50%;margin:0 2px;background:${i<n?'#ff6b6b':'#ffffff22'};box-shadow:${i<n?'0 0 8px #ff6b6b66':'none'}"></span>`).join('');
  const hud=()=>`<div class="panel row" style="justify-content:space-around;font-size:14px;padding:10px"><span>المستوى <b class="gold">${level}</b></span><span>النقاط <b class="gold">${score}</b></span><span>${hearts(lives)}</span></div>`;
  const css=`<style>.cupw{position:relative;margin:2px 0 0}.cupw .cupk{position:absolute;bottom:12px;transform:translateX(-50%);transition:left .14s linear,transform .14s ease;cursor:pointer;z-index:2}.cupw .cupk.up{transform:translateX(-50%) translateY(-46px)}.cupw .cupb{position:absolute;left:0;top:0;width:100%;height:100%;background:linear-gradient(180deg,#ffd54a,#ef7f00);clip-path:polygon(9% 0,91% 0,77% 100%,23% 100%);box-shadow:0 8px 18px #0006}.cupw .cupr{position:absolute;top:-5px;left:0;width:100%;height:13px;border-radius:7px;background:linear-gradient(180deg,#fff3c4,#ffb300);box-shadow:0 2px 6px #0005}.cupw .cupball{position:absolute;bottom:18px;border-radius:50%;transform:translateX(-50%);background:radial-gradient(circle at 34% 28%,#fff,#e6e6e6 42%,#9a9a9a);box-shadow:0 5px 12px #0008,inset -3px -4px 8px #0003;opacity:0;transition:left .12s linear,opacity .22s;z-index:1}</style>`;
  const round=async(hdr)=>{
    const n=level<4?3:level<8?4:5, t=Math.max(100,300-level*16), swaps=4+Math.min(12,level);
    el.innerHTML=css+hdr+`<div class="cupw" id="cw">${Array.from({length:n},(_,i)=>`<div class="cupk" data-i="${i}"><div class="cupb"></div><div class="cupr"></div></div>`).join('')}<div class="cupball" id="cupball"></div></div><div class="panel" id="cmsg" style="min-height:56px;display:flex;align-items:center;justify-content:center;padding:12px"><span class="muted">ركّز على الكاسة اللي فيها الكورة</span></div>`;
    const q=s=>el.querySelector(s);
    const cw=q('#cw'),cups=[...cw.querySelectorAll('.cupk')],bl=q('#cupball');
    const W=cw.clientWidth||328, cupW=Math.floor(Math.min(88,(W/n)*0.9)), cupH=Math.round(cupW*1.2);
    cups.forEach(c=>{c.style.width=cupW+'px';c.style.height=cupH+'px'});
    bl.style.width=bl.style.height=Math.round(cupW*0.44)+'px';
    cw.style.height=(cupH+72)+'px';
    const pos=[...Array(n).keys()],ball=rand(n);lastBall=ball;
    const place=()=>cups.forEach((c,i)=>c.style.left=((pos[i]+0.5)/n*100)+'%');
    const ballAt=()=>{bl.style.left=((pos[ball]+0.5)/n*100)+'%'};
    place();ballAt();
    bl.style.opacity=1;cups[ball].classList.add('up');
    await sleep(750);if(!ok())return null;
    cups[ball].classList.remove('up');await sleep(260);if(!ok())return null;
    bl.style.opacity=0;await sleep(180);if(!ok())return null;
    for(let k=0;k<swaps;k++){
      const a=rand(n);let b=rand(n);if(b===a)b=(a+1)%n;
      cups[a].classList.add('up');
      await sleep(Math.round(t*0.45));if(!ok())return null;
      const tmp=pos[a];pos[a]=pos[b];pos[b]=tmp;place();
      await sleep(Math.round(t*0.55));if(!ok())return null;
      cups[a].classList.remove('up');beep(340,.03);
      await sleep(30);
    }
    if(!ok())return null;
    ballAt();
    q('#cmsg').innerHTML='<b>فين الكورة؟ دوس على الكاسة</b>';
    const picked=await new Promise(res=>{cups.forEach((c,i)=>{c.onclick=()=>{cups.forEach(x=>x.onclick=null);res(i)}})});
    if(!ok())return null;
    const win=picked===ball;
    cups[ball].classList.add('up');bl.style.opacity=1;
    if(!win)cups[picked].classList.add('up');
    beep(win?900:200,win?.18:.4);
    q('#cmsg').innerHTML=win?'<b class="good" style="font-size:18px">صح! الكورة معاك</b>':`<b class="bad" style="font-size:18px">غلط — الكورة كانت في الكاسة ${pos[ball]+1}</b>`;
    await sleep(win?1000:1500);
    return win;
  };
  const over=()=>{
    dead=true;
    const rec=score>prevBest;
    if(rec&&score>BEST())store.set('cupbest',score);
    const bestNow=Math.max(+(BEST()||0),score);
    const title=rec?'رقم قياسي جديد!':'خلصت القلوب';
    const l1='عرفت '+plCup(score)+' صح';
    const l2='أحسن نتيجة عندك: '+plCup(bestNow);
    const l3='أعلى مستوى وصلت له: '+plLvl(level);
    lastLine='لعبة الكاسة · '+title+' · '+l1;
    el.innerHTML=`<div class="panel" id="cpCard" style="text-align:center;margin:0;padding:12px 10px">
      <div class="big good" id="cpT" style="font-size:17px">${title}</div>
      <div class="muted" id="cpL" style="font-size:12.5px;margin-top:5px;line-height:1.75">${l1}<br>${l2}<br>${l3}</div>
      <div style="display:flex;gap:8px;margin-top:10px">
        <button class="btn" id="cpA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
        <button class="btn alt" id="cpSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
      </div></div>`;
    el.querySelector('#cpA').onclick=()=>solo();
    el.querySelector('#cpSh').onclick=()=>shareResult('cup',lastLine);
  };
  const solo=async()=>{
    score=0;lives=3;level=1;dead=false;prevBest=+(BEST()||0);
    while(ok()&&!dead){
      const r=await round(hud());
      if(r===null)return;
      if(r){score++;level++;if(score>BEST())store.set('cupbest',score)}
      else{lives--;if(lives<=0){over();return}}
    }
  };
  const friends=()=>needPlayers(2,async()=>{
    const ps=[...players()],res=[];
    for(const p of ps){
      if(!ok())return;
      await new Promise(r=>{el.innerHTML=`<div class="panel"><div class="muted">دور</div><div class="big gold">${esc(p)}</div><div class="muted" style="font-size:13px;margin-top:6px">6 جولات — شوف مين هيعرف الكاسة أكتر</div></div><button class="btn" id="go">يلا ابدأ</button>`;el.querySelector('#go').onclick=r});
      if(!ok())return;
      let correct=0;
      for(let k=0;k<6;k++){
        level=Math.min(6,k+1);
        const r=await round(`<div class="panel row" style="justify-content:space-around;font-size:14px;padding:10px"><span>${esc(p)}</span><span>جولة <b class="gold">${k+1}/6</b></span><span>صح <b class="gold">${correct}</b></span></div>`);
        if(r===null)return;
        if(r)correct++;
      }
      res.push([p,correct]);
    }
    if(!ok())return;
    const sorted=[...res].sort((a,b)=>b[1]-a[1]);
    el.innerHTML=`<div class="panel pop"><div class="big gold">${esc(sorted[0][0])}</div><div class="muted">أكتر واحد عرف الكاسة</div></div><div class="panel">${sorted.map(([p,s],i)=>`<div class="row" style="justify-content:space-between;margin:6px 0"><span>${i+1}. ${esc(p)}</span><b class="gold">${s}/6</b></div>`).join('')}</div><button class="btn" id="a">تاني</button>`;
    el.querySelector('#a').onclick=()=>openGame('cup');
  });
  el.innerHTML=`<div class="panel"><div class="big">فين الكورة؟</div><div class="muted" style="font-size:13px;margin-top:8px;line-height:1.7">الكورة تحت كاسة واحدة. الكاسات بتتبدل بسرعة وعليك تتبعها. كل غلطة بتشيل قلب من 3، وكل ما تكسب المستوى بيصعب.</div></div><button class="btn" id="s">لعب فردي</button><button class="btn alt" id="f">مع الأصحاب</button><div class="muted" style="text-align:center;font-size:12px;margin-top:8px">أفضل نتيجة: <b class="gold">${BEST()}</b></div>`;
  el.querySelector('#s').onclick=()=>solo();
  el.querySelector('#f').onclick=()=>friends();
  window.__cp=()=>({score:()=>score,lives:()=>lives,level:()=>level,best:()=>BEST(),
    phase:()=>{const cps=[...el.querySelectorAll('.cupk')];if(cps.length)return cps[0].onclick?'pick':'anim';return el.querySelector('#cpCard')?'over':el.querySelector('#s')?'menu':'other'},
    n:()=>el.querySelectorAll('.cupk').length,
    cups:()=>[...el.querySelectorAll('.cupk')].map(c=>({i:+c.dataset.i,left:c.style.left,up:c.classList.contains('up')})),
    ball:()=>{const b=el.querySelector('#cupball');return b?b.style.left:null},
    ballIdx:()=>lastBall,
    ballVisible:()=>{const b=el.querySelector('#cupball');return !!b&&b.style.opacity==='1'},
    ballBox:()=>{const b=el.querySelector('#cupball');if(!b)return null;const r=b.getBoundingClientRect();const cs=getComputedStyle(b);return {w:Math.round(r.width),h:Math.round(r.height),op:cs.opacity,pos:cs.position,rad:cs.borderRadius}},
    pick:i=>{const c=el.querySelector('.cupk[data-i="'+i+'"]');if(c&&c.onclick)c.onclick()},
    msg:()=>{const m=el.querySelector('#cmsg');return m?m.textContent:''},
    over:()=>!!el.querySelector('#cpCard'),share:()=>!!el.querySelector('#cpSh'),
    card:()=>!!el.querySelector('#cpCard'),
    cardText:()=>{const c=el.querySelector('#cpCard');return c?c.innerText:''},
    cardFirst:()=>{const c=el.querySelector('#cpCard');return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
    line:()=>lastLine,
    storedBest:()=>+(BEST()||0),
    prevBest:()=>prevBest,
    finishNow:sc=>{if(typeof sc==='number')score=sc;lives=0;over();return true},
    width:()=>{const w=el.querySelector('#cw');return w?{sw:w.scrollWidth,cw:w.clientWidth}:null},
    solo:()=>solo()});
});

/* ===== XO ===== */
const LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function xoLine(b){for(const l of LINES){const [a,c,d]=l;if(b[a]&&b[a]===b[c]&&b[a]===b[d])return l}return null}
function xoWin(b){const l=xoLine(b);return l?b[l[0]]:b.includes(null)?null:'D'}
function xoBest(b,me,turn){const w=xoWin(b);if(w)return w==='D'?[0,-1]:[w===me?1:-1,-1];let best=turn===me?[-2,-1]:[2,-1];
  b.forEach((v,i)=>{if(v)return;b[i]=turn;const [s]=xoBest(b,me,turn==='X'?'O':'X');b[i]=null;if(turn===me?s>best[0]:s<best[0])best=[s,i]});return best}
add('xo','اكس أو (XO)','❌','ألعاب ذكاء','ضد الموبايل أو ضد صاحبك — ٣×٣ أو ٤×٤',el=>{
  const REC=store.get('xosc',{})||{};
  const recOf=k=>(REC[k]||{w:0,d:0,l:0});
  const saveRec=(k,f)=>{const r=recOf(k);r[f]=(r[f]||0)+1;REC[k]=r;store.set('xosc',REC)};
  const size=store.get('xosize',3)===4?4:3;
  const mkLines=n=>{const L=[];for(let r=0;r<n;r++){const row=[],col=[];for(let c=0;c<n;c++){row.push(r*n+c);col.push(c*n+r)}L.push(row);L.push(col)}
    const d1=[],d2=[];for(let i=0;i<n;i++){d1.push(i*n+i);d2.push(i*n+(n-1-i))}L.push(d1);L.push(d2);return L};
  const LINES=mkLines(size);
  const lineOf=b=>{for(const l of LINES){const f=b[l[0]];if(f&&l.every(i=>b[i]===f))return l}return null};
  const winOf=b=>{const l=lineOf(b);return l?b[l[0]]:b.includes(null)?null:'D'};
  const XS='<svg viewBox="0 0 100 100" style="width:74%;height:74%;display:block"><path d="M24 24 L76 76 M76 24 L24 76" fill="none" stroke="#ff6b6b" stroke-width="13" stroke-linecap="round"/></svg>';
  const OS='<svg viewBox="0 0 100 100" style="width:74%;height:74%;display:block"><circle cx="50" cy="50" r="29" fill="none" stroke="#5fb0ff" stroke-width="13"/></svg>';
  const menu=()=>{
    const tab=k=>`<button class="tab ${size===k?'on':''}" data-sz="${k}">${k}×${k}</button>`;
    const row=(k,label)=>'<div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid #ffffff14"><span class="muted">'+label+'</span><b>'+recOf(k).w+' فوز · '+recOf(k).d+' تعادل · '+recOf(k).l+' خسارة</b></div>';
    el.innerHTML=`<div class="panel" style="text-align:center;padding:12px 10px"><div class="big">اكس أو</div><div class="muted" style="font-size:12.5px;margin-top:4px">${size===3?'٣ في خط واحد تكسب':'٤ في خط واحد تكسب'}</div></div>`+
      `<div class="row" style="justify-content:center;margin-bottom:8px">${tab(3)}${tab(4)}</div>`+
      `<button class="btn" data-m="easy">ضد الموبايل (سهل)</button>`+
      `<button class="btn" data-m="hard">ضد الموبايل (صعب)</button>`+
      `<button class="btn alt" data-m="fr">ضد صاحبي</button>`+
      `<div class="panel" style="margin-top:10px;padding:8px 12px;font-size:13px">`+
      row(size+'-easy','ضد الموبايل سهل')+row(size+'-hard','ضد الموبايل صعب')+row(size+'-fr','ضد صاحبك')+
      `<button class="btn sm" id="xclr" style="margin-top:8px">صفّر السجل</button></div>`;
    $$('[data-sz]',el).forEach(b=>b.onclick=()=>{store.set('xosize',+b.dataset.sz);openGame('xo')});
    $$('button[data-m]',el).forEach(b=>b.onclick=()=>play(b.dataset.m));
    const c=$('#xclr',el);if(c)c.onclick=()=>{store.set('xosc',{});Object.keys(REC).forEach(k=>delete REC[k]);menu()};
  };
  const play=opp=>{
    const ok=alive(),N=size,key=N+'-'+opp,pc=opp!=='fr';
    let b=Array(N*N).fill(null),turn='X',starter='X',over=false,scored=false,hist=[];
    const free=()=>b.map((v,i)=>v?-1:i).filter(i=>i>=0);
    const bigAI=()=>{
      for(const l of LINES){const vs=l.map(i=>b[i]);if(vs.filter(v=>v==='O').length===N-1&&vs.filter(v=>!v).length===1)return l[vs.indexOf(null)]}
      for(const l of LINES){const vs=l.map(i=>b[i]);if(vs.filter(v=>v==='X').length===N-1&&vs.filter(v=>!v).length===1)return l[vs.indexOf(null)]}
      const cf=[5,6,9,10].filter(i=>!b[i]);
      if(cf.length&&Math.random()<.8)return pick(cf);
      return pick(free());
    };
    const pcMove=()=>{
      if(!ok()||over)return;
      let k;
      if(opp==='easy'&&Math.random()<.55)k=pick(free());
      else if(N===3)k=xoBest(b,'O','O')[1];
      else k=bigAI();
      if(k==null||k<0)k=pick(free());
      hist.push({b:b.slice(),turn});b[k]='O';after();
    };
    const endRound=w=>{
      if(scored)return;scored=true;
      saveRec(key,w==='X'?'w':w==='O'?'l':'d');
      try{beep(w==='D'?400:900,.28)}catch(e){}
    };
    const after=()=>{
      const w=winOf(b);
      if(w){over=true;endRound(w);render();return}
      turn=turn==='X'?'O':'X';render();
      if(pc&&turn==='O')later(430,pcMove);
    };
    const tap=i=>{
      if(over||b[i]||(pc&&turn==='O'))return;
      hist.push({b:b.slice(),turn});
      b[i]=turn;try{beep(turn==='X'?500:400,.07)}catch(e){}
      after();
    };
    const undo=()=>{if(!hist.length||over)return;
      if(pc&&turn==='X'&&hist.length&&hist[hist.length-1].turn==='O')hist.pop();
      const s=hist.pop();if(!s)return;
      b=s.b.slice();turn=s.turn;scored=false;render()};
    const newRound=()=>{starter=starter==='X'?'O':'X';b=Array(N*N).fill(null);turn=starter;over=false;scored=false;hist=[];
      render();if(pc&&turn==='O')later(430,pcMove)};
    const drawLine=()=>{const l=lineOf(b);const svg=$('#xlsvg',el),wrap=$('#xbwrap',el);
      if(!svg||!wrap||!l)return;
      const wr=wrap.getBoundingClientRect();
      const a=$('.cell[data-i="'+l[0]+'"]',el),c=$('.cell[data-i="'+l[l.length-1]+'"]',el);
      if(!a||!c)return;const ar=a.getBoundingClientRect(),cr=c.getBoundingClientRect();
      const x0=ar.left-wr.left+ar.width/2,y0=ar.top-wr.top+ar.height/2;
      const x1=cr.left-wr.left+cr.width/2,y1=cr.top-wr.top+cr.height/2;
      svg.setAttribute('width',wr.width);svg.setAttribute('height',wr.height);
      svg.innerHTML='<line x1="'+x0+'" y1="'+y0+'" x2="'+x1+'" y2="'+y1+'" stroke="rgba(0,0,0,.35)" stroke-width="11" stroke-linecap="round"/>'+
        '<line x1="'+x0+'" y1="'+y0+'" x2="'+x1+'" y2="'+y1+'" stroke="rgba(255,213,74,.95)" stroke-width="6" stroke-linecap="round"/>'};
    const endCard=w=>{const c=$('#xcard',el);if(!c)return;c.style.display='block';
      const t=w==='D'?'تعادل':(pc?(w==='X'?'كسبت':'الموبايل كسب'):(w==='X'?'اللاعب الأول كسب':'اللاعب التاني كسب'));
      const r=recOf(key);
      c.innerHTML='<div id="xcardin" style="padding:14px 12px;text-align:center">'+
        '<div style="font-size:22px;font-weight:800;margin-bottom:8px">'+t+'</div>'+
        '<div style="display:flex;gap:6px;justify-content:center;font-size:12px;opacity:.92">'+
        '<span>فوز <b class="gold">'+r.w+'</b></span><span>تعادل <b class="gold">'+r.d+'</b></span><span>خسارة <b class="gold">'+r.l+'</b></span></div>'+
        '<div class="row" style="margin-top:10px"><button class="btn alt" id="nw2" style="flex:1 1 0;white-space:nowrap">من الأول</button>'+
        '<button class="btn alt" id="m2" style="flex:1 1 0;white-space:nowrap">تغيير الوضع</button></div></div>';
      const nb=$('#nw2',el);if(nb)nb.onclick=()=>newRound();
      const m2=$('#m2',el);if(m2)m2.onclick=menu;
      try{c.scrollIntoView({block:'start'})}catch(e){}};
    const render=()=>{
      const l=lineOf(b),w=winOf(b),r=recOf(key);
      const pcName=pc?'إنت':'اللاعب الأول', ocName=pc?'الموبايل':'اللاعب التاني';
      const sym=v=>v==='X'?XS:v==='O'?OS:'';
      const cell=i=>{const on=!!(l&&l.indexOf(i)>=0);
        return '<button class="cell" data-i="'+i+'" style="height:'+(N===4?76:98)+'px;border:0;border-radius:14px;padding:0;display:flex;align-items:center;justify-content:center;'+
        'background:linear-gradient(180deg,rgba(255,255,255,.10),rgba(0,0,0,.22));'+
        (on?'box-shadow:inset 0 0 0 2px rgba(255,213,74,.85),0 0 18px rgba(255,213,74,.45);':'box-shadow:inset 0 0 0 1px rgba(255,255,255,.10),0 2px 0 rgba(0,0,0,.28);')+
        '">'+sym(b[i])+'</button>'};
      el.innerHTML='<div id="xcard" class="panel pop" style="display:none"></div>'+
        '<div style="display:flex;gap:6px;justify-content:center;margin-bottom:8px">'+
        '<span class="tab '+(turn==='X'&&!w?'on':'')+'">'+pcName+'</span>'+
        '<span class="tab '+(turn==='O'&&!w?'on':'')+'">'+ocName+'</span></div>'+
        '<div id="xbwrap" style="position:relative;max-width:'+(N===4?340:330)+'px;margin:0 auto">'+
        '<div class="board" id="xgrid" style="grid-template-columns:repeat('+N+',1fr);gap:6px">'+b.map((v,i)=>cell(i)).join('')+'</div>'+
        '<svg id="xlsvg" style="position:absolute;left:0;top:0;pointer-events:none;overflow:visible"></svg></div>'+
        '<div class="row" style="margin-top:10px"><button class="btn sm alt" id="un" style="flex:1 1 0;white-space:nowrap">تراجع</button>'+
        '<button class="btn sm" id="r" style="flex:1 1 0;white-space:nowrap">جولة جديدة</button>'+
        '<button class="btn sm alt" id="m" style="flex:1 1 0;white-space:nowrap">الوضع</button></div>'+
        '<div class="panel" style="margin-top:10px;padding:6px 8px"><div style="display:flex;gap:6px;justify-content:space-around;font-size:12px">'+
        '<span>فوز <b class="gold">'+r.w+'</b></span><span>تعادل <b>'+r.d+'</b></span><span>خسارة <b>'+r.l+'</b></span></div></div>';
      $$('.cell',el).forEach(c=>c.onclick=()=>tap(+c.dataset.i));
      const rb=$('#r',el);if(rb)rb.onclick=()=>newRound();
      const mb=$('#m',el);if(mb)mb.onclick=menu;
      const ub=$('#un',el);if(ub){ub.disabled=!hist.length||over;ub.style.opacity=(hist.length&&!over)?'1':'.45';ub.onclick=()=>undo()}
      if(w)endCard(w);
      drawLine();
    };
    window.__xo={state:()=>({N,key,opp,b:b.slice(),turn,over,line:lineOf(b),win:winOf(b),rec:recOf(key),
      cells:el.querySelectorAll('.cell').length,hist:hist.length,card:!!$('#xcardin',el)}),
      tap,menu,play,undo,newRound};
    render();
    if(pc&&turn==='O')later(430,pcMove);
  };
  menu();
});

