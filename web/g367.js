/* ===== رفع الأثقال ===== */
add('weightlift','رفع الأثقال','🏋️','ألعاب رياضة','القوة بتزيد وبتنقص على الشريط. دوس «ارفع» والمؤشر جوه المنطقة الخضرا عشان تشيل الوزن. كل رفعة صح بتزوّد ١٠ كيلو والأقراص بتكبر، و٣ محاولات غلط وتخرج',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]||c).join('');
  const KEY='fg_wl_best';
  const START=60,STEP=10,MAXW=200,MISS=3;
  let pos=0,dir=1,w=START,misses=0,lifted=0,over=false,win=false,msg='',timer=0,best=0,reps=0;
  try{best=+(localStorage.getItem(KEY)||0)||0}catch(e){best=0}

  const speed=()=>1.5+(w-START)/55;
  const zone=()=>Math.max(4,12-(w-START)/12);
  const plateH=()=>Math.round(16+(w-START)/(MAXW-START)*26);
  const plateC=()=>w<100?'#4caf50':(w<160?'#ffd54a':'#ef5350');

  const barbell=()=>{
    const h=plateH(),c=plateC(),y1=Math.round(29-h/2);
    return '<svg viewBox="0 0 330 58" width="100%" height="58" style="display:block">'+
      '<rect x="8" y="26" width="314" height="7" rx="3.5" fill="#cfc6ff" opacity=".55"/>'+
      '<rect x="96" y="'+y1+'" width="22" height="'+h+'" rx="6" fill="'+c+'"/>'+
      '<rect x="212" y="'+y1+'" width="22" height="'+h+'" rx="6" fill="'+c+'"/>'+
      '<rect x="80" y="'+(y1+4)+'" width="12" height="'+(h-8)+'" rx="4" fill="'+c+'" opacity=".72"/>'+
      '<rect x="238" y="'+(y1+4)+'" width="12" height="'+(h-8)+'" rx="4" fill="'+c+'" opacity=".72"/></svg>';
  };

  const paint=()=>{
    const nz=$('#wlN',el); if(!nz)return;
    nz.style.left=pos.toFixed(1)+'%';
    const z=zone();
    const zb=$('#wlZ',el);
    if(zb){zb.style.left=(80-z)+'%';zb.style.width=(z*2)+'%'}
    const sv=$('#wlSvg',el); if(sv)sv.innerHTML=barbell();
    const bar=$('#wlBar',el); if(bar)bar.style.width=Math.max(0,Math.min(100,(w-START)/(MAXW-START)*100))+'%';
    const wv=$('#wlW',el); if(wv)wv.textContent=ar(w);
    const hv=$('#wlH',el); if(hv)hv.textContent=ar(reps);
    const lv=$('#wlL',el); if(lv)lv.textContent=ar(MISS-misses);
    const bv=$('#wlB',el); if(bv)bv.textContent=ar(best||START);
    const ms=$('#wlM',el); if(ms)ms.textContent=msg||'ارفع والمؤشر جوه الأخضر';
  };

  const end=(won)=>{
    if(over)return;
    over=true;win=won;clearInterval(timer);
    if(lifted>best){best=lifted;try{localStorage.setItem(KEY,String(lifted))}catch(e){}}
    if(won){beep(880,.16,'sine',.1);confetti()}else{buzz(90);beep(180,.2,'square',.07)}
    const hb=$('#wlG',el);if(hb)hb.style.display='none';
    const bar=$('#wlTrack',el);if(bar)bar.style.display='none';
    const old=$('#wlCard',el);if(old)old.remove();
    const card=document.createElement('div');
    card.id='wlCard';card.className='panel';
    card.style.cssText='padding:14px;text-align:center;width:min(94vw,352px);box-sizing:border-box';
    card.innerHTML='<div style="font-size:20px;font-weight:800">'+(won?'وصلت لأعلى وزن في الجيم 🏆':'خلصت محاولاتك')+'</div>'+
      '<div class="muted" style="font-size:13.5px;margin-top:6px">أعلى وزن شلته '+ar(lifted)+' كيلو · رفعات صح '+ar(reps)+'</div>'+
      '<div class="muted" style="font-size:12.5px;margin-top:4px">محاولات غلط '+ar(misses)+' · أعلى وزن عدّيته '+ar(w)+' كيلو</div>'+
      '<div class="muted" style="font-size:12.5px;margin-top:2px">أحسن وزن عندك: '+ar(best)+' كيلو</div>'+
      '<div style="display:flex;gap:8px;margin-top:12px;justify-content:center;flex-wrap:wrap">'+
      '<button class="btn sm" id="wlA" style="font-size:15px">العب تاني</button>'+
      '<button class="btn sm alt" id="wlSh" style="font-size:15px">شارك نتيجتك</button></div>';
    el.insertBefore(card,el.firstElementChild);
    $('#wlA',el).onclick=()=>start();
    $('#wlSh',el).onclick=()=>shareResult('weightlift','شلت '+lifted+' كيلو في «رفع الأثقال» على الفحل جيمنج');
    paint();
  };

  const tick=()=>{
    if(over)return;
    pos+=dir*speed();
    if(pos>=100){pos=100;dir=-1}
    if(pos<=0){pos=0;dir=1}
    paint();
  };

  const tap=()=>{
    if(over)return false;
    const inZone=Math.abs(pos-80)<=zone();
    if(inZone){
      lifted=w;reps++;
      beep(600+Math.min(200,lifted)*2,.08,'sine',.06);
      if(w>=MAXW){paint();end(true);return true}
      w+=STEP;
      msg='رفعة صح — الوزن بقى '+ar(w)+' كيلو والمنطقة بتضيق';
      paint();return true;
    }
    misses++;
    buzz(60);beep(180,.12,'square',.05);
    if(misses>=MISS){msg='خلاص — محاولاتك خلصت';paint();end(false);return false}
    msg='رفعة غلط — فاضل '+ar(MISS-misses)+' محاولة';
    paint();return false;
  };

  const start=()=>{
    pos=0;dir=1;w=START;misses=0;lifted=0;reps=0;over=false;win=false;msg='';
    const old=$('#wlCard',el);if(old)old.remove();
    let ticks='';
    [60,100,140,180,200].forEach(m=>{ticks+='<span style="font-size:9.5px;color:#cfc6ff;opacity:.8">'+ar(m)+'</span>'});
    el.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:76vh;padding:4px 0">'+
      '<div class="panel" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 8px;font-size:12.5px;text-align:center;padding:8px 10px;width:min(94vw,352px);box-sizing:border-box">'+
      '<span>الوزن <b class="gold" id="wlW">٦٠</b> كجم</span>'+
      '<span>محاولات <b id="wlL">٣</b></span>'+
      '<span>رفعات صح <b id="wlH">٠</b></span>'+
      '<span>أحسن <b class="gold" id="wlB">٦٠</b></span></div>'+
      '<div id="wlSvg" style="width:min(90vw,330px)">'+barbell()+'</div>'+
      '<div id="wlTrack" style="width:min(90vw,330px)">'+
      '<div style="height:8px;border-radius:5px;background:rgba(255,255,255,.10);overflow:hidden"><div id="wlBar" style="height:100%;width:0;background:linear-gradient(90deg,#4caf50,#ffd54a,#ef5350);transition:width .12s"></div></div>'+
      '<div style="display:flex;justify-content:space-between;margin-top:1px">'+ticks+'</div></div>'+
      '<div style="position:relative;width:min(90vw,330px);height:52px;border-radius:15px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.13);overflow:hidden">'+
      '<div id="wlZ" style="position:absolute;top:0;bottom:0;left:68%;width:24%;background:rgba(63,174,122,.35);border-left:1px solid rgba(63,174,122,.7);border-right:1px solid rgba(63,174,122,.7)"></div>'+
      '<div id="wlN" style="position:absolute;top:5px;bottom:5px;width:6px;margin-left:-3px;border-radius:3px;background:#fff;box-shadow:0 0 10px rgba(255,255,255,.65);left:0%"></div></div>'+
      '<button class="btn" id="wlG" style="font-size:22px;padding:15px;width:min(88vw,330px);font-weight:800;background:linear-gradient(180deg,#ffd76a,#e8b32e);color:#2a1d00;border:1px solid rgba(0,0,0,.15)">ارفع</button>'+
      '<div class="panel" id="wlM" style="font-size:12.5px;padding:8px;min-height:34px;display:flex;align-items:center;justify-content:center;width:min(94vw,352px);box-sizing:border-box;text-align:center">ارفع والمؤشر جوه الأخضر</div></div>';
    const g=$('#wlG',el);if(g)g.onclick=()=>tap();
    paint();
    clearInterval(timer);
    timer=setInterval(tick,30);
    return true;
  };

  window.__wlx={
    st:()=>({pos:Math.round(pos),w,misses,lifted,reps,over,win,zone:Math.round(zone()*10)/10,best,speed:Math.round(speed()*100)/100,plate:plateH(),color:plateC()}),
    setPos:v=>{pos=v;paint();return pos},
    tap:()=>tap(),
    tick:n=>{for(let i=0;i<(n||1)&&!over;i++)tick();return Math.round(pos)},
    stop:()=>{clearInterval(timer);return true},
    card:()=>!!$('#wlCard',el),
    cardText:()=>{const c=$('#wlCard',el);return c?c.textContent:''},
    msg:()=>{const m=$('#wlM',el);return m?m.textContent:''},
    svg:()=>{const s=$('#wlSvg',el);return s?s.querySelectorAll('rect').length:0},
    barW:()=>{const b=$('#wlBar',el);return b?b.style.width:''},
    best:()=>best,
    reset:()=>{clearInterval(timer);return start()}
  };

  start();
});
