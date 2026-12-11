/* ===== كلمات البحث ===== */
add('wordsearch','كلمات البحث','🔎','ألعاب ذكاء','شبكة حروف فيها كلمات مخبية أفقي ورأسي ومائل — اختار الفئة والحجم، دوس على أول حرف وآخر حرف، والوقت بيتسجل',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const CATS=[
    {id:'animals',t:'حيوانات',w:['قطة','كلب','أسد','فيل','نمر','دب','ثعلب','أرنب','حصان','بقرة','جمل','خروف','ديك','بطة','نسر','غزال']},
    {id:'food',t:'فواكه وخضار',w:['تفاح','موز','عنب','تين','رمان','جزر','بصل','خيار','بطيخ','ليمون','فراولة','طماطم','مانجو','برتقال','كوسة','باذنجان']},
    {id:'home',t:'البيت',w:['باب','كرسي','طاولة','سرير','مرآة','ساعة','مفتاح','سجادة','وسادة','مصباح','ثلاجة','مروحة','شباك','مكنسة','ملعقة','رف']},
    {id:'nature',t:'الطبيعة',w:['بحر','جبل','نهر','شمس','قمر','نجم','مطر','سحاب','رمل','شجر','ورد','ريح','ثلج','برق','رعد','ضوء']},
    {id:'school',t:'المدرسة',w:['كتاب','قلم','دفتر','سبورة','مدرسة','فصل','معلم','حصة','واجب','امتحان','مسطرة','حاسبة','حقيبة','طالب','خريطة','جرس']},
    {id:'city',t:'المدينة',w:['شارع','ميدان','عمارة','مسجد','حديقة','سوق','محطة','كوبري','بنك','مستشفى','صيدلية','مطعم','فندق','تاكسي','باص','نافورة']},
    {id:'clothes',t:'الملابس',w:['قميص','بنطلون','جاكيت','حذاء','جورب','قبعة','وشاح','فستان','عباية','كاب','حزام','نظارة','جيبة','بلوزة','شورت','بدلة']},
    {id:'sport',t:'الرياضة',w:['كورة','سباحة','جري','تنس','ملاكمة','جمباز','مصارعة','هوكي','جولف','بولينج','رماية','تجديف','سباق','تدريب','ملعب','حكم']}
  ];
  const SIZES=[{id:'s',n:8,k:4,t:'٨×٨'},{id:'m',n:10,k:6,t:'١٠×١٠'},{id:'l',n:12,k:8,t:'١٢×١٢'}];
  const ALPHA='ابتثجحخدذرزسشصضطظعغفقكلمنهوية';
  const DIRS=[[0,1],[1,0],[1,1],[1,-1],[0,-1],[-1,0],[-1,-1],[-1,1]];
  let cat=store.get('ws_cat','animals'),size=store.get('ws_size','m');
  if(!CATS.some(c=>c.id===cat))cat='animals';
  if(!SIZES.some(s=>s.id===size))size='m';
  let N=10,K=6,grid=[],words=[],place=[],found=[],sel=-1,solved=false,msg='',hintsLeft=2,hintCell=-1,secs=0,timer=null;
  let total=0;
  try{total=+(localStorage.getItem('fg_ws_total')||0)||0}catch(e){total=0}

  const bestKey=()=>'wsbest_'+size;
  const bestTime=()=>store.get(bestKey(),0);

  const build=()=>{
    const S=SIZES.find(x=>x.id===size)||SIZES[1];
    const C=CATS.find(x=>x.id===cat)||CATS[0];
    N=S.n;K=S.k;
    let attempt=0;
    do{
      grid=new Array(N*N).fill('');
      words=[];place=[];
      const pool=C.w.slice().sort(()=>Math.random()-0.5);
      for(const w of pool){
        if(words.length>=K)break;
        if(w.length>N)continue;
        let done=false;
        for(let t=0;t<600&&!done;t++){
          const d=DIRS[rand(DIRS.length)];
          const r=rand(N),c=rand(N);
          const er=r+d[0]*(w.length-1),ec=c+d[1]*(w.length-1);
          if(er<0||er>=N||ec<0||ec>=N)continue;
          let good=true;
          for(let k=0;k<w.length;k++){
            const rr=r+d[0]*k,cc=c+d[1]*k;
            const cur=grid[rr*N+cc];
            if(cur&&cur!==w[k]){good=false;break}
          }
          if(!good)continue;
          const cells=[];
          for(let k=0;k<w.length;k++){
            const rr=r+d[0]*k,cc=c+d[1]*k;
            grid[rr*N+cc]=w[k];
            cells.push(rr*N+cc);
          }
          words.push(w);place.push(cells);done=true;
        }
      }
      attempt++;
    }while(words.length<K&&attempt<8);
    for(let i=0;i<N*N;i++)if(!grid[i])grid[i]=ALPHA[rand(ALPHA.length)];
    found=[];sel=-1;solved=false;msg='';hintsLeft=2;hintCell=-1;secs=0;
    if(timer){timer();timer=null}
    timer=every(1000,()=>{
      if(solved)return;
      secs++;
      const t=$('#wsTime');
      if(t)t.textContent=ar(secs)+' ث';
    });
  };

  const chip=(txt,attrs,cls)=>{
    return '<button class="btn sm '+cls+'" '+attrs+' style="font-size:11.5px;padding:6px 9px;margin:0;white-space:nowrap">'+txt+'</button>';
  };

  const paint=()=>{
    const g=$('#wsG');
    if(g){
      const fset={};
      found.forEach(w=>{const i=words.indexOf(w);if(i>=0)place[i].forEach(c=>fset[c]=1)});
      const fs=N<=8?17:(N<=10?15:13);
      let h='';
      for(let i=0;i<N*N;i++){
        const isF=!!fset[i],isSel=i===sel,isH=i===hintCell;
        h+='<button data-c="'+i+'" style="aspect-ratio:1;padding:0;border-radius:5px;border:1px solid '+(isH?'#ffd54a':'rgba(255,255,255,.09)')+';background:'+(isF?'#5b4a12':(isSel?'#3b3170':'#1a1538'))+';color:'+(isF?'#ffd54a':'#eae6ff')+';font-size:'+fs+'px;font-weight:700">'+grid[i]+'</button>';
      }
      g.innerHTML=h;
      g.style.gridTemplateColumns='repeat('+N+',1fr)';
    }
    const wl=$('#wsW');
    if(wl)wl.textContent=words.map(w=>found.indexOf(w)>=0?'✓ '+w:w).join(' · ');
    const cn=$('#wsC');
    if(cn)cn.textContent=ar(found.length)+'/'+ar(words.length);
    const tn=$('#wsT');
    if(tn)tn.textContent=ar(total);
    const bt=$('#wsB');
    if(bt)bt.textContent=bestTime()?ar(bestTime())+' ث':'—';
    const mg=$('#wsM');
    if(mg)mg.textContent=msg||'دوس على أول حرف وآخر حرف';
    const hb=$('#wsH');
    if(hb)hb.textContent='تلميح ('+ar(Math.max(0,hintsLeft))+')';
    document.querySelectorAll('.wsCat').forEach(b=>{const on=b.getAttribute('data-cat')===cat;b.style.background=on?'#ff6d00':'';b.style.color=on?'#171033':'';b.style.fontWeight=on?'800':'400'});
    document.querySelectorAll('.wsSize').forEach(b=>{const on=b.getAttribute('data-size')===size;b.style.background=on?'#ff6d00':'';b.style.color=on?'#171033':'';b.style.fontWeight=on?'800':'400'});
  };

  const finish=()=>{
    solved=true;total++;
    try{localStorage.setItem('fg_ws_total',String(total))}catch(e){}
    const prev=bestTime();
    if(secs>0&&(!prev||secs<prev)){try{store.set(bestKey(),secs)}catch(e){}}
    if(timer){timer();timer=null}
    beep(700,.08,'sine',.05);setTimeout(()=>beep(950,.12,'sine',.05),90);
    msg='لقيت كل الكلمات في '+ar(secs)+' ثانية!';
    paint();
    const box=$('#wsEnd');
    if(box)box.innerHTML='<div class="panel" style="padding:12px;text-align:center;margin-top:8px">'+
      '<div style="font-size:18px;font-weight:800">شبكة كاملة 🎉</div>'+
      '<div class="muted" style="font-size:12.5px;margin-top:5px">وقتك '+ar(secs)+' ثانية · أحسن وقت '+ar(bestTime())+' ث</div>'+
      '<button class="btn" id="wsN" style="margin-top:10px;font-size:15px;padding:10px;max-width:200px">شبكة جديدة</button></div>';
    const b=$('#wsN');if(b)b.onclick=()=>{build();paint();const bx=$('#wsEnd');if(bx)bx.innerHTML=''};
  };

  const tap=i=>{
    if(solved)return false;
    if(sel<0){sel=i;msg='';paint();return true}
    if(sel===i){sel=-1;paint();return true}
    const r0=(sel/N)|0,c0=sel%N,r1=(i/N)|0,c1=i%N;
    const dr=r1-r0,dc=c1-c0;
    const straight=(dr===0||dc===0||Math.abs(dr)===Math.abs(dc));
    if(!straight){msg='اختار حرفين على خط واحد';sel=i;paint();return false}
    const steps=Math.max(Math.abs(dr),Math.abs(dc));
    const sr=Math.sign(dr),sc=Math.sign(dc);
    let s='';
    for(let k=0;k<=steps;k++)s+=grid[(r0+sr*k)*N+(c0+sc*k)];
    const rev=s.split('').reverse().join('');
    const w=words.find(x=>found.indexOf(x)<0&&(x===s||x===rev));
    if(w){
      found.push(w);hintCell=-1;
      beep(640,.06,'sine',.05);
      msg='لقيت: '+w;
      sel=-1;paint();
      if(found.length===words.length)finish();
      return true;
    }
    msg='مش كلمة — جرب تاني';
    sel=i;paint();
    return false;
  };

  const hint=()=>{
    if(solved)return false;
    if(hintsLeft<=0){msg='مفيش تلميحات في الشبكة دي';paint();return false}
    const k=words.findIndex(w=>found.indexOf(w)<0);
    if(k<0)return false;
    hintsLeft--;
    hintCell=place[k][0];
    msg='أول حرف من «'+words[k]+'» نور';
    paint();
    return true;
  };

  const start=()=>{
    el.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;gap:7px;padding:2px 0">'+
      '<div class="panel" style="display:flex;gap:10px;font-size:12px;padding:6px 10px;white-space:nowrap;flex-wrap:wrap;justify-content:center">'+
        '<span>الوقت <b class="gold" style="font-size:13.5px" id="wsTime">٠ ث</b></span>'+
        '<span>لقيت <b class="gold" style="font-size:13.5px" id="wsC">٠/٦</b></span>'+
        '<span>أحسن <b style="font-size:13.5px" id="wsB">—</b></span>'+
        '<span>شبكات <b style="font-size:13.5px" id="wsT">٠</b></span></div>'+
      '<div class="row" style="gap:5px;justify-content:center;flex-wrap:wrap;width:min(96vw,344px);margin:0 auto">'+
        CATS.map(c=>chip(c.t,'data-cat="'+c.id+'"','wsCat')).join('')+'</div>'+
      '<div class="row" style="gap:5px;justify-content:center;flex-wrap:nowrap;width:min(96vw,344px);margin:0 auto">'+
        SIZES.map(s=>chip(s.t,'data-size="'+s.id+'"','wsSize')).join('')+
        '<button class="btn sm" id="wsH" style="font-size:11.5px;padding:6px 9px;margin:0;white-space:nowrap">تلميح (٢)</button></div>'+
      '<div id="wsG" style="display:grid;grid-template-columns:repeat(10,1fr);gap:2px;width:min(92vw,330px);background:#0f0c26;padding:4px;border-radius:10px;border:1px solid rgba(255,255,255,.12)"></div>'+
      '<div class="panel" id="wsW" style="font-size:12px;padding:7px 9px;width:min(92vw,330px);box-sizing:border-box;text-align:center;line-height:1.7">الكلمات</div>'+
      '<div class="panel" id="wsM" style="font-size:12px;padding:7px;min-height:30px;display:flex;align-items:center;justify-content:center;width:min(92vw,330px);box-sizing:border-box;text-align:center">دوس على أول حرف وآخر حرف</div>'+
      '<button class="btn sm" id="wsR" style="font-size:14px;padding:10px 18px;white-space:nowrap">شبكة جديدة</button>'+
      '<div id="wsEnd" style="width:min(92vw,330px)"></div></div>';
    const g=$('#wsG');
    g.addEventListener('pointerdown',e=>{
      const b=e.target.closest('[data-c]');
      if(!b)return;
      e.preventDefault();
      tap(+b.getAttribute('data-c'));
    });
    el.querySelectorAll('.wsCat').forEach(b=>b.onclick=()=>{
      cat=b.getAttribute('data-cat');
      try{store.set('ws_cat',cat)}catch(e){}
      build();const bx=$('#wsEnd');if(bx)bx.innerHTML='';paint();
    });
    el.querySelectorAll('.wsSize').forEach(b=>b.onclick=()=>{
      size=b.getAttribute('data-size');
      try{store.set('ws_size',size)}catch(e){}
      build();const bx=$('#wsEnd');if(bx)bx.innerHTML='';paint();
    });
    $('#wsH').onclick=()=>hint();
    $('#wsR').onclick=()=>{build();const bx=$('#wsEnd');if(bx)bx.innerHTML='';paint()};
    build();paint();
    return true;
  };

  el.__ws={
    st:()=>({N,K,cat,size,cells:grid.length,words:words.slice(),place:place.map(p=>p.slice()),found:found.slice(),sel,solved,msg,total,secs,hintsLeft,hintCell,best:bestTime()}),
    tap:i=>tap(i),
    hint:()=>hint(),
    find:w=>{const k=words.indexOf(w);if(k<0||found.indexOf(w)>=0)return false;const p=place[k];sel=p[0];tap(p[p.length-1]);return found.indexOf(w)>=0},
    setCat:c=>{cat=c;build();paint();return true},
    setSize:s=>{size=s;build();paint();return true},
    reset:()=>{build();paint();return true}
  };

  start();
});
