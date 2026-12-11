/* ===== الأطباق الدوارة ===== */
add('plates','الأطباق الدوارة','🍽️','ألعاب أركيد','كل طبق بيلف على عصايته. دوس على الطبق عشان ترجّع لفه قبل ما يقع. كل ما تكمل أطول، اللف بيقل بسرعة أكتر',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const KEY='fg_plates_best';
  let plates=[],lives=3,elapsed=0,over=false,timer=0,best=0,msg='';
  const MAXP=5;

  try{best=+(localStorage.getItem(KEY)||0)||0}catch(e){best=0}
  let best0=best,combo=0,bestCombo=0;

  const addPlate=()=>{plates.push({spin:1,flash:0,fall:0})};

  const paint=()=>{
    const g=$('#plRow');
    if(!g)return;
    g.innerHTML=plates.map((p,i)=>{
      const wob=(1-p.spin)*26;
      const crit=p.fall<=0&&p.spin<0.3;
      const col=p.fall>0?'#5a5a66':(p.spin<0.28?'#c2453a':(p.spin<0.55?'#c79a3a':'#3fae7a'));
      const ang=(elapsed*300+i*47).toFixed(0);
      const drop=p.fall>0?';transform:translateY(16px);opacity:.45':'';
      return '<div class="btn" data-p="'+i+'" style="position:relative;width:72px;height:120px;padding:0;background:transparent;border:0;box-shadow:none;cursor:pointer">'+
        '<div style="position:absolute;left:50%;top:38px;width:4px;height:62px;margin-left:-2px;border-radius:3px;background:linear-gradient(180deg,#a3906a,#4a4030)"></div>'+
        '<div style="position:absolute;left:50%;top:16px;width:68px;height:32px;margin-left:-34px;transform:rotate('+(wob*(i%2?1:-1)).toFixed(1)+'deg)'+drop+'">'+
          '<div style="position:absolute;inset:0;border-radius:50%;background:radial-gradient(ellipse at 45% 32%,#ffffff,'+col+' 78%);box-shadow:0 2px 6px rgba(0,0,0,.4)'+(p.flash>0?',0 0 0 3px #ffd97a':'')+(crit?',0 0 0 3px #ff6b6b,0 0 18px rgba(255,107,107,.55)':'')+'"></div>'+
          '<div style="position:absolute;left:11px;right:11px;top:9px;bottom:9px;border-radius:50%;background:rgba(255,255,255,.22)"></div>'+
          '<div style="position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:#fff;opacity:.85;transform:rotate('+ang+'deg) translateX(28px)"></div>'+
          (crit?'<div style="position:absolute;right:-3px;top:-3px;width:19px;height:19px;border-radius:50%;background:#ff6b6b;color:#fff;font:700 12px/19px sans-serif;text-align:center;box-shadow:0 2px 6px rgba(0,0,0,.45)">!</div>':'')+
        '</div>'+
        '<div style="position:absolute;left:10px;right:10px;bottom:0;height:6px;border-radius:4px;background:rgba(255,255,255,.14);overflow:hidden">'+
          '<div style="width:'+Math.max(0,Math.round(p.spin*100))+'%;height:100%;background:'+col+'"></div></div>'+
        '</div>';
    }).join('');
    $$('[data-p]',el).forEach(b=>{b.onclick=()=>tap(+b.dataset.p)});
    $('#plL').textContent=ar(lives);
    const cEl=$('#plC');if(cEl){cEl.textContent=ar(combo);cEl.style.color=combo>=3?'#ffd97a':''}
    $('#plT').textContent=ar(Math.floor(elapsed));
    $('#plB').textContent=ar(best);
    $('#plM').textContent=msg||'دوس على أي طبق بيرف بسرعة';
  };

  const tap=(i)=>{
    if(over||!plates[i])return false;
    const p=plates[i];
    if(p.fall>0)return false;
    const save=p.spin<0.5;
    p.spin=1;p.flash=2;
    if(save){combo++;if(combo>bestCombo)bestCombo=combo;beep(640+Math.min(combo,8)*35,.04,'sine',.04)}
    else beep(560,.04,'sine',.04);
    paint();
    return true;
  };

  const end=()=>{
    over=true;clearInterval(timer);
    const sc=Math.floor(elapsed);
    if(sc>best){best=sc;try{localStorage.setItem(KEY,String(sc))}catch(e){}}
    el.innerHTML='<div style="display:flex;flex-direction:column;justify-content:center;min-height:56vh">'+
      '<div class="panel" id="plE" style="padding:16px;text-align:center">'+
      '<div style="font-size:19px;font-weight:800">وقعت الأطباق</div>'+
      '<div class="muted" style="font-size:13.5px;margin-top:6px">قعدت '+ar(sc)+' ثانية · أحسن رقم '+ar(best)+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">أطول سلسلة: '+ar(bestCombo)+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+(sc>best0?'🏆 رقم جديد':('لسه مش أحسن من '+ar(best0)))+'</div>'+
      '<button class="btn" id="plA" style="margin-top:12px;font-size:16px;padding:11px;max-width:220px">العب تاني</button>'+
      '<button class="btn alt" id="plSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:220px">شارك نتيجتك</button></div></div>';
    $('#plA').onclick=()=>start();
    const sb=$('#plSh');
    if(sb)sb.onclick=()=>{try{shareResult('plates','قعدت '+ar(sc)+' ثانية وأطول سلسلة '+ar(bestCombo)+' في «الأطباق الدوارة» 🍽️')}catch(e){}};
  };

  const step=()=>{
    if(over)return;
    elapsed+=0.1;
    if(elapsed>=20&&plates.length<4)addPlate();
    if(elapsed>=45&&plates.length<MAXP)addPlate();
    const decay=(0.05+elapsed*0.0018)*0.1;
    plates.forEach(p=>{
      if(p.flash>0)p.flash--;
      if(p.fall>0){p.fall--;if(p.fall===0){p.spin=1;p.flash=0}return}
      p.spin-=decay;
      if(p.spin<=0){
        p.spin=0;p.fall=12;
        lives--;combo=0;buzz(70);beep(160,.16,'square',.06);
        msg=lives>0?'طبق وقع! باقي '+ar(lives)+' أطباق':'خلصت الأطباق';
        if(lives<=0){paint();end();return}
      }
    });
    paint();
  };

  const start=()=>{
    plates=[];lives=3;elapsed=0;over=false;msg='';combo=0;bestCombo=0;best0=best;
    addPlate();addPlate();addPlate();
    el.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:74vh;padding:4px 0">'+
      '<div class="panel" style="display:flex;gap:12px;font-size:13px;padding:7px 12px;white-space:nowrap">'+
      '<span>أطباق <b class="gold" style="font-size:16px" id="plL">٣</b></span>'+
      '<span>ثواني <b style="font-size:16px" id="plT">٠</b></span>'+
      '<span>أحسن <b style="font-size:16px" id="plB">'+ar(best)+'</b></span>'+
      '<span>سلسلة <b style="font-size:16px" id="plC">٠</b></span></div>'+
      '<div id="plRow" style="display:flex;gap:10px;justify-content:center;align-items:flex-end;min-height:110px;flex-wrap:wrap"></div>'+
      '<div class="muted" style="font-size:12px;text-align:center;line-height:1.5;max-width:min(92vw,330px)">دوس على الطبق قبل ما لفه يخلص</div>'+
      '<div class="panel" id="plM" style="font-size:13px;padding:8px;min-height:36px;display:flex;align-items:center;justify-content:center;width:min(92vw,340px);box-sizing:border-box">دوس على أي طبق بيرف بسرعة</div></div>';
    paint();
    clearInterval(timer);
    timer=setInterval(step,100);
    return true;
  };

  const endEl=()=>document.getElementById('plE');
  window.__pls={
    st:()=>({lives,elapsed:Math.round(elapsed*10)/10,over,plates:plates.map(p=>({spin:Math.round(p.spin*100)/100,fall:p.fall})),best,best0,combo,bestCombo,count:plates.length,msg,
      hudCombo:($('#plC')?$('#plC').textContent:''),hudComboColor:($('#plC')?$('#plC').style.color:''),
      crits:document.querySelectorAll('#plRow div[style*="ff6b6b"]').length,
      badges:document.querySelectorAll('#plRow div[style*="19px"]').length,
      endText:(endEl()?endEl().textContent:''),hasShare:!!document.getElementById('plSh')}),
    tap:i=>tap(i),step:n=>{for(let k=0;k<(n||1);k++)step();return true},
    reset:()=>{clearInterval(timer);return start()},
    setSpin:(i,v)=>{if(plates[i]){plates[i].spin=v;paint();return true}return false},
    end:()=>{end();return true},
    share:()=>{const b=document.getElementById('plSh');if(!b)return false;b.click();return true},
    endText:()=>{const c=endEl();return c?c.textContent:''},
    freeze:()=>{clearInterval(timer)}
  };

  el.__pl={
    st:()=>({lives,elapsed:Math.round(elapsed*10)/10,over,plates:plates.map(p=>({spin:Math.round(p.spin*100)/100,fall:p.fall})),best,count:plates.length}),
    tap:i=>tap(i),
    step:n=>{for(let k=0;k<(n||1);k++)step();return true},
    reset:()=>{clearInterval(timer);return start()}
  };

  start();
});
