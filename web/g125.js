/* ===== فاكر الكلمات؟ ===== */
add('wordrecall','فاكر الكلمات؟','🧠','ألعاب ذكاء','احفظ الكلمات وبعدين اختار اللي كانت موجودة (٥ جولات)',el=>{
  const W='بيت شمس قمر كتاب قلم باب شجرة بحر جبل نهر طيارة سيارة قطة كلب حصان تفاح موز عنب ساعة هاتف كرسي مفتاح وردة نجمة مطر ثلج ورقة شنطة حذاء نظارة كوباية طبق ملعقة سرير مخدة لمبة مروحة'.split(' ');
  const sh=a=>[...a].sort(()=>Math.random()-.5);
  const TOT=5;
  let gen=0;
  const start=()=>{
    gen++;const G=gen;
    let rd=0,score=0,okAll=0,badAll=0,streak=0,bestStreak=0,over=false,phase='',cur=null,sel=new Set(),ms=0,frozen=false,t0=Date.now();
    const recStart=+(store.get('wrbest',0)||0),oldC0=+(store.get('wrcombo',0)||0);
    let liveBest=recStart,recBase=recStart,comboBest=oldC0;
    const plP=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':(n<=10?n+' نقاط':n+' نقطة');
    const plR=n=>n===0?'ولا جولة':n===1?'جولة واحدة':n===2?'جلتين':(n<=10?n+' جولات':n+' جولة');
    const plW=n=>n===0?'ولا كلمة':n===1?'كلمة واحدة':n===2?'كلمتين':(n<=10?n+' كلمات':n+' كلمة');
    const plSec=n=>n===0?'ولا ثانية':n===1?'ثانية واحدة':n===2?'ثانيتين':(n<=10?n+' ثواني':n+' ثانية');
    const Q=s=>el.querySelector(s);
    el.innerHTML=`<div class="panel" id="wrCard" style="display:none;text-align:center;margin:0 0 8px;padding:12px 10px"></div>
      <div id="wrBody">
      <div class="panel" id="wrh" style="display:flex;gap:6px 10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px">
        <span id="wrq">جولة 1/5</span><span id="wrs">نقاط 0</span><span id="wrcb" style="display:none;color:#f0c040"></span><span id="wrbs">أفضل 0</span></div>
      <div style="height:6px;background:rgba(255,255,255,.13);border-radius:99px;overflow:hidden;margin:0 0 10px"><div id="wrb" style="height:100%;width:100%;background:#8e7cc3;border-radius:99px;transition:width .1s"></div></div>
      <div class="panel" id="wrt" style="text-align:center;min-height:22px"></div>
      <div id="wrg" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px"></div>
      <div id="wra" style="text-align:center;margin-top:8px"></div>
      <div class="panel" id="wrm" style="text-align:center;min-height:22px"></div>
      </div>`;
    const hud=()=>{
      const a=Q('#wrq'),b=Q('#wrs'),c=Q('#wrcb'),d=Q('#wrbs');
      if(!a)return;
      a.textContent=over?'خلصت':('جولة '+Math.min(rd+1,TOT)+'/'+TOT);
      b.textContent='نقاط '+score;
      d.textContent='أفضل '+Math.max(liveBest,score);
      if(streak>=2&&!over){c.style.display='';c.innerHTML='متتالي <span dir="ltr" style="unicode-bidi:isolate">×'+streak+'</span>'}
      else{c.style.display='none';c.textContent=''}
    };
    const showTxt=()=>{const t=Q('#wrt');if(t)t.innerHTML='احفظ ال'+plW(cur.n)+' دول · فاضل <b class="gold">'+plSec(Math.ceil(ms/1000))+'</b>'};
    const round=()=>{
      if(G!==gen||over)return;
      const n=4+rd;
      const all=sh(W);const shown=all.slice(0,n);const fake=all.slice(n,n+n);
      cur={shown:shown,opts:sh([...shown,...fake]),n:n};sel=new Set();phase='show';ms=3000+n*500;
      const bar=Q('#wrb');if(bar){bar.style.width='100%';bar.style.background='#8e7cc3'}
      Q('#wrm').innerHTML='';Q('#wra').innerHTML='';
      Q('#wrg').innerHTML=shown.map(w=>'<div class="panel big gold" style="text-align:center;font-size:22px;margin:0">'+w+'</div>').join('');
      showTxt();hud();
      later(ms,()=>{if(G===gen)ask()});
    };
    const ask=()=>{
      if(over||G!==gen)return;phase='ask';ms=0;
      const t=Q('#wrt');if(t)t.innerHTML='اختار الـ'+cur.n+' كلمات اللي شفتهم <span class="muted" style="font-size:12px">(الغلط بينقص)</span>';
      const bar=Q('#wrb');if(bar)bar.style.width='0%';
      Q('#wrg').innerHTML=cur.opts.map(w=>'<button class="btn wrx" data-w="'+w+'" style="font-size:20px;padding:12px 2px">'+w+'</button>').join('');
      Array.prototype.forEach.call(el.querySelectorAll('.wrx'),b=>listen(b,'click',()=>tog(b.dataset.w,b)));
      Q('#wra').innerHTML='<div class="row" style="justify-content:center;align-items:center;gap:10px"><span class="muted" id="wrc"></span><button class="btn" id="wrk">تأكيد</button></div>';
      listen(Q('#wrk'),'click',check);
      cnt();
    };
    const cnt=()=>{const c=Q('#wrc');if(c)c.textContent='اختارت '+sel.size+' من '+cur.n};
    const tog=(w,b)=>{
      if(phase!=='ask')return;
      if(sel.has(w)){sel.delete(w);b.style.background='';b.style.border=''}
      else{sel.add(w);b.style.background='#1565c0'}
      cnt();
    };
    const check=()=>{
      if(phase!=='ask'||over)return;phase='done';
      let ok=0,bad=0;
      sel.forEach(w=>{if(cur.shown.includes(w))ok++;else bad++});
      const pts=Math.max(0,ok-bad);
      score+=pts;okAll+=ok;badAll+=bad;
      if(score>liveBest){liveBest=score;store.set('wrbest',liveBest)}
      if(ok===cur.n&&bad===0){streak++;if(streak>bestStreak)bestStreak=streak}else{streak=0}
      Array.prototype.forEach.call(el.querySelectorAll('.wrx'),b=>{
        const w=b.dataset.w;
        if(cur.shown.includes(w)){b.style.background='#2e7d32';b.style.border='2px solid #2e7d32'}
        else if(sel.has(w)){b.style.background='#c62828';b.style.border='2px solid #c62828'}
      });
      const missed=cur.shown.filter(w=>!sel.has(w));
      const picked=[];sel.forEach(w=>{if(!cur.shown.includes(w))picked.push(w)});
      let msg='<div>صح '+ok+' · غلط '+bad+' · <b class="good">+'+pts+'</b></div>';
      if(missed.length)msg+='<div class="muted" style="font-size:13px">فاتك: '+missed.slice(0,4).join('، ')+(missed.length>4?' وغيرها':'')+'</div>';
      if(picked.length)msg+='<div class="muted" style="font-size:13px">اخترت غلط: '+picked.slice(0,4).join('، ')+'</div>';
      Q('#wrm').innerHTML=msg;Q('#wra').innerHTML='';
      rd++;hud();
      if(rd>=TOT)later(1800,()=>{if(G===gen)end()});
      else later(1800,()=>{if(G===gen)round()});
    };
    const iv=setInterval(()=>{
      if(G!==gen||over||!el.isConnected){clearInterval(iv);return}
      if(phase!=='show'||frozen||!cur)return;
      ms-=100;if(ms<0)ms=0;
      const bar=Q('#wrb');
      if(bar)bar.style.width=Math.round(ms/(3000+cur.n*500)*100)+'%';
      showTxt();
    },100);
    onLeave(()=>clearInterval(iv));
    const end=()=>{
      if(over)return;over=true;
      const rec=score>recBase&&score>0;
      if(rec){recBase=score;store.set('wrbest',score);liveBest=score}
      const best=Math.max(recBase,score);
      if(bestStreak>comboBest){comboBest=bestStreak;store.set('wrcombo',bestStreak)}
      const sb=Math.max(comboBest,bestStreak);
      const secs=Math.max(1,Math.round((Date.now()-t0)/1000));
      const picks=okAll+badAll,acc=picks?Math.round(okAll*100/picks):0;
      const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
      const cardEl=Q('#wrCard');
      if(cardEl){
        cardEl.innerHTML='<div class="big '+(rec?'good':'gold')+'" id="wrT">'+title+'</div>'+
          '<div style="font-size:14.5px;margin-top:6px">جمعت '+plP(score)+' من '+plR(TOT)+'</div>'+
          '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">كلمات صح: <b class="gold">'+plW(okAll)+'</b></div>'+
          '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">كلمات غلط: <b class="gold">'+plW(badAll)+'</b></div>'+
          '<div style="font-size:13.5px;margin-top:4px;color:#cfc6ff">دقة الاختيار <b class="gold">'+acc+'٪</b></div>'+
          '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">أطول سلسلة في الجولة: <b class="gold">'+plR(bestStreak)+'</b></div>'+
          '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">أطول سلسلة عندك: <b class="gold">'+plR(sb)+'</b></div>'+
          '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">أحسن نتيجة عندك: <b class="gold">'+plP(best)+'</b></div>'+
          '<p class="muted" style="margin:6px 0 8px;font-size:12.5px">الوقت: <b class="gold">'+plSec(secs)+'</b></p>'+
          '<div class="row" style="gap:8px"><button class="btn" id="wrA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button><button class="btn alt" id="wrSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div>';
        cardEl.style.display='block';
      }
      const bodyEl=Q('#wrBody');if(bodyEl)bodyEl.style.display='none';
      hud();
      const a=Q('#wrA');if(a)listen(a,'click',start);
      const sh=Q('#wrSh');if(sh)listen(sh,'click',()=>shareResult('wordrecall','فاكر الكلمات؟ · '+title+' · جمعت '+score+' نقطة · دقة '+acc+'٪'));
    };
    window.__wrc={phase:()=>phase,n:()=>cur?cur.n:0,shown:()=>cur?cur.shown.slice():[],opts:()=>cur?cur.opts.slice():[],sel:()=>{const a=[];sel.forEach(w=>a.push(w));return a},selCount:()=>sel.size,
      pick:w=>{const bs=el.querySelectorAll('.wrx');for(let i=0;i<bs.length;i++){if(bs[i].dataset.w===w){bs[i].click();return true}}return false},
      confirm:()=>{const b=Q('#wrk');if(!b)return false;b.click();return true},
      mark:w=>{const bs=el.querySelectorAll('.wrx');for(let i=0;i<bs.length;i++){if(bs[i].dataset.w===w){const bg=bs[i].style.background;return bg==='rgb(46, 125, 50)'?'good':(bg==='rgb(198, 40, 40)'?'bad':'')}}return ''},
      score:()=>score,okAll:()=>okAll,badAll:()=>badAll,streak:()=>streak,bestStreak:()=>bestStreak,best:()=>Math.max(liveBest,score),rd:()=>rd,over:()=>over,
      ms:()=>ms,bar:()=>{const b=Q('#wrb');return b?b.style.width:''},txt:()=>{const t=Q('#wrt');return t?t.textContent:''},msg:()=>{const m=Q('#wrm');return m?m.textContent:''},hudText:()=>{const h=Q('#wrh');return h?h.textContent:''},cntText:()=>{const c=Q('#wrc');return c?c.textContent:''},
      card:()=>{const c=Q('#wrCard');return !!c&&c.style.display!=='none'},
      cardText:()=>{const c=Q('#wrCard');return c?c.textContent:''},
      cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='wrCard',
      bodyDisp:()=>{const b=Q('#wrBody');return b?b.style.display:''},
      setScore:n=>{score=n;return score},
      setRd:n=>{rd=n;return rd},
      setOkBad:(o,b)=>{okAll=o;badAll=b;return [okAll,badAll]},
      setStreak:n=>{bestStreak=n;return bestStreak},
      finishNow:(sc,o,b,st)=>{if(typeof sc==='number')score=sc;if(typeof o==='number')okAll=o;if(typeof b==='number')badAll=b;if(typeof st==='number')bestStreak=st;over=false;end();return true},
      freeze:v=>{if(v!==undefined)frozen=!!v;return frozen}};
    round();
  };
  start();
});
