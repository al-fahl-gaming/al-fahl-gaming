/* ===== البحث عن الكلمات ===== */
add('wsearch','دوّر على الكلمات','🔤','ألعاب كلمات','لاقي الكلمات المخفية في الجدول',el=>{
  const N=8,POOL=['قمر','شمس','نجم','بحر','نهر','جبل','وردة','سمك','قطة','كتاب','مدرسة','سيارة','شجرة','بيت','ولد','بنت','قلم','تفاح','موز','خبز','لبن','عسل','ورد','نار','ماء'];
  const LET='ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
  const W=330,M=10,CS=(W-2*M)/N;
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  let stopW=null;
  const start=()=>{
    const grid=Array.from({length:N},()=>Array(N).fill(''));const words=[];
    const pool=[...POOL].sort(()=>Math.random()-.5);
    for(const w of pool){if(words.length>=6)break;const L=[...w];for(let t=0;t<40;t++){const h=Math.random()<.5,r=Math.floor(Math.random()*N),c=Math.floor(Math.random()*N);const cells=[];let okk=true;for(let i=0;i<L.length;i++){const rr2=h?r:r+i,cc=h?c+i:c;if(rr2>=N||cc>=N||(grid[rr2][cc]&&grid[rr2][cc]!==L[i])){okk=false;break}cells.push([rr2,cc])}if(okk){cells.forEach(([a,b],i)=>grid[a][b]=L[i]);words.push({w,found:false,cells});break}}}
    for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!grid[r][c])grid[r][c]=LET[Math.floor(Math.random()*LET.length)];
    let first=null,ctx=null,elapsed=0,over=false,best0=store.get('wsbest',0)||0,bestT=best0,frozen=false;
    const cx=c=>M+c*CS+CS/2,cy=r=>M+r*CS+CS/2;
    const cardEl=()=>document.getElementById('wsEnd');
    const upd=()=>{
      const f=$('#wsf',el);if(f)f.textContent=words.filter(x=>x.found).length;
      const t=$('#wst',el);if(t)t.textContent=elapsed;
      const b=$('#wsb',el);if(b)b.textContent=bestT?bestT:'-';
    };
    const endCard=()=>{
      const old=cardEl();if(old)old.remove();
      const rec=(!best0||elapsed<best0)?'🏆 أسرع وقت':('لسه مش أسرع من '+best0+' ثانية');
      el.insertAdjacentHTML('afterbegin','<div class="panel" id="wsEnd" style="text-align:center;margin:0 auto 8px;max-width:400px">'+
        '<div style="font-size:18px;font-weight:800">خلصت الجدول</div>'+
        '<div class="muted" style="font-size:13px;margin-top:4px">لقيت '+words.length+' كلمات في '+elapsed+' ثانية · أسرع وقت '+bestT+'</div>'+
        '<div class="muted" style="font-size:13px;margin-top:2px">'+rec+'</div>'+
        '<button class="btn" id="wsR" style="margin-top:10px;font-size:15px;padding:10px;max-width:200px">جدول جديد</button>'+
        '<button class="btn alt" id="wsS" style="margin-top:8px;font-size:15px;padding:10px;max-width:200px">شارك نتيجتك</button></div>');
      const rb=$('#wsR',el);if(rb)rb.onclick=()=>start();
      const sb=$('#wsS',el);if(sb)sb.onclick=()=>{try{shareResult('wsearch','لقيت '+words.length+' كلمات في '+elapsed+' ثانية في «دوّر على الكلمات» 🔤')}catch(e){}};
    };
    const paint=()=>{
      const cv=$('#wsc',el);if(!cv)return;ctx=cv.getContext('2d');
      const H=M*2+N*CS;
      cv.width=W*2;cv.height=H*2;
      ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,W,H);
      rr(ctx,0,0,W,H,16);ctx.fillStyle='#150f2b';ctx.fill();
      ctx.lineWidth=1.6;ctx.strokeStyle='rgba(255,213,79,.22)';rr(ctx,3,3,W-6,H-6,14);ctx.stroke();
      /* البلاطات: الخضرا هي اللي انلقت */
      for(let r=0;r<N;r++)for(let c=0;c<N;c++){
        const x=M+c*CS+1.5,y=M+r*CS+1.5,w=CS-3,h=CS-3;
        const on=words.some(q=>q.found&&q.cells.some(z=>z[0]===r&&z[1]===c));
        const g=ctx.createLinearGradient(x,y,x,y+h);
        if(on){g.addColorStop(0,'#3aa057');g.addColorStop(1,'#1f6b31')}
        else{g.addColorStop(0,'#2a1f52');g.addColorStop(1,'#1d1540')}
        rr(ctx,x,y,w,h,7);ctx.fillStyle=g;ctx.fill();
        ctx.lineWidth=on?1.6:1;ctx.strokeStyle=on?'rgba(255,213,79,.55)':'rgba(255,255,255,.09)';ctx.stroke();
      }
      /* خط دهبي رفيع جوه الكلمة اللي انلقت */
      words.filter(x=>x.found).forEach(x=>{
        const a=x.cells[0],b=x.cells[x.cells.length-1];
        ctx.lineCap='round';ctx.lineWidth=3;ctx.strokeStyle='rgba(255,213,79,.9)';
        ctx.beginPath();ctx.moveTo(cx(a[1]),cy(a[0]));ctx.lineTo(cx(b[1]),cy(b[0]));ctx.stroke();
      });
      /* الحروف */
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
      for(let r=0;r<N;r++)for(let c=0;c<N;c++){
        const on=words.some(x=>x.found&&x.cells.some(q=>q[0]===r&&q[1]===c));
        ctx.font='bold '+Math.round(CS*0.52)+'px system-ui,-apple-system,sans-serif';
        ctx.fillStyle=on?'#ffffff':'#efe9ff';
        ctx.fillText(grid[r][c],cx(c),cy(r)+1);
      }
      /* الاختيار الأول */
      if(first){
        const x=M+first[1]*CS+1.5,y=M+first[0]*CS+1.5;
        ctx.lineWidth=2.6;ctx.strokeStyle='#ffd54a';
        rr(ctx,x,y,CS-3,CS-3,7);ctx.stroke();
        ctx.lineWidth=1.2;ctx.strokeStyle='rgba(255,213,79,.45)';
        rr(ctx,x-2.5,y-2.5,CS+2,CS+2,9);ctx.stroke();
      }
      ctx.direction='ltr';ctx.textAlign='left';ctx.textBaseline='alphabetic';
    };
    const chips=()=>{const b=$('#wsw',el);if(b)b.innerHTML=words.map(x=>`<span style="display:inline-block;padding:4px 10px;border-radius:10px;font-size:13px;background:#1e1740;border:1px solid #3b2f6e;${x.found?'text-decoration:line-through;opacity:.5;border-color:#2e7d32':'color:#efe9ff'}">${x.w}</span>`).join('')};
    const draw=()=>{
      const all=words.every(x=>x.found);
      el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
      <span>لقيت <b class="gold" id="wsf" style="font-size:19px">0</b>/6</span>
      <span>الوقت <b class="gold" id="wst" style="font-size:19px">0</b></span>
      <span>أسرع <b id="wsb" style="font-size:19px">-</b></span></div>
      <div class="panel" style="text-align:center;font-size:13px">${all?'<b class="good">لقيتهم كلهم</b>':'دوس على أول حرف في الكلمة وبعدين آخر حرف'}</div>
      <canvas id="wsc" style="width:100%;max-width:340px;display:block;margin:0 auto;border-radius:16px"></canvas>
      <div id="wsw" style="display:flex;justify-content:center;flex-wrap:wrap;gap:6px;margin-top:10px"></div>
      <div class="row" style="justify-content:center;margin-top:8px"><button class="btn sm" id="nw">${all?'جدول جديد':'جدول تاني'}</button></div>`;
      const cv=$('#wsc',el);
      if(cv)cv.addEventListener('click',ev=>{
        if(words.every(x=>x.found))return;
        const b=cv.getBoundingClientRect();
        const x=(ev.clientX-b.left)/b.width*W,y=(ev.clientY-b.top)/b.height*(M*2+N*CS);
        const c=Math.floor((x-M)/CS),r=Math.floor((y-M)/CS);
        if(r<0||r>=N||c<0||c>=N)return;
        if(x-M-c*CS>CS||y-M-r*CS>CS)return;
        tap(r,c);
      });
      chips();paint();upd();listen($('#nw'),'click',start);
    };
    const line=(a,b)=>{if(!(a[0]===b[0]||a[1]===b[1]))return null;const dr=Math.sign(b[0]-a[0]),dc=Math.sign(b[1]-a[1]);const out=[];let r=a[0],c=a[1];for(;;){out.push([r,c]);if(r===b[0]&&c===b[1])break;r+=dr;c+=dc}return out};
    const tap=(r,c)=>{
      if(words.every(x=>x.found))return;
      if(!first){first=[r,c];beep(520,.03);draw();return}
      const ln=line(first,[r,c]);first=null;
      if(ln){const s=ln.map(([a,b])=>grid[a][b]).join(''),rs=[...s].reverse().join('');const w=words.find(x=>!x.found&&(x.w===s||x.w===rs));if(w){w.found=true;beep(800,.1)}else beep(250,.08)}
      draw();
      if(words.every(x=>x.found)&&!over){over=true;
        if(!bestT||elapsed<bestT){bestT=elapsed;store.set('wsbest',elapsed)}
        upd();endCard()}
    };
    window.__ws2=()=>({words,tap,grid,first:()=>first,
      cellPos:(r,c)=>{const cv=$('#wsc',el);if(!cv)return null;const b=cv.getBoundingClientRect();
        return {x:b.left+cx(c)/W*b.width,y:b.top+cy(r)/(M*2+N*CS)*b.height}},
      canvas:()=>$('#wsc',el)});
    window.__wsg={
      st:()=>({found:words.filter(x=>x.found).length,total:words.length,elapsed,over,best:bestT,best0,
        first:first?first.slice():null,grid:grid.map(r=>r.slice()),
        words:words.map(x=>({w:x.w,found:x.found,cells:x.cells.map(c=>c.slice())})),
        cardText:(cardEl()?cardEl().textContent:''),cardFirst:(cardEl()?el.firstElementChild===cardEl():false),
        hasShare:!!document.getElementById('wsS')}),
      tap:(r,c)=>{tap(r,c);return true},
      cellPos:(r,c)=>{const cv=$('#wsc',el);if(!cv)return null;const b=cv.getBoundingClientRect();
        return {x:b.left+cx(c)/W*b.width,y:b.top+cy(r)/(M*2+N*CS)*b.height}},
      canvas:()=>$('#wsc',el),
      solve:()=>{words.forEach(x=>{if(!x.found){const a=x.cells[0],b=x.cells[x.cells.length-1];tap(a[0],a[1]);tap(b[0],b[1])}});return words.filter(x=>x.found).length},
      setElapsed:v=>{elapsed=v;upd();return elapsed},
      end:()=>{over=true;if(!bestT||elapsed<bestT){bestT=elapsed;store.set('wsbest',elapsed)}upd();endCard();return true},
      reset:()=>{start();return true},
      share:()=>{const b=document.getElementById('wsS');if(!b)return false;b.click();return true},
      cardText:()=>{const c=cardEl();return c?c.textContent:''},
      freeze:()=>{frozen=true;try{stopW&&stopW()}catch(e){}}
    };
    draw();
    try{stopW&&stopW()}catch(e){}
    stopW=every(1000,()=>{if(over||frozen)return;elapsed++;upd()});
  };
  start();
});
