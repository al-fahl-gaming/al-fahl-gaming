/* ===== لغز الحروف والأرقام ===== */
add('crypt','لغز الحروف والأرقام','🔡','ألعاب ذكاء','كل حرف رقم، وخلّي الجمع صح',el=>{
  const q=s=>el.querySelector(s);
  const LET='ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>(AR[+c]===undefined?c:AR[+c])).join('');
  let session=0,solved=0;
  const start=()=>{
    let lv=store.get('cryptlv',0);
    const mk=()=>{
      const nd=3+(lv>2?1:0),dig=[0,1,2,3,4,5,6,7,8,9];
      for(;;){
        const a=Math.floor(Math.pow(10,nd-1)+Math.random()*9*Math.pow(10,nd-1));
        const b=Math.floor(Math.pow(10,nd-1)+Math.random()*9*Math.pow(10,nd-1));
        const c=a+b;
        const s=new Set((''+a+b+c).split(''));
        if(s.size<=9&&s.size>=5){
          const ds=[...s].sort(()=>Math.random()-.5);
          const ls=[...LET].sort(()=>Math.random()-.5).slice(0,ds.length);
          const m={};ds.forEach((d,i)=>m[d]=ls[i]);
          const enc=n=>(''+n).split('').map(d=>m[d]).join('');
          return {A:enc(a),B:enc(b),C:enc(c),a,b,c,letters:ls,sol:Object.fromEntries(ds.map((d,i)=>[ls[i],+d]))}
        }
      }
    };
    const P=mk();
    const val={};
    let sel=P.letters[0],won=false,msg='',hints=0,t0=Date.now(),sec=0,rec=false,scored=false,frozen=false;
    let sc=session,best=store.get('cryptbest',0),total=store.get('cryptsolved',0);
    const num=w=>{let n=0;for(const ch of w){if(val[ch]===undefined)return null;n=n*10+val[ch]}return n};
    const full=()=>P.letters.every(l=>val[l]!==undefined);
    const dup=()=>{const u=Object.values(val);return new Set(u).size!==u.length};
    const check=()=>{
      if(!full())return false;
      if(dup())return false;
      if([P.A,P.B,P.C].some(w=>val[w[0]]===0))return false;
      return num(P.A)+num(P.B)===num(P.C);
    };
    const paintHud=()=>{const h=q('#crh');if(!h)return;
      h.innerHTML='<span>مستوى <b class="gold">'+ar(lv+1)+'</b></span>'+
        '<span>نقاط <b class="good" id="crsc">'+ar(sc)+'</b></span>'+
        '<span>وقت <b class="gold" id="crtm">'+ar(sec)+'</b></span>'+
        '<span>أفضل <b class="gold">'+ar(best)+'</b></span>'};
    const shareLine=()=>'حليت '+ar(solved)+' لغز في «لغز الحروف والأرقام» 🧩\nأحسن نتيجة: '+ar(best)+' نقطة · المستوى '+ar(lv+1);
    const card=()=>{
      const c=q('#crcard');if(!c)return;
      if(scored)return;scored=true;
      const secs=Math.max(1,Math.round((Date.now()-t0)/1000));
      const pts=Math.max(20,Math.round(200-secs*4-hints*40));
      sc+=pts;session=sc;
      const prevBest=best;
      if(pts>prevBest){best=pts;rec=true;store.set('cryptbest',pts)}
      solved++;total++;store.set('cryptsolved',total);
      lv++;store.set('cryptlv',lv);
      c.style.display='';
      c.innerHTML='<div class="big good">صح! الجمع ظبط</div>'+
        '<div style="margin-top:6px">+<b class="gold">'+ar(pts)+'</b> نقطة</div>'+
        '<div class="muted" style="margin-top:4px">خلصتها في '+ar(secs)+' ثانية'+(hints?(' · تلميح '+(hints===1?'واحد':ar(hints))):'')+'</div>'+
        '<div class="muted" style="margin-top:2px">حليت <b class="good">'+ar(solved)+'</b> لغز ورا بعض · إجمالي <b class="gold">'+ar(total)+'</b> لغز</div>'+
        '<div class="muted" style="margin-top:2px">'+(rec?'🏆 رقم جديد':(prevBest>0?('أفضل نتيجة قبل كده: '+ar(prevBest)+' نقطة'):'لسه مفيش رقم — كمّل'))+'</div>'+
        '<div class="row" style="gap:8px;margin-top:10px"><button class="btn" id="crnx" style="flex:1 1 0;white-space:nowrap;font-size:14px">لغز جديد</button>'+
        '<button class="btn alt" id="crsh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button></div>';
      const b=q('#crnx');if(b)b.onclick=()=>start();
      const s2=q('#crsh');if(s2)s2.onclick=()=>shareResult('crypt',shareLine());
      paintHud();
      try{c.scrollIntoView({block:'center'})}catch(e){}
    };
    const wire=()=>{
      el.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{if(won)return;sel=b.dataset.l;draw()});
      el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{
        if(won)return;
        val[sel]=+b.dataset.d;beep(420,.03);
        const nxt=P.letters.find(l=>val[l]===undefined);
        if(nxt)sel=nxt;
        draw();
        if(!won&&full()&&!check())msg='الجمع مش مظبوط، شوف الأرقام';
        if(!won&&full())draw();
      });
      const ht=q('#crht');
      if(ht)ht.onclick=()=>{if(won)return;
        const l=P.letters.find(x=>val[x]!==P.sol[x]);
        if(l){val[l]=P.sol[l];sel=l;hints++;msg='اتكشف حرف '+l;draw()}};
      const cl=q('#crcl');
      if(cl)cl.onclick=()=>{if(won)return;for(const k in val)delete val[k];sel=P.letters[0];msg='';draw()};
      const nx=q('#crnx2');
      if(nx)nx.onclick=()=>start();
    };
    const draw=()=>{
      won=check();
      if(won)msg='';
      const cnt={};Object.values(val).forEach(v=>cnt[v]=(cnt[v]||0)+1);
      const show=w=>[...w].map(ch=>'<span style="display:inline-block;min-width:20px;text-align:center;border-bottom:2px solid '+(ch===sel?'#ffd54a':'#4a3a70')+'"><span class="gold">'+ch+'</span><br><small style="font-size:12px;color:'+(cnt[val[ch]]>1?'#ff5252':'#fff')+'">'+(val[ch]===undefined?'·':ar(val[ch]))+'</small></span>').join(' ');
      el.innerHTML=
        '<div class="panel pop" id="crcard" style="display:none;text-align:center"></div>'+
        '<div class="panel" id="crh" style="display:flex;justify-content:space-around;gap:6px;font-size:13px;flex-wrap:wrap"></div>'+
        '<div class="panel" dir="ltr" style="text-align:center;font-size:19px;line-height:1.5;padding:6px">'+
          '<div>'+show(P.A)+'</div><div>+ '+show(P.B)+'</div><hr style="border-color:#4a3a70"><div>= '+show(P.C)+'</div></div>'+
        '<div class="row" style="justify-content:center;gap:4px;flex-wrap:wrap">'+
          P.letters.map(l=>'<button class="btn '+(l===sel?'':'alt')+'" data-l="'+l+'" style="flex:0 0 auto;width:auto;min-width:38px;padding:6px 8px;font-size:15px">'+l+(val[l]!==undefined?('='+ar(val[l])):'')+'</button>').join('')+'</div>'+
        '<div dir="ltr" style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px;max-width:300px;margin:8px auto">'+
          [0,1,2,3,4,5,6,7,8,9].map(d=>'<button class="btn" data-d="'+d+'">'+ar(d)+'</button>').join('')+'</div>'+
        '<div id="crm" style="text-align:center;font-size:13.5px;min-height:22px;padding:4px 0">'+
          (won?'':(msg||'كل حرف رقم مختلف. أول حرف في أي رقم مش صفر. اختار حرف وبعدين رقمه.'))+'</div>'+
        (won?'':'<div class="row" style="justify-content:center;gap:8px"><button class="btn alt" id="crht" style="flex:1">تلميح</button><button class="btn alt" id="crcl" style="flex:1">امسح الكل</button></div>');
      paintHud();wire();
      if(won){beep(900,.3);card()}
    };
    const tick=()=>{
      if(won||!el.isConnected)return;
      sec=Math.floor((Date.now()-t0)/1000);
      const t=q('#crtm');if(t)t.textContent=ar(sec);
    };
    window.__cr=()=>({P,val,set:(l,v)=>{val[l]=v;draw()},solve:()=>{P.letters.forEach(l=>{val[l]=P.sol[l]});draw()},
      won:()=>won,check,sel:()=>sel,dup:dup,full:full,msg:()=>{const m=q('#crm');return m?m.textContent:''},
      sc:()=>sc,best:()=>best,lv:()=>lv,hints:()=>hints,solved:()=>solved,total:()=>total,rec:()=>rec,
      hud:()=>{const h=q('#crh');return h?h.textContent:''},
      card:()=>{const c=q('#crcard');return !!c&&c.style.display!=='none'},
      cardText:()=>{const c=q('#crcard');return c?c.textContent:''},
      cardFirst:()=>{const c=q('#crcard');return !!c&&el.firstElementChild===c},
      hasShare:()=>!!q('#crsh'),share:()=>{const b=q('#crsh');if(b)b.click();return true},
      shareLine:()=>shareLine(),restart:()=>{start();return true},
      timer:()=>{const t=q('#crtm');return t?t.textContent:''},
      setSec:n=>{sec=n;const t=q('#crtm');if(t)t.textContent=ar(n)},
      freeze:b=>{frozen=!!b},tick:tick});
    every(1000,()=>{if(frozen)return;tick()});
    draw();
  };
  start();
});
