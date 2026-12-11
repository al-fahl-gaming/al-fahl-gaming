/* ===== الشايب ===== */
add('oldmaid','الشايب','👵','ألعاب كوتشينة','لعبة الشايب ضد ٢ كمبيوتر: اسحب ورقة من اللاعب اللي بعدك وارمي الأزواج. ورقة البنت الأخيرة هي الشايب، واللي تفضل معاه يخسر',el=>{
  const SU=['♠','♥','♦','♣'],RK=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  const deal=()=>{const d=[];for(let s=0;s<4;s++)for(let r=0;r<13;r++){if(r===11&&s!==0)continue;d.push({s,r})}
    for(let i=d.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[d[i],d[j]]=[d[j],d[i]]}const h=[[],[],[]];d.forEach((c,i)=>h[i%3].push(c));return h};
  const drop=h=>{const by={};h.forEach(c=>{(by[c.r]=by[c.r]||[]).push(c)});const out=[];Object.values(by).forEach(a=>{if(a.length%2===1)out.push(a[a.length-1])});return out};
  const nm=p=>p===0?'أنت':'الكمبيوتر '+p;
  const isMaid=c=>c.r===11&&c.s===0;
  const plM=n=>n===0?'ولا مرة':n===1?'مرة واحدة':n===2?'مرتين':(n<=10?n+' مرات':n+' مرة');
  const nextActive=(hands,p)=>{for(let k=1;k<=3;k++){const q=(p+k)%3;if(q!==p&&hands[q].length)return q}return -1};
  const start=()=>{let hands=deal().map(drop),over=false,turn=0,wins=store.get('omwins',0),busy=false,pairs=0;
    const alive=()=>hands.filter(h=>h.length).length;
    el.innerHTML=`<div id="omcard" class="panel pop" style="display:none"></div>`+
      `<div class="panel row" style="justify-content:space-around;padding:6px 8px"><span>انتصارات <b class="good big" id="omw">${wins}</b></span><span>كمبيوتر ١ <b id="o1" class="big"></b></span><span>كمبيوتر ٢ <b id="o2" class="big"></b></span></div>`+
      `<div class="panel" id="om" style="text-align:center;min-height:44px;padding:8px 10px"></div>`+
      `<div class="panel" id="omtable" style="background:linear-gradient(180deg,#175c33,#0a3a1e);padding:6px 8px;border-radius:14px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)"><div id="ob"></div></div>`+
      `<div class="muted" style="text-align:center;margin-top:6px" id="omleft">ورقك</div>`+
      `<div style="display:flex;justify-content:center"><canvas id="omy" width="340" height="150" style="width:100%;max-width:340px;height:auto;display:block"></canvas></div>`;
    const CW=340,BW=32,BH=46;
    const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
    const back=(g,x,y,hl)=>{g.save();if(hl){g.shadowColor='#ffd54a';g.shadowBlur=10}
      const gr=g.createLinearGradient(x,y,x+BW,y+BH);gr.addColorStop(0,'#7e57c2');gr.addColorStop(1,'#3f2a78');g.fillStyle='#fff';rr(g,x,y,BW,BH,5);g.fill();g.restore();
      g.fillStyle=gr;rr(g,x+2.5,y+2.5,BW-5,BH-5,3.5);g.fill();g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=1;
      for(let k=-BH;k<BW+BH;k+=8){g.save();rr(g,x+2.5,y+2.5,BW-5,BH-5,3.5);g.clip();g.beginPath();g.moveTo(x+k,y);g.lineTo(x+k+BH,y+BH);g.moveTo(x+k+BH,y);g.lineTo(x+k,y+BH);g.stroke();g.restore()}
      g.strokeStyle=hl?'#ffd54a':'#1d1240';g.lineWidth=hl?2:1;rr(g,x+.5,y+.5,BW-1,BH-1,5);g.stroke()};
    const face=(g,c,x,y,w,h)=>{const red=c.s===1||c.s===2,mc=isMaid(c),ink=mc?'#ffd54a':red?'#c62828':'#111';
      g.save();g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=4;g.fillStyle=mc?'#2a1650':'#fffef8';rr(g,x,y,w,h,6);g.fill();g.restore();
      g.strokeStyle=mc?'#ffd54a':'#777';g.lineWidth=mc?2.2:1;rr(g,x+.5,y+.5,w-1,h-1,6);g.stroke();
      g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';g.direction='ltr';g.font='bold 14px sans-serif';g.fillText(RK[c.r],x+10,y+11);g.font='13px sans-serif';g.fillText(SU[c.s],x+10,y+24);
      g.font=(c.r>=10?'30':'28')+'px sans-serif';g.fillText(c.r>=10?['J','Q','K'][c.r-10]:SU[c.s],x+w/2+3,y+h/2+8);
      if(c.r>=10){g.font='16px sans-serif';g.fillText(SU[c.s],x+w/2+3,y+h-12)}
      if(mc){g.fillStyle='#ffd54a';g.beginPath();g.moveTo(x+w/2-10,y+16);g.lineTo(x+w/2-10,y+9);g.lineTo(x+w/2-5,y+13);g.lineTo(x+w/2,y+7);g.lineTo(x+w/2+5,y+13);g.lineTo(x+w/2+10,y+9);g.lineTo(x+w/2+10,y+16);g.closePath();g.fill()}};
    const target=()=>nextActive(hands,0);let oppHits={1:[],2:[]},myHits=[];
    const left=()=>hands.reduce((a,h)=>a+h.length,0);
    const oppPaint=(b,t)=>{const cv=$('#oc'+b),g=cv.getContext('2d'),n=hands[b].length;g.clearRect(0,0,CW,60);oppHits[b]=[];const act=t===b&&turn===0&&!over;
      if(!n)return;const st=n>1?Math.min(26,(CW-BW-16)/(n-1)):0,x0=(CW-(BW+st*(n-1)))/2;
      for(let i=0;i<n;i++){const x=x0+i*st,y=act?4:10;back(g,x,y,act);oppHits[b].push([x,y,i])}};
    const handPaint=()=>{const cv=$('#omy'),g=cv.getContext('2d'),h=hands[0],n=h.length,CWc=44,CHc=62;myHits=[];
      const rows=n>10?2:1,per=Math.ceil(n/Math.max(rows,1));cv.height=rows===2?150:80;g.clearRect(0,0,CW,150);
      for(let r=0;r<rows;r++){const arr=h.slice(r*per,(r+1)*per),m=arr.length,st=m>1?Math.min(40,(CW-CWc-12)/(m-1)):0,x0=(CW-(CWc+st*(m-1)))/2;arr.forEach((c,k)=>face(g,c,x0+k*st,8+r*70,CWc,CHc))}};
    const draw=()=>{$('#o1').textContent=hands[1].length;$('#o2').textContent=hands[2].length;const t=target();
      $('#ob').innerHTML=[1,2].map(b=>`<div style="margin:2px 0"><div class="muted" style="text-align:center;font-size:12px">${nm(b)} ${hands[b].length?'':'(خلّص)'}${t===b&&turn===0&&!over?' · اختار ورقة تسحبها':''}</div><div style="display:flex;justify-content:center"><canvas id="oc${b}" width="340" height="60" style="width:100%;max-width:340px;height:auto;display:block"></canvas></div></div>`).join('');
      hands[0].sort((a,b)=>a.r-b.r||a.s-b.s);oppPaint(1,t);oppPaint(2,t);handPaint();
      const lf=$('#omleft');if(lf)lf.innerHTML='ورقك · باقي <b class="gold">'+left()+'</b> ورقة في اللعب';
      [1,2].forEach(b=>{$('#oc'+b).onclick=e=>{if(b!==t||turn!==0||over||busy)return;const cv=$('#oc'+b),r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*CW/r.width,y=(e.clientY-r.top)*60/r.height;
        for(let k=oppHits[b].length-1;k>=0;k--){const h=oppHits[b][k];if(x>=h[0]&&x<=h[0]+BW&&y>=h[1]&&y<=h[1]+BH){doDraw(0,h[2]);return}}}})};
    const endCard=(lost)=>{const c2=$('#omcard');if(!c2)return;
      const t=lost?'الشايب معاك':'كسبت';
      const who=lost?'فضل معاك الشايب':(nm(hands.findIndex(h=>h.length))+' فضل معاه الشايب');
      c2.style.display='block';
      const wEl=$('#omw');if(wEl)wEl.textContent=wins;const omEl=$('#om');if(omEl)omEl.style.display='none';
      c2.innerHTML=`<div id="omcardin" style="padding:12px;text-align:center">
        <div style="font-size:22px;font-weight:800;margin-bottom:6px">${t}</div>
        <div style="display:flex;justify-content:center"><canvas id="omq" width="76" height="104" style="width:76px;height:104px"></canvas></div>
        <div style="font-size:12.5px;opacity:.9;margin-top:6px">${who}</div>
        <div style="font-size:12px;opacity:.88;margin-top:2px">كسبت <b class="gold">${plM(wins)}</b></div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn alt" id="nw2" style="flex:1 1 0;white-space:nowrap">لعب تاني</button>
          <button class="btn" id="omsh" style="flex:1 1 0;white-space:nowrap">شارك نتيجتك</button>
        </div>
      </div>`;
      try{const q=$('#omq'),gq=q.getContext('2d');face(gq,{s:0,r:11},6,6,64,92)}catch(e){}
      const nb=$('#nw2');if(nb)nb.onclick=()=>start();
      const sb=$('#omsh');if(sb)sb.onclick=()=>shareResult('oldmaid',lost?'الشايب · الشايب فضل معايا':('الشايب · كسبت '+plM(wins)));
      try{c2.scrollIntoView({block:'center'})}catch(e){}};
    const finish=()=>{over=true;const l=hands.findIndex(h=>h.length);
      draw();
      if(l===0){$('#om').innerHTML='<b class="bad">فضل معاك الشايب، خسرت</b>';beep(260,.22);endCard(true)}
      else{wins++;store.set('omwins',wins);$('#om').innerHTML=`<b class="good">كسبت · ${nm(l)} فضل معاه الشايب</b>`;beep(900,.22);endCard(false)}};
    const doDraw=(p,idx)=>{const t=nextActive(hands,p);if(t<0)return finish();const [c]=hands[t].splice(idx,1);hands[p].push(c);const before=hands[p].length;hands[p]=drop(hands[p]);const pair=before-hands[p].length>=2;if(pair)pairs++;
      $('#om').textContent=`${nm(p)} سحب ${p===0?RK[c.r]+SU[c.s]:'ورقة'} من ${nm(t)}${pair?' ورمى زوج':''}`;beep(pair?800:500,.04);
      if(alive()<=1)return finish();let n=nextActive(hands,p);if(hands[p].length===0){n=nextActive(hands,p)}turn=n;draw();later(900,go)};
    const go=()=>{if(over)return;if(turn===0){draw();return}busy=true;const t=nextActive(hands,turn);if(t<0)return finish();const idx=Math.floor(Math.random()*hands[t].length);busy=false;doDraw(turn,idx)};
    if(alive()<=1){finish();return}
    const first=hands[0].length?0:nextActive(hands,0);turn=first;
    window.__om=()=>({hands:()=>hands,drop,deal,nextActive,over:()=>over,turn:()=>turn,doDraw,
      card:()=>!!$('#omcardin'),wins:()=>store.get('omwins',0),left,pairs:()=>pairs,
      cardText:()=>($('#omcardin')||{}).textContent||'',
      endNow:lost=>{hands=lost?[[{s:0,r:11}],[],[]]:[[],[{s:0,r:5}],[{s:0,r:6}]];finish();return true},
      SIM:()=>{let h=deal().map(drop),p=0,steps=0;const tot0=h.reduce((a,x)=>a+x.length,0);let bad=0;if(h.filter(x=>x.length).length<=1)return {steps:0,tot0,loserHasMaid:h.flat().some(isMaid)};
      if(!h[p].length)p=nextActive(h,p);while(h.filter(x=>x.length).length>1&&steps<500){const t=nextActive(h,p);const [c]=h[t].splice(Math.floor(Math.random()*h[t].length),1);h[p].push(c);h[p]=drop(h[p]);steps++;p=nextActive(h,p);if(p<0)break}
      const rem=h.flat();return {steps,tot0,remain:rem.length,loserHasMaid:rem.length===1&&isMaid(rem[0]),players:h.filter(x=>x.length).length}}});
    $('#om').textContent='ورقك اترمى منه الأزواج. دورك: اسحب ورقة من الكمبيوتر اللي بعدك';draw();if(turn!==0)later(800,go)};
  start();
});

