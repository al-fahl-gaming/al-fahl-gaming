/* ===== الدومينو ===== */
add('dominoes','الدومينو','🎲','ألعاب ذكاء','لعبة دومينو كاملة ضد الكمبيوتر: ٧ طوبات في إيدك، وحط الطوبة اللي على طرفها رقم زي طرف السلسلة. اللي يخلص طوبه الأول يكسب',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const plJ=n=>n===0?'ولا جولة':n===1?'جولة واحدة':n===2?'جولتين':(n<=10?ar(n)+' جولات':ar(n)+' جولة');
  const P={0:[],1:[[50,50]],2:[[30,30],[70,70]],3:[[30,30],[50,50],[70,70]],4:[[30,30],[70,30],[30,70],[70,70]],5:[[30,30],[70,30],[50,50],[30,70],[70,70]],6:[[30,30],[70,30],[30,50],[70,50],[30,70],[70,70]]};
  let hand=[],ai=[],board=[],boney=[],turn='you',over=false,winner='',msg='',busy=false,passes=0,cardShown=false,cardInfo=null;
  let wins=0,losses=0;
  try{wins=+(localStorage.getItem('fg_dom_wins')||0)||0;losses=+(localStorage.getItem('fg_dom_losses')||0)||0}catch(e){}

  const dots=(v,d)=>P[v].map(p=>'<i style="position:absolute;left:'+p[0]+'%;top:'+p[1]+'%;width:'+d+'px;height:'+d+'px;border-radius:50%;background:#141029;transform:translate(-50%,-50%);display:block"></i>').join('');

  const hTile=(a,b)=>'<div style="flex:0 0 auto;width:52px;height:28px;border-radius:6px;background:#f4eddc;display:flex;position:relative;box-shadow:0 1px 3px rgba(0,0,0,.4)">'+
    '<div style="position:relative;width:50%;height:100%">'+dots(a,5)+'</div>'+
    '<div style="width:1px;height:80%;background:rgba(20,16,41,.35);align-self:center"></div>'+
    '<div style="position:relative;width:50%;height:100%">'+dots(b,5)+'</div></div>';

  const vTile=(a,b,i,ok)=>'<button data-h="'+i+'" style="flex:0 0 auto;width:34px;height:60px;border-radius:7px;padding:0;border:'+(ok?'2px solid #ffd54a':'2px solid rgba(255,255,255,.15)')+';background:#f4eddc;display:flex;flex-direction:column;position:relative;opacity:'+(ok?'1':'.55')+'">'+
    '<div style="position:relative;width:100%;height:50%">'+dots(a,5)+'</div>'+
    '<div style="height:1px;width:80%;background:rgba(20,16,41,.35);align-self:center"></div>'+
    '<div style="position:relative;width:100%;height:50%">'+dots(b,5)+'</div></button>';

  const leftEnd=()=>board.length?board[0].l:-1;
  const rightEnd=()=>board.length?board[board.length-1].r:-1;

  const playable=(t)=>board.length===0||t.a===leftEnd()||t.b===leftEnd()||t.a===rightEnd()||t.b===rightEnd();

  const place=(t)=>{
    if(board.length===0){board.push({l:t.a,r:t.b});return}
    if(t.b===leftEnd()){board.unshift({l:t.a,r:t.b});return}
    if(t.a===leftEnd()){board.unshift({l:t.b,r:t.a});return}
    if(t.a===rightEnd()){board.push({l:t.a,r:t.b});return}
    board.push({l:t.b,r:t.a});
  };

  const pipTotal=h=>h.reduce((s,t)=>s+t.a+t.b,0);

  const paint=()=>{
    const bd=$('#dmB');
    if(bd){bd.innerHTML=board.map(t=>hTile(t.l,t.r)).join('<div style="flex:0 0 auto;width:2px"></div>');bd.scrollLeft=bd.scrollWidth}
    const hd=$('#dmH');
    if(hd)hd.innerHTML=hand.map((t,i)=>vTile(t.a,t.b,i,!over&&turn==='you'&&playable(t))).join('');
    const hc=$('#dmH2');
    if(hc)hc.textContent=ar(hand.length);
    const ac=$('#dmA');
    if(ac)ac.textContent=ar(ai.length);
    const bc=$('#dmC');
    if(bc)bc.textContent=ar(boney.length);
    const lf=$('#dmL');
    if(lf)lf.textContent=board.length?ar(leftEnd()):'—';
    const rt=$('#dmR');
    if(rt)rt.textContent=board.length?ar(rightEnd()):'—';
    const st=$('#dmS');
    if(st)st.textContent=over?winner:(turn==='you'?'دورك':'دور الخصم');
    const mg=$('#dmM');
    if(mg)mg.textContent=msg||'حط طوبة على طرف السلسلة';
    const wl=$('#dmW');
    if(wl)wl.textContent=ar(wins)+' - '+ar(losses);
  };

  const finish=(who,why)=>{
    over=true;winner=who==='you'?'كسبت!':'خسرت';
    if(who==='you'){wins++;try{localStorage.setItem('fg_dom_wins',String(wins))}catch(e){}}
    else{losses++;try{localStorage.setItem('fg_dom_losses',String(losses))}catch(e){}}
    msg=why||'';
    beep(who==='you'?820:220,.16,'sine',.06);
    paint();
    const box=$('#dmEnd');if(box)box.innerHTML='';
    showCard(who==='you');
  };
  const showCard=won=>{
    if(cardShown)return;
    cardShown=true;
    const old=$('#dmCard',el);if(old)old.remove();
    const line='كسبت '+plJ(wins)+' وخسرت '+plJ(losses);
    cardInfo={t:won?'كسبت الجولة!':'خسرت الجولة',l:msg||(won?'خلّصت طوبك كله':'الخصم خلّص طوبه'),r:line,s:line};
    const d=document.createElement('div');
    d.id='dmCard';d.className='panel';
    d.style.cssText='margin:0 0 8px;text-align:center;padding:10px 8px';
    d.innerHTML='<div class="gold" style="font-size:17px;font-weight:700">'+cardInfo.t+'</div>'
      +'<div style="font-size:14px;margin-top:4px">'+cardInfo.l+'</div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+cardInfo.r+'</div>'
      +'<div style="display:flex;gap:8px;margin-top:9px">'
      +'<button class="btn" id="dmNw" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">جولة جديدة</button>'
      +'<button class="btn alt" id="dmSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">شارك نتيجتك</button>'
      +'</div>';
    el.insertBefore(d,el.firstChild);
    const nw=$('#dmNw',el);if(nw)nw.onclick=()=>{newRound()};
    const sh=$('#dmSh',el);if(sh)sh.onclick=()=>shareResult('dominoes','الدومينو · '+cardInfo.s);
  };

  const yourTurn=()=>{
    if(over)return;
    if(hand.some(playable)){turn='you';paint();return}
    let drew=0;
    while(boney.length&&!hand.some(playable)){hand.push(boney.pop());drew++}
    if(hand.some(playable)){
      msg='سحبنا لك '+(drew?ar(drew)+' طوبة':'طوبة')+' من السحب';
      turn='you';paint();return;
    }
    msg='مش قادر تلعب — الدور للخصم';
    passes++;
    if(passes>=2){finish(pipTotal(hand)<=pipTotal(ai)?'you':'ai','مقفولة — مجموع النقط: انت '+ar(pipTotal(hand))+' والخصم '+ar(pipTotal(ai)));return}
    paint();
    aiTurn();
  };

  const aiTurn=()=>{
    if(over)return;
    turn='ai';
    paint();
    let t=null;
    for(const x of ai)if(playable(x)){if(!t||x.a+x.b>t.a+t.b)t=x}
    if(!t){
      let drew=0;
      while(boney.length&&!t){
        const d=boney.pop();ai.push(d);drew++;
        if(playable(d))t=d;
      }
      if(!t){
        msg='الخصم مش قادر يلعب'+(drew?' (سحب '+ar(drew)+')':'');
        passes++;
        if(passes>=2){finish(pipTotal(hand)<=pipTotal(ai)?'you':'ai','مقفولة — مجموع النقط: انت '+ar(pipTotal(hand))+' والخصم '+ar(pipTotal(ai)));return}
        yourTurn();return;
      }
    }
    passes=0;
    ai.splice(ai.indexOf(t),1);
    place(t);
    beep(420,.05,'square',.04);
    if(!ai.length){finish('ai','الخصم خلّص طوبه');return}
    yourTurn();
  };

  const play=i=>{
    if(over||turn!=='you')return false;
    const t=hand[i];
    if(!t||!playable(t))return false;
    hand.splice(i,1);
    place(t);
    passes=0;
    beep(620,.05,'sine',.05);
    msg='';
    if(!hand.length){paint();finish('you','خلّصت طوبك كله');return true}
    turn='ai';paint();
    setTimeout(()=>{if(!over)aiTurn()},380);
    return true;
  };

  const newRound=()=>{
    const deck=[];
    for(let a=0;a<=6;a++)for(let b=a;b<=6;b++)deck.push({a,b});
    for(let i=deck.length-1;i>0;i--){const j=rand(i+1);const t=deck[i];deck[i]=deck[j];deck[j]=t}
    hand=deck.splice(0,7);ai=deck.splice(0,7);boney=deck;
    board=[];over=false;winner='';turn='you';msg='';busy=false;passes=0;cardShown=false;const cd=$('#dmCard',el);if(cd)cd.remove();
    paint();
    const box=$('#dmEnd');if(box)box.innerHTML='';
    yourTurn();
    return true;
  };

  const start=()=>{
    el.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;gap:9px;padding:4px 0">'+
      '<div class="panel" style="display:flex;gap:10px;font-size:12.5px;padding:7px 11px;white-space:nowrap">'+
      '<span>طوبي <b class="gold" style="font-size:14px" id="dmH2">٧</b></span>'+
      '<span>الخصم <b style="font-size:14px" id="dmA">٧</b></span>'+
      '<span>سحب <b style="font-size:14px" id="dmC">١٤</b></span>'+
      '<span>فوز-خسارة <b style="font-size:14px" id="dmW">٠ - ٠</b></span></div>'+
      '<div style="width:min(94vw,352px);display:flex;justify-content:space-between;font-size:12px;color:rgba(255,255,255,.6);padding:0 4px">'+
      '<span>شمال <b class="gold" id="dmL">—</b></span><span><b id="dmS" style="color:#fff">دورك</b></span><span>يمين <b class="gold" id="dmR">—</b></span></div>'+
      '<div id="dmB" style="width:min(94vw,352px);min-height:34px;display:flex;align-items:center;gap:0;overflow-x:auto;background:radial-gradient(circle at 50% 40%,#2a2350,#171331);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:4px 6px;box-sizing:border-box"></div>'+
      '<div id="dmH" style="width:min(94vw,352px);display:flex;gap:5px;flex-wrap:wrap;justify-content:center;min-height:62px"></div>'+
      '<div class="panel" id="dmM" style="font-size:12.5px;padding:8px;min-height:32px;display:flex;align-items:center;justify-content:center;width:min(94vw,352px);box-sizing:border-box;text-align:center">حط طوبة على طرف السلسلة</div>'+
      '<div id="dmEnd" style="width:min(94vw,352px)"></div></div>';
    const hd=$('#dmH');
    hd.addEventListener('pointerdown',e=>{
      const b=e.target.closest('[data-h]');
      if(!b)return;
      e.preventDefault();
      const i=+b.getAttribute('data-h');
      if(!play(i)){msg='الطوبة دي مش على طرف السلسلة';paint();buzz(40)}
    });
    newRound();
    return true;
  };

  el.__dm={
    st:()=>({hand:hand.map(t=>[t.a,t.b]),ai:ai.length,boney:boney.length,board:board.length,left:leftEnd(),right:rightEnd(),turn,over,winner,msg,wins,losses}),
    card:()=>cardShown?((document.getElementById('dmCard')||{}).textContent||''):'',
    play:i=>play(i),
    aiTurn:()=>{aiTurn();return true},
    force:h=>{hand=h.map(x=>({a:x[0],b:x[1]}));paint();return hand.length},
    reset:()=>{newRound();return true}
  };
  window.__dm=el.__dm;

  start();
});
