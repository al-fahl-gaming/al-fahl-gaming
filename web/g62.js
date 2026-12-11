/* ===== كلمات بتنزل ===== */
add('fallword','كلمات بتنزل','⌨️','ألعاب كلمات','اكتب الكلمة قبل ما توصل الأرض',el=>{
  const WORDS=['شمس','قمر','بحر','نهر','جبل','باب','كتاب','قلم','مدرسة','سيارة','طيارة','قطة','أسد','حصان','تفاح','موز','عنب','برتقال','شاي','قهوة','لبن','خبز','صباح','مساء','سماء','نجمة','وردة','شجرة','بيت','شباك','مفتاح','ساعة','تليفون','كورة','لعبة','صديق','عيلة','مصر','القاهرة','النيل','هرم','جمل','صحرا','مطر','ثلج','ريح','نار','مية','ورقة','حقيبة','طاولة','كرسي','مطبخ','شارع','سوق','مسجد','حديقة','مستشفى','دكتور','معلم','طالب','رياضة','موسيقى','فيلم','رحلة','سفر','مطار','قطر','بنك','فلوس','هدية','فرحة'];
  const norm=s=>s.trim().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
  const H=300;
  let tickStop=null;
  const start=()=>{
    if(tickStop){tickStop();tickStop=null}
    let words=[],score=0,lives=3,streak=0,longest=0,spawnT=700,done=false;
    const best=store.get('fwbest',0);
    let shareLine='';
    const plPt=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':(n<=10?n+' نقاط':n+' نقطة');
    const plWord=n=>n===0?'ولا كلمة':n===1?'كلمة واحدة':n===2?'كلمتين':(n<=10?n+' كلمات':n+' كلمة');
    el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>نقاط <b class="gold big" id="fs">0</b></span><span>أرواح <b class="gold big" id="fl">3</b></span><span>سلسلة <b class="gold big" id="fk">0</b></span><span>أحسن <b class="gold big" id="fbst">${best}</b></span></div>
      <div id="fa" style="position:relative;height:${H}px;background:#120a2a;border-radius:12px;overflow:hidden"><div id="dz" style="position:absolute;bottom:0;left:0;right:0;height:4px;background:#e53935;transition:background .2s"></div></div>
      <input id="fi" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="اكتب الكلمة هنا" style="width:100%;box-sizing:border-box;margin-top:10px;font-size:18px;text-align:center;padding:12px;border-radius:12px;border:2px solid #5e35b1;background:#1c1238;color:#fff;outline:none">
      <div id="fb" class="muted" style="text-align:center;font-size:14px;margin-top:8px;min-height:20px"></div>
      <div id="end" style="margin-top:10px"></div>`;
    const area=$('#fa'),inp=$('#fi'),dz=$('#dz');
    const level=()=>1+Math.floor(score/50);
    const paint=()=>{$('#fs').textContent=score;$('#fl').textContent=lives;$('#fk').textContent=streak};
    const info=(msg,cls)=>{const i=$('#fb');if(!i)return;i.className='muted '+(cls||'');i.textContent=msg};
    const infoDefault=()=>{if(done)return;info('مستوى '+level()+' · الكلمة اللي توصل الخط الأحمر بتاخد روح')};
    const spawn=(fixed)=>{const w=fixed||WORDS[Math.floor(Math.random()*WORDS.length)];
      if(!fixed&&words.some(o=>o.w===w))return false;
      const AW=area.clientWidth||320;let x=8;
      for(let k=0;k<6;k++){const c=8+Math.random()*Math.max(10,AW-130);if(!words.some(o=>o.y<44&&Math.abs(o.x-c)<80)){x=c;break}}
      const d=document.createElement('div');d.textContent=w;
      d.style.cssText='position:absolute;padding:4px 10px;border-radius:14px;background:#5e35b1;color:#fff;font-size:17px;white-space:nowrap;box-shadow:0 2px 6px #0006';
      d.style.left=x+'px';d.style.top='-26px';area.appendChild(d);words.push({w:w,y:-26,x:x,d:d});return true};
    const clearAll=()=>{words.forEach(o=>o.d.remove());words=[]};
    const hit=v=>{const i=words.findIndex(o=>norm(o.w)===v);if(i<0)return false;words[i].d.remove();words.splice(i,1);return true};
    const good=()=>{streak++;longest=Math.max(longest,streak);const pts=10+Math.min(10,(streak-1)*2);score+=pts;beep(820,.05);paint();info('+'+pts+' · مستوى '+level(),'good');later(700,infoDefault)};
    const check=()=>{const v=norm(inp.value);if(!v)return;if(hit(v)){inp.value='';good()}
      else{inp.value='';streak=0;beep(180,.06);paint();inp.classList.remove('shake');void inp.offsetWidth;inp.classList.add('shake');later(450,()=>inp.classList.remove('shake'));info('مش موجودة · جرّب كلمة من اللي على الشاشة','bad');later(1300,infoDefault)}};
    listen(inp,'keydown',e=>{if(e.key==='Enter')check()});
    listen(inp,'input',()=>{const v=norm(inp.value);if(v&&hit(v)){inp.value='';good()}});
    const end=()=>{if(done)return;done=true;if(tickStop){tickStop();tickStop=null}
      clearAll();const rec=score>best;if(rec){store.set('fwbest',score);const bs=$('#fbst');if(bs)bs.textContent=score}
      inp.style.display='none';area.style.display='none';info('','muted');
      const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
      const l1='جمعت '+plPt(score);
      const l2='أطول سلسلة: '+plWord(longest);
      const l3='أحسن نتيجة عندك: '+plPt(Math.max(best,score));
      shareLine='كلمات بتنزل · '+title+' · '+l1+' · '+l2+' · '+l3;
      const ed=$('#end');if(ed)ed.innerHTML='';
      el.insertAdjacentHTML('afterbegin',`<div class="panel" id="fwCard" style="text-align:center;margin:0 0 8px;padding:12px 10px">
        <div class="big good" id="fwT" style="font-size:17px">${title}</div>
        <div class="muted" id="fwL" style="font-size:12.5px;margin-top:5px;line-height:1.75">${l1}<br>${l2}<br>${l3}</div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn" id="fwA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
          <button class="btn alt" id="fwSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
        </div></div>`);
      const rb=$('#fwA');if(rb)rb.onclick=start;
      const sb=$('#fwSh');if(sb)sb.onclick=()=>{try{shareResult('fallword',shareLine)}catch(e){}}};
    const step=()=>{if(done)return;
      spawnT-=33;const sp=0.8+Math.min(2.0,score/240);
      if(spawnT<=0&&words.length<6){spawnT=spawn()?Math.max(850,2300-score*6):300}
      let lost=0;
      for(let i=words.length-1;i>=0;i--){const o=words[i];o.y+=sp;o.d.style.top=o.y+'px';
        const warn=o.y>H-80;if(warn!==o.warn){o.warn=warn;o.d.style.background=warn?'#c62828':'#5e35b1'}
        if(o.y>H-24){o.d.remove();words.splice(i,1);lost++}}
      if(lost){lives=Math.max(0,lives-lost);beep(160,.2);dz.style.background='#fff';later(180,()=>{dz.style.background='#e53935'});paint();if(lives<=0)end()}};
    window.__fw=()=>({words:()=>words.map(o=>o.w),score:()=>score,lives:()=>lives,streak:()=>streak,longest:()=>longest,level:()=>level(),done:()=>done,type:v=>{inp.value=v;inp.dispatchEvent(new Event('input'))},spawn:spawn,clear:clearAll,sink:()=>{words.forEach(o=>{o.y=H+2;o.d.style.top=(H+2)+'px'})},best:()=>store.get('fwbest',0),
      card:()=>{const c=$('#fwCard');return c?c.innerText:''},
      cardFirst:()=>{const c=$('#fwCard');return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
      line:()=>shareLine,
      share:()=>{const b=$('#fwSh');if(b){b.click();return true}return false},
      endNow:()=>{end();return true}});
    tickStop=every(33,step);
    paint();infoDefault();if(inp.focus)setTimeout(()=>inp.focus(),60)};
  start();
});
