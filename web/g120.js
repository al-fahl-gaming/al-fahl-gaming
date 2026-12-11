/* ===== حساب الوقت ===== */
add('timediff','حساب الوقت','⏳','ألعاب ذكاء','احسب المدة بين وقتين أو الساعة بعد مدة (١٠ أسئلة). كل سؤال فيه ساعة مرسومة بتوريك الوقت، ولما تجاوب بتشوف ساعة النهاية والقوس الدهبي اللي بيوضح المدة',el=>{
  const R=n=>Math.floor(Math.random()*n);
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]||c).join('');
  const fmtT=m=>{const h=Math.floor(m/60)%12||12,mm=m%60;return h+':'+String(mm).padStart(2,'0')};
  const fmtD=m=>{const h=Math.floor(m/60),mm=m%60;const hs=h===1?'ساعة':h===2?'ساعتين':h+' ساعات';return h&&mm?(hs+' و'+mm+' دقيقة'):(h?hs:(mm+' دقيقة'))};
  const TOT=10;
  const plA=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
  const plQ=n=>n===0?'ولا سؤال':n===1?'سؤال واحد':n===2?'سؤالين':(n<=10?n+' أسئلة':n+' سؤال');
  const playedN=()=>Math.max(1,q);
  const best0=+(store.get('tdbest',0)||0),sbest0=+(store.get('tdstreak',0)||0),acc0=+(store.get('tdacc',0)||0);
  let q=0,score=0,over=false,cur=null,streak=0,beststreak=0,review=[],liveBest=best0,sbest=sbest0,bestAcc=acc0,recBase=best0;

  const pt=(cx,cy,r,mins)=>{const th=((mins%720)/720)*Math.PI*2;return [cx+r*Math.sin(th),cy-r*Math.cos(th)]};
  const ptm=(cx,cy,r,mins)=>{const th=((mins%60)/60)*Math.PI*2;return [cx+r*Math.sin(th),cy-r*Math.cos(th)]};
  const clockSVG=(mins,arcMin)=>{
    const cx=50,cy=50;
    const hA=pt(cx,cy,25,mins),mA=ptm(cx,cy,37,mins);
    let ticks='';
    for(let i=0;i<12;i++){const a=pt(cx,cy,44,i*60),b=pt(cx,cy,39,i*60);
      ticks+='<line x1="'+a[0].toFixed(1)+'" y1="'+a[1].toFixed(1)+'" x2="'+b[0].toFixed(1)+'" y2="'+b[1].toFixed(1)+'" stroke="rgba(255,255,255,.35)" stroke-width="1.6"/>'}
    let arc='';
    if(arcMin&&arcMin>0){
      const a1=pt(cx,cy,44,mins),a2=pt(cx,cy,44,mins+arcMin);
      const large=arcMin>360?1:0;
      arc='<path d="M'+a1[0].toFixed(1)+' '+a1[1].toFixed(1)+' A44 44 0 '+large+' 1 '+a2[0].toFixed(1)+' '+a2[1].toFixed(1)+'" fill="none" stroke="#ffd54a" stroke-width="5" opacity=".9" stroke-linecap="round"/>';
    }
    return '<svg viewBox="0 0 100 100" width="108" height="108" style="display:block">'+
      '<circle cx="50" cy="50" r="47" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.22)" stroke-width="2"/>'+ticks+arc+
      '<line class="txh" x1="50" y1="50" x2="'+hA[0].toFixed(1)+'" y2="'+hA[1].toFixed(1)+'" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>'+
      '<line class="txm" x1="50" y1="50" x2="'+mA[0].toFixed(1)+'" y2="'+mA[1].toFixed(1)+'" stroke="#ffd54a" stroke-width="2.6" stroke-linecap="round"/>'+
      '<circle cx="50" cy="50" r="3.2" fill="#ffffff"/></svg>';
  };

  const mk=()=>{
    const step=q<5?30:15;
    const st=(R(12*60/step))*step;
    const d=step*(1+R(q<5?8:14));
    if(q%2===0)return{t:'بدأ الفيلم الساعة '+fmtT(st)+' وخلص الساعة '+fmtT(st+d)+'. الفيلم استمر قد إيه؟',a:fmtD(d),k:d,dur:true,st,d};
    return{t:'الساعة '+fmtT(st)+' وعدّى '+fmtD(d)+'. الساعة بقت كام؟',a:fmtT(st+d),k:st+d,dur:false,st,d};
  };

  const mkCur=()=>{
    const c=mk();const set=new Set([c.a]);let g=0;
    while(set.size<4&&g++<400){
      const dv=15*(1+R(6))*(R(2)?1:-1);
      const k=c.k+dv;
      if(k>0)set.add(c.dur?fmtD(k):fmtT(k));
    }
    let fb=1;
    while(set.size<4&&fb<200){const k=c.k+15*fb;if(k>0)set.add(c.dur?fmtD(k):fmtT(k));fb++}
    cur={...c,opts:[...set].sort(()=>Math.random()-.5),done:false,picked:''};
    return cur;
  };

  const clocksHtml=()=>{
    if(!cur)return '';
    const showEnd=cur.dur||cur.done;
    let h='<div style="display:flex;gap:14px;justify-content:center;align-items:flex-start;flex-wrap:wrap">'+
      '<div style="text-align:center"><div id="txC1">'+clockSVG(cur.st,cur.done?cur.d:0)+'</div>'+
      '<div class="muted" style="font-size:11.5px;margin-top:2px">البداية <b dir="ltr">'+fmtT(cur.st)+'</b></div></div>';
    if(showEnd){
      h+='<div style="text-align:center"><div id="txC2">'+clockSVG(cur.st+cur.d,0)+'</div>'+
        '<div class="muted" style="font-size:11.5px;margin-top:2px">النهاية <b dir="ltr">'+fmtT(cur.st+cur.d)+'</b></div></div>';
    }
    return h+'</div>';
  };

  const shell=()=>{
    el.innerHTML=`<div class="panel" id="txCard" style="display:none;text-align:center;padding:12px;margin:0 auto 8px;width:min(94vw,352px);box-sizing:border-box"></div>
      <div id="txBody">
        <div class="panel" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px 8px;font-size:12.5px;text-align:center;padding:8px 10px;width:min(94vw,352px);box-sizing:border-box;margin:0 auto">
          <span>سؤال <b class="gold" id="dq">1</b>/10</span>
          <span>صح <b class="good" id="ds">0</b></span>
          <span>متتالي <b id="dsk2">0</b></span>
          <span>الأفضل <b class="gold" id="tdb">0</b></span></div>
        <div class="panel" id="tqp" style="text-align:center;width:min(94vw,352px);box-sizing:border-box;margin:8px auto 0"><div class="gold" id="dt" style="font-size:17px;line-height:1.8;font-weight:700"></div></div>
        <div id="tclk" style="margin:8px auto 0;width:min(94vw,352px)"></div>
        <div id="do" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:min(94vw,352px);margin:8px auto 0"></div>
        <div class="panel" id="dm" style="text-align:center;width:min(94vw,352px);box-sizing:border-box;font-size:12.5px;min-height:34px;display:flex;align-items:center;justify-content:center;margin:8px auto 0">بُص على الساعة وبعدين اختار</div>
      </div>`;
  };

  const drawHud=()=>{
    const a=$('#dq',el);if(a)a.textContent=Math.min(q+1,TOT);
    const b=$('#ds',el);if(b)b.textContent=score;
    const c=$('#dsk2',el);if(c)c.textContent=streak;
    const d=$('#tdb',el);if(d)d.textContent=Math.max(liveBest,score);
  };

  const draw=()=>{
    if(over)return false;
    drawHud();
    const dt=$('#dt',el);if(dt)dt.textContent=cur?cur.t:'';
    const ck=$('#tclk',el);if(ck)ck.innerHTML=clocksHtml();
    const doEl=$('#do',el);
    if(doEl){
      doEl.innerHTML=cur?cur.opts.map(o=>{
        let bg='';
        if(cur.done){if(o===cur.a)bg='background:#2e7d32;color:#eaffea;';else if(o===cur.picked)bg='background:#c62828;color:#fff;';}
        const dr=/[\u0600-\u06FF]/.test(o)?'rtl':'ltr';
        return '<button class="btn" data-v="'+o+'" style="font-size:18px;padding:13px 4px;'+bg+'" dir="'+dr+'">'+o+'</button>';
      }).join(''):'';
      $$('#do button',el).forEach(b=>b.onclick=()=>pick(b.dataset.v));
    }
    const dm=$('#dm',el);
    if(dm){
      if(cur&&cur.done){
        const ok=cur.picked===cur.a;
        dm.innerHTML=(ok?'<b class="good">صح ✅</b>':'<b class="bad">غلط ❌</b> · الصح: <b dir="ltr">'+cur.a+'</b>')+
          '<div style="font-size:12px;opacity:.85;margin-top:2px">الحساب: <span dir="ltr">'+fmtT(cur.st)+'</span> + '+fmtD(cur.d)+' = <span dir="ltr">'+fmtT(cur.st+cur.d)+'</span></div>';
      }else{
        dm.innerHTML='بُص على الساعة وبعدين اختار';
      }
    }
    return true;
  };

  const showCard=html=>{
    const cardEl=$('#txCard',el),bodyEl=$('#txBody',el);
    if(cardEl){cardEl.innerHTML=html;cardEl.style.display='block'}
    if(bodyEl)bodyEl.style.display='none';
    const a=$('#txA',el);if(a)a.onclick=()=>start();
    const sh=$('#txSh',el);if(sh)sh.onclick=()=>shareResult('timediff','جبت '+score+' من '+playedN()+' في «حساب الوقت» على الفحل جيمنج');
  };

  const pick=v=>{
    if(over||!cur||cur.done)return false;
    const ok=v===cur.a;
    cur.done=true;cur.picked=v;
    if(ok){score++;streak++;if(streak>beststreak)beststreak=streak;beep(700,.05);
      if(score>liveBest){liveBest=score;store.set('tdbest',liveBest)}
    }
    else{streak=0;beep(150,.15);review.push({n:q+1,a:cur.a,picked:v})}
    draw();
    later(1700,next);
    return ok;
  };

  const next=()=>{
    if(over)return false;
    q++;
    if(q>=TOT){end();return false}
    mkCur();draw();
    return true;
  };

  const end=()=>{
    if(over)return;
    over=true;
    const played=playedN();
    const rec=score>recBase&&score>0;
    if(rec){recBase=score;store.set('tdbest',score);liveBest=score}
    const best=Math.max(recBase,score);
    const sbestNow=+(store.get('tdstreak',0)||0);
    if(beststreak>sbestNow)store.set('tdstreak',beststreak);
    const sbestV=Math.max(sbestNow,beststreak);
    const pct=Math.round(score*100/played);
    const accNow=+(store.get('tdacc',0)||0);
    if(pct>accNow)store.set('tdacc',pct);
    const accBest=Math.max(accNow,pct);
    if(rec){try{SFX.play('win');confetti()}catch(e){}}
    showCard(
      '<div class="big '+(rec?'good':'gold')+'">'+(rec?'رقم قياسي جديد!':'خلصت الجولة')+'</div>'+
      '<div style="font-size:14.5px;margin-top:6px">جبت '+plA(score)+' صح من '+plQ(played)+'</div>'+
      '<div style="font-size:13.5px;margin-top:4px;color:#cfc6ff">دقة <b class="gold">'+pct+'٪</b></div>'+
      '<div style="font-size:13px;margin-top:4px;color:#cfc6ff">أطول سلسلة في الجولة: <b class="gold">'+plA(beststreak)+'</b></div>'+
      '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">أحسن نتيجة عندك: <b class="gold">'+plA(best)+' صح</b></div>'+
      '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">أطول سلسلة عندك: <b class="gold">'+plA(sbestV)+'</b></div>'+
      '<p class="muted" style="margin:6px 0 8px;font-size:12.5px">أحسن دقة عندك: <b class="gold">'+accBest+'٪</b> · كمّلت الأسئلة</p>'+
      '<div class="row" style="gap:8px"><button class="btn" id="txA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button><button class="btn alt" id="txSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div>'
    );
  };

  const start=()=>{
    q=0;score=0;over=false;streak=0;beststreak=0;review=[];
    liveBest=+(store.get('tdbest',0)||0);sbest=+(store.get('tdstreak',0)||0);bestAcc=+(store.get('tdacc',0)||0);
    recBase=liveBest;
    shell();
    mkCur();draw();
    return true;
  };

  window.__tx={
    st:()=>({q,score,over,streak,beststreak,best:liveBest,sbest,answered:!!(cur&&cur.done),type:cur?(cur.dur?'dur':'end'):'',opts:cur?cur.opts.length:0}),
    cur:()=>cur?{t:cur.t,a:cur.a,k:cur.k,dur:cur.dur,st:cur.st,d:cur.d,opts:cur.opts.slice(),done:cur.done,picked:cur.picked}:null,
    pick:v=>pick(v),
    next:()=>next(),
    end:()=>end(),
    start:()=>start(),
    clocks:()=>{const c1=$('#txC1',el),c2=$('#txC2',el);return {c1:!!c1,c2:!!c2,arcs:el.querySelectorAll('path').length}},
    handX:(mins,r)=>ptm(50,50,r,mins)[0],
    handY:(mins,r)=>ptm(50,50,r,mins)[1],
    card:()=>{const c=$('#txCard',el);return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#txCard',el);return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='txCard',
    bodyDisp:()=>{const b=$('#txBody',el);return b?b.style.display:''},
    setScore:n=>{score=n;return score},
    setQ:n=>{q=n;return q},
    endNow:n=>{if(typeof n==='number')score=n;end();return over},
    review:()=>review.slice(),
    draw:()=>draw()
  };

  start();
});
