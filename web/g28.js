/* ===== بيج سوليتير (قفز الأوتاد) - كانفس ===== */
add('peg','قفز الأوتاد','📍','ألعاب ذكاء','انقط فوق وتد واقفز بيه وسيب وتد واحد بس',el=>{
  const ok=(r,c)=>r>=0&&r<7&&c>=0&&c<7&&!((r<2||r>4)&&(c<2||c>4));
  const S=336,CELL=S/7;
  const cxy=(r,c)=>[c*CELL+CELL/2,r*CELL+CELL/2];
  let bg=null;
  const mkBg=()=>{const o=document.createElement('canvas');o.width=S;o.height=S;const g=o.getContext('2d');
    g.fillStyle='#0f0a1e';g.fillRect(0,0,S,S);
    g.save();g.beginPath();
    const pad=6;[[CELL*2-pad,0,CELL*3+pad*2,S],[0,CELL*2-pad,S,CELL*3+pad*2]].forEach(a=>{g.rect(a[0],a[1],a[2],a[3])});
    g.clip();
    const wg=g.createLinearGradient(0,0,S,S);wg.addColorStop(0,'#c08448');wg.addColorStop(0.5,'#9c6129');wg.addColorStop(1,'#6f421a');g.fillStyle=wg;g.fillRect(0,0,S,S);
    g.strokeStyle='rgba(60,30,8,.22)';g.lineWidth=1;for(let y=4;y<S;y+=9){g.beginPath();g.moveTo(0,y);for(let x=0;x<=S;x+=24)g.lineTo(x,y+Math.sin(x*0.05+y)*1.6);g.stroke()}
    const sh=g.createLinearGradient(0,0,0,S);sh.addColorStop(0,'rgba(255,240,200,.16)');sh.addColorStop(.35,'rgba(255,240,200,0)');sh.addColorStop(1,'rgba(0,0,0,.22)');g.fillStyle=sh;g.fillRect(0,0,S,S);
    g.restore();
    g.strokeStyle='#5a3512';g.lineWidth=4;g.lineJoin='round';g.beginPath();
    const A=CELL*2-pad,B2=CELL*5+pad;g.moveTo(A,0);g.lineTo(B2,0);g.lineTo(B2,A);g.lineTo(S,A);g.lineTo(S,B2);g.lineTo(B2,B2);g.lineTo(B2,S);g.lineTo(A,S);g.lineTo(A,B2);g.lineTo(0,B2);g.lineTo(0,A);g.lineTo(A,A);g.closePath();g.stroke();
    g.strokeStyle='rgba(255,225,170,.18)';g.lineWidth=2;g.beginPath();g.moveTo(A+3,3);g.lineTo(B2-3,3);g.lineTo(B2-3,A+3);g.stroke();
    for(let r=0;r<7;r++)for(let c=0;c<7;c++)if(ok(r,c)){const [x,y]=cxy(r,c);const h=g.createRadialGradient(x+2,y+3,1,x,y,CELL*0.3);h.addColorStop(0,'#1c0f05');h.addColorStop(1,'#45260d');g.fillStyle=h;g.beginPath();g.arc(x,y,CELL*0.3,0,7);g.fill();g.strokeStyle='rgba(255,220,160,.35)';g.lineWidth=1.5;g.beginPath();g.arc(x,y,CELL*0.3,0.3,2.6);g.stroke()}
    return o};
  const peg=(g,x,y,rad,sel,a)=>{g.save();g.globalAlpha=a==null?1:a;g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.arc(x+2,y+4,rad,0,7);g.fill();
    if(sel){g.shadowColor='#ffd54a';g.shadowBlur=16}
    const gr=g.createRadialGradient(x-rad*0.35,y-rad*0.4,rad*0.1,x,y,rad);
    if(sel){gr.addColorStop(0,'#fff6c2');gr.addColorStop(0.5,'#ffd54a');gr.addColorStop(1,'#c58f00')}else{gr.addColorStop(0,'#ffc2a8');gr.addColorStop(0.45,'#ff6f43');gr.addColorStop(1,'#a62a0a')}
    g.fillStyle=gr;g.beginPath();g.arc(x,y,rad,0,7);g.fill();g.shadowBlur=0;
    g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(x-rad*0.3,y-rad*0.42,rad*0.28,rad*0.16,-0.6,0,7);g.fill();g.restore()};
  const start=()=>{
    const best0=+(store.get('peg',0)||0);
    const b=Array.from({length:7},(_,r)=>Array.from({length:7},(_,c)=>ok(r,c)?1:-1));b[3][3]=0;
    let sel=null,moves=0,hist=[],anim=null,fade=null,ended=false,pulse=0,hintK=0;
    el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>أوتاد <b class="gold big" id="pl">0</b></span><span>حركات <b class="gold big" id="pm">0</b></span><span>أفضل <b class="gold big" id="pb">${best0?best0:'-'}</b></span></div>
      <div style="position:relative;max-width:336px;margin:0 auto"><canvas id="pcv" width="${S}" height="${S}" style="width:100%;height:auto;display:block;touch-action:manipulation;border-radius:12px;box-shadow:0 8px 22px #00000066"></canvas><div id="pend" style="position:absolute;inset:0;display:none;align-items:center;justify-content:center;padding:12px"></div></div>
      <div class="row" style="justify-content:center;gap:8px;margin-top:8px"><button class="btn sm alt" id="hint">مساعدة</button><button class="btn sm alt" id="un">تراجع</button><button class="btn sm" id="nw">من الأول</button></div>`;
    const cv=$('#pcv',el),g=cv.getContext('2d');if(!bg)bg=mkBg();
    const left=()=>b.flat().filter(v=>v===1).length;
    const targets=(r,c)=>{const t=[];for(const[dr,dc]of[[0,2],[0,-2],[2,0],[-2,0]]){const a=r+dr,d=c+dc,m1=r+dr/2,m2=c+dc/2;if(ok(a,d)&&b[a][d]===0&&b[m1][m2]===1)t.push([a,d])}return t};
    const any=()=>{for(let r=0;r<7;r++)for(let c=0;c<7;c++)if(b[r][c]===1&&targets(r,c).length)return true;return false};
    const allMoves=()=>{const m=[];for(let r=0;r<7;r++)for(let c=0;c<7;c++)if(b[r][c]===1)targets(r,c).forEach(t=>m.push([r,c,t[0],t[1]]));return m};
    const paint=()=>{g.clearRect(0,0,S,S);g.drawImage(bg,0,0);
      if(sel){const [sx,sy]=cxy(sel[0],sel[1]);const tg=targets(sel[0],sel[1]);const a=.55+.35*Math.abs(Math.sin(pulse/4));
        tg.forEach(t=>{const [x,y]=cxy(t[0],t[1]);
          g.save();g.strokeStyle='rgba(102,187,106,'+(a*.7)+')';g.lineWidth=2.5;g.setLineDash([6,5]);g.beginPath();g.moveTo(sx,sy);g.lineTo(x,y);g.stroke();g.restore();
          g.fillStyle='rgba(102,187,106,.3)';g.beginPath();g.arc(x,y,CELL*0.31,0,7);g.fill();
          g.strokeStyle='rgba(130,220,140,'+a+')';g.lineWidth=3;g.beginPath();g.arc(x,y,CELL*0.31,0,7);g.stroke();
          g.fillStyle='#8ce99a';g.beginPath();g.arc(x,y,3.2,0,7);g.fill()})}
      for(let r=0;r<7;r++)for(let c=0;c<7;c++)if(b[r][c]===1){if(anim&&anim.to[0]===r&&anim.to[1]===c)continue;const [x,y]=cxy(r,c);peg(g,x,y,CELL*0.33,sel&&sel[0]===r&&sel[1]===c)}
      if(fade){const t=fade.f/fade.n,[x,y]=cxy(fade.r,fade.c);peg(g,x,y,CELL*0.33*(1-0.45*t),false,1-t)}
      if(anim){const t=anim.f/anim.n,e=t*t*(3-2*t),[x0,y0]=cxy(anim.from[0],anim.from[1]),[x1,y1]=cxy(anim.to[0],anim.to[1]);
        const [mx,my]=cxy(anim.mid[0],anim.mid[1]);if(t<1)peg(g,mx,my,CELL*0.33*(1-t*0.5),false,1-t);
        peg(g,x0+(x1-x0)*e,y0+(y1-y0)*e-Math.sin(Math.PI*t)*16,CELL*0.33*(1+Math.sin(Math.PI*t)*0.16),false)}};
    const word=L=>L===1?'وتد':L===2?'وتدين':'أوتاد';
    const plH=n=>n===0?'ولا حركة':n===1?'حركة واحدة':n===2?'حركتين':(n<=10?n+' حركات':n+' حركة');
    const plP=n=>n===1?'وتد واحد':n===2?'وتدين':(n<=10?n+' أوتاد':n+' وتد');
    let cardShown=false,cardInfo=null;
    const showCard=()=>{
      const old=$('#pgCard',el);if(old)old.remove();
      const d=document.createElement('div');
      d.id='pgCard';d.className='panel';
      d.style.cssText='margin:0 0 8px;text-align:center;padding:10px 8px';
      d.innerHTML='<div class="gold" style="font-size:17px;font-weight:700">'+cardInfo.t+'</div>'
        +'<div style="font-size:14px;margin-top:4px">'+cardInfo.l+'</div>'
        +'<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+cardInfo.r+'</div>'
        +(cardInfo.st?'<div style="font-size:11.5px;color:#9aa6c8;margin-top:4px">'+cardInfo.st+'</div>':'')
        +'<div style="display:flex;gap:8px;margin-top:9px">'
        +'<button class="btn" id="pgNw" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">العب تاني</button>'
        +'<button class="btn alt" id="pgSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">شارك نتيجتك</button>'
        +'</div>';
      el.insertBefore(d,el.firstChild);
      const nw=$('#pgNw',el);if(nw)nw.onclick=()=>{d.remove();cardShown=false;cardInfo=null;start()};
      const sh=$('#pgSh',el);if(sh)sh.onclick=()=>shareResult('peg','قفز الأوتاد · '+cardInfo.s);
    };
    const finish=L=>{const prev=+(store.get('peg',0)||0);const best=(prev&&prev<L)?prev:L;store.set('peg',best);$('#pb',el).textContent=best;
      const won=L===1;
      if(won){SFX.play('win');confetti();beep(880,.12)}else beep(170,.22,'sawtooth',.08);
      const pe=$('#pend',el);pe.style.display='flex';pe.innerHTML='';
      let line;
      if(!prev||L<prev)line=prev?('رقم جديد! كان فضل '+plP(prev)):'أول نتيجة ليك';
      else line='أفضل نتيجة ليك: فضل '+plP(prev);
      const how='فضل '+plP(L)+' · '+plH(moves);
      cardShown=true;
      cardInfo={t:won?'عبقري! فضل وتد واحد':'مفيش حركة خلاص',l:how,r:line,
        st:won?'أحسن نتيجة ممكنة':'لفّ شوية كمان · الهدف وتد واحد',
        s:won?('فضل وتد واحد في '+plH(moves)):(moves?('فضل '+plP(L)+' في '+plH(moves)):('فضل '+plP(L)))};
      showCard();};
    const draw=()=>{const L=left(),over=!any();$('#pl',el).textContent=L;$('#pm',el).textContent=moves;
      if(over&&!ended){ended=true;finish(L)}
      paint()};
    const pul=()=>{let n=0;const st=()=>{if(!sel||n>16)return;pulse=n++;paint();later(40,st)};st()};
    const hint=()=>{const m=allMoves();if(!m.length)return false;const q=m[hintK++%m.length];sel=[q[0],q[1]];draw();pul();beep(700,.05);return true};
    const tap=(r,c)=>{if(!ok(r,c))return;if(ended)return;
      if(b[r][c]===1){sel=(sel&&sel[0]===r&&sel[1]===c)?null:[r,c];if(sel){pul();beep(620,.04)}draw();return}
      if(b[r][c]===0&&sel){const t=targets(sel[0],sel[1]).find(x=>x[0]===r&&x[1]===c);
        if(t){const mr=(sel[0]+r)/2,mc=(sel[1]+c)/2;hist.push([sel[0],sel[1],mr,mc,r,c]);const from=sel;
          b[sel[0]][sel[1]]=0;b[mr][mc]=0;b[r][c]=1;moves++;beep(500,.05);sel=null;
          fade={r:mr,c:mc,f:0,n:9};anim={from,mid:[mr,mc],to:[r,c],f:0,n:13};
          const stp=()=>{const fa=fade,an=anim;if(fa&&fa.f<fa.n)fa.f++;else fade=null;
            if(an&&an.f<an.n)an.f++;else anim=null;
            paint();if(fade||anim)later(16,stp)};
          later(16,stp);draw();return}}
      sel=null;beep(180,.05);draw()};
    listen(cv,'click',e=>{const rc=cv.getBoundingClientRect();const x=(e.clientX-rc.left)*S/rc.width,y=(e.clientY-rc.top)*S/rc.height;tap(Math.floor(y/CELL),Math.floor(x/CELL))});
    listen($('#nw',el),'click',start);
    listen($('#hint',el),'click',hint);
    listen($('#un',el),'click',()=>{const h=hist.pop();if(!h)return;b[h[0]][h[1]]=1;b[h[2]][h[3]]=1;b[h[4]][h[5]]=0;moves--;sel=null;anim=null;fade=null;if(ended){ended=false;const pe=$('#pend',el);pe.style.display='none';pe.innerHTML='';const c=$('#pgCard',el);if(c)c.remove();cardShown=false;cardInfo=null}draw()});
    window.__pg=()=>({b,tap,left,any,targets,allMoves,moves:()=>moves,sel:()=>sel,anim:()=>anim,ended:()=>ended,
      hint,restart:start,best:()=>+(store.get('peg',0)||0),
      card:()=>cardShown?((document.getElementById('pgCard')||{}).textContent||''):'',
      hud:()=>({p:$('#pl',el).textContent,m:$('#pm',el).textContent,b:$('#pb',el).textContent}),
      canvasRect:()=>{const r=cv.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom),width:Math.round(r.width)}},
      msgRect:()=>{const m=$('#pend',el);if(!m||!m.firstElementChild)return null;const r=m.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}}});
    draw();
  };
  start();
});
