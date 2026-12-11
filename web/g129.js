/* ===== الشهور والأيام ===== */
add('monthdays','الشهور والأيام','🗓️','ألعاب معلومات','كام يوم في الشهر؟ وإيه الشهر اللي بعد؟ وسنة كبيسة ولا لأ؟ (١٠ أسئلة)',el=>{
  const M=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  const leap=y=>(y%4===0&&y%100!==0)||y%400===0;
  const dim=(m,y)=>m===1?(leap(y)?29:28):[3,5,8,10].includes(m)?30:31;
  const R=n=>Math.floor(Math.random()*n);
  const iso=n=>'<span dir="ltr" style="unicode-bidi:isolate;display:inline-block">'+n+'</span>';
  const TOT=10;
  let gen=0;
  const cnt=n=>n===0?'ولا واحدة':n===1?'واحدة':n===2?'اتنين':''+n;
  const plWrong=n=>n===0?'ولا غلطة':n===1?'غلطة واحدة':n===2?'غلطتين':(n<=10?n+' غلطات':n+' غلطة');
  const plSec=n=>n===0?'ولا ثانية':n===1?'ثانية واحدة':n===2?'ثانيتين':(n<=10?n+' ثواني':n+' ثانية');
  const start=()=>{
    gen++;const G=gen;
    let q=0,score=0,right=0,wrong=0,combo=0,bestCombo=0,over=false,cur=null,asked={},t0=Date.now(),lastShare='',shown=0;
    const rec=+(store.get('mdbest',0)||0), oldCombo=+(store.get('mdcombo',0)||0);
    const q1=s=>el.querySelector(s);
    el.innerHTML=`<div id="mdBody">
      <div class="panel" id="mdzh" style="display:flex;gap:6px 10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px">
        <span id="mdzq">سؤال 1/10</span><span id="mdzsc">نقاط 0</span><span id="mdzcb" style="display:none;color:#f0c040"></span><span id="mdzbs">أفضل 0</span></div>
      <div style="height:6px;background:rgba(255,255,255,.13);border-radius:99px;overflow:hidden;margin:0 0 10px"><div id="mdzb" style="height:100%;width:0%;background:#f0c040;border-radius:99px;transition:width .25s"></div></div>
      <div id="mdzs"></div></div>`;
    const hud=()=>{
      const a=q1('#mdzq'),b=q1('#mdzsc'),c=q1('#mdzcb'),d=q1('#mdzbs'),bar=q1('#mdzb');
      if(!a)return;
      a.textContent=over?'خلصت':('سؤال '+Math.min(shown+1,TOT)+'/'+TOT);
      b.textContent='نقاط '+score;
      d.textContent='أفضل '+Math.max(rec,score);
      if(combo>=2&&!over){c.style.display='';c.innerHTML='متتالي <span dir="ltr" style="unicode-bidi:isolate">×'+combo+'</span>'}
      else{c.style.display='none';c.textContent=''}
      if(bar)bar.style.width=Math.round(100*Math.min(q,TOT)/TOT)+'%';
    };
    const mk=()=>{
      let c,key,tries=0;
      do{
        const t=R(5);
        if(t===0){const m=R(12);c={kind:0,m,t:`كام يوم في شهر ${M[m]}؟ (سنة عادية)`,a:String(dim(m,2023)),o:['28','29','30','31']};key='0'+m}
        else if(t===1){const m=R(12);c={kind:1,m,t:`إيه الشهر اللي بعد ${M[m]}؟`,a:M[(m+1)%12],o:[M[(m+1)%12],M[(m+2)%12],M[(m+11)%12],M[(m+3)%12]]};key='1'+m}
        else if(t===2){const m=R(12);c={kind:2,m,t:`الشهر رقم ${m+1} في السنة إيه؟`,a:M[m],o:[M[m],M[(m+1)%12],M[(m+11)%12],M[(m+2)%12]]};key='2'+m}
        else if(t===3){const y=1900+R(130);c={kind:3,y,t:`سنة ${y} كبيسة؟`,a:leap(y)?'أيوه كبيسة':'لأ عادية',o:['أيوه كبيسة','لأ عادية']};key='3'+y}
        else{const y=[2000,2004,2023,2024,1900,2100,2016,2019,2028,2400][R(10)];c={kind:4,y,t:`كام يوم في فبراير سنة ${y}؟`,a:String(dim(1,y)),o:['28','29','30','31']};key='4'+y}
        tries++;
      }while(asked[key]&&tries<30);
      asked[key]=1;
      return c;
    };
    const fact=c=>{
      if(c.kind===0)return `شهر ${M[c.m]} فيه ${iso(dim(c.m,2023))} يوم في السنة العادية.`;
      if(c.kind===1)return `بعد ${M[c.m]} يجي ${M[(c.m+1)%12]}، وبعده ${M[(c.m+2)%12]}.`;
      if(c.kind===2)return `${M[c.m]} هو الشهر رقم ${iso(c.m+1)} في السنة.`;
      if(c.kind===3){
        const cy=c.y%100===0;
        if(leap(c.y))return cy?`${iso(c.y)} سنة قرن وبتتقسم على 400، فكبيسة.`:`${iso(c.y)} بتتقسم على 4، فكبيسة.`;
        return cy?`${iso(c.y)} سنة قرن ومش بتتقسم على 400، فعادية.`:`${iso(c.y)} مش بتتقسم على 4، فعادية.`;
      }
      return `فبراير ${iso(c.y)} ${leap(c.y)?'كبيسة':'عادية'}، ففيه ${iso(dim(1,c.y))} يوم.`;
    };
    const next=()=>{
      const c=mk();
      shown=q;
      cur={...c,opts:[...new Set(c.o)].sort(()=>Math.random()-.5),done:false};
      const st=q1('#mdzs');if(!st)return;
      st.innerHTML=`<div class="panel" style="text-align:center"><div class="big gold" id="mdzt" style="font-size:22px;line-height:1.8"></div></div>
        <div id="mdzo" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px"></div>
        <div class="panel" id="mdzm" style="text-align:center;min-height:44px;font-size:13px;line-height:1.7"></div>`;
      q1('#mdzt').innerHTML=c.t;
      q1('#mdzo').innerHTML=cur.opts.map(o=>`<button class="btn" data-v="${o}" style="font-size:19px;padding:14px 4px">${o}</button>`).join('');
      [...q1('#mdzo').querySelectorAll('button')].forEach(b=>listen(b,'click',()=>pick(b.dataset.v)));
      hud();
    };
    const pick=v=>{
      if(over||!cur||cur.done)return;cur.done=true;
      const ok=v===cur.a;
      if(ok){score++;right++;combo++;if(combo>bestCombo)bestCombo=combo;beep(700,.05)}
      else{wrong++;combo=0;beep(150,.15)}
      [...q1('#mdzo').querySelectorAll('button')].forEach(b=>{if(b.dataset.v===cur.a)b.style.background='#2e7d32';else if(b.dataset.v===v)b.style.background='#c62828'});
      const m=q1('#mdzm');
      if(m)m.innerHTML='<div dir="rtl">'+(ok?'<b class="good">صح</b>':('<b class="bad">غلط</b> · الصح <b>'+cur.a+'</b>'))+'<div style="margin-top:5px;font-size:12.5px;opacity:.85">'+fact(cur)+'</div></div>';
      q++;hud();
      if(q>=TOT)later(1300,()=>{if(G===gen)end()});
      else later(1300,()=>{if(G===gen)next()});
    };
    const end=()=>{
      if(over)return;over=true;
      const bestStored=+(store.get('mdbest',0)||0);
      const nr=score>Math.max(rec,bestStored);
      if(score>bestStored)try{store.set('mdbest',score)}catch(e){}
      const comboStored=+(store.get('mdcombo',0)||0);
      if(bestCombo>comboStored)try{store.set('mdcombo',bestCombo)}catch(e){}
      const secs=Math.max(1,Math.round((Date.now()-t0)/1000));
      hud();
      const body=q1('#mdBody');if(body)body.style.display='none';
      const oldc=q1('#mdzc');if(oldc)oldc.remove();
      const title=nr?'رقم قياسي جديد!':'خلصت الجولة';
      const l1='جبت '+cnt(score)+' صح من 10';
      const l2='غلطت: '+plWrong(wrong);
      const l3='أطول متتالية صح: '+cnt(bestCombo);
      const l4='الوقت: '+plSec(secs);
      const l5='أحسن نتيجة عندك: '+cnt(Math.max(bestStored,score))+' من 10';
      const l6='أطول متتالية عندك: '+cnt(Math.max(comboStored,bestCombo));
      lastShare='🗓️ الشهور والأيام · '+title+' · '+l1+' · '+l5;
      const card=document.createElement('div');
      card.className='panel';card.id='mdzc';
      card.style.cssText='text-align:center;margin:0 0 8px;padding:12px 10px';
      card.innerHTML='<div class="'+(nr?'big good':'big gold')+'" id="mdzT" style="font-size:17px">'+title+'</div>'+
        '<div class="muted" id="mdzL" style="font-size:12.5px;margin-top:5px;line-height:1.75">'+[l1,l2,l3,l4,l5,l6].join('<br>')+'</div>'+
        '<div style="display:flex;gap:8px;margin-top:10px">'+
        '<button class="btn" id="mdA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>'+
        '<button class="btn alt" id="mdSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div>';
      el.insertBefore(card,el.firstChild);
      listen(q1('#mdA'),'click',()=>start());
      listen(q1('#mdSh'),'click',()=>shareResult('monthdays',lastShare));
      confetti();
    };

    window.__mdz={idx:()=>q,sc:()=>score,right:()=>right,wrong:()=>wrong,combo:()=>combo,bestCombo:()=>bestCombo,over:()=>over,
      card:()=>!!q1('#mdzc'),cardText:()=>{const c=q1('#mdzc');return c?c.textContent:''},
      bar:()=>{const b=q1('#mdzb');return b?b.style.width:''},
      hudText:()=>{const h=q1('#mdzh');return h?h.textContent:''},
      msg:()=>{const m=q1('#mdzm');return m?m.textContent:''},
      qText:()=>{const e=q1('#mdzt');return e?e.textContent:''},
      cur:()=>cur?{t:cur.t,a:cur.a,opts:cur.opts.slice(),done:cur.done,kind:cur.kind}:null,
      best:()=>Math.max(rec,score),
      cardFirst:()=>{const c=q1('#mdzc');return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
      bodyDisp:()=>{const b=q1('#mdBody');return b?b.style.display:'MISSING'},
      restart:()=>{const b=q1('#mdA');if(b){b.click();return true}return false},
      share:()=>{const b=q1('#mdSh');if(b){b.click();return true}return false},
      line:()=>lastShare,
      setScore:(sc,wr,bc)=>{if(typeof sc==='number'){score=sc;right=sc}if(typeof wr==='number')wrong=wr;if(typeof bc==='number'){bestCombo=bc;combo=bc}return score},
      finishNow:(sc,wr,bc)=>{if(typeof sc==='number'){score=sc;right=sc}if(typeof wr==='number')wrong=wr;if(typeof bc==='number'){bestCombo=bc;combo=bc}over=false;end();return true},
      factOf:c=>fact(c),shown:()=>shown,
      dim,leap,M};
    next();
  };
  start();
});
