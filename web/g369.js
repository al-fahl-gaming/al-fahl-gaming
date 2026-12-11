/* ===== المطعم ===== */
add('diner','المطعم','🍽️','ألعاب سرعة','زباين واقفين في الطابور وكل واحد طالب حاجة. دوس على الطلب الصح قبل ما صبره يخلص. ٣ زباين يمشوا زعلانين وتقفل',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const KEY='fg_diner_best';
  const MENU=[{k:'burger',e:'🍔',n:'برجر',c:'#e08a3c'},{k:'wrap',e:'🌯',n:'شاورما',c:'#7fbf6a'},{k:'pizza',e:'🍕',n:'بيتزا',c:'#d9534f'},{k:'drink',e:'🥤',n:'مشروب',c:'#4a90d9'},{k:'fries',e:'🍟',n:'بطاطس',c:'#b07ad6'}];
  const MAXQ=3,LIVES=3;
  let q=[],served=0,miss=0,over=false,msg='',spawnT=0,timer=0,best=0,patience=7000,flash=-1;
  let combo=0,bestCombo=0,best0=0,frozen=false;
  try{best=+(localStorage.getItem(KEY)||0)||0}catch(e){best=0}

  const spawn=()=>{
    if(q.length>=MAXQ)return;
    const used=q.map(c=>c.k);
    const free=MENU.filter(m=>used.indexOf(m.k)<0);
    const pool=free.length?free:MENU;
    const it=pool[rand(pool.length)];
    q.push({k:it.k,e:it.e,n:it.n,c:it.c,left:patience,max:patience});
  };

  const paint=()=>{
    const row=$('#dnQ'); if(!row)return;
    let h='';
    for(let i=0;i<MAXQ;i++){
      const c=q[i];
      if(!c){h+='<div style="flex:1;min-width:0;height:86px;border-radius:13px;border:1px dashed rgba(255,255,255,.12)"></div>';continue}
      const pct=Math.max(0,c.left/c.max*100);
      const col=pct<30?'#c2453a':(pct<60?'#c79a3a':'#3fae7a');
      h+='<div style="flex:1;min-width:0;height:86px;border-radius:13px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-top:3px solid '+c.c+';display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:4px;box-sizing:border-box">'+
        '<div style="font-size:24px;line-height:1">'+c.e+'</div>'+
        '<div style="font-size:10.5px;opacity:.8">'+c.n+'</div>'+
        '<div style="width:80%;height:5px;border-radius:4px;background:rgba(0,0,0,.35);overflow:hidden"><div style="height:100%;width:'+pct.toFixed(0)+'%;background:'+col+'"></div></div></div>';
    }
    row.innerHTML=h;
    $$('[data-dm]',el).forEach(b=>{b.style.outline=(+b.dataset.dm===flash)?'2px solid #ffd54a':'none'});
    const sv=$('#dnS'); if(sv)sv.textContent=ar(served);
    const ms=$('#dnM'); if(ms)ms.textContent=ar(LIVES-miss);
    const bs=$('#dnB'); if(bs)bs.textContent=ar(best);
    const mg=$('#dnG'); if(mg)mg.textContent=msg||'دوس على الطلب اللي في الطابور';
    const cc=$('#dnC');
    if(cc){
      if(combo>=2){cc.style.display='block';cc.textContent='سلسلة '+ar(combo)+' ورا بعض'}
      else{cc.style.display='none';cc.textContent=''}
    }
  };

  const cardEl=()=>el.querySelector('#dnEnd');
  const end=()=>{
    over=true;clearInterval(timer);
    if(served>best){best=served;try{localStorage.setItem(KEY,String(served))}catch(e){}}
    buzz(90);beep(180,.2,'square',.07);
    q=[];paint();
    const old=cardEl();if(old)old.remove();
    const wr=el.firstElementChild;if(wr&&wr.style)wr.style.minHeight='0';
    const rec=served>best0;
    const acc=(served+miss)>0?Math.round(served*100/(served+miss)):0;
    el.insertAdjacentHTML('afterbegin','<div class="panel" id="dnEnd" style="text-align:center;margin:0 auto 8px;max-width:360px;padding:14px">'+
      '<div style="font-size:19px;font-weight:800">قفلت المطعم</div>'+
      '<div class="muted" style="font-size:13px;margin-top:5px">خدمت '+ar(served)+' زبون · أحسن '+ar(best)+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">دقة '+ar(acc)+'٪ · أطول سلسلة '+ar(bestCombo)+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+(rec?'🏆 رقم جديد':(best0>0?('لسه مش أحسن من '+ar(best0)):'لسه مفيش رقم — جرّب تاني'))+'</div>'+
      '<button class="btn" id="dnA" style="margin-top:10px;font-size:15px;padding:10px;max-width:200px">العب تاني</button>'+
      '<button class="btn alt" id="dnSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:200px">شارك نتيجتك</button></div>');
    const ab=$('#dnA',el);if(ab)ab.onclick=()=>start();
    const sb=$('#dnSh',el);if(sb)sb.onclick=()=>{try{shareResult('diner','خدمت '+served+' زبون في «المطعم» 🍽️')}catch(e){}};
  };

  const step=()=>{
    if(over)return;
    spawnT+=100;
    if(spawnT>=1500){spawnT=0;spawn()}
    for(let i=q.length-1;i>=0;i--){
      q[i].left-=100;
      if(q[i].left<=0){
        q.splice(i,1);miss++;combo=0;msg='زبون مشي زعلان!';
        buzz(40);beep(160,.12,'square',.05);
        if(miss>=LIVES){paint();end();return}
      }
    }
    paint();
  };

  const tick=()=>{if(frozen)return;step()};

  const serve=(k)=>{
    if(over)return false;
    const i=q.findIndex(c=>c.k===k);
    if(i<0){
      miss++;combo=0;msg='محدش طالب ده — خد بالك';buzz(40);beep(160,.1,'square',.04);
      if(miss>=LIVES){paint();end();return false}
      paint();return false;
    }
    q.splice(i,1);served++;combo++;
    if(combo>bestCombo)bestCombo=combo;
    msg=combo>=3?('تمام! سلسلة '+ar(combo)):'تمام!';
    patience=Math.max(3800,patience-70);
    beep(620+Math.min(served,20)*20,.06,'sine',.05);
    if(q.length===0)spawn();else if(served%3===0)spawn();
    paint();
    return true;
  };

  const start=()=>{
    const oldC=cardEl();if(oldC)oldC.remove();
    q=[];served=0;miss=0;over=false;msg='';spawnT=0;patience=7000;flash=-1;
    combo=0;bestCombo=0;best0=best;
    el.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:76vh;padding:4px 0">'+
      '<div class="panel" style="display:flex;gap:11px;font-size:13px;padding:7px 12px;white-space:nowrap">'+
      '<span>خدمت <b class="gold" style="font-size:15px" id="dnS">٠</b></span>'+
      '<span>محاولات <b style="font-size:15px" id="dnM">٣</b></span>'+
      '<span>أحسن <b style="font-size:15px" id="dnB">٠</b></span></div>'+
      '<div class="panel" id="dnC" style="font-size:12.5px;padding:5px 10px;display:none;color:#ffd54a;white-space:nowrap"></div>'+
      '<div id="dnQ" style="display:flex;gap:8px;width:min(92vw,344px)"></div>'+
      '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;width:min(94vw,352px);margin-top:4px">'+
      MENU.map((m,i)=>'<button data-dm="'+i+'" style="border-radius:13px;border:1.5px solid '+m.c+';background:rgba(255,255,255,.07);color:#fff;padding:9px 2px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px"><span style="font-size:20px;line-height:1">'+m.e+'</span><span style="font-size:9.5px;opacity:.85">'+m.n+'</span></button>').join('')+
      '</div>'+
      '<div class="panel" id="dnG" style="font-size:12.5px;padding:8px;min-height:34px;display:flex;align-items:center;justify-content:center;width:min(94vw,352px);box-sizing:border-box;text-align:center">دوس على الطلب اللي في الطابور</div></div>';
    $$('[data-dm]',el).forEach(b=>{b.onclick=()=>{const m=MENU[+b.dataset.dm];flash=+b.dataset.dm;setTimeout(()=>{flash=-1;paint()},120);serve(m.k)}});
    spawn();spawn();
    paint();
    clearInterval(timer);
    timer=setInterval(tick,100);
    return true;
  };

  window.__dn={
    st:()=>({q:q.map(c=>({k:c.k,left:Math.round(c.left)})),served,miss,over,best,best0,patience,combo,bestCombo,frozen,
      hudS:($('#dnS',el)||{}).textContent,hudM:($('#dnM',el)||{}).textContent,hudB:($('#dnB',el)||{}).textContent,
      chip:($('#dnC',el)||{style:{}}).style.display,chipText:($('#dnC',el)||{}).textContent,
      cardText:(cardEl()?cardEl().textContent:''),cardFirst:(cardEl()?el.firstElementChild===cardEl():false),
      hasShare:!!$('#dnSh',el)}),
    serve:k=>serve(k),
    tick:n=>{for(let i=0;i<(n||1)&&!over;i++)step();return {served,miss,over,q:q.length}},
    reset:()=>{clearInterval(timer);return start()},
    finish:()=>{if(!over)end();return true},
    share:()=>{const b=$('#dnSh',el);if(!b)return false;b.click();return true},
    cardText:()=>{const c=cardEl();return c?c.textContent:''},
    freeze:v=>{frozen=(v===undefined?true:!!v);return frozen}
  };

  el.__dn={
    st:()=>({q:q.map(c=>({k:c.k,left:Math.round(c.left)})),served,miss,over,best,patience}),
    serve:k=>serve(k),
    tick:n=>{for(let i=0;i<(n||1)&&!over;i++)tick();return {served,miss,over,q:q.length}},
    reset:()=>{clearInterval(timer);return start()}
  };

  start();
});
