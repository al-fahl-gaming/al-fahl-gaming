/* ===== المربع السحري ===== */
add('magic','المربع السحري','✨','ألعاب ذكاء','حط الأرقام بحيث كل صف وعمود وقطر مجموعهم نفس الرقم — والوقت بيتحسب لحد ما تحلّه',el=>{
  const BASE={3:[[2,7,6],[9,5,1],[4,3,8]],4:[[16,3,2,13],[5,10,11,8],[9,6,7,12],[4,15,14,1]]};
  const tf=(m,k)=>{let a=m.map(r=>[...r]);const N=a.length;for(let i=0;i<(k&3);i++)a=a[0].map((_,c)=>a.map(r=>r[c]).reverse());if(k&4)a=a.map(r=>[...r].reverse());return a};
  const start=(N=3)=>{
    const sol=tf(BASE[N],Math.floor(Math.random()*8)),S=N*(N*N+1)/2;
    const keep=N===3?3:7;
    const idx=[...Array(N*N).keys()].sort(()=>Math.random()-.5).slice(0,keep);
    const fixed=Array(N*N).fill(false);idx.forEach(i=>fixed[i]=true);
    const g=sol.flat().map((v,i)=>fixed[i]?v:0);
    let sel=null,won=false,done=false,t=0,running=true,paused=false,rec=false;
    const bkey='mgbest'+N;
    let prevBest=+(store.get(bkey,0)||0),best=prevBest;
    const W=330,H=330,K=2,M=18,CS=(W-2*M)/N;
    let cv=null,ctx=null;
    const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    const lines=()=>{const L=[];for(let r=0;r<N;r++)L.push(Array.from({length:N},(_,c)=>r*N+c));for(let c=0;c<N;c++)L.push(Array.from({length:N},(_,r)=>r*N+c));L.push(Array.from({length:N},(_,i)=>i*N+i));L.push(Array.from({length:N},(_,i)=>i*N+N-1-i));return L};
    const verdict=()=>{const fast=N===3?25:60,ok=N===3?60:150;return t<=fast?'سريع جداً':(t<=ok?'وقت معقول':'خد وقتك')};
    const recLine=()=>rec?'أسرع حل ليك':(prevBest>0?'أسرع حل قبل كده: '+prevBest+' ثانية':'لسه مفيش وقت مسجل');
    const shareLine=()=>'لعبة المربع السحري: حلّيت مربع '+N+' في '+N+' في '+t.toFixed(1)+' ثانية في الفحل جيمنج';
    const check=()=>{
      const used=g.filter(x=>x);const cnt={};used.forEach(v=>cnt[v]=(cnt[v]||0)+1);
      const bad=new Set(),good=[];
      for(const L of lines()){const v=L.map(i=>g[i]);if(v.every(x=>x)){if(v.reduce((a,b)=>a+b,0)!==S)L.forEach(i=>bad.add(i));else good.push(L)}}
      g.forEach((v,i)=>{if(v&&cnt[v]>1)bad.add(i)});
      return {bad,good,win:g.every(x=>x)&&bad.size===0};
    };
    const paint=()=>{
      if(!ctx)return;
      const {bad,good}=check();
      ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W*K,H*K);ctx.setTransform(K,0,0,K,0,0);
      const bg=ctx.createRadialGradient(W/2,H*0.35,20,W/2,H/2,W*0.75);
      bg.addColorStop(0,'#2a1a52');bg.addColorStop(1,'#0e0a1c');
      rr(ctx,0,0,W,H,16);ctx.fillStyle=bg;ctx.fill();
      rr(ctx,M-7,M-7,W-2*M+14,H-2*M+14,12);ctx.fillStyle='rgba(255,255,255,.04)';ctx.fill();
      ctx.lineWidth=1.4;ctx.strokeStyle='rgba(255,213,79,.28)';ctx.stroke();
      for(let i=0;i<g.length;i++){
        const r=Math.floor(i/N),c=i%N,p=CS*0.075;
        const x=M+c*CS+p,y=M+r*CS+p,w=CS-2*p,h=CS-2*p;
        rr(ctx,x+2,y+3,w,h,9);ctx.fillStyle='rgba(0,0,0,.4)';ctx.fill();
        let g1,g2;
        if(fixed[i]){g1='#4a2f7a';g2='#2c1a4d'}
        else if(g[i]){g1='#3a2b62';g2='#241a3f'}
        else {g1='#241d38';g2='#171225'}
        const gr=ctx.createLinearGradient(x,y,x,y+h);gr.addColorStop(0,g1);gr.addColorStop(1,g2);
        rr(ctx,x,y,w,h,9);ctx.fillStyle=gr;ctx.fill();
        ctx.lineWidth=fixed[i]?2:1.3;ctx.strokeStyle=fixed[i]?'#ffd54f':'rgba(255,255,255,.16)';ctx.stroke();
        if(g[i]){
          ctx.direction='ltr';ctx.textAlign='center';ctx.textBaseline='middle';
          const fs=Math.round(CS*(String(g[i]).length>1?0.36:0.44));
          ctx.font='bold '+fs+'px system-ui,-apple-system,sans-serif';
          if(bad.has(i)){ctx.fillStyle='#ff6b6b'}
          else if(fixed[i]){ctx.fillStyle='#ffd54f';ctx.save();ctx.shadowColor='#ffb300';ctx.shadowBlur=10;ctx.fillText(String(g[i]),x+w/2,y+h/2+1);ctx.restore();ctx.fillStyle='#ffe9a8'}
          else{ctx.fillStyle='#e9e3ff'}
          ctx.fillText(String(g[i]),x+w/2,y+h/2+1);
          ctx.textBaseline='alphabetic';
        }else{
          ctx.beginPath();ctx.arc(x+w/2,y+h/2,CS*0.055,0,7);ctx.fillStyle='rgba(255,255,255,.18)';ctx.fill();
        }
        if(bad.has(i)){rr(ctx,x,y,w,h,9);ctx.lineWidth=2.6;ctx.strokeStyle='#ff5252';ctx.stroke()}
        if(sel===i){rr(ctx,x-3,y-3,w+6,h+6,12);ctx.lineWidth=3;ctx.strokeStyle='#ffd54f';ctx.stroke();
          ctx.save();ctx.globalAlpha=.3;ctx.lineWidth=7;ctx.stroke();ctx.restore()}
      }
      if(!won)good.forEach(L=>{
        const a=L[0],b=L[L.length-1];
        const ax=M+(a%N+0.5)*CS,ay=M+(Math.floor(a/N)+0.5)*CS;
        const bx=M+(b%N+0.5)*CS,by=M+(Math.floor(b/N)+0.5)*CS;
        ctx.save();ctx.strokeStyle='rgba(255,213,79,.55)';ctx.lineWidth=3;ctx.lineCap='round';
        ctx.shadowColor='#ffd54f';ctx.shadowBlur=10;
        ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.stroke();ctx.restore();
      });
      if(won){rr(ctx,M-9,M-9,W-2*M+18,H-2*M+18,14);ctx.lineWidth=3;ctx.strokeStyle='#ffd54f';ctx.stroke();
        ctx.save();ctx.globalAlpha=.4;ctx.lineWidth=8;ctx.stroke();ctx.restore()}
    };
    const upd=()=>{
      const a=$('#mgT',el);if(a)a.textContent=t.toFixed(1);
      const b=$('#mgB',el);if(b)b.textContent=best>0?best.toFixed(1):'—';
      const m=$('#mgm',el);
      if(m)m.textContent='استخدم كل رقم من 1 لـ '+(N*N)+' مرة واحدة. المجموع في كل صف وعمود والقطرين لازم يبقى '+S+'.';
    };
    const hideCard=()=>{
      const c=$('#mgEnd',el);if(c){c.style.display='none';c.innerHTML=''}
      const m=$('#mgm',el);if(m)m.style.display='';
      const pad=$('#mgPad',el);if(pad)pad.style.display='grid';
    };
    const showCard=()=>{
      const c=$('#mgEnd',el);if(!c)return;
      c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
        '<div class="big gold">مربع سحري</div>'+
        '<div class="big" style="margin-top:2px">'+verdict()+'</div>'+
        '<div class="big gold" style="margin-top:2px">حلّيته في '+t.toFixed(1)+' ثانية</div>'+
        '<div style="margin-top:4px;font-size:13px">المقاس: '+N+' في '+N+' — والمجموع '+S+'</div>'+
        '<div style="margin-top:4px;font-size:13px">'+recLine()+'</div>'+
        '<div class="row" style="gap:8px;margin-top:10px">'+
          '<button class="btn" id="mgAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">لغز جديد</button>'+
          '<button class="btn alt" id="mgSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
        '</div></div>';
      c.style.display='';
      const a=$('#mgAg',el);if(a)a.onclick=()=>start(N);
      const s=$('#mgSh',el);if(s)s.onclick=()=>shareResult('magic',shareLine());
      const m=$('#mgm',el);if(m)m.style.display='none';
      const pad=$('#mgPad',el);if(pad)pad.style.display='none';
      try{window.scrollTo(0,0)}catch(x){}
    };
    const finish=()=>{
      running=false;sel=null;
      if(t>0&&(prevBest<=0||t<prevBest)){rec=true;best=Math.round(t*10)/10;try{store.set(bkey,best)}catch(e){}}
      else best=prevBest;
      upd();showCard();
    };
    const sync=()=>{
      const {win}=check();won=win;
      const usedSet=new Set(g);
      $$('[data-n]',el).forEach(b=>{const n=+b.dataset.n;if(!n)return;b.style.opacity=usedSet.has(n)?'.4':'1'});
      upd();
      paint();
      if(won&&!done){done=true;finish()}
    };

    el.innerHTML=`<div id="mgEnd" style="display:none"></div>
    <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
      <span style="white-space:nowrap">الوقت <b class="gold" id="mgT" style="font-size:19px">0.0</b></span>
      <span style="white-space:nowrap;font-size:12px">أسرع حل <b class="gold" id="mgB" style="font-size:19px">—</b></span>
      <span style="white-space:nowrap;font-size:12px">المجموع <b class="gold" id="mgS" style="font-size:19px">${S}</b></span></div>
    <div class="row" style="justify-content:center;margin:6px auto 0"><button class="btn alt" id="sz" style="white-space:nowrap;font-size:15px;padding:9px 16px">${N===3?'اجرب 4 في 4':'ارجع 3 في 3'}</button></div>
    <canvas id="mgc" width="660" height="660" style="width:100%;max-width:340px;display:block;margin:6px auto;border-radius:16px"></canvas>
    <div id="mgPad" dir="ltr" style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;max-width:300px;margin:8px auto 0">${Array.from({length:N*N},(_,i)=>i+1).map(n=>'<button class="btn alt" data-n="'+n+'" style="padding:9px 0;margin:0;font-size:15px">'+n+'</button>').join('')}<button class="btn alt" data-n="0" style="padding:9px 0;margin:0;font-size:13px">مسح</button></div>
    <p class="muted" style="text-align:center" id="mgm"></p>
    <div class="row" style="justify-content:center"><button class="btn" id="nw">لغز جديد</button></div>`;

    cv=$('#mgc',el);ctx=cv?cv.getContext('2d'):null;
    if(cv)cv.addEventListener('click',ev=>{
      if(won)return;
      const b=cv.getBoundingClientRect();
      const x=(ev.clientX-b.left)/b.width*W,y=(ev.clientY-b.top)/b.height*H;
      const c=Math.floor((x-M)/CS),r=Math.floor((y-M)/CS);
      if(c<0||c>=N||r<0||r>=N)return;
      const i=r*N+c;
      if(fixed[i])return;
      sel=i;paint();
    });
    $$('[data-n]',el).forEach(b=>listen(b,'click',()=>{
      if(sel===null||won)return;
      g[sel]=+b.dataset.n;beep(400,.03);sync();if(won)beep(900,.3);
    }));
    listen($('#nw'),'click',()=>start(N));
    listen($('#sz'),'click',()=>start(N===3?4:3));

    window.__mg=()=>({
      sol,g,fixed,N,S,
      set:(i,v)=>{g[i]=v;sync()},
      fill:()=>{const f=sol.flat();for(let i=0;i<g.length;i++)if(!fixed[i])g[i]=f[i];sync();return won},
      won:()=>won,lines,sel:()=>sel,t:()=>t,rec:()=>rec,best:()=>best,prevBest:()=>prevBest,
      pause:v=>{paused=!!v},
      tick:n=>{const p=paused;paused=false;for(let i=0;i<(n||1);i++){if(!running||done)break;t+=0.1}paused=p;upd()},
      setT:v=>{t=v;upd()},
      verdict,recLine,shareLine,
      card:()=>{const c=$('#mgEnd',el);return !!c&&c.style.display!=='none'},
      cardText:()=>{const c=$('#mgEnd',el);return c?c.textContent:''},
      cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='mgEnd',
      hasShare:()=>!!$('#mgSh',el),
      share:()=>{const b=$('#mgSh',el);if(b){b.click();return true}return false},
      again:()=>{const b=$('#mgAg',el);if(b){b.click();return true}return false},
      newBtn:()=>$('#nw',el),sizeBtn:()=>$('#sz',el),
      hud:()=>({t:$('#mgT',el)?$('#mgT',el).textContent:'',b:$('#mgB',el)?$('#mgB',el).textContent:'',s:$('#mgS',el)?$('#mgS',el).textContent:''}),
      msgShown:()=>{const m=$('#mgm',el);return !!m&&m.style.display!=='none'},
      padShown:()=>{const p=$('#mgPad',el);return !!p&&p.style.display!=='none'},
      cellPos:i=>{if(!cv)return null;const b=cv.getBoundingClientRect(),r=Math.floor(i/N),c=i%N;
        return {x:b.left+(M+(c+0.5)*CS)/W*b.width,y:b.top+(M+(r+0.5)*CS)/H*b.height}},
      canvas:()=>cv
    });
    every(100,()=>{if(!running||paused||done)return;t+=0.1;upd()});
    sync();
  };
  start();
});
