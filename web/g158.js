/* ===== فرز المياه ===== */
add('watersort','فرز المياه','🧪','ألعاب ذكاء','رتّب الألوان في الأنابيب لحد ما كل أنبوبة تبقى لون واحد بس. اسكب من أنبوبة في التانية بشرط نفس اللون فوق أو أنبوبة فاضية',el=>{
  const CAP=4,COL=['#e53935','#1e88e5','#43a047','#fdd835','#8e24aa','#fb8c00','#00acc1','#6d4c41','#ec407a'];
  const topRun=t=>{if(!t.length)return 0;let n=1;while(n<t.length&&t[t.length-1-n]===t[t.length-1])n++;return n};
  const canPour=(a,b)=>{if(!a.length||a===b)return false;if(a.length===CAP&&topRun(a)===CAP)return false;if(!b.length)return true;return b.length<CAP&&b[b.length-1]===a[a.length-1]};
  const pour=(T,i,j)=>{const a=T[i],b=T[j];const c=a[a.length-1];let n=0;while(a.length&&a[a.length-1]===c&&b.length<CAP){b.push(a.pop());n++}return n};
  const solved=T=>T.every(t=>t.length===0||(t.length===CAP&&topRun(t)===CAP));
  const key=T=>T.map(t=>t.join('')).sort().join('|');
  const solvable=T0=>{const seen=new Set(),st=[T0.map(t=>t.slice())];let cnt=0;while(st.length&&cnt<40000){const T=st.pop();cnt++;if(solved(T))return true;const k=key(T);if(seen.has(k))continue;seen.add(k);
    for(let i=0;i<T.length;i++)for(let j=0;j<T.length;j++){if(i===j||!canPour(T[i],T[j]))continue;if(!T[j].length&&topRun(T[i])===T[i].length)continue;const N=T.map(t=>t.slice());pour(N,i,j);st.push(N)}}return false};
  const gen=L=>{const n=Math.min(3+Math.floor(L/2),9);for(let tries=0;tries<60;tries++){const segs=[];for(let c=0;c<n;c++)for(let k=0;k<CAP;k++)segs.push(c);
    for(let i=segs.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[segs[i],segs[j]]=[segs[j],segs[i]]}
    const T=[];for(let i=0;i<n;i++)T.push(segs.slice(i*CAP,i*CAP+CAP));T.push([],[]);if(!solved(T)&&solvable(T))return T}
    const T=[];for(let i=0;i<n;i++)T.push(Array(CAP).fill(i));T.push([],[]);return T};
  const TW=44,TH=128,RW=170;
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  let bestmap={};try{bestmap=store.get('wsbestmap',{})||{}}catch(e){bestmap={}}
  let frozen=false;
  const cardEl=()=>el.querySelector('#wsEnd');
  const start=(L=store.get('wsl',0))=>{let T=gen(L),sel=-1,moves=0,hist=[],anim=null;const init=T.map(t=>t.slice());
    const n=T.length,cols=n<=6?n:Math.ceil(n/2),rows=n<=6?1:2,CW=340,CH=rows*RW+14;
    const rect=i=>{const r=Math.floor(i/cols),k=i%cols,inRow=r===rows-1?n-cols*(rows-1):cols,gap=(CW-inRow*TW)/(inRow+1);return{x:gap+k*(TW+gap),y:12+r*RW+22,w:TW,h:TH}};
    el.innerHTML='<div class="panel row" style="justify-content:space-around"><span>مستوى <b class="gold big" id="wl"></b></span><span>حركات <b class="gold big" id="wm"></b></span></div><div style="display:flex;justify-content:center;margin:8px 0"><canvas id="wcv" width="340" height="'+CH+'" style="width:100%;max-width:340px;height:auto;display:block;touch-action:manipulation"></canvas></div><div id="wend"></div><div class="row" style="justify-content:center;gap:8px"><button class="btn sm alt" id="un" style="background:#243b6b;color:#fff">تراجع</button><button class="btn sm alt" id="rs" style="background:#243b6b;color:#fff">ابدأ المستوى تاني</button></div>';
    const cv=$('#wcv',el),g=cv.getContext('2d');
    const paint=()=>{g.clearRect(0,0,CW,CH);const bgp=g.createLinearGradient(0,0,0,CH);bgp.addColorStop(0,'#16294f');bgp.addColorStop(1,'#0a1530');g.fillStyle=bgp;g.beginPath();g.roundRect(0,0,CW,CH,16);g.fill();
      for(let r=0;r<rows;r++){const y=12+r*RW+22+TH+6;g.fillStyle='#2b3f6b';g.beginPath();g.roundRect(8,y,CW-16,7,3);g.fill()}
      T.forEach((t,i)=>{const q=rect(i),lift=sel===i?-16:0,x=q.x,y=q.y+lift,w=q.w,h=q.h,r=w/2;
        g.save();if(sel===i){g.shadowColor='#ffd54a';g.shadowBlur=16}
        g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h-r);g.arc(x+r,y+h-r,r,Math.PI,0,true);g.lineTo(x+w,y);g.closePath();
        g.fillStyle='rgba(180,215,255,.10)';g.fill();g.restore();
        g.save();g.beginPath();g.moveTo(x+2,y);g.lineTo(x+2,y+h-r);g.arc(x+r,y+h-r,r-2,Math.PI,0,true);g.lineTo(x+w-2,y);g.closePath();g.clip();
        const lh=(h-4)/CAP;t.forEach((c,k)=>{const ly=y+h-2-(k+1)*lh;const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,COL[c]);gr.addColorStop(0.35,'#fff');gr.addColorStop(0.45,COL[c]);gr.addColorStop(1,COL[c]);g.fillStyle=COL[c];g.fillRect(x,ly,w,lh+(k===0?r:0)+0.5);g.globalAlpha=.28;g.fillStyle=gr;g.fillRect(x,ly,w,lh+0.5);g.globalAlpha=1;g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x,ly,w,1.5)});
        g.restore();
        g.strokeStyle=sel===i?'#ffd54a':'#a9d0f5';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h-r);g.arc(x+r,y+h-r,r,Math.PI,0,true);g.lineTo(x+w,y);g.stroke();
        g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=3;g.beginPath();g.moveTo(x+8,y+10);g.lineTo(x+8,y+h-24);g.stroke()});
      if(anim){const q=rect(anim.to),sq=rect(anim.from);const t=anim.f/anim.n;const x=q.x+q.w/2;g.strokeStyle=COL[anim.c];g.lineWidth=5;g.lineCap='round';g.globalAlpha=Math.sin(Math.PI*Math.min(1,t*1.2));g.beginPath();g.moveTo(sq.x+sq.w/2,q.y-18);g.lineTo(x,q.y+8);g.stroke();g.globalAlpha=1}};
    const showCard=()=>{
      const prev=bestmap[L]||0;let rec=false;
      if(!prev||moves<prev){bestmap[L]=moves;rec=true;try{store.set('wsbestmap',bestmap)}catch(e){}}
      const old=cardEl();if(old)old.remove();
      el.insertAdjacentHTML('afterbegin','<div class="panel" id="wsEnd" style="text-align:center;margin:0 auto 8px;max-width:340px;padding:12px">'+
        '<div style="font-size:18px;font-weight:800">برافو! خلّصت المستوى '+ar(L+1)+'</div>'+
        '<div class="muted" style="font-size:13px;margin-top:5px">حركاتك '+ar(moves)+' · أقل حركات للمستوى ده '+ar(prev?Math.min(prev,moves):moves)+'</div>'+
        '<div class="muted" style="font-size:13px;margin-top:2px">'+(rec?'🏆 رقم جديد':'أحسن حاجة عملتها قبل كده: '+ar(prev))+'</div>'+
        '<button class="btn" id="wsN" style="margin-top:10px;font-size:15px;padding:10px;max-width:220px">المستوى اللي بعده</button>'+
        '<button class="btn alt" id="wsSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:220px">شارك نتيجتك</button></div>');
      const nb=$('#wsN',el);if(nb)nb.onclick=()=>{store.set('wsl',L+1);start(L+1)};
      const sb=$('#wsSh',el);if(sb)sb.onclick=()=>{try{shareResult('watersort','خلّصت مستوى '+ar(L+1)+' في «فرز المياه» 🧪 في '+ar(moves)+' حركة')}catch(e){}};
    };
    const draw=()=>{const w=solved(T);$('#wl',el).textContent=ar(L+1);$('#wm',el).textContent=ar(moves);
      $('#wend',el).innerHTML='';
      if(!w){const old=cardEl();if(old)old.remove()}
      paint();
      if(w&&!cardEl())showCard()};
    const tap=i=>{if(solved(T))return;if(sel<0){if(T[i].length)sel=i;draw();return}if(sel===i){sel=-1;draw();return}
      if(canPour(T[sel],T[i])){hist.push(T.map(t=>t.slice()));const from=sel,c=T[sel][T[sel].length-1];pour(T,sel,i);moves++;sel=-1;
        anim={from,to:i,c,f:0,n:10};const st=()=>{if(!anim)return;anim.f++;if(anim.f>=anim.n){anim=null;paint();return}paint();later(18,st)};later(18,st)}else sel=T[i].length?i:-1;draw()};
    const undo=()=>{if(!hist.length)return;T=hist.pop();moves=Math.max(0,moves-1);sel=-1;anim=null;draw()};
    listen(cv,'click',e=>{const k=cv.getBoundingClientRect(),x=(e.clientX-k.left)*CW/k.width,y=(e.clientY-k.top)*CH/k.height;for(let i=0;i<n;i++){const q=rect(i);if(x>=q.x-6&&x<=q.x+q.w+6&&y>=q.y-24&&y<=q.y+q.h+8){tap(i);return}}});
    $('#un',el).onclick=undo;$('#rs',el).onclick=()=>{T=init.map(t=>t.slice());sel=-1;moves=0;hist=[];anim=null;draw()};
    window.__ws=()=>({T:()=>T,tap,undo,solved:()=>solved(T),moves:()=>moves,canPour,pour,solvable,gen,solvedFn:solved,sel:()=>sel,rect,
      lvl:()=>L,best:()=>bestmap[L]||0,frozen:()=>frozen,
      hudL:()=>($('#wl',el)||{}).textContent,hudM:()=>($('#wm',el)||{}).textContent,
      setTubes:a=>{T=a.map(t=>t.slice());sel=-1;moves=0;hist=[];anim=null;draw();return true},
      setMoves:n=>{moves=n;draw();return moves},
      cardText:()=>{const c=cardEl();return c?c.textContent:''},
      cardFirst:()=>{const c=cardEl();return !!(c&&el.firstElementChild===c)},
      hasShare:()=>!!$('#wsSh',el),
      share:()=>{const b=$('#wsSh',el);if(!b)return false;b.click();return true},
      next:()=>{const b=$('#wsN',el);if(!b)return false;b.click();return true},
      restart:()=>{T=init.map(t=>t.slice());sel=-1;moves=0;hist=[];anim=null;draw();return true},
      draw:()=>{draw();return true},paint:()=>{paint();return true},
      freeze:v=>{frozen=(v===undefined?true:!!v);return frozen}});draw()};
  start()});
