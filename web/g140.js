/* ===== قرّب الرقم ===== */
add('rounding','قرّب الرقم','🎯','ألعاب ذكاء','قرّب الرقم لأقرب عشرة أو مية أو ألف. ١٢ سؤال، وكل غلطة بتاخد روح من ٣، وبعد كل إجابة بتشوف الرقم على خط الأعداد',el=>{
  const R=n=>Math.floor(Math.random()*n);
  const rnd=(n,u)=>Math.floor(n/u+0.5)*u;
  const unitName=u=>u===10?'عشرة':u===100?'مية':'ألف';
  const gen=q=>{
    const u=q<4?10:q<8?100:1000;
    const base=u===10?11:u===100?101:1001;
    const span=u===10?89:u===100?899:8999;
    let n=base+R(span);
    if(n%u===0||n%u===u/2)n+=1;
    const lo=Math.floor(n/u)*u,hi=lo+u;
    return {n,u,lo,hi,a:rnd(n,u)};
  };
  const opts=c=>{const o=[c.lo,c.hi];[c.lo-c.u,c.hi+c.u].forEach(v=>{if(v>=0&&o.indexOf(v)<0&&o.length<4)o.push(v)});
    for(let i=o.length-1;i>0;i--){const j=R(i+1);const t=o[i];o[i]=o[j];o[j]=t}return o};
  const lineHTML=c=>{
    const f=(c.n-c.lo)/c.u, pos=p=>'left:'+(p*100).toFixed(2)+'%';
    const cl=c.a===c.lo?'#69f0ae':'#8f86b8', cr=c.a===c.hi?'#69f0ae':'#8f86b8';
    return `<div dir="ltr" style="position:relative;height:58px;margin-top:4px">
      <div style="position:absolute;left:0;right:0;top:26px;height:3px;border-radius:2px;background:#5b3fa0"></div>
      <div style="position:absolute;left:50%;top:16px;height:23px;border-left:2px dashed #ffffff55"></div>
      <div style="position:absolute;top:18px;${pos(f)};transform:translateX(-50%);width:14px;height:14px;border-radius:50%;background:#ffd54f;box-shadow:0 0 8px #ffd54f99"></div>
      <div style="position:absolute;top:0;${pos(f)};transform:translateX(-50%);font-size:12px;font-weight:bold;color:#ffd54f">${c.n}</div>
      <div style="position:absolute;top:36px;left:0;font-size:12px;color:${cl}">${c.lo}</div>
      <div style="position:absolute;top:36px;right:0;font-size:12px;color:${cr}">${c.hi}</div>
      <div style="position:absolute;top:36px;left:50%;transform:translateX(-50%);font-size:11px;color:#8f86b8">النص</div>
    </div>`;
  };
  let gen2=0;
  const start=()=>{
    const my=++gen2;
    const TOT=12,best0=+(store.get('rdbest',0)||0);
    let q=0,sc=0,lives=3,over=false,cur=null,streak=0,bestStreak=0,frz=false,card=false;
    const marks=[];
    const prog=()=>{const g=$('#rprog',el);if(!g)return;let h='';
      for(let i=0;i<TOT;i++){const m=marks[i];
        const bg=m===true?'#69f0ae':m===false?'#ef5350':(i===marks.length&&!over?'#ffd54f':'#ffffff22');
        h+=`<span style="height:6px;border-radius:3px;background:${bg}"></span>`}
      g.innerHTML=h};
    el.innerHTML=`<div class="panel row" style="justify-content:space-around;padding:8px 6px"><span style="font-size:13px;color:#cfc6ff">صح <b class="good big" id="rs">0</b></span><span style="font-size:13px;color:#cfc6ff">أرواح <b id="rl" style="display:inline-flex;gap:4px;vertical-align:middle"></b></span><span style="font-size:13px;color:#cfc6ff">الأفضل <b class="gold big" id="rb">${best0}</b></span></div>
      <div id="rprog" style="display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:3px;margin:2px 2px 8px"></div>
      <p id="rq" style="text-align:center;margin:0 0 6px;font-size:13px;color:#cfc6ff">سؤال <b class="gold">1</b>/${TOT} · قرّب لأقرب عشرة</p>
      <div class="panel" id="rcard" style="text-align:center;padding:8px 8px 6px"><div id="rn" style="font-size:40px;font-weight:bold;color:#ffd54f;line-height:1.1">0</div><div id="rl2"></div></div>
      <div id="ro" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px"></div>
      <div class="panel" id="rm" style="text-align:center;min-height:22px;padding:8px;margin-top:8px;font-size:14px">لو الرقم في النص أو أكتر بنقرّب لفوق، وأقل بنقرّب لتحت</div>`;
    const hearts=()=>{$('#rl',el).innerHTML=[0,1,2].map(i=>`<span style="width:12px;height:12px;border-radius:50%;display:inline-block;background:${i<lives?'#ef5350':'#ffffff22'};box-shadow:${i<lives?'0 0 8px #ef535088':'none'}"></span>`).join('')};
    const next=()=>{if(my!==gen2)return;
      cur=gen(q);cur.lock=false;cur.o=opts(cur);
      $('#rq').innerHTML=`سؤال <b class="gold">${q+1}</b>/${TOT} · قرّب لأقرب ${unitName(cur.u)}`;
      $('#rn').textContent=cur.n;$('#rl2').innerHTML='';$('#rm').textContent='لو الرقم في النص أو أكتر بنقرّب لفوق، وأقل بنقرّب لتحت';
      $('#ro').innerHTML=cur.o.map(v=>`<button class="ro" data-v="${v}" style="font-size:24px;font-weight:bold;padding:13px 0;border-radius:12px;cursor:pointer;color:#fff;background:#2a1b4d;border:2px solid #5b3fa0">${v}</button>`).join('');
      $$('.ro',el).forEach(b=>b.onclick=()=>pick(+b.dataset.v));prog()};
    const pick=v=>{if(over||!cur||cur.lock)return;cur.lock=true;
      const ok=v===cur.a;
      if(ok){sc++;streak++;if(streak>bestStreak)bestStreak=streak;beep(800,.08)}else{lives--;streak=0;beep(200,.12)}
      marks.push(ok);$('#rs').textContent=sc;hearts();prog();
      $$('.ro',el).forEach(b=>{const bv=+b.dataset.v;
        if(bv===cur.a){b.style.borderColor='#69f0ae';b.style.background='#1b3a2a';b.style.boxShadow='0 0 0 3px #69f0ae66'}
        else if(bv===v){b.style.borderColor='#ef5350';b.style.background='#3a1b1b';b.style.boxShadow='0 0 0 3px #ef535066'}
        else b.style.opacity='.5';
        b.disabled=true});
      $('#rl2').innerHTML=lineHTML(cur);
      $('#rm').innerHTML=ok?`<b class="good">صح</b>${streak>=3?` · متتالية ${streak}`:''}`:`<b class="bad">غلط</b> · الصح ${cur.a}`;
      q++;
      if(frz)return;
      if(lives<=0||q>=TOT)later(1500,end);else later(1500,next)};
    const end=()=>{if(my!==gen2)return;
      over=true;const rec=sc>best0;const best=rec?sc:best0;
      if(rec)store.set('rdbest',best);$('#rb').textContent=best;
      if(rec&&sc>0){SFX.play('win');confetti()}
      const played=Math.max(1,q),pct=Math.round(sc*100/played);
      prog();
      $('#rq').innerHTML=`<b class="gold">خلصت</b> · ${played===1?'سؤال واحد':played===2?'سؤالين':played+' أسئلة'}`;
      $('#rm').innerHTML=`<b class="${sc>=played*.6?'good':'bad'}">${pct}٪</b>${bestStreak>=3?` · أطول متتالية ${bestStreak}`:''} · ${lives<=0?'خلصت الأرواح':'كمّلت الأسئلة'}`;
      const recLine=rec?'🏆 رقم جديد':(best0>0?('لسه مش أحسن من '+best0):'لسه مفيش رقم');
      const lastLine=cur?('آخر سؤال '+cur.n+' اتقرّب لـ '+cur.a):'';
      el.insertAdjacentHTML('afterbegin',`<div class="panel pop" id="rend" style="text-align:center;padding:14px;margin-bottom:8px"><div class="big ${sc>=played*.6?'good':'gold'}">نتيجتك ${sc} من ${played}</div><p class="muted" style="margin:6px 0 4px">${pct}٪ صح${bestStreak>=3?` · أطول متتالية ${bestStreak}`:''} · ${lives<=0?'خلصت الأرواح':'كمّلت الأسئلة'}</p>${lastLine?`<p class="muted" style="margin:0 0 4px">${lastLine}</p>`:''}<p style="margin:0 0 10px;font-weight:800">${recLine}</p><button class="btn" id="rw">العب تاني</button><button class="btn alt" id="rsh" style="margin-top:8px;width:100%">شارك نتيجتك</button></div>`);
      card=true;
      const n=$('#rw',el);if(n)n.onclick=start;
      const sh=$('#rsh',el);if(sh)sh.onclick=()=>{try{shareResult('rounding','طلعت من «قرّب الرقم» 🎯 بـ '+sc+' من '+played)}catch(e){}}};
    hearts();
    window.__rdx={
      st:()=>({q,sc,lives,over,card,streak,bestStreak,best:+(store.get('rdbest',0)||0),best0,
        marks:marks.slice(),cur:cur?{n:cur.n,u:cur.u,a:cur.a,lo:cur.lo,hi:cur.hi}:null,
        opts:cur?cur.o.slice():[],msg:$('#rm',el).textContent,bar:$('#rprog',el)?$('#rprog',el).children.length:0,
        filled:$('#rprog',el)?Array.from($('#rprog',el).children).map(x=>x.style.background).filter(x=>x.indexOf('239, 83, 80')>-1||x.indexOf('105, 240, 174')>-1).length:0}),
      pick:v=>{pick(v);return true},
      answerOk:()=>{if(!cur)return false;pick(cur.a);return true},
      answerBad:()=>{if(!cur)return false;const w=cur.o.find(v=>v!==cur.a);pick(w===undefined?cur.a+1:w);return true},
      next:()=>{next();return true},
      endNow:()=>{end();return true},
      dismiss:()=>{const c=$('#rend',el);if(c)c.style.display='none';card=false;return true},
      cardText:()=>{const c=$('#rend',el);return c?c.textContent:''},
      share:()=>{const b=$('#rsh',el);if(b){b.click();return true}return false},
      restart:()=>{start();return true},
      freeze:v=>{frz=v!==false;return frz}};
    window.__rd=()=>({cur:()=>cur,pick,sc:()=>sc,lives:()=>lives,gen,rnd,streak:()=>streak,bestStreak:()=>bestStreak,
      over:()=>over,best:()=>+(store.get('rdbest',0)||0),restart:start,freeze:v=>{frz=v!==false},
      hud:()=>({s:$('#rs',el).textContent,b:$('#rb',el).textContent,hearts:$('#rl',el).children.length}),
      msg:()=>$('#rm',el).textContent,feedback:()=>$('#rl2').textContent,
      lineRect:()=>{const g=$('#rl2');const r=g.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}},
      gridRect:()=>{const g=$('#ro',el);const r=g.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}},
      msgRect:()=>{const m=$('#rm',el);const r=m.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}}});
    next();
  };
  start();
});
