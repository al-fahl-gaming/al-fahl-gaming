/* ===== النسبة المئوية ===== */
add('percent','النسبة المئوية','💯','ألعاب ذكاء','احسب النسبة المئوية بسرعة (١٠ أسئلة بتصعب)',el=>{
  const R=n=>Math.floor(Math.random()*n);
  const plA=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
  const plQ=n=>n===0?'ولا سؤال':n===1?'سؤال واحد':n===2?'سؤالين':(n<=10?n+' أسئلة':n+' سؤال');
  let gen=0;
  const start=()=>{
    const my=++gen;
    const TOT=10,best0=+(store.get('pcbest',0)||0);
    let q=0,score=0,over=false,cur=null,dots=[],streak=0,bestStreak=0,tl=0,tmax=15;
    let bestAcc=+(store.get('pcacc',0)||0),bestStreakAll=+(store.get('pcstreak',0)||0);
    let pickHold=false;let liveBest=best0;
    el.innerHTML=`<div class="panel" id="pcCard" style="display:none;text-align:center;padding:12px;margin:0 0 8px"></div><div id="pcBody"><div class="panel row" style="justify-content:space-around;padding:8px 6px"><span style="font-size:13px;color:#cfc6ff">سؤال <b class="gold big" id="pq">1</b>/${TOT}</span><span style="font-size:13px;color:#cfc6ff">صح <b class="good big" id="ps">0</b></span><span style="font-size:13px;color:#cfc6ff">الأفضل <b class="gold big" id="pb">${best0}</b></span></div>
      <div class="row" id="pdots" style="justify-content:center;gap:6px;margin:2px 0 8px"></div>
      <div class="panel" style="text-align:center;padding:12px 10px;margin:0">
        <div class="big gold" id="pt" style="font-size:24px;line-height:1.6;min-height:64px;display:flex;align-items:center;justify-content:center"></div>
        <div id="pbar" style="height:12px;border-radius:6px;background:#ffffff18;overflow:hidden;margin:6px 0 0"><div id="pfil" style="height:100%;width:0;background:linear-gradient(90deg,#69f0ae,#40c4ff);border-radius:6px;transition:width .25s"></div></div>
        <div style="height:7px;border-radius:4px;background:#ffffff14;margin-top:9px;overflow:hidden"><div id="ptm" style="height:100%;width:100%;background:#ffd54a;border-radius:4px"></div></div>
      </div>
      <div id="po" dir="ltr" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px"></div>
      <div class="panel" id="pm" style="text-align:center;min-height:22px;padding:8px;margin-top:8px;font-size:14px">اختار الإجابة الصح قبل ما الوقت يخلص</div>
      </div>`;
    const mk=()=>{const P=q<3?[10,50,25]:q<6?[10,20,25,50,75]:[5,10,15,20,25,30,40,60,75,80];const p=P[R(P.length)];const base=20*(1+R(q<3?10:q<6?15:20));
      if(q>=7&&R(2)){const x=p*base/100;return{t:`${x} من ${base} تساوي كام في المية؟`,a:p,fmt:v=>v+'٪',bar:null}}
      return{t:`${p}٪ من ${base} = كام؟`,a:p*base/100,fmt:v=>String(v),bar:p}};
    const drawDots=()=>{$('#pdots').innerHTML=dots.map(d=>`<span style="width:16px;height:16px;border-radius:50%;background:${d===1?'#69f0ae':d===-1?'#ef5350':'#ffffff22'};box-shadow:0 0 8px ${d===1?'#69f0ae88':d===-1?'#ef535088':'transparent'}"></span>`).join('')};
    const barOn=v=>{const f=$('#pfil');if(!f)return;f.style.width=(v==null?0:v)+'%';$('#pbar').style.visibility=v==null?'hidden':'visible'};
    const tmBar=()=>{const b=$('#ptm');if(!b)return;const k=Math.max(0,1-tl/tmax);b.style.width=(k*100)+'%';b.style.background=k>.5?'#ffd54a':k>.25?'#ffa726':'#ef5350'};
    const next=()=>{if(my!==gen)return;
      cur=mk();const set=new Set([cur.a]);let k=0;while(set.size<4&&k++<300){const d=cur.a+(R(2)?1:-1)*(1+R(Math.max(3,Math.ceil(Math.abs(cur.a)/3))));if(d>0)set.add(d)}let z=1;while(set.size<4)set.add(cur.a+z++);
      cur.opts=[...set].sort(()=>Math.random()-.5);cur.done=false;cur.t0=Date.now();
      $('#pt').textContent=cur.t;$('#pq').textContent=q+1;$('#pm').textContent='اختار الإجابة الصح قبل ما الوقت يخلص';
      barOn(cur.bar);tl=0;tmax=q<3?18:q<6?15:12;tmBar();
      $('#po').innerHTML=cur.opts.map(o=>`<button class="btn" data-v="${o}" style="font-size:21px;padding:14px 4px;white-space:nowrap">${cur.fmt(o)}</button>`).join('');
      $$('[data-v]',el).forEach(b=>b.onclick=()=>pick(+b.dataset.v))};
    const pick=v=>{if(over||!cur||cur.done)return;cur.done=true;
      const ok=v===cur.a;
      if(ok){score++;streak++;if(streak>bestStreak)bestStreak=streak;beep(700,.05)}else{streak=0;beep(150,.15)}
      dots[q]=ok?1:-1;drawDots();
      $('#ps').textContent=score;
      if(score>liveBest){liveBest=score;store.set('pcbest',liveBest);const pbL=$('#pb',el);if(pbL)pbL.textContent=liveBest}
      $$('[data-v]',el).forEach(b=>{const bv=+b.dataset.v;
        if(bv===cur.a){b.style.background='#2e7d32';b.style.boxShadow='0 0 0 2px #69f0ae'}
        else if(bv===v){b.style.background='#b71c1c';b.style.boxShadow='0 0 0 2px #ef5350'}
        b.disabled=true;b.style.opacity=bv===cur.a||bv===v?'1':'.55'});
      const sol=`${cur.fmt(cur.a)}`;
      $('#pm').innerHTML=ok?`<b class="good">صح</b>${streak>=3?` · متتالية ${streak}`:''}`
        :`<b class="bad">${v==null?'انتهى وقت السؤال':'غلط'}</b> · الصح ${sol}`;
      q++;if(pickHold)return;if(q>=TOT)later(1100,end);else later(1100,next)};
    const end=()=>{if(my!==gen)return;
      over=true;const rec=score>best0,best=rec?score:best0;
      if(rec){store.set('pcbest',best);liveBest=best}
      const pbEl=$('#pb',el);if(pbEl)pbEl.textContent=best;
      if(rec&&score>0){SFX.play('win');confetti()}
      const played=Math.max(1,q),pct=Math.round(score*100/played);
      const accBest=Math.max(bestAcc,pct);
      if(pct>bestAcc){bestAcc=pct;store.set('pcacc',pct)}
      if(bestStreak>bestStreakAll){bestStreakAll=bestStreak;store.set('pcstreak',bestStreak)}
      const msg=score===TOT?'كامل! إنت آلة حساب':score>=8?'قريب من الكمال':score>=6?'كويس، محتاج شوية سرعة':score>=4?'محتاج تدريب':'جرّب تاني، هتتحسن';
      const cardEl=$('#pcCard',el),bodyEl=$('#pcBody',el);
      if(cardEl){
        cardEl.innerHTML=`<div class="big ${rec?'good':'gold'}">${rec?'رقم قياسي جديد!':'خلصت الجولة'}</div>
          <div style="font-size:14.5px;margin-top:6px">جبت ${plA(score)} صح من ${plQ(played)}</div>
          <div style="font-size:13.5px;margin-top:4px;color:#cfc6ff">دقة <b class="gold">${pct}٪</b></div>
          <div style="font-size:13px;margin-top:4px;color:#cfc6ff">أطول سلسلة في الجولة: <b class="gold">${plA(bestStreak)}</b></div>
          <div style="font-size:13px;margin-top:2px;color:#cfc6ff">أحسن نتيجة عندك: <b class="gold">${plA(best)} صح</b></div>
          <p class="muted" style="margin:6px 0 8px;font-size:12.5px">أحسن دقة عندك: <b class="gold">${accBest}٪</b> · ${msg}</p>
          <div class="row" style="gap:8px"><button class="btn" id="pcA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button><button class="btn alt" id="pcSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div>`;
        cardEl.style.display='block';
      }
      if(bodyEl)bodyEl.style.display='none';
      const n=$('#pcA',el);if(n)n.onclick=start;
      const sh=$('#pcSh',el);if(sh)sh.onclick=()=>shareResult('percent','جبت '+score+' من '+TOT+' في «النسبة المئوية» على الفحل جيمنج')};
    dots=new Array(TOT).fill(0);
    drawDots();
    every(100,()=>{if(my!==gen||over||!cur||cur.done)return;tl+=0.1;tmBar();if(tl>=tmax){pick(null)}});
    window.__pc=()=>({pick,cur:()=>cur,score:()=>score,over:()=>over,dots:()=>dots.slice(),streak:()=>streak,bestStreak:()=>bestStreak,
      best:()=>+(store.get('pcbest',0)||0),restart:start,timeLeft:()=>Math.max(0,tmax-tl),setTime:v=>{tl=v},
      hold:v=>{pickHold=v!==false},adv:()=>{if(over)return;if(q>=TOT)end();else next()},
      card:()=>{const c=$('#pcCard',el);return !!c&&c.style.display!=='none'},
      cardFirst:()=>{const c=$('#pcCard',el);return !!c&&el.firstElementChild===c},
      bodyDisp:()=>{const b=$('#pcBody',el);return b?b.style.display:''},
      cardText:()=>{const c=$('#pcCard',el);return c&&c.style.display!=='none'?c.innerText:''},
      endNow:o=>{o=o||{};if(typeof o.score==='number')score=o.score;if(typeof o.streak==='number'&&o.streak>bestStreak)bestStreak=o.streak;if(typeof o.played==='number')q=Math.max(q,o.played);end()},
      hud:()=>({q:$('#pq',el).textContent,s:$('#ps',el).textContent,b:$('#pb',el).textContent}),
      msg:()=>$('#pm',el).textContent,gridRect:()=>{const g=$('#po',el);const r=g.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}},
      msgRect:()=>{const m=$('#pm',el);const r=m.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}}});
    window.__pcn={st:()=>({q,score,over,streak,bestStreak,best:+(store.get('pcbest',0)||0),bestAcc,card:!!$('#pcend',el),share:!!$('#pcs',el),a:cur?cur.a:null,opts:cur?cur.opts.slice():[],done:cur?!!cur.done:false,msg:$('#pm',el).textContent,dots:dots.slice()}),
      pick:v=>pick(v),
      adv:()=>{if(over)return;if(q>=TOT){end();return}next()},
      hold:()=>{pickHold=true},
      go:()=>{pickHold=false},
      rightIdx:()=>{if(!cur)return -1;return cur.opts.indexOf(cur.a)},
      wrongIdx:()=>{if(!cur)return -1;for(let i=0;i<cur.opts.length;i++)if(cur.opts[i]!==cur.a)return i;return -1},
      card:()=>!!$('#pcend',el),
      cardText:()=>{const c=$('#pcend',el);return c?c.textContent:''}};
    next();
  };
  start();
});
