/* ===== زوجي ولا فردي ===== */
add('evenodd','زوجي ولا فردي','⚖️','ألعاب سرعة','صنّف الأرقام بسرعة: زوجي/فردي، وبعدين أولي/مش أولي (٣٠ ثانية)',el=>{
  const R=n=>Math.floor(Math.random()*n);
  const isP=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
  const smDiv=n=>{for(let i=2;i*i<=n;i++)if(n%i===0)return i;return 0};
  const iso=n=>'<span dir="ltr" style="unicode-bidi:isolate;display:inline-block">'+n+'</span>';
  let gen=0;
  const start=()=>{
    gen++;const G=gen;
    let t=30,score=0,miss=0,combo=0,bestCombo=0,over=false,cur=null,lastLine='';
    const rec=+(store.get('eobest',0)||0), oldCombo=+(store.get('eocombo',0)||0);
    const q1=s=>el.querySelector(s);
    el.innerHTML=`<div class="panel" id="evzh" style="display:flex;gap:6px 10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px">
        <span id="evzt">الوقت 30</span><span id="evzsc">نقاط 0</span><span id="evzcb" style="display:none;color:#f0c040"></span><span id="evzbs">أفضل 0</span></div>
      <div style="height:6px;background:rgba(255,255,255,.13);border-radius:99px;overflow:hidden;margin:0 0 10px"><div id="evzb" style="height:100%;width:100%;background:#f0c040;border-radius:99px;transition:width .3s"></div></div>
      <div id="evzs"></div>`;
    const lvl=()=>score<10?0:1;
    const hud=()=>{
      const a=q1('#evzt'),b=q1('#evzsc'),c=q1('#evzcb'),d=q1('#evzbs'),bar=q1('#evzb');
      if(!a)return;
      a.textContent='الوقت '+Math.max(0,t);
      b.textContent='نقاط '+score;
      d.textContent='أفضل '+Math.max(rec,score);
      if(combo>=2&&!over){c.style.display='';c.innerHTML='متتالي <span dir="ltr" style="unicode-bidi:isolate">×'+combo+'</span>'}
      else{c.style.display='none';c.textContent=''}
      if(bar)bar.style.width=Math.max(0,Math.min(100,Math.round(t/30*100)))+'%';
    };
    const why=(ok,q,extra)=>{
      const m=q1('#evzm');if(!m||!q)return;
      const n=q.n;let r;
      if(q.q.indexOf('أولي')>=0){const d=smDiv(n);r=d?('مش أولي لأن بيتقسم على '+iso(d)):'أولي لأن مفيش قسمة غير على نفسه'}
      else{r=(n%2===0?'زوجي':'فردي')+' لأن آخره '+iso(n%10)}
      m.innerHTML='<div dir="rtl">'+(ok?'<b class="good">صح</b>':'<b class="bad">غلط</b>')+' · <b>'+iso(n)+'</b> '+r+(extra?' · <b class="gold">'+extra+'</b>':'')+'</div>';
    };
    const mk=()=>{
      const lv=lvl();
      if(lv===0){const n=1+R(99);cur={n,q:'الرقم ده...',y:'زوجي',n2:'فردي',ans:n%2===0}}
      else{const n=2+R(97);cur={n,q:'هل الرقم ده أولي؟ (بيتقسم على نفسه وعلى ١ بس)',y:'أولي',n2:'مش أولي',ans:isP(n)}}
      const a=q1('#evzn'),b=q1('#evzq'),c=q1('#evz1'),d=q1('#evz2'),lv2=q1('#evzlv');
      if(a)a.textContent=cur.n;
      if(b)b.textContent=cur.q;
      if(c)c.textContent=cur.y;
      if(d)d.textContent=cur.n2;
      if(lv2)lv2.textContent='المرحلة: '+(lv===0?'زوجي ولا فردي':'أولي ولا مش أولي');
    };
    const plAns=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
    const plHit=n=>n===0?'ولا ضربة':n===1?'ضربة واحدة':n===2?'ضربتين':(n<=10?n+' ضربات':n+' ضربة');
    const end=()=>{
      if(over)return;over=true;
      const bestStored=+(store.get('eobest',0)||0);
      if(score>bestStored)store.set('eobest',score);
      const comboStored=+(store.get('eocombo',0)||0);
      if(bestCombo>comboStored)store.set('eocombo',bestCombo);
      const nr=score>bestStored;
      const title=nr?'رقم قياسي جديد!':'خلصت الجولة';
      const l1='جبت '+plAns(score)+' صح';
      const l2='غلط: '+plAns(miss);
      const l3='أطول سلسلة: '+plHit(bestCombo);
      const l4='أحسن نتيجة عندك: '+plAns(Math.max(bestStored,score));
      lastLine='زوجي ولا فردي · '+title+' · '+l1+' · '+l3;
      const oldc=q1('#evzCard');if(oldc)oldc.remove();
      el.insertAdjacentHTML('afterbegin',`<div class="panel" id="evzCard" style="text-align:center;margin:0 0 8px;padding:12px 10px">
        <div class="big good" id="evzT" style="font-size:17px">${title}</div>
        <div class="muted" id="evzL" style="font-size:12.5px;margin-top:5px;line-height:1.75">${l1}<br>${l2}<br>${l3}<br>${l4}</div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn" id="evzA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
          <button class="btn alt" id="evzSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
        </div></div>`);
      const st=q1('#evzs');if(st)st.style.display='none';
      const bar=q1('#evzb');if(bar&&bar.parentElement)bar.parentElement.style.display='none';
      hud();
      const ab=q1('#evzA');if(ab)listen(ab,'click',start);
      const sb=q1('#evzSh');if(sb)listen(sb,'click',()=>shareResult('evenodd',lastLine));
    };
    const ans=v=>{
      if(over||!cur)return;
      const ok=v===cur.ans,q=cur;
      if(ok){
        score++;combo++;if(combo>bestCombo)bestCombo=combo;beep(700,.03);
        let extra='';
        if(combo%5===0){t=Math.min(40,t+1);extra='+1 ثانية'}
        hud();why(ok,q,extra);
        if(score===10)why(ok,q,extra?extra+' · مستوى جديد: أولي ولا مش أولي':'مستوى جديد: أولي ولا مش أولي');
      }else{
        miss++;combo=0;t=Math.max(0,t-2);beep(150,.1);hud();why(ok,q);
        if(t<=0)return end();
      }
      mk();
    };
    const tick=()=>{
      if(G!==gen||over||!el.isConnected)return;
      t--;hud();
      if(t<=0)return end();
      later(1000,tick);
    };
    const st=q1('#evzs');
    st.innerHTML=`<div class="panel" style="text-align:center"><div id="evzlv" class="muted" style="font-size:12px"></div><div id="evzq" class="muted"></div><div class="big gold" id="evzn" style="font-size:60px"></div></div>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px"><button class="btn" id="evz1" style="font-size:22px;padding:18px 4px"></button><button class="btn" id="evz2" style="font-size:22px;padding:18px 4px"></button></div>
      <div class="panel" id="evzm" style="text-align:center;min-height:44px;display:flex;align-items:center;justify-content:center;font-size:13px"></div>`;
    listen(q1('#evz1'),'click',()=>ans(true));
    listen(q1('#evz2'),'click',()=>ans(false));
    window.__evz={sc:()=>score,miss:()=>miss,combo:()=>combo,bestCombo:()=>bestCombo,t:()=>t,over:()=>over,level:lvl,
      card:()=>!!q1('#evzCard'),cardText:()=>{const c=q1('#evzCard');return c?c.innerText:''},
      cardFirst:()=>{const c=q1('#evzCard');return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
      line:()=>lastLine,
      share:()=>{const b=q1('#evzSh');if(b){b.click();return true}return false},
      finishNow:(a,b,c)=>{if(typeof a==='number')score=a;if(typeof b==='number')miss=b;if(typeof c==='number')bestCombo=c;over=false;t=0;end();return true},
      bar:()=>{const b=q1('#evzb');return b?b.style.width:''},
      hudText:()=>{const h=q1('#evzh');return h?h.textContent:''},
      msg:()=>{const m=q1('#evzm');return m?m.textContent:''},
      cur:()=>cur?{n:cur.n,ans:cur.ans,q:cur.q,y:cur.y,n2:cur.n2}:null,
      best:()=>Math.max(rec,score),isP,smDiv,
      answer:v=>ans(!!v)};
    mk();hud();later(1000,tick);
  };
  start();
});
