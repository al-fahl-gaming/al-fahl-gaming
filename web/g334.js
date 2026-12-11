/* ===== بيوت الجيران ===== */
add('neigh','بيوت الجيران','🏘️','ألعاب ذكاء','٤ بيوت بأربع ألوان، و٤ ناس و٤ حيوانات — استنتج من الدلائل مين ساكن فين والحيوان في أنهي بيت. كل لغز ليه حل واحد بس، والألغاز بتتولّد جديدة كل مرة',el=>{
  const QN=6;
  const NAMES=['أحمد','سارة','كريم','منى','طارق','هبة','يوسف','نور','خالد','ليلى','مريم','عمر'];
  const COLORS=[{n:'أحمر',d:'الأحمر',c:'#e53935'},{n:'أزرق',d:'الأزرق',c:'#1e88e5'},{n:'أخضر',d:'الأخضر',c:'#2e7d32'},{n:'أصفر',d:'الأصفر',c:'#f9a825'}];
  const PETS=['قطة','كلب','عصفور','سمكة'];
  const DEF=['القطة','الكلب','العصفور','السمكة'];
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const PERMS=(()=>{const out=[],a=[0,1,2,3];const go=k=>{if(k===4){out.push(a.slice());return}for(let i=k;i<4;i++){[a[k],a[i]]=[a[i],a[k]];go(k+1);[a[k],a[i]]=[a[i],a[k]]}};go(0);return out})();

  let HOUSES=[],NM=[],NAT=[],PAT=[],CLU=[],CLUO=[],TR=0,LC=0,QTYPE='pet',TARGET=0,ANS=0,OPTS=[],Q='',phase='play',msg='',score=0,qi=0,best=0,gen=0;
  best=store.get('neigh',0)||0;
  let total=+(store.get('neighTot',0)||0),cardShown=false,cardInfo=null;
  const plA=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');

  const count=(cl,cap)=>{
    let c=0;
    for(const pn of PERMS)for(const pp of PERMS){
      const a={NAT:pn,PAT:pp};let ok=true;
      for(let i=0;i<cl.length;i++){if(!cl[i].f(a)){ok=false;break}}
      if(ok){c++;if(c>cap)return c}
    }
    return c;
  };

  const make=()=>{
    for(let tries=0;tries<80;tries++){
      HOUSES=shuffle(COLORS).map((c,i)=>({num:i+1,c}));
      NM=shuffle(NAMES).slice(0,4);
      NAT=shuffle([0,1,2,3]);PAT=shuffle([0,1,2,3]);
      const hN=n=>NAT.indexOf(n),hP=p=>PAT.indexOf(p),cn=h=>HOUSES[h].c.d;
      const cands=[];
      for(let n=0;n<4;n++)cands.push({t:'بيت '+NM[n]+' هو البيت '+cn(hN(n)),f:a=>a.NAT.indexOf(n)===hN(n),k:'nh',n:n});
      for(let p=0;p<4;p++)cands.push({t:DEF[p]+' في البيت '+cn(hP(p)),f:a=>a.PAT.indexOf(p)===hP(p),k:'ph',p:p});
      for(let n=0;n<4;n++)for(let p=0;p<4;p++)if(hN(n)===hP(p))
        cands.push({t:DEF[p]+' مع '+NM[n],f:a=>a.NAT.indexOf(n)===a.PAT.indexOf(p),k:'np',n:n,p:p});
      for(let n1=0;n1<4;n1++)for(let n2=n1+1;n2<4;n2++)if(Math.abs(hN(n1)-hN(n2))===1)
        cands.push({t:'بيت '+NM[n1]+' ملاصق لبيت '+NM[n2],f:a=>Math.abs(a.NAT.indexOf(n1)-a.NAT.indexOf(n2))===1,k:'adj',a1:n1,a2:n2});
      for(let p1=0;p1<4;p1++)for(let p2=p1+1;p2<4;p2++)if(Math.abs(hP(p1)-hP(p2))===1)
        cands.push({t:DEF[p1]+' و'+DEF[p2]+' في بيتين ملاصقين',f:a=>Math.abs(a.PAT.indexOf(p1)-a.PAT.indexOf(p2))===1,k:'adjp',a1:p1,a2:p2});
      for(let n=0;n<4;n++)for(let h=0;h<4;h++)if(h!==hN(n))
        cands.push({t:cn(h)+' مش بيت '+NM[n],f:a=>a.NAT.indexOf(n)!==h,k:'nnh',n:n,h:h});
      for(let p=0;p<4;p++)for(let h=0;h<4;h++)if(h!==hP(p))
        cands.push({t:DEF[p]+' مش في البيت '+cn(h),f:a=>a.PAT.indexOf(p)!==h,k:'pph',p:p,h:h});
      for(let n=0;n<4;n++)for(let p=0;p<4;p++)if(hN(n)!==hP(p))
        cands.push({t:DEF[p]+' مش مع '+NM[n],f:a=>a.NAT.indexOf(n)!==a.PAT.indexOf(p),k:'nnp',n:n,p:p});

      QTYPE=Math.random()<0.55?'pet':'name';
      if(QTYPE==='pet'){
        TARGET=rand(4);
        const owner=NAT[hP(TARGET)];
        Q='مين عنده '+DEF[TARGET]+'؟';
        ANS=owner;
        OPTS=shuffle([0,1,2,3]).map(i=>({t:NM[i],ok:i===owner}));
      }else{
        TARGET=rand(4);
        const h=hN(TARGET);
        Q='بيت '+NM[TARGET]+' لونه إيه؟';
        ANS=h;
        OPTS=shuffle([0,1,2,3]).map(i=>({t:HOUSES[i].c.d,c:HOUSES[i].c.c,ok:i===h}));
      }
      const pool=cands.filter(c=>!(QTYPE==='pet'&&c.k==='np'&&c.p===TARGET)&&!(QTYPE==='name'&&c.k==='nh'&&c.n===TARGET));
      let sel=[],cur=576;
      TR=tries+1;
      while(cur>1&&sel.length<6&&pool.length){
        let bi=-1,bc=1e9;
        for(let i=0;i<pool.length;i++){
          const c=count(sel.concat([pool[i]]),bc);
          if(c<bc){bc=c;bi=i;if(c===1)break}
        }
        if(bi<0||bc>=cur)break;
        sel.push(pool[bi]);pool.splice(bi,1);cur=bc;
      }
      LC=cur;
      if(cur!==1||sel.length<3)continue;
      CLU=sel.map(c=>c.t);CLUO=sel.slice();
      gen++;phase='play';msg='';
      return true;
    }
    return false;
  };

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;padding:8px 6px">
      <span style="white-space:nowrap">سؤال <b class="gold" style="font-size:17px"><span id="nbP">١</span>/٦</b></span>
      <span style="white-space:nowrap">نقطتك <b style="font-size:17px" id="nbS">٠</b></span>
      <span style="white-space:nowrap">أحسن <b style="font-size:17px" id="nbB">—</b></span></div>
    <div id="nbH" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:10px 0 6px"></div>
    <div class="panel" id="nbC" style="text-align:right;font-size:15px;line-height:1.85;padding:12px 14px"></div>
    <div class="panel" id="nbQ" style="font-size:17px;font-weight:700;padding:12px"></div>
    <div class="opts" id="nbO" style="grid-template-columns:1fr 1fr"></div>
    <div id="nbR" style="margin-top:8px"></div>`;

  const houseRow=()=>{
    $('#nbH').innerHTML=HOUSES.map(h=>`<div style="text-align:center">
      <div style="background:${h.c.c};border-radius:12px 12px 6px 6px;height:52px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800;color:#fff;text-shadow:0 1px 3px #00000088;box-shadow:0 4px 12px #00000055">${ar(h.num)}</div>
      <div style="font-size:12px;margin-top:4px;color:#cfd8ff">${h.c.d}</div></div>`).join('');
  };

  const paint=()=>{
    $('#nbP').textContent=ar(qi+1);
    $('#nbS').textContent=ar(score);
    $('#nbB').textContent=best?ar(best):'—';
    houseRow();
    $('#nbC').innerHTML=CLU.map(t=>`<div style="display:flex;gap:8px;align-items:flex-start"><span class="gold" style="font-weight:800">•</span><span>${t}</span></div>`).join('');
    $('#nbQ').textContent=Q;
    if(phase==='play'){
      $('#nbO').innerHTML=OPTS.map((o,i)=>`<button class="opt" data-i="${i}">${o.c?`<span style="display:inline-block;width:14px;height:14px;border-radius:4px;background:${o.c};margin-inline-end:8px;vertical-align:-2px;box-shadow:0 0 0 1px #ffffff55"></span>`:''}${o.t}</button>`).join('');
      $$('#nbO .opt').forEach(b=>b.onclick=()=>pick(+b.dataset.i));
      $('#nbR').innerHTML='';
    }
  };

  const reveal=(ok)=>{
    const rows=HOUSES.map((h,i)=>`<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:14px;padding:5px 0;border-bottom:1px solid #ffffff14">
      <span style="color:${h.c.c};font-weight:700">بيت ${ar(h.num)}</span><span>${NM[NAT[i]]}</span><span>${DEF[PAT[i]]}</span></div>`).join('');
    $('#nbR').innerHTML=`<div class="panel" style="text-align:right;padding:12px;margin-top:2px">
      <div style="font-size:16px;font-weight:800;margin-bottom:6px;color:${ok?'#69f0ae':'#ff8a80'}">${ok?'صح عليك':'غلط — الحل الصح فوق'}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:12px;color:#cfd8ff;margin-bottom:4px"><span>البيت</span><span>الساكن</span><span>الحيوان</span></div>
      ${rows}
      <button class="btn" id="nbN" style="margin-top:12px;font-size:16px;padding:12px">${qi+1>=QN?'شوف النتيجة':'التالي'}</button></div>`;
    $('#nbN').onclick=()=>nextQ();
  };

  const pick=(i)=>{
    if(phase!=='play')return false;
    const ok=!!OPTS[i].ok;
    $$('#nbO .opt').forEach((b,j)=>{b.onclick=null;if(OPTS[j].ok)b.classList.add('ok');else if(j===i)b.classList.add('no')});
    if(ok){score++;beep(880,.1);buzz(25)}else{beep(220,.18,'sawtooth',.09)}
    phase='done';
    $('#nbS').textContent=ar(score);
    reveal(ok);
    return ok;
  };

  const showCard=(nr)=>{
    if(cardShown)return;
    cardShown=true;
    const o=$('#nbCard',el);if(o)o.remove();
    const l1='جبت '+score+' من '+QN;
    const l2='المجموع اللي جاوبته صح: '+plA(total);
    const l3=nr?('رقم قياسي جديد! أحسن نتيجة: '+score+' من '+QN):('أحسن نتيجة: '+best+' من '+QN);
    cardInfo={t:'خلصت الـ'+QN+' أسئلة!',l1:l1,l2:l2,l3:l3,s:l1+' · '+l2+' · '+l3};
    const d=document.createElement('div');
    d.id='nbCard';d.className='panel';
    d.style.cssText='margin:0 0 8px;text-align:center;padding:12px 8px';
    d.innerHTML='<div class="gold" style="font-size:19px;font-weight:800">'+cardInfo.t+'</div>'
      +'<div style="font-size:15px;margin-top:6px">'+cardInfo.l1+'</div>'
      +'<div style="font-size:14px;margin-top:3px">'+cardInfo.l2+'</div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:3px">'+cardInfo.l3+'</div>'
      +'<div style="display:flex;gap:8px;margin-top:12px">'
      +'<button class="btn" id="nbA" style="flex:1 1 0;white-space:nowrap;font-size:15px;padding:11px">العب تاني</button>'
      +'<button class="btn alt" id="nbSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:11px">شارك نتيجتك</button>'
      +'</div>';
    el.insertBefore(d,el.firstChild);
    const a=$('#nbA',el);if(a)a.onclick=()=>start();
    const sh=$('#nbSh',el);if(sh)sh.onclick=()=>shareResult('neigh','بيوت الجيران · '+cardInfo.s);
  };

  const nextQ=()=>{
    if(phase!=='done')return false;
    if(qi+1>=QN){
      phase='end';
      const nr=score>best;
      if(nr){best=score;store.set('neigh',best)}
      $('#nbB').textContent=best?ar(best):'—';
      $('#nbO').innerHTML='';$('#nbR').innerHTML='';$('#nbC').innerHTML='';
      $('#nbQ').textContent='';
      ['#nbC','#nbQ','#nbO','#nbR'].forEach(k=>{const n=$(k,el);if(n)n.style.display='none'});
      total+=score;try{store.set('neighTot',total)}catch(e){}
      showCard(nr);
      if(score>=4)confetti();
      return true;
    }
    qi++;phase='play';make();paint();
    return true;
  };

  const start=()=>{qi=0;score=0;phase='play';cardShown=false;const o=$('#nbCard',el);if(o)o.remove();['#nbC','#nbQ','#nbO','#nbR'].forEach(k=>{const n=$(k,el);if(n)n.style.display=''});make();paint();return true};

  el.__nb={
    card:()=>{const c=document.getElementById('nbCard');return c?c.textContent:''},
    st:()=>({qi,score,phase,Q,CLU:CLU.slice(),opts:OPTS.map(o=>o.t),ans:ANS,best,total,gen,qtype:QTYPE,target:TARGET}),
    pick:i=>pick(i),
    next:()=>nextQ(),
    newG:()=>start(),
    sol:()=>({houses:HOUSES.map(h=>h.c.d),names:NAT.map(i=>NM[i]),pets:PAT.map(i=>DEF[i])}),
    answer:()=>ANS,
    ansI:()=>OPTS.findIndex(o=>o.ok),
    nSol:()=>count(CLUO,999),
    genInfo:()=>({tries:TR,lastCur:LC,pool:0}),
    count:(n)=>count([],n)
  };
  window.__nb=el.__nb;

  start();
});
