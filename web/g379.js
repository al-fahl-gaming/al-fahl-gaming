/* ===== فكر وأنا أخمّن ===== */
add('twentyq','فكر وأنا أخمّن','🤔','ألعاب ذكاء','فكّر في حيوان وأنا هخمّنه بأسئلة أيوه ولأ — ٣١ حيوان في البنك، والأسئلة بتتغير حسب إجاباتك',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const ATTRS=[['fly','بيطير؟'],['water','بيعيش في الماية؟'],['feathers','ليه ريش؟'],['meat','بياكل لحمة؟'],['fur','ليه فرو أو شعر؟'],['big','أكبر من الإنسان؟'],['four','بيمشي على أربع؟'],['desert','بيعيش في الصحرا؟'],['farm','بيتربى في البيت أو المزرعة؟'],['longneck','ليه رقبة طويلة؟'],['trunk','ليه خرطوم؟'],['egg','بيبيض؟'],['hump','ليه سنام؟'],['jump','بيقفز؟'],['horns','ليه قرون؟'],['bark','بينبح؟'],['climb','بيتعلق على الشجر؟'],['talk','بيقلد الكلام أو الأصوات؟'],['colorful','أجنحته ملونة؟']];
  const A=[
    ['الأسد','meat fur big four'],['الفيل','fur big four trunk'],['الزرافة','fur big four longneck'],
    ['القطة','meat fur four farm'],['الكلب','meat fur four farm bark'],['الحصان','fur big four farm'],
    ['البقرة','fur big four farm horns'],['الخروف','fur four farm horns'],['الجمل','fur big four desert hump'],
    ['الأرنب','fur four farm jump'],['القرد','fur four climb'],['الفأر','fur four'],
    ['الحوت','water big'],['الدلفين','water big meat talk'],['الخفاش','fly fur'],
    ['النسر','fly feathers meat big egg'],['الحمامة','fly feathers farm egg'],
    ['البطة','fly water feathers farm egg'],['الدجاجة','feathers farm egg'],
    ['النعامة','feathers big desert egg longneck'],['البغبغان','fly feathers farm egg talk'],
    ['التمساح','water meat big four egg'],['الثعبان','meat desert egg'],
    ['السلحفاة','water four egg'],['السمكة','water egg'],['القرش','water meat big'],
    ['الأخطبوط','water meat egg'],['النملة','egg'],['النحلة','fly egg'],
    ['الفراشة','fly egg colorful'],['العنكبوت','meat egg']
  ];
  const ALL=A.map(([n,s])=>({n,set:new Set(s.split(' '))}));
  let wins=store.get('tqwins',0),plays=store.get('tqplays',0);
  let bestQ=store.get('tqbestq',0)||0;
  let cands=[],used=new Set(),cur=null,state='q',over=false,asked=0,qTotal=0,lastWin=false;

  const reset=()=>{cands=ALL.slice();used=new Set();cur=null;state='q';over=false;asked=0;qTotal=0;lastWin=false};

  const pickQ=()=>{
    let best=null,bs=-1;
    for(const t of ATTRS){
      if(used.has(t[0]))continue;
      let y=0;for(const a of cands)if(a.set.has(t[0]))y++;
      const n=cands.length-y;
      if(!y||!n)continue;
      const sc=Math.min(y,n);
      if(sc>bs){bs=sc;best=t}
    }
    return best;
  };

  const hudHtml=()=>'<div class="panel row" style="justify-content:space-around;padding:8px 10px"><span>جبتها <b class="gold" id="tqW">'+ar(wins)+'</b></span><span>لعب <b id="tqP">'+ar(plays)+'</b></span><span class="muted" style="font-size:12px">٣١ حيوان</span></div>';
  const shell=(inner)=>{el.innerHTML=hudHtml()+inner};
  const cardEl=()=>el.querySelector('#tqEnd');

  const renderQ=(q)=>{state='q';asked++;qTotal++;
    shell('<div class="panel" style="text-align:center;padding:14px 12px"><div class="muted" style="font-size:11.5px">سؤال '+ar(asked)+' · فاضل '+ar(cands.length)+' احتمال</div><div class="big" style="font-size:23px;margin-top:6px;line-height:1.5">'+q+'</div></div>'+
      '<div style="display:flex;flex-direction:column;gap:9px;width:min(92vw,340px);margin:0 auto">'+
      '<button class="btn" id="tqY" style="font-size:18px">أيوه</button>'+
      '<button class="btn" id="tqN" style="font-size:18px">لأ</button>'+
      '<button class="btn alt" id="tqI" style="font-size:15px">مش متأكد</button></div>');
    const y=$('#tqY'),n=$('#tqN'),i=$('#tqI');
    if(y)y.onclick=()=>answer('y');
    if(n)n.onclick=()=>answer('n');
    if(i)i.onclick=()=>answer('idk');
  };

  const guessIt=()=>{state='guess';const a=cands[0];if(!a)return finish(false);
    shell('<div class="panel" style="text-align:center;padding:16px 12px"><div class="muted" style="font-size:12px">أنا شايف إنه</div><div class="huge" style="margin-top:4px">'+a.n+'</div><div class="muted" style="font-size:12.5px;margin-top:4px">صح ولا لأ؟</div></div>'+
      '<div class="row" style="justify-content:center;gap:9px"><button class="btn" id="tqYes" style="flex:1 1 0;margin:0;font-size:16px">صح</button><button class="btn alt" id="tqNo" style="flex:1 1 0;margin:0;font-size:16px">لأ</button></div>');
    const y=$('#tqYes'),n=$('#tqNo');
    if(y)y.onclick=()=>{wins++;plays++;store.set('tqwins',wins);store.set('tqplays',plays);beep(900,.12);finish(true)};
    if(n)n.onclick=()=>{
      beep(200,.1);cands=cands.filter(x=>x!==a);used=new Set();asked=0;
      if(cands.length)ask();else finish(false);
    };
  };

  const ask=()=>{
    if(over)return;
    if(!cands.length)return finish(false);
    if(cands.length===1)return guessIt();
    const q=pickQ();
    if(!q)return guessIt();
    cur=q;renderQ(q[1]);
  };

  const answer=v=>{
    if(state!=='q'||!cur)return false;
    used.add(cur[0]);
    if(v==='y')cands=cands.filter(a=>a.set.has(cur[0]));
    else if(v==='n')cands=cands.filter(a=>!a.set.has(cur[0]));
    cur=null;ask();
    return true;
  };

  const finish=win=>{
    over=true;state='end';lastWin=!!win;
    if(!win){plays++;store.set('tqplays',plays)}
    let recLine='',rec=false;
    if(win){
      if(bestQ===0||qTotal<bestQ){bestQ=qTotal;store.set('tqbestq',bestQ);rec=true}
      recLine=rec?'🏆 رقم جديد':('أقل عدد أسئلة قبل كده: '+ar(bestQ));
    }
    const title=win?'جبتها!':'مش عارف الحيوان ده';
    const lastLine=win?recLine:'جرّب حيوان من البنك المرة الجاية';
    el.innerHTML='<div class="panel" id="tqEnd" style="text-align:center;margin:0 auto 8px;max-width:340px;padding:14px 12px">'+
      '<div style="font-size:20px;font-weight:800">'+title+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:5px">سألتك '+ar(qTotal)+' سؤال</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">جبتها '+ar(wins)+' مرة من '+ar(plays)+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+lastLine+'</div>'+
      '<button class="btn" id="tqR" style="margin-top:10px;font-size:15px;padding:10px;max-width:220px">العب تاني</button>'+
      '<button class="btn alt" id="tqSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:220px">شارك نتيجتك</button></div>'+
      hudHtml();
    const r=$('#tqR');if(r)r.onclick=()=>{reset();ask()};
    const sb=$('#tqSh');if(sb)sb.onclick=()=>{try{
      const line=win?('خمّنت حيوانك في '+ar(qTotal)+' سؤال في «فكر وأنا أخمّن» 🤔')
                    :('غلبتني في «فكر وأنا أخمّن» 🤔 بعد '+ar(qTotal)+' سؤال');
      shareResult('twentyq',line)}catch(e){}};
  };

  const api=()=>({answer,state:()=>state,cands:()=>cands.map(a=>a.n),q:()=>cur?cur[0]:null,
    qText:()=>cur?cur[1]:null,
    guess:()=>state==='guess'&&cands[0]?cands[0].n:null,
    accept:()=>{const y=$('#tqYes');if(y){y.click();return true}return false},
    reject:()=>{const n=$('#tqNo');if(n){n.click();return true}return false},
    wins:()=>wins,plays:()=>plays,bestQ:()=>bestQ,qTotal:()=>qTotal,over:()=>over,lastWin:()=>lastWin,
    all:()=>ALL.map(a=>a.n),
    vecs:()=>ALL.map(a=>[a.n,ATTRS.filter(t=>a.set.has(t[0])).map(t=>t[0]).join(',')]),
    hasAttr:n=>{const a=ALL.find(x=>x.n===n);return a?Array.from(a.set):[]},
    setBestQ:v=>{bestQ=v;return bestQ},
    cardText:()=>{const c=cardEl();return c?c.textContent:''},
    cardFirst:()=>{const c=cardEl();return !!(c&&el.firstElementChild===c)},
    hasShare:()=>!!$('#tqSh',el),
    share:()=>{const b=$('#tqSh',el);if(!b)return false;b.click();return true},
    restart:()=>{const b=$('#tqR',el);if(!b)return false;b.click();return true}});
  window.__tq=api;
  el.__tq={answer,state:()=>state,cands:()=>cands.map(a=>a.n),q:()=>cur?cur[0]:null,
    guess:()=>state==='guess'&&cands[0]?cands[0].n:null,
    accept:()=>{const y=$('#tqYes');if(y){y.click();return true}return false},
    reject:()=>{const n=$('#tqNo');if(n){n.click();return true}return false},
    wins:()=>wins,plays:()=>plays,all:()=>ALL.map(a=>a.n),
    vecs:()=>ALL.map(a=>[a.n,ATTRS.filter(t=>a.set.has(t[0])).map(t=>t[0]).join(',')])};

  reset();ask();
});
