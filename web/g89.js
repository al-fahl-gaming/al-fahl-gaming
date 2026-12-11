/* ===== ميني جولف ===== */
add('golf','ميني جولف (حفرة واحدة)','⛳','ألعاب أركيد','اسحب واضرب الكورة لحد الحفرة بأقل ضربات',el=>{
  const W=300,H=400,R=6;
  const LV=[
    {par:1,s:[150,350],h:[150,60],w:[]},
    {par:2,s:[60,350],h:[240,60],w:[[100,180,100,16]]},
    {par:2,s:[150,350],h:[150,50],w:[[60,190,180,14]]},
    {par:3,s:[40,360],h:[260,50],w:[[0,250,200,14],[100,130,200,14]]},
    {par:3,s:[150,360],h:[150,50],w:[[0,260,120,14],[180,260,120,14],[80,150,140,14]]},
    {par:3,s:[40,360],h:[40,50],w:[[80,0,14,300],[190,100,14,300]]}];
  const plK=n=>n===1?'ضربة':n===2?'ضربتين':(n<=10?n+' ضربات':n+' ضربة');
  const start=(li=0,total=0)=>{const L=LV[li];let b={x:L.s[0],y:L.s[1],vx:0,vy:0},strokes=0,moving=false,sunk=false,drag=null,done=false,t=0,trail=[],sparks=[];
    let cardShown=false,cardInfo=null;
    el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>حفرة <b class="gold big">${li+1}</b>/${LV.length}</span><span>ضربات <b class="gold big" id="st">0</b></span><span>باري <b class="gold big">${L.par}</b></span><span>المجموع <b class="gold big">${total}</b></span></div><canvas id="cv" width="${W}" height="${H}" style="width:100%;max-width:300px;display:block;margin:0 auto;background:#12310f;border-radius:14px;touch-action:none;box-shadow:0 8px 22px #00000066"></canvas><p class="muted" style="text-align:center">اسحب من الكورة ناحية العكس واسيب. كل ما تسحب أكتر الضربة أقوى. لو سرعتها عالية بتعدّي على الحفرة.</p>`;
    const cv=$('#cv'),g=cv.getContext('2d');
    const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
    const shoot=(vx,vy)=>{if(moving||sunk)return;b.vx=vx;b.vy=vy;moving=true;strokes++;trail=[];$('#st').textContent=strokes;beep(300,.05)};
    listen(cv,'pointerdown',e=>{if(moving||sunk)return;const[x,y]=pos(e);if(Math.hypot(x-b.x,y-b.y)<40)drag=[x,y]});
    listen(cv,'pointermove',e=>{if(drag)drag=pos(e)});
    listen(cv,'pointerup',e=>{if(!drag)return;const[x,y]=pos(e);const dx=b.x-x,dy=b.y-y,d=Math.min(90,Math.hypot(dx,dy));drag=null;if(d<8)return;shoot(dx/Math.hypot(dx,dy)*d*.13,dy/Math.hypot(dx,dy)*d*.13)});
    const step=()=>{if(!moving||sunk)return;
      for(let k=0;k<2;k++){b.x+=b.vx/2;b.y+=b.vy/2;
        if(b.x<R){b.x=R;b.vx=Math.abs(b.vx);beep(180,.02)}if(b.x>W-R){b.x=W-R;b.vx=-Math.abs(b.vx);beep(180,.02)}if(b.y<R){b.y=R;b.vy=Math.abs(b.vy);beep(180,.02)}if(b.y>H-R){b.y=H-R;b.vy=-Math.abs(b.vy);beep(180,.02)}
        for(const[x,y,w,h]of L.w){const cx=Math.max(x,Math.min(b.x,x+w)),cy=Math.max(y,Math.min(b.y,y+h));const dx=b.x-cx,dy=b.y-cy;if(dx*dx+dy*dy<R*R){if(Math.abs(dx)>Math.abs(dy)){b.vx=dx>0?Math.abs(b.vx):-Math.abs(b.vx);b.x=cx+(dx>0?R:-R)}else{b.vy=dy>0?Math.abs(b.vy):-Math.abs(b.vy);b.y=cy+(dy>0?R:-R)}if(dx===0&&dy===0){b.vy=-b.vy}beep(200,.02)}}}
      b.vx*=.985;b.vy*=.985;const sp=Math.hypot(b.vx,b.vy);
      trail.push({x:b.x,y:b.y,l:10});if(trail.length>12)trail.shift();
      if(Math.hypot(b.x-L.h[0],b.y-L.h[1])<9&&sp<5){sunk=true;moving=false;b.x=L.h[0];b.y=L.h[1];
        for(let i=0;i<18;i++){const a=Math.random()*6.283,v=.6+Math.random()*2.4;sparks.push({x:b.x,y:b.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:26,c:['#ffd54a','#ffffff','#a5d6a7'][i%3]})}
        finish();return}
      if(sp<.08){b.vx=b.vy=0;moving=false}};
    const draw=()=>{t+=.03;
      g.fillStyle='#12310f';g.fillRect(0,0,W,H);
      /* green */
      const gg=g.createLinearGradient(0,0,0,H);gg.addColorStop(0,'#3fa64c');gg.addColorStop(.55,'#2f8c3c');gg.addColorStop(1,'#256f30');
      g.fillStyle=gg;g.beginPath();if(g.roundRect)g.roundRect(8,8,W-16,H-16,16);else g.rect(8,8,W-16,H-16);g.fill();
      /* mow stripes */
      g.save();g.beginPath();if(g.roundRect)g.roundRect(8,8,W-16,H-16,16);else g.rect(8,8,W-16,H-16);g.clip();
      for(let y=8;y<H;y+=34){g.fillStyle='rgba(255,255,255,.045)';g.fillRect(8,y,W-16,17)}
      g.fillStyle='rgba(0,0,0,.05)';for(let i=0;i<26;i++){const x=8+((i*97)%(W-16)),y=8+((i*151)%(H-16));g.beginPath();g.arc(x,y,6+((i*13)%9),0,6.283);g.fill()}
      g.restore();
      /* walls */
      L.w.forEach(([x,y,w,h])=>{
        g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x+2,y+3,w,h);
        const wg=g.createLinearGradient(x,y,x,y+h);wg.addColorStop(0,'#a1887f');wg.addColorStop(.5,'#795548');wg.addColorStop(1,'#4e342e');
        g.fillStyle=wg;g.fillRect(x,y,w,h);
        g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x,y,w,Math.min(3,h));
        g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;g.strokeRect(x+.5,y+.5,w-1,h-1)});
      /* hole */
      const[hx,hy]=L.h;
      g.fillStyle='rgba(0,0,0,.30)';g.beginPath();g.ellipse(hx+1,hy+2,12,7,0,0,6.283);g.fill();
      g.fillStyle='#14320f';g.beginPath();g.ellipse(hx,hy,10,6,0,0,6.283);g.fill();
      const hg=g.createRadialGradient(hx,hy,1,hx,hy,10);hg.addColorStop(0,'#000');hg.addColorStop(.75,'#0a1f08');hg.addColorStop(1,'#1b3d1d');g.fillStyle=hg;g.beginPath();g.ellipse(hx,hy,10,6,0,0,6.283);g.fill();
      g.strokeStyle='rgba(255,255,255,.30)';g.lineWidth=1.4;g.beginPath();g.ellipse(hx,hy,10,6,0,0,6.283);g.stroke();
      /* flag */
      g.strokeStyle='#eceff1';g.lineWidth=2;g.beginPath();g.moveTo(hx,hy-3);g.lineTo(hx,hy-48);g.stroke();
      const wv=Math.sin(t*4)*2.6;
      g.fillStyle='#e53935';g.beginPath();g.moveTo(hx,hy-48);g.quadraticCurveTo(hx-9+wv,hy-45,hx-21,hy-40);g.quadraticCurveTo(hx-10+wv,hy-36,hx,hy-32);g.closePath();g.fill();
      g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(hx,hy-46);g.quadraticCurveTo(hx-8+wv,hy-44,hx-16,hy-41);g.quadraticCurveTo(hx-8+wv,hy-38,hx,hy-35);g.closePath();g.fill();
      /* trail */
      trail.forEach((p,i)=>{g.globalAlpha=(i/trail.length)*.28;g.fillStyle='#ffffff';g.beginPath();g.arc(p.x,p.y,R*.7,0,6.283);g.fill()});g.globalAlpha=1;
      /* ball */
      g.fillStyle='rgba(0,0,0,.30)';g.beginPath();g.ellipse(b.x+1.5,b.y+2.5,R*.95,R*.7,0,0,6.283);g.fill();
      const bg=g.createRadialGradient(b.x-R*.35,b.y-R*.4,1,b.x,b.y,R*1.1);bg.addColorStop(0,'#ffffff');bg.addColorStop(.6,'#f2f2f2');bg.addColorStop(1,'#bdbdbd');
      g.fillStyle=bg;g.beginPath();g.arc(b.x,b.y,R,0,6.283);g.fill();
      g.strokeStyle='rgba(0,0,0,.15)';g.lineWidth=1;g.beginPath();g.arc(b.x,b.y,R-.4,0,6.283);g.stroke();
      g.fillStyle='rgba(160,160,160,.55)';g.beginPath();g.arc(b.x+1.5,b.y+2,1.1,0,6.283);g.fill();g.beginPath();g.arc(b.x-2,b.y+2.6,.9,0,6.283);g.fill();
      /* aim */
      if(drag){const dx=b.x-drag[0],dy=b.y-drag[1],dd=Math.hypot(dx,dy)||1,pw=Math.min(1,dd/90);
        g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;g.setLineDash([4,4]);g.beginPath();g.moveTo(b.x,b.y);g.lineTo(drag[0],drag[1]);g.stroke();g.setLineDash([]);
        g.strokeStyle='#ffeb3b';g.lineWidth=3;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(b.x+dx/dd*Math.min(90,dd),b.y+dy/dd*Math.min(90,dd));g.stroke();
        const ax=b.x+dx/dd*Math.min(90,dd),ay=b.y+dy/dd*Math.min(90,dd),an=Math.atan2(dy,dx);
        g.fillStyle='#ffeb3b';g.beginPath();g.moveTo(ax+Math.cos(an)*9,ay+Math.sin(an)*9);g.lineTo(ax+Math.cos(an+2.5)*7,ay+Math.sin(an+2.5)*7);g.lineTo(ax+Math.cos(an-2.5)*7,ay+Math.sin(an-2.5)*7);g.closePath();g.fill();
        g.strokeStyle='rgba(255,213,74,.35)';g.lineWidth=4;g.beginPath();g.arc(b.x,b.y,17,-Math.PI*.75,-Math.PI*.75+pw*Math.PI*1.5);g.stroke();
        g.fillStyle='#fff59d';g.font='bold 10px sans-serif';g.textAlign='center';g.fillText(Math.round(pw*100)+'%',b.x,b.y+32)}
      /* sparks */
      sparks.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.07;p.l--;g.globalAlpha=Math.min(1,p.l/18);g.fillStyle=p.c;g.fillRect(p.x,p.y,2.2,2.2)});g.globalAlpha=1;sparks=sparks.filter(p=>p.l>0);
      /* vignette */
      const vg=g.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.72);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.30)');g.fillStyle=vg;g.fillRect(0,0,W,H)};
    const showCard=()=>{
      const old=$('#gfCard',el);if(old)old.remove();
      const d=document.createElement('div');
      d.id='gfCard';d.className='panel';
      d.style.cssText='margin:0 0 8px;text-align:center;padding:10px 8px';
      d.innerHTML='<div class="gold" style="font-size:17px;font-weight:700">'+cardInfo.t+'</div>'
        +'<div style="font-size:14px;margin-top:4px">'+cardInfo.l+'</div>'
        +'<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+cardInfo.r+'</div>'
        +'<div style="font-size:11.5px;color:#9aa6c8;margin-top:4px">'+cardInfo.st+'</div>'
        +'<div style="display:flex;gap:8px;margin-top:9px">'
        +'<button class="btn" id="gfNw" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">العب تاني</button>'
        +'<button class="btn alt" id="gfSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">شارك نتيجتك</button>'
        +'</div>';
      el.insertBefore(d,el.firstChild);
      const nw=$('#gfNw',el);if(nw)nw.onclick=()=>{d.remove();start(0,0)};
      const sh=$('#gfSh',el);if(sh)sh.onclick=()=>shareResult('golf','ميني جولف · '+cardInfo.s);
    };

    const finish=()=>{beep(900,.25);const diff=strokes-L.par;
      const txt=strokes===1?'هول إن وان':diff<0?('أقل من الباري بـ'+plK(-diff)):diff===0?'على الباري بالظبط':('زيادة '+plK(diff)+' عن الباري');
      const nt=total+strokes;
      if(li<LV.length-1){
        el.insertAdjacentHTML('beforeend',`<div class="panel pop"><div class="big good">دخلت في ${plK(strokes)} · ${txt}</div></div><button class="btn" id="nx">الحفرة اللي بعدها</button>`);
        const nx=$('#nx');if(nx)nx.onclick=()=>start(li+1,nt);
        return;
      }
      const parT=LV.reduce((a,l)=>a+l.par,0);
      const prev=+(store.get('golfbest',0)||0);
      let line;
      if(!prev||nt<prev){store.set('golfbest',nt);line=prev?('رقم جديد! كان '+plK(prev)):'أول نتيجة ليك'}
      else line='أفضل نتيجة ليك: '+plK(prev);
      cardShown=true;
      cardInfo={t:'خلصت الملعب!',l:'المجموع '+plK(nt)+' · الباري '+parT,r:line,
        st:'آخر حفرة: دخلت في '+plK(strokes)+' · '+txt,s:plK(nt)+' في '+LV.length+' حفر'};
      showCard();
    };
    const stop=every(16,()=>{step();draw()});
    window.__gf=()=>({b,L,LV,shoot,step,sunk:()=>sunk,strokes:()=>strokes,moving:()=>moving,
      card:()=>cardShown?((document.getElementById('gfCard')||{}).textContent||''):'',
      best:()=>+(store.get('golfbest',0)||0),
      li:()=>li,total:()=>total,aim:(x,y)=>{drag=[x,y]},rel:(x,y)=>{const dx=b.x-x,dy=b.y-y,d=Math.min(90,Math.hypot(dx,dy));drag=null;if(d<8)return;shoot(dx/Math.hypot(dx,dy)*d*.13,dy/Math.hypot(dx,dy)*d*.13)}});draw()};
  start();
});
