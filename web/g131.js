/* ===== صفقة ولا لأ ===== */
add('deal','صفقة ولا لأ','💼','ألعاب حظ','اختار صندوق من 8 صناديق فيها نقاط من 1 لـ 5000، افتح الباقي والبنك بيعرض عليك صفقة. تقبل ولا تكمّل؟',el=>{
  const V=[1,5,10,50,100,500,1000,5000];
  const NB=V.length,PLAN=[3,2,1];
  const q=s=>el.querySelector(s);
  const money=n=>Math.round(n).toLocaleString('en-US');
  const needTxt=n=>n===1?'صندوق واحد':n===2?'صندوقين':n+' صناديق';
  const start=()=>{
    const vals=[...V].sort(()=>Math.random()-.5);
    let mine=-1,open=new Set(),phase='pick',r=0,need=PLAN[0],offer=0,pts=0,over=false,rec=false;
    let best=store.get('dealbest',0)||0,bestAtStart=best,card=false,topOffer=0;
    const u=()=>NB-open.size;
    const leftV=()=>vals.filter((v,i)=>!open.has(i)).sort((a,b)=>a-b);
    const avg=()=>{const l=vals.filter((v,i)=>!open.has(i));return l.reduce((a,b)=>a+b,0)/l.length};
    const hud=()=>{const h=q('#dlh');if(!h)return;const p=[];
      if(mine>=0)p.push('صندوقك '+money(mine+1));
      if(phase!=='done')p.push('فاضل '+(u()===1?'صندوق واحد':u()===2?'صندوقين':u()+' صناديق'));
      if(offer>0&&phase!=='pick'&&phase!=='open')p.push('آخر عرض '+money(offer));
      p.push('أحسن '+money(best));
      h.innerHTML=p.map(x=>'<span style="white-space:nowrap">'+x+'</span>').join('<span style="opacity:.35">|</span>')};
    const valsPanel=()=>{const v=q('#dlv');if(!v)return;const l=leftV();
      v.innerHTML=l.length?('اللي فاضل: <b>'+l.map(money).join(' · ')+'</b>'):'كل الصناديق اتفتحت'};
    const draw=msg=>{
      el.innerHTML=
        '<div class="panel pop" id="dlcard" style="display:none;text-align:center"></div>'+
        '<div class="panel" id="dlh" style="display:flex;justify-content:space-around;align-items:center;gap:6px;row-gap:2px;flex-wrap:wrap;font-size:13px"></div>'+
        '<div class="panel" id="dlm" style="text-align:center;min-height:42px;font-size:15px'+(msg?'':';display:none')+'">'+(msg||'')+'</div>'+
        '<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px">'+
          vals.map((v,i)=>{const o=open.has(i),m=i===mine;
            return '<button class="btn" data-i="'+i+'"'+(o?' disabled':'')+' style="font-size:19px;padding:15px 2px;background:'+(o?'#33224f':m?'#1565c0':'#14092e')+';border:2px solid '+(m?'#64b5f6':'#5c4a99')+';color:'+(o?'#ffd54a':'#fff')+'">'+(o?money(v):(i+1))+'</button>'}).join('')+
        '</div>'+
        '<div class="panel" id="dlo" style="display:none;text-align:center"></div>'+
        '<div class="panel" id="dlv" style="text-align:center;font-size:13px;line-height:1.7"></div>';
      hud();valsPanel();
      el.querySelectorAll('button[data-i]').forEach(b=>b.onclick=()=>clk(+b.dataset.i));
    };
    const finish=(took,why)=>{
      over=true;
      const mv=vals[mine];
      open=new Set(vals.map((v,i)=>i));
      rec=took>bestAtStart;
      if(took>best){best=took;store.set('dealbest',took)}
      const kept=why.indexOf('حتفظت')===0,win=took>mv;
      pts=took;phase='done';
      draw('');
      const c=q('#dlcard');if(!c)return;
      const recLine=rec?'🏆 رقم جديد':(bestAtStart>0?('لسه مش أحسن من '+money(bestAtStart)):'لسه مفيش رقم');
      c.style.display='';
      c.innerHTML='<div class="big '+(kept||win?'good':'bad')+'">'+(kept?'صندوقك اتفتح':win?'كسبت!':'خسرت')+'</div>'+
        '<div style="margin-top:6px">'+why+': خدت <b class="gold">'+money(took)+'</b> نقطة</div>'+
        '<div class="muted" style="margin-top:4px">صندوقك كان فيه '+money(mv)+'</div>'+
        (topOffer>0?'<div class="muted" style="margin-top:2px">أعلى عرض جالك '+money(topOffer)+'</div>':'')+
        '<div style="margin-top:4px;font-weight:800">'+recLine+'</div>'+
        '<button class="btn" id="dlnw" style="margin-top:10px;width:100%">العب تاني</button>'+
        '<button class="btn alt" id="dlsh" style="margin-top:8px;width:100%">شارك نتيجتك</button>';
      card=true;
      const nb=q('#dlnw');if(nb)nb.onclick=start;
      const sh=q('#dlsh');if(sh)sh.onclick=()=>{try{shareResult('deal','طلعت من «صفقة ولا لأ» 💼 بـ '+money(took)+' نقطة')}catch(e){}};
      beep(660,.12);
    };
    const finalStep=()=>{
      const o=q('#dlo');if(!o)return;
      o.style.display='';
      o.innerHTML='<div style="font-size:14px;margin-bottom:8px">فاضل صندوقك وصندوق واحد. تحتفظ ولا تبدّل؟</div>'+
        '<div class="row" style="gap:8px"><button class="btn" id="dk" style="flex:1">أحتفظ بصندوقي</button><button class="btn alt" id="ds" style="flex:1">أبدّل</button></div>';
      const other=vals.findIndex((v,k)=>!open.has(k)&&k!==mine);
      q('#dk').onclick=()=>finish(vals[mine],'حتفظت بصندوقك');
      q('#ds').onclick=()=>finish(vals[other],'بدّلت الصندوق');
      hud();
    };
    const clk=i=>{
      if(over)return;
      if(phase==='pick'){if(open.has(i))return;mine=i;phase='open';r=0;need=PLAN[0];beep(520,.05);draw('دلوقتي افتح '+needTxt(need));return}
      if(phase!=='open')return;
      if(i===mine||open.has(i))return;
      open.add(i);need--;beep(480,.05);
      const got=vals[i];
      if(u()===2){phase='final';draw('لقيت '+money(got)+' في الصندوق. فاضل صندوقك وصندوق واحد');finalStep();return}
      if(need>0){draw('لقيت '+money(got)+' في الصندوق. افتح '+needTxt(need)+' كمان');return}
      offer=Math.max(1,Math.round(avg()*.85));
      if(offer>topOffer)topOffer=offer;
      phase='offer';
      draw('البنك بيعرض عليك صفقة على اللي فاضل');
      const o=q('#dlo');if(!o)return;
      o.style.display='';
      o.innerHTML='<div style="font-size:15px;margin-bottom:4px">عرض البنك <b class="gold big">'+money(offer)+'</b> نقطة</div>'+
        '<div style="font-size:12px;opacity:.75;margin-bottom:8px">متوسط اللي فاضل '+money(avg())+'</div>'+
        '<div class="row" style="gap:8px"><button class="btn" id="dy" style="flex:1">اقبل الصفقة</button><button class="btn alt" id="dn" style="flex:1">لأ، كمّل</button></div>';
      q('#dy').onclick=()=>finish(offer,'قبلت عرض البنك');
      q('#dn').onclick=()=>{r++;need=PLAN[r]||1;phase='open';draw('كمّل: افتح '+needTxt(need));};
      hud();
    };
    card=false;bestAtStart=best;topOffer=0;
    window.__dlx={
      st:()=>({mine,phase,offer,over,pts,card,topOffer,best,bestAtStart,u:u(),need,
        stored:(()=>{try{return store.get('dealbest',0)}catch(e){return -1}})()}),
      clk:i=>{clk(i);return true},
      finish:(took,why)=>{finish(took,why||'حتفظت بصندوقك');return true},
      vals:()=>vals.slice(),
      dismiss:()=>{const c=q('#dlcard');if(c){c.style.display='none'}card=false;return true},
      cardText:()=>{const c=q('#dlcard');return c?c.textContent:''},
      share:()=>{const b=q('#dlsh');if(b){b.click();return true}return false},
      restart:()=>{start();return true}};
    window.__dl=()=>({vals:vals.slice(),mine:()=>mine,phase:()=>phase,offer:()=>offer,over:()=>over,pts:()=>pts,
      open:()=>Array.from(open).sort((a,b)=>a-b),u:u,avg:avg,left:leftV,clk:clk,finish:finish,need:()=>need,
      card:()=>{const c=q('#dlcard');return !!c&&c.style.display!=='none'},
      cardText:()=>{const c=q('#dlcard');return c?c.textContent:''},
      best:()=>best});
    draw('اختار صندوقك: دوس على رقم الصندوق');
    hud();
  };
  start();
});
