/* ===== اللي اتغير ===== */
add('changed','اللي اتغير','🔍','ألعاب ذكاء','شبكة ألوان بتظهر لك ثواني، بعدها بتتغطى ويتغير لون مربع واحد بس — دوس على المربع اللي اتغير. ٨ جولات والوقت بيجري',el=>{
  const ROUNDS=8;
  const PAL=['#ff6b6b','#ffd166','#06d6a0','#118ab2','#b388ff','#ff9f1c','#4dd0e1','#f06292'];
  const R=n=>Math.floor(Math.random()*n);
  const showMs=r=>Math.max(1500,2500-r*130);
  const pickMs=r=>Math.max(3500,5000-r*150);
  const COVER=700,RES=1200;
  let gen=0;
  const start=()=>{
    gen++;const G=gen;
    let grid=[],changedIdx=-1,round=0,score=0,streak=0,bestStreak=0,phase='show',tLeft=0,total=1,t0=Date.now(),over=false,msg='',frozen=false;
    const rec=+(store.get('chgBest',0)||0),oldC=+(store.get('chgCombo',0)||0);
    const Q=s=>el.querySelector(s);
    el.innerHTML=`<div class="panel" id="cgh" style="display:flex;gap:6px 10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px">
        <span id="cgR">جولة 1/8</span><span id="cgS">صح 0</span><span id="cgK" style="display:none;color:#f0c040"></span><span id="cgB">أفضل 0</span></div>
      <div style="display:flex;justify-content:space-between;font-size:13px;margin:0 0 6px;padding:0 2px">
        <span id="cgP" class="muted">بص على الألوان</span><span id="cgT" class="muted">2.5</span></div>
      <div style="height:6px;background:rgba(255,255,255,.13);border-radius:99px;overflow:hidden;margin:0 0 10px"><div id="cgBar" style="height:100%;width:100%;background:#118ab2;border-radius:99px;transition:width .1s"></div></div>
      <div class="panel" style="padding:8px"><div id="cgG" dir="ltr" style="display:grid;gap:8px;max-width:330px;margin:0 auto"></div></div>
      <div class="panel" id="cgM" style="text-align:center;font-size:15px;min-height:22px">بص على الألوان كويس</div>`;
    const phaseLabel=()=>phase==='show'?'بص على الألوان':(phase==='cover'?'…':(phase==='pick'?'دوس على المربع اللي اتغير':(phase==='end'?'خلصت':'النتيجة')));
    const hud=()=>{
      const a=Q('#cgR'),b=Q('#cgS'),c=Q('#cgK'),d=Q('#cgB'),p=Q('#cgP'),t=Q('#cgT'),bar=Q('#cgBar');
      if(!a)return;
      a.textContent=over?'خلصت':('جولة '+Math.min(round+1,ROUNDS)+'/'+ROUNDS);
      b.textContent='صح '+score;
      d.textContent='أفضل '+Math.max(rec,score);
      if(streak>=2&&!over){c.style.display='';c.innerHTML='متتالي <span dir="ltr" style="unicode-bidi:isolate">×'+streak+'</span>'}
      else{c.style.display='none';c.textContent=''}
      if(p)p.textContent=phaseLabel();
      if(t)t.textContent=(Math.max(tLeft,0)/1000).toFixed(1);
      if(bar){
        bar.style.width=Math.round(100*Math.max(0,Math.min(1,tLeft/total)))+'%';
        bar.style.background=phase==='show'?'#118ab2':(phase==='cover'?'#6b6b8a':(phase==='pick'?(tLeft<1500?'#ef5350':'#f0c040'):'#66bb6a'));
      }
    };
    const draw=()=>{
      const g=Q('#cgG');if(!g)return;
      const n=round<4?4:5;
      g.style.gridTemplateColumns='repeat('+n+',minmax(0,1fr))';
      const hide=(phase==='cover'||phase==='pick');
      g.innerHTML=grid.map((c,i)=>{
        const bg=hide?'#2b2b3d':PAL[c];
        const ring=(phase==='result'&&i===changedIdx)?';box-shadow:0 0 0 3px #fff;transform:scale(1.05)':'';
        return '<div data-i="'+i+'" style="height:'+(n===4?50:40)+'px;border-radius:12px;background:'+bg+ring+'"></div>';
      }).join('');
      Array.prototype.forEach.call(g.querySelectorAll('[data-i]'),d=>listen(d,'click',()=>tap(+d.getAttribute('data-i'))));
      hud();
    };
    const newRound=()=>{
      const n=round<4?4:5;
      grid=[];for(let i=0;i<n*n;i++)grid.push(R(PAL.length));
      changedIdx=-1;phase='show';total=showMs(round);tLeft=total;msg='بص على الألوان كويس';
      const m=Q('#cgM');if(m)m.textContent=msg;
      draw();
    };
    const step=()=>{
      if(G!==gen||over)return;
      if(phase==='show'){
        changedIdx=R(grid.length);
        let nc=R(PAL.length);if(nc===grid[changedIdx])nc=(nc+1)%PAL.length;
        grid[changedIdx]=nc;
        phase='cover';total=COVER;tLeft=COVER;msg='…';
        const m=Q('#cgM');if(m)m.textContent=msg;
        draw();return;
      }
      if(phase==='cover'){phase='pick';total=pickMs(round);tLeft=total;msg='دوس على المربع اللي اتغير';const m=Q('#cgM');if(m)m.textContent=msg;draw();return}
      if(phase==='pick'){
        phase='result';total=RES;tLeft=RES;streak=0;msg='الوقت خلص · المربع اللي اتغير متعلّم';
        const m=Q('#cgM');if(m)m.textContent=msg;
        draw();return;
      }
      if(phase==='result'){
        round++;
        if(round>=ROUNDS){end();return}
        newRound();return;
      }
    };
    const tap=i=>{
      if(over||phase!=='pick')return null;
      const ok=(i===changedIdx);
      if(ok){score++;streak++;if(streak>bestStreak)bestStreak=streak;msg='صح';beep(800,.05)}
      else{streak=0;msg='لأ · اللي اتغير كان متعلّم';beep(200,.1)}
      phase='result';total=RES;tLeft=RES;
      const m=Q('#cgM');if(m)m.textContent=msg;
      draw();
      return ok;
    };
    const iv=setInterval(()=>{
      if(G!==gen||over||!el.isConnected){clearInterval(iv);return}
      if(frozen||phase==='end')return;
      tLeft-=100;
      if(tLeft<=0){step();return}
      hud();
    },100);
    onLeave(()=>clearInterval(iv));
    const end=()=>{
      if(over)return;over=true;phase='end';
      if(score>rec)store.set('chgBest',score);
      if(bestStreak>oldC)store.set('chgCombo',bestStreak);
      const nr=score>rec,secs=Math.max(1,Math.round((Date.now()-t0)/1000));
      const card=document.createElement('div');
      card.className='panel pop';card.id='cgCard';card.style.textAlign='center';
      card.innerHTML='<div class="big gold">خلصت</div>'+
        '<div class="big">عرفت '+score+' من '+ROUNDS+'</div>'+
        '<div class="muted" style="margin:5px 0">أحسن متتالية '+bestStreak+'</div>'+
        '<div style="margin:7px 0">'+(nr?'<b class="good">رقم قياسي جديد</b>':'<span class="muted">أفضل نتيجة '+Math.max(rec,score)+'/'+ROUNDS+'</span>')+'</div>'+
        '<div class="muted" style="font-size:13px">الوقت '+secs+' ثانية</div>'+
        '<button class="btn" id="cgNw" style="margin-top:11px">العب تاني</button>'+
        '<button class="btn alt" id="cgSh" style="margin-top:8px">شارك نتيجتك</button>';
      el.insertBefore(card,el.firstChild);
      listen(Q('#cgNw'),'click',start);
      listen(Q('#cgSh'),'click',()=>shareResult('changed','عرفت '+score+' من '+ROUNDS+' في «اللي اتغير»'));
      hud();
    };
    window.__cgn={phase:()=>phase,round:()=>round,score:()=>score,streak:()=>streak,bestStreak:()=>bestStreak,best:()=>Math.max(rec,score),over:()=>over,
      changed:()=>changedIdx,grid:()=>grid.slice(),cells:()=>{const g=Q('#cgG');return g?g.querySelectorAll('[data-i]').length:0},
      cellBg:i=>{const g=Q('#cgG');if(!g)return '';const d=g.querySelector('[data-i="'+i+'"]');return d?d.style.background:''},
      cellRing:i=>{const g=Q('#cgG');if(!g)return '';const d=g.querySelector('[data-i="'+i+'"]');return d?d.style.boxShadow:''},
      tap:i=>{const g=Q('#cgG');if(!g)return null;const d=g.querySelector('[data-i="'+i+'"]');if(!d)return null;d.click();return true},
      adv:ms=>{tLeft-=ms;if(tLeft<=0){step();return true}hud();return false},
      step:()=>{step();return phase},
      msg:()=>{const m=Q('#cgM');return m?m.textContent:''},hudText:()=>{const h=Q('#cgh');return h?h.textContent:''},
      bar:()=>{const b=Q('#cgBar');return b?b.style.width:''},barColor:()=>phase==='show'?'blue':(phase==='cover'?'grey':(phase==='pick'?(tLeft<1500?'red':'gold'):'green')),
      freeze:v=>{if(v!==undefined)frozen=!!v;return frozen},
      card:()=>!!Q('#cgCard'),cardText:()=>{const c=Q('#cgCard');return c?c.textContent:''}};
    newRound();
  };
  start();
});
