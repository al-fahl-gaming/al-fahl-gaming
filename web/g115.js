/* ===== الأرقام الرومانية ===== */
add('roman','الأرقام الرومانية','🏛️','ألعاب معلومات','حوّل بين الأرقام الرومانية والعادية. ١٢ سؤال، وكل غلطة بتاخد روح من ٣، وبعد كل إجابة بتشوف الحروف بتتجمع إزاي',el=>{
  const MAP=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
  const VAL={I:1,V:5,X:10,L:50,C:100,D:500,M:1000};
  const toR=n=>{let s='';for(let i=0;i<MAP.length;i++){while(n>=MAP[i][0]){s+=MAP[i][1];n-=MAP[i][0]}}return s};
  const R=n=>Math.floor(Math.random()*n);
  const partsOf=r=>{const out=[];let i=0;
    while(i<r.length){let hit=null;for(let k=0;k<MAP.length;k++){if(r.indexOf(MAP[k][1],i)===i){hit=MAP[k];break}}
      if(!hit)break;out.push({l:hit[1],v:hit[0],sub:hit[1].length>1});i+=hit[1].length}
    return out};
  const gen=q=>{const mx=q<3?19:q<6?99:q<9?499:1999;let n=4+R(mx-3);if(n<4)n=4;
    return {n,r:toR(n),dir:(q%2===0?'r2n':'n2r')}};
  const opts=c=>{const f=v=>c.dir==='r2n'?String(v):toR(v);const corr=f(c.n);const cand=[];
    [1,-1,10,-10,5,-5,2,-2,20,-20,100,-100].forEach(d=>{const v=c.n+d;
      if(v>0&&v<4000){const s=f(v);if(s!==corr&&cand.indexOf(s)<0)cand.push(s)}});
    const o=[corr];while(o.length<4&&cand.length)o.push(cand.shift());
    for(let i=o.length-1;i>0;i--){const j=R(i+1);const t=o[i];o[i]=o[j];o[j]=t}return o};
  const chipsHTML=n=>partsOf(toR(n)).map(p=>{
    const cap=p.sub?`${VAL[p.l[1]]} − ${VAL[p.l[0]]}`:String(p.v);
    return `<span style="display:inline-flex;flex-direction:column;align-items:center;min-width:32px;padding:2px 5px;border-radius:8px;border:1.5px solid ${p.sub?'#ffb74d':'#5b3fa0'};background:${p.sub?'#3a2a10':'#2a1b4d'}"><b style="font-size:15px;letter-spacing:1px;color:#ffd54f">${p.l}</b><span style="font-size:10px;color:#cfc6ff;direction:ltr;white-space:nowrap">${cap}</span></span>`}).join('');
  let gen2=0;
  const plA=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
  const plQ=n=>n===0?'ولا سؤال':n===1?'سؤال واحد':n===2?'سؤالين':(n<=10?n+' أسئلة':n+' سؤال');
  const start=()=>{
    const my=++gen2;
    const TOT=12;let best0=+(store.get('rmbest',0)||0);let liveBest=best0;
    let q=0,sc=0,lives=3,over=false,cur=null,streak=0,bestStreak=0,frz=false;
    let bestAcc=+(store.get('rmacc',0)||0),bestStreakAll=+(store.get('rmstreak',0)||0);
    el.innerHTML=`<div class="panel" id="rmCard" style="display:none;text-align:center;padding:12px;margin:0 0 8px"></div>
      <div id="rmBody"><div class="panel row" style="justify-content:space-around;padding:8px 6px"><span style="font-size:13px;color:#cfc6ff">صح <b class="good big" id="ns">0</b></span><span style="font-size:13px;color:#cfc6ff">أرواح <b id="nl" style="display:inline-flex;gap:4px;vertical-align:middle"></b></span><span style="font-size:13px;color:#cfc6ff">الأفضل <b class="gold big" id="nb">${best0}</b></span></div>
      <p id="nq" style="text-align:center;margin:0 0 6px;font-size:13px;color:#cfc6ff">سؤال <b class="gold">1</b>/${TOT} · الرقم الروماني ده بكام؟</p>
      <div class="panel" id="ncard" style="text-align:center;padding:6px 6px 4px"><div id="nt" dir="ltr" style="font-size:40px;font-weight:bold;color:#ffd54f;letter-spacing:3px;line-height:1.15">XIV</div><div id="nx" dir="ltr" style="display:flex;flex-wrap:wrap;justify-content:center;gap:4px;margin-top:4px"></div></div>
      <div id="no" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px"></div>
      <div class="panel" id="nm" style="text-align:center;min-height:22px;padding:8px;margin-top:8px;font-size:14px">I = 1 · V = 5 · X = 10 · L = 50 · C = 100</div>
      </div>`;
    const hearts=()=>{$('#nl',el).innerHTML=[0,1,2].map(i=>`<span style="width:12px;height:12px;border-radius:50%;display:inline-block;background:${i<lives?'#ef5350':'#ffffff22'};box-shadow:${i<lives?'0 0 8px #ef535088':'none'}"></span>`).join('')};
    const next=()=>{if(my!==gen2)return;
      cur=gen(q);cur.lock=false;cur.o=opts(cur);
      $('#nq').innerHTML=`سؤال <b class="gold">${q+1}</b>/${TOT} · ${cur.dir==='r2n'?'الرقم الروماني ده بكام؟':'إيه الرقم الروماني للرقم ده؟'}`;
      $('#nt').textContent=cur.dir==='r2n'?cur.r:String(cur.n);
      $('#nt').style.letterSpacing=cur.dir==='r2n'?'3px':'0';
      $('#nx').innerHTML='';
      $('#nm').textContent='I = 1 · V = 5 · X = 10 · L = 50 · C = 100';
      $('#no').innerHTML=cur.o.map((s,i)=>`<button class="no" data-i="${i}" dir="ltr" style="font-size:${cur.dir==='r2n'?22:18}px;font-weight:bold;padding:11px 4px;border-radius:12px;cursor:pointer;color:#fff;background:#2a1b4d;border:2px solid #5b3fa0;letter-spacing:1px">${s}</button>`).join('');
      $$('.no',el).forEach(b=>b.onclick=()=>pick(+b.dataset.i))};
    const pick=i=>{if(over||!cur||cur.lock)return;cur.lock=true;
      const corr=cur.dir==='r2n'?String(cur.n):cur.r;
      const ok=cur.o[i]===corr;
      if(ok){sc++;streak++;if(streak>bestStreak)bestStreak=streak;beep(800,.08)}else{lives--;streak=0;beep(200,.12)}
      $('#ns').textContent=sc;hearts();if(sc>liveBest){liveBest=sc;store.set('rmbest',liveBest);const nbL=$('#nb',el);if(nbL)nbL.textContent=liveBest}
      $$('.no',el).forEach(b=>{const s=cur.o[+b.dataset.i];
        if(s===corr){b.style.borderColor='#69f0ae';b.style.background='#1b3a2a';b.style.boxShadow='0 0 0 3px #69f0ae66'}
        else if(+b.dataset.i===i){b.style.borderColor='#ef5350';b.style.background='#3a1b1b';b.style.boxShadow='0 0 0 3px #ef535066'}
        else b.style.opacity='.5';
        b.disabled=true});
      $('#nx').innerHTML=chipsHTML(cur.n);
      const ans=cur.dir==='r2n'?`${cur.r} = ${cur.n}`:`${cur.n} = ${cur.r}`;
      $('#nm').innerHTML=ok?`<b class="good">صح</b> · ${ans}${streak>=3?` · متتالية ${streak}`:''}`:`<b class="bad">غلط</b> · ${ans}`;
      q++;
      if(frz)return;
      if(lives<=0||q>=TOT)later(1500,end);else later(1500,next)};
    const end=()=>{if(my!==gen2)return;
      over=true;
      const rec=sc>best0,best=rec?sc:best0;
      if(rec){store.set('rmbest',best);liveBest=best}
      const nbEl=$('#nb',el);if(nbEl)nbEl.textContent=best;
      if(rec&&sc>0){SFX.play('win');confetti()}
      const played=Math.max(1,q),pct=Math.round(sc*100/played);
      const accBest=Math.max(bestAcc,pct);
      if(pct>bestAcc){bestAcc=pct;store.set('rmacc',pct)}
      if(bestStreak>bestStreakAll){bestStreakAll=bestStreak;store.set('rmstreak',bestStreak)}
      const cardEl=$('#rmCard',el),bodyEl=$('#rmBody',el);
      if(cardEl){
        cardEl.innerHTML=`<div class="big ${rec?'good':'gold'}">${rec?'رقم قياسي جديد!':'خلصت الجولة'}</div>
          <div style="font-size:14.5px;margin-top:6px">جبت ${plA(sc)} صح من ${plQ(played)}</div>
          <div style="font-size:13.5px;margin-top:4px;color:#cfc6ff">دقة <b class="gold">${pct}٪</b></div>
          <div style="font-size:13px;margin-top:4px;color:#cfc6ff">أطول سلسلة في الجولة: <b class="gold">${plA(bestStreak)}</b></div>
          <div style="font-size:13px;margin-top:2px;color:#cfc6ff">أحسن نتيجة عندك: <b class="gold">${plA(best)} صح</b></div>
          <p class="muted" style="margin:6px 0 8px;font-size:12.5px">أحسن دقة عندك: <b class="gold">${accBest}٪</b> · ${lives<=0?'خلصت الأرواح':'كمّلت الأسئلة'}</p>
          <div class="row" style="gap:8px"><button class="btn" id="rmA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button><button class="btn alt" id="rmSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div>`;
        cardEl.style.display='block';
      }
      if(bodyEl)bodyEl.style.display='none';
      const a=$('#rmA',el);if(a)a.onclick=start;
      const sh=$('#rmSh',el);if(sh)sh.onclick=()=>shareResult('roman','جاوبت '+sc+' من '+played+' في «الأرقام الرومانية» على الفحل جيمنج')};
    hearts();
    window.__rom=()=>({cur:()=>cur,pick,sc:()=>sc,lives:()=>lives,gen,opts,toR,partsOf,chips:()=>$('#nx',el).innerHTML,
      streak:()=>streak,bestStreak:()=>bestStreak,over:()=>over,best:()=>+(store.get('rmbest',0)||0),restart:start,freeze:v=>{frz=v!==false},
      hud:()=>({s:$('#ns',el).textContent,b:$('#nb',el).textContent,hearts:$('#nl',el).children.length}),
      msg:()=>$('#nm',el).textContent,
      gridRect:()=>{const g=$('#no',el);const r=g.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}},
      msgRect:()=>{const m=$('#nm',el);const r=m.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}}});
    window.__rmn={st:()=>({q,sc,lives,over,streak,bestStreak,best:+(store.get('rmbest',0)||0),bestAcc,card:!!$('#rmCard',el)&&$('#rmCard',el).style.display!=='none',share:!!$('#rmSh',el),dir:cur?cur.dir:'',corr:cur?(cur.dir==='r2n'?String(cur.n):cur.r):'',opts:cur?cur.o.slice():[],locked:cur?!!cur.lock:false,msg:$('#nm',el).textContent}),
      pick:i=>pick(i),
      adv:()=>{if(over)return;if(lives<=0||q>=TOT){end();return}next()},
      hold:()=>{frz=true},
      go:()=>{frz=false},
      rightIdx:()=>{if(!cur)return -1;const corr=cur.dir==='r2n'?String(cur.n):cur.r;return cur.o.indexOf(corr)},
      wrongIdx:()=>{if(!cur)return -1;const corr=cur.dir==='r2n'?String(cur.n):cur.r;for(let i=0;i<cur.o.length;i++)if(cur.o[i]!==corr)return i;return -1},
      card:()=>{const c=$('#rmCard',el);return !!c&&c.style.display!=='none'},
      cardFirst:()=>{const c=$('#rmCard',el);return !!c&&el.firstElementChild===c},
      bodyDisp:()=>{const b=$('#rmBody',el);return b?b.style.display:''},
      endNow:o=>{o=o||{};if(typeof o.score==='number')sc=o.score;if(typeof o.played==='number')q=Math.max(q,o.played);if(typeof o.streak==='number'&&o.streak>bestStreak)bestStreak=o.streak;if(o.lives===0)lives=0;end()},
      cardText:()=>{const c=$('#rmCard',el);return c&&c.style.display!=='none'?c.innerText:''}};
    next();
  };
  start();
});
