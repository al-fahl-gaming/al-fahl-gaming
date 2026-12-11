/* ===== صندوق الحظ ===== */
add('luckybox','صندوق الحظ','🎁','ألعاب حظ','9 صناديق في كل جولة، واحد فيهم مفاجآت كتير وتلاتة فيهم قنابل. افتح صندوق صندوق واجمع فلوس في الجولة — بس خلي بالك، أول قنبلة تفتحها بتضيّع كل اللي جمعته. تقدر توقف في أي وقت وتاخد الفلوس للخزنة قبل ما تخسرها',el=>{
  const NB=9,BOMBS=3,NR=5;
  let gen=0;
  const start=()=>{
    gen++;const G=gen;
    let round=0,banked=0,pot=0,boxes=[],opened=[],phase='play',msg='',bombsHit=0,banks=0,biggest=0,over=false;
    const rec=+(store.get('luckybest',0)||0),oldBig=+(store.get('luckymax',0)||0);
    const Q=s=>el.querySelector(s);
    el.innerHTML=`<div class="panel" id="lbh" style="display:flex;gap:6px 10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px">
        <span id="lbR">جولة 1/5</span><span id="lbB">الخزنة 0</span><span id="lbP">في الجولة 0</span><span id="lbX">أفضل 0</span></div>
      <div style="display:flex;justify-content:space-between;font-size:13px;margin:0 0 6px;padding:0 2px">
        <span id="lbO" class="muted">فاضل 9 صناديق · فيهم 3 قنابل</span><span id="lbS" class="muted">أمان 0%</span></div>
      <div style="height:6px;background:rgba(255,255,255,.13);border-radius:99px;overflow:hidden;margin:0 0 10px"><div id="lbBar" style="height:100%;width:0%;background:#66bb6a;border-radius:99px;transition:width .2s"></div></div>
      <div id="lbG" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:400px;margin:0 auto"></div>
      <div class="row" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:400px;margin:10px auto 0">
        <button class="btn" id="lbBank" style="font-size:16px;padding:13px">خد الفلوس</button>
        <button class="btn alt" id="lbNext" style="font-size:16px;padding:13px;display:none">الجولة اللي بعدها</button></div>
      <div class="panel" id="lbM" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px"></div>`;
    const hud=()=>{
      const r=Q('#lbR'),b=Q('#lbB'),p=Q('#lbP'),x=Q('#lbX'),o=Q('#lbO'),s=Q('#lbS'),bar=Q('#lbBar');
      if(!r)return;
      r.textContent=over?'خلصت':('جولة '+Math.min(round+1,NR)+'/'+NR);
      b.textContent='الخزنة '+banked;
      p.textContent='في الجولة '+pot;
      x.textContent='أفضل '+Math.max(rec,banked);
      const rem=NB-opened.length;
      let bombsLeft=BOMBS;
      opened.forEach(k=>{if(boxes[k].bomb)bombsLeft--});
      const safeLeft=rem-bombsLeft;
      if(o)o.textContent=phase==='play'?('فاضل '+rem+' '+(rem===1?'صندوق':(rem<=10?'صناديق':'صندوق'))+' · فيهم '+bombsLeft+(bombsLeft===1?' قنبلة':' قنابل')):('خلصت الجولة · خزنت '+banked);
      const pct=rem>0?Math.round(100*safeLeft/rem):0;
      if(s)s.textContent=phase==='play'?('أمان '+pct+'%'):'';
      if(bar){bar.style.width=Math.max(0,pct)+'%';bar.style.background=pct>=70?'#66bb6a':(pct>=40?'#f0c040':'#ef5350')}
    };
    const face=(b,k)=>{
      const op=opened.indexOf(k)>=0;
      if(op&&b.bomb)return '<div style="height:52px;border-radius:12px;background:#8a1f2f;display:flex;align-items:center;justify-content:center"><span style="width:18px;height:18px;border-radius:50%;background:#ffd166;box-shadow:0 0 0 3px #4a2230 inset"></span></div>';
      if(op)return '<div style="height:52px;border-radius:12px;background:#1f8a52;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:15px"><span dir="ltr" style="unicode-bidi:isolate">+'+b.v+'</span></div>';
      if(phase!=='play'&&b.bomb)return '<div style="height:52px;border-radius:12px;background:#4a2230;display:flex;align-items:center;justify-content:center"><span style="width:18px;height:18px;border-radius:50%;background:#8a1f2f"></span></div>';
      return '<div style="height:52px;border-radius:12px;background:#2a1b4d;border:2px solid #5b3fa0;display:flex;align-items:center;justify-content:center;color:#ffd54a;font-weight:800;font-size:18px">؟</div>';
    };
    const draw=()=>{
      const g=Q('#lbG');
      if(g){
        g.innerHTML=boxes.map((b,k)=>'<button class="btn lbx" data-k="'+k+'" '+(opened.indexOf(k)>=0||phase!=='play'?'disabled':'')+' style="padding:0;background:transparent;border:0;opacity:'+(opened.indexOf(k)>=0||phase!=='play'?'0.9':'1')+'">'+face(b,k)+'</button>').join('');
        Array.prototype.forEach.call(g.querySelectorAll('.lbx'),b=>listen(b,'click',()=>open(+b.dataset.k)));
      }
      const bk=Q('#lbBank'),nx=Q('#lbNext');
      if(bk){bk.style.display=(phase==='play')?'block':'none';bk.style.gridColumn=(phase==='play')?'1 / -1':'';bk.disabled=(pot<=0);bk.style.opacity=(pot>0)?'1':'.5';bk.textContent=pot>0?('خد '+pot+' للخزنة'):'خد الفلوس'}
      if(nx){nx.style.display=(phase==='over')?'block':'none';nx.textContent=(round>=NR-1)?'شوف النتيجة':'الجولة اللي بعدها'}
      const m=Q('#lbM');if(m)m.innerHTML=msg;
      hud();
    };
    const newRound=()=>{
      boxes=[];
      const bombIdx=[];
      while(bombIdx.length<BOMBS){const k=Math.floor(Math.random()*NB);if(bombIdx.indexOf(k)<0)bombIdx.push(k)}
      for(let k=0;k<NB;k++)boxes.push(bombIdx.indexOf(k)>=0?{bomb:true,v:0}:{bomb:false,v:(1+Math.floor(Math.random()*6))*10});
      opened=[];pot=0;phase='play';msg='';
      draw();
    };
    const open=k=>{
      if(over||phase!=='play'||opened.indexOf(k)>=0)return false;
      opened.push(k);
      const b=boxes[k];
      if(b.bomb){
        const lost=pot;
        pot=0;phase='over';bombsHit++;
        msg='قنبلة! ضاع '+lost+' من الجولة';
        draw();return false;
      }
      pot+=b.v;
      msg='<span dir="ltr" style="unicode-bidi:isolate">+'+b.v+'</span> · تقدر تكمّل أو تاخد الفلوس';
      draw();return true;
    };
    const bank=()=>{
      if(over||phase!=='play'||pot<=0)return false;
      banked+=pot;banks++;
      if(pot>biggest)biggest=pot;
      msg='حطيت '+pot+' في الخزنة';
      pot=0;phase='over';
      if(banked>rec)store.set('luckybest',banked);
      if(biggest>oldBig)store.set('luckymax',biggest);
      draw();return true;
    };
    const next=()=>{
      if(over)return;
      if(phase!=='over')return;
      round++;
      if(round>=NR){end();return}
      newRound();
    };
    const end=()=>{
      if(over)return;over=true;phase='end';
      if(banked>rec)store.set('luckybest',banked);
      if(biggest>oldBig)store.set('luckymax',biggest);
      const nr=banked>rec;
      const card=document.createElement('div');
      card.className='panel pop';card.id='lbCard';card.style.textAlign='center';
      card.innerHTML='<div class="big gold">خلصت الجولات</div>'+
        '<div class="big">خزنتك '+banked+'</div>'+
        '<div class="muted" style="margin:5px 0">خزنت '+banks+' مرة · فتحت '+bombsHit+' قنبلة</div>'+
        '<div class="muted">أكبر مبلغ خزنته '+biggest+'</div>'+
        '<div style="margin:7px 0">'+(nr?'<b class="good">رقم قياسي جديد</b>':'<span class="muted">أفضل نتيجة '+Math.max(rec,banked)+'</span>')+'</div>'+
        '<button class="btn" id="lbNw" style="margin-top:11px">العب تاني</button>'+
        '<button class="btn alt" id="lbSh" style="margin-top:8px">شارك نتيجتك</button>';
      el.insertBefore(card,el.firstChild);
      listen(Q('#lbNw'),'click',start);
      listen(Q('#lbSh'),'click',()=>shareResult('luckybox','خزنت '+banked+' في «صندوق الحظ»'));
      draw();
    };
    window.__lbx={phase:()=>phase,round:()=>round,banked:()=>banked,pot:()=>pot,best:()=>Math.max(rec,banked),over:()=>over,
      boxes:()=>boxes.map(b=>({bomb:b.bomb,v:b.v})),opened:()=>opened.slice(),bombsHit:()=>bombsHit,banks:()=>banks,biggest:()=>biggest,
      open:k=>{const g=Q('#lbG');if(!g)return null;const b=g.querySelector('[data-k="'+k+'"]');if(!b)return null;b.click();return true},
      safeIdx:()=>{for(let k=0;k<boxes.length;k++){if(!boxes[k].bomb&&opened.indexOf(k)<0)return k}return -1},
      bombIdx:()=>{for(let k=0;k<boxes.length;k++){if(boxes[k].bomb&&opened.indexOf(k)<0)return k}return -1},
      bank:()=>{const b=Q('#lbBank');if(!b||b.disabled)return false;b.click();return true},
      next:()=>{const b=Q('#lbNext');if(!b||b.style.display==='none')return false;b.click();return true},
      msg:()=>{const m=Q('#lbM');return m?m.textContent:''},hudText:()=>{const h=Q('#lbh');return h?h.textContent:''},
      odds:()=>{const o=Q('#lbO');return o?o.textContent:''},safePct:()=>{const s=Q('#lbS');return s?s.textContent:''},bar:()=>{const b=Q('#lbBar');return b?b.style.width:''},
      card:()=>!!Q('#lbCard'),cardText:()=>{const c=Q('#lbCard');return c?c.textContent:''}};
    listen(Q('#lbBank'),'click',()=>bank());
    listen(Q('#lbNext'),'click',()=>next());
    newRound();
  };
  start();
});
