/* ===== لعبة المزاد ===== */
add('auction','المزاد','🔨','ألعاب ذكاء','مزاد على 8 أغراض، وانت بتزايد ضد بوتين. كل غرض ليه قيمة تقديرية، واللي يزايد أعلى في الآخر بيدفع اللي زايده وياخد الغرض — بس لو دفعت أكتر من قيمته الحقيقية بتخسر من فلوسك',el=>{
  const ITEMS=[['⌚','ساعة قديمة'],['💍','خاتم'],['🖼️','لوحة'],['☕','طقم شاي'],['📷','كاميرا'],['🎸','جيتار'],['🪔','فانوس'],['🗿','تمثال']];
  const N=8,STEP=50,START=50,ORDER=['p','b0','b1'];
  let idx=0,money=1000,profit=0,cur=START,leader=null,phase='bid',log=[],passed={},item=null,bots=[],botMoney=[900,900],ti=0,lastRes='',won=0;
  let best=store.get('aucbest',0)||0,prevBest=best,rec=false;

  el.innerHTML=`<div id="auEnd" style="display:none"></div>
  <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">فلوسك <b class="gold" id="auM" style="font-size:18px">1000</b></span>
    <span style="white-space:nowrap">صافي الربح <b id="auP" style="font-size:18px">0</b></span>
    <span style="white-space:nowrap">الغرض <b id="auI" style="font-size:18px">1 من 8</b></span></div>
  <div class="panel" style="text-align:center;padding:12px 8px" id="auCard"></div>
  <div class="panel" style="text-align:center;padding:10px 8px" id="auBid"></div>
  <div class="row" id="auBtns" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:400px;margin:0 auto">
    <button class="btn" id="auR" style="font-size:17px;padding:12px">زايد 50</button>
    <button class="btn alt" id="auS" style="font-size:17px;padding:12px">اسكت</button></div>
  <div class="row" style="max-width:400px;margin:8px auto 0;display:none" id="auNextWrap"><button class="btn alt" id="auNext" style="width:100%;font-size:17px;padding:12px">الغرض اللي بعده</button></div>
  <div class="panel" id="auLog" style="font-size:13px;margin-top:8px;line-height:1.7;min-height:60px"></div>
  <div class="panel" id="auFoot" style="text-align:center;font-size:12px;margin-top:6px;opacity:.8">أحسن صافي ربح: <b id="auB">—</b></div>`;
  const nm=w=>w==='p'?'انت':(w==='b0'?'بوت 1':'بوت 2');
  const active=w=>!passed[w];
  const activeCount=()=>ORDER.filter(active).length;
  const r10=v=>Math.round(v/10)*10;
  const verdict=()=>profit>=600?'تاجر شاطر':(profit>=200?'مش وحش':'محتاج تدريب');
  const recLine=()=>rec?'أحسن صافي ربح ليك':(prevBest>0?'أحسن صافي ربح قبل كده: '+prevBest:'لسه مفيش ربح مسجل');
  const shareLine=()=>'لعبة المزاد: صافي ربح '+profit+' وكسبت '+won+' من '+N+' أغراض في الفحل جيمنج';

  const render=()=>{
    const a=$('#auM',el);if(a)a.textContent=Math.max(0,money);
    const b=$('#auP',el);if(b)b.innerHTML=profit<0?('<span dir="ltr">-'+Math.abs(profit)+'</span>'):(''+profit);
    const c=$('#auI',el);if(c)c.textContent=Math.min(idx+1,N)+' من '+N;
    const d=$('#auB',el);if(d)d.textContent=best>0?best:'—';
    const card=$('#auCard',el);
    if(card&&item){
      card.innerHTML='<div style="font-size:46px;line-height:1.1">'+item.icon+'</div>'+
        '<div style="font-size:19px;font-weight:700;margin-top:4px">'+item.name+'</div>'+
        '<div style="font-size:13px;opacity:.8;margin-top:4px">القيمة التقديرية: '+r10(item.val*0.6)+' – '+r10(item.val*1.4)+'</div>'+
        (phase==='result'?'<div style="font-size:15px;margin-top:8px;color:#ffd54a">'+lastRes+'</div>':'');
    }
    const bid=$('#auBid',el);
    if(bid){
      if(phase==='end'){bid.innerHTML='<div style="font-size:17px">خلص المزاد — صافي ربحك <b class="gold">'+(profit<0?'خسارة '+Math.abs(profit):profit)+'</b></div>';}
      else{bid.innerHTML='<div style="font-size:13px;opacity:.8">آخر مزايدة</div><div style="font-size:34px;font-weight:800" class="gold">'+cur+'</div>'+
        '<div style="font-size:13px;opacity:.85">'+(leader?('الأعلى: '+nm(leader)):'محدش زايد لسه')+'</div>';}
    }
    const lg=$('#auLog',el);
    if(lg)lg.innerHTML=log.slice(-6).map(t=>'<div>'+t+'</div>').join('');
    const nw=$('#auNextWrap',el); if(nw)nw.style.display=(phase==='result'||phase==='end')?'block':'none';
    const nx=$('#auNext',el); if(nx)nx.textContent=(phase==='end')?'من جديد':'الغرض اللي بعده';
    const r=$('#auR',el),s=$('#auS',el);
    const myTurn=(phase==='bid'&&ORDER[ti]==='p');
    if(r){r.disabled=!myTurn||money<cur+STEP;r.style.opacity=(myTurn&&money>=cur+STEP)?'1':'.5'}
    if(s){s.disabled=!myTurn||leader==='p';s.style.opacity=(myTurn&&leader!=='p')?'1':'.5'}
  };

  const hideCard=()=>{
    const c=$('#auEnd',el);if(c){c.style.display='none';c.innerHTML=''}
    const f=$('#auFoot',el);if(f)f.style.display='';
    const lg=$('#auLog',el);if(lg)lg.style.display='';
    const ic=$('#auCard',el);if(ic)ic.style.display='';
    const bd=$('#auBid',el);if(bd)bd.style.display='';
    const bt=$('#auBtns',el);if(bt)bt.style.display='grid';
    const nw=$('#auNextWrap',el);if(nw)nw.style.display='none';
  };

  const showCard=()=>{
    const c=$('#auEnd',el);if(!c)return;
    const net=profit<0?('خسارة '+Math.abs(profit)):profit;
    c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
      '<div class="big gold">خلص المزاد</div>'+
      '<div class="big" style="margin-top:2px">'+verdict()+'</div>'+
      '<div class="big gold" style="margin-top:2px">صافي ربحك: '+net+'</div>'+
      '<div style="margin-top:4px;font-size:13px">كسبت '+won+' من '+N+' أغراض</div>'+
      '<div style="margin-top:4px;font-size:13px">'+recLine()+'</div>'+
      '<div class="row" style="gap:8px;margin-top:10px">'+
        '<button class="btn" id="auAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
        '<button class="btn alt" id="auSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
      '</div></div>';
    c.style.display='';
    const a=$('#auAg',el);if(a)a.onclick=()=>reset();
    const s=$('#auSh',el);if(s)s.onclick=()=>shareResult('auction',shareLine());
    const f=$('#auFoot',el);if(f)f.style.display='none';
    const lg=$('#auLog',el);if(lg)lg.style.display='none';
    const ic=$('#auCard',el);if(ic)ic.style.display='none';
    const bd=$('#auBid',el);if(bd)bd.style.display='none';
    const bt=$('#auBtns',el);if(bt)bt.style.display='none';
    const nw=$('#auNextWrap',el);if(nw)nw.style.display='none';
    try{window.scrollTo(0,0)}catch(x){}
  };

  const advance=()=>{for(let k=0;k<3;k++){ti=(ti+1)%3;if(active(ORDER[ti]))return}};

  function endAuction(){
    phase='end';
    if(profit>prevBest&&profit>0){rec=true;best=profit;try{store.set('aucbest',best)}catch(e){}}
    else best=Math.max(best,prevBest);
    render();showCard();
  }

  function finishItem(){
    phase='result';
    const val=item.val,win=leader;
    if(win==='p'){
      money=Math.max(0,money-cur);profit+=val-cur;won++;
      lastRes='كسبتها بـ '+cur+' — '+(val>=cur?'ربح '+(val-cur):'خسارة '+(cur-val));
    }else if(win){
      botMoney[win==='b0'?0:1]-=cur;
      lastRes=nm(win)+' كسبها بـ '+cur+' — '+(val>cur?'هو ربح '+(val-cur):'دفع زيادة '+(cur-val));
    }else{
      lastRes='محدش زايد — الغرض رجع لصاحبه';
    }
    render();
  }

  function runBots(){
    let guard=0;
    while(phase==='bid'&&guard++<80){
      const who=ORDER[ti];
      if(who==='p'){
        if(leader==='p'){finishItem();return}
        render();return;
      }
      const b=bots.find(x=>x.w===who)||{est:0,ag:1};
      const maxBid=r10(b.est*b.ag);
      if(leader!==who&&cur+STEP<=maxBid&&botMoney[who==='b0'?0:1]>=cur+STEP&&Math.random()<0.85){
        cur+=STEP;leader=who;log.push(nm(who)+' زايد '+cur);advance();continue;
      }
      passed[who]=true;log.push(nm(who)+' سكت');
      if(activeCount()===0||(leader&&activeCount()<=1)){finishItem();return}
      advance();
    }
    render();
  }

  function startItem(){
    item={icon:ITEMS[idx][0],name:ITEMS[idx][1],val:r10(120+Math.random()*480)};
    cur=START;leader=null;phase='bid';log=[];passed={};ti=0;lastRes='';
    bots=[{w:'b0',est:r10(item.val*(0.78+Math.random()*0.45)),ag:1.0},
          {w:'b1',est:r10(item.val*(0.72+Math.random()*0.45)),ag:0.92}];
    render();runBots();
  }

  const pRaise=()=>{
    if(phase!=='bid'||ORDER[ti]!=='p')return false;
    if(leader==='p')return false;
    if(money<cur+STEP){log.push('فلوسك مش مكفية');render();return false}
    cur+=STEP;leader='p';log.push('انت زايد '+cur);advance();render();runBots();return true;
  };
  const pPass=()=>{
    if(phase!=='bid'||ORDER[ti]!=='p')return false;
    if(leader==='p'){finishItem();return true}
    passed.p=true;log.push('انت سكت');
    if(activeCount()===0||(leader&&activeCount()<=1)){finishItem();return true}
    advance();render();runBots();return true;
  };
  const nextItem=()=>{
    if(phase==='end'){reset();return true}
    if(phase!=='result')return false;
    idx++;
    if(idx>=N){endAuction();return true}
    startItem();return true;
  };
  function reset(){
    idx=0;money=1000;profit=0;won=0;bots=[];botMoney=[900,900];log=[];phase='bid';rec=false;
    prevBest=+(store.get('aucbest',0)||0);best=prevBest;
    hideCard();
    startItem();
  }

  $('#auR',el).onclick=()=>pRaise();
  $('#auS',el).onclick=()=>pPass();
  $('#auNext',el).onclick=()=>nextItem();

  window.__au=()=>({
    st:()=>({idx,cur,leader,phase,money,profit,ti,passed:Object.assign({},passed),item,bots,log:log.slice(),best,prevBest,rec,won}),
    phase:()=>phase,over:()=>phase==='end',money:()=>money,profit:()=>profit,idx:()=>idx,cur:()=>cur,
    leader:()=>leader,won:()=>won,rec:()=>rec,best:()=>best,prevBest:()=>prevBest,
    raise:()=>pRaise(),pass:()=>pPass(),next:()=>nextItem(),reset:()=>{reset();return true},
    setMoney:v=>{money=v;render()},
    botEst:(a,b)=>{if(bots[0])bots[0].est=a;if(bots[1])bots[1].est=b},
    verdict,recLine,shareLine,
    card:()=>{const c=$('#auEnd',el);return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#auEnd',el);return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='auEnd',
    hasShare:()=>!!$('#auSh',el),
    share:()=>{const b=$('#auSh',el);if(b){b.click();return true}return false},
    again:()=>{const b=$('#auAg',el);if(b){b.click();return true}return false},
    nextBtn:()=>$('#auNext',el),
    hud:()=>({m:$('#auM',el)?$('#auM',el).textContent:'',p:$('#auP',el)?$('#auP',el).textContent:'',i:$('#auI',el)?$('#auI',el).textContent:'',b:$('#auB',el)?$('#auB',el).textContent:''}),
    footShown:()=>{const f=$('#auFoot',el);return !!f&&f.style.display!=='none'},
    logShown:()=>{const l=$('#auLog',el);return !!l&&l.style.display!=='none'},
    logLines:()=>log.slice()
  });

  reset();
});
