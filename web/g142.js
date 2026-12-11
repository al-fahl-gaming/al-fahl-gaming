/* ===== أي كسر أكبر ===== */
add('fractions','أي كسر أكبر؟','➗','ألعاب ذكاء','قارن بين كسرين واختار الأكبر. ١٢ سؤال والغلط بيخسرك روح من ٣',el=>{
  const R=n=>Math.floor(Math.random()*n);
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const dec=(n,d)=>{const t=(n/d).toFixed(2).split('.');return ar(t[0])+'٫'+ar(t[1])};
  const gen=q=>{const mx=q<4?6:q<8?9:13;let a,b,c,d;do{b=2+R(mx-1);a=1+R(b-1);d=2+R(mx-1);c=1+R(d-1)}while(a*d===c*b||(a===c&&b===d));return {a,b,c,d,win:a*d>c*b?0:1}};
  let gen2=0;
  const start=()=>{
    const my=++gen2;
    const TOT=12,best0=+(store.get('frbest',0)||0);
    let q=0,sc=0,lives=3,over=false,cur=null,streak=0,bestStreak=0,frz=false;
    el.innerHTML=`<div class="panel row" style="justify-content:space-around;padding:8px 6px"><span style="font-size:13px;color:#cfc6ff">صح <b class="good big" id="fs">${ar(0)}</b></span><span style="font-size:13px;color:#cfc6ff">أرواح <b id="fl" style="display:inline-flex;gap:4px;vertical-align:middle"></b></span><span style="font-size:13px;color:#cfc6ff">الأفضل <b class="gold big" id="fb">${ar(best0)}</b></span></div>
      <p id="fq" style="text-align:center;margin:0 0 6px;font-size:13px;color:#cfc6ff">سؤال <b class="gold">${ar(1)}</b> من ${ar(TOT)} · دوس على الكسر الأكبر</p>
      <div style="height:8px;border-radius:5px;background:#241a3d;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);overflow:hidden;margin:0 0 10px"><div id="fbar" style="height:100%;width:0%;border-radius:5px;background:#69f0ae"></div></div>
      <div id="fr" dir="ltr" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px"></div>
      <div id="fd" style="margin-top:10px"></div>
      <div class="panel" id="fm" style="text-align:center;min-height:22px;padding:8px;margin-top:8px;font-size:14px">الكسر الأكبر هو اللي قيمته أعلى</div>`;
    const hearts=()=>{$('#fl',el).innerHTML=[0,1,2].map(i=>`<span style="width:12px;height:12px;border-radius:50%;display:inline-block;background:${i<lives?'#ef5350':'#ffffff22'};box-shadow:${i<lives?'0 0 8px #ef535088':'none'}"></span>`).join('')};
    const frHTML=(n,d)=>`<span style="display:inline-block;text-align:center;line-height:1.1"><span style="display:block;border-bottom:3px solid #fff;padding:0 10px">${ar(n)}</span><span style="display:block">${ar(d)}</span></span>`;
    const bar=(n,d,col)=>`<div style="display:flex;align-items:center;gap:8px;margin-top:6px"><span style="min-width:52px;font-size:15px;color:#cfc6ff">${frHTML(n,d)}</span><div style="flex:1;height:14px;border-radius:7px;background:#ffffff18;overflow:hidden"><div style="height:100%;width:${Math.min(100,Math.round(n/d*100))}%;background:${col};border-radius:7px"></div></div><span style="min-width:46px;font-size:12px;color:#cfc6ff">${dec(n,d)}</span></div>`;
    const next=()=>{if(my!==gen2)return;
      cur=gen(q);cur.lock=false;
      $('#fr',el).innerHTML=[[cur.a,cur.b],[cur.c,cur.d]].map((f,i)=>`<button class="fo" data-i="${i}" style="font-size:40px;font-weight:bold;padding:20px 0;border-radius:14px;cursor:pointer;color:#fff;background:#2a1b4d;border:2px solid #5b3fa0">${frHTML(f[0],f[1])}</button>`).join('');
      $('#fq',el).innerHTML=`سؤال <b class="gold">${ar(q+1)}</b> من ${ar(TOT)} · دوس على الكسر الأكبر`;
      const fb2=$('#fbar',el);if(fb2)fb2.style.width=Math.round(q/TOT*100)+'%';
      $('#fd',el).innerHTML='';$('#fm',el).textContent='الكسر الأكبر هو اللي قيمته أعلى';
      $$('.fo',el).forEach(b=>b.onclick=()=>pick(+b.dataset.i))};
    const pick=i=>{if(over||!cur||cur.lock)return;cur.lock=true;
      const ok=i===cur.win;
      if(ok){sc++;streak++;if(streak>bestStreak)bestStreak=streak;beep(800,.08)}else{lives--;streak=0;beep(200,.12)}
      $('#fs',el).textContent=ar(sc);hearts();
      $$('.fo',el).forEach(b=>{const bi=+b.dataset.i;
        if(bi===cur.win){b.style.borderColor='#69f0ae';b.style.background='#1b3a2a';b.style.boxShadow='0 0 0 3px #69f0ae66'}
        else if(bi===i){b.style.borderColor='#ef5350';b.style.background='#3a1b1b';b.style.boxShadow='0 0 0 3px #ef535066'}
        else b.style.opacity='.5';
        b.disabled=true});
      const big=cur.win?[cur.c,cur.d]:[cur.a,cur.b],small=cur.win?[cur.a,cur.b]:[cur.c,cur.d];
      $('#fd',el).innerHTML=bar(big[0],big[1],'linear-gradient(90deg,#69f0ae,#40c4ff)')+bar(small[0],small[1],'#7e6fa8');
      $('#fm',el).innerHTML=ok?`<b class="good">صح</b>${streak>=3?` · متتالية ${streak}`:''}`:`<b class="bad">غلط</b> · ${frHTML(big[0],big[1])} أكبر`;
      q++;
      const fb3=$('#fbar',el);if(fb3)fb3.style.width=Math.round(q/TOT*100)+'%';
      if(frz)return;
      if(lives<=0||q>=TOT)later(1500,end);else later(1500,next)};
    const end=()=>{if(my!==gen2)return;
      over=true;const rec=sc>best0;const best=rec?sc:best0;
      if(rec)store.set('frbest',best);$('#fb',el).textContent=ar(best);
      if(rec&&sc>0){SFX.play('win');confetti()}
      const played=Math.max(1,q),pct=Math.round(sc*100/played);
      $('#fd',el).innerHTML='';$('#fr',el).innerHTML='';
      $('#fq',el).innerHTML=`<b class="gold">خلصت</b> · ${ar(played)} سؤال`;
      $('#fm',el).innerHTML=`<b class="${sc>=played*.6?'good':'bad'}">${pct}٪</b>${bestStreak>=3?` · أطول متتالية ${ar(bestStreak)}`:''}`;
      const oldc=$('#fend',el);if(oldc)oldc.remove();
      el.insertAdjacentHTML('afterbegin',`<div class="panel" id="fend" style="text-align:center;margin:0 auto 8px;max-width:400px"><div class="big ${sc>=played*.6?'good':'gold'}">نتيجتك ${ar(sc)} من ${ar(played)}</div><p class="muted" style="margin:6px 0 2px">${rec?'🏆 رقم جديد':'لسه مش أحسن من '+ar(best0)} · ${lives<=0?'خلصت الأرواح':'كمّلت الأسئلة'}</p>${bestStreak>=3?'<p class="muted" style="margin:0 0 10px">أطول متتالية '+ar(bestStreak)+'</p>':'<p style="margin:0 0 10px"></p>'}<button class="btn" id="fw" style="font-size:15px;padding:10px;max-width:200px">العب تاني</button><button class="btn alt" id="fs2" style="margin-top:8px;font-size:15px;padding:10px;max-width:200px">شارك نتيجتك</button></div>`);
      const n=$('#fw',el);if(n)n.onclick=start;
      const sh=$('#fs2',el);if(sh)sh.onclick=()=>{try{shareResult('fractions','جبت '+sc+' من '+played+' في «أي كسر أكبر؟»')}catch(e){}}};
    hearts();
    window.__fr=()=>({cur:()=>cur,pick,sc:()=>sc,lives:()=>lives,gen,streak:()=>streak,bestStreak:()=>bestStreak,
      over:()=>over,best:()=>+(store.get('frbest',0)||0),restart:start,freeze:v=>{frz=v!==false},
      advance:()=>{next();return true},finish:()=>{end();return true},
      share:()=>{const b=$('#fs2',el);if(!b)return false;b.click();return true},
      cardText:()=>{const c=$('#fend',el);return c?c.textContent:''},
      cardFirst:()=>{const c=$('#fend',el);return c?el.firstElementChild===c:false},
      hasShare:()=>!!$('#fs2',el),
      barWidth:()=>($('#fbar',el)||{style:{}}).style.width,
      progressText:()=>($('#fq',el)||{}).textContent,
      hud:()=>({s:$('#fs',el).textContent,b:$('#fb',el).textContent,hearts:$('#fl',el).children.length}),
      msg:()=>$('#fm',el).textContent,feedback:()=>$('#fd',el).textContent,
      gridRect:()=>{const g=$('#fr',el);const r=g.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}},
      msgRect:()=>{const m=$('#fm',el);const r=m.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}}});
    next();
  };
  start();
});
