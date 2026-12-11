/* ===== عكس السهم ===== */
add('revarrow','عكس السهم','↩️','ألعاب ذكاء','دوس عكس اتجاه السهم بسرعة! الأسهم الحمرا بتتعكس، والخضرا عادية',el=>{
  const OP={u:'d',d:'u',l:'r',r:'l'},DIRS=['u','r','d','l'];
  const ARROW=(deg,color,size)=>`<svg viewBox="0 0 100 100" width="${size}" height="${size}" style="transform:rotate(${deg}deg);display:block"><path d="M50 8 L90 50 H67 V92 H33 V50 H10 Z" fill="${color}"/></svg>`;
  let tm=null;
  const start=()=>{
    if(tm){tm();tm=null}
    let score=0,lives=3,streak=0,longest=0,over=false,cur=null,shareLine='';
    const best=store.get('revbest',0);
    const plTap=n=>n===0?'ولا ضغطة':n===1?'ضغطة واحدة':n===2?'ضغطتين':(n<=10?n+' ضغطات':n+' ضغطة');
    el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>نقاط <b class="gold big" id="sc">0</b></span><span>سلسلة <b class="gold big" id="sk">0</b></span><span id="lv" style="display:flex;gap:5px;align-items:center"></span><span>أفضل <b class="gold big" id="bst">${best}</b></span></div>
      <div id="qbox" class="panel" style="text-align:center;padding:16px 10px"><div id="arbox" style="height:120px;display:flex;align-items:center;justify-content:center"></div><div id="hn" style="font-size:17px;font-weight:800;margin-top:6px"></div><div class="bar" style="margin-top:12px"><i id="tb" style="width:100%"></i></div></div>
      <div dir="ltr" id="pad" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;max-width:280px;margin:0 auto">
        <span></span><button class="btn" data-k="u" style="padding:12px 0;background:#2a1b4d;border:2px solid #5b3fa0">${ARROW(0,'#e9e0ff',34)}</button><span></span>
        <button class="btn" data-k="l" style="padding:12px 0;background:#2a1b4d;border:2px solid #5b3fa0">${ARROW(270,'#e9e0ff',34)}</button>
        <button class="btn" data-k="d" style="padding:12px 0;background:#2a1b4d;border:2px solid #5b3fa0">${ARROW(180,'#e9e0ff',34)}</button>
        <button class="btn" data-k="r" style="padding:12px 0;background:#2a1b4d;border:2px solid #5b3fa0">${ARROW(90,'#e9e0ff',34)}</button></div>
      <div id="fb" class="muted" style="text-align:center;font-size:14px;margin-top:12px;min-height:20px"></div>
      <div id="end" style="margin-top:10px"></div>`;
    const level=()=>1+Math.floor(score/8);
    const paintLives=()=>{const h=$('#lv');if(!h)return;h.innerHTML=[0,1,2].map(i=>`<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${i<lives?'#5dff9a':'#3a2b55'}"></span>`).join('')};
    const paint=()=>{$('#sc').textContent=score;$('#sk').textContent=streak;const bs=$('#bst');if(bs)bs.textContent=Math.max(best,score);paintLives()};
    const info=()=>{const i=$('#fb');if(i&&!over)i.textContent='مستوى '+level()+' · كل 5 صح ورا بعض بتزوّد النقاط'};
    const flash=(color)=>{const b=$('#arbox');if(!b)return;b.style.transition='none';b.style.transform='scale(1.06)';later(120,()=>{if(b){b.style.transition='transform .2s';b.style.transform='scale(1)'}});
      const c=$('#hn');if(c){c.style.color=color;later(260,()=>{if(c)c.style.color=''})}};
    const end=()=>{if(over)return;over=true;if(tm){tm();tm=null}
      const rec=score>best;if(rec){store.set('revbest',score);const bs=$('#bst');if(bs)bs.textContent=score}
      const bestNow=Math.max(best,score);
      const p=$('#pad'),q=$('#qbox'),i=$('#fb');if(p)p.style.display='none';if(q)q.style.display='none';if(i)i.textContent='';
      const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
      const l1='جبت '+plTap(score);
      const l2='أطول سلسلة: '+plTap(longest);
      const l3='أحسن نتيجة عندك: '+plTap(bestNow);
      shareLine='عكس السهم · '+title+' · '+l1+' · '+l2+' · '+l3;
      el.insertAdjacentHTML('afterbegin',`<div class="panel" id="rvCard" style="text-align:center;margin:0 0 8px;padding:12px 10px">
        <div class="big good" id="rvT" style="font-size:17px">${title}</div>
        <div class="muted" id="rvL" style="font-size:12.5px;margin-top:4px;line-height:1.75">${l1}<br>${l2}<br>${l3}</div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn" id="rvA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
          <button class="btn alt" id="rvSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
        </div>
      </div>`);
      const ra=$('#rvA');if(ra)ra.onclick=()=>start();
      const sh=$('#rvSh');if(sh)sh.onclick=()=>{try{shareResult('revarrow',shareLine)}catch(_){}};
    };
    const lose=(msg)=>{lives--;streak=0;paint();beep(150,.15);flash('#ff6b6b');const i=$('#fb');if(i)i.textContent=msg;
      if(lives<=0){end();return}later(430,()=>{info();next()})};
    const next=()=>{if(over)return;
      const base=Math.floor(Math.random()*4),dirs=DIRS[base],rev=score>=2&&Math.random()<0.5;
      cur={k:rev?OP[dirs]:dirs,rev:rev};
      $('#arbox').innerHTML=ARROW(base*90,rev?'#ff6b6b':'#5dff9a',112);
      $('#hn').innerHTML=rev?'<span class="bad">السهم أحمر · دوس العكس</span>':'<span class="good">السهم أخضر · دوس زي ما هو</span>';
      const t=Math.max(700,2000-score*45),s=Date.now(),id=cur;
      if(tm)tm();
      tm=every(30,()=>{const b=$('#tb');const p=1-(Date.now()-s)/t;
        if(b){b.style.width=Math.max(0,p*100)+'%';b.style.background=p<0.35?'linear-gradient(90deg,#ff6b6b,#ff3d00)':'linear-gradient(90deg,#5dff9a,#ffd54a)'}
        if(p<=0&&cur===id){cur=null;lose('فات الوقت')}})};
    const press=(k,btn)=>{if(over||!cur)return;
      if(k===cur.k){streak++;longest=Math.max(longest,streak);score+=1+Math.min(2,Math.floor(streak/5));beep(720,.04);paint();flash('#5dff9a');info();next()}
      else{cur=null;if(btn){btn.style.borderColor='#ff6b6b';later(220,()=>{btn.style.borderColor=''})}lose('غلط · خدت روح')}};
    el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>press(b.dataset.k,b));
    window.__rv=()=>({cur:()=>cur,press:press,score:()=>score,lives:()=>lives,streak:()=>streak,longest:()=>longest,over:()=>over,best:()=>store.get('revbest',0),level:()=>level(),
      card:()=>{const e=$('#rvCard');return e?e.innerText:''},
      cardFirst:()=>{const e=$('#rvCard');return !!(e&&e.parentElement&&e.parentElement.firstElementChild===e)},
      share:()=>shareLine,
      tap:(ok)=>{const c=cur;if(over||!c)return false;const k=ok?c.k:({u:'d',d:'u',l:'r',r:'l'})[c.k];const btn=el.querySelector('[data-k="'+k+'"]');if(!btn)return false;btn.click();return true}});
    paint();info();next()};
  start();
});
