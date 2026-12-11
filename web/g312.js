/* ===== لعبة تحدي المعلومات ===== */
add('quizduel','تحدي المعلومات','🏆','ألعاب جماعية','لاعبين على نفس الموبايل: نفس السؤال بيتسأل للاتنين واحد ورا التاني، وكل إجابة صح بنقطة. 5 أسئلة وكل واحد عنده 15 ثانية',el=>{
  const QS=[
    ['عاصمة مصر هي؟',['القاهرة','الإسكندرية','أسوان','بورسعيد'],0],
    ['كام يوم في السنة الكبيسة؟',['365','366','364','367'],1],
    ['أكبر كوكب في المجموعة الشمسية؟',['المريخ','زحل','المشتري','الأرض'],2],
    ['النهر اللي بيعدي في وسط القاهرة؟',['النيل','الفرات','دجلة','الأردن'],0],
    ['كام لاعب في فريق كرة القدم داخل الملعب؟',['9','10','11','12'],2],
    ['لو خلطت أزرق وأصفر بيطلع لون إيه؟',['برتقالي','أخضر','بنفسجي','بني'],1],
    ['عاصمة السعودية؟',['جدة','الرياض','مكة','الدمام'],1],
    ['كام حرف في الأبجدية العربية؟',['26','27','28','29'],2],
    ['أكبر محيط في العالم؟',['الأطلسي','الهندي','الهادي','المتجمد الشمالي'],2],
    ['كام دقيقة في ساعة ونص؟',['60','75','90','120'],2],
    ['عاصمة اليابان؟',['سيول','بكين','طوكيو','بانكوك'],2],
    ['الكوكب المعروف بالكوكب الأحمر؟',['الزهرة','المريخ','عطارد','نبتون'],1],
    ['الشهر اللي بيجي بعد مارس؟',['فبراير','أبريل','مايو','يناير'],1],
    ['كام جرام في الكيلو؟',['100','500','1000','10000'],2],
    ['العملة الرسمية في مصر؟',['الريال','الدينار','الجنيه','الدرهم'],2],
    ['أطول نهر في العالم؟',['النيل','الأمازون','المسيسيبي','اليانغتسي'],0],
    ['كام لاعب في فريق الكرة الطائرة داخل الملعب؟',['5','6','7','8'],1],
    ['عاصمة فرنسا؟',['لندن','روما','باريس','مدريد'],2],
    ['الكوكب الأقرب للشمس؟',['عطارد','الزهرة','الأرض','المريخ'],0],
    ['كام ساعة في 3 أيام؟',['48','60','72','96'],2],
    ['الحشرة اللي بتعمل العسل؟',['النمل','النحل','الدبور','الفراشة'],1],
    ['كام لتر في المتر المكعب؟',['10','100','1000','10000'],2],
    ['عاصمة إيطاليا؟',['ميلانو','روما','نابولي','تورينو'],1],
    ['كام شهر في السنة الهجرية؟',['10','11','12','13'],2]
  ];
  const NQ=5,LIMIT=15;
  const R=n=>Math.floor(Math.random()*n);
  let quiz=[],qi=0,phase='ask1',score=[0,0],left=LIMIT,msg='',sel=-1,last=[null,null],best=store.get('qdBest',null),lastSec=-1;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">لاعب 1 <b class="gold" id="qdS1" style="font-size:18px">0</b></span>
    <span style="white-space:nowrap">سؤال <b id="qdR" style="font-size:18px">1/5</b></span>
    <span style="white-space:nowrap">لاعب 2 <b class="gold" id="qdS2" style="font-size:18px">0</b></span></div>
  <div class="panel" style="text-align:center;padding:12px 10px">
    <div style="font-size:12px;color:#cdbff5;margin-bottom:6px" id="qdTurn">دور اللاعب 1</div>
    <div style="font-size:17px;font-weight:bold;line-height:1.5" id="qdQ">—</div>
    <div style="font-size:12px;margin-top:8px;opacity:.8" id="qdT">فاضل 15 ثانية</div><div style="height:6px;border-radius:3px;background:#2a2150;overflow:hidden;margin-top:6px"><div id="qdBar" style="height:100%;width:100%;background:#69f0ae"></div></div></div>
  <div class="row" style="display:grid;grid-template-columns:1fr;gap:8px;max-width:420px;margin:0 auto" id="qdO"></div>
  <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="qdM"></div>
  <div class="row" style="display:grid;grid-template-columns:1fr;gap:8px;max-width:420px;margin:8px auto 0">
    <button class="btn alt" id="qdAct" style="font-size:16px;padding:13px;display:none">جاهز</button></div>
  <div class="panel" style="text-align:center;font-size:12px;margin-top:6px;opacity:.8">أعلى نتيجة: <b id="qdBest">—</b></div>`;
  const q=id=>document.getElementById(id);
  const secTxt=n=>n<=1?'ثانية واحدة':(n===2?'ثانيتين':(n<=10?n+' ثواني':n+' ثانية'));
  const upBar=()=>{const b=q('qdBar');if(!b)return;const on=(phase==='ask1'||phase==='ask2');const p=on?Math.max(0,Math.min(1,left/LIMIT)):0;b.style.width=(p*100).toFixed(1)+'%';b.style.background=p<.34?'#ef5350':(p<.67?'#ffd54a':'#69f0ae')};

  const newQuiz=()=>{
    const pool=QS.slice();
    quiz=[];
    for(let i=0;i<NQ&&pool.length;i++){
      const it=pool.splice(R(pool.length),1)[0];
      const opts=it[1].map((t,k)=>({t:t,ok:k===it[2]}));
      for(let j=opts.length-1;j>0;j--){const m=R(j+1);const t=opts[j];opts[j]=opts[m];opts[m]=t}
      quiz.push({q:it[0],opts:opts,correct:opts.findIndex(o=>o.ok)});
    }
    qi=0;phase='ask1';left=LIMIT;sel=-1;last=[null,null];
    msg='اللاعب 1 يجاوب';
    render();
  };

  const render=()=>{
    const cur=quiz[qi]||{q:'',opts:[]};
    q('qdS1').textContent=score[0];
    q('qdS2').textContent=score[1];
    q('qdR').textContent=Math.min(qi+1,NQ)+'/'+NQ;
    q('qdQ').textContent=cur.q;
    q('qdTurn').textContent=(phase==='ask1')?'دور اللاعب 1':(phase==='ask2')?'دور اللاعب 2':(phase==='hand')?'سلّم الموبايل':'النتيجة';
    q('qdTurn').style.color=(phase==='ask1')?'#ffd54a':(phase==='ask2')?'#7fd3ff':'#cdbff5';
    q('qdT').textContent=(phase==='ask1'||phase==='ask2')?('فاضل '+secTxt(Math.ceil(Math.max(left,0)))):'';lastSec=Math.ceil(left);upBar();
    q('qdM').textContent=msg;
    q('qdBest').textContent=(best===null)?'—':best;
    const open=(phase==='ask1'||phase==='ask2');
    q('qdO').innerHTML=cur.opts.map((o,i)=>{
      let bg='';
      if(phase==='reveal'){
        if(i===cur.correct)bg='#1f8a52';
        else if(i===sel)bg='#8a1f2f';
      }
      const dis=open?'':'disabled';
      return '<button class="btn alt" data-i="'+i+'" '+dis+' style="font-size:16px;padding:13px 8px;text-align:center;background:'+(bg||'')+'">'+o.t+'</button>';
    }).join('');
    const act=q('qdAct');
    act.style.display=(phase==='hand'||phase==='reveal'||phase==='end')?'block':'none';
    act.textContent=(phase==='hand')?'جاهز — دور اللاعب 2':(phase==='reveal')?((qi>=NQ-1)?'شوف النتيجة ➡️':'السؤال اللي بعده ➡️'):'العب تاني';
  };

  const answer=i=>{
    if(phase!=='ask1'&&phase!=='ask2')return false;
    const cur=quiz[qi];
    if(!cur||i<0||i>=cur.opts.length)return false;
    const ok=(i===cur.correct);
    sel=i;
    if(phase==='ask1'){
      last[0]=ok;if(ok)score[0]++;
      phase='hand';
      msg=ok?'اللاعب 1 جابها صح!':'اللاعب 1 غلط';
      render();return ok;
    }
    last[1]=ok;if(ok)score[1]++;
    phase='reveal';
    const right=cur.opts[cur.correct].t;
    msg='الإجابة الصح: '+right+' — '+(last[0]?'اللاعب 1 صح':'اللاعب 1 غلط')+' · '+(last[1]?'اللاعب 2 صح':'اللاعب 2 غلط');
    render();return ok;
  };

  const act=()=>{
    if(phase==='hand'){phase='ask2';left=LIMIT;sel=-1;msg='اللاعب 2 يجاوب';render();return true}
    if(phase==='reveal'){
      if(qi>=NQ-1){
        phase='end';
        const hi=Math.max(score[0],score[1]);
        const rec=(best===null||hi>best);
        msg=(score[0]===score[1])?('تعادل '+score[0]+' مقابل '+score[1]):(score[0]>score[1]?('لاعب 1 كسب '+score[0]+' مقابل '+score[1]):('لاعب 2 كسب '+score[1]+' مقابل '+score[0]));
        if(rec){best=hi;store.set('qdBest',best)}
        render();
        el.insertAdjacentHTML('afterbegin',`<div class="panel pop" style="text-align:center">
          <div class="big gold">${msg}</div>
          <div class="muted" style="margin-top:6px">لاعب 1: ${score[0]} من ${NQ} · لاعب 2: ${score[1]} من ${NQ}</div>
          <div class="muted" style="font-size:12.5px;margin-top:4px">${rec?('رقم جديد: '+best+' من '+NQ):('أحسن نتيجة: '+best+' من '+NQ)}</div>
          <div class="row" style="gap:8px;margin-top:9px">
            <button class="btn" id="qdNew" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>
            <button class="btn alt" id="qdSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>
          </div></div>`);
        const nb=q('qdNew');if(nb)nb.onclick=()=>reset();
        const shb=q('qdSh');if(shb)shb.onclick=()=>shareResult('quizduel','تحدي المعلومات · '+msg);
        try{el.querySelector('.panel.pop').scrollIntoView({block:'center'})}catch(e){}
        return true;
      }
      qi++;phase='ask1';left=LIMIT;sel=-1;last=[null,null];
      msg='اللاعب 1 يجاوب';
      render();return true;
    }
    if(phase==='end'){reset();return true}
    return false;
  };

  const tick=ms=>{
    if(phase!=='ask1'&&phase!=='ask2')return false;
    left-=ms/1000;
    if(left<=0){
      left=0;
      if(phase==='ask1'){last[0]=false;phase='hand';msg='الوقت خلص — اللاعب 1 مجاوبش';render();return true}
      last[1]=false;phase='reveal';
      const cur=quiz[qi];
      msg='الوقت خلص — الإجابة الصح: '+cur.opts[cur.correct].t;
      render();return true;
    }
    const s2=Math.ceil(left);if(s2!==lastSec){lastSec=s2;q('qdT').textContent='فاضل '+secTxt(s2)}
    upBar();
    return false;
  };
  function reset(){const p=el.querySelector('.panel.pop');if(p)p.remove();score=[0,0];msg='اللاعب 1 يجاوب';newQuiz()}

  q('qdO').onclick=e=>{const b=e.target.closest?e.target.closest('[data-i]'):null;if(b&&!b.disabled)answer(+b.getAttribute('data-i'))};
  q('qdAct').onclick=()=>act();
  every(100,()=>tick(100));

  el.__qd={st:()=>({qi,phase,score:score.slice(),left,msg,sel,last:last.slice(),correct:(quiz[qi]?quiz[qi].correct:-1),q:(quiz[qi]?quiz[qi].q:''),opts:(quiz[qi]?quiz[qi].opts.map(o=>o.t):[]),best}),answer:i=>answer(i),act:()=>act(),tick:ms=>tick(ms),reset:()=>reset(),draw:()=>render()};
  window.__qd=el.__qd;

  reset();
});
