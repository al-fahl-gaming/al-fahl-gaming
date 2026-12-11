/* ===== شيل عود ===== */
add('matchstick','شيل عود','🔥','ألعاب ذكاء','شيل عود كبريت واحد بس من المعادلة عشان تبقى صح. كل رقم مرسوم بـ٧ عيدان، دوس على العود اللي عايز تشيله',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>(AR[+c]===undefined?c:AR[+c])).join('');
  const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgecd',7:'abc',8:'abcdefg',9:'abcdfg'};
  const DIG=[0,1,2,3,4,5,6,7,8,9];
  const key=segs=>segs.slice().sort().join('');
  const SKEY={};DIG.forEach(d=>SKEY[key(SEG[d].split(''))]=d);
  const val=segs=>{const k=key(segs);return k in SKEY?SKEY[k]:-1};
  const NLEV=8;

  const solutions=(a,op,b,c)=>{
    const base=[SEG[a].split(''),SEG[b].split(''),SEG[c].split('')];
    const out=[];
    for(let i=0;i<3;i++)for(let s=0;s<base[i].length;s++){
      const copy=base.map(x=>x.slice());
      copy[i].splice(s,1);
      const v=copy.map(x=>val(x));
      if(v.some(x=>x<0))continue;
      const ok=op==='+'?(v[0]+v[1]===v[2]):(v[0]-v[1]===v[2]);
      if(ok)out.push({d:i,seg:base[i][s],v});
    }
    return out;
  };

  const pool=[];
  for(let a=0;a<10;a++)for(let b=0;b<10;b++)for(const op of ['+','-']){
    for(let c=0;c<10;c++){
      const truth=op==='+'?(a+b):(a-b);
      if(c===truth)continue;
      if(op==='-'&&truth<0)continue;
      const sol=solutions(a,op,b,c);
      if(sol.length!==1)continue;
      if(a===0||b===0||c===0)continue;
      if(sol[0].v.some(x=>x===0))continue;
      pool.push({a,b,op,c,sol:sol[0]});
    }
  }

  let levels=[],li=0,solved=0,cur=null,msg='',done=false,lock=false;
  let t0=0,elapsed=0,wrongs=0,prevBest=0,rec=false,frozen=false,forceSecs=null;
  try{prevBest=+(localStorage.getItem('fg_msbest')||0)||0}catch(e){prevBest=0}

  if(!document.getElementById('msStyle')){
    const st=document.createElement('style');st.id='msStyle';
    st.textContent='.msSeg::after{content:"";position:absolute;inset:-4px}';
    document.head.appendChild(st);
  }

  const pick=()=>{
    const out=[],seen={};
    let guard=0;
    while(out.length<NLEV&&guard++<900){
      const i=(Math.random()*pool.length)|0;
      if(seen[i])continue;
      seen[i]=1;out.push(pool[i]);
    }
    return out;
  };

  const T=11,W=46,H=74;
  const POS={
    a:[0,0,W,T],g:[0,(H-T)/2,W,T],d:[0,H-T,W,T],
    f:[0,0,T,(H+T)/2],b:[W-T,0,T,(H+T)/2],
    e:[0,(H-T)/2,T,(H+T)/2],c:[W-T,(H-T)/2,T,(H+T)/2]
  };
  const digitHTML=(gi,segs)=>{
    let h='';
    for(const s of ['a','b','c','d','e','f','g']){
      const on=segs.indexOf(s)>=0;
      const p=POS[s];
      h+='<div class="msSeg" data-g="'+gi+'" data-s="'+s+'" style="position:absolute;left:'+p[0]+'px;top:'+p[1]+'px;width:'+p[2]+'px;height:'+p[3]+'px;border-radius:4px;background:'+
        (on?'linear-gradient(180deg,#f0c084,#a9702f)':'transparent')+';'+
        (on?'box-shadow:inset 0 0 0 1px rgba(0,0,0,.28),0 1px 0 rgba(255,255,255,.18)':'pointer-events:none')+'"></div>';
    }
    return '<div style="position:relative;width:'+W+'px;height:'+H+'px">'+h+'</div>';
  };

  const paint=()=>{
    const g=$('#msEq');
    if(!g||!cur)return;
    const opHtml='<div style="font-size:28px;font-weight:800;padding:0 4px;display:flex;align-items:center">'+(cur.op==='+'?'+':'−')+'</div>';
    g.innerHTML=digitHTML(0,cur.lit[0])+opHtml+digitHTML(1,cur.lit[1])+
      '<div style="font-size:28px;font-weight:800;padding:0 4px;display:flex;align-items:center">=</div>'+
      digitHTML(2,cur.lit[2]);
    $$('.msSeg',el).forEach(t=>{t.onclick=()=>tap(+t.dataset.g,t.dataset.s)});
    const a1=$('#msL');if(a1)a1.textContent=ar(Math.min(li+1,NLEV));
    const a2=$('#msS');if(a2)a2.textContent=ar(solved);
    const a3=$('#msM');if(a3)a3.textContent=msg||'دوس على العود اللي عايز تشيله';
  };

  const recLine=()=>{
    if(solved<NLEV)return 'محتاج تحل الـ'+ar(NLEV)+' كلهم عشان رقمك يتحسب';
    if(rec)return '🏆 رقم جديد';
    return prevBest>0?('أسرع وقت قبل كده: '+ar(prevBest)+' ثانية'):'لسه مفيش رقم — جرّب تاني';
  };
  const shareLine=()=>'لعبت «شيل عود» 🔥\nحليت '+ar(solved)+' من '+ar(NLEV)+' في '+ar(elapsed)+' ثانية'+
    ' · غلطات '+ar(wrongs)+(rec?'\n🏆 رقم جديد':'');

  const endAll=()=>{
    done=true;
    elapsed=forceSecs!=null?forceSecs:Math.max(1,Math.round((Date.now()-t0)/1000));
    if(solved>=NLEV&&(prevBest===0||elapsed<prevBest)){
      prevBest=elapsed;rec=true;try{localStorage.setItem('fg_msbest',String(elapsed))}catch(e){}
    }else{rec=false}
    beep(880,.16,'sine',.1);confetti();
    el.innerHTML='<div id="msEnd" class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
        '<div class="big good">خلصت المعادلات</div>'+
        '<div style="margin-top:6px;font-size:15px">حليت <b class="gold">'+ar(solved)+'</b> من <b class="gold">'+ar(NLEV)+'</b></div>'+
        '<div class="muted" style="margin-top:4px">خلصتهم في <b class="gold">'+ar(elapsed)+'</b> ثانية</div>'+
        '<div class="muted" style="margin-top:2px">غلطات: <b class="gold">'+ar(wrongs)+'</b></div>'+
        '<div class="muted" style="margin-top:2px">'+recLine()+'</div>'+
        '<div class="row" style="gap:8px;margin-top:10px">'+
          '<button class="btn" id="msAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
          '<button class="btn alt" id="msSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
        '</div>'+
      '</div>'+
      '<div class="panel row" style="justify-content:space-between;gap:6px;padding:9px 12px;margin-bottom:10px">'+
        '<span>حليت <b class="gold" id="msS">'+ar(solved)+'</b></span>'+
        '<span>غلطات <b class="gold">'+ar(wrongs)+'</b></span>'+
        '<span>أسرع <b class="gold">'+ar(prevBest)+'</b> ث</span>'+
      '</div>'+
      '<div class="panel muted" style="padding:10px;text-align:center;font-size:13px">اختار «العب تاني» تجرب من الأول</div>';
    const a=$('#msAg');if(a)a.onclick=()=>start();
    const s=$('#msSh');if(s)s.onclick=()=>shareResult('matchstick',shareLine());
    try{window.scrollTo(0,0)}catch(e){}
  };

  const nextLevel=()=>{
    li++;
    if(li>=levels.length){endAll();return}
    load();
  };

  const load=()=>{
    const p=levels[li];
    cur={op:p.op,lit:[SEG[p.a].split(''),SEG[p.b].split(''),SEG[p.c].split('')],sol:p.sol};
    lock=false;msg='';paint();
  };

  const tap=(gi,seg)=>{
    if(done||lock||!cur)return false;
    const i=cur.lit[gi].indexOf(seg);
    if(i<0)return false;
    const backup=cur.lit.map(x=>x.slice());
    cur.lit[gi].splice(i,1);
    const v=cur.lit.map(x=>val(x));
    const ok=v.every(x=>x>=0)&&(cur.op==='+'?(v[0]+v[1]===v[2]):(v[0]-v[1]===v[2]));
    if(ok){
      lock=true;solved++;
      beep(880,.12,'sine',.08);
      msg='صح! '+ar(v[0])+' '+(cur.op==='+'?'+':'−')+' '+ar(v[1])+' = '+ar(v[2]);
      paint();
      setTimeout(()=>{if(!done&&!frozen)nextLevel()},1000);
      return true;
    }
    cur.lit=backup;wrongs++;
    buzz(50);beep(200,.14,'square',.05);
    msg='لأ، المعادلة لسه غلط. جرّب عود تاني';
    paint();
    return false;
  };

  const start=()=>{
    levels=pick();li=0;solved=0;done=false;msg='';lock=false;wrongs=0;rec=false;forceSecs=null;
    try{prevBest=+(localStorage.getItem('fg_msbest')||0)||0}catch(e){prevBest=0}
    t0=Date.now();elapsed=0;
    el.innerHTML='<div id="msEnd" style="display:none"></div><div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:74vh;padding:4px 0">'+
      '<div class="panel" style="display:flex;gap:14px;font-size:13px;padding:7px 12px;white-space:nowrap">'+
      '<span>معادلة <b class="gold" style="font-size:16px" id="msL">١</b> من '+ar(NLEV)+'</span>'+
      '<span>حليت <b style="font-size:16px" id="msS">٠</b></span></div>'+
      '<div id="msEq" style="display:flex;align-items:center;justify-content:center;gap:6px;direction:ltr;background:rgba(0,0,0,.28);padding:14px 10px;border-radius:14px;width:min(92vw,340px);box-sizing:border-box"></div>'+
      '<div class="muted" style="font-size:12px;text-align:center;line-height:1.5;max-width:min(92vw,330px)">شيل عود واحد بس عشان المعادلة تبقى صح</div>'+
      '<div class="panel" id="msM" style="font-size:13px;padding:8px;min-height:36px;display:flex;align-items:center;justify-content:center;width:min(92vw,340px);box-sizing:border-box">دوس على العود اللي عايز تشيله</div></div>';
    load();
    return true;
  };

  el.__ms={
    st:()=>({li,solved,done,op:cur?cur.op:'',lit:cur?cur.lit.map(x=>x.slice()):[],sol:cur?{d:cur.sol.d,seg:cur.sol.seg,v:cur.sol.v}:null,levels:levels.length,pool:pool.length}),
    tap:(g,s)=>tap(g,s),
    solve:()=>cur?tap(cur.sol.d,cur.sol.seg):false,
    next:()=>{nextLevel();return true},
    reset:()=>start()
  };

  window.__ms=()=>({
    st:()=>({li,solved,done,levels:levels.length,op:cur?cur.op:'',lit:cur?cur.lit.map(x=>x.slice()):[],sol:cur?{d:cur.sol.d,seg:cur.sol.seg,v:cur.sol.v}:null}),
    solved:()=>solved,li:()=>li,done:()=>done,over:()=>done,wrongs:()=>wrongs,
    best:()=>prevBest,rec:()=>rec,elapsed:()=>elapsed,
    tap:(g,s)=>tap(g,s),
    solve:()=>cur?tap(cur.sol.d,cur.sol.seg):false,
    adv:()=>{if(!done){nextLevel();return true}return false},
    finish:(secs)=>{if(typeof secs==='number')forceSecs=secs;endAll();return true},
    wrongSeg:()=>{if(!cur)return null;const lit=cur.lit[cur.sol.d];for(const s of lit){if(s!==cur.sol.seg)return {g:cur.sol.d,s:s}}return null},
    segPos:(gi,seg)=>{const t=el.querySelector('.msSeg[data-g="'+gi+'"][data-s="'+seg+'"]');if(!t)return null;const b=t.getBoundingClientRect();return {x:b.left+b.width/2,y:b.top+b.height/2}},
    restart:()=>{start();return true},
    freeze:v=>{frozen=!!v},
    card:()=>{const c=$('#msEnd');return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#msEnd');return c?c.textContent:''},
    cardFirst:()=>{const c=$('#msEnd');return !!c&&el.firstElementChild===c},
    hasShare:()=>!!$('#msSh'),
    share:()=>{const b=$('#msSh');if(b)b.click();return true},
    shareLine:()=>shareLine(),recLine:()=>recLine(),
    hud:()=>{const a=$('#msL'),b=$('#msS');return (a?a.textContent:'-')+'|'+(b?b.textContent:'-')},
    render:()=>paint()
  });

  start();
});
