/* ===== الرمز المشترك ===== */
add('spot2','الرمز المشترك','👀','ألعاب سرعة','لوحتين فيهم رمز واحد مشترك — لاقيه بأسرع ما تقدر. الصعوبة بتزيد كل ما تجيب نقط، وكل 5 صح ورا بعض بيزودوك 3 ثواني',el=>{
  const COLORS=['#ef5350','#42a5f5','#66bb6a','#ffca28','#ab47bc','#26c6da','#ff7043','#b39ddb'];
  const SHAPES=[
    '<circle cx="20" cy="20" r="15"/>',
    '<rect x="6" y="6" width="28" height="28" rx="6"/>',
    '<polygon points="20,4 36,34 4,34"/>',
    '<polygon points="20,3 24.7,14.6 37,15.6 27.5,23.8 30.6,36 20,29.3 9.4,36 12.5,23.8 3,15.6 15.3,14.6"/>',
    '<polygon points="20,3 37,20 20,37 3,20"/>',
    '<path d="M20 35 L6 21 A8.5 8.5 0 0 1 20 11 A8.5 8.5 0 0 1 34 21 Z"/>',
    '<circle cx="20" cy="20" r="13" fill="none" stroke-width="7"/>',
    '<path d="M16 4h8v12h12v8H24v12h-8V24H4v-8h12z"/>'
  ];
  const POOL=[];
  for(let s=0;s<SHAPES.length;s++)for(let c=0;c<COLORS.length;c++)POOL.push(s+'-'+c);
  let A=[],B=[],target='',score=0,best=store.get('spot2Best',0)||0,tLeft=60,phase='play',msg='';
  let timer=null,hits=0,misses=0,streak=0,longest=0,fast=0,rT0=0,per=8,cols=4,lastLine='';
  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};
  const perFor=s=>8+2*Math.min(2,Math.floor(s/8));
  const colsFor=p=>p>=12?4:(p>=10?5:4);
  const svgOf=k=>{
    const p=k.split('-'),sh=+p[0],ci=+p[1],col=COLORS[ci];
    if(sh===6)return `<svg viewBox="0 0 40 40" width="32" height="32"><circle cx="20" cy="20" r="13" fill="none" stroke="${col}" stroke-width="7"/></svg>`;
    return `<svg viewBox="0 0 40 40" width="32" height="32"><g fill="${col}">${SHAPES[sh]}</g></svg>`;
  };
  const stopTimer=()=>{if(timer){clearInterval(timer);timer=null}};
  const newRound=()=>{
    per=perFor(score);cols=colsFor(per);
    const pool=shuffle(POOL.slice());
    target=pool[0];
    A=shuffle([target].concat(pool.slice(1,per)));
    B=shuffle([target].concat(pool.slice(per,per*2-1)));
    rT0=performance.now();
  };
  const hud=()=>{
    const g=id=>el.querySelector('#'+id);
    if(g('s2t'))g('s2t').textContent=Math.max(0,tLeft);
    if(g('s2s'))g('s2s').textContent=score;
    if(g('s2b'))g('s2b').textContent=best||'—';
    if(g('s2k'))g('s2k').textContent=streak>1?('×'+streak):'—';
  };
  const board=()=>{
    const cell=(k,panel,idx)=>`<button class="spc" data-p="${panel}" data-i="${idx}" style="padding:6px 0;border-radius:14px;border:2px solid #ffffff1a;background:#ffffff0d;cursor:pointer;width:100%;display:flex;align-items:center;justify-content:center;min-height:48px">${svgOf(k)}</button>`;
    el.innerHTML=`
      <div class="panel" style="display:grid;grid-template-columns:repeat(4,1fr);gap:0 4px;font-size:12px;text-align:center;padding:8px 4px">
        <span>الوقت <b class="gold" style="font-size:17px" id="s2t">${tLeft}</b></span>
        <span>نقطتك <b style="font-size:17px" id="s2s">${score}</b></span>
        <span>سلسلة <b class="gold" style="font-size:17px" id="s2k">${streak>1?'×'+streak:'—'}</b></span>
        <span>أحسن <b style="font-size:17px" id="s2b">${best||'—'}</b></span>
      </div>
      <div class="panel" style="padding:10px 8px;margin-top:8px"><div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:6px">${A.map((s,i)=>cell(s,0,i)).join('')}</div></div>
      <div class="panel" style="padding:10px 8px;margin-top:8px"><div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:6px">${B.map((s,i)=>cell(s,1,i)).join('')}</div></div>
      <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:44px;padding:8px 6px"><div id="sp2M">${msg||'دوس على الرمز المشترك'}</div></div>
      <div class="row" style="max-width:332px;margin:8px auto 0"><button class="btn alt" id="sp2New" style="font-size:14px;padding:11px;width:100%">لعبة جديدة</button></div>`;
    el.querySelectorAll('.spc').forEach(b=>{b.onclick=()=>{const p=+b.dataset.p,i=+b.dataset.i;pick(p===0?A[i]:B[i])}});
    el.querySelector('#sp2New').onclick=()=>newGame();
  };
  const plPt=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':(n<=10?n+' نقاط':n+' نقطة');
  const plAns=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
  const endGame=()=>{
    stopTimer();phase='end';
    const bestStored=+(store.get('spot2Best',0)||0);
    const rec=score>bestStored;
    if(rec){best=score;store.set('spot2Best',best)}else if(score>best){best=score}
    const tot=hits+misses,acc=tot?Math.round(hits*100/tot):0;
    const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
    const l1='جمعت '+plPt(score);
    const l2='دقة '+acc+'%';
    const l3='أطول سلسلة: '+plAns(longest);
    const l4='أحسن نتيجة عندك: '+plPt(Math.max(bestStored,score));
    const l5='إجابات سريعة: '+plAns(fast);
    lastLine='الرمز المشترك · '+title+' · '+l1+' · '+l3;
    el.innerHTML=`<div class="panel" id="sp2Card" style="text-align:center;padding:12px 10px">
        <div class="big good" id="sp2T" style="font-size:17px">${title}</div>
        <div style="margin-top:5px;font-size:12.5px;line-height:1.75;opacity:.95">${l1}<br>${l2}<br>${l3}<br>${l4}<br>${l5}</div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn" id="sp2A" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
          <button class="btn alt" id="sp2Sh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
        </div></div>`;
    el.querySelector('#sp2A').onclick=()=>newGame();
    el.querySelector('#sp2Sh').onclick=()=>shareResult('spot2',lastLine);
  };
  const pick=sym=>{
    if(phase!=='play')return false;
    if(sym===target){
      const quick=(performance.now()-rT0)<2500;
      score+=quick?2:1;hits++;streak++;if(streak>longest)longest=streak;if(quick)fast++;
      let extra='';
      if(streak%5===0){tLeft+=3;extra=' · +3 ثواني'}
      msg=(quick?'سريع! +2':'صح! +1')+(streak>1?' · سلسلة '+streak:'')+extra;
      beep(quick?880:760,.05);
      newRound();board();return true;
    }
    misses++;streak=0;tLeft=Math.max(0,tLeft-3);msg='غلط — خصمنا 3 ثواني';beep(160,.12);
    if(tLeft<=0){endGame();return false}
    hud();const m=el.querySelector('#sp2M');if(m)m.textContent=msg;
    return false;
  };
  const startTimer=()=>{
    stopTimer();
    timer=setInterval(()=>{
      if(phase!=='play')return;
      tLeft--;
      if(tLeft<=0){tLeft=0;endGame();return}
      hud();
    },1000);
  };
  const newGame=()=>{
    score=0;hits=0;misses=0;streak=0;longest=0;fast=0;tLeft=60;phase='play';msg='';
    newRound();startTimer();board();return true;
  };
  el.__sp2={
    st:()=>({A:A.slice(),B:B.slice(),target,score,best,tLeft,phase,msg,hits,misses,streak,longest,fast,per,cols}),
    pick:s=>pick(s),
    tap:(p,i)=>pick(p===0?A[i]:B[i]),
    tick:()=>{if(phase!=='play')return false;tLeft--;if(tLeft<=0){tLeft=0;endGame();return false}hud();return true},
    newG:()=>newGame(),
    cardText:()=>{const c=el.querySelector('#sp2Card');return c?c.innerText:''},
    cardFirst:()=>{const c=el.querySelector('#sp2Card');return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
    line:()=>lastLine,
    share:()=>{const b=el.querySelector('#sp2Sh');if(b){b.click();return true}return false},
    finishNow:(sc,lo,fa)=>{if(typeof sc==='number')score=sc;if(typeof lo==='number')longest=lo;if(typeof fa==='number')fast=fa;endGame();return true}
  };
  newGame();
});
