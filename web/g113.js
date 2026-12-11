/* ===== حساب الأيام ===== */
add('weekdays','حساب الأيام','📅','ألعاب ذكاء','احسب اليوم بعد أو قبل كام يوم من النهاردة',el=>{
  const DN=['السبت','الأحد','الاتنين','التلات','الأربع','الخميس','الجمعة'];
  const R=n=>Math.floor(Math.random()*n);
  const iso=n=>'<span dir="ltr" style="unicode-bidi:isolate;display:inline-block">'+n+'</span>';
  const wk=w=>w===1?'أسبوع':w===2?'أسبوعين':w<=10?iso(w)+' أسابيع':iso(w)+' أسبوع';
  const dw=r=>r===1?'يوم واحد':r===2?'يومين':r<=10?iso(r)+' أيام':iso(r)+' يوم';
  let gen=0;
  const start=()=>{
    gen++;const G=gen;
    const plA=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
    const plS=n=>n===0?'ولا سؤال':n===1?'سؤال واحد':n===2?'سؤالين':(n<=10?n+' أسئلة':n+' سؤال');
    let score=0,right=0,wrong=0,combo=0,bestCombo=0,left=45,over=false,ans=null,cur=null,answered=false;
    const rec=+(store.get('wdbest',0)||0), oldCombo=+(store.get('wdcombo',0)||0);
    const q1=s=>el.querySelector(s);
    el.innerHTML='<div id="wdCard"></div>'+'<div id="wdBody">'+`<div class="panel" id="wdzh" style="display:flex;gap:6px 10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px">
        <span id="wdzt">الوقت 45</span><span id="wdzsc">نقاط 0</span><span id="wdzcb" style="display:none;color:#f0c040"></span><span id="wdzbs">أفضل 0</span></div>
      <div style="height:6px;background:rgba(255,255,255,.13);border-radius:99px;overflow:hidden;margin:0 0 10px"><div id="wdzb" style="height:100%;width:100%;background:#f0c040;border-radius:99px;transition:width .3s"></div></div>
      <div id="wdzs"></div>`+'</div>';
    const hud=()=>{
      const a=q1('#wdzt'),b=q1('#wdzsc'),c=q1('#wdzcb'),d=q1('#wdzbs'),bar=q1('#wdzb');
      if(!a)return;
      a.textContent='الوقت '+Math.max(0,left);
      b.textContent='نقاط '+score;
      d.textContent='أفضل '+Math.max(rec,score);
      if(combo>=2&&!over){c.style.display='';c.innerHTML='متتالي <span dir="ltr" style="unicode-bidi:isolate">×'+combo+'</span>'}
      else{c.style.display='none';c.textContent=''}
      if(bar)bar.style.width=Math.max(0,Math.min(100,Math.round(left/45*100)))+'%';
    };
    const strip=(d,a2)=>{
      const w=q1('#wdzd');if(!w)return;
      w.innerHTML=DN.map((nm,i)=>{
        let bg='rgba(255,255,255,.07)',fg='#cfc9e6';
        if(i===d){bg='rgba(255,255,255,.18)';fg='#fff'}
        if(a2!=null&&i===a2){bg='#f0c040';fg='#241b00'}
        return `<span style="flex:1;text-align:center;padding:3px 0;border-radius:7px;background:${bg};color:${fg};font-size:11px">${nm}</span>`;
      }).join('');
    };
    const why=(ok)=>{
      const m=q1('#wdzm');if(!m||!cur)return;
      const d=cur.d,n=cur.n,back=cur.back,a2=cur.ans,r=n%7,w=Math.floor(n/7);let t;
      if(r===0)t=wk(w)+' بالظبط ('+iso(n)+' يوم)، فاليوم زي ما هو: <b>'+DN[d]+'</b>';
      else if(w===0)t=dw(n)+' بس، فـ <b>'+DN[d]+'</b> '+(back?'−':'+')+' '+iso(n)+' = <b>'+DN[a2]+'</b>';
      else t=iso(n)+' يوم = '+wk(w)+' و'+dw(r)+'، فـ <b>'+DN[d]+'</b> '+(back?'−':'+')+' '+iso(r)+' = <b>'+DN[a2]+'</b>';
      m.innerHTML='<div dir="rtl">'+(ok?'<b class="good">صح</b>':'<b class="bad">غلط</b>')+' · آخر سؤال: '+t+'</div>';
    };
    const next=()=>{
      answered=false;
      const lv=Math.min(2,Math.floor(score/5)),d=R(7),n=1+R(lv===0?6:lv===1?20:60),back=lv>0&&Math.random()<.5;
      ans=((d+(back?-n:n))%7+7)%7;cur={d,n,back,ans};
      const st=q1('#wdzs');if(!st)return;
      st.innerHTML=`<div class="panel" style="text-align:center"><div id="wdzq" class="big" style="font-size:22px;line-height:1.7"></div></div>
        <div id="wdzo" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px"></div>
        <div id="wdzd" style="display:flex;gap:4px;margin:8px 0 0"></div>
        <div class="panel" id="wdzm" style="text-align:center;min-height:46px;display:flex;align-items:center;justify-content:center;font-size:13px;line-height:1.6"></div>`;
      q1('#wdzq').innerHTML=`النهاردة ${DN[d]}. ${back?'من':'بعد'} ${n===1?'يوم':n===2?'يومين':iso(n)+' '+(n<=10?'أيام':'يوم')} ${back?'كان':'هيبقى'} إيه؟`;
      const o=new Set([ans]);while(o.size<4)o.add(R(7));const arr=[...o].sort(()=>Math.random()-.5);
      q1('#wdzo').innerHTML=arr.map(a=>`<button class="btn" data-a="${a}" style="font-size:20px">${DN[a]}</button>`).join('');
      [...q1('#wdzo').querySelectorAll('button')].forEach(b=>listen(b,'click',()=>pick(+b.dataset.a)));
      strip(d,null);hud();
    };
    const pick=a=>{
      if(over||!cur||answered)return;
      answered=true;
      const ok=a===ans;let bonus=false;
      if(ok){
        score++;right++;combo++;if(combo>bestCombo)bestCombo=combo;beep(700,.04);
        if(combo%5===0){left+=4;bonus=true}
      }else{
        wrong++;combo=0;left=Math.max(0,left-5);beep(150,.1);
      }
      hud();why(ok);
      if(bonus){const m=q1('#wdzm');if(m)m.innerHTML+=' <b class="gold">+4 ثانية</b>'}
      [...q1('#wdzo').querySelectorAll('button')].forEach(b=>{const v=+b.dataset.a;if(v===cur.ans)b.style.background='#2e7d32';else if(v===a)b.style.background='#c62828'});
      strip(cur.d,cur.ans);hud();
      if(!ok&&left<=0)return end();
      later(700,()=>{if(G===gen&&!over)next()});
    };
    const end=()=>{
      if(over)return;over=true;
      if(score>rec)store.set('wdbest',score);
      if(bestCombo>oldCombo)store.set('wdcombo',bestCombo);
      const nr=score>rec;
      const lastMsg=q1('#wdzm')?q1('#wdzm').innerHTML:'';
      const bd=q1('#wdBody');if(bd)bd.style.display='none';
      const box=q1('#wdCard');if(!box)return;
      const comboBest=Math.max(oldCombo,bestCombo);
      box.innerHTML='<div class="panel" id="wdzc" style="text-align:center">'+
        '<div class="big '+(nr?'good':'')+'">'+(nr?'رقم قياسي جديد!':'خلصت الجولة')+'</div>'+
        '<div style="margin-top:5px">جبت '+plA(score)+' صح</div>'+
        '<div class="muted" style="font-size:12.5px;line-height:1.85;margin-top:3px">غلطت في '+plS(wrong)+'<br>أحسن متتالية في الجولة: '+plA(bestCombo)+'<br>أحسن متتالية عندك: '+plA(comboBest)+'<br>أحسن نتيجة عندك: '+plA(Math.max(rec,score))+'</div>'+
        (lastMsg?'<div class="muted" style="font-size:12.5px;margin-top:6px;line-height:1.65">'+lastMsg+'</div>':'')+
        '<div class="row" style="margin-top:9px">'+
        '<button class="btn sm" id="wdznw" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>'+
        '<button class="btn sm" id="wdzsh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div></div>';
      hud();
      listen(q1('#wdznw'),'click',start);
      listen(q1('#wdzsh'),'click',()=>shareResult('weekdays','جبت '+plA(score)+' صح في «حساب الأيام»'));
    };
    every(1000,()=>{
      if(G!==gen||over||!el.isConnected)return;
      left--;hud();
      if(left<=0)end();
    });
    window.__wdz={sc:()=>score,right:()=>right,wrong:()=>wrong,combo:()=>combo,bestCombo:()=>bestCombo,left:()=>left,over:()=>over,answered:()=>answered,
      setLeft:n=>{left=n;hud();return left},
      cardFirst:()=>{const c=q1('#wdzc');return !!c&&el.firstElementChild.id==='wdCard'},
      bodyDisp:()=>{const b=q1('#wdBody');return b?b.style.display:''},
      endNow:(o)=>{if(o){if(typeof o.score==='number')score=o.score;if(typeof o.right==='number')right=o.right;if(typeof o.wrong==='number')wrong=o.wrong;if(typeof o.combo==='number')bestCombo=o.combo}if(!over)end();return true},
      card:()=>!!q1('#wdzc'),cardText:()=>{const c=q1('#wdzc');return c?c.textContent:''},
      bar:()=>{const b=q1('#wdzb');return b?b.style.width:''},
      hudText:()=>{const h=q1('#wdzh');return h?h.textContent:''},
      msg:()=>{const m=q1('#wdzm');return m?m.textContent:''},
      cur:()=>cur?{d:cur.d,n:cur.n,back:cur.back,ans:cur.ans,day:DN[cur.d],ansDay:DN[cur.ans]}:null,
      qText:()=>{const e=q1('#wdzq');return e?e.textContent:''},
      chips:()=>q1('#wdzd')?q1('#wdzd').children.length:0,
      best:()=>Math.max(rec,score),DN};
    next();
  };
  start();
});
