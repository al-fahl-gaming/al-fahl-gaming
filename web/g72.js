/* ===== لعبة الخنزير (نرد) ===== */
add('pig','نرد المخاطرة','🐷','ألعاب حظ','اجمع ١٠٠ نقطة قبل الكمبيوتر، بثلاث مستويات صعوبة وعدّاد نتايج',el=>{
  const GOAL=100;
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
  const face=n=>{const on=PIPS[n]||[];return`<div style="display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:4px;width:76px;height:76px;padding:8px;box-sizing:border-box;background:#fff;border-radius:14px;box-shadow:0 4px 12px #0007">${Array.from({length:9},(_,i)=>`<i style="display:block;border-radius:50%;background:${on.indexOf(i)>=0?'#1a1030':'transparent'}"></i>`).join('')}</div>`};
  const DIFFS=[['easy','سهل'],['normal','عادي'],['hard','صعب']];
  const wantOf=(d,me_,bot_,pts)=>{const myPts=bot_+pts;if(myPts>=GOAL)return pts;
    if(d==='easy')return 12;
    if(d==='normal')return me_>=bot_+25?27:(me_>bot_?21:18);
    const gap=me_-myPts;let t=gap>=25?17:(gap>=10?20:(gap>=-10?24:27));
    if(GOAL-myPts<=12)t=Math.max(t,30);
    return t};
  let GEN=0;
  const start=()=>{const my=++GEN;const L=(ms,fn)=>later(ms,()=>{if(my===GEN&&!frozen)fn()});let me=0,bot=0,turn=0,turnPts=0,die=0,busy=false,msg='',over=false,rolls=0,hist=[];
    let maxTurn=0,frozen=false;
    let diff='normal';try{const d=store.get('pigdiff','');if(d==='easy'||d==='normal'||d==='hard')diff=d}catch(e){}
    let best=store.get('pigbest',0);
    const stats=()=>{try{const o=store.get('pigstats',null);if(o&&typeof o==='object'&&typeof o.w==='number'&&typeof o.l==='number')return o}catch(e){}return{w:0,l:0}};
    const saveStats=o=>{try{store.set('pigstats',o)}catch(e){}};
    const want=()=>wantOf(diff,me,bot,turnPts);
    const cardHtml=()=>{const win=me>=GOAL;const rec=win&&rolls>0&&best&&rolls===best;
      return `<div class="panel" id="pgEnd" style="text-align:center;margin:0 auto 8px;max-width:360px;padding:14px">
      <div style="font-size:19px;font-weight:800">${win?'كسبت!':'الكمبيوتر كسب'}</div>
      <div class="muted" style="font-size:13px;margin-top:5px">نقاطك ${ar(me)} · الكمبيوتر ${ar(bot)}</div>
      <div class="muted" style="font-size:13px;margin-top:2px">رمياتك ${ar(rolls)} · أطول دور ${ar(maxTurn)}</div>
      <div class="muted" style="font-size:13px;margin-top:2px">${rec?'🏆 أسرع فوز':(best?('أسرع فوز: '+ar(best)+' رمية'):'لسه مفيش رقم')}</div>
      <button class="btn" id="nw" style="margin-top:10px;font-size:15px;padding:10px;max-width:200px">العب تاني</button>
      <button class="btn alt" id="pgSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:200px">شارك نتيجتك</button></div>`};
    const draw=()=>{const S=stats();
      el.innerHTML=`${over?cardHtml():''}<div class="panel row" style="justify-content:space-around"><span>إنت <b class="gold big" id="pgMe">${ar(me)}</b></span><span>الكمبيوتر <b class="gold big" id="pgBot">${ar(bot)}</b></span><span>الأفضل <b class="gold big" id="pgBest">${best?ar(best):'لسه'}</b></span></div>
    <p class="muted" style="text-align:center;margin:0 0 4px" id="pgSt">كسبت ${ar(S.w)} · خسرت ${ar(S.l)}</p>
    <div class="row" style="margin:0 0 6px">${DIFFS.map(([k,t])=>`<button class="btn sm" data-d="${k}" style="margin:2px;color:#fff;background:${diff===k?'#5e35b1':'#241640'};box-shadow:${diff===k?'inset 0 0 0 2px #b39ddb':'0 3px 0 #12082a'}">${t}</button>`).join('')}</div>
    <div class="panel" style="text-align:center"><div style="display:flex;justify-content:center;min-height:84px;align-items:center">${die?face(die):'<div style="width:76px;height:76px;border:2px dashed #6b5b95;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:30px;color:#8d7fbf">؟</div>'}</div><div>نقط الدور: <b class="gold big" id="pgPts">${ar(turnPts)}</b></div><div class="muted">${msg||(turn===0?'دورك':'دور الكمبيوتر')}</div>
    <div class="row" style="margin-top:6px;gap:4px">${hist.map(v=>`<span style="min-width:20px;padding:2px 5px;border-radius:6px;background:${v===1?'#5b2333':'#241640'};color:${v===1?'#ff8a80':'#cbb8ff'};font-size:12px;font-weight:700">${ar(v)}</span>`).join('')}</div>
    ${hist.length?'<div class="muted" style="font-size:12px">آخر الرميات</div>':''}</div>
    ${over?'':`<div class="row" style="justify-content:center;gap:8px"><button class="btn" id="rl" ${turn||busy?'disabled':''}>ارمي</button><button class="btn" id="hd" style="color:#fff;background:linear-gradient(90deg,#8e6ad8,#5e35b1);box-shadow:0 5px 0 #2c1a5e,0 8px 16px #0006;opacity:${turn||busy||!turnPts?'0.45':'1'}" ${turn||busy||!turnPts?'disabled':''}>احتفظ بالنقط</button></div>`}
    ${(!over&&turn===0&&turnPts>0)?`<p class="muted" style="text-align:center;font-size:12.5px">على المحك ${ar(turnPts)} نقطة · لو طلع ١ هتضيع كلها</p>`:''}
    <p class="muted" style="text-align:center">ارمي النرد وكمّل تجمع نقط الدور. لو طلع ١ بتخسر نقط الدور ويتحول الدور. اضغط احتفظ عشان تأمّن نقطك.</p>`;
      $$('[data-d]',el).forEach(x=>listen(x,'click',()=>{diff=x.dataset.d;try{store.set('pigdiff',diff)}catch(e){}beep(620,.03);draw()}));
      const r=$('#rl');if(r)listen(r,'click',()=>roll());const h=$('#hd');if(h)listen(h,'click',()=>hold());const n=$('#nw');if(n)listen(n,'click',start);
      const sb=$('#pgSh');if(sb)listen(sb,'click',()=>{try{shareResult('pig',(me>=GOAL?'كسبت':'خسرت')+' في «نرد المخاطرة» — '+ar(rolls)+' رمية')}catch(e){}})};
    const cardEl=()=>el.querySelector('#pgEnd');
    const next=()=>{turnPts=0;turn=1-turn;busy=false;if(turn===1){msg='الكمبيوتر بيلعب...';draw();L(700,botPlay)}else{msg='دورك';draw()}};
    const end=who=>{over=true;const S=stats();
      if(who===0){S.w++;msg=rolls?('كسبت! في '+ar(rolls)+' رمية'):'كسبت!';if(rolls>0&&(!best||rolls<best)){best=rolls;store.set('pigbest',rolls)}}else{S.l++;msg='الكمبيوتر كسب'}
      saveStats(S);beep(who===0?900:200,.3);draw()};
    const roll=()=>{if(over||busy)return;if(turn===0)rolls++;die=1+Math.floor(Math.random()*6);beep(300+die*60,.05);
      hist.push(die);if(hist.length>6)hist.shift();
      if(die===1){msg=turn===0?'طلع ١! خسرت نقط الدور':'الكمبيوتر طلعله ١!';turnPts=0;busy=true;draw();L(1100,next)}
      else{turnPts+=die;msg='';draw()}};
    const hold=()=>{if(over||busy||!turnPts)return;
      if(turn===0){if(turnPts>maxTurn)maxTurn=turnPts;me+=turnPts}else bot+=turnPts;const w=turn===0?me:bot;msg=turn===0?('أمّنت '+ar(turnPts)):('الكمبيوتر أمّن '+ar(turnPts));const t=turn;turnPts=0;if(w>=GOAL){end(t);return}busy=true;draw();L(900,()=>{turn=1-t;busy=false;turnPts=0;if(turn===1){msg='الكمبيوتر بيلعب...';draw();L(600,botPlay)}else{msg='دورك';draw()}})};
    const botPlay=()=>{if(over||turn!==1)return;
      if(turnPts>0&&(bot+turnPts>=GOAL||turnPts>=want())){hold();return}
      roll();if(!over&&turn===1&&!busy)L(750,botPlay)};
    window.__pig=()=>({me:()=>me,bot:()=>bot,turn:()=>turn,roll,hold,over:()=>over,pts:()=>turnPts,die:()=>die,rolls:()=>rolls,best:()=>store.get('pigbest',0),
      diff:()=>diff,stats:()=>stats(),hist:()=>hist.slice(),want:()=>want(),wantAt:(d,a,b,p)=>wantOf(d,a,b,p),
      set:(a,b)=>{if(typeof a==='number')me=a;if(typeof b==='number')bot=b;draw()},
      force:(a,b,p,r)=>{me=a;bot=b;turnPts=p||0;turn=0;busy=false;over=false;msg='';rolls=r||0;maxTurn=0;draw()},
      faces:()=>document.querySelectorAll('#stage i').length,
      maxTurn:()=>maxTurn,frozen:()=>frozen,
      setDie:v=>{die=v||0;draw();return die},setHist:a=>{hist=(a||[]).slice(0,6);draw();return hist.length},
      hudMe:()=>($('#pgMe',el)||{}).textContent,hudBot:()=>($('#pgBot',el)||{}).textContent,
      hudBest:()=>($('#pgBest',el)||{}).textContent,hudPts:()=>($('#pgPts',el)||{}).textContent,
      hudSt:()=>($('#pgSt',el)||{}).textContent,
      cardText:()=>{const c=cardEl();return c?c.textContent:''},
      cardFirst:()=>{const c=cardEl();return !!(c&&el.firstElementChild===c)},
      hasShare:()=>!!$('#pgSh',el),
      share:()=>{const b=$('#pgSh',el);if(!b)return false;b.click();return true},
      finish:who=>{if(!over)end(who?1:0);return true},
      restart:()=>{start();return true},
      freeze:v=>{frozen=(v===undefined?true:!!v);return frozen}});
    draw()};
  start();
});
