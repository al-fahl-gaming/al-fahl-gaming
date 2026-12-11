/* ===== كلمة اليوم (ووردل بالعربي) ===== */
add('wordle','خمّن الكلمة','🔤','ألعاب ذكاء','كلمة من 5 حروف وعندك 6 محاولات والألوان بتساعدك',el=>{
  const WORDS=('مدرسة مكتبة سيارة طيارة حديقة حقيبة مفتاح زجاجة ملعقة سفينة دجاجة طاولة نافذة مكنسة عصفور غزالة فراشة بطيخة تفاحة حمامة قرنفل كتابة رسالة مسطرة ممحاة مقلمة محفظة بحيرة مصباح مطرقة جريدة جزيرة قنبلة مزرعة مطبعة بوابة'+'ملحمة سينما ملاهي حيوان صالون كافيه بنزين جامعة جاسوس مواطن نتيجة مافيا دكتور بيتزا تركيز مشهور دقيقة ثانية ثواني ضفدعة ملاكم بطريق كلمات هانوي تكرار برافو رمضان سباحة مبرمج تورتة تصوير تنظيف بركان بيانو خياطة تسبيح طماطم ميدان كوبري محاسب عمارة عربية صاروخ سكينة فنجان مقلاة راديو طابعة سماعة عقارب روسيا تركيا فرنسا سوريا ليبيا لبنان كوريا كينيا جاموس نعناع برسيم زيتون ريحان بنفسج مسمار طيران مراية طاقية ملابس كنافة قطايف فانوس فرشاة مجداف كابتن تاكسي خريطة منقلة زاوية مساحة عشرات مليار مليون ميزان دقايق لحظات ذاكرة فزورة تلميح سلسلة كراسي ستارة مكواة غلاية صينية مغرفة شواية ملاعق مكانس شفاطة دباسة كشكول بلوزة جاكيت كوتشي عباية سلسال فستان شمسية شجرة نخلة وردة زهرة بقرة غرفة مطعم مسجد كنيسة قلعة مدينة قرية ساعة شمعة خيمة دراجة شاشة لوحة مظلة جوارب سروال نظارة طبيعة صخرة سحابة عاصفة رياضة مباراة شوكة طبخة بطاطس جزرة خيارة بصلة ثمرة موزة نحلة نملة ذبابة بعوضة ثعبان تمساح زرافة دلفين غوريلا سلحفاة حاسوب تلفزيون ثلاجة غسالة مروحة سجادة وسادة بطانية خزانة مكتبة شرفة سلالم مصعد محطة قطار طائرة حافلة شاحنة دراجة عجلة طريق جسور نفقة ميناء مطار موظف طبيب ممرضة مهندس مزارع نجارة حدادة سباك كهربا').split(' ').filter((w,i,a)=>w.length===5&&a.indexOf(w)===i&&[...w].every(c=>'ضصثقفغعهخحجشسيبلاتنمكطرةوزظدذ'.includes(c)));
  const KB=['ضصثقفغعهخحج','شسيبلاتنمكط','ئءؤرىةوزظد'.replace(/[ئءؤى]/g,'')+'ذ'];
  const ORD=['الأول','التاني','التالت','الرابع','الخامس'];
  const wstat=()=>`انتصارات ${store.get('wdwins',0)} · سلسلة ${store.get('wdstreak',0)} · أفضل سلسلة ${store.get('wdbeststreak',0)} · بنك ${String(WORDS.length).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])} كلمة`;
  const start=()=>{
    let W=WORDS[Math.floor(Math.random()*WORDS.length)];
    const lastW=store.get('wdlast','');if(W===lastW&&WORDS.length>1)W=WORDS[(WORDS.indexOf(W)+1)%WORDS.length];store.set('wdlast',W);
    let rows=[],cur='',over='',key={},msg='اكتب كلمة من 5 حروف',reveal=null,shake=null,won=false,hints=2;
    const known=['','','','',''];
    const W2=332,PAD=8,GAP=7,T=(W2-PAD*2-GAP*4)/5,H=PAD*2+T*6+GAP*5;
    const COL=['#455a64','#f9a825','#2e7d32'],COL2=['#546e7a','#ffb300','#43a047'];
    el.innerHTML=`<div id="wcard" class="panel pop" style="display:none"></div><div class="panel" style="text-align:center"><div id="wmsg">${msg}</div><div class="muted" id="wst" style="font-size:12px">${wstat()}</div><div id="wkn"></div></div><div style="display:flex;justify-content:center"><canvas id="wcv" width="${W2}" height="${Math.round(H)}" style="width:100%;max-width:300px;height:auto;display:block;border-radius:18px;box-shadow:0 10px 26px #00000055"></canvas></div><div dir="rtl" id="wkb" style="margin-top:10px"></div><div class="row" style="justify-content:center;gap:8px;margin-top:6px"><button class="btn sm" id="en" style="flex:2 1 0;white-space:nowrap;font-size:15px;margin:0">تأكيد</button><button class="btn sm alt" id="dl" style="flex:1 1 0;white-space:nowrap;font-size:15px;margin:0">مسح</button></div><div class="row" style="justify-content:center;gap:8px;margin-top:6px"><button class="btn sm alt" id="whint" style="flex:1 1 0;white-space:nowrap;font-size:15px;margin:0">لمحة</button><button class="btn sm alt" id="nw" style="flex:1 1 0;white-space:nowrap;font-size:15px;margin:0">كلمة جديدة</button></div><div id="wsh" style="margin-top:8px"></div>`;
    const cv=$('#wcv'),c2=cv.getContext('2d');
    const rr=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};
    const px=i=>PAD+(4-i)*(T+GAP), py=r=>PAD+r*(T+GAP);
    const score=(g)=>{const r=Array(5).fill(0),left=[...W];for(let i=0;i<5;i++)if(g[i]===W[i]){r[i]=2;left[i]=null}for(let i=0;i<5;i++)if(!r[i]){const j=left.indexOf(g[i]);if(j>=0){r[i]=1;left[j]=null}}return r};
    const paint=()=>{
      c2.clearRect(0,0,W2,H);
      const bg=c2.createLinearGradient(0,0,W2,H);bg.addColorStop(0,'#221a45');bg.addColorStop(1,'#120f27');c2.fillStyle=bg;rr(0,0,W2,H,18);c2.fill();
      c2.strokeStyle='rgba(255,255,255,.07)';c2.lineWidth=2;rr(1,1,W2-2,H-2,18);c2.stroke();
      for(let r=0;r<6;r++){
        let ox=0;
        if(shake&&shake.row===r){ox=Math.sin(shake.f*1.6)*5*(1-shake.f/8)}
        for(let i=0;i<5;i++){
          let ch='',st=-1,p=1;
          if(r<rows.length){ch=rows[r].g[i];st=rows[r].r[i]}
          else if(r===rows.length){ch=cur[i]||''}
          if(reveal&&reveal.row===r)p=reveal.p[i];
          const x=px(i)+ox,y=py(r);
          const sy=Math.abs(Math.cos(Math.PI*p));
          const shown=st>=0&&p>=0.5;
          c2.save();c2.translate(x+T/2,y+T/2);c2.scale(1,Math.max(sy,0.02));c2.translate(-(x+T/2),-(y+T/2));
          if(shown){
            const g2=c2.createLinearGradient(x,y,x,y+T);g2.addColorStop(0,COL2[st]);g2.addColorStop(1,COL[st]);
            c2.fillStyle=g2;rr(x,y,T,T,T*0.16);c2.fill();
            c2.fillStyle='rgba(255,255,255,.16)';rr(x+T*0.08,y+T*0.07,T*0.84,T*0.24,T*0.1);c2.fill();
          }else{
            c2.fillStyle=ch?'rgba(255,255,255,.10)':'rgba(255,255,255,.045)';rr(x,y,T,T,T*0.16);c2.fill();
            c2.strokeStyle=ch?'#ffd54a':'rgba(255,255,255,.16)';c2.lineWidth=ch?2.5:2;rr(x+1,y+1,T-2,T-2,T*0.16);c2.stroke();
          }
          if(ch){
            c2.fillStyle=shown?'#fff':'#f4efff';c2.font='bold '+Math.round(T*0.56)+'px system-ui,sans-serif';c2.textAlign='center';c2.textBaseline='middle';c2.direction='rtl';
            c2.fillText(ch,x+T/2,y+T/2+T*0.03);
          }
          c2.restore();
        }
      }
    };
    const KCOL=['#3b4553','#9a7613','#1f6b36'];
    const kb=()=>{$('#wkb').innerHTML=KB.map(r=>'<div style="display:flex;gap:4px;justify-content:center;margin-bottom:5px">'+[...r].map(c=>{const kk=key[c];const bg=kk!==undefined?KCOL[kk]:'rgba(255,255,255,.10)';const bd=kk!==undefined?'transparent':'rgba(255,255,255,.18)';return `<button data-k="${c}" style="flex:1 1 0;min-width:0;max-width:32px;height:38px;margin:0;padding:0;border-radius:8px;border:1px solid ${bd};background:${bg};color:#fff;font-size:16px;font-weight:700;font-family:inherit">${c}</button>`}).join('')+'</div>').join('');
      $$('button[data-k]',el).forEach(b=>listen(b,'click',()=>type(b.dataset.k)))};
    const msgTxt=(t)=>{const e=$('#wmsg');if(e)e.innerHTML=t};
    const wrefresh=()=>{const e2=$('#wst');if(e2)e2.innerHTML=wstat()};
    const shareLine=()=>{const head='الفحل جيمنج 🔤 '+(won?rows.length:'X')+'/6';
      const body=rows.map(r=>'\u200F'+r.r.map(v=>['⬛','🟨','🟩'][v]).join('')).join('\n');
      return head+'\n'+body};
    const showShare=()=>{const d=$('#wsh');if(!d)return;
      d.innerHTML='<button class="btn sm alt" id="wshr" style="width:100%">شارك نتيجتك</button>';
      $('#wshr').onclick=()=>shareResult('wordle',shareLine())};
    const hintNote=()=>hints===0?' · مفيش لمحات فاضلة':(hints===1?' · فاضل لك لمحة واحدة':' · فاضل لك لمحتين');
    const hintLabel=()=>{const b=$('#whint');if(!b)return;
      b.textContent=hints>0?'لمحة':'لمحة خلصت';
      b.disabled=hints<=0;
      if(hints<=0){b.style.opacity='0.5';b.style.borderColor='rgba(255,255,255,.10)'}};
    const hintStrip=()=>{const d=$('#wkn');if(!d)return;
      if(!known.some(x=>x)){d.innerHTML='';return}
      d.innerHTML='<div class="muted" style="font-size:11.5px;margin:4px 0 3px">حروف عرفتها من اللمحة</div><div style="display:flex;gap:5px;justify-content:center;direction:rtl">'+known.map(c=>'<div class="wkt" style="width:29px;height:33px;border-radius:8px;border:1.5px solid '+(c?'#ffd54a':'rgba(255,255,255,.13)')+';background:'+(c?'rgba(255,213,74,.15)':'rgba(255,255,255,.04)')+';color:#ffd54a;font-weight:800;font-size:17px;line-height:31px;text-align:center">'+(c||'')+'</div>').join('')+'</div>'};
    const showCard=(win)=>{
      const c=$('#wcard');if(!c)return;
      const best=store.get('wdbeststreak',0);
      c.style.display='';
      c.innerHTML='<div style="padding:10px;text-align:center"><div class="'+(win?'good':'bad')+'" style="font-size:20px;font-weight:800">'+(win?'كسبت!':'خلصت المحاولات')+'</div><div style="margin-top:6px;font-size:15px">الكلمة كانت <b style="letter-spacing:2px">'+W+'</b></div><div class="muted" style="font-size:12.5px;margin-top:5px">'+(win?(rows.length===1?'من أول محاولة':'في '+rows.length+' من 6'):'استخدمت 6 محاولات')+'</div><div class="muted" style="font-size:12.5px;margin-top:2px">أحسن سلسلة: '+best+'</div><button class="btn sm" id="wcn" style="width:100%;margin-top:9px">كلمة جديدة</button></div>';
      const nb=$('#wcn');if(nb)nb.onclick=()=>openGame('wordle');
      try{c.scrollIntoView({block:'center'})}catch(e){}
    };
    const type=c=>{if(over||reveal||cur.length>=5)return;cur+=c;beep(500,.02);paint()};
    const del=()=>{if(over||reveal)return;cur=cur.slice(0,-1);paint()};
    const shakeRow=()=>{let f=0;shake={row:rows.length,f:0};const st=()=>{shake.f=f;paint();f++;if(f<=8)later(16,st);else{shake=null;paint()}};st()};
    const hint=()=>{
      if(over||reveal)return false;
      if(hints<=0){msgTxt('مفيش لمحات فاضلة');return false}
      const free=[0,1,2,3,4].filter(i=>!known[i]&&!rows.some(r=>r.r[i]===2));
      if(!free.length){msgTxt('إنت عارف كل الحروف خلاص');return false}
      const i=free[Math.floor(Math.random()*free.length)];
      known[i]=W[i];hints--;
      hintLabel();hintStrip();beep(760,.05);
      msgTxt('الحرف <b>'+ORD[i]+'</b> هو <b>'+W[i]+'</b><span class="muted" style="font-size:12px">'+hintNote()+'</span>');
      return true;
    };
    const enter=()=>{
      if(over||reveal)return;
      if(cur.length<5){msgTxt('<span class="bad">لازم 5 حروف</span>');shakeRow();return}
      const r=score(cur),word=cur;
      rows.push({g:word,r});cur='';
      [...word].forEach((c,i)=>{key[c]=Math.max(key[c]===undefined?-1:key[c],r[i])});kb();
      reveal={row:rows.length-1,p:[0,0,0,0,0]};
      let f=0;
      const st=()=>{
        for(let i=0;i<5;i++)reveal.p[i]=Math.max(0,Math.min(1,(f-i*2)/8));
        paint();
        if(f===0)beep(520,.03);
        f++;
        if(f<17)later(16,st);
        else{
          reveal=null;paint();
          const win=word===W;
          beep(win?900:400,.08);
          if(win){
            over='برافو! الكلمة: '+W;msgTxt('');
            const s2=store.get('wdstreak',0)+1;store.set('wdstreak',s2);store.set('wdwins',store.get('wdwins',0)+1);if(s2>store.get('wdbeststreak',0))store.set('wdbeststreak',s2);
            won=true;wrefresh();showCard(true);showShare();
          }
          else if(rows.length>=6){
            over='خلصت المحاولات. الكلمة كانت: '+W;msgTxt('');
            store.set('wdstreak',0);won=false;wrefresh();showCard(false);showShare();
          }
          else{msg='محاولة '+(rows.length+1)+' من 6';msgTxt(msg)}
        }
      };
      st();
    };
    listen($('#en'),'click',enter);listen($('#dl'),'click',del);listen($('#nw'),'click',()=>openGame('wordle'));listen($('#whint'),'click',hint);
    window.__wd=()=>({W:()=>W,type,enter,del,rows:()=>rows,over:()=>over,WORDS,busy:()=>!!reveal,shake:()=>!!shake,
      hint,hi:()=>hint,hl:hints,known:()=>known.slice(),hints:()=>hints,
      card:()=>{const c=$('#wcard');return !!(c&&c.style.display!=='none')},
      cardText:()=>{const c=$('#wcard');return c?c.textContent.replace(/\s+/g,' ').trim():''}});
    kb();paint();hintLabel();
  };
  start();
});
