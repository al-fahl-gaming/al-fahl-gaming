/* ===== قلب الجاذبية ===== */
add('gravity','قلب الجاذبية','🙃','ألعاب أركيد','اقلب بين الأرض والسقف، اجمع النجوم الذهبية، وخلّي بالك من العوائق — السرعة بتزيد كل شوية',el=>{
  const PS=24,PX=50,H=210;
  let st=null,last=0;
  el.innerHTML='<div class="panel" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px;font-size:12px;text-align:center;padding:8px 4px">'
    +'<span>النقاط <b class="good" id="gs" style="font-size:17px">0</b></span>'
    +'<span>نجوم <b class="gold" id="gn" style="font-size:17px">0</b></span>'
    +'<span>مستوى <b class="gold" id="gl" style="font-size:17px">1</b></span>'
    +'<span>الأفضل <b class="gold" id="gb2" style="font-size:17px">0</b></span></div>'
    +'<div id="gwend"></div>'
    +'<div id="gw" dir="ltr" style="position:relative;width:100%;max-width:430px;height:'+H+'px;margin:0 auto;background:linear-gradient(180deg,#241640,#1b1233 50%,#241640);border-radius:12px;overflow:hidden;touch-action:none;cursor:pointer;box-shadow:inset 0 0 0 2px #3b2a63">'
    +'<div style="position:absolute;left:0;right:0;top:0;height:6px;background:linear-gradient(90deg,#5b3fa0,#8e6bd8,#5b3fa0)"></div>'
    +'<div style="position:absolute;left:0;right:0;bottom:0;height:6px;background:linear-gradient(90deg,#5b3fa0,#8e6bd8,#5b3fa0)"></div>'
    +'<div id="gply" style="position:absolute;left:'+PX+'px;width:'+PS+'px;height:'+PS+'px;border-radius:7px;background:#ffd54a;box-shadow:0 0 10px #ffd54a99,inset 0 -3px 0 #c79b1d"></div>'
    +'<div id="gc" style="position:absolute;top:0;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:bold;color:#ffd54a;background:rgba(27,18,51,.72)">استعد 3</div>'
    +'</div>'
    +'<div class="panel" style="text-align:center;font-size:13px" id="gwh">دوس في أي مكان جوه المستطيل عشان تقلب</div>';
  const gw=$('#gw',el),ply=$('#gply',el),gc=$('#gc',el);
  const W=()=>Math.max(240,gw.clientWidth||320);

  const start=()=>{
    let best=0;try{best=+store.get('gvbest',0)||0}catch(e){}
    st={lane:1,obs:[],cns:[],t:0,sc:0,got:0,over:false,ready:false,cdT:3,spawn:.8,cspawn:1.4,speed:140,lvl:1,frozen:false};
    $$('.gob,.gcn',gw).forEach(n=>n.remove());
    gc.style.display='flex';gc.textContent='استعد 3';
    const e=$('#gwend',el);if(e)e.innerHTML='';
    const b=$('#gb2',el);if(b)b.textContent=best;
    place();draw();
  };
  const place=()=>{ply.style.top=st.lane===0?'6px':(H-6-PS)+'px';ply.style.transform=st.lane===0?'rotate(180deg)':'rotate(0deg)'};
  const flip=()=>{if(!st||st.over||!st.ready)return;st.lane=1-st.lane;place();beep(520,.03)};
  gw.onpointerdown=e=>{e.preventDefault();flip()};

  const newObs=()=>{const l=Math.random()<.5?0:1,tall=Math.random()<.6;
    const w=18+Math.floor(Math.random()*16),h=tall?34:22;
    const d=document.createElement('div');d.className='gob';
    d.style.cssText='position:absolute;width:'+w+'px;height:'+h+'px;background:linear-gradient(180deg,#ef5350,#b71c1c);border-radius:4px;box-shadow:0 0 8px #ef535066;'+(l===0?'top:6px':'bottom:6px');
    gw.appendChild(d);
    st.obs.push({x:W(),l,w,el:d});};
  const newCoin=()=>{
    const l=Math.random()<.5?0:1;
    if(st.obs.some(o=>o.l===l&&o.x>W()-140))return;
    const d=document.createElement('div');d.className='gcn';
    d.style.cssText='position:absolute;width:13px;height:13px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff9c4,#ffc107 70%,#b8860b);box-shadow:0 0 8px #ffd54a99;'+(l===0?'top:'+(6+(PS-13)/2)+'px':'bottom:'+(6+(PS-13)/2)+'px');
    gw.appendChild(d);
    st.cns.push({x:W(),l,el:d});};

  const step=dt=>{
    if(!st||st.over)return;
    if(!st.ready){st.cdT-=dt;const n=Math.ceil(st.cdT);
      if(n<=0){st.ready=true;gc.style.display='none'}else if(gc.textContent!=='استعد '+n)gc.textContent='استعد '+n;
      return}
    st.t+=dt;st.speed=140+Math.min(200,st.t*4.5);st.lvl=1+Math.floor(st.t/6);
    st.spawn-=dt;if(st.spawn<=0){newObs();st.spawn=Math.max(.45,1.05-st.t*.012)+Math.random()*.4}
    st.cspawn-=dt;if(st.cspawn<=0){newCoin();st.cspawn=Math.max(.9,2.0-st.t*.02)+Math.random()*.7}
    const dx=st.speed*dt;
    st.obs.forEach(o=>{o.x-=dx;o.el.style.left=o.x+'px'});
    st.obs=st.obs.filter(o=>{if(o.x+o.w<-6){o.el.remove();return false}return true});
    st.cns.forEach(c=>{c.x-=dx;c.el.style.left=c.x+'px'});
    st.cns=st.cns.filter(c=>{
      if(c.l===st.lane&&c.x<PX+PS-2&&c.x+13>PX+2){c.el.remove();st.got++;beep(1050,.05);return false}
      if(c.x<-8){c.el.remove();return false}
      return true});
    for(const o of st.obs){if(o.l===st.lane&&o.x<PX+PS-3&&o.x+o.w>PX+3){end();return}}
    st.sc=Math.floor(st.t*10)+st.got*5;
    draw();
  };
  const draw=()=>{const s=$('#gs',el);if(s)s.textContent=st.sc;const n=$('#gn',el);if(n)n.textContent=st.got;
    const l=$('#gl',el);if(l)l.textContent=st.lvl;
    const h=$('#gwh',el);if(h&&st.ready)h.textContent='دوس عشان تقلب · النجوم الذهبية +5';};
  const end=()=>{
    if(!st||st.over)return;st.over=true;beep(150,.3);
    let best=0;try{best=+store.get('gvbest',0)||0}catch(e){}
    const rec=st.sc>best;
    if(rec){best=st.sc;try{store.set('gvbest',best)}catch(e){}}
    const b=$('#gb2',el);if(b)b.textContent=best;
    const e=$('#gwend',el);
    if(!e)return;
    e.innerHTML='<div class="panel pop" style="text-align:center"><div class="big bad">خبطت! نقاطك '+st.sc+(rec?' · رقم قياسي':'')+'</div>'
      +'<div class="muted">نجوم '+st.got+' · مستوى '+st.lvl+' · الأفضل '+best+'</div>'
      +'<button class="btn" id="grw" style="margin-top:8px">العب تاني</button>'
      +'<button class="btn alt" id="grsh" style="margin-top:8px">شارك نتيجتك</button></div>';
    const w=$('#grw',el);if(w)listen(w,'click',()=>start());
    const sh=$('#grsh',el);if(sh)listen(sh,'click',()=>shareResult('gravity','جبت '+st.sc+' نقطة في «قلب الجاذبية»'));
  };
  every(30,()=>{
    if(!st||st.over||st.frozen)return;
    const n=Date.now();const dt=Math.min(.1,Math.max(0,(n-last)/1000));last=n;
    if(dt>0)step(dt);
  });
  window.__gv=()=>({start,flip,step,lane:()=>st?st.lane:-1,over:()=>st?st.over:true,
    score:()=>st?st.sc:0,got:()=>st?st.got:0,lvl:()=>st?st.lvl:0,ready:()=>st?st.ready:false,
    cd:()=>st?Math.ceil(st.cdT):0,obs:()=>st?st.obs:[],cns:()=>st?st.cns:[],
    add:(l,x)=>{const d=document.createElement('div');d.className='gob';d.style.cssText='position:absolute;width:24px;height:34px;background:linear-gradient(180deg,#ef5350,#b71c1c);border-radius:4px;box-shadow:0 0 8px #ef535066;left:'+x+'px;'+(l===0?'top:6px':'bottom:6px');gw.appendChild(d);st.obs.push({x,l,w:24,el:d});return st.obs.length},
    addCoin:(l,x)=>{const d=document.createElement('div');d.className='gcn';d.style.cssText='position:absolute;width:13px;height:13px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff9c4,#ffc107 70%,#b8860b);box-shadow:0 0 8px #ffd54a99;left:'+x+'px;'+(l===0?'top:11px':'bottom:11px');gw.appendChild(d);st.cns.push({x,l,el:d});return st.cns.length},
    setReady:()=>{st.ready=true;st.cdT=0;gc.style.display='none'},
    freeze:()=>{st.frozen=true},resume:()=>{st.frozen=false;last=Date.now()},
    endNow:()=>end(),hud:()=>{const h=$('#gwh',el);return h?h.textContent:''},
    innerW:()=>window.innerWidth});
  start();last=Date.now();
});
