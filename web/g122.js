/* ===== زوج المجموع ===== */
add('sumpair','زوج المجموع','➕','ألعاب سرعة','اختار رقمين مجموعهم يساوي الهدف في ٦٠ ثانية',el=>{
  const R=n=>Math.floor(Math.random()*n);
  const iso=n=>'<span dir="ltr" style="unicode-bidi:isolate;display:inline-block">'+n+'</span>';
  let gen=0;
  const start=()=>{
    gen++;const G=gen;
    let t=60,score=0,over=false,sel=[],cur=null,streak=0,beststreak=0,tries=0,bonus=0,frz=false;
    const recStart=+(store.get('spbest',0)||0);
    let liveBest=recStart,recBase=recStart,comboBest=+(store.get('spstreak',0)||0);
    const plZ=n=>n===0?'ولا زوج':n===1?'زوج واحد':n===2?'زوجين':(n<=10?n+' أزواج':n+' زوج');
    const plTry=n=>n===0?'ولا محاولة':n===1?'محاولة واحدة':n===2?'محاولتين':(n<=10?n+' محاولات':n+' محاولة');
    const plSec=n=>n===0?'ولا ثانية':n===1?'ثانية واحدة':n===2?'ثانيتين':(n<=10?n+' ثواني':n+' ثانية');
    const q1=s=>el.querySelector(s);
    el.innerHTML=`<div class="panel" id="spCard" style="display:none;text-align:center;padding:12px 10px;margin:0 0 8px"></div>
      <div id="spBody">
      <div class="panel" id="spzh" style="display:flex;gap:6px 10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px">
        <span id="spzt">الوقت 60</span><span id="spzsc">نقاط 0</span><span id="spzcb" style="display:none;color:#f0c040"></span><span id="spzbs">أفضل 0</span></div>
      <div id="spzbar" style="height:6px;background:rgba(255,255,255,.13);border-radius:99px;overflow:hidden;margin:0 0 10px"><div id="spzb" style="height:100%;width:100%;background:#f0c040;border-radius:99px;transition:width .3s"></div></div>
      <div id="spzs"></div>
      </div>`;
    const hud=()=>{
      const a=q1('#spzt'),b=q1('#spzsc'),c=q1('#spzcb'),d=q1('#spzbs'),bar=q1('#spzb');
      if(!a)return;
      a.textContent='الوقت '+Math.max(0,t);
      b.textContent='نقاط '+score;
      d.textContent='أفضل '+Math.max(liveBest,score);
      if(streak>=2&&!over){c.style.display='';c.innerHTML='متتالي <span dir="ltr" style="unicode-bidi:isolate">×'+streak+'</span>'}
      else{c.style.display='none';c.textContent=''}
      if(bar)bar.style.width=Math.max(0,Math.min(100,Math.round(t/60*100)))+'%';
    };
    const mk=(mhtml)=>{
      const hi=score<5?20:score<12?50:99;
      const tg=6+R(hi);let a=1+R(tg-1);if(a===tg-a)a=a===1?2:a-1;const b=tg-a,nums=[a,b];let g=0;
      while(nums.length<9&&g++<500){const x=1+R(Math.max(2,tg+3));if(nums.indexOf(x)>=0)continue;
        if(nums.some(y=>y+x===tg))continue;nums.push(x)}
      while(nums.length<9)nums.push(tg+20+nums.length);
      nums.sort(()=>Math.random()-.5);cur={tg,nums};sel=[];
      const st=q1('#spzs');if(!st)return;
      st.innerHTML=`<div class="panel" style="text-align:center"><div class="muted" style="font-size:12px">المجموع المطلوب</div><div class="big gold" id="spzq" style="font-size:34px">${tg}</div></div>
        <div id="spzg" dir="ltr" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">${nums.map((n,i)=>`<button class="btn" data-i="${i}" style="font-size:26px;padding:16px 4px">${n}</button>`).join('')}</div>
        <div class="panel" id="spzm" style="text-align:center;min-height:24px;font-size:13px;line-height:1.6">${mhtml||''}</div>`;
      [...q1('#spzg').querySelectorAll('button')].forEach(b=>listen(b,'click',()=>pick(+b.dataset.i)));
      hud();
    };
    const pick=i=>{
      if(over||!cur||sel.indexOf(i)>=0)return;
      sel.push(i);
      const bs=[...q1('#spzg').querySelectorAll('button')];
      if(bs[i])bs[i].style.background='#1565c0';
      beep(500,.03);
      const m=q1('#spzm');
      if(sel.length===1){
        const left=cur.tg-cur.nums[i];
        if(m)m.innerHTML='<span class="muted">اخترت</span> <b>'+iso(cur.nums[i])+'</b> · <span class="muted">فاضل</span> <b class="gold">'+iso(left)+'</b>';
        hud();return;
      }
      const s1=cur.nums[sel[0]],s2=cur.nums[sel[1]],sum=s1+s2,ok=sum===cur.tg;
      tries++;
      if(ok){
        score++;streak++;if(streak>beststreak)beststreak=streak;
        if(score>liveBest){liveBest=score;store.set('spbest',liveBest)}
        let extra='';
        if(streak%3===0){t=Math.min(99,t+3);bonus+=3;extra=' · <b class="gold">+3 ثانية</b>'}
        const mtxt='<b class="good">صح</b> · '+iso(s1)+' + '+iso(s2)+' = '+iso(sum)+extra;
        beep(800,.05);hud();mk(mtxt);return;
      }
      streak=0;t=Math.max(0,t-3);
      const diff=Math.abs(cur.tg-sum);
      if(m)m.innerHTML='<b class="bad">غلط</b> · '+iso(s1)+' + '+iso(s2)+' = '+iso(sum)+' · <span class="muted">'+(sum>cur.tg?'زيادة':'فاضل')+'</span> '+iso(diff);
      beep(150,.15);hud();
      bs.forEach(b=>{b.style.background=''});
      sel=[];
      if(t<=0)return end();
    };
    const end=()=>{
      if(over)return;over=true;
      const rec=score>recBase&&score>0;
      if(rec){recBase=score;store.set('spbest',score);liveBest=score}
      const best=Math.max(recBase,score);
      if(beststreak>comboBest){comboBest=beststreak;store.set('spstreak',beststreak)}
      const sb=Math.max(comboBest,beststreak);
      const acc=tries?Math.round(score*100/tries):0;
      const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
      if(rec){try{SFX.play('win');confetti()}catch(e){}}
      const cardEl=q1('#spCard');
      if(cardEl){
        cardEl.innerHTML='<div class="big '+(rec?'good':'gold')+'" id="spcT">'+title+'</div>'+
          '<div style="font-size:14.5px;margin-top:6px">جبت '+plZ(score)+' صح من '+plTry(tries)+'</div>'+
          '<div style="font-size:13.5px;margin-top:4px;color:#cfc6ff">دقة <b class="gold">'+acc+'٪</b></div>'+
          '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">أطول سلسلة في الجولة: <b class="gold">'+plZ(beststreak)+'</b></div>'+
          '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">أطول سلسلة عندك: <b class="gold">'+plZ(sb)+'</b></div>'+
          '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">وقت إضافي: <b class="gold">'+plSec(bonus)+'</b></div>'+
          '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">أحسن نتيجة عندك: <b class="gold">'+plZ(best)+'</b></div>'+
          '<div class="row" style="gap:8px;margin-top:10px"><button class="btn" id="spA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button><button class="btn alt" id="spSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div>';
        cardEl.style.display='block';
      }
      const bodyEl=q1('#spBody');if(bodyEl)bodyEl.style.display='none';
      hud();
      const a=q1('#spA');if(a)listen(a,'click',start);
      const sh=q1('#spSh');if(sh)listen(sh,'click',()=>shareResult('sumpair','زوج المجموع · '+title+' · جبت '+score+' زوج · دقة '+acc+'٪'));
    };
    const tick=()=>{
      if(G!==gen||over||!el.isConnected)return;
      if(frz){later(400,tick);return}
      t--;hud();
      if(t<=0)return end();
      later(1000,tick);
    };
    window.__spz={sc:()=>score,tries:()=>tries,acc:()=>tries?Math.round(score*100/tries):0,streak:()=>streak,beststreak:()=>beststreak,
      t:()=>t,over:()=>over,bonus:()=>bonus,sel:()=>sel.slice(),
      card:()=>{const c=q1('#spCard');return !!c&&c.style.display!=='none'},
      cardText:()=>{const c=q1('#spCard');return c?c.textContent:''},
      cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='spCard',
      bodyDisp:()=>{const b=q1('#spBody');return b?b.style.display:''},
      hold:()=>{frz=true;return true},
      go:()=>{frz=false;return true},
      setT:n=>{t=n;hud();return t},
      setScore:n=>{score=n;return score},
      setTries:n=>{tries=n;return tries},
      setStreak:n=>{streak=n;if(n>beststreak)beststreak=n;return streak},
      setBonus:n=>{bonus=n;return bonus},
      endNow:(sc,tr,st,bo)=>{if(typeof sc==='number')score=sc;if(typeof tr==='number')tries=tr;if(typeof st==='number'){beststreak=st;streak=st}if(typeof bo==='number')bonus=bo;over=false;end();return true},
      bar:()=>{const b=q1('#spzb');return b?b.style.width:''},
      hudText:()=>{const h=q1('#spzh');return h?h.textContent:''},
      msg:()=>{const m=q1('#spzm');return m?m.textContent:''},
      cur:()=>cur?{tg:cur.tg,nums:cur.nums.slice()}:null,
      tgText:()=>{const e=q1('#spzq');return e?e.textContent:''},
      btns:()=>q1('#spzg')?q1('#spzg').querySelectorAll('button').length:0,
      best:()=>Math.max(liveBest,score)};
    mk();later(1000,tick);
  };
  start();
});
