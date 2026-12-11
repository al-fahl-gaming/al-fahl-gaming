/* ===== التجديف ===== */
add('rowing','التجديف','🚣','ألعاب رياضة','سباق تجديف ١٢٠ متر ضد البوت. المؤشر بيتحرك على الشريط — دوس «جدف» وهو في النص الدهبي عشان كل ضربة تدفّعك أبعد. ٣ ضربات مثالية ورا بعض بتديك دفعة زيادة، والضربات اللي برّه الوقت بتهدّي القارب',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]||c).join('');
  const KEY='fg_row_best';
  const DIST=120,BONUS=1.5;
  let p=0,dir=1,pd=0,bd=0,botT=0,botMul=1,over=false,win=false,timer=0,t0=0,msg='',streak=0,bestStreak=0,perfect=0,good=0,misses=0,strokes=0,best=0,elapsed=0,pw=0,pwq=0;
  try{best=+(localStorage.getItem(KEY)||0)||0}catch(e){best=0}

  const judge=()=>{const d=Math.abs(p-0.5);if(d<=0.075)return 2;if(d<=0.20)return 1;return 0};
  const speed=()=>0.030+Math.min(0.014,strokes*0.0007);
  const px=m=>6+0.88*(1-Math.min(1,m/DIST))*100;

  const paint=()=>{
    const nz=$('#rwN',el);if(!nz)return;
    nz.style.left=(p*100).toFixed(1)+'%';
    const my=$('#rwMy',el);if(my)my.style.left=px(pd).toFixed(1)+'%';
    const bt=$('#rwBt2',el);if(bt)bt.style.left=px(bd).toFixed(1)+'%';
    const pt=$('#rwPt',el);if(pt)pt.textContent=ar(Math.round(pd));
    const bm=$('#rwBm',el);if(bm)bm.textContent=ar(Math.round(bd));
    const tm=$('#rwT',el);if(tm)tm.textContent=ar(Math.floor(elapsed));
    const pf=$('#rwS',el);if(pf)pf.textContent=ar(perfect);
    const sk=$('#rwK',el);if(sk)sk.textContent=ar(bestStreak);
    const ms=$('#rwM',el);if(ms)ms.textContent=msg||'دوس لما المؤشر يبقى في النص الدهبي';
    const pwb=$('#rwPw',el);
    if(pwb){pwb.style.width=Math.max(0,Math.min(100,pw))+'%';pwb.style.background=pwq===2?'#4caf50':(pwq===1?'#ffd54a':'#ef5350')}
  };

  const finish=(w)=>{
    if(over)return;
    over=true;win=w;clearInterval(timer);
    const secs=Math.max(1,Math.round(elapsed));
    if(w&&(best===0||secs<best)){best=secs;try{localStorage.setItem(KEY,String(secs))}catch(e){}}
    if(w){beep(880,.16,'sine',.1);confetti()}else{buzz(90);beep(180,.2,'square',.07)}
    const hb=$('#rwG',el);if(hb)hb.style.display='none';
    const bar=$('#rwBar',el);if(bar)bar.style.display='none';
    const old=$('#rwCard',el);if(old)old.remove();
    const acc=Math.round((perfect+good)/Math.max(1,strokes)*100);
    const card=document.createElement('div');
    card.id='rwCard';card.className='panel';
    card.style.cssText='padding:14px;text-align:center;width:min(94vw,352px);box-sizing:border-box';
    card.innerHTML='<div style="font-size:20px;font-weight:800">'+(w?'كسبت السباق 🏆':'البوت سبقك')+'</div>'+
      '<div class="muted" style="font-size:13.5px;margin-top:6px">'+(w?('خلصت ١٢٠ متر في '+ar(secs)+' ثانية'):('وصلت '+ar(Math.round(pd))+' متر من ١٢٠'))+'</div>'+
      '<div class="muted" style="font-size:12.5px;margin-top:4px">مثالي '+ar(perfect)+' · تمام '+ar(good)+' · برّه الوقت '+ar(misses)+'</div>'+
      '<div class="muted" style="font-size:12.5px;margin-top:2px">دقة الضربات '+ar(acc)+'٪ · أطول سلسلة مثالية '+ar(bestStreak)+'</div>'+
      '<div class="muted" style="font-size:12.5px;margin-top:2px">'+(w?(best===secs?'ده أحسن وقت ليك':'أحسن وقت: '+ar(best)+' ثانية'):'أحسن وقت: '+ar(best||0)+' ثانية')+'</div>'+
      '<div style="display:flex;gap:8px;margin-top:12px;justify-content:center;flex-wrap:wrap">'+
      '<button class="btn sm" id="rwA" style="font-size:15px">اجدف تاني</button>'+
      '<button class="btn sm alt" id="rwSh" style="font-size:15px">شارك نتيجتك</button></div>';
    el.insertBefore(card,el.firstElementChild);
    $('#rwA',el).onclick=()=>start();
    $('#rwSh',el).onclick=()=>shareResult('rowing',(w?('جدف ١٢٠ متر في '+secs+' ثانية'):('وصلت '+Math.round(pd)+' متر'))+' في «التجديف» على الفحل جيمنج');
    paint();
  };

  const tick=()=>{
    if(over)return;
    p+=dir*speed();
    if(p>=1){p=1;dir=-1}
    if(p<=0){p=0;dir=1}
    if(pw>0)pw=Math.max(0,pw-4);
    elapsed=(Date.now()-t0)/1000;
    botT+=30;
    if(botT>=860){botT=0;bd+=botMul*(2.25+Math.random()*0.55);if(bd>=DIST){bd=DIST;paint();finish(false);return}}
    paint();
  };

  const tap=()=>{
    if(over)return false;
    const j=judge();strokes++;pw=100;pwq=j;
    if(j===2){
      pd+=3.5;perfect++;streak++;if(streak>bestStreak)bestStreak=streak;
      let extra=0;
      if(streak%3===0){extra=BONUS;pd+=BONUS}
      msg='مثالي! '+(streak>1?('متتالي '+ar(streak)):'')+(extra?(' · ضربة مدفوعة ١٫٥ م زيادة'):'');
      beep(700+Math.min(streak,8)*40,.05,'sine',.05);
    }else if(j===1){
      pd+=1.9;good++;streak=0;msg='تمام';beep(520,.05,'sine',.04);
    }else{
      pd+=0.4;streak=0;misses++;msg='برّه الوقت — استنى النص';buzz(30);beep(180,.09,'square',.04);
    }
    if(pd>=DIST){pd=DIST;paint();finish(true);return true}
    paint();
    return j>0;
  };

  const start=()=>{
    p=0;dir=1;pd=0;bd=0;botT=0;over=false;win=false;msg='';streak=0;bestStreak=0;perfect=0;good=0;misses=0;strokes=0;pw=0;pwq=0;
    botMul=0.95+Math.random()*0.11;
    t0=Date.now();elapsed=0;
    let marks='';
    [20,40,60,80].forEach(m=>{marks+='<div style="position:absolute;top:13px;bottom:3px;left:'+px(m).toFixed(1)+'%;width:1px;background:rgba(255,255,255,.18)"></div>'});
    el.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:76vh;padding:4px 0">'+
      '<div class="panel" style="display:flex;gap:10px;font-size:13px;padding:7px 12px;white-space:nowrap">'+
      '<span>مثالي <b class="gold" style="font-size:15px" id="rwS">٠</b></span>'+
      '<span>متتالي <b style="font-size:15px" id="rwK">٠</b></span>'+
      '<span>ثواني <b style="font-size:15px" id="rwT">٠</b></span></div>'+
      '<div id="rwLane" style="position:relative;width:min(94vw,352px);height:68px;border-radius:14px;background:linear-gradient(180deg,rgba(70,130,210,.22),rgba(25,55,110,.30));border:1px solid rgba(255,255,255,.13);overflow:hidden;box-sizing:border-box">'+
      marks+
      '<div class="muted" style="position:absolute;right:6px;top:1px;font-size:10px">البداية</div>'+
      '<div style="position:absolute;left:3px;top:0;font-size:13px">🏁</div>'+
      '<div id="rwMy" style="position:absolute;top:15px;left:94%;transform:translateX(-50%);font-size:19px;transition:left .12s">🚣</div>'+
      '<div id="rwBt2" style="position:absolute;top:41px;left:94%;transform:translateX(-50%);font-size:16px;transition:left .12s">🚤</div></div>'+
      '<div class="muted" style="font-size:12px;text-align:center">انت <b class="gold" id="rwPt">٠</b> / ١٢٠ م · البوت <b id="rwBm">٠</b> م</div>'+
      '<div style="position:relative;width:min(94vw,352px);height:46px;border-radius:14px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.13);overflow:hidden" id="rwBar">'+
      '<div style="position:absolute;left:30%;width:40%;top:0;bottom:0;background:rgba(255,213,74,.13)"></div>'+
      '<div style="position:absolute;left:42.5%;width:15%;top:0;bottom:0;background:rgba(76,175,80,.34)"></div>'+
      '<div id="rwN" style="position:absolute;top:4px;bottom:4px;width:5px;margin-left:-2px;border-radius:3px;background:#fff;box-shadow:0 0 8px rgba(255,255,255,.6);left:0%"></div></div>'+
      '<button class="btn" id="rwG" style="font-size:22px;padding:15px;width:min(88vw,340px);font-weight:800;background:linear-gradient(180deg,#ffd76a,#e8b32e);color:#2a1d00;border:1px solid rgba(0,0,0,.15)">جدف</button>'+
      '<div style="width:min(94vw,352px);height:7px;border-radius:5px;background:rgba(255,255,255,.10);overflow:hidden"><div id="rwPw" style="height:100%;width:0;background:#4caf50;transition:width .08s"></div></div>'+
      '<div class="panel" id="rwM" style="font-size:12.5px;padding:8px;min-height:34px;display:flex;align-items:center;justify-content:center;width:min(94vw,352px);box-sizing:border-box;text-align:center">دوس لما المؤشر يبقى في النص الدهبي</div></div>';
    const g=$('#rwG',el);if(g)g.onclick=()=>tap();
    paint();
    clearInterval(timer);
    timer=setInterval(tick,30);
    return true;
  };

  window.__rwx={
    st:()=>({p,dir,pd:Math.round(pd*10)/10,bd:Math.round(bd*10)/10,over,win,streak,bestStreak,perfect,good,misses,strokes,elapsed:Math.round(elapsed*10)/10,best,speed:speed(),botMul:Math.round(botMul*100)/100,pw:Math.round(pw)}),
    setP:v=>{p=v;paint();return p},
    judge:()=>judge(),
    tap:()=>tap(),
    tick:n=>{for(let i=0;i<(n||1)&&!over;i++)tick();return {pd:Math.round(pd),bd:Math.round(bd),over}},
    pos:()=>{const my=$('#rwMy',el),bt=$('#rwBt2',el);return {my:my?my.style.left:'',bot:bt?bt.style.left:''}},
    stop:()=>{clearInterval(timer);return true},
    card:()=>!!$('#rwCard',el),
    cardText:()=>{const c=$('#rwCard',el);return c?c.textContent:''},
    msg:()=>{const m=$('#rwM',el);return m?m.textContent:''},
    best:()=>best,
    reset:()=>{clearInterval(timer);return start()}
  };

  start();
});
