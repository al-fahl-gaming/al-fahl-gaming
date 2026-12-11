/* ===== قفزات الأرقام ===== */
add('jumpnum','قفزات الأرقام','🦘','ألعاب ذكاء','كل رقم بيقولك تقفز كام خانة، وصّل للهدف بأقل عدد قفزات',el=>{
  const q=s=>el.querySelector(s);
  const STAR='<svg viewBox="0 0 24 24" width="20" height="20" style="vertical-align:-3px"><path d="M12 2.2l2.9 6.2 6.8.9-5 4.7 1.3 6.8L12 17.4 6 20.8l1.3-6.8-5-4.7 6.8-.9z" fill="#ffd54a"/></svg>';
  const mvTxt=n=>n===1?'حركة واحدة':n===2?'حركتين':(n>=3&&n<=10)?n+' حركات':n+' حركة';
  const start=(N=5)=>{
    const nb=(g,i)=>{const r=Math.floor(i/N),c=i%N,v=g[i],o=[];
      for(const[dr,dc]of[[1,0],[-1,0],[0,1],[0,-1]]){const rr=r+dr*v,cc=c+dc*v;
        if(rr>=0&&cc>=0&&rr<N&&cc<N)o.push(rr*N+cc)}
      return o};
    const dist=(g,s)=>{const d=Array(N*N).fill(-1);d[s]=0;const qq=[s];
      while(qq.length){const i=qq.shift();for(const j of nb(g,i))if(d[j]<0){d[j]=d[i]+1;qq.push(j)}}
      return d};
    let g,min;
    for(let tries=0;tries<8000;tries++){
      g=Array.from({length:N*N},()=>1+Math.floor(Math.random()*(N-1)));
      g[N*N-1]=0;
      min=dist(g,0)[N*N-1];
      if(min>=(N===5?6:8)&&min<=(N===5?10:13))break;
    }
    if(!(min>0)){g=Array.from({length:N*N},()=>1);g[N*N-1]=0;min=dist(g,0)[N*N-1]}
    const KEY='jnbest'+N;
    let best=store.get(KEY,0),pos=0,path=[0],moves=0,won=false,hints=0,hintCell=-1;
    const hintNext=()=>{const t=dist(g,pos)[N*N-1];if(t<=0)return -1;
      for(const j of nb(g,pos))if(dist(g,j)[N*N-1]===t-1)return j;return -1};
    const showCard=()=>{
      const c=q('#jncard');if(!c)return;
      const clean=hints===0;
      const rec=clean&&(!best||moves<best);
      if(rec){best=moves;store.set(KEY,moves)}
      const extra=moves-min;
      const verdict=extra===0?'مثالي':(extra<=2?'قريب من الأقل':('زيادة '+extra+' عن الأقل'));
      c.style.display='';
      c.innerHTML='<div class="big good">كسبت!</div>'+
        '<div style="margin-top:6px">وصلت في <b class="gold">'+mvTxt(moves)+'</b></div>'+
        '<div class="muted" style="margin-top:4px">أقل عدد ممكن '+min+' · '+verdict+'</div>'+
        (clean?'':'<div class="muted" style="margin-top:2px">استخدمت تلميح '+hints+' مرة — الجولة مش محسوبة</div>')+
        '<div class="muted" style="margin-top:2px">'+(rec?'رقم قياسي جديد':(clean?('أفضل رقم ليك '+best):('أفضل رقم ليك '+(best||'—'))))+'</div>'+
        '<button class="btn" id="jnnw2" style="margin-top:10px;width:100%">لغز جديد</button>'+
        '<button class="btn alt" id="jnsh" style="margin-top:8px;width:100%">شارك نتيجتك</button>';
      const b=q('#jnnw2');if(b)b.onclick=()=>start(N);
      const sh=q('#jnsh');if(sh)sh.onclick=()=>{try{shareResult('jumpnum','وصلت في '+mvTxt(moves)+' في «قفزات الأرقام» 🦘 — الأقل '+min+' على شبكة '+N+'×'+N)}catch(e){}};
      try{c.scrollIntoView({block:'center'})}catch(e){}
    };
    const wire=()=>{
      el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>tap(+b.dataset.i));
      const un=q('#jnun');
      if(un)un.onclick=()=>{if(won||path.length<2)return;path.pop();pos=path[path.length-1];draw()};
      const rs=q('#jnrs');if(rs)rs.onclick=()=>{pos=0;path=[0];moves=0;won=false;draw()};
      const nw=q('#jnnw');if(nw)nw.onclick=()=>start(N);
      const sz=q('#jnsz');if(sz)sz.onclick=()=>start(N===5?6:5);
      const ht=q('#jnhint');if(ht)ht.onclick=()=>doHint();
    };
    const paintHud=()=>{const h=q('#jnh');if(!h)return;
      h.innerHTML='<span>حركاتك '+moves+'</span><span>الأقل '+min+'</span><span>'+(best?('أفضل ليك '+best):'أفضل ليك —')+'</span><span>تلميحات '+hints+'</span>'};
    const draw=()=>{
      won=pos===N*N-1;
      const reach=new Set(won?[]:nb(g,pos));
      const dd=dist(g,pos),left=dd[N*N-1];
      const cells=g.map((v,i)=>{
        const goal=i===N*N-1,me=i===pos,trail=path.indexOf(i)>-1&&!me,hint=(i===hintCell&&!me);
        const bg=me?'#ffb300':goal?'#1d3a2a':'#2a1b4d';
        const bd=me?'#ffe082':(reach.has(i)?'#66bb6a':'#5b3fa0');
        const fg=me?'#20122e':(goal?'#ffd54a':'#fff');
        const mark=goal?STAR:'';
        return '<button data-i="'+i+'" class="btn" style="aspect-ratio:1;padding:0;font-size:22px;font-weight:bold;background:'+bg+';border:2px solid '+(hint?'#ffd54a':bd)+';color:'+fg+';'+(hint?'box-shadow:0 0 0 3px #ffd54a,0 0 14px #ffd54a;':(trail?'box-shadow:inset 0 0 0 2px #ffb30055;':''))+'">'+mark+v+'</button>';
      }).join('');
      el.innerHTML=
        '<div class="panel pop" id="jncard" style="display:none;text-align:center"></div>'+
        '<div class="panel" id="jnh" style="display:flex;justify-content:space-around;gap:6px;font-size:13px;flex-wrap:wrap"></div>'+
        '<div dir="ltr" style="display:grid;grid-template-columns:repeat('+N+',minmax(0,1fr));gap:5px;max-width:340px;margin:0 auto">'+cells+'</div>'+
        '<div class="panel" id="jnm" style="text-align:center;font-size:13px;line-height:1.7"></div>'+
        '<div class="row" style="justify-content:center;gap:6px;flex-wrap:wrap">'+
          ((path.length>1&&!won)?'<button class="btn alt" id="jnun">رجوع</button>':'')+
          '<button class="btn alt" id="jnrs">من الأول</button>'+
          '<button class="btn alt" id="jnhint">تلميح</button>'+
          '<button class="btn" id="jnnw">لغز جديد</button>'+
          '<button class="btn alt" id="jnsz">'+(N===5?'جرّب 6×6':'ارجع 5×5')+'</button>'+
        '</div>';
      paintHud();
      const m=q('#jnm');
      if(m)m.innerHTML=won?'':('باقي على الأقل <b>'+mvTxt(left)+'</b> · الخانات الخضرا هي اللي تقدر تقفزلها');
      wire();
      if(won){showCard();paintHud()}
    };
    const doHint=()=>{
      if(won)return false;
      const i=hintNext();if(i<0)return false;
      hints++;hintCell=i;draw();
      setTimeout(()=>{if(hintCell===i){hintCell=-1;draw()}},2000);
      return true;
    };
    const tap=i=>{
      if(won)return;
      if(!nb(g,pos).includes(i))return;
      if(i===hintCell)hintCell=-1;
      pos=i;path.push(i);moves++;beep(450,.04);
      draw();
      if(pos===N*N-1)beep(900,.3);
    };
    window.__jn=()=>({g,N,min,nb,click:i=>{const b=q('[data-i="'+i+'"]');if(b)b.click()},
      won:()=>won,moves:()=>moves,pos:()=>pos,path:()=>path.slice(),
      left:()=>dist(g,pos)[N*N-1],best:()=>best,
      card:()=>{const c=q('#jncard');return !!c&&c.style.display!=='none'},
      cardText:()=>{const c=q('#jncard');return c?c.textContent:''},
      reach:()=>won?[]:nb(g,pos)});
    window.__jnx={
      st:()=>({N,min,moves,pos,won,hints,best,left:dist(g,pos)[N*N-1],goal:N*N-1,
        card:(()=>{const c=q('#jncard');return !!c&&c.style.display!=='none'})(),
        stored:(()=>{try{return store.get(KEY,0)}catch(e){return -1}})()}),
      click:i=>{const b=q('[data-i="'+i+'"]');if(b)b.click()},
      hint:()=>doHint(),
      hintCell:()=>hintCell,
      optimal:()=>hintNext(),
      reach:()=>won?[]:nb(g,pos),
      path:()=>path.slice(),
      cardText:()=>{const c=q('#jncard');return c?c.textContent:''},
      share:()=>{const b=q('#jnsh');if(b){b.click();return true}return false},
      reset:()=>start(N)};
    draw();
  };
  start();
});
