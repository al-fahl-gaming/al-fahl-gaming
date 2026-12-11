/* ===== وصّل الصح ===== */
add('connect','وصّل الصح','🔗','ألعاب ذكاء','اسحب خط من العمود الشمال للعمود اليمين ووصّل كل حاجة باللي ليها — كل وصلة صح بتزيد النتيجة، والغلط بياخد من وقتك',el=>{
  const W=640,H=620,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const CATS=[
    {n:'حيوان وبيته',pairs:[['أسد','غابة'],['سمكة','بحر'],['جمل','صحراء'],['دب','كهف'],['طير','عش'],['نحلة','خلية'],['نملة','تراب'],['قطة','بيت']]},
    {n:'دولة وعاصمتها',pairs:[['مصر','القاهرة'],['السعودية','الرياض'],['فرنسا','باريس'],['اليابان','طوكيو'],['إيطاليا','روما'],['ألمانيا','برلين'],['إسبانيا','مدريد'],['المغرب','الرباط']]},
    {n:'حرفة وأداتها',pairs:[['نجار','منشار'],['طبيب','سماعة'],['طباخ','مقلاة'],['خياط','إبرة'],['مزارع','فأس'],['رسام','فرشاة'],['حداد','مطرقة'],['حلاق','مقص']]},
    {n:'حاجة ونتيجتها',pairs:[['شمس','نهار'],['قمر','ليل'],['مطر','مياه'],['نار','رماد'],['ثلج','برودة'],['ريح','غبار'],['زرع','ثمر'],['نوم','راحة']]}
  ];
  let best=store.get('cnxbest',0)||0,prevBest=best,rec=false;
  let score=0,left=90,over=false,msg='اسحب من الشمال لليمين ووصّل كل حاجة',round=0,catName='';
  let LB=[],RB=[],matched={},lines=[],drag=null,flash=0,flashCol='#6ee7a8',paused=false;

  el.innerHTML=`<div id="cxEnd" style="display:none"></div>
  <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>وصلات <b class="gold" id="cxs" style="font-size:19px">0</b></span>
    <span>أحسن <b id="cxb" style="font-size:19px">—</b></span>
    <span>الوقت <b class="gold" id="cxt" style="font-size:19px">90</b></span></div>
  <div class="row"><canvas id="cxc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#16202f;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="row" style="max-width:400px;margin:8px auto 0"><button class="btn alt" id="cxrs" style="width:100%;font-size:18px;padding:13px">من جديد</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="cxh">${msg}</div>`;
  const cv=$('#cxc',el),g=cv.getContext('2d');

  const verdict=()=>score>=18?'أسطورة وصلات':(score>=10?'مش وحش':'محتاج تدريب');
  const recLine=()=>rec?'أحسن نتيجة ليك':(prevBest>0?'أحسن نتيجة قبل كده: '+prevBest:'لسه مفيش نتيجة مسجلة');
  const shareLine=()=>'لعبة وصّل الصح: وصلت '+score+' وصلة في الفحل جيمنج';

  const upd=()=>{
    const a=$('#cxs',el);if(a)a.textContent=score;
    const b=$('#cxb',el);if(b)b.textContent=best>0?best:'—';
    const c=$('#cxt',el);if(c)c.textContent=Math.max(0,Math.ceil(left));
    const d=$('#cxh',el);if(d)d.textContent=over?'خلص الوقت — دوس من جديد':msg;
  };

  const BW=288,BH=64,LX=16,RX=W-16-BW;

  const box=(b,on,dim)=>{
    g.beginPath();
    if(g.roundRect)g.roundRect(b.x,b.y,BW,BH,16);else g.rect(b.x,b.y,BW,BH);
    g.fillStyle=on?'#2f7a4f':(dim?'#1a2634':'#22344a');g.fill();
    g.beginPath();
    if(g.roundRect)g.roundRect(b.x,b.y,BW,BH,16);else g.rect(b.x,b.y,BW,BH);
    g.strokeStyle=on?'#8ff0b8':'#3d5a80';g.lineWidth=3;g.stroke();
    g.save();g.direction='rtl';g.fillStyle=on?'#eafff2':'#eaf3ff';
    g.font='bold 27px system-ui';g.textAlign='center';g.textBaseline='middle';
    g.fillText(b.label,b.x+BW/2,b.y+BH/2+2);g.restore();
  };

  const draw=()=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#1d2b41');bg.addColorStop(1,'#101927');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.save();g.direction='rtl';g.fillStyle='#9db0cc';g.font='bold 24px system-ui';
    g.textAlign='center';g.textBaseline='middle';g.fillText(catName,W/2,44);g.restore();
    g.beginPath();g.strokeStyle='#2b3a55';g.lineWidth=2;g.setLineDash([10,12]);
    g.moveTo(W/2,80);g.lineTo(W/2,H-20);g.stroke();g.setLineDash([]);
    lines.forEach(l=>{
      g.beginPath();g.strokeStyle='#6ee7a8';g.lineWidth=5;g.lineCap='round';
      g.moveTo(l.x1,l.y1);g.lineTo(l.x2,l.y2);g.stroke();
    });
    LB.forEach(b=>box(b,matched[b.pid],false));
    RB.forEach(b=>box(b,matched[b.pid],false));
    if(drag){
      g.beginPath();g.strokeStyle='#ffd54a';g.lineWidth=4;g.lineCap='round';
      g.moveTo(drag.x1,drag.y1);g.lineTo(drag.x2,drag.y2);g.stroke();
      g.beginPath();g.fillStyle='#ffd54a';g.arc(drag.x2,drag.y2,8,0,TAU);g.fill();
    }
    if(flash>0){g.save();g.globalAlpha=Math.min(.3,flash);g.fillStyle=flashCol;g.fillRect(0,0,W,H);g.restore()}
  };

  const hideCard=()=>{
    const c=$('#cxEnd',el);if(c){c.style.display='none';c.innerHTML=''}
    const h=$('#cxh',el);if(h)h.style.display='';
  };

  const showCard=()=>{
    const c=$('#cxEnd',el);if(!c)return;
    c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
      '<div class="big gold">خلص الوقت</div>'+
      '<div class="big" style="margin-top:2px">'+verdict()+'</div>'+
      '<div class="big gold" style="margin-top:2px">وصلت '+score+' وصلة</div>'+
      '<div style="margin-top:4px;font-size:13px">كملت '+round+' جولة كاملة</div>'+
      '<div style="margin-top:4px;font-size:13px">'+recLine()+'</div>'+
      '<div class="row" style="gap:8px;margin-top:10px">'+
        '<button class="btn" id="cxAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
        '<button class="btn alt" id="cxSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
      '</div></div>';
    c.style.display='';
    const a=$('#cxAg',el);if(a)a.onclick=()=>reset();
    const s=$('#cxSh',el);if(s)s.onclick=()=>shareResult('connect',shareLine());
    const h=$('#cxh',el);if(h)h.style.display='none';
    try{window.scrollTo(0,0)}catch(x){}
  };

  const newRound=()=>{
    const cat=CATS[round%CATS.length];catName=cat.n;
    const pool=cat.pairs.slice();
    for(let i=pool.length-1;i>0;i--){const j=Math.floor(rr(0,i+1));const t=pool[i];pool[i]=pool[j];pool[j]=t}
    const pick=pool.slice(0,4);
    matched={};lines=[];drag=null;
    LB=[];RB=[];
    pick.forEach((p,i)=>{
      LB.push({x:LX,y:96+i*128,label:p[0],pid:i});
      RB.push({x:RX,y:96+i*128,label:p[1],pid:i});
    });
    for(let i=RB.length-1;i>0;i--){const j=Math.floor(rr(0,i+1));const t=RB[i];RB[i]=RB[j];RB[j]=t}
    msg='اسحب من الشمال لليمين ووصّل كل حاجة';upd();draw();
  };

  const finish=()=>{
    over=true;
    if(score>prevBest&&score>0){rec=true;best=score;try{store.set('cnxbest',best)}catch(e){}}
    else best=Math.max(best,prevBest);
    upd();showCard();
  };

  const reset=()=>{
    score=0;left=90;over=false;round=0;flash=0;rec=false;drag=null;
    prevBest=+(store.get('cnxbest',0)||0);best=prevBest;
    hideCard();
    newRound();
  };

  const pos=e=>{const r=cv.getBoundingClientRect();
    return {x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)}};

  const boxAt=(x,y)=>{
    for(const b of LB)if(x>=b.x&&x<=b.x+BW&&y>=b.y&&y<=b.y+BH)return {side:'L',b};
    for(const b of RB)if(x>=b.x&&x<=b.x+BW&&y>=b.y&&y<=b.y+BH)return {side:'R',b};
    return null;
  };

  const tryLink=(fromPid,toPid)=>{
    if(over)return false;
    if(fromPid===toPid){
      if(matched[fromPid])return false;
      matched[fromPid]=true;score++;
      const lb=LB.find(b=>b.pid===fromPid),rb=RB.find(b=>b.pid===fromPid);
      if(lb&&rb)lines.push({x1:lb.x+BW,y1:lb.y+BH/2,x2:rb.x,y2:rb.y+BH/2});
      flash=.3;flashCol='#6ee7a8';msg='وصلة صح! +1';
      upd();draw();
      if(Object.keys(matched).length===4){
        score+=3;round++;msg='الجولة خلصت! +3';
        upd();
        setTimeout(()=>{if(over)return;newRound();msg='اسحب من الشمال لليمين ووصّل كل حاجة';upd()},800);
      }
      return true;
    }
    flash=.45;flashCol='#ff6b5c';left=Math.max(0,left-2);
    msg='الوصلة دي مش صح';upd();draw();
    if(left<=0)finish();
    return false;
  };

  cv.onpointerdown=e=>{e.preventDefault();
    if(over){reset();return}
    const p=pos(e);const hit=boxAt(p.x,p.y);
    if(!hit||matched[hit.b.pid])return;
    const cx=hit.b.x+(hit.side==='L'?BW:0),cy=hit.b.y+BH/2;
    drag={side:hit.side,pid:hit.b.pid,x1:cx,y1:cy,x2:p.x,y2:p.y};
    draw();
  };
  cv.onpointermove=e=>{if(!drag)return;e.preventDefault();const p=pos(e);drag.x2=p.x;drag.y2=p.y;draw()};
  cv.onpointerup=e=>{
    if(!drag)return;
    const p=pos(e);const hit=boxAt(p.x,p.y);
    const from=drag;drag=null;
    if(!hit||hit.side===from.side){draw();return}
    tryLink(from.pid,hit.b.pid);
  };
  cv.onpointercancel=()=>{drag=null;draw()};

  const tick=()=>{
    if(over||paused)return;
    left-=.2;
    if(flash>0)flash=Math.max(0,flash-.06);
    if(left<=0){finish();return}
    upd();
    if(flash>0)draw();
  };
  every(200,tick);

  $('#cxrs',el).onclick=()=>reset();

  window.__cx=()=>({
    st:()=>({score,left,over,round,catName,matched:Object.keys(matched),best,prevBest,rec,paused,msg}),
    score:()=>score,left:()=>left,over:()=>over,best:()=>best,prevBest:()=>prevBest,rec:()=>rec,round:()=>round,
    matched:()=>Object.keys(matched),
    link:p=>tryLink(p,p), wrongLink:(a,b)=>tryLink(a,b),
    boxes:()=>({L:LB.map(b=>({l:b.label,pid:b.pid,y:b.y})),R:RB.map(b=>({l:b.label,pid:b.pid,y:b.y})),BW:BW,BH:BH,LX:LX,RX:RX}),
    pause:v=>{paused=!!v},
    tick:n=>{const p=paused;paused=false;for(let i=0;i<(n||1);i++)tick();paused=p},
    setLeft:v=>{left=v;upd()},
    reset:()=>{reset();return true},
    verdict,recLine,shareLine,
    card:()=>{const c=$('#cxEnd',el);return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#cxEnd',el);return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='cxEnd',
    hasShare:()=>!!$('#cxSh',el),
    share:()=>{const b=$('#cxSh',el);if(b){b.click();return true}return false},
    again:()=>{const b=$('#cxAg',el);if(b){b.click();return true}return false},
    restartBtn:()=>$('#cxrs',el),
    hud:()=>({s:$('#cxs',el)?$('#cxs',el).textContent:'',b:$('#cxb',el)?$('#cxb',el).textContent:'',t:$('#cxt',el)?$('#cxt',el).textContent:''}),
    msg:()=>$('#cxh',el)?$('#cxh',el).textContent:'',
    msgShown:()=>{const h=$('#cxh',el);return !!h&&h.style.display!=='none'},
    canvas:()=>cv,
    clientOf:(x,y)=>{const r=cv.getBoundingClientRect();return{x:r.left+x*(r.width/W),y:r.top+y*(r.height/H)}}
  });

  reset();
});
