/* ===== صورة المرآة ===== */
add('mirror','صورة المرآة','🪞','ألعاب ذكاء','كمّل النص الشمال عشان يبقى صورة مرآة للنص اليمين. ٥ مراحل و٣ تلميحات',el=>{
  const R=n=>Math.floor(Math.random()*n);
  const LV=[{h:2,r:3},{h:3,r:3},{h:3,r:4},{h:4,r:4},{h:4,r:5}];
  const mk=lv=>{let g,tries=0;do{g=Array.from({length:lv.r},()=>Array.from({length:lv.h},()=>Math.random()<.45?1:0));
    const n=g.flat().reduce((a,b)=>a+b,0);if(n>=3&&n<=lv.r*lv.h-1)break}while(tries++<200);return g};
  const start=()=>{let level=0,score=0,hints=3,solved=false,done=false,right=[],left=[],lv=LV[0],frz=false;const TOT=LV.length;let best=store.get('mirbest2',0)||0,bestAtStart=best,card=false;
    let liveBest=best,recBase=best;
    const hearts=()=>`<b class="gold" id="mh2">${hints}</b>`;
    el.innerHTML=`<div class="panel" id="mirCard" style="display:none;text-align:center;margin:0 0 8px;padding:12px 10px"></div>
      <div id="mirBody">
      <div class="panel row" style="justify-content:space-between;gap:6px;flex-wrap:wrap"><span>مرحلة <b class="gold big" id="mq">1</b>/${TOT}</span><span>نقاط <b class="good big" id="ms">0</b></span><span>تلميحات ${hearts()}</span><span>أحسن <b id="mb2" style="font-size:17px">${best||0}</b></span></div>
      <div class="panel" id="mcp" style="text-align:center"><div class="muted" style="font-size:12px">كمّل النص الشمال عشان يبقى صورة مرآة للنص اليمين</div><div id="mg" dir="ltr" style="display:grid;gap:4px;justify-content:center;margin:8px auto 0"></div></div>
      <div id="mm" style="text-align:center;min-height:22px"></div>
      <div class="row" style="gap:8px;margin-top:2px"><button class="btn alt" id="mh" style="flex:1 1 0;white-space:nowrap;font-size:14px;margin:0">تلميح</button><button class="btn alt" id="mcl" style="flex:1 1 0;white-space:nowrap;font-size:14px;margin:0">امسح</button></div>
      </div>`;
    const cellHTML=(r,c)=>{const isR=c>=lv.h,v=isR?right[r][c-lv.h]:left[r][lv.h-1-c];
      const ax=c===lv.h?'border-left:2px solid rgba(255,213,74,.8);':'';
      const bg=v?(isR?'#ffd54a':'#4dd0e1'):'#2e2656';
      if(isR)return `<div class="mcell" data-side="r" data-r="${r}" data-c="${c}" style="aspect-ratio:1;border-radius:6px;background:${bg};${ax}"></div>`;
      return `<button class="mcell" data-side="l" data-r="${r}" data-c="${c}" style="aspect-ratio:1;border-radius:6px;background:${bg};border:0;padding:0;cursor:pointer;touch-action:manipulation;${ax}"></button>`};
    const paint=()=>{const g=$('#mg');g.style.gridTemplateColumns=`repeat(${2*lv.h},minmax(0,1fr))`;g.style.width='min(100%,300px)';
      let h='';for(let r=0;r<lv.r;r++)for(let c=0;c<2*lv.h;c++)h+=cellHTML(r,c);g.innerHTML=h;
      $$('#mg button').forEach(b=>b.onclick=()=>tap(+b.dataset.r,+b.dataset.c))};
    const okAll=()=>right.every((row,r)=>row.every((v,k)=>left[r][k]===v));
    const hud=()=>{$('#ms').textContent=score;$('#mh2').textContent=hints;$('#mq').textContent=Math.min(level+1,TOT);const b=$('#mb2');if(b)b.textContent=Math.max(liveBest,score)};
    const check=()=>{if(solved||done)return false;if(!okAll())return false;
      solved=true;score+=100;
      if(score>liveBest){liveBest=score;store.set('mirbest2',liveBest)}
      hud();
      $$('#mg .mcell').forEach(n=>{n.style.boxShadow='0 0 0 2px #66bb6a inset'});
      $('#mm').innerHTML='<b class="good">تماثل ✔</b> · المرحلة خلصت، +100 نقطة';beep(880,.09);
      if(!frz)later(1050,next);return true};
    const tap=(r,c)=>{if(done||solved||c>=lv.h)return;left[r][lv.h-1-c]^=1;paint();beep(520,.03);check()};
    const next=()=>{level++;if(level>=TOT){end();return}
      lv=LV[level];right=mk(lv);left=Array.from({length:lv.r},()=>Array(lv.h).fill(0));solved=false;
      $('#mm').textContent='';paint();hud()};
    const hint=()=>{if(done||solved||hints<=0)return false;const bad=[];
      for(let r=0;r<lv.r;r++)for(let k=0;k<lv.h;k++)if(left[r][k]!==right[r][k])bad.push([r,k]);
      if(!bad.length)return false;const q=bad[R(bad.length)];left[q[0]][q[1]]=right[q[0]][q[1]];hints--;hud();paint();beep(660,.05);check();return true};
    const clear=()=>{if(done||solved)return;left=Array.from({length:lv.r},()=>Array(lv.h).fill(0));paint();$('#mm').textContent='';beep(300,.05)};
    const plPt=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':(n<=10?n+' نقاط':n+' نقطة');
    const plStage=n=>n===0?'ولا مرحلة':n===1?'مرحلة واحدة':n===2?'مرحلتين':(n<=10?n+' مراحل':n+' مرحلة');
    const plHint=n=>n===0?'ولا تلميح':n===1?'تلميح واحد':n===2?'تلميحين':(n<=10?n+' تلميحات':n+' تلميح');
    let lastLine='';
    const end=()=>{done=true;
      const bestStored=+(store.get('mirbest2',0)||0);
      const rec=score>recBase&&score>0;
      if(rec){recBase=score;store.set('mirbest2',score);liveBest=score}
      const bestV=Math.max(recBase,score);
      hud();const mx=TOT*100;
      const used=3-hints;
      const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
      const cardEl=$('#mirCard');
      if(cardEl){
        cardEl.innerHTML='<div class="big '+(rec?'good':'gold')+'" id="mirT">'+title+'</div>'+
          '<div style="font-size:14.5px;margin-top:6px">جمعت '+plPt(score)+' من '+mx+'</div>'+
          '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">خلصت '+plStage(TOT)+' · '+(used?('استخدمت '+plHint(used)):'من غير ما تستخدم تلميحات')+'</div>'+
          '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">تلميحات فاضلة: <b class="gold">'+plHint(hints)+'</b></div>'+
          '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">أحسن نتيجة عندك: <b class="gold">'+plPt(bestV)+'</b></div>'+
          '<div class="row" style="gap:8px;margin-top:10px"><button class="btn" id="mirA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button><button class="btn alt" id="mirSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div>';
        cardEl.style.display='block';
      }
      const bodyEl=$('#mirBody');if(bodyEl)bodyEl.style.display='none';
      lastLine='صورة المرآة · '+title+' · جمعت '+score+' من '+mx+' نقطة';
      card=true;
      const nb=$('#mirA');if(nb)nb.onclick=start;
      const sh=$('#mirSh');if(sh)sh.onclick=()=>{try{shareResult('mirror',lastLine)}catch(e){}};};
    card=false;bestAtStart=best;const oc=$('#mEnd');if(oc)oc.remove();
    lv=LV[0];right=mk(lv);left=Array.from({length:lv.r},()=>Array(lv.h).fill(0));paint();hud();
    $('#mh').onclick=hint;$('#mcl').onclick=clear;
    window.__mir2=()=>({st:()=>({level,score,hints,solved,done,right:right.map(r=>r.slice()),left:left.map(r=>r.slice()),h:lv.h,rows:lv.r}),tap,hint,clear,restart:start,freeze:v=>{frz=v},LV});
    window.__mirx={
      st:()=>({level,score,hints,solved,done,card,best,bestAtStart,h:lv.h,rows:lv.r,
        mism:(()=>{let n=0;for(let r=0;r<lv.r;r++)for(let k=0;k<lv.h;k++)if(left[r][k]!==right[r][k])n++;return n})(),
        stored:(()=>{try{return store.get('mirbest2',0)}catch(e){return -1}})()}),
      tap:(r,c)=>{tap(r,c);return true},
      hint:()=>hint(),
      clear:()=>{clear();return true},
      solve:()=>{for(let r=0;r<lv.r;r++)for(let k=0;k<lv.h;k++)left[r][k]=right[r][k];paint();check();return true},
      next:()=>{next();return true},
      freeze:v=>{frz=v;return frz},
      restart:()=>{start();return true},
      dismiss:()=>{const c=$('#mirCard');if(c)c.style.display='none';card=false;return true},
      cardText:()=>{const c=$('#mirCard');return c?c.innerText:''},
      cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='mirCard',
      card:()=>{const c=$('#mirCard');return !!c&&c.style.display!=='none'},
      bodyDisp:()=>{const b=$('#mirBody');return b?b.style.display:''},
      setScore:n=>{score=n;return score},
      setHints:n=>{hints=n;return hints},
      setLevel:n=>{level=n;return level},
      line:()=>lastLine,
      finishNow:(s,hu)=>{if(typeof s==='number')score=s;if(typeof hu==='number')hints=Math.max(0,3-hu);end();return true},
      share:()=>{const b=$('#mirSh');if(b){b.click();return true}return false}};
  };
  start();
});
