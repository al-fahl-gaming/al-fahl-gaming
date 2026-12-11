/* ===== حيوان نبات جماد ===== */
add('animveg','حيوان نبات جماد','🐾','ألعاب سرعة','صنّف الحاجة بسرعة: حيوان ولا نبات ولا جماد؟',el=>{
  const D={'حيوان':['أسد','قطة','نحلة','سمكة','حصان','جمل','فراشة','نسر','كلب','حمامة','تمساح','فيل','زرافة','دولفين','نملة','بطة','ثعبان','عصفور','أرنب','جاموسة','خروف','بقرة','حمار','غزال','قرد','بومة','نمر','ذئب','سلحفاة','ضفدعة','صقر','دجاجة','حوت','قنفذ','نحلة عسل','عقرب','ضبع','بطريق'],
    'نبات':['شجرة','وردة','نخلة','صبار','نعناع','قمح','برسيم','زيتونة','ياسمين','بردي','قطن','أرز','ريحان','لبلاب','خس','فول','عباد الشمس','نخيل','بصلة','طماطم','جزرة','خيارة','بطاطس','شعير','ذرة','نجيلة','فجل','قرنبيط','توت','بنفسج','زنبق','سرخس','قصب السكر','بامية','ملوخية','لوز'],
    'جماد':['حجر','كرسي','سيارة','كتاب','قلم','جبل','تلفزيون','طاولة','رمل','حديد','زجاجة','ساعة','صخرة','باب','كوباية','موبايل','مفتاح','تليفون','دبوس','شباك','سرير','ثلاجة','مروحة','طوبة','نظارة','حذاء','شنطة','مقص','سكينة','ملعقة','طبق','مسمار','كرة','عجلة','سلم','مكنسة']};
  const K=Object.keys(D),MAXT=30;
  let tickStop=null;
  const start=()=>{
    if(tickStop){tickStop();tickStop=null}
    let score=0,left=MAXT,over=false,cur=null,ans='',streak=0,mult=1,lock=false,good=0,recent=[],mist=[],shareLine='',bestStreak=0;
    let best=store.get('avbest',0);const best0=best;
    const plAns=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
    const plPt=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':(n<=10?n+' نقاط':n+' نقطة');
    el.innerHTML=`<div id="board"><div class="panel row" style="justify-content:space-around"><span>وقت <b class="gold big" id="tm">30</b></span><span>نقاط <b class="gold big" id="sc">0</b></span><span>سلسلة <b class="gold big" id="stk">0</b></span><span>الأفضل <b class="gold big" id="bst">${best}</b></span></div>
      <div class="bar"><i id="tbi" style="width:100%"></i></div>
      <div class="panel" style="text-align:center;padding:16px 10px"><div class="muted" style="font-size:14px;margin-bottom:2px">حيوان ولا نبات ولا جماد؟</div><div id="wd" class="big" style="font-size:44px;line-height:1.5;min-height:64px"></div><div id="fb" style="min-height:26px;font-size:16px;font-weight:800;margin-top:4px"></div></div>
      <div id="op" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px"></div>
      <div class="muted" style="text-align:center;font-size:13px;margin-top:14px;line-height:1.8">كل 5 إجابات صح بتزوّدك ثانيتين · سلسلة 3 صح بتضاعف النقاط</div></div>
      <div id="end" style="margin-top:10px"></div>`;
    const paintTime=()=>{const t=Math.max(0,Math.min(MAXT,left));$('#tbi').style.width=(t/MAXT*100)+'%';$('#tm').textContent=Math.max(0,left)};
    const paintHud=()=>{$('#sc').textContent=score;$('#stk').textContent=mult>1?(streak+' ×'+mult):streak};
    const next=()=>{if(over)return;lock=false;ans=K[Math.floor(Math.random()*K.length)];const l=D[ans];let w,n=0;
      do{w=l[Math.floor(Math.random()*l.length)];n++}while((w===cur||recent.indexOf(w)>=0)&&n<60);
      cur=w;recent.push(w);if(recent.length>8)recent.shift();
      $('#wd').textContent=w;$('#wd').style.color='';$('#fb').innerHTML=''};
    const pick=k=>{if(over||lock)return;lock=true;
      if(k===ans){good++;streak++;if(streak>bestStreak)bestStreak=streak;mult=1+Math.min(2,Math.floor(streak/3));score+=mult;if(score>best){best=score;const bb=$('#bst');if(bb)bb.textContent=String(best)}
        let extra='';
        if(good%5===0){const before=left;left=Math.min(MAXT+15,left+2);const add=Math.round((left-before)*10)/10;if(add>0)extra=' <span class="gold">+'+add+' ثانية</span>'}
        $('#fb').innerHTML='<span class="good">صح +'+mult+'</span>'+extra;beep(700,.03);
      }else{streak=0;mult=1;left-=3;mist.push({w:cur,ans:ans});
        $('#fb').innerHTML='<span class="bad">غلط</span> <span class="muted">· الصح: '+ans+'</span>';$('#wd').style.color='#ff6b6b';beep(150,.1)}
      paintHud();paintTime();
      if(left<=0){end();return}
      later(k===ans?300:750,next)};
    const end=()=>{if(over)return;over=true;if(tickStop){tickStop();tickStop=null}
      const rec=score>best0;if(rec){best=score;store.set('avbest',best)}
      const bestNow=Math.max(best0,score);
      const uniq=[];mist.forEach(m=>{if(!uniq.some(u=>u.w===m.w))uniq.push(m)});
      const bd=$('#board');if(bd)bd.style.display='none';
      const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
      const l1='جمعت '+plPt(score);
      const l2='جبت '+plAns(good)+' صح';
      const l2b='أطول سلسلة: '+plAns(bestStreak);
      const l3='أحسن نتيجة عندك: '+plPt(bestNow);
      shareLine='حيوان نبات جماد · '+title+' · '+l1+' · '+l2b+' · '+l3;
      el.insertAdjacentHTML('afterbegin',`<div class="panel" id="avCard" style="text-align:center;margin:0 0 8px;padding:12px 10px">
        <div class="big good" id="avT" style="font-size:17px">${title}</div>
        <div class="muted" id="avL" style="font-size:12.5px;margin-top:4px;line-height:1.75">${l1}<br>${l2}<br>${l2b}<br>${l3}</div>
        ${uniq.length?`<div class="muted" style="margin-top:8px;font-size:12.5px;line-height:1.9">غلطت في: ${uniq.slice(0,6).map(m=>m.w+' ('+m.ans+')').join(' · ')}</div>`:''}
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn" id="avA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
          <button class="btn alt" id="avSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
        </div>
      </div>`);
      const ra=$('#avA');if(ra)ra.onclick=()=>start();
      const sh=$('#avSh');if(sh)sh.onclick=()=>{try{shareResult('animveg',shareLine)}catch(_){}};
    };
    $('#op').innerHTML=K.map(k=>`<button class="btn" data-a="${k}" style="font-size:19px;padding:16px 4px;background:#2a1b4d;color:#fff;border:2px solid #5b3fa0">${k}</button>`).join('');
    $('#op').querySelectorAll('button').forEach(b=>b.onclick=()=>pick(b.dataset.a));
    tickStop=every(1000,()=>{if(over)return;left--;paintTime();if(left<=0)end()});
    window.__av=()=>({pick,ans:()=>ans,w:()=>cur,score:()=>score,over:()=>over,left:()=>left,mult:()=>mult,streak:()=>streak,good:()=>good,mist:()=>mist.slice(),fb:()=>($('#fb')?$('#fb').textContent:''),D,
      card:()=>{const e=$('#avCard');return e?e.innerText:''},
      cardFirst:()=>{const e=$('#avCard');return !!(e&&e.parentElement&&e.parentElement.firstElementChild===e)},
      share:()=>shareLine,best:()=>store.get('avbest',0),bestStreak:()=>bestStreak,
      finishNow:(n)=>{if(typeof n==='number')score=n;if(score>best)best=score;if(!over)end();return true},
      answer:(ok)=>{if(over||lock)return false;const k=ok?ans:K.find(x=>x!==ans);const b=el.querySelector('#op button[data-a="'+k+'"]');if(!b)return false;b.click();return true},
      tick:()=>{if(over)return false;left=1;return true}});
    paintHud();paintTime();next()};
  start();
});
