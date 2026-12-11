/* ===== خمسة ورا بعض (Gomoku) ===== */
add('gomoku','خمسة ورا بعض','⭕','ألعاب ذكاء','رتّب ٥ حجارات في خط قبل الكمبيوتر',el=>{
  const N=9;let lvl=store.get('gmlvl','hard');
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const start=()=>{
    const BW=340,MG=22,CE=(BW-MG*2)/(N-1);
    el.innerHTML=`<div class="row" style="flex-wrap:nowrap;gap:6px"><button class="tab ${lvl==='easy'?'on':''}" id="lz" style="flex:1;min-width:0">سهل 🙂</button><button class="tab ${lvl==='hard'?'on':''}" id="lh" style="flex:1;min-width:0">صعب 🤖</button></div>
      <div class="panel" id="gs" style="text-align:center;padding:8px"><b>دورك (⚫)</b></div>
      <div style="display:flex;justify-content:center;margin-top:6px"><canvas id="gc" width="${BW}" height="${BW}" style="max-width:100%;border-radius:12px;touch-action:none;box-shadow:0 10px 24px rgba(0,0,0,.5)"></canvas></div>`;
    listen($('#lz'),'click',()=>{lvl='easy';store.set('gmlvl',lvl);start()});listen($('#lh'),'click',()=>{lvl='hard';store.set('gmlvl',lvl);start()});
    const cv=$('#gc'),c=cv.getContext('2d');
    const bd=Array(N*N).fill(0);let done=false,busy=false,last=-1,win=[],hover=-1;
    let frozen=false;
    let best=0;try{best=+(store.get('gmbest',0)||0)||0}catch(e){best=0}
    const stats=()=>{try{const o=store.get('gmstats',null);if(o&&typeof o==='object'&&typeof o.w==='number'&&typeof o.l==='number')return o}catch(e){}return{w:0,l:0}};
    const saveStats=o=>{try{store.set('gmstats',o)}catch(e){}};
    const cardEl=()=>el.querySelector('#gmEnd');
    const PX=i=>MG+(i%N)*CE, PY=i=>MG+((i/N)|0)*CE;
    const D=[[1,0],[0,1],[1,1],[1,-1]];
    const line=(i,p)=>{const x=i%N,y=(i/N)|0;for(const[dx,dy]of D){let c=1,cells=[i];for(const s of[1,-1]){let a=x+dx*s,b=y+dy*s;while(a>=0&&a<N&&b>=0&&b<N&&bd[b*N+a]==p){c++;cells.push(b*N+a);a+=dx*s;b+=dy*s}}if(c>=5)return cells}return null};
    const sc=(i,p)=>{const x=i%N,y=(i/N)|0;let t=0;for(const[dx,dy]of D){let c=1,open=0;for(const s of[1,-1]){let a=x+dx*s,b=y+dy*s;while(a>=0&&a<N&&b>=0&&b<N&&bd[b*N+a]==p){c++;a+=dx*s;b+=dy*s}if(a>=0&&a<N&&b>=0&&b<N&&bd[b*N+a]==0)open++}t+=[0,1,10,100,2000,100000][Math.min(c,5)]*(open==0?.1:open==1?1:3)}return t};
    const stone=(i,v)=>{const x=PX(i),y=PY(i),R=CE*.42;
      c.fillStyle='rgba(60,35,10,.35)';c.beginPath();c.ellipse(x+1.5,y+3,R*.95,R*.8,0,0,7);c.fill();
      const gr=c.createRadialGradient(x-R*.35,y-R*.4,R*.15,x,y,R*1.1);
      if(v===1){gr.addColorStop(0,'#6f6f7c');gr.addColorStop(.45,'#2b2b34');gr.addColorStop(1,'#08080c')}
      else{gr.addColorStop(0,'#ffffff');gr.addColorStop(.55,'#f2efe6');gr.addColorStop(1,'#bdb5a4')}
      c.fillStyle=gr;c.beginPath();c.arc(x,y,R,0,7);c.fill();
      c.strokeStyle=v===1?'#000':'#a89f8c';c.lineWidth=1;c.beginPath();c.arc(x,y,R,0,7);c.stroke();
      c.fillStyle=v===1?'rgba(255,255,255,.35)':'rgba(255,255,255,.85)';c.beginPath();c.arc(x-R*.32,y-R*.35,R*.22,0,7);c.fill()};
    const paint=()=>{
      const g0=c.createLinearGradient(0,0,BW,BW);g0.addColorStop(0,'#e0bd85');g0.addColorStop(.5,'#d3ab72');g0.addColorStop(1,'#c39a61');
      c.fillStyle=g0;c.fillRect(0,0,BW,BW);
      c.globalAlpha=.06;c.strokeStyle='#5a3a14';c.lineWidth=1;
      for(let k=0;k<26;k++){c.beginPath();c.moveTo(0,k*13+ (k%3));c.bezierCurveTo(BW*.3,k*13+4,BW*.6,k*13-3,BW,k*13+2);c.stroke()}
      c.globalAlpha=1;
      c.strokeStyle='#6b4a20';c.lineWidth=1.2;
      for(let k=0;k<N;k++){c.beginPath();c.moveTo(MG,MG+k*CE);c.lineTo(BW-MG,MG+k*CE);c.moveTo(MG+k*CE,MG);c.lineTo(MG+k*CE,BW-MG);c.stroke()}
      c.strokeStyle='#4a300f';c.lineWidth=2;c.strokeRect(MG-1,MG-1,BW-MG*2+2,BW-MG*2+2);
      [[2,2],[2,6],[6,2],[6,6],[4,4]].forEach(([x,y])=>{c.fillStyle='#4a300f';c.beginPath();c.arc(MG+x*CE,MG+y*CE,3,0,7);c.fill()});
      if(hover>=0&&!bd[hover]&&!done&&!busy){const x=PX(hover),y=PY(hover);c.globalAlpha=.35;stone(hover,1);c.globalAlpha=1;
        c.strokeStyle='rgba(255,213,74,.9)';c.lineWidth=2;c.beginPath();c.arc(x,y,CE*.42+3,0,7);c.stroke()}
      for(let i=0;i<N*N;i++)if(bd[i])stone(i,bd[i]);
      if(last>=0&&bd[last]){c.strokeStyle='#ff5252';c.lineWidth=2;c.beginPath();c.arc(PX(last),PY(last),CE*.16,0,7);c.stroke()}
      if(win.length){c.strokeStyle='#ffd54a';c.lineWidth=3;win.forEach(i=>{c.beginPath();c.arc(PX(i),PY(i),CE*.46,0,7);c.stroke()})}
      if(done){c.fillStyle='rgba(10,6,20,.55)';c.fillRect(0,0,BW,BW);
        c.textAlign='center';c.textBaseline='middle';c.font='bold 26px sans-serif';
        c.fillStyle=win.length&&bd[win[0]]===1?'#7ce38b':'#ff9b9b';
        c.fillText(bd.filter(v=>v===1).length&&win.length?(bd[win[0]]===1?'كسبت! 🎉':'الكمبيوتر كسب'):'تعادل 🤝',BW/2,BW/2)}
    };
    const draw=paint;
    const end=(m,isWin)=>{done=true;
      const S=stats();const best0=best;const moves=bd.filter(v=>v===1).length;let rec=false;
      if(isWin===true){S.w++;if(!best0||moves<best0){best=moves;rec=true;try{store.set('gmbest',moves)}catch(e){}}}
      else if(isWin===false){S.l++}
      saveStats(S);
      $('#gs').innerHTML='<b>'+m+'</b>';
      const old=cardEl();if(old)old.remove();
      el.insertAdjacentHTML('afterbegin','<div class="panel" id="gmEnd" style="text-align:center;margin:0 auto 8px;max-width:360px;padding:14px">'+
        '<div style="font-size:19px;font-weight:800">'+m+'</div>'+
        '<div class="muted" style="font-size:13px;margin-top:5px">حجارتك '+ar(moves)+' · المستوى '+(lvl==='easy'?'سهل':'صعب')+'</div>'+
        '<div class="muted" style="font-size:13px;margin-top:2px">كسبت '+ar(S.w)+' · خسرت '+ar(S.l)+'</div>'+
        '<div class="muted" style="font-size:13px;margin-top:2px">'+(rec?'🏆 أسرع فوز':(best0>0?('أقل عدد حجارة: '+ar(best0)):'لسه مفيش رقم — جرّب تاني'))+'</div>'+
        '<button class="btn" id="gmA" style="margin-top:10px;font-size:15px;padding:10px;max-width:200px">العب تاني</button>'+
        '<button class="btn alt" id="gmSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:200px">شارك نتيجتك</button></div>');
      const ab=$('#gmA',el);if(ab)listen(ab,'click',start);
      const sb=$('#gmSh',el);if(sb)listen(sb,'click',()=>{try{shareResult('gomoku',(isWin===true?'كسبت':'خسرت')+' الكمبيوتر في «خمسة ورا بعض» بحجارة '+ar(moves))}catch(e){}});
      paint()};
    const bot=()=>{if(done)return;let best=-1,bi=-1;const any=bd.some(v=>v);
      if(lvl==='easy'&&any&&Math.random()<.4){const near=[];for(let i=0;i<N*N;i++)if(!bd[i]){const x=i%N,y=(i/N)|0;let ok=false;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const xx=x+a,yy=y+b;if(xx>=0&&xx<N&&yy>=0&&yy<N&&bd[yy*N+xx])ok=true}if(ok)near.push(i)}if(near.length){bi=near[Math.floor(Math.random()*near.length)];best=0}}
      if(bi<0)for(let i=0;i<N*N;i++)if(!bd[i]){let s=sc(i,2)*1.1+sc(i,1)+(any?0:1)+Math.random()*.5;const x=i%N,y=(i/N)|0;s+=(4-Math.abs(x-4))+(4-Math.abs(y-4));if(s>best){best=s;bi=i}}
      bd[bi]=2;last=bi;draw();beep(300,.04);const ln=line(bi,2);if(ln){win=ln;return end('الكمبيوتر كسب 😅',false)}if(!bd.includes(0))return end('تعادل 🤝',null);busy=false;$('#gs').innerHTML='<b>دورك (⚫)</b>'};
    function play(i){if(done||busy||bd[i])return;bd[i]=1;last=i;draw();beep(500,.04);const ln=line(i,1);if(ln){win=ln;return end('كسبت! 🎉',true)}if(!bd.includes(0))return end('تعادل 🤝',null);busy=true;$('#gs').innerHTML='<b>الكمبيوتر بيفكر...</b>';later(350,()=>{if(!frozen)bot()})}
    cv.addEventListener('pointerdown',e=>{const b=cv.getBoundingClientRect();
      const x=(e.clientX-b.left)/b.width*BW,y=(e.clientY-b.top)/b.height*BW;
      const cc=Math.round((x-MG)/CE),rr=Math.round((y-MG)/CE);
      if(cc<0||rr<0||cc>=N||rr>=N)return;play(rr*N+cc)});
    cv.addEventListener('pointermove',e=>{const b=cv.getBoundingClientRect();
      const x=(e.clientX-b.left)/b.width*BW,y=(e.clientY-b.top)/b.height*BW;
      const cc=Math.round((x-MG)/CE),rr=Math.round((y-MG)/CE);
      const i=(cc>=0&&rr>=0&&cc<N&&rr<N)?rr*N+cc:-1;
      if(i!==hover){hover=i;paint()}});
    cv.addEventListener('pointerleave',()=>{if(hover>=0){hover=-1;paint()}});
    window.__gm=()=>({bd:bd.slice(),done,busy,play,win:()=>win.slice(),last:()=>last,setHover:i=>{hover=i;paint()},repaint:paint,
      moves:()=>bd.filter(v=>v===1).length,best:()=>best,stats:()=>stats(),frozen:()=>frozen,
      setBoard:a=>{for(let i=0;i<N*N;i++)bd[i]=(a&&a[i])||0;done=false;busy=false;last=-1;win=[];paint();return true},
      botStep:()=>{bot();return true},
      cardText:()=>{const c=cardEl();return c?c.textContent:''},
      cardFirst:()=>{const c=cardEl();return !!(c&&el.firstElementChild===c)},
      hasShare:()=>!!$('#gmSh',el),
      share:()=>{const b=$('#gmSh',el);if(!b)return false;b.click();return true},
      restart:()=>{start();return true},
      freeze:v=>{frozen=(v===undefined?true:!!v);return frozen}});
    paint();
  };
  start();
});
