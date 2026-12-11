/* ===== اجمع عشرة ===== */
add('ten','اجمع عشرة','🔟','ألعاب سرعة','اختار رقمين مجموعهم ١٠ في دقيقة',el=>{
  const N=5,T=60;
  const start=()=>{
    const rd=()=>1+Math.floor(Math.random()*9);
    let g=Array.from({length:N*N},rd),sel=-1,score=0,left=T,over=false,combo=0,pairs=0,best0=store.get('tenbest',0)||0,best=store.get('tenbest',0)||0;
    let gains=[];
    const W=330,H=330,K=2,M=8,GAP=6,CS=(W-2*M-GAP*(N-1))/N;
    const CLR={1:['#f87171','#dc2626'],2:['#fb923c','#ea580c'],3:['#fbbf24','#d97706'],4:['#a3e635','#65a30d'],5:['#34d399','#059669'],6:['#22d3ee','#0891b2'],7:['#60a5fa','#2563eb'],8:['#a78bfa','#7c3aed'],9:['#f472b6','#db2777']};
    let cv=null,ctx=null,flash={},shake=0,anim=0;
    const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    const cellXY=i=>{const r=Math.floor(i/N),c=i%N;return{x:M+c*(CS+GAP),y:M+r*(CS+GAP)}};
    const paint=()=>{
      if(!ctx)return;
      ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W*K,H*K);ctx.setTransform(K,0,0,K,0,0);
      ctx.save();
      if(shake>0.3)ctx.translate((Math.random()-0.5)*shake,(Math.random()-0.5)*shake);
      const bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#1a1330');bg.addColorStop(1,'#0e0a1c');
      rr(ctx,0,0,W,H,16);ctx.fillStyle=bg;ctx.fill();
      for(let i=0;i<g.length;i++){
        const p=cellXY(i),fl=flash[i];
        const pop=fl?1+0.10*Math.sin(fl.t*Math.PI):1;
        const s=CS*pop,dx=p.x-(s-CS)/2,dy=p.y-(s-CS)/2;
        rr(ctx,dx+2,dy+3,s,s,12);ctx.fillStyle='rgba(0,0,0,.35)';ctx.fill();
        const c=CLR[g[i]]||CLR[1];
        const gr=ctx.createLinearGradient(dx,dy,dx,dy+s);gr.addColorStop(0,c[0]);gr.addColorStop(1,c[1]);
        rr(ctx,dx,dy,s,s,12);ctx.fillStyle=gr;ctx.fill();
        ctx.save();rr(ctx,dx,dy,s,s,12);ctx.clip();
        ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(dx,dy,s,s*0.42);
        ctx.restore();
        ctx.lineWidth=1.4;ctx.strokeStyle='rgba(255,255,255,.30)';rr(ctx,dx,dy,s,s,12);ctx.stroke();
        ctx.direction='ltr';ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.font='bold '+Math.round(s*0.46)+'px system-ui,-apple-system,sans-serif';
        ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillText(String(g[i]),dx+s/2+1,dy+s/2+2);
        ctx.fillStyle='#fff';ctx.fillText(String(g[i]),dx+s/2,dy+s/2+1);
        ctx.textBaseline='alphabetic';
        if(i===sel){rr(ctx,dx-3,dy-3,s+6,s+6,15);ctx.lineWidth=3.4;ctx.strokeStyle='#ffd54f';ctx.stroke();
          ctx.save();ctx.globalAlpha=.3;ctx.lineWidth=7;ctx.stroke();ctx.restore()}
        if(fl){
          rr(ctx,dx,dy,s,s,12);ctx.fillStyle=fl.col;ctx.globalAlpha=Math.min(.65,fl.t*0.8);ctx.fill();ctx.globalAlpha=1;
        }
      }
      ctx.direction='ltr';ctx.textAlign='center';
      for(let k=0;k<gains.length;k++){const gn=gains[k];
        ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,gn.t));
        ctx.font='bold 21px system-ui,-apple-system,sans-serif';
        ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillText(gn.txt,gn.x+1,gn.y-30*(1-gn.t)+1);
        ctx.fillStyle='#ffd54a';ctx.fillText(gn.txt,gn.x,gn.y-30*(1-gn.t));
        ctx.restore();}
      ctx.restore();
    };
    const sync=()=>{
      const s1=$('#ts',el);if(s1)s1.textContent=score;
      const t1=$('#tt',el);if(t1)t1.textContent=Math.max(0,left);
      const b1=$('#tb',el);if(b1)b1.textContent=Math.max(score,store.get('tenbest',0));
      const pc=Math.max(0,Math.min(100,Math.round(left/T*100)));
      const f1=$('#tnFill',el);if(f1){f1.style.width=pc+'%';
        f1.style.background=left<=10?'#ff6b6b':(left<=25?'#ffd54a':'#3fae7a')}
      const c1=$('#tnC',el);if(c1){const on=(combo>=2&&!over);c1.style.display=on?'block':'none';
        if(on){const n1=$('#tnCN',el);if(n1)n1.textContent='×'+combo;c1.style.color=combo>=4?'#ffd54a':'#cfd8e3'}}
    };
    const runAnim=()=>{
      if(anim)return;anim=1;
      const tick=()=>{
        let any=false;
        for(const k in flash){flash[k].t-=0.09;if(flash[k].t<=0)delete flash[k];else any=true}
        for(let k=0;k<gains.length;k++){gains[k].t-=0.055;if(gains[k].t<=0)delete gains[k];else any=true}
        shake*=0.82;
        paint();
        if(any||shake>0.3)later(16,tick);else{shake=0;paint();anim=0}
      };
      later(16,tick);
    };
    const fixable=()=>{for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++)if(g[i]+g[j]===10)return true;return false};
    const tap=i=>{
      if(over)return;
      if(sel<0){sel=i;paint();return}
      if(sel===i){sel=-1;paint();return}
      if(g[sel]+g[i]===10){
        const gain=10+Math.min(combo,5)*2;
        score+=gain;combo++;pairs++;
        beep(700+combo*40,.05);
        const gp=cellXY(i);gains.push({x:gp.x+CS/2,y:gp.y+CS/2,txt:'+'+gain,t:1});
        flash[sel]={t:1,col:'#4ade80'};flash[i]={t:1,col:'#4ade80'};
        g[sel]=rd();g[i]=rd();sel=-1;
        if(!fixable()){g[0]=1;g[1]=9}
        sync();runAnim();
      }else{
        combo=0;beep(200,.08);
        flash[i]={t:1,col:'#ef4444'};shake=7;sel=-1;
        sync();runAnim();
      }
    };
    el.innerHTML='<div class="panel row" style="justify-content:space-around"><span>نقاط <b class="gold big" id="ts">0</b></span><span>الوقت <b class="gold big" id="tt">'+T+'</b></span><span>أحسن <b class="gold big" id="tb">'+store.get('tenbest',0)+'</b></span></div>'+
      '<canvas id="tnc" width="660" height="660" style="width:100%;max-width:340px;display:block;margin:6px auto;border-radius:16px"></canvas>'+
      '<div style="max-width:340px;margin:0 auto;padding:0 2px"><div style="height:8px;border-radius:5px;background:#241a3d;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);overflow:hidden"><div id="tnFill" style="height:100%;width:100%;border-radius:5px;background:#3fae7a"></div></div>'+
      '<div id="tnC" style="display:none;text-align:center;font-size:12px;font-weight:700;margin-top:4px">سلسلة <span id="tnCN" style="unicode-bidi:bidi-override;direction:ltr">×2</span></div></div>'+
      '<p class="muted" style="text-align:center" id="tm">اختار أي رقمين مجموعهم 10 (في أي مكان). كل زوج صح بيتبدل بأرقام جديدة.</p>'+
      '<div id="tnw"></div>';
    cv=$('#tnc',el);ctx=cv?cv.getContext('2d'):null;
    if(cv)cv.addEventListener('click',ev=>{
      if(over)return;
      const b=cv.getBoundingClientRect();
      const x=(ev.clientX-b.left)/b.width*W,y=(ev.clientY-b.top)/b.height*H;
      const c=Math.floor((x-M)/(CS+GAP)),r=Math.floor((y-M)/(CS+GAP));
      if(c<0||c>=N||r<0||r>=N)return;
      const i=r*N+c;
      if(x-M-c*(CS+GAP)>CS||y-M-r*(CS+GAP)>CS)return;
      tap(i);
    });
    sync();paint();
    const cardEl=()=>document.getElementById('tnEnd');
    const endCard=()=>{
      const old=cardEl();if(old)old.remove();
      const rec=(score>best0)?'🏆 رقم جديد':('لسه مش أحسن من '+best0);
      el.insertAdjacentHTML('afterbegin','<div class="panel" id="tnEnd" style="text-align:center;margin:0 auto 8px;max-width:400px">'+
        '<div style="font-size:18px;font-weight:800">الوقت خلص</div>'+
        '<div class="muted" style="font-size:13px;margin-top:4px">جمعت '+score+' نقطة · '+pairs+' زوج · أحسن '+best+'</div>'+
        '<div class="muted" style="font-size:13px;margin-top:2px">'+rec+'</div>'+
        '<button class="btn" id="tnR" style="margin-top:10px;font-size:15px;padding:10px;max-width:200px">العب تاني</button>'+
        '<button class="btn alt" id="tnS" style="margin-top:8px;font-size:15px;padding:10px;max-width:200px">شارك نتيجتك</button></div>');
      const rb=$('#tnR',el);if(rb)rb.onclick=()=>restart();
      const sb=$('#tnS',el);if(sb)sb.onclick=()=>{try{shareResult('ten','جمعت '+score+' نقطة في «اجمع عشرة» 🔟')}catch(e){}};
    };
    const restart=()=>{try{stop()}catch(e){}start()};
    const stop=every(1000,()=>{
      left--;sync();
      if(left<=0){stop();over=true;if(score>best)best=score;store.set('tenbest',best);endCard();sync()}
    });
    window.__tn=()=>({g:()=>g.slice(),tap:tap,score:()=>score,over:()=>over,left:()=>left,sel:()=>sel,
      cellPos:i=>{if(!cv)return null;const p=cellXY(i),b=cv.getBoundingClientRect();
        return {x:b.left+(p.x+CS/2)/W*b.width,y:b.top+(p.y+CS/2)/H*b.height}},
      canvas:()=>cv});
    window.__tng={
      st:()=>({score,best,best0,left,over,combo,pairs,sel,
        fillWidth:($('#tnFill',el)?$('#tnFill',el).style.width:''),
        fillColor:($('#tnFill',el)?$('#tnFill',el).style.background:''),
        chipText:($('#tnC',el)?$('#tnC',el).textContent:''),
        chipShown:($('#tnC',el)?$('#tnC',el).style.display!=='none':false),
        cardText:(cardEl()?cardEl().textContent:''),cardFirst:(cardEl()?el.firstElementChild===cardEl():false),
        hasShare:!!document.getElementById('tnS'),g:()=>g.slice()}),
      tap:i=>{tap(i);return true},
      canvas:()=>cv,
      findPair:()=>{for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++)if(g[i]+g[j]===10)return [i,j];return null},
      badPair:()=>{for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++)if(g[i]+g[j]!==10)return [i,j];return null},
      cellPos:i=>{if(!cv)return null;const p=cellXY(i),b=cv.getBoundingClientRect();
        return {x:b.left+(p.x+CS/2)/W*b.width,y:b.top+(p.y+CS/2)/H*b.height}},
      setLeft:v=>{left=v;sync();return left},
      end:()=>{try{stop()}catch(e){}over=true;if(score>best)best=score;store.set('tenbest',best);endCard();sync();return true},
      reset:()=>{restart();return true},
      share:()=>{const b=document.getElementById('tnS');if(!b)return false;b.click();return true},
      cardText:()=>{const c=cardEl();return c?c.textContent:''},
      freeze:()=>{try{stop()}catch(e){}}
    };
  };
  start();
});
