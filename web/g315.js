/* ===== الجسور ===== */
add('hashi','الجسور','🌉','ألعاب ذكاء','وصّل الجزر بجسور أفقي وعمودي. كل جزيرة لازم يطلع لها عدد الجسور المكتوب عليها، وكل الجزر لازم تبقى متوصلة. كل جسر ممكن يكون واحد أو اتنين',el=>{
  const W=332,PAD=12;
  const LV=[{n:3,drop:1},{n:4,drop:3},{n:4,drop:1}];
  let best=store.get('hsBest',0);
  let lvl=0,N=5,CS=62,islands=[],bridges={},sel=null,msg='',phase='play',solved=0,sol={};

  const ri=n=>Math.floor(Math.random()*n);
  const bk=(a,b)=>a<b?a+'-'+b:b+'-'+a;

  const build=()=>{
    const {n,drop}=LV[lvl];
    for(let attempt=0;attempt<250;attempt++){
      let pts=[];
      for(let i=0;i<n;i++)for(let j=0;j<n;j++)pts.push({r:i*2,c:j*2});
      const adjOf=(list)=>{
        const m=list.map(()=>[]);
        for(let a=0;a<list.length;a++)for(let b=a+1;b<list.length;b++){
          const A=list[a],B=list[b];
          let ok=false;
          if(A.r===B.r){
            const lo=Math.min(A.c,B.c),hi=Math.max(A.c,B.c);
            ok=!list.some((o,k)=>k!==a&&k!==b&&o.r===A.r&&o.c>lo&&o.c<hi);
          }else if(A.c===B.c){
            const lo=Math.min(A.r,B.r),hi=Math.max(A.r,B.r);
            ok=!list.some((o,k)=>k!==a&&k!==b&&o.c===A.c&&o.r>lo&&o.r<hi);
          }
          if(ok){m[a].push(b);m[b].push(a)}
        }
        return m;
      };
      let removed=0,guard=0;
      while(removed<drop&&guard++<300){
        const i=ri(pts.length);
        const cand=pts.filter((_,k)=>k!==i);
        const m=adjOf(cand);
        const seen=new Set([0]),st=[0];
        while(st.length){const v=st.pop();m[v].forEach(u=>{if(!seen.has(u)){seen.add(u);st.push(u)}})}
        if(seen.size===cand.length&&cand.length>2){pts=cand;removed++}
      }
      if(removed<drop)continue;
      const m=adjOf(pts);
      if(pts.some((_,i)=>m[i].length===0))continue;
      const start=ri(pts.length);
      const seen=new Set([start]),st=[start],tree=[];
      while(st.length){
        const v=st.pop();
        const nb=m[v].filter(u=>!seen.has(u));
        nb.sort(()=>Math.random()-.5);
        nb.forEach(u=>{if(!seen.has(u)){seen.add(u);tree.push([v,u]);st.push(u)}});
      }
      if(seen.size!==pts.length||tree.length!==pts.length-1)continue;
      const isl=pts.map((p,i)=>({id:i,r:p.r,c:p.c,num:0}));
      const S={},cnt=isl.map(()=>0);
      tree.forEach(([a,b])=>{
        const w=Math.random()<0.6?1:2;
        S[bk(a,b)]=w;cnt[a]+=w;cnt[b]+=w;
      });
      if(cnt.some(v=>v<1||v>8))continue;
      isl.forEach((o,i)=>{o.num=cnt[i]});
      islands=isl;sol=S;bridges={};sel=null;phase='play';
      N=2*(n-1)+1;CS=(W-PAD*2)/N;
      msg='دوس على جزيرة، وبعدها على جزيرة جنبها على نفس الخط';
      return true;
    }
    return false;
  };

  const byId=id=>islands.find(o=>o.id===id);
  const at=(r,c)=>islands.find(o=>o.r===r&&o.c===c);
  const clear=(a,b)=>{
    const A=byId(a),B=byId(b);
    if(A.r===B.r){const lo=Math.min(A.c,B.c),hi=Math.max(A.c,B.c);return !islands.some(o=>o.r===A.r&&o.c>lo&&o.c<hi)}
    if(A.c===B.c){const lo=Math.min(A.r,B.r),hi=Math.max(A.r,B.r);return !islands.some(o=>o.c===A.c&&o.r>lo&&o.r<hi)}
    return false;
  };
  const canLink=(a,b)=>{
    if(a===b)return false;
    const A=byId(a),B=byId(b);
    if(A.r!==B.r&&A.c!==B.c)return false;
    return clear(a,b);
  };
  const used=id=>{
    let s=0;
    Object.keys(bridges).forEach(k=>{
      const [a,b]=k.split('-').map(Number);
      if(a===id||b===id)s+=bridges[k];
    });
    return s;
  };
  const links=()=>Object.keys(bridges).filter(k=>bridges[k]>0).map(k=>k.split('-').map(Number));
  const isWin=()=>{
    if(islands.some(o=>used(o.id)!==o.num))return false;
    const seen=new Set([islands[0].id]),st=[islands[0].id];
    while(st.length){
      const v=st.pop();
      links().forEach(([a,b])=>{
        const u=a===v?b:(b===v?a:-1);
        if(u>=0&&!seen.has(u)){seen.add(u);st.push(u)}
      });
    }
    return seen.size===islands.length;
  };

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
      <span style="white-space:nowrap">لوح <b class="gold" id="hsL" style="font-size:18px">1/3</b></span>
      <span style="white-space:nowrap">حلّيت <b id="hsS" style="font-size:18px">0</b></span>
      <span style="white-space:nowrap">أحسن <b id="hsB" style="font-size:18px">${best||'—'}</b></span></div>
    <div style="display:flex;justify-content:center;margin-top:8px"><canvas id="hsCv" width="${W}" height="${W}" style="width:100%;max-width:${W}px;height:auto;display:block;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas></div>
    <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="hsM">—</div>
    <div class="row" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:332px;margin:8px auto 0">
      <button class="btn alt" id="hsN" style="font-size:15px;padding:12px">لوح جديد</button>
      <button class="btn alt" id="hsR" style="font-size:15px;padding:12px">مسح كل الجسور</button></div>`;
  const cv=$('#hsCv'),c2=cv.getContext('2d');
  const rr2=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};
  const px=c=>PAD+c*CS+CS/2, py=r=>PAD+r*CS+CS/2;

  const paint=()=>{
    c2.clearRect(0,0,W,W);
    const bg=c2.createLinearGradient(0,0,W,W);bg.addColorStop(0,'#1b2a4a');bg.addColorStop(1,'#0e1526');
    c2.fillStyle=bg;rr2(0,0,W,W,18);c2.fill();
    c2.strokeStyle='rgba(255,255,255,.07)';c2.lineWidth=2;rr2(1,1,W-2,W-2,18);c2.stroke();
    // water dots
    c2.fillStyle='rgba(120,180,255,.10)';
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){c2.beginPath();c2.arc(px(c),py(r),1.6,0,7);c2.fill()}
    // possible targets of the selected island
    if(sel!==null){
      islands.forEach(o=>{
        if(o.id===sel||!canLink(sel,o.id))return;
        c2.strokeStyle='rgba(80,230,150,.75)';c2.lineWidth=3;c2.beginPath();c2.arc(px(o.c),py(o.r),CS*0.34+4,0,7);c2.stroke();
      });
    }
    // bridges
    Object.keys(bridges).forEach(k=>{
      const w=bridges[k];if(!w)return;
      const [a,b]=k.split('-').map(Number);const A=byId(a),B=byId(b);
      const x1=px(A.c),y1=py(A.r),x2=px(B.c),y2=py(B.r);
      const full=used(a)===A.num&&used(b)===B.num;
      c2.strokeStyle=full?'rgba(255,214,90,.95)':'rgba(235,240,255,.9)';
      c2.lineWidth=4;c2.lineCap='round';
      const off=w===2?5:0;
      if(A.r===B.r){
        c2.beginPath();c2.moveTo(x1,y1-off);c2.lineTo(x2,y2-off);c2.stroke();
        if(w===2){c2.beginPath();c2.moveTo(x1,y1+off);c2.lineTo(x2,y2+off);c2.stroke()}
      }else{
        c2.beginPath();c2.moveTo(x1-off,y1);c2.lineTo(x2-off,y2);c2.stroke();
        if(w===2){c2.beginPath();c2.moveTo(x1+off,y1);c2.lineTo(x2+off,y2);c2.stroke()}
      }
    });
    // islands
    islands.forEach(o=>{
      const x=px(o.c),y=py(o.r),R=CS*0.34;
      const u=used(o.id),done=u===o.num,over=u>o.num;
      const g=c2.createRadialGradient(x-R*0.35,y-R*0.4,R*0.15,x,y,R);
      if(done){g.addColorStop(0,'#ffe9a8');g.addColorStop(1,'#c9922a')}
      else{g.addColorStop(0,'#f2f6ff');g.addColorStop(1,'#98a6c8')}
      c2.fillStyle=g;c2.beginPath();c2.arc(x,y,R,0,7);c2.fill();
      c2.lineWidth=2.5;c2.strokeStyle=over?'#ff5a5a':(sel===o.id?'#ffd54a':'rgba(20,30,50,.55)');
      if(sel===o.id){c2.lineWidth=3.5;c2.beginPath();c2.arc(x,y,R+5,0,7);c2.stroke();c2.beginPath();c2.arc(x,y,R,0,7);c2.stroke()}
      else c2.stroke();
      c2.fillStyle=done?'#3a2506':'#16203a';
      c2.font='bold '+Math.round(CS*0.4)+'px system-ui,sans-serif';
      c2.textAlign='center';c2.textBaseline='middle';c2.direction='ltr';
      c2.fillText(String(o.num),x,y+1);
    });
    $('#hsL').textContent=(lvl+1)+'/3';
    $('#hsS').textContent=solved;
    $('#hsM').textContent=msg;
    if(phase==='end'){
      $('#hsM').innerHTML='خلصت الـ ٣ ألواح!<br><button class="btn" id="hsAgain" style="margin-top:10px;font-size:16px;padding:12px 22px">العب تاني</button>';
      const b=$('#hsAgain');if(b)b.onclick=()=>{lvl=0;solved=0;newBoard()};
    }
  };

  const tap=(r,c)=>{
    if(phase!=='play')return false;
    const o=at(r,c);
    if(!o){sel=null;msg='دوس على جزيرة الأول';paint();return false}
    if(sel===null){sel=o.id;msg='اختار جزيرة تانية في نفس الصف أو العمود';paint();return true}
    if(sel===o.id){sel=null;msg='شيلت الاختيار';paint();return true}
    if(!canLink(sel,o.id)){sel=o.id;msg='الجزيرتين مش على نفس الخط — اختر جزيرة تانية';paint();return true}
    const k=bk(sel,o.id),cur=bridges[k]||0,nv=(cur+1)%3;
    const A=byId(sel);
    if(nv>0&&(used(A.id)+(nv-cur)>A.num||used(o.id)+(nv-cur)>o.num)){
      msg='الجسر ده هيخلّي عدد جسور الجزيرة أكتر من رقمها';sel=null;paint();return false;
    }
    bridges[k]=nv;
    sel=null;
    if(isWin()){
      solved++;
      if(solved>best){best=solved;store.set('hsBest',best)}
      if(solved>=3){phase='end';msg='خلصت الـ ٣ ألواح كاملة!'}
      else{phase='over';msg='وصلت كل الجزر صح! دوس «لوح جديد» لللي بعده'}
      paint();return true;
    }
    msg='تمام — كمّل باقي الجزر';
    paint();return true;
  };

  const newBoard=()=>{
    if(!build()){msg='مش عارف أبني لوح — دوس تاني';paint();return false}
    if(phase==='over')phase='play';
    paint();return true;
  };

  const applySol=()=>{
    bridges={};
    Object.keys(sol).forEach(k=>{bridges[k]=sol[k]});
    const w=isWin();
    if(w){solved++;if(solved>best){best=solved;store.set('hsBest',best)}if(solved>=3)phase='end';else phase='over'}
    msg=w?'وصلت كل الجزر صح!':'فيه حاجة مش مظبوطة';
    paint();return w;
  };

  cv.addEventListener('pointerdown',e=>{
    const rc=cv.getBoundingClientRect();
    const x=(e.clientX-rc.left)*(W/rc.width),y=(e.clientY-rc.top)*(W/rc.height);
    const c=Math.floor((x-PAD)/CS),r=Math.floor((y-PAD)/CS);
    if(r<0||c<0||r>=N||c>=N)return;
    tap(r,c);
  });
  $('#hsN').onclick=()=>{if(phase==='over')lvl=Math.min(2,lvl+1);newBoard()};
  $('#hsR').onclick=()=>{bridges={};sel=null;msg='مسحت كل الجسور';paint()};

  el.__hs={st:()=>({N,lvl,islands:islands.map(o=>({id:o.id,r:o.r,c:o.c,num:o.num})),bridges:Object.assign({},bridges),sol:Object.assign({},sol),sel,msg,phase,solved,best}),
    tap:(r,c)=>tap(r,c),solve:()=>applySol(),next:()=>newBoard(),
    used:id=>used(id),win:()=>isWin(),
    reset:()=>{lvl=0;solved=0;bridges={};phase='play';newBoard()}};

  if(!build()){msg='مش عارف أبني لوح';}
  paint();
});
