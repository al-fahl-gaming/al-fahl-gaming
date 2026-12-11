/* ===== إيه الرقم الجاي؟ ===== */
add('seq','إيه الرقم الجاي؟','➡️','ألعاب ذكاء','كمّل سلسلة الأرقام: 3 مستويات ووقت لكل سؤال ومساعدة وشرح القاعدة',el=>{
  const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const DIFFS=[['easy','سهل',0],['normal','عادي',20],['hard','صعب',12]];
  const TOT=10;
  let GEN=0;

  const gen=(d)=>{
    const lin=()=>{const s=R(1,20),k=R(2,6);return[Array.from({length:6},(_,i)=>s+k*i),'بيزيد '+k+' كل مرة']};
    const down=()=>{const s=R(50,99),k=R(2,6);return[Array.from({length:6},(_,i)=>s-k*i),'بينقص '+k+' كل مرة']};
    const mul=()=>{const s=R(1,4),m=R(2,3);return[Array.from({length:6},(_,i)=>s*Math.pow(m,i)),'بيتضرب في '+m+' كل مرة']};
    const sq=()=>[Array.from({length:6},(_,i)=>(i+1)*(i+1)),'كل رقم هو عدد مضروب في نفسه'];
    const fib=()=>{const x=R(1,4),y=R(1,4);const a=[x,y];for(let i=2;i<6;i++)a.push(a[i-1]+a[i-2]);return[a,'كل رقم = مجموع الرقمين اللي قبله']};
    const grow=()=>{const s=R(1,5),k=R(1,3),e=R(1,2);const a=[s];for(let i=1;i<6;i++)a.push(a[i-1]+k+e*(i-1));return[a,'الفرق بين الأرقام نفسه بيكبر']};
    const cube=()=>[Array.from({length:6},(_,i)=>(i+1)*(i+1)*(i+1)),'كل رقم هو عدد مضروب في نفسه مرتين'];
    const two=()=>{const x=R(2,9),y=R(2,9);const a=[];for(let i=0;i<6;i++)a.push(i%2?y+Math.floor(i/2)*3:x+Math.floor(i/2)*2);return[a,'سلسلتين متداخلين: الأماكن الفردية والزوجية']};
    const zig=()=>{const s=R(10,30),k=R(2,5);const a=[s];for(let i=1;i<6;i++)a.push(a[i-1]+(i%2?k:-k));return[a,'بيزيد '+k+' وبعدين ينقص '+k+' بالتبادل']};
    const doublep=()=>{const s=R(1,3),c=R(1,3);const a=[s];for(let i=1;i<6;i++)a.push(a[i-1]*2+c);return[a,'كل رقم = اللي قبله × 2 + '+c]};
    const pool=d==='easy'?[lin,down,mul]:d==='hard'?[grow,cube,two,zig,doublep]:[lin,mul,sq,fib,grow];
    const f=pool[R(0,pool.length-1)];
    const [a,why]=f();
    const ans=a[5],shown=a.slice(0,5);
    const o=[ans];
    [ans+1,ans-1,ans+2,ans-2,ans+3,ans+10].forEach(v=>{if(!o.includes(v)&&o.length<4)o.push(v)});
    let k=4;while(o.length<4){if(!o.includes(ans+k))o.push(ans+k);k++}
    return{shown,ans,why,o:shuffle(o)}};

  const start=()=>{const my=++GEN;
    let diff='normal';try{const d=store.get('seqdiff','');if(d==='easy'||d==='normal'||d==='hard')diff=d}catch(e){}
    const QT=DIFFS.find(x=>x[0]===diff)[2];
    let q=0,sc=0,over=false,cur=null,tleft=QT,combo=0,helped=false,frozen=false,lastMsg='';
    let bestcombo=0,best=0;
    try{bestcombo=+store.get('seqstreak',0)||0;best=+store.get('seqbest',0)||0}catch(e){}

    const bar=()=>{const b=$('#sqbar');if(b)b.style.width=(QT>0?Math.round(Math.max(0,tleft)/QT*100):0)+'%';
      const t=$('#sqtl');if(t)t.textContent=QT>0?('الوقت '+tleft+' ثانية'):'من غير مؤقت';};
    const hud=()=>{const h=$('#sqhud');if(h)h.textContent='سؤال '+(q+1)+'/'+TOT+' · صح '+sc+' · متتالي '+combo+' · الأفضل '+best};
    const stop=every(1000,()=>{if(my!==GEN||over||!cur||cur.lock||QT<=0||frozen)return;tleft--;bar();if(tleft<=0)timeout()});

    const drawShell=()=>{el.innerHTML=`<div class="panel" style="text-align:center;font-size:14px" id="sqhud"></div><div id="sqend"></div><div class="row" style="margin:0 0 4px">${DIFFS.map(([k,t])=>`<button class="btn sm" data-d="${k}" style="margin:2px;color:#fff;background:${diff===k?'#5e35b1':'#241640'};box-shadow:${diff===k?'inset 0 0 0 2px #b39ddb':'0 3px 0 #12082a'}">${t}</button>`).join('')}</div><div class="panel" style="padding:8px 10px;text-align:center"><div style="height:8px;background:#241640;border-radius:4px;overflow:hidden"><div id="sqbar" style="height:100%;width:100%;background:linear-gradient(90deg,#66bb6a,#ffd54a)"></div></div><div class="muted" style="font-size:12px;margin-top:4px" id="sqtl"></div></div><div class="row" style="margin:0 0 6px"><button class="btn sm" id="sqh" style="color:#fff;background:#2a1b4d;box-shadow:0 3px 0 #12082a">مساعدة</button></div><div class="panel" style="text-align:center"><div class="muted" style="font-size:13px">كمّل السلسلة</div><div class="big gold" id="sqs" dir="ltr" style="font-size:26px;line-height:1.5"></div><div id="sqm" style="font-size:13px;margin-top:6px"></div><button class="btn" id="sqn" style="display:none;margin-top:8px">التالي</button></div><div id="sqo" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px"></div>`;
      $$('[data-d]',el).forEach(b=>listen(b,'click',()=>{try{store.set('seqdiff',b.dataset.d)}catch(e){}start()}));
      const h=$('#sqh');if(h)listen(h,'click',()=>hint());
      const n=$('#sqn');if(n)listen(n,'click',()=>go());
      bar()};

    const newQ=()=>{cur=gen(diff);cur.lock=false;helped=false;tleft=QT;
      const s=$('#sqs');if(s)s.innerHTML=cur.shown.join(' ، ')+' ، <b class="gold">؟</b>';
      const o=$('#sqo');if(o)o.innerHTML=cur.o.map(v=>`<button class="btn sqo" data-v="${v}" style="font-size:24px;padding:14px 0;background:#2a1b4d;color:#fff;border:2px solid #5b3fa0">${v}</button>`).join('');
      $$('.sqo',el).forEach(b=>listen(b,'click',()=>pick(+b.dataset.v)));
      const m=$('#sqm');if(m)m.innerHTML='';
      const n=$('#sqn');if(n)n.style.display='none';
      const h=$('#sqh');if(h){h.style.display='';h.disabled=false}
      hud();bar()};

    const hint=()=>{if(over||!cur||cur.lock||helped)return;helped=true;
      const m=$('#sqm');if(m)m.innerHTML='<span class="muted">القاعدة: '+cur.why+' · السؤال ده من غير نقطة</span>';
      const h=$('#sqh');if(h){h.disabled=true;h.style.opacity='.55'}};

    const finish=(ok,v)=>{cur.lock=true;
      if(ok&&!helped){sc++;combo++;if(combo>bestcombo){bestcombo=combo;try{store.set('seqstreak',bestcombo)}catch(e){}}}
      else if(!ok){combo=0}
      beep(ok?800:200,.08);
      $$('.sqo',el).forEach(b=>{const bv=+b.dataset.v;if(bv===cur.ans)b.style.background='#2e7d32';else if(bv===v)b.style.background='#c62828'});
      const m=$('#sqm');
      const head=ok?'<b class="good">صح</b>':'<b class="bad">غلط</b>';
      if(m)m.innerHTML=head+' · الرقم الصح '+cur.ans+(helped?' · بمساعدة':'')+'<br><span style="font-size:12.5px;opacity:.92">القاعدة: '+cur.why+'</span>';
      lastMsg=m?m.textContent:'';
      const n=$('#sqn');if(n)n.style.display='';
      const h=$('#sqh');if(h)h.style.display='none';
      hud()};

    const pick=v=>{if(over||!cur||cur.lock)return;finish(v===cur.ans,v)};

    const timeout=()=>{if(over||!cur||cur.lock)return;cur.lock=true;combo=0;beep(180,.12);
      $$('.sqo',el).forEach(b=>{if(+b.dataset.v===cur.ans)b.style.background='#2e7d32'});
      const m=$('#sqm');
      if(m)m.innerHTML='<b class="bad">خلص الوقت</b> · الرقم الصح '+cur.ans+'<br><span style="font-size:12.5px;opacity:.92">القاعدة: '+cur.why+'</span>';
      lastMsg=m?m.textContent:'';
      const n=$('#sqn');if(n)n.style.display='';
      const h=$('#sqh');if(h)h.style.display='none';
      hud()};

    const go=()=>{if(my!==GEN||frozen)return;if(q+1>=TOT){end();return}q++;newQ()};

    const end=()=>{if(over)return;over=true;stop();
      if(sc>best){best=sc;try{store.set('seqbest',sc)}catch(e){}}
      beep(700,.3);hud();
      const e=$('#sqend');
      if(e){e.innerHTML=`<div class="panel pop" style="text-align:center"><div class="big good">نتيجتك ${sc} من ${TOT}</div><div class="muted">أحسن نتيجة ${best} · أطول متتالي ${bestcombo}</div><button class="btn" id="sqw" style="margin-top:8px">العب تاني</button><button class="btn alt" id="sqsh" style="margin-top:8px">شارك نتيجتك</button></div>`;
        const w=$('#sqw');if(w)listen(w,'click',()=>start());
        const sh=$('#sqsh');if(sh)listen(sh,'click',()=>shareResult('seq','جبت '+sc+'/'+TOT+' في «إيه الرقم الجاي؟»'))}};

    window.__sq=()=>({cur:()=>cur,gen,pick,hint,go,diff:()=>diff,qt:()=>QT,sc:()=>sc,q:()=>q,over:()=>over,
      combo:()=>combo,bestcombo:()=>bestcombo,helped:()=>helped,time:()=>tleft,setTime:v=>{tleft=v;bar()},
      freeze:()=>{frozen=true;stop()},endNow:()=>end(),last:()=>lastMsg,hud:hud,
      options:()=>$$('.sqo',el).map(b=>+b.dataset.v),nextVisible:()=>{const b=$('#sqn');return !!b&&b.style.display!=='none'}});

    drawShell();newQ()};
  start();
});
