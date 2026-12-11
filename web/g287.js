/* ===== لعبة الرسم والتخمين ===== */
add('pict','لعبة الرسم والتخمين','🖌️','ألعاب جماعية','واحد فيكم يمسك الموبايل ويرسم الكلمة، والباقي يخمنوا — 60 ثانية وأكبر عدد كلمات',el=>{
  const W=640,H=480,TAU=6.2831853;
  const WORDS=['شمس','قمر','بيت','عربية','شجرة','سمكة','قطة','طيارة','كوب','تفاحة','ساعة','مفتاح','نظارة','كرسي','باب','قلم','وردة','نار','جبل','مركب','دجاجة','فيل','سلم','قلم رصاص','سحابة','مطر','قلب','نجمة','تليفون','كورة','شباك','كوباية شاي','عيش','بحر','حصان','قطة بترقص','راجل بيجري','عربية إسعاف','برج','قزازة'];
  const COLORS=['#111111','#e63946','#2a9d8f','#f4a261','#3a86ff','#9b5de5'];
  let best=store.get('pictbest',0)||0,prevBest=best,showWord=true,activePointer=null,deadline=0;
  let st='ready',left=60,score=0,word='',pool=[],strokes=[],cur=null,color=COLORS[0],size=8,erasing=false,paused=false,msg='واحد يمسك الموبايل ويبدأ يرسم — والباقي يخمنوا بصوت عالي';

  el.innerHTML=`<section id="pictEnd" class="panel" hidden style="text-align:center;padding:16px">
    <strong class="gold" style="font-size:20px">خلص الوقت</strong>
    <div id="pictScore" style="margin:8px 0"></div><div id="pictRecord" class="muted"></div>
    <div style="display:flex;gap:8px;margin-top:12px">
      <button class="btn" id="pictAgain" style="flex:1;min-width:0;font-size:14px;padding:10px 4px">جولة جديدة</button>
      <button class="btn alt" id="pictShare" style="flex:1;min-width:0;font-size:14px;padding:10px 4px">شارك نتيجتك</button>
    </div></section><div id="pictPlay"><div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>الوقت <b class="gold" id="pct" style="font-size:19px">60</b></span>
    <span>كلمات <b class="gold" id="pcs" style="font-size:19px">0</b></span>
    <span>أحسن <b id="pcb" style="font-size:19px">${best}</b></span></div>
  <div class="panel" id="pictClue" hidden style="margin:8px 0;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px">
    <b id="pictWord" style="min-width:0;overflow-wrap:anywhere"></b><button class="btn sm alt" id="pictToggle" style="white-space:nowrap" aria-controls="pictWord">اخفي الكلمة</button>
  </div>
  <div class="row"><canvas id="pcc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#fff;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="row" id="pcpal" style="display:flex;gap:8px;justify-content:center;max-width:400px;margin:8px auto 0;flex-wrap:wrap">
    ${COLORS.map(c=>`<button class="pcsw" data-c="${c}" style="width:34px;height:34px;border-radius:50%;border:3px solid #fff3;background:${c};cursor:pointer"></button>`).join('')}
    <button class="btn sm" id="pcer" style="padding:6px 10px;font-size:13px">ممحاة</button>
    <button class="btn sm" id="pcun" style="padding:6px 10px;font-size:13px">تراجع</button>
  </div>
  <div class="row" style="display:flex;gap:10px;max-width:400px;margin:8px auto 0">
    <button class="btn" id="pcgo" style="flex:1;font-size:19px;padding:13px">ابدأ</button>
    <button class="btn alt" id="pcok" style="flex:1;font-size:18px;padding:13px">صح</button>
    <button class="btn alt" id="pcsk" style="flex:1;font-size:18px;padding:13px">عدّي</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="pch" role="status">${msg}</div></div>`;
  const cv=$('#pcc',el),g=cv.getContext('2d'), q=id=>el.querySelector('#'+id);
  const setVisible=(e,v)=>{e.hidden=!v;e.style.display=v?(e.id==='pictClue'?'flex':''):'none'};
  q('pictAgain').onclick=()=>reset();
  q('pictShare').onclick=()=>shareResult('pict','خمنّا '+score+' كلمة في لعبة الرسم والتخمين');
  q('pictToggle').onclick=()=>{showWord=!showWord;upd()};

  const upd=()=>{
    const a=$('#pct',el);if(a)a.textContent=Math.max(0,Math.ceil(left));
    const b=$('#pcs',el);if(b)b.textContent=score;
    const c=$('#pcb',el);if(c)c.textContent=best||'—';
    setVisible(q('pictClue'),st==='play');
    q('pictWord').textContent=st==='play'&&showWord?word:'الكلمة مخفية';
    q('pictToggle').textContent=showWord?'اخفي الكلمة':'اظهر الكلمة';
    q('pcer').setAttribute('aria-pressed',String(erasing));
    const d=$('#pch',el);if(d)d.textContent=msg;
    const go=$('#pcgo',el);if(go){go.disabled=st==='play';go.style.opacity=st==='play'?'.45':'1'}
    const ok=$('#pcok',el),sk=$('#pcsk',el);
    [ok,sk].forEach(b=>{if(b){b.disabled=st!=='play';b.style.opacity=st!=='play'?'.45':'1'}});
  };

  const newWord=()=>{
    if(!pool.length){pool=shuffle(WORDS.slice())}
    word=pool.pop();
    strokes=[];cur=null;activePointer=null;redraw();upd();
  };

  const start=()=>{
    st='play';left=60;deadline=Date.now()+60000;score=0;pool=shuffle(WORDS.slice());prevBest=best=store.get('pictbest',0)||0;
    msg='ارسم الكلمة دي — والباقي يخمنوا';
    newWord();
  };
  const reset=()=>{
    st='ready';left=60;score=0;word='';strokes=[];cur=null;activePointer=null;paused=false;showWord=true;erasing=false;
    msg='واحد يمسك الموبايل ويبدأ يرسم، والباقي يخمنوا بصوت عالي';
    setVisible(q('pictEnd'),false);setVisible(q('pictPlay'),true);redraw();upd();
  };
  const endGame=()=>{
    if(st!=='play')return;
    st='over';left=0;cur=null;activePointer=null;
    const record=score>0&&score>prevBest;
    if(record){best=score;store.set('pictbest',score)}
    q('pictScore').textContent='الكلمات الصح: '+score;
    q('pictRecord').textContent=record?'أحسن نتيجة ليكم: '+score:prevBest?'أحسن نتيجة قبل كده: '+prevBest:'لسه مفيش نتيجة مسجلة';
    setVisible(q('pictPlay'),false);setVisible(q('pictEnd'),true);
  };

  const redraw=()=>{
    g.fillStyle='#ffffff';g.fillRect(0,0,W,H);
    g.lineCap='round';g.lineJoin='round';
    for(const s of strokes){
      if(s.pts.length===1){
        g.fillStyle=s.c;g.beginPath();g.arc(s.pts[0][0],s.pts[0][1],s.w/2,0,TAU);g.fill();
        continue;
      }
      g.strokeStyle=s.c;g.lineWidth=s.w;
      g.beginPath();g.moveTo(s.pts[0][0],s.pts[0][1]);
      for(let i=1;i<s.pts.length;i++)g.lineTo(s.pts[i][0],s.pts[i][1]);
      g.stroke();
    }
    draw();
  };

  const draw=()=>{
    if(st==='ready'){
      g.fillStyle='rgba(10,12,30,.72)';g.fillRect(0,H/2-64,W,128);
      g.fillStyle='#ffd86b';g.font='bold 34px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
      g.fillText('الرسم والتخمين',W/2,H/2-24);
      g.fillStyle='#eaf3ff';g.font='bold 19px system-ui,sans-serif';
      g.fillText('دوس «ابدأ» — هتظهر كلمة للراسم بس',W/2,H/2+16);
      g.fillStyle='#9fb6d8';g.font='bold 16px system-ui,sans-serif';
      g.fillText('60 ثانية · كل كلمة تتحسب لو حد عرفها',W/2,H/2+46);
      return;
    }

  };

  const toXY=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*(W/r.width),(e.clientY-r.top)*(H/r.height)]};
  cv.addEventListener('pointerdown',e=>{
    e.preventDefault();
    if(st!=='play'||activePointer!==null)return;
    activePointer=e.pointerId;
    const [x,y]=toXY(e);
    cur={c:erasing?'#ffffff':color,w:erasing?size*2.4:size,pts:[[x,y]]};
    strokes.push(cur);
    try{cv.setPointerCapture(e.pointerId)}catch(_){}
    redraw();
  });
  cv.addEventListener('pointermove',e=>{
    if(!cur||st!=='play'||activePointer!==e.pointerId)return;
    e.preventDefault();
    const [x,y]=toXY(e);
    cur.pts.push([x,y]);
    const n=cur.pts.length;
    if(n>=2){
      g.strokeStyle=cur.c;g.lineWidth=cur.w;g.lineCap='round';g.lineJoin='round';
      g.beginPath();g.moveTo(cur.pts[n-2][0],cur.pts[n-2][1]);g.lineTo(cur.pts[n-1][0],cur.pts[n-1][1]);g.stroke();
    }
  });
  const endStroke=e=>{if(activePointer===e.pointerId){cur=null;activePointer=null}};
  cv.addEventListener('pointerup',endStroke);
  cv.addEventListener('pointercancel',endStroke);
  cv.addEventListener('lostpointercapture',endStroke);

  $$('.pcsw',el).forEach(b=>b.addEventListener('click',()=>{color=b.dataset.c;erasing=false;msg='لون جديد، ارسم';upd()}));
  $('#pcer',el).addEventListener('click',()=>{erasing=!erasing;msg=erasing?'الممحاة شغالة':'رجعنا للقلم';upd()});
  $('#pcun',el).addEventListener('click',()=>{cur=null;activePointer=null;strokes.pop();redraw()});
  $('#pcgo',el).addEventListener('click',()=>{if(st!=='play')start()});
  $('#pcok',el).addEventListener('click',()=>{
    if(st!=='play')return;
    score++;msg='صح! كلمة تانية';newWord();upd();
  });
  $('#pcsk',el).addEventListener('click',()=>{
    if(st!=='play')return;
    msg='عدّيناها — كلمة تانية';newWord();upd();
  });

  every(100,()=>{
    if(paused||st!=='play')return;
    const remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));
    if(remaining!==left){left=remaining;upd()}
    if(left===0)endGame();
  });

  window.__pictdbg=()=>({st,left,score,word,best,strokes:strokes.length,color,erasing,size});
  window.__pictstart=()=>{start();draw();upd()};
  window.__pictok=()=>{if(st==='play'){score++;newWord();upd()}};
  window.__pictskip=()=>{if(st==='play'){newWord();upd()}};
  window.__picttick=n=>{for(let i=0;i<(n||1);i++){if(st==='play'){left--;if(left<=0){endGame();break}}}upd();draw()};
  window.__pictreset=reset;
  window.__pictpause=v=>{paused=!!v};

  reset();
});
