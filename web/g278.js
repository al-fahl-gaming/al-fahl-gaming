/* ===== حكاية الليلة ===== */
add('story','حكاية الليلة','🌙','ألعاب ذكاء','حكاية قصيرة بإيدك: اختار قراراتك وشوف هتوصل البيت ولا لأ — ٤ نهايات مختلفة بتتجمع واحدة واحدة',el=>{
  const T={
    s0:{t:'الساعة ١٢ ونص بالليل. خلصت شغلك في وسط البلد، وموبايلك فاضل فيه ٣٪ شحن. محتاج توصل البيت في شبرا.',c:[['تركب ميكروباص من الموقف','a1'],['تطلب عربية من التطبيق','b1'],['تمشي لحد محطة المترو','c1']]},
    a1:{t:'الميكروباص واقف ومليان، والسواق بيشاور على كرسي ضيق ويقول «اتفضل».',c:[['تركب وتستحمل','a2'],['تستنى اللي بعده','a3']]},
    a2:{t:'ركبت. في نص الطريق السواق دخل بنزينة ووقف يشتري حاجة، والوقت بيعدي.',c:[['تنزل تكمل مشي','e_bad'],['تفضل قاعد مستني','e_good']]},
    a3:{t:'استنيت ربع ساعة لحد ما جه ميكروباص تاني، وركبت واقف على الباب لحد شبرا.',c:[['تكمل للآخر','e_mid'],['تنزل قبل وتاخد توكتوك','e_mid2']]},
    b1:{t:'فتحت التطبيق. مكتوب «بندور على كابتن»، والعربية بتحسب وقت الانتظار.',c:[['تستنى الكابتن','b2'],['تلغي وتشوف حل تاني','c1']]},
    b2:{t:'جه كابتن قريب، بس بيقول إنه محتاج ١٠ دقايق بسبب الزحمة.',c:[['تستناه','e_good'],['تلغي وتمشي','e_bad']]},
    c1:{t:'وصلت المحطة ولقيت السلك مقفول — آخر قطار مشي قبل نص ساعة.',c:[['ترجع للموقف تاني','a1'],['تمشي على رجلك','c2']]},
    c2:{t:'مشيت في شارع فاضي، والنور بيقل كل ما تبعد، والموبايل فصل.',c:[['تكمل مشي','e_bad'],['تدور على تاكسي','e_mid2']]}
  };
  const END={
    e_good:{t:'وصلت البيت قبل ٢ بالليل، دخلت خدت دش ونمت مرتاح. الصبح صحيت فريش.',k:'نهاية حلوة',n:'وصلت بدرى'},
    e_mid:{t:'وصلت ٢ ونص، عييت تصحى الصبح وحسيت إن اليوم كله متلخبط.',k:'نهاية نص نص',n:'وصلت متأخر'},
    e_mid2:{t:'التوكتوك خد منك آخر فلوس في جيبك، بس وصلت. دخلت البيت وانت بتفكر في بكرة.',k:'نهاية نص نص',n:'التوكتوك'},
    e_bad:{t:'فضلت ماشي لحد ما لقيت نفسك تايه في شارع مش عارفه، والموبايل فصل. قعدت تستنى الفجر.',k:'نهاية وحشة',n:'تايه'}
  };
  const ORDER=['e_good','e_mid','e_mid2','e_bad'];
  let node='s0',ended=null,path=0,wasNew=false;
  let found=store.get('stends',{})||{};

  el.innerHTML=`<div class="panel" id="stprog" style="padding:9px 10px;margin:0 0 8px">
    <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;margin-bottom:6px"><span id="stcnt2">نهايات لقيتها: 0 من 4</span></div>
    <div style="display:flex;gap:6px;flex-wrap:wrap">${ORDER.map(k=>`<span class="stchip" data-e="${k}" style="flex:1 1 45%;text-align:center;font-size:11.5px;padding:5px 4px;border-radius:8px;background:rgba(255,255,255,.07);color:#9aa6c4">${END[k].n}</span>`).join('')}</div></div>
  <div class="panel" style="padding:14px 12px;min-height:190px;display:flex;flex-direction:column;justify-content:center">
    <div id="sttxt" style="font-size:17px;line-height:1.9;text-align:right"></div>
    <div id="stkind" style="text-align:center;margin-top:10px;font-size:14px" class="gold"></div></div>
  <div id="stch" style="margin-top:10px"></div>`;
  const txt=$('#sttxt',el),kindEl=$('#stkind',el),ch=$('#stch',el),cnt=$('#stcnt2',el);

  const foundN=()=>ORDER.filter(k=>found[k]).length;

  const chips=()=>{
    ORDER.forEach(k=>{
      const c=el.querySelector('.stchip[data-e="'+k+'"]');
      if(!c)return;
      if(found[k]){c.style.background='rgba(255,213,74,.20)';c.style.color='#ffd54a';c.style.fontWeight='800';c.textContent='✓ '+END[k].n}
      else{c.style.background='rgba(255,255,255,.07)';c.style.color='#9aa6c4';c.style.fontWeight='400';c.textContent=END[k].n}
    });
  };

  const dropCard=()=>{const c=$('#stc',el);if(c)c.remove()};

  const showCard=()=>{
    dropCard();
    const e=END[ended],n=foundN();
    const tail=n>=4?'🏆 جمعت كل النهايات الأربعة':(wasNew?'🏆 نهاية جديدة ضفتها للمجموعة':'لقيتها قبل كده · فاضل '+(4-n));
    el.insertAdjacentHTML('afterbegin',`<div class="panel pop" id="stc" style="text-align:center;padding:12px;margin:0 0 8px">
      <div class="big gold">${e.k}</div>
      <div style="font-size:15px;margin-top:4px">«${e.n}»</div>
      <div class="muted" style="font-size:12.5px;margin-top:4px">قرارات: <b class="gold">${path}</b> · نهايات لقيتها <b class="gold">${n}</b> من <b class="gold">4</b></div>
      <p class="muted" style="margin:6px 0 8px">${tail}</p>
      <div class="row" style="gap:8px;justify-content:center"><button class="btn" id="stw">العب تاني</button><button class="btn" id="stsh">شارك نهايتك</button></div></div>`);
    const w2=$('#stw',el);if(w2)w2.onclick=reset;
    const sh=$('#stsh',el);if(sh)sh.onclick=()=>shareResult('story','وصلت لـ«'+e.k+'» في «حكاية الليلة» بعد '+path+' قرارات على الفحل جيمنج');
  };

  const reset=()=>{node='s0';ended=null;path=0;wasNew=false;dropCard();render()};

  const render=()=>{
    const e=ended?END[ended]:null;
    txt.textContent=e?e.t:T[node].t;
    kindEl.textContent=e?e.k:'';
    ch.innerHTML='';
    if(!e){
      T[node].c.forEach((c,i)=>{
        const b=document.createElement('button');
        b.className='btn alt';
        b.style.cssText='width:100%;font-size:15px;padding:13px 10px;margin-bottom:8px;text-align:right';
        b.textContent=(i+1)+'. '+c[0];
        b.onclick=()=>pick(i);
        ch.appendChild(b);
      });
    }
    cnt.textContent='نهايات لقيتها: '+foundN()+' من 4';
    chips();
  };

  const pick=i=>{
    const c=T[node]&&T[node].c[i];if(!c)return false;
    path++;node=c[1];
    if(END[node]){ended=node;wasNew=!found[node];found[node]=1;store.set('stends',found);render();showCard();return true}
    render();return true;
  };

  window.__stdbg=()=>({node,ended,path,found:ORDER.filter(k=>found[k]),kind:ended?END[ended].k:null,text:(ended?END[ended].t:T[node].t).slice(0,30)});
  window.__stpick=i=>pick(i);
  window.__streset=reset;
  window.__stx={
    st:()=>({node,ended,path,found:ORDER.filter(k=>found[k]),count:foundN(),kind:ended?END[ended].k:'',name:ended?END[ended].n:'',
      card:!!$('#stc',el),share:!!$('#stsh',el),chips:el.querySelectorAll('.stchip[data-e]').length,
      on:el.querySelectorAll('.stchip[style*="255, 213, 74"]').length,
      cnt:$('#stcnt2',el).textContent,choices:ch.querySelectorAll('button').length,
      text:txt.textContent.slice(0,26)}),
    pick:i=>pick(i),
    reset:reset,
    dismiss:dropCard,
    cardText:()=>{const c=$('#stc',el);return c?c.textContent:''}
  };
  render();
});
