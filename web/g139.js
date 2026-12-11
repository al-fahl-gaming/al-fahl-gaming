/* ===== أكتر لون ===== */
add('mostcolor','أكتر لون','🎨','ألعاب سرعة','نقط ملونة بتظهر ثانيتين وتختفي. قول أنهي لون كان أكتر. كل جولة بتبقى أصعب (١٠ جولات)',el=>{
  const R=n=>Math.floor(Math.random()*n);
  const COLS=[['أحمر','#ef5350'],['أزرق','#42a5f5'],['أخضر','#66bb6a'],['أصفر','#ffd54a']];
  const TOT=10;
  let gen=0;
  const start=()=>{
    gen++;const G=gen;
    let q=0,sc=0,right=0,wrong=0,combo=0,bestCombo=0,over=false,locked=true,win=0,cnt=[0,0,0,0],phase='show',holdAsk=false,t0=Date.now();
    const rec=+(store.get('mcbest',0)||0), oldCombo=+(store.get('mccombo',0)||0);
    const q1=s=>el.querySelector(s);
    el.innerHTML=`<div class="panel" id="mczh" style="display:flex;gap:6px 10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px">
        <span id="mczq">جولة 1/10</span><span id="mczsc">نقاط 0</span><span id="mczcb" style="display:none;color:#f0c040"></span><span id="mczbs">أفضل 0</span></div>
      <div style="height:6px;background:rgba(255,255,255,.13);border-radius:99px;overflow:hidden;margin:0 0 10px"><div id="mczb" style="height:100%;width:0%;background:#f0c040;border-radius:99px;transition:width .25s"></div></div>
      <div id="mczs"></div>`;
    const hud=()=>{
      const a=q1('#mczq'),b=q1('#mczsc'),c=q1('#mczcb'),d=q1('#mczbs'),bar=q1('#mczb');
      if(!a)return;
      a.textContent=over?'خلصت':('جولة '+Math.min(q+1,TOT)+'/'+TOT);
      b.textContent='نقاط '+sc;
      d.textContent='أفضل '+Math.max(rec,sc);
      if(combo>=2&&!over){c.style.display='';c.innerHTML='متتالي <span dir="ltr" style="unicode-bidi:isolate">×'+combo+'</span>'}
      else{c.style.display='none';c.textContent=''}
      if(bar)bar.style.width=Math.round(100*Math.min(q,TOT)/TOT)+'%';
    };
    const tally=()=>COLS.map((c,k)=>`<span style="white-space:nowrap"><i style="display:inline-block;width:11px;height:11px;border-radius:50%;background:${c[1]};margin-left:4px"></i>${c[0]} <b class="gold">${cnt[k]}</b></span>`).join('');
    const next=()=>{
      if(G!==gen)return;
      locked=true;phase='show';
      const n=14+q*3,base=Math.floor(n/4);
      cnt=[base,base,base,base];
      win=R(4);const gap=Math.max(1,4-Math.floor(q/3));cnt[win]+=gap;
      const arr=[];for(let c=0;c<4;c++)for(let k=0;k<cnt[c];k++)arr.push(c);
      for(let i=arr.length-1;i>0;i--){const j=R(i+1);const t=arr[i];arr[i]=arr[j];arr[j]=t}
      const st=q1('#mczs');if(!st)return;
      st.innerHTML=`<div id="mczg" style="display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:5px;padding:8px;height:240px;box-sizing:border-box;background:#1b1233;border-radius:12px;overflow:hidden">${arr.map(c=>`<i style="width:26px;height:26px;border-radius:50%;background:${COLS[c][1]};display:inline-block"></i>`).join('')}</div>
        <div style="height:5px;background:rgba(255,255,255,.13);border-radius:99px;overflow:hidden;margin:8px 0 0"><div id="mczb2" style="height:100%;width:100%;background:#8e7cc3;border-radius:99px"></div></div>
        <div id="mczo" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:8px"></div>
        <div class="panel" id="mczm" style="text-align:center;min-height:24px;font-size:13px;line-height:1.7">ركّز في النقط…</div>`;
      hud();
      let sl=20;const b2=q1('#mczb2');
      const iv=setInterval(()=>{
        if(G!==gen||phase!=='show'||!el.isConnected){clearInterval(iv);return}
        sl--;if(b2)b2.style.width=Math.max(0,sl/20*100)+'%';
        if(sl<=0)clearInterval(iv);
      },100);
      onLeave(()=>clearInterval(iv));
      later(2000,()=>{
        if(G!==gen||holdAsk)return;
        phase='ask';
        const bd=q1('#mczg');if(bd)bd.innerHTML='<div style="width:100%;text-align:center;font-size:20px;color:#e6e0ff">أنهي لون كان أكتر؟</div>';
        const m=q1('#mczm');if(m)m.textContent='';
        const o=q1('#mczo');
        if(o)o.innerHTML=COLS.map((c,i)=>`<button class="mcz" data-i="${i}" style="background:${c[1]};color:#111;border:0;border-radius:10px;padding:14px 0;font-weight:bold;font-size:15px;cursor:pointer">${c[0]}</button>`).join('');
        [...(o?o.querySelectorAll('button'):[])].forEach(b=>listen(b,'click',()=>ans(+b.dataset.i)));
        locked=false;
      });
    };
    const ans=i=>{
      if(over||locked||G!==gen)return;
      locked=true;phase='done';
      const ok=i===win;
      if(ok){sc++;right++;combo++;if(combo>bestCombo)bestCombo=combo}
      else{wrong++;combo=0}
      beep(ok?800:200,.08);hud();
      const m=q1('#mczm');
      if(m)m.innerHTML='<div dir="rtl">'+(ok?'<b class="good">صح</b>':`<b class="bad">غلط</b> · الأكتر كان ${COLS[win][0]}`)+'</div><div style="display:flex;justify-content:space-around;flex-wrap:wrap;gap:6px;font-size:13px;margin-top:6px">'+tally()+'</div>';
      q++;
      if(q>=TOT)later(1800,()=>{if(G===gen)end()});
      else later(1800,()=>{if(G===gen)next()});
    };
    const end=()=>{
      if(over)return;over=true;
      if(sc>rec)store.set('mcbest',sc);
      if(bestCombo>oldCombo)store.set('mccombo',bestCombo);
      const nr=sc>rec;
      const secs=Math.max(1,Math.round((Date.now()-t0)/1000));
      const st=q1('#mczs');if(!st)return;
      st.innerHTML=`<div class="panel pop" id="mczc" style="text-align:center">
          <div class="big gold">خلصت</div>
          <div class="big">نتيجتك ${sc}/${TOT}</div>
          <div class="muted" style="margin:5px 0">صح ${right} · غلط ${wrong}</div>
          <div class="muted">أحسن متتالية ${bestCombo}</div>
          <div style="margin:7px 0">${nr?'<b class="good">رقم قياسي جديد</b>':`<span class="muted">أفضل نتيجة ${Math.max(rec,sc)}/${TOT}</span>`}</div>
          <div class="muted" style="font-size:13px">الوقت ${secs} ثانية</div>
          <button class="btn" id="mcznw" style="margin-top:11px">العب تاني</button>
          <button class="btn alt" id="mczsh" style="margin-top:8px">شارك نتيجتك</button>
        </div>`;
      hud();
      listen(q1('#mcznw'),'click',start);
      listen(q1('#mczsh'),'click',()=>shareResult('mostcolor','جبت '+sc+'/'+TOT+' في «أكتر لون»'));
    };
    window.__mcz={idx:()=>q,sc:()=>sc,right:()=>right,wrong:()=>wrong,combo:()=>combo,bestCombo:()=>bestCombo,over:()=>over,
      phase:()=>phase,locked:()=>locked,win:()=>win,cnt:()=>cnt.slice(),dots:()=>q1('#mczg')?q1('#mczg').querySelectorAll('i').length:0,
      card:()=>!!q1('#mczc'),cardText:()=>{const c=q1('#mczc');return c?c.textContent:''},
      bar:()=>{const b=q1('#mczb');return b?b.style.width:''},
      bar2:()=>{const b=q1('#mczb2');return b?b.style.width:''},
      hudText:()=>{const h=q1('#mczh');return h?h.textContent:''},
      msg:()=>{const m=q1('#mczm');return m?m.textContent:''},
      btns:()=>q1('#mczo')?q1('#mczo').querySelectorAll('button').length:0,
      best:()=>Math.max(rec,sc),hold:v=>{holdAsk=!!v},COLS};
    next();
  };
  start();
});
