/* ===== هرم الأرقام ===== */
add('pyramid','هرم الأرقام','🔺','ألعاب ذكاء','كل رقم فوق = مجموع الرقمين تحته. لاقي الرقم الناقص — 3 مستويات وشرح للطريقة ومتتالي',el=>{
  const R=n=>Math.floor(Math.random()*n);
  const TOT=10;
  const DIFFS=[['easy','سهل',3,9],['normal','عادي',4,12],['hard','صعب',5,15]];
  let best=0,bestStreak=0;
  const cnt=n=>n===0?'ولا واحدة':n===1?'واحدة':n===2?'اتنين':''+n;

  const build=(N,maxV)=>{const base=Array.from({length:N},()=>1+R(maxV));const rows=[base];
    for(let i=1;i<N;i++){const p=rows[i-1];rows.push(p.slice(1).map((v,k)=>v+p[k]))}return rows};

  const start=()=>{
    let diff='normal';try{const d=store.get('pydiff','');if(d==='easy'||d==='normal'||d==='hard')diff=d}catch(e){}
    const suf=diff==='easy'?'e':diff==='hard'?'h':'n',bk='pybest_'+suf,sk='pystreak_'+suf;
    best=+(store.get(bk,0)||0);bestStreak=+(store.get(sk,0)||0);
    if(diff==='normal'){if(!best)best=+(store.get('pybest',0)||0);if(!bestStreak)bestStreak=+(store.get('pystreak',0)||0)}
    const bestAtStart=best,streakAtStart=bestStreak;
    let q=0,score=0,combo=0,bestCombo=0,cur=null,over=false,revealed=false,lastMsg='',lastLine='';
    el.innerHTML='<div class="panel" id="pyHud" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px;font-size:12px;text-align:center;padding:8px 4px">'
      +'<span>سؤال <b class="gold" id="pq" style="font-size:17px">1</b>/10</span>'
      +'<span>صح <b class="good" id="ps" style="font-size:17px">0</b></span>'
      +'<span>متتالي <b class="gold" id="pk" style="font-size:17px">0</b></span>'
      +'<span>الأفضل <b class="gold" id="pb" style="font-size:17px">0</b></span></div>'
      +'<div id="pyend"></div>'
      +'<div class="row" id="pyd" style="margin:0 0 4px">'+DIFFS.map(([k,t])=>'<button class="btn sm" data-d="'+k+'" style="margin:2px;color:#fff">'+t+'</button>').join('')+'</div>'
      +'<div class="panel" id="pt" dir="ltr" style="text-align:center;padding:8px 4px"><div id="pyr"></div><div id="pym" dir="ltr" style="font-size:13px;min-height:20px;margin-top:6px"></div>'
      +'<button class="btn" id="pyn" style="display:none;margin-top:6px">التالي</button></div>'
      +'<div id="po" dir="ltr" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px"></div>'
      +'<div class="panel" style="text-align:center;font-size:12px;opacity:.85" id="ph">اختار الرقم الناقص في المربع الأحمر</div>';
    const g=id=>document.getElementById(id);

    const drawChips=()=>{DIFFS.forEach(([k])=>{const b=el.querySelector('[data-d="'+k+'"]');if(!b)return;
      const on=k===diff;b.style.background=on?'#5e35b1':'#241640';
      b.style.boxShadow=on?'inset 0 0 0 2px #b39ddb':'0 3px 0 #12082a'});
      const b2=g('pb');if(b2)b2.textContent=Math.max(best,score);};

    const drawPyramid=()=>{
      const N=cur.rows.length,box=g('pyr');
      if(!box)return;
      let h='';
      for(let ri=N-1;ri>=0;ri--){
        const row=cur.rows[ri];
        h+='<div style="display:flex;justify-content:center;gap:4px;margin:4px 0">';
        for(let ci=0;ci<row.length;ci++){
          const hid=ri===cur.r&&ci===cur.c;
          const kid=revealed&&ri===cur.r-1&&(ci===cur.c||ci===cur.c+1);
          const bg=hid?(revealed?'#2e7d32':'#c62828'):'#2a1b4d';
          const ring=kid?'inset 0 0 0 2px #ffd54a':'none';
          h+='<div style="min-width:42px;padding:7px 3px;border-radius:8px;font-size:18px;font-weight:700;background:'+bg+';color:'+(hid?'#fff':'#ffd54a')+';box-shadow:'+ring+'">'+(hid&&!revealed?'؟':row[ci])+'</div>';
        }
        h+='</div>';
      }
      box.innerHTML=h;};

    const drawHud=()=>{const a=g('pq');if(a)a.textContent=q+1;const b=g('ps');if(b)b.textContent=score;
      const c=g('pk');if(c)c.textContent=combo;drawChips();};

    const newQ=()=>{
      const spec=DIFFS.find(d=>d[0]===diff);
      const N=spec[2],maxV=spec[3];
      const rows=build(N,maxV);
      const r=1+R(N-1);
      const c=R(rows[r].length);
      const a=rows[r][c];
      const set=new Set([a]);let guard=0;
      while(set.size<4&&guard++<300){const k=a+R(7)-3;if(k>0)set.add(k)}
      let k=1;while(set.size<4&&k<200){if(a+k>0)set.add(a+k);k++}
      cur={rows,r,c,a,opts:[...set].sort(()=>Math.random()-.5)};
      revealed=false;lastMsg='';
      const m=g('pym');if(m)m.innerHTML='';
      const n=g('pyn');if(n)n.style.display='none';
      const o=g('po');
      if(o)o.innerHTML=cur.opts.map(v=>'<button class="btn pvo" data-v="'+v+'" style="font-size:22px;padding:12px 0;background:#2a1b4d;color:#fff;border:2px solid #5b3fa0">'+v+'</button>').join('');
      el.querySelectorAll('.pvo').forEach(b=>b.onclick=()=>pick(+b.dataset.v));
      drawPyramid();drawHud();
    };

    const pick=v=>{
      if(over||revealed)return;
      revealed=true;
      const ok=v===cur.a;
      if(ok){score++;combo++;if(combo>bestCombo)bestCombo=combo;
        if(combo>bestStreak){bestStreak=combo;try{store.set(sk,bestStreak)}catch(e){}}
        if(score>best){best=score;try{store.set(bk,best)}catch(e){}}
        beep(760,.07)}
      else{combo=0;beep(170,.14)}
      el.querySelectorAll('.pvo').forEach(b=>{const bv=+b.dataset.v;
        if(bv===cur.a)b.style.background='#2e7d32';
        else if(bv===v)b.style.background='#c62828';});
      const kids=[cur.rows[cur.r-1][cur.c],cur.rows[cur.r-1][cur.c+1]];
      const m=g('pym');
      if(m)m.innerHTML=(ok?'<b class="good">صح</b>':'<b class="bad">غلط</b>')+' <span dir="ltr" style="unicode-bidi:isolate">· '+kids[0]+' + '+kids[1]+' = <b class="gold">'+cur.a+'</b></span>';
      lastMsg=m?m.textContent:'';
      const n=g('pyn');if(n){n.style.display='';n.textContent=(q+1>=TOT?'شوف نتيجتك':'التالي')}
      drawPyramid();drawHud();
    };

    const go=()=>{
      if(q+1>=TOT){end();return}
      q++;newQ();
    };

    const end=()=>{
      if(over)return;over=true;
      const bestStored=+(store.get(bk,0)||0);
      const rec=score>bestAtStart;
      if(score>bestStored){best=score;try{store.set(bk,best)}catch(e){}}
      const streakStored=+(store.get(sk,0)||0);
      if(bestCombo>streakStored){bestStreak=bestCombo;try{store.set(sk,bestStreak)}catch(e){}}
      beep(700,.25);
      const lvl=(DIFFS.find(d=>d[0]===diff)||DIFFS[1])[1];
      const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
      const l1='جبت '+cnt(score)+' صح من 10';
      const l2='أطول سلسلة صح ورا بعض: '+cnt(bestCombo);
      const l3='أحسن نتيجة عندك في «'+lvl+'»: '+cnt(Math.max(bestStored,score))+' من 10';
      const l4='أحسن سلسلة عندك: '+cnt(Math.max(streakStored,bestCombo))+' صح ورا بعض';
      lastLine='هرم الأرقام · '+title+' · '+l1+' · '+l2;
      ['pyHud','pyd','pt','po','ph'].forEach(id=>{const e=g(id);if(e)e.style.display='none'});
      const e0=g('pyend');if(e0)e0.innerHTML='';
      const oldc=el.querySelector('#pyCard');if(oldc)oldc.remove();
      el.insertAdjacentHTML('afterbegin',`<div class="panel" id="pyCard" style="text-align:center;margin:0 0 8px;padding:12px 10px">
        <div class="big good" id="pyT" style="font-size:17px">${title}</div>
        <div class="muted" id="pyL" style="font-size:12.5px;margin-top:5px;line-height:1.75">${l1}<br>${l2}<br>${l3}<br>${l4}</div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn" id="pyA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
          <button class="btn alt" id="pySh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
        </div></div>`);
      const a=g('pyA');if(a)listen(a,'click',()=>start());
      const sh=g('pySh');if(sh)listen(sh,'click',()=>shareResult('pyramid',lastLine));
      drawHud();
    };

    el.querySelectorAll('[data-d]').forEach(b=>listen(b,'click',()=>{
      if(b.dataset.d===diff)return;diff=b.dataset.d;try{store.set('pydiff',diff)}catch(e){}
      start();}));
    const n=g('pyn');if(n)listen(n,'click',()=>go());

    window.__py=()=>({cur:()=>cur,pick,go,newQ,score:()=>score,q:()=>q,combo:()=>combo,over:()=>over,
      revealed:()=>revealed,diff:()=>diff,best:()=>best,bestStreak:()=>bestStreak,last:()=>lastMsg,
      nextVisible:()=>{const b=g('pyn');return !!b&&b.style.display!=='none'},
      rows:()=>cur?cur.rows:null,hidden:()=>cur?{r:cur.r,c:cur.c,a:cur.a}:null,
      opts:()=>cur?cur.opts:[],hud:()=>{const e=g('ph');return e?e.textContent:''},
      card:()=>!!el.querySelector('#pyCard'),cardText:()=>{const c=el.querySelector('#pyCard');return c?c.innerText:''},
      cardFirst:()=>{const c=el.querySelector('#pyCard');return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
      line:()=>lastLine,share:()=>{const b=g('pySh');if(b){b.click();return true}return false},
      finishNow:(sc,st)=>{if(typeof sc==='number')score=sc;if(typeof st==='number'){bestCombo=st;combo=st}over=false;end();return true},
      bestAtStart:()=>bestAtStart,streakAtStart:()=>streakAtStart,bk:()=>bk,sk:()=>sk,
      hudVisible:()=>{const h=g('pyHud');return !!h&&h.style.display!=='none'},
      nextLabel:()=>{const b=g('pyn');return b?b.textContent:''},
      nextShown:()=>{const b=g('pyn');return !!b&&b.style.display!=='none'},
      setScore:v=>{score=v;return score},
      storedBest:()=>+(store.get(bk,0)||0),storedStreak:()=>+(store.get(sk,0)||0),
      endNow:()=>end()});
    newQ();
  };
  start();
});
