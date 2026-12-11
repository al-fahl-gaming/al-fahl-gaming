/* ===== ترتيب الحروف الأبجدية ===== */
add('abjad','ترتيب الأبجدية','🅰️','ألعاب كلمات','الحرف اللي بعد وقبل وبين في الأبجدية العربي (١٠ أسئلة)',el=>{
  const A='ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي'.split(' ');
  const R=n=>Math.floor(Math.random()*n);
  const TOT=10;
  let gen=0;
  const start=()=>{
    gen++;const G=gen;
    let q=0,score=0,combo=0,bestCombo=0,right=0,wrong=0,over=false,cur=null,asked={},t0=Date.now(),lastLine='';
    const recStart=+(store.get('abbest',0)||0);
    let liveBest=recStart,recBase=recStart,comboBest=+(store.get('abcombo',0)||0);
    const q1=s=>el.querySelector(s);
    el.innerHTML=`<div class="panel" id="abCard" style="display:none;text-align:center;margin:0 0 8px;padding:12px 10px"></div>
      <div id="abBody">
      <div class="panel" id="abzh" style="display:flex;gap:6px 10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px">
        <span id="abzq">سؤال 1/10</span><span id="abzsc">نقاط 0</span><span id="abzcb" style="display:none;color:#f0c040"></span><span id="abzbs">أفضل 0</span></div>
      <div id="abzbar" style="height:6px;background:rgba(255,255,255,.13);border-radius:99px;overflow:hidden;margin:0 0 10px"><div id="abzb" style="height:100%;width:0%;background:#f0c040;border-radius:99px;transition:width .25s"></div></div>
      <div id="abzs"></div>
      </div>`;
    const hud=()=>{
      const a=q1('#abzq'),b=q1('#abzsc'),c=q1('#abzcb'),d=q1('#abzbs'),bar=q1('#abzb');
      if(!a)return;
      a.textContent=over?'خلصت':('سؤال '+Math.min(q+1,TOT)+'/'+TOT);
      b.textContent='نقاط '+score;
      d.textContent='أفضل '+Math.max(liveBest,score);
      if(combo>=2&&!over){c.style.display='';c.innerHTML='متتالي <span dir="ltr" style="unicode-bidi:isolate">×'+combo+'</span>'}
      else{c.style.display='none';c.textContent=''}
      if(bar)bar.style.width=Math.round(100*Math.min(q,TOT)/TOT)+'%';
    };
    const mk=()=>{
      let t,c,key,tries=0;
      do{
        t=q<3?R(2):q<7?R(4):R(5);
        if(t===0){const i=R(A.length-1);c={t:`إيه الحرف اللي بعد «${A[i]}» في الأبجدية؟`,a:A[i+1],pool:A};key='0'+A[i]}
        else if(t===1){const i=1+R(A.length-1);c={t:`إيه الحرف اللي قبل «${A[i]}» في الأبجدية؟`,a:A[i-1],pool:A};key='1'+A[i]}
        else if(t===2){const i=R(A.length-2);c={t:`إيه الحرف اللي بين «${A[i]}» و«${A[i+2]}»؟`,a:A[i+1],pool:A};key='2'+A[i]}
        else if(t===3){const i=R(A.length);c={t:`الحرف «${A[i]}» ترتيبه كام في الأبجدية؟`,a:String(i+1),pool:A.map((_,k)=>String(k+1))};key='3'+i}
        else{const i=R(A.length);c={t:`إيه الحرف رقم ${i+1} في الأبجدية؟`,a:A[i],pool:A};key='4'+i}
        tries++;
      }while(asked[key]&&tries<30);
      asked[key]=1;
      return c;
    };
    const next=()=>{
      const c=mk();const set=new Set([c.a]);const ai=c.pool.indexOf(c.a);let g=0;
      while(set.size<4&&g++<300){const k=ai+(R(2)?1:-1)*(1+R(4));if(k>=0&&k<c.pool.length)set.add(c.pool[k])}
      cur={...c,opts:[...set].sort(()=>Math.random()-.5),done:false};
      const st=q1('#abzs');if(!st)return;
      st.innerHTML=`<div class="panel" style="text-align:center"><div class="big gold" id="abzt" style="font-size:24px;line-height:1.9"></div></div>
        <div id="abzo" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px"></div>
        <div class="panel" id="abzm" style="text-align:center;min-height:40px;font-size:13px;line-height:1.7"></div>`;
      q1('#abzt').textContent=c.t;
      q1('#abzo').innerHTML=cur.opts.map(o=>`<button class="btn" data-v="${o}" style="font-size:26px;padding:14px 4px">${o}</button>`).join('');
      [...q1('#abzo').querySelectorAll('button')].forEach(b=>listen(b,'click',()=>pick(b.dataset.v)));
      hud();
    };
    const pick=v=>{
      if(over||!cur||cur.done)return;cur.done=true;
      const ok=v===cur.a;
      const isNum=/^\d+$/.test(cur.a);
      const idxA=isNum?Number(cur.a)-1:A.indexOf(cur.a);
      if(ok){score++;right++;combo++;if(combo>bestCombo)bestCombo=combo;beep(700,.05);
        if(score>liveBest){liveBest=score;store.set('abbest',liveBest)}}
      else{wrong++;combo=0;beep(150,.15)}
      [...q1('#abzo').querySelectorAll('button')].forEach(b=>{if(b.dataset.v===cur.a)b.style.background='#2e7d32';else if(b.dataset.v===v)b.style.background='#c62828'});
      const seg=A.slice(Math.max(0,idxA-2),Math.min(A.length,idxA+3)).map(ch=>ch===A[idxA]?'<b class="gold">'+ch+'</b>':ch).join(' ');
      const m=q1('#abzm');
      if(m)m.innerHTML='<div dir="rtl">'+(ok?'<b class="good">صح</b>':('<b class="bad">غلط</b> · الصح <b>'+cur.a+'</b>'))+
        ' · <b class="gold">'+A[idxA]+'</b> ترتيبه <span dir="ltr" style="unicode-bidi:isolate">'+(idxA+1)+'</span> من 28</div>'+
        '<div dir="rtl" style="font-size:15px;margin-top:4px">'+seg+'</div>';
      hud();
      q++;
      if(q>=TOT)later(1200,()=>{if(G===gen)end()});
      else later(1200,()=>{if(G===gen)next()});
    };
    const plAns=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
    const plQ=n=>n===0?'ولا سؤال':n===1?'سؤال واحد':n===2?'سؤالين':(n<=10?n+' أسئلة':n+' سؤال');
    const plSec=n=>n===0?'ولا ثانية':n===1?'ثانية واحدة':n===2?'ثانيتين':(n<=10?n+' ثواني':n+' ثانية');
    const end=()=>{
      if(over)return;over=true;
      const played=Math.max(1,q);
      const rec=score>recBase&&score>0;
      if(rec){recBase=score;store.set('abbest',score);liveBest=score}
      const best=Math.max(recBase,score);
      if(bestCombo>comboBest){comboBest=bestCombo;store.set('abcombo',bestCombo)}
      const sb=Math.max(comboBest,bestCombo);
      const pct=Math.round(score*100/played);
      const secs=Math.max(1,Math.round((Date.now()-t0)/1000));
      const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
      if(rec){try{SFX.play('win');confetti()}catch(e){}}
      lastLine='ترتيب الأبجدية · '+title+' · جبت '+score+' من '+played+' · دقة '+pct+'٪';
      const cardEl=q1('#abCard');
      if(cardEl){
        cardEl.innerHTML='<div class="big '+(rec?'good':'gold')+'" id="abT">'+title+'</div>'+
          '<div style="font-size:14.5px;margin-top:6px">جبت '+plAns(score)+' صح من '+plQ(played)+'</div>'+
          '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">غلط: <b class="gold">'+plAns(wrong)+'</b></div>'+
          '<div style="font-size:13.5px;margin-top:4px;color:#cfc6ff">دقة <b class="gold">'+pct+'٪</b></div>'+
          '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">أطول سلسلة في الجولة: <b class="gold">'+plAns(bestCombo)+'</b></div>'+
          '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">أطول سلسلة عندك: <b class="gold">'+plAns(sb)+'</b></div>'+
          '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">أحسن نتيجة عندك: <b class="gold">'+plAns(best)+' صح</b></div>'+
          '<p class="muted" style="margin:6px 0 8px;font-size:12.5px">الوقت: <b class="gold">'+plSec(secs)+'</b></p>'+
          '<div class="row" style="gap:8px"><button class="btn" id="abA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button><button class="btn alt" id="abSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div>';
        cardEl.style.display='block';
      }
      const bodyEl=q1('#abBody');if(bodyEl)bodyEl.style.display='none';
      hud();
      const a=q1('#abA');if(a)listen(a,'click',start);
      const sh=q1('#abSh');if(sh)listen(sh,'click',()=>shareResult('abjad',lastLine));
    };
    window.__abz={idx:()=>q,sc:()=>score,right:()=>right,wrong:()=>wrong,combo:()=>combo,bestCombo:()=>bestCombo,over:()=>over,
      card:()=>{const c=q1('#abCard');return !!c&&c.style.display!=='none'},
      cardText:()=>{const c=q1('#abCard');return c?c.innerText:''},
      cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='abCard',
      bodyDisp:()=>{const b=q1('#abBody');return b?b.style.display:''},
      setScore:n=>{score=n;return score},
      setQ:n=>{q=n;return q},
      setWrong:n=>{wrong=n;return wrong},
      line:()=>lastLine,
      share:()=>{const b=q1('#abSh');if(b){b.click();return true}return false},
      finishNow:(sc,ri,wr,bc,se)=>{if(typeof sc==='number')score=sc;if(typeof ri==='number')right=ri;if(typeof wr==='number')wrong=wr;if(typeof bc==='number')bestCombo=bc;if(typeof se==='number')t0=Date.now()-se*1000;over=false;end();return true},
      bar:()=>{const b=q1('#abzb');return b?b.style.width:''},
      hudText:()=>{const h=q1('#abzh');return h?h.textContent:''},
      msg:()=>{const m=q1('#abzm');return m?m.textContent:''},
      cur:()=>cur?{t:cur.t,a:cur.a,opts:cur.opts.slice(),done:cur.done}:null,
      best:()=>Math.max(liveBest,score),A};
    next();
  };
  start();
});
