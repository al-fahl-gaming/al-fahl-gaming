/* ===== طاولة (Backgammon) ضد البوت ===== */
add('tawla','طاولة','🎲','ألعاب ذكاء','طاولة زهر كاملة ضد البوت · إنت الأبيض',el=>{
  const ok=alive();
  const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
  const dieHtml=n=>`<span style="display:inline-grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:2px;width:26px;height:26px;padding:3px;box-sizing:border-box;background:#fff;border-radius:6px;vertical-align:middle;margin:0 2px">${Array.from({length:9},(_,i)=>`<i style="display:block;border-radius:50%;background:${(PIPS[n]||[]).indexOf(i)>=0?'#1a1030':'transparent'}"></i>`).join('')}</span>`;
  const W=336,H=300,BW=24,PW=(W-BW)/12;
  const init=()=>{const p=Array(26).fill(0);p[24]=2;p[13]=5;p[8]=3;p[6]=5;p[1]=-2;p[12]=-5;p[17]=-3;p[19]=-5;return{p,bar:{1:0,'-1':0},off:{1:0,'-1':0}}};
  const clone=s=>({p:[...s.p],bar:{...s.bar},off:{...s.off}});
  const allHome=(s,c)=>{if(s.bar[c])return false;for(let i=1;i<=24;i++)if(s.p[i]*c>0){if(c===1&&i>6)return false;if(c===-1&&i<19)return false}return true};
  // moves for side c with die d: {from:'bar'|point, to:point|'off'}
  const movesFor=(s,c,d)=>{const out=[];
    if(s.bar[c]>0){const e=c===1?25-d:d;if(s.p[e]*c>=-1)out.push({from:'bar',to:e});return out}
    const home=allHome(s,c);
    for(let i=1;i<=24;i++){if(s.p[i]*c<=0)continue;const t=i-c*d;
      if(t>=1&&t<=24){if(s.p[t]*c>=-1)out.push({from:i,to:t})}
      else if(home){const exact=(c===1&&t===0)||(c===-1&&t===25);let farther=false;for(let j=1;j<=24;j++)if(s.p[j]*c>0){if(c===1&&j>i)farther=true;if(c===-1&&j<i)farther=true}
        if(exact||!farther)out.push({from:i,to:'off'})}}
    return out};
  const apply=(s,c,m)=>{if(m.from==='bar')s.bar[c]--;else s.p[m.from]-=c;if(m.to==='off'){s.off[c]++;return false}let hit=false;if(s.p[m.to]*c===-1){s.p[m.to]=0;s.bar[-c]++;hit=true}s.p[m.to]+=c;return hit};
  // Enforce the longest legal sequence; if only one die can be used,
  // the larger die is compulsory when both are otherwise playable.
  const legal=(s,c,ds)=>{
    const memo=new Map();
    const depth=(b,rest)=>{
      if(!rest.length)return 0;
      const key=b.p.join(',')+'|'+b.bar[c]+'|'+rest.join(',');
      if(memo.has(key))return memo.get(key);
      let max=0;
      for(const d of new Set(rest)){
        const next=[...rest];next.splice(next.indexOf(d),1);
        for(const m of movesFor(b,c,d)){
          const t=clone(b);apply(t,c,m);max=Math.max(max,1+depth(t,next));
          if(max===rest.length){memo.set(key,max);return max}
        }
      }
      memo.set(key,max);return max;
    };
    let best=0,out=[];
    for(const d of new Set(ds)){
      const rest=[...ds];rest.splice(rest.indexOf(d),1);
      for(const m of movesFor(s,c,d)){
        const t=clone(s);apply(t,c,m);const n=1+depth(t,rest);
        if(n>best){best=n;out=[]}if(n===best)out.push({...m,d});
      }
    }
    if(best===1&&out.length){const high=Math.max(...out.map(m=>m.d));return out.filter(m=>m.d===high)}
    return out;
  };
  let pending=null,serial=0;
  const cancel=()=>{if(pending!==null){clearTimeout(pending);pending=null}};
  const defer=(ms,fn)=>{cancel();const round=serial;pending=setTimeout(()=>{pending=null;if(ok()&&round===serial)fn()},ms)};
  onLeave(()=>{serial++;cancel();delete window.__tw});
  const pip=(s,c)=>{let t=0;for(let i=1;i<=24;i++)if(s.p[i]*c>0)t+=Math.abs(s.p[i])*(c===1?i:25-i);t+=s.bar[c]*25;return t};
  const evalS=(s)=>{// from bot (-1) perspective: higher better
    let v=(pip(s,1)-pip(s,-1))*1+s.off[-1]*20-s.off[1]*20+s.bar[1]*14-s.bar[-1]*14;for(let i=1;i<=24;i++){if(s.p[i]===-1)v-=4;if(s.p[i]===1)v+=3;if(s.p[i]<=-2)v+=2.5;if(s.p[i]>=2)v-=2}return v};
  const start=()=>{
    serial++;cancel();
    let s=init(),turn=1,dice=[],phase='roll',sel=null,msg='ارمي النرد',over='',undoStack=[],choices=[],rounds=0;
    let best=Number(store.get('twbest',0))||0,justBest=false;
    const refresh=()=>{choices=legal(s,turn,dice)};
    const canvas=()=>$('#cv');
    const px=i=>{// center x of point i, top?
      let col;if(i>=13){col=i-13;if(col>=6)col+=0}else{col=12-i}
      return (col<6?col*PW:col*PW+BW)+PW/2};
    const isTop=i=>i>=13;
    const targets=()=>turn===1&&phase==='move'&&sel!==null?choices.filter(m=>m.from===sel):[];
    const draw=()=>{const cv=canvas();if(!cv)return;const g=cv.getContext('2d');g.clearRect(0,0,W,H);g.fillStyle='#5d4037';g.fillRect(0,0,W,H);g.fillStyle='#3e2723';g.fillRect(6*PW,0,BW,H);
      const tg=targets();
      for(let i=1;i<=24;i++){const top=isTop(i),x=px(i)-PW/2;g.fillStyle=(i%2)?'#d7b98a':'#8d6e63';g.beginPath();if(top){g.moveTo(x,0);g.lineTo(x+PW,0);g.lineTo(x+PW/2,120)}else{g.moveTo(x,H);g.lineTo(x+PW,H);g.lineTo(x+PW/2,H-120)}g.fill();
        if(tg.some(m=>m.to===i)||sel===i){g.fillStyle=sel===i?'#ffd54a99':'#66bb6a99';g.beginPath();if(top){g.moveTo(x,0);g.lineTo(x+PW,0);g.lineTo(x+PW/2,120)}else{g.moveTo(x,H);g.lineTo(x+PW,H);g.lineTo(x+PW/2,H-120)}g.fill()}
        const n=Math.abs(s.p[i]);for(let k=0;k<Math.min(n,6);k++){const y=top?12+k*22:H-12-k*22;g.fillStyle=s.p[i]>0?'#fafafa':'#212121';g.strokeStyle='#888';g.beginPath();g.arc(px(i),y,10,0,7);g.fill();g.stroke()}
        if(n>6){g.fillStyle='#f00';g.font='bold 11px sans-serif';g.textAlign='center';g.fillText('+'+(n-6),px(i),top?150:H-142)}}
      // bar
      for(const c of[1,-1]){for(let k=0;k<s.bar[c];k++){g.fillStyle=c>0?'#fafafa':'#212121';g.strokeStyle='#888';g.beginPath();g.arc(6*PW+BW/2,c>0?H/2+14+k*14:H/2-14-k*14,9,0,7);g.fill();g.stroke()}}
      if(sel==='bar'){g.strokeStyle='#ffd54a';g.lineWidth=3;g.strokeRect(6*PW+1,H/2,BW-2,H/2)}
      $('#twStatus').hidden=!!over;el.querySelector('#ms').textContent=msg;el.querySelector('#di').innerHTML=dice.length?dice.map(dieHtml).join(''):'';el.querySelector('#of').textContent=`إنت خرّجت ${s.off[1]} من 15 · البوت ${s.off[-1]} من 15`;
      $('#twBest').textContent=best?`أسرع فوز: ${best} دور`:'لسه مفيش فوز';
      $('#rl').disabled=turn!==1||phase!=='roll'||!!over;
      const offBtn=el.querySelector('#bo');offBtn.style.display=tg.some(m=>m.to==='off')?'':'none';
      const un=el.querySelector('#un');if(un)un.disabled=!(undoStack.length&&turn===1&&phase==='move'&&!over)};
    const scoreLine=()=>`خرّجت ${s.off[1]} قطعة والبوت خرّج ${s.off[-1]} · لعبت ${rounds} دور`;
    const checkWin=()=>{
      if(s.off[1]!==15&&s.off[-1]!==15)return false;
      if(over)return true;
      const win=s.off[1]===15;
      over=win?'كسبت الطاولة!':'البوت كسب الجولة';phase='end';dice=[];choices=[];sel=null;cancel();
      if(win&&rounds>0&&(!best||rounds<best)){best=rounds;justBest=true;store.set('twbest',rounds)}
      $('#twResult').hidden=false;$('#twTitle').textContent=over;$('#twScore').textContent=scoreLine();
      $('#twRecord').textContent=justBest?`رقم جديد: كسبت في ${best} دور`:(best?`أسرع فوز ليك: ${best} دور`:'لسه مفيش فوز مسجل');
      return true;
    };
    const endTurn=()=>{dice=[];choices=[];sel=null;undoStack=[];if(checkWin()){draw();return}turn=-turn;phase='roll';if(turn===1){msg='ارمي النرد';draw()}else{msg='البوت بيرمي...';draw();defer(600,botRoll)}};
    const rollDice=()=>{const a=1+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*6);return a===b?[a,a,a,a]:[a,b]};
    const roll=()=>{if(turn!==1||phase!=='roll'||over)return;undoStack=[];dice=rollDice();rounds++;refresh();beep(400,.06);phase=choices.length?'move':'pass';sel=null;if(!choices.length){msg='مفيش حركة متاحة';draw();defer(900,endTurn);return}msg=s.bar[1]?'رجّع قطعتك من النص الأول':'اختار قطعة تتحرك';draw()};
    const botRoll=()=>{if(over)return;dice=rollDice();refresh();beep(400,.06);draw();defer(500,botPlay)};
    const botPlay=()=>{if(over)return;if(!choices.length){endTurn();return}
      let move=null,bv=-1e9;for(const m of choices){const t=clone(s);const hit=apply(t,-1,m);let v=evalS(t)+(hit?12:0)+(m.to==='off'?15:0)+Math.random()*2;if(v>bv){bv=v;move=m}}
      apply(s,-1,move);dice.splice(dice.indexOf(move.d),1);refresh();beep(300,.05);msg='البوت لعب';if(checkWin()){draw();return}draw();defer(550,botPlay)};
    const move=m=>{if(turn!==1||phase!=='move'||over||!choices.some(t=>t.from===m.from&&t.to===m.to&&t.d===m.d))return;
      undoStack.push({s:clone(s),dice:[...dice]});const hit=apply(s,1,m);dice.splice(dice.indexOf(m.d),1);beep(hit?200:500,.06);sel=null;refresh();
      if(checkWin()){draw();return}if(!choices.length){endTurn();return}msg='كمّل حركاتك';draw()};
    const tapPoint=i=>{if(turn!==1||phase!=='move'||over)return;const tg=targets().find(m=>m.to===i);if(tg){move(tg);return}
      if(s.bar[1]>0){sel='bar';}else if(choices.some(m=>m.from===i))sel=i;else sel=null;msg=sel===null?'اختار قطعة':targets().some(m=>m.to==='off')?'خرّجها أو حرّكها':'دوس على مثلث أخضر';draw()};
    el.innerHTML=`<style>#rl:disabled,#un:disabled{opacity:.52;cursor:default;box-shadow:none}</style><div id="twResult" class="panel" hidden style="text-align:center;margin-bottom:10px"><div id="twTitle" style="font-weight:800;font-size:19px;color:#ffd44f"></div><p id="twScore"></p><p class="muted" id="twRecord"></p><div style="display:flex;gap:8px"><button id="twReplay" class="btn" style="flex:1">جولة جديدة</button><button id="twShare" class="btn alt" style="flex:1">شارك نتيجتك</button></div></div><div id="twStatus" class="panel" style="text-align:center"><span id="ms"></span> <span class="big" id="di" style="display:inline-block;white-space:nowrap;line-height:1.3"></span></div><div class="row"><canvas id="cv" width="${W}" height="${H}" style="max-width:100%;border-radius:8px"></canvas></div><div class="muted" id="of" style="text-align:center"></div><div class="muted" id="twBest" style="text-align:center"></div><div class="row" style="justify-content:center;gap:8px;margin-top:6px"><button class="btn" id="rl">ارمي النرد</button><button class="btn alt" id="bo" style="display:none">خرّج القطعة</button><button class="btn sm alt" id="un" disabled>تراجع</button><button class="btn sm" id="nw">من الأول</button></div>`;
    const cv=canvas();listen(cv,'click',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;if(x>6*PW&&x<6*PW+BW){if(s.bar[1]>0&&turn===1&&phase==='move'){sel='bar';draw()}return}
      const col=x<6*PW?Math.floor(x/PW):6+Math.floor((x-6*PW-BW)/PW);const top=y<H/2;const i=top?13+col:12-col;tapPoint(i)});
    listen($('#un'),'click',()=>{if(!undoStack.length||turn!==1||over)return;const u=undoStack.pop();s=u.s;dice=u.dice;sel=null;phase='move';refresh();msg='رجّعت الحركة';draw()});
    listen($('#rl'),'click',roll);listen($('#nw'),'click',start);listen($('#bo'),'click',()=>{const t=targets().find(m=>m.to==='off');if(t)move(t)});
    listen($('#twReplay'),'click',start);listen($('#twShare'),'click',()=>shareResult('tawla',over+' · '+scoreLine()));
    window.__tw=()=>({s:clone(s),turn,phase,rounds,over,dice:[...dice],choices:choices.map(m=>({...m})),legal,px,setup:(board,side,ds,n=0)=>{cancel();s=clone(board);turn=side;dice=[...ds];rounds=n;phase='move';refresh();draw();},botPlay});
    draw();
  };
  start();
});
