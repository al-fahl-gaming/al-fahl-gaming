/* ===== كسّر الشفرة (Mastermind) - كانفس ===== */
add('mastermind','كسّر الشفرة','🔐','ألعاب ذكاء','خمّن الشفرة في محاولات محدودة: سهل (٤ ألوان من غير تكرار) وعادي وصعب (٦ ألوان)، وأقل محاولات بتتحفظ لكل مستوى',el=>{
  const C=['#e53935','#fdd835','#43a047','#1e88e5','#8e24aa','#fb8c00'];
  const LV={easy:{k:4,dup:false,max:10,n:'سهل 🙂'},mid:{k:6,dup:true,max:10,n:'عادي 😎'},hard:{k:6,dup:true,max:8,n:'صعب 🔥'}};
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  let lv=store.get('mmlvl','mid');if(!LV[lv])lv='mid';
  const W=340,TOP=62,RH=34;
  const ball=(g,x,y,r,col)=>{g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.arc(x+1.5,y+2.5,r,0,7);g.fill();const gr=g.createRadialGradient(x-r*0.35,y-r*0.4,r*0.1,x,y,r);gr.addColorStop(0,'#fff');gr.addColorStop(0.25,col);gr.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle=gr;g.globalAlpha=.85;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.globalAlpha=1};
  const start=()=>{
    const L=LV[lv],MAX=L.max,H=TOP+MAX*RH+10,COLS=C.slice(0,L.k);
    const code=L.dup?Array.from({length:4},()=>rand(L.k)):shuffle([...Array(L.k).keys()]).slice(0,4);
    const hist=[];let cur=[],flip=0;
    const bkey='mmbest_'+lv;
    el.innerHTML='<div class="row" style="flex-wrap:nowrap;gap:6px">'+Object.keys(LV).map(k=>'<button class="tab '+(lv===k?'on':'')+'" data-lv="'+k+'" style="flex:1;min-width:0;font-size:12.5px;padding:8px 3px">'+LV[k].n+'</button>').join('')+'</div>'+
      '<div class="panel"><div class="muted" style="font-size:12px">'+(L.dup?'شفرة من ٤ ألوان (ممكن تتكرر)':'شفرة من ٤ ألوان مختلفة (من غير تكرار)')+' — عندك '+ar(MAX)+' محاولات. نقطة سودا = لون صح في مكانه، بيضا = لون صح في مكان غلط.</div><b id="mst" class="gold"></b><div class="muted" id="mmb" style="font-size:11.5px;margin-top:3px"></div></div>'+
      '<div style="display:flex;justify-content:center"><canvas id="mcv" width="'+W+'" height="'+H+'" style="width:100%;max-width:340px;height:auto;display:block"></canvas></div><div id="mct"></div>';
    $$('[data-lv]',el).forEach(b=>b.onclick=()=>{lv=b.dataset.lv;store.set('mmlvl',lv);start()});
    const cv=$('#mcv',el),g=cv.getContext('2d');
    const fb=gs=>{let b=0,w=0;const cc=[...code],gg=[...gs];for(let i=0;i<4;i++)if(gg[i]===cc[i]){b++;cc[i]=gg[i]=-1}for(let i=0;i<4;i++)if(gg[i]>=0){const k=cc.indexOf(gg[i]);if(k>=0){w++;cc[k]=-2}}return[b,w]};
    const bx=i=>60+i*52;
    const paint=()=>{const win=hist.length&&hist[hist.length-1].f[0]===4,lose=!win&&hist.length>=MAX,done=win||lose;g.clearRect(0,0,W,H);
      const bgp=g.createLinearGradient(0,0,0,H);bgp.addColorStop(0,'#2b2f3a');bgp.addColorStop(1,'#14161d');g.fillStyle=bgp;g.beginPath();g.roundRect(2,2,W-4,H-4,16);g.fill();g.strokeStyle='#8a93a6';g.lineWidth=3;g.stroke();
      g.fillStyle='#0c0e13';g.beginPath();g.roundRect(14,10,W-28,44,10);g.fill();
      for(let i=0;i<4;i++){if(done)ball(g,bx(i)+30,32,14,C[code[i]]);else{g.fillStyle='#3b4150';g.beginPath();g.arc(bx(i)+30,32,14,0,7);g.fill();g.fillStyle='#aab';g.font='bold 18px sans-serif';g.textAlign='center';g.textBaseline='middle';g.direction='ltr';g.fillText('?',bx(i)+30,33)}}
      for(let r=0;r<MAX;r++){const y=TOP+r*RH+RH/2,cr=hist.length===r&&!done;
        if(cr){g.fillStyle='rgba(255,213,74,.14)';g.beginPath();g.roundRect(10,y-RH/2+1,W-20,RH-2,8);g.fill();g.strokeStyle='rgba(255,213,74,.7)';g.lineWidth=1.5;g.stroke()}
        g.fillStyle='#6f7788';g.font='11px sans-serif';g.textAlign='center';g.textBaseline='middle';g.direction='ltr';g.fillText(r+1,26,y);
        for(let i=0;i<4;i++){const x=bx(i)+30;const gs=r<hist.length?hist[r].g:cr?cur:[];
          if(gs[i]!==undefined)ball(g,x,y,12.5,C[gs[i]]);else{g.fillStyle='#0c0e13';g.beginPath();g.arc(x,y,11,0,7);g.fill();g.strokeStyle='#3b4150';g.lineWidth=1.5;g.stroke()}}
        if(r<hist.length){const f=hist[r].f;let k=0;for(let q=0;q<4;q++){const px=290+(q%2)*14,py=y-7+Math.floor(q/2)*14;const t=q<f[0]?1:q<f[0]+f[1]?2:0;g.fillStyle=t===1?'#000':t===2?'#fff':'#0c0e13';g.beginPath();g.arc(px,py,5,0,7);g.fill();g.strokeStyle=t===1?'#e0e0e0':t?'#999':'#3b4150';g.lineWidth=t===1?1.8:1;g.stroke()}}}};
    const draw=()=>{const win=hist.length&&hist[hist.length-1].f[0]===4,lose=!win&&hist.length>=MAX;
      const st=$('#mst',el);st.className=win?'good':lose?'bad':'gold';st.textContent=win?'فتحتها في '+ar(hist.length)+' محاولة!':lose?'خسرت، الشفرة اتكشفت':'محاولة '+ar(hist.length+1)+' من '+ar(MAX);
      const best=store.get(bkey,0);
      if(win&&(!best||hist.length<best))store.set(bkey,hist.length);
      const bb=$('#mmb',el);if(bb)bb.textContent=(store.get(bkey,0)?'أقل محاولات: '+ar(store.get(bkey,0)):'لسه مفيش رقم');
      const ct=$('#mct',el);
      if(win||lose){ct.innerHTML='<button class="btn" id="nw">لعبة جديدة</button>';$('#nw',el).onclick=start}
      else{ct.innerHTML='<div class="row" style="justify-content:center;gap:6px;flex-wrap:nowrap;margin-top:8px">'+COLS.map((c,i)=>'<button class="cb" data-c="'+i+'" style="background:'+c+';width:44px;height:44px;flex:none;margin:0"></button>').join('')+'</div><div class="row" style="justify-content:center;gap:8px;margin-top:8px;flex-wrap:nowrap"><button class="btn sm alt" id="bk" style="flex:0 0 auto">مسح</button><button class="btn" id="ok" style="flex:1 1 0;margin:0" '+(cur.length<4?'disabled':'')+'>جرّب</button></div>';
        $$('.cb',el).forEach(b=>b.onclick=()=>{if(cur.length<4){cur.push(+b.dataset.c);draw()}});$('#bk',el).onclick=()=>{cur.pop();draw()};
        $('#ok',el).onclick=()=>{if(cur.length===4){hist.push({g:[...cur],f:fb(cur)});cur=[];beep(500,.05);draw()}}}
      paint()};
    window.__mm=()=>({code,hist,cur:()=>cur,fb,lv,MAX,k:L.k,dup:L.dup,best:store.get(bkey,0)});
    draw()};
  start();
});

/* ===== حساب ٢٤ ===== */
add('game24','حساب ٢٤','🧮','ألعاب ذكاء','اضغط رقم وعلامة ورقم تاني عشان تدمجهم، ووصّل لـ ٢٤ بالأربعة كلهم',el=>{
  const OPS=[{k:'+',d:'+',f:(a,b)=>a+b},{k:'-',d:'−',f:(a,b)=>a-b},{k:'*',d:'×',f:(a,b)=>a*b},{k:'/',d:'÷',f:(a,b)=>b?a/b:NaN}];
  const D=k=>(OPS.find(o=>o.k===k)||{}).d||k;
  const fmt=v=>Number.isInteger(v)?String(v):String(Math.round(v*100)/100);
  const solveExpr=a=>{
    const go=l=>{if(l.length===1)return Math.abs(l[0].v-24)<1e-6?l[0].e:null;
      for(let i=0;i<l.length;i++)for(let j=0;j<l.length;j++){if(i===j)continue;
        const A=l[i],B=l[j],rest=l.filter((_,k)=>k!==i&&k!==j);
        for(const o of OPS){const v=o.f(A.v,B.v);if(!isFinite(v)||isNaN(v))continue;
          const r=go(rest.concat([{v,e:'('+A.e+o.d+B.e+'='+fmt(v)+')'}]));if(r)return r}}
      return null};
    const r=go(a.map(x=>({v:x,e:String(x)})));return r};
  const start=()=>{let nums=[],score=store.get('g24',0),hist=[],undo=[],sel=-1,op='',done=false,hinted=false,msg='',shown=0;
    const mkPuzzle=()=>{let n,s,guard=0;do{n=Array.from({length:4},()=>1+rand(9));s=solveExpr(n)}while(!s&&guard++<400);return n};
    const nextMove=()=>{const work=nums.slice();
      for(let i=0;i<work.length;i++)for(let j=0;j<work.length;j++){if(i===j)continue;
        for(const o of OPS){const v=o.f(work[i],work[j]);if(!isFinite(v))continue;
          const rest=work.filter((_,k)=>k!==i&&k!==j).concat([v]);
          if(rest.length===1?Math.abs(rest[0]-24)<1e-6:!!solveExpr(rest))return {i,j,k:o.k,v}}}
      return null};
    el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:6px;flex-wrap:wrap"><span>حلولك <b class="gold big" id="s24">0</b></span><span class="muted" style="font-size:12px">استخدم الأربعة كلهم مرة واحدة</span></div>
      <div class="row" id="c24" style="justify-content:center;gap:8px;flex-wrap:wrap"></div>
      <div class="row" id="o24" dir="ltr" style="justify-content:center;gap:8px"></div>
      <div class="panel" id="h24" style="min-height:0;padding:8px 10px"></div>
      <div id="m24" style="text-align:center;min-height:22px;font-size:14px"></div>
      <div class="row" style="gap:8px;flex-wrap:nowrap"><button class="btn alt" id="u24" style="flex:1 1 0;font-size:13px;white-space:nowrap;margin:0">رجوع خطوة</button><button class="btn alt" id="hh24" style="flex:1 1 0;font-size:13px;white-space:nowrap;margin:0">تلميح</button><button class="btn alt" id="n24" style="flex:1 1 0;font-size:13px;white-space:nowrap;margin:0">أرقام تانية</button></div>`;
    const cardStyle=(i)=>{const on=i===sel;
      return `flex:0 0 auto;width:66px;height:66px;border-radius:14px;font-size:28px;font-weight:bold;cursor:pointer;color:#fff;background:${on?'#5b3fa0':'#2a1b4d'};border:2px solid ${on?'#ffd54a':'#5b3fa0'};box-shadow:${on?'0 0 0 3px #ffd54a55':'none'};padding:0`};
    const draw=()=>{
      $('#s24').textContent=score;
      $('#c24').innerHTML=nums.map((v,i)=>`<button class="nc" data-i="${i}" dir="ltr" style="${cardStyle(i)}">${fmt(v)}</button>`).join('');
      $('#o24').innerHTML=OPS.map(o=>`<button class="ob" data-op="${o.k}" style="width:58px;height:44px;border-radius:12px;font-size:22px;font-weight:bold;cursor:pointer;color:#fff;background:${op===o.k?'#2e7d32':'#1f1740'};border:2px solid ${op===o.k?'#66bb6a':'#4a3a7a'};padding:0">${o.d}</button>`).join('');
      $('#h24').innerHTML=hist.length?hist.map(h=>`<div dir="ltr" style="font-size:13px;color:#cfc7ea;text-align:center">${h}</div>`).join(''):'<div style="text-align:center;font-size:12px;color:#8f86b8">اختار رقم، وبعدين العلامة، وبعدين الرقم التاني</div>';
      $('#m24').innerHTML=msg;
      $$('#c24 .nc').forEach(b=>b.onclick=()=>tapCard(+b.dataset.i));
      $$('#o24 .ob').forEach(b=>b.onclick=()=>tapOp(b.dataset.op));
    };
    const say=(t,good)=>{msg=`<span class="${good?'good':'bad'}">${t}</span>`;draw()};
    const win=()=>{done=true;const rec=!hinted;if(rec){score++;store.set('g24',score)}
      el.innerHTML=`<div class="panel pop" style="text-align:center"><div class="big good">وصلت ٢٤ ✔</div><div style="color:#cfc7ea;margin-top:6px">${rec?'حلولك بقت '+score:'حليتها بعد التلميح — من غير نقطة'}</div><div class="muted" style="margin-top:6px;font-size:12px">${hist.map(h=>'<span dir="ltr">'+h+'</span>').join(' · ')}</div></div><button class="btn" id="nx24">لغز جديد</button>`;
      $('#nx24').onclick=start;beep(900,.14)};
    const apply=(i,j,k)=>{if(done||i===j)return false;const o=OPS.find(x=>x.k===k);if(!o)return false;
      const a=nums[i],b=nums[j],v=o.f(a,b);
      if(!isFinite(v)){say('مش هينفع القسمة على صفر',false);return false}
      undo.push({nums:nums.slice(),hist:hist.slice(),hinted});
      const at=Math.min(i,j);const rest=nums.filter((_,x)=>x!==i&&x!==j);
      hist.push(fmt(a)+' '+D(k)+' '+fmt(b)+' = '+fmt(v));
      nums=rest.slice(0,at).concat([v],rest.slice(at));
      sel=-1;op='';msg='';
      if(nums.length===1){if(Math.abs(v-24)<1e-6){win();return true}say('وصلت لـ '+fmt(v)+' مش 24 — دوس «رجوع خطوة»',false);return false}
      draw();return true};
    const tapCard=(i)=>{if(done)return;if(sel<0){sel=i;msg='';draw();return}
      if(sel===i){sel=-1;op='';draw();return}
      if(!op){say('اختار علامة الأول (+ − × ÷)',false);return}
      apply(sel,i,op)};
    const tapOp=(k)=>{if(done)return;op=k;if(sel<0)msg='<span class="muted" style="font-size:12px">دلوقتي دوس على الرقم التاني</span>';else msg='';draw()};
    const doUndo=()=>{if(done||!undo.length){if(!done)say('مفيش خطوة ترجعها',false);return}
      const s=undo.pop();nums=s.nums;hist=s.hist;hinted=s.hinted;sel=-1;op='';msg='';draw()};
    const doHint=()=>{if(done)return;const m=nextMove();
      if(!m){say('مفيش طريق لـ 24 من هنا — دوس «رجوع خطوة»',false);return}
      hinted=true;say('جرّب: '+fmt(nums[m.i])+' '+D(m.k)+' '+fmt(nums[m.j])+' = '+fmt(m.v),true)};
    $('#u24').onclick=doUndo;$('#hh24').onclick=doHint;$('#n24').onclick=start;
    nums=mkPuzzle();draw();
    window.__g24b=()=>({st:()=>({nums:nums.slice(),score,hist:hist.slice(),done,hinted,sel,op,msg}),tap:tapCard,tapOp,undo:doUndo,hint:doHint,next:start,nextMove,apply,msgText:()=>$('#m24').textContent});
  };
  start();
});
