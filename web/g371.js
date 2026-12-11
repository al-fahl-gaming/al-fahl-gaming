/* ===== البرج ===== */
add('tower','البرج','🏢','ألعاب مهارة','بلوك بيتحرك يمين وشمال فوق البرج، وانت تدوس في الوقت الصح عشان ينزل فوق اللي قبله. لو طلع بره البرج تخسر، وكل دور السرعة بتزيد',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const KEY='fg_tower_best';
  const BH=18;
  let W=300,stack=[{x:8,w:284}],mw=284,mx=0,dir=1,spd=2.6,score=0,over=false,timer=0,msg='',best=0;
  try{best=+(localStorage.getItem(KEY)||0)||0}catch(e){best=0}
  let best0=best,combo=0,bestCombo=0,goldOn=false;

  const col=i=>'hsl('+((i*47+258)%360)+',70%,'+(60-(i%3)*7)+'%)';

  const paintMove=()=>{
    const bl=$('#twBlk');
    if(bl){bl.style.left=mx+'px';bl.style.width=mw+'px';bl.style.bottom=(stack.length*BH)+'px'}
    const inn=$('#twIn');
    if(inn){const h=stack.length*BH;inn.style.transform='translateY('+Math.max(0,h-(W-46))+'px)'}
    const za=$('#twZa'),zb=$('#twZb'),top=stack[stack.length-1];
    if(za&&top)za.style.left=(top.x-1)+'px';
    if(zb&&top)zb.style.left=(top.x+top.w-1)+'px';
  };

  const paint=()=>{
    const sc=$('#twS');if(sc)sc.textContent=ar(score);
    const bs=$('#twB');if(bs)bs.textContent=ar(best);
    const lv=$('#twL');if(lv)lv.textContent=ar(stack.length-1);
    const mg=$('#twMsg');if(mg)mg.textContent=msg||'دوس عشان تنزّل البلوك';
    const cb=$('#twC');if(cb){cb.textContent=ar(combo);cb.style.color=combo>=3?'#ffd54a':''}
    paintMove();
  };

  const end=()=>{
    over=true;clearInterval(timer);
    if(score>best){best=score;try{localStorage.setItem(KEY,String(score))}catch(e){}}
    buzz(90);beep(180,.2,'square',.07);
    el.innerHTML='<div style="display:flex;flex-direction:column;justify-content:center;min-height:56vh">'+
      '<div class="panel" id="twE" style="padding:16px;text-align:center">'+
      '<div style="font-size:20px;font-weight:800">وقع البرج</div>'+
      '<div class="muted" style="font-size:13.5px;margin-top:6px">طلعت '+ar(score)+' دور فوق الأرض</div>'+
      '<div class="muted" style="font-size:12.5px;margin-top:4px">أحسن برج: '+ar(best)+'</div>'+
      '<div class="muted" style="font-size:12.5px;margin-top:2px">أطول دقة: '+ar(bestCombo)+'</div>'+
      '<div class="muted" style="font-size:12.5px;margin-top:2px">'+(score>best0?'🏆 رقم جديد':('لسه مش أحسن من '+ar(best0)))+'</div>'+
      '<button class="btn" id="twR" style="margin-top:12px;font-size:16px;padding:11px;max-width:220px">العب تاني</button>'+
      '<button class="btn alt" id="twSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:220px">شارك نتيجتك</button></div></div>';
    $('#twR').onclick=()=>start();
    const sb=$('#twSh');
    if(sb)sb.onclick=()=>{try{shareResult('tower','طلعت '+ar(score)+' دور وأطول دقة '+ar(bestCombo)+' في «البرج» 🏢')}catch(e){}};
  };

  const nextBlock=()=>{
    const top=stack[stack.length-1];
    mw=top.w;
    dir=rand(2)?1:-1;
    mx=dir>0?0:Math.max(0,W-mw);
    spd=Math.min(9.5,2.6+score*0.22);
  };

  const drop=()=>{
    if(over)return false;
    const top=stack[stack.length-1];
    const ol=Math.max(mx,top.x),orr=Math.min(mx+mw,top.x+top.w);
    const ov=orr-ol;
    if(ov<=4){
      msg='خرجت بره البرج';paint();buzz(70);beep(160,.18,'square',.06);end();return false;
    }
    let nb,perfect=false;
    if(Math.abs(mx-top.x)<=5&&Math.abs(mw-top.w)<=1){nb={x:top.x,w:mw};perfect=true;
      combo++;if(combo>bestCombo)bestCombo=combo;
      msg='تمام! دقة كاملة'+(combo>1?' ×'+ar(combo):'')}
    else{nb={x:ol,w:ov};combo=0;msg='قصيت شوية'}
    stack.push(nb);
    score=stack.length-1;
    beep(520+Math.min(score,14)*30,.05,'sine',.05);
    const inn=$('#twIn');
    const b=document.createElement('div');
    b.style.cssText='position:absolute;bottom:'+((stack.length-1)*BH)+'px;left:'+nb.x+'px;width:'+nb.w+'px;height:'+(BH-1)+'px;border-radius:4px;background:'+col(stack.length)+';box-shadow:inset 0 1px 0 rgba(255,255,255,.25)'+(perfect?',0 0 0 2px #ffd54a,0 0 14px rgba(255,213,74,.6)':'');
    inn.appendChild(b);
    goldOn=perfect;
    if(perfect)setTimeout(()=>{goldOn=false;try{b.style.boxShadow='inset 0 1px 0 rgba(255,255,255,.25)'}catch(e){}},340);
    nextBlock();paint();return true;
  };

  const tick=()=>{
    if(over)return;
    mx+=dir*spd;
    if(mx<0){mx=0;dir=1}
    if(mx+mw>W){mx=W-mw;dir=-1}
    paintMove();
  };

  const start=()=>{
    clearInterval(timer);
    W=Math.min(Math.round(window.innerWidth*0.86),330);
    stack=[{x:8,w:W-16}];
    score=0;over=false;msg='';spd=2.6;dir=1;mw=W-16;mx=0;combo=0;bestCombo=0;best0=best;
    el.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;gap:10px;padding:4px 0">'+
      '<div class="panel" style="display:flex;gap:9px;font-size:12.5px;padding:7px 9px;white-space:nowrap">'+
      '<span>دور <b class="gold" style="font-size:15px" id="twS">٠</b></span>'+
      '<span>الطول <b style="font-size:15px" id="twL">٠</b></span>'+
      '<span>دقة <b style="font-size:15px" id="twC">٠</b></span>'+
      '<span>أحسن <b style="font-size:15px" id="twB">٠</b></span></div>'+
      '<div id="twF" style="width:'+W+'px;height:'+W+'px;border-radius:24px;background:radial-gradient(circle at 50% 30%,#2a2350,#141029);border:1px solid rgba(255,255,255,.13);position:relative;overflow:hidden;touch-action:none;user-select:none">'+
      '<div id="twIn" style="position:absolute;inset:0;transition:transform .12s ease">'+

      '<div style="position:absolute;bottom:0;left:8px;width:'+(W-16)+'px;height:'+(BH-1)+'px;border-radius:4px;background:'+col(1)+';box-shadow:inset 0 1px 0 rgba(255,255,255,.25)"></div>'+
      '<div id="twBlk" style="position:absolute;bottom:'+BH+'px;left:0;width:'+(W-16)+'px;height:'+(BH-1)+'px;border-radius:4px;background:#ffd54a;box-shadow:0 0 12px rgba(255,213,74,.55)"></div>'+
      '</div>'+
      '<div id="twZa" style="position:absolute;top:0;bottom:0;width:2px;border-radius:1px;background:rgba(255,213,74,.55)"></div>'+
      '<div id="twZb" style="position:absolute;top:0;bottom:0;width:2px;border-radius:1px;background:rgba(255,213,74,.55)"></div>'+
      '<div style="position:absolute;left:0;right:0;top:8px;text-align:center;font-size:11.5px;color:rgba(255,255,255,.45)">دوس في المكان الصح</div>'+
      '</div>'+
      '<button class="btn" id="twBtn" style="width:'+W+'px;font-size:16px;padding:11px">نزّل البلوك</button>'+
      '<div class="panel" id="twMsg" style="font-size:12.5px;padding:8px;min-height:34px;display:flex;align-items:center;justify-content:center;width:'+W+'px;box-sizing:border-box;text-align:center">دوس عشان تنزّل البلوك</div></div>';
    $('#twF').addEventListener('pointerdown',e=>{e.preventDefault();drop()});
    $('#twBtn').addEventListener('click',e=>{e.preventDefault();drop()});
    paint();
    timer=setInterval(tick,16);
    return true;
  };

  const endEl=()=>document.getElementById('twE');
  window.__twr={
    st:()=>({score,over,stack:stack.length,mx:Math.round(mx),mw,topX:stack[stack.length-1].x,topW:stack[stack.length-1].w,W,
      spd:Math.round(spd*10)/10,msg,best,best0,combo,bestCombo,
      hudCombo:($('#twC')?$('#twC').textContent:''),hudComboColor:($('#twC')?$('#twC').style.color:''),
      zoneLeft:($('#twZa')?$('#twZa').style.left:''),zoneRight:($('#twZb')?$('#twZb').style.left:''),
      gold:goldOn,goldBlocks:document.querySelectorAll('#twIn div[style*="255,213,74,.6"]').length,
      endText:(endEl()?endEl().textContent:''),hasShare:!!document.getElementById('twSh')}),
    setPos:x=>{mx=Math.max(0,Math.min(W-mw,Math.round(x)));paintMove();return mx},
    drop:()=>drop(),
    tick:n=>{for(let i=0;i<(n||1)&&!over;i++)tick();return {mx:Math.round(mx),over}},
    reset:()=>start(),
    end:()=>{end();return true},
    share:()=>{const b=document.getElementById('twSh');if(!b)return false;b.click();return true},
    endText:()=>{const c=endEl();return c?c.textContent:''},
    freeze:()=>{clearInterval(timer)}
  };

  el.__tw={
    st:()=>({score,over,stack:stack.length,mx:Math.round(mx),mw,topX:stack[stack.length-1].x,topW:stack[stack.length-1].w,W,spd:Math.round(spd*10)/10,msg}),
    setPos:x=>{mx=Math.max(0,Math.min(W-mw,Math.round(x)));paintMove();return mx},
    drop:()=>drop(),
    tick:n=>{for(let i=0;i<(n||1)&&!over;i++)tick();return {mx:Math.round(mx),over}},
    reset:()=>start()
  };

  start();
});
