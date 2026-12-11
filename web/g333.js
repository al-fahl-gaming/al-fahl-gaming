/* ===== خمن العلم ===== */
add('flagquiz','خمن العلم','🌐','ألعاب معلومات','١٥ علم من دول العالم — اختار اسم الدولة الصح من ٤ اختيارات. كل إجابة صح بتزود نقطتك، وأحسن نتيجة بتتحفظ',el=>{
  const W=60,H=40;
  const star=(cx,cy,r)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5;const rr=i%2?r*0.45:r;p+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(2)+' '+(cy+rr*Math.sin(a)).toFixed(2)}return p+'Z'};
  const FLAGS=[
    {n:'مصر',svg:`<rect width="60" height="40" fill="#ce1126"/><rect y="13.33" width="60" height="13.33" fill="#fff"/><rect y="26.66" width="60" height="13.34" fill="#000"/><path d="M30 14.6c-2.6 0-4.4 2-4.4 4.4 0 2.6 2 4.6 4.4 4.6s4.4-2 4.4-4.6c0-2.4-1.8-4.4-4.4-4.4z" fill="#c09300"/>`},
    {n:'ألمانيا',svg:`<rect width="60" height="13.34" fill="#000"/><rect y="13.33" width="60" height="13.33" fill="#dd0000"/><rect y="26.66" width="60" height="13.34" fill="#ffce00"/>`},
    {n:'فرنسا',svg:`<rect width="20" height="40" fill="#0055a4"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ef4135"/>`},
    {n:'إيطاليا',svg:`<rect width="20" height="40" fill="#009246"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ce2b37"/>`},
    {n:'أيرلندا',svg:`<rect width="20" height="40" fill="#169b62"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ff883e"/>`},
    {n:'بلجيكا',svg:`<rect width="20" height="40" fill="#000"/><rect x="20" width="20" height="40" fill="#fdda24"/><rect x="40" width="20" height="40" fill="#ef3340"/>`},
    {n:'رومانيا',svg:`<rect width="20" height="40" fill="#002b7f"/><rect x="20" width="20" height="40" fill="#fcd116"/><rect x="40" width="20" height="40" fill="#ce1126"/>`},
    {n:'هولندا',svg:`<rect width="60" height="13.34" fill="#ae1c28"/><rect y="13.33" width="60" height="13.33" fill="#fff"/><rect y="26.66" width="60" height="13.34" fill="#21468b"/>`},
    {n:'روسيا',svg:`<rect width="60" height="13.34" fill="#fff"/><rect y="13.33" width="60" height="13.33" fill="#0039a6"/><rect y="26.66" width="60" height="13.34" fill="#d52b1e"/>`},
    {n:'بولندا',svg:`<rect width="60" height="20" fill="#fff"/><rect y="20" width="60" height="20" fill="#dc143c"/>`},
    {n:'النمسا',svg:`<rect width="60" height="13.34" fill="#ed2939"/><rect y="13.33" width="60" height="13.33" fill="#fff"/><rect y="26.66" width="60" height="13.34" fill="#ed2939"/>`},
    {n:'المجر',svg:`<rect width="60" height="13.34" fill="#ce2939"/><rect y="13.33" width="60" height="13.33" fill="#fff"/><rect y="26.66" width="60" height="13.34" fill="#477050"/>`},
    {n:'بلغاريا',svg:`<rect width="60" height="13.34" fill="#fff"/><rect y="13.33" width="60" height="13.33" fill="#00966e"/><rect y="26.66" width="60" height="13.34" fill="#d62612"/>`},
    {n:'اليمن',svg:`<rect width="60" height="13.34" fill="#ce1126"/><rect y="13.33" width="60" height="13.33" fill="#fff"/><rect y="26.66" width="60" height="13.34" fill="#000"/>`},
    {n:'اليابان',svg:`<rect width="60" height="40" fill="#fff"/><circle cx="30" cy="20" r="9" fill="#bc002d"/>`},
    {n:'تركيا',svg:`<rect width="60" height="40" fill="#e30a17"/><circle cx="25" cy="20" r="8" fill="#fff"/><circle cx="27.5" cy="20" r="6.4" fill="#e30a17"/><path d="${star(36,20,4.4)}" fill="#fff"/>`},
    {n:'تونس',svg:`<rect width="60" height="40" fill="#e70013"/><circle cx="30" cy="20" r="9" fill="#fff"/><circle cx="31.5" cy="20" r="7" fill="#e70013"/><circle cx="33.5" cy="20" r="5.4" fill="#fff"/><circle cx="35" cy="20" r="4.4" fill="#e70013"/>`},
    {n:'السويد',svg:`<rect width="60" height="40" fill="#006aa7"/><rect x="18" width="8" height="40" fill="#fecc00"/><rect y="16" width="60" height="8" fill="#fecc00"/>`},
    {n:'الدنمارك',svg:`<rect width="60" height="40" fill="#c8102e"/><rect x="18" width="7" height="40" fill="#fff"/><rect y="16.5" width="60" height="7" fill="#fff"/>`},
    {n:'فنلندا',svg:`<rect width="60" height="40" fill="#fff"/><rect x="17" width="9" height="40" fill="#003580"/><rect y="15.5" width="60" height="9" fill="#003580"/>`},
    {n:'سويسرا',svg:`<rect width="60" height="40" fill="#d52b1e"/><rect x="26" y="9" width="8" height="22" fill="#fff"/><rect x="19" y="16" width="22" height="8" fill="#fff"/>`},
    {n:'اليونان',svg:`<rect width="60" height="40" fill="#0d5eaf"/><rect y="4.44" width="60" height="4.44" fill="#fff"/><rect y="13.33" width="60" height="4.44" fill="#fff"/><rect y="22.22" width="60" height="4.44" fill="#fff"/><rect y="31.11" width="60" height="4.44" fill="#fff"/><rect width="22" height="22" fill="#0d5eaf"/><rect x="9" width="4" height="22" fill="#fff"/><rect y="9" width="22" height="4" fill="#fff"/>`},
    {n:'الإمارات',svg:`<rect width="60" height="13.34" fill="#00732f"/><rect y="13.33" width="60" height="13.33" fill="#fff"/><rect y="26.66" width="60" height="13.34" fill="#000"/><rect width="15" height="40" fill="#ff0000"/>`},
    {n:'الكويت',svg:`<rect width="60" height="13.34" fill="#007a3d"/><rect y="13.33" width="60" height="13.33" fill="#fff"/><rect y="26.66" width="60" height="13.34" fill="#ce1126"/><path d="M0 0 L15 9 L15 31 L0 40 Z" fill="#000"/>`},
    {n:'السعودية',svg:`<rect width="60" height="40" fill="#006c35"/><rect x="10" y="14" width="40" height="3" fill="#fff"/><rect x="12" y="20" width="36" height="2.4" fill="#fff"/><rect x="10" y="25" width="40" height="2.4" fill="#fff"/>`},
    {n:'فلسطين',svg:`<rect width="60" height="13.34" fill="#000"/><rect y="13.33" width="60" height="13.33" fill="#fff"/><rect y="26.66" width="60" height="13.34" fill="#007a3d"/><path d="M0 0 L15 20 L0 40 Z" fill="#ce1126"/>`}
  ];
  const TOTAL=15;
  let order=[],qi=0,score=0,best=0,opts=[],picked=-1,phase='play',msg='',answers=[];
  best=store.get('flagBest',0)||0;
  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};

  const newGame=()=>{
    order=shuffle(FLAGS.slice()).slice(0,TOTAL);
    qi=0;score=0;picked=-1;phase='play';msg='';answers=[];
    makeOpts();
    paint();return true;
  };
  const makeOpts=()=>{
    const cur=order[qi];
    const others=shuffle(FLAGS.filter(f=>f.n!==cur.n).map(f=>f.n)).slice(0,3);
    opts=shuffle([cur.n].concat(others));
  };
  const answer=i=>{
    if(phase!=='play'||picked>=0)return false;
    picked=i;
    const ok=opts[i]===order[qi].n;
    if(ok)score++;
    answers.push({q:order[qi].n,pick:opts[i],ok});
    msg=ok?'صح! ✅':'غلط — الصح '+order[qi].n;
    paint();return ok;
  };
  const next=()=>{
    if(phase!=='play'||picked<0)return false;
    qi++;picked=-1;
    if(qi>=TOTAL){
      phase='end';
      if(score>best){best=score;store.set('flagBest',best)}
      msg='خلصت — جبت '+score+' من '+TOTAL;
      paint();return true;
    }
    makeOpts();msg='';paint();return true;
  };

  const paint=()=>{
    const cur=order[qi]||order[order.length-1];
    el.innerHTML=`
      <div class="panel" style="display:grid;grid-template-columns:repeat(3,1fr);gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
        <span>سؤال <b class="gold" style="font-size:18px">${Math.min(qi+1,TOTAL)}/${TOTAL}</b></span>
        <span>نقطتك <b style="font-size:18px">${score}</b></span>
        <span>أحسن <b style="font-size:18px">${best||'—'}</b></span></div>
      <div class="panel" style="display:flex;justify-content:center;align-items:center;padding:14px 8px;margin-top:8px">
        <svg viewBox="0 0 60 40" width="200" height="133" style="border-radius:10px;box-shadow:0 8px 20px #00000066;border:2px solid #ffffff22">${cur?cur.svg:''}</svg>
      </div>
      <div class="panel" style="padding:10px 8px;margin-top:8px;display:grid;grid-template-columns:1fr 1fr;gap:8px">
        ${opts.map((o,i)=>{
          let bg='#ffffff0d',bd='#ffffff22',col='#fff';
          if(picked>=0){
            if(o===cur.n){bg='#1f7a4d';bd='#66ffb2'}
            else if(i===picked){bg='#7a1f2f';bd='#ff8a9b'}
          }
          return `<button class="fq" data-i="${i}" style="font-size:15px;font-weight:700;padding:14px 6px;border-radius:14px;border:2px solid ${bd};background:${bg};color:${col};cursor:pointer">${o}</button>`;
        }).join('')}
      </div>
      <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:44px;padding:8px 6px">
        <div>${msg||'اختار اسم الدولة'}</div>
        ${picked>=0&&phase==='play'?`<button class="btn" id="fqNext" style="margin-top:8px;font-size:15px;padding:10px 22px">${qi+1>=TOTAL?'النتيجة':'التالي'}</button>`:''}
        ${phase==='end'?`<button class="btn" id="fqAgain" style="margin-top:8px;font-size:15px;padding:10px 20px">العب تاني</button>`:''}
      </div>
      <div class="row" style="max-width:332px;margin:8px auto 0"><button class="btn alt" id="fqNew" style="font-size:14px;padding:11px;width:100%">لعبة جديدة</button></div>`;
    el.querySelectorAll('.fq').forEach(b=>{b.onclick=()=>answer(+b.dataset.i)});
    const nx=$('#fqNext');if(nx)nx.onclick=()=>next();
    const ag=$('#fqAgain');if(ag)ag.onclick=()=>newGame();
    $('#fqNew').onclick=()=>newGame();
  };

  el.__fq={
    st:()=>({qi,score,best,opts:opts.slice(),cur:order[qi]?order[qi].n:null,phase,msg,picked,answers:answers.slice(),total:order.length}),
    answer:i=>answer(i),
    next:()=>next(),
    correctIndex:()=>opts.indexOf(order[qi]?order[qi].n:''),
    newG:()=>newGame(),
    flagNames:()=>FLAGS.map(f=>f.n),
    all:()=>FLAGS.map(f=>({n:f.n,svg:f.svg}))
  };

  newGame();
});
