/* ===== سودوكو 9×9 ===== */
add('sudoku9','سودوكو 9×9','🔢','ألعاب ذكاء','املا الجدول بأرقام 1 لـ 9 من غير تكرار',el=>{
  if(!document.getElementById('s9css')){
    const st=document.createElement('style');st.id='s9css';st.textContent=`
    .s9bar{text-align:center;padding:10px 12px;border-radius:16px;background:linear-gradient(160deg,#ffffff1c,#ffffff08);border:1px solid #ffffff1f;box-shadow:0 5px 16px #0006;font-size:14.5px;color:#e8ddff;min-height:22px;line-height:1.4}
    .s9pad{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;margin:10px 0 4px;direction:ltr}
    .s9pad button{position:relative;border:0;border-radius:13px;padding:12px 0;font-size:19px;font-weight:800;font-family:inherit;color:#fff;background:linear-gradient(160deg,#3a2a63,#241744);box-shadow:0 3px 0 #0006,inset 0 1px 0 #ffffff22}
    .s9pad button:active{transform:translateY(2px);box-shadow:0 1px 0 #0006}
    .s9pad button.done{opacity:.32}
    .s9pad button.del{font-size:16px;background:linear-gradient(160deg,#5a2340,#3a1329)}
    .s9pad button small{position:absolute;top:2px;left:7px;font-size:9.5px;font-weight:700;color:#ffd54a;opacity:.85}
    .s9pad button.del{font-size:15px}
    .s9lvls{display:flex;flex-wrap:nowrap;gap:6px;justify-content:center;margin:10px 0 2px}
    .s9lvls button{flex:1 1 0;min-width:0;white-space:nowrap;border:0;border-radius:12px;padding:11px 4px;font-size:13px;font-weight:800;font-family:inherit;color:#fff;background:#ffffff1f;box-shadow:0 3px 0 #0005}
    .s9lvls button.on{background:linear-gradient(90deg,#ffd54a,#ff9100);color:#1a0d00;box-shadow:0 3px 0 #b36200}
    .s9lvls button:active{transform:translateY(2px);box-shadow:0 1px 0 #0005}
    #s9c{display:block;margin:10px auto 0;border-radius:14px;touch-action:manipulation;box-shadow:0 12px 28px #000b}
    `;document.head.appendChild(st)}
  let gen=0;
  const start=(lvlHoles)=>{
    const my=++gen;let secs=0,mist=0;
    const holes=lvlHoles||40;
    const pat=(r,c)=>(3*(r%3)+Math.floor(r/3)+c)%9;
    const sh=a=>[...a].sort(()=>Math.random()-.5);
    const R=[];for(const a of sh([0,1,2]))for(const b of sh([0,1,2]))R.push(a*3+b);const C=[];for(const a of sh([0,1,2]))for(const b of sh([0,1,2]))C.push(a*3+b);
    const nums=sh([1,2,3,4,5,6,7,8,9]);const sol=R.map(r=>C.map(c=>nums[pat(r,c)]));
    const g=sol.map(r=>[...r]),fixed=Array.from({length:9},()=>Array(9).fill(true));
    sh([...Array(81).keys()]).slice(0,holes).forEach(i=>{g[(i/9)|0][i%9]=0;fixed[(i/9)|0][i%9]=false});
    let sel=null,done=false,onR=null;
    let cv=null,c=null,BS=332,frame=15,cell=33,DPR=1;
    const bad=(r,cc)=>{const v=g[r][cc];if(!v)return false;for(let i=0;i<9;i++){if(i!==cc&&g[r][i]===v)return true;if(i!==r&&g[i][cc]===v)return true}const br=r-r%3,bc=cc-cc%3;for(let i=0;i<3;i++)for(let j=0;j<3;j++){const a=br+i,b=bc+j;if((a!==r||b!==cc)&&g[a][b]===v)return true}return false};
    const full=()=>g.every((r,i)=>r.every((v,j)=>v&&!bad(i,j)));
    const fmt=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
    const count=v=>{let n=0;for(let r=0;r<9;r++)for(let cc=0;cc<9;cc++)if(g[r][cc]===v)n++;return n};
    const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    const measure=()=>{const host=cv.parentElement,pw=host?host.clientWidth:0;BS=Math.max(258,Math.min(400,Math.round(pw||332)));frame=Math.round(BS*0.042);cell=(BS-frame*2)/9;DPR=Math.min(3,window.devicePixelRatio||1)};
    const paint=()=>{
      if(!cv||!cv.isConnected)return;
      measure();
      const S=Math.round(BS*DPR);
      if(cv.width!==S||cv.height!==S){cv.width=S;cv.height=S}
      cv.style.width=BS+'px';cv.style.height=BS+'px';
      c.setTransform(DPR,0,0,DPR,0,0);
      c.clearRect(0,0,BS,BS);
      const fg=c.createLinearGradient(0,0,BS,BS);
      fg.addColorStop(0,'#3b2a55');fg.addColorStop(.5,'#1b1030');fg.addColorStop(1,'#3b2a55');
      rr(0,0,BS,BS,BS*0.026);c.fillStyle=fg;c.fill();
      const bx=frame,by=frame,side=cell*9;
      const pg=c.createLinearGradient(bx,by,bx+side,by+side);
      pg.addColorStop(0,'#fdfaf1');pg.addColorStop(.55,'#f7f1e0');pg.addColorStop(1,'#efe7d2');
      c.fillStyle=pg;c.fillRect(bx,by,side,side);
      const sv=sel?g[sel[0]][sel[1]]:0;
      for(let r=0;r<9;r++)for(let cc=0;cc<9;cc++){
        const x=bx+cc*cell,y=by+r*cell;
        if(sel){
          const same=r===sel[0]||cc===sel[1]||((r/3|0)===(sel[0]/3|0)&&(cc/3|0)===(sel[1]/3|0));
          if(same){c.fillStyle='rgba(255,193,7,.16)';c.fillRect(x,y,cell,cell)}
          if(sv&&g[r][cc]===sv){c.fillStyle='rgba(33,150,243,.20)';c.fillRect(x,y,cell,cell)}
          if(r===sel[0]&&cc===sel[1]){c.fillStyle='rgba(255,193,7,.55)';c.fillRect(x,y,cell,cell)}
        }
        if(g[r][cc]&&bad(r,cc)){c.fillStyle='rgba(244,67,54,.22)';c.fillRect(x,y,cell,cell)}
      }
      c.strokeStyle='rgba(90,70,50,.22)';c.lineWidth=1;
      for(let i=1;i<9;i++){if(i%3===0)continue;
        c.beginPath();c.moveTo(bx+i*cell,by);c.lineTo(bx+i*cell,by+side);c.stroke();
        c.beginPath();c.moveTo(bx,by+i*cell);c.lineTo(bx+side,by+i*cell);c.stroke()}
      c.strokeStyle='#2a1d3d';c.lineWidth=Math.max(2,cell*0.075);
      for(let i=3;i<9;i+=3){
        c.beginPath();c.moveTo(bx+i*cell,by);c.lineTo(bx+i*cell,by+side);c.stroke();
        c.beginPath();c.moveTo(bx,by+i*cell);c.lineTo(bx+side,by+i*cell);c.stroke()}
      c.lineWidth=Math.max(2.5,cell*0.09);c.strokeRect(bx+c.lineWidth/2,by+c.lineWidth/2,side-c.lineWidth,side-c.lineWidth);
      if(sel){c.strokeStyle='#ffb300';c.lineWidth=Math.max(2.5,cell*0.08);
        c.strokeRect(bx+sel[1]*cell+c.lineWidth/2,by+sel[0]*cell+c.lineWidth/2,cell-c.lineWidth,cell-c.lineWidth)}
      c.textAlign='center';c.textBaseline='middle';
      const fs=Math.round(cell*0.62);
      for(let r=0;r<9;r++)for(let cc=0;cc<9;cc++){
        const v=g[r][cc];if(!v)continue;
        const x=bx+cc*cell+cell/2,y=by+r*cell+cell/2+1;
        if(fixed[r][cc]){c.fillStyle='#241a2e';c.font=`800 ${fs}px "Segoe UI",system-ui,Arial`}
        else if(bad(r,cc)){c.fillStyle='#d32f2f';c.font=`700 ${fs}px "Segoe UI",system-ui,Arial`}
        else{c.fillStyle='#1565c0';c.font=`700 ${fs}px "Segoe UI",system-ui,Arial`}
        c.fillText(String(v),x,y);
      }
      if(done){
        c.fillStyle='rgba(255,213,74,.20)';c.fillRect(bx,by,side,side);
        c.strokeStyle='#ffca28';c.lineWidth=3;c.strokeRect(bx+1.5,by+1.5,side-3,side-3);
      }
      const tt=$('#s9t');if(tt)tt.textContent=fmt(secs);
      const xx=$('#s9x');if(xx)xx.textContent=mist;
      const ll=$('#s9l');if(ll)ll.textContent=g.flat().filter(v=>!v).length;
      const msg=$('#s9msg');
      if(msg)msg.innerHTML=done?'<b class="gold">الجدول كامل</b>':'دوس على الخانة واختار رقم';
      const pad=$('#s9pad');
      if(pad){
        for(let v=1;v<=9;v++){
          const b=pad.querySelector(`[data-v="${v}"]`);if(!b)continue;
          const n=count(v);const left=9-n;
          b.className=left<=0?'done':'';
          const sm=b.querySelector('small');if(sm)sm.textContent=left>0?left:'';
        }
      }
    };
    const winCard=()=>{
      const key='s9b'+holes,prev=store.get(key,null);
      const rec=(prev===null||secs<prev);if(rec)store.set(key,secs);
      const lvlName=holes===30?'سهل':(holes===50?'صعب':'وسط');
      el.insertAdjacentHTML('afterbegin',`<div class="panel pop" style="text-align:center">
        <div class="big gold">كسبت! الجدول كامل</div>
        <div class="muted" style="margin-top:6px">الوقت: ${fmt(secs)} · ${mist?('أخطاء: '+mist):'من غير ولا غلطة'}</div>
        <div class="muted" style="font-size:12.5px;margin-top:4px">${rec?(prev===null?('أول نتيجة ليك في مستوى '+lvlName):('أسرع وقت جديد! كان '+fmt(prev))):('أسرع وقت: '+fmt(prev))}</div>
        <div class="row" style="gap:8px;margin-top:9px">
          <button class="btn" id="s9nw" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>
          <button class="btn alt" id="s9sh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>
        </div></div>`);
      const nb=$('#s9nw');if(nb)nb.onclick=()=>start(holes);
      const sb=$('#s9sh');if(sb)sb.onclick=()=>shareResult('sudoku9','سودوكو 9×9 · '+lvlName+' · '+fmt(secs)+(mist?(' · أخطاء '+mist):' · من غير غلطات'));
      try{el.querySelector('.panel.pop').scrollIntoView({block:'center'})}catch(e){}
    };
    const put=n=>{if(done||!sel||fixed[sel[0]][sel[1]])return;g[sel[0]][sel[1]]=n;if(n&&bad(sel[0],sel[1]))mist++;beep(n?500:300,.03);if(full()){done=true;beep(900,.3);later(180,()=>beep(1200,.25));winCard()}paint()};
    const onTap=e=>{if(!cv)return;const r0=cv.getBoundingClientRect();
      const x=(e.clientX-r0.left)*(BS/Math.max(1,r0.width)),y=(e.clientY-r0.top)*(BS/Math.max(1,r0.height));
      const cc=Math.floor((x-frame)/cell),r=Math.floor((y-frame)/cell);
      if(r<0||r>8||cc<0||cc>8)return;
      if(fixed[r][cc]){sel=[r,cc];paint();return}
      sel=[r,cc];beep(660,.02);paint()};
    const build=()=>{
      let pad='';
      for(let v=1;v<=9;v++)pad+=`<button data-v="${v}">${v}<small></small></button>`;
      pad+=`<button class="del" data-v="0">مسح</button>`;
      el.innerHTML=`<div class="panel row" style="justify-content:space-around;padding:8px 6px;font-size:13px;text-align:center">
        <span>الوقت <b class="gold big" id="s9t">0:00</b></span>
        <span>أخطاء <b class="gold big" id="s9x">0</b></span>
        <span>فاضل <b class="gold big" id="s9l">0</b></span></div>
        <div class="s9bar" id="s9msg"></div>
        <div><canvas id="s9c"></canvas></div>
        <div class="s9pad" id="s9pad">${pad}</div>
        <div class="s9lvls"><button data-h="30" class="${holes===30?'on':''}">سهل</button><button data-h="40" class="${holes===40?'on':''}">وسط</button><button data-h="50" class="${holes===50?'on':''}">صعب</button></div>`;
      cv=$('#s9c');c=cv.getContext('2d');
      cv.addEventListener('click',onTap);
      $$('#s9pad button',el).forEach(b=>listen(b,'click',()=>put(+b.dataset.v)));
      $$('[data-h]',el).forEach(b=>listen(b,'click',()=>start(+b.dataset.h)));
      if(onR)window.removeEventListener('resize',onR);
      onR=()=>paint();window.addEventListener('resize',onR);
      if(typeof onLeave==='function')onLeave(()=>{if(onR)window.removeEventListener('resize',onR)});
    };
    every(1000,()=>{if(my!==gen||done)return;secs++;const tt=$('#s9t');if(tt)tt.textContent=fmt(secs)});
    build();paint();
    window.__s9=()=>({g,fixed,sol,put,bad,sel:s=>{sel=s;paint()},done:()=>done,holes,paint,secs:()=>secs,mist:()=>mist,tick:t=>{secs+=t;paint()},
      solveAll:()=>{for(let r=0;r<9;r++)for(let cc=0;cc<9;cc++)if(!fixed[r][cc])g[r][cc]=sol[r][cc];if(full()){done=true;winCard();paint()}return done}});
  };
  start();
});
