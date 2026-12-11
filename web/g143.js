/* ===== مساحة ومحيط ===== */
add('area','مساحة ومحيط','📐','ألعاب ذكاء','احسب مساحة أو محيط المستطيل المرسوم. 12 سؤال، وكل غلطة بتاخد روح من 3',el=>{
  const R=n=>Math.floor(Math.random()*n);
  const gen=q=>{const mx=q<4?7:q<8?11:16;const w=2+R(mx-1);let h=2+R(mx-1);if(q%3===2)h=w;const per=q%2===1;const ans=per?2*(w+h):w*h;return {w,h,per,ans}};
  const opts=c=>{const a=c.ans,o=[a];[c.per?c.w*c.h:2*(c.w+c.h),a+2,a-2,a+c.w,a-c.h,a+10].forEach(v=>{if(v>0&&o.indexOf(v)<0&&o.length<4)o.push(v)});
    let k=1;while(o.length<4){if(o.indexOf(a+k)<0)o.push(a+k);k++}
    for(let i=o.length-1;i>0;i--){const j=R(i+1);const t=o[i];o[i]=o[j];o[j]=t}return o};
  const shapeSVG=c=>{
    const MAXW=200,MAXH=88,pad=50;
    const k=Math.min(MAXW/c.w,MAXH/c.h);
    const W=Math.round(c.w*k),H=Math.round(c.h*k);
    const vw=W+pad*2,vh=H+32;
    const x0=pad,y0=22;
    let inner='',lines='';
    if(!c.per){
      inner=`<rect x="${x0}" y="${y0}" width="${W}" height="${H}" rx="3" fill="#2a1b4d" stroke="#ffd54f" stroke-width="2.5"/>`;
      if(c.w*c.h<=64){
        const sw=W/c.w,sh=H/c.h;
        for(let i=1;i<c.w;i++){const x=(x0+i*sw).toFixed(1);lines+=`<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0+H}" stroke="#ffffff30" stroke-width="1"/>`}
        for(let j=1;j<c.h;j++){const y=(y0+j*sh).toFixed(1);lines+=`<line x1="${x0}" y1="${y}" x2="${x0+W}" y2="${y}" stroke="#ffffff30" stroke-width="1"/>`}
      }
    }else{
      inner=`<rect x="${x0}" y="${y0}" width="${W}" height="${H}" rx="3" fill="#152238" stroke="#40c4ff" stroke-width="5"/>`;
    }
    const labels=`<text x="${x0+W/2}" y="${y0-7}" fill="#cfc6ff" font-size="13" text-anchor="middle">${c.w} سم</text>
      <text x="${x0+W+25}" y="${y0+H/2+4}" fill="#cfc6ff" font-size="13" text-anchor="middle">${c.h} سم</text>`;
    return `<svg width="${vw}" height="${vh}" viewBox="0 0 ${vw} ${vh}" style="display:block;margin:0 auto">${inner}${lines}${labels}</svg>`;
  };
  const formula=c=>c.per?`2 × (${c.w} + ${c.h}) = ${c.ans} سم`:`${c.w} × ${c.h} = ${c.ans} سم²`;
  const verdict=sc=>sc>=10?'مهندس مساحات':(sc>=6?'مش وحش':'محتاج تدريب');
  let gen2=0;
  const start=()=>{
    const my=++gen2;
    const TOT=12;
    const prevBest=+(store.get('arbest',0)||0);
    let q=0,sc=0,lives=3,over=false,cur=null,streak=0,bestStreak=0,frz=false,rec=false;

    el.innerHTML=`<div id="arEnd" style="display:none"></div>
      <div class="panel row" style="justify-content:space-between;padding:8px 6px;gap:4px;text-align:center">
        <span style="font-size:13px;color:#cfc6ff;white-space:nowrap">صح <b class="good big" id="as">0</b></span>
        <span style="font-size:13px;color:#cfc6ff;white-space:nowrap">أرواح <b id="al" style="display:inline-flex;gap:4px;vertical-align:middle"></b></span>
        <span style="font-size:12px;color:#cfc6ff;white-space:nowrap">أحسن نتيجة <b class="gold big" id="ab">${prevBest>0?prevBest:'—'}</b></span></div>
      <p id="aq" style="text-align:center;margin:0 0 6px;font-size:13px;color:#cfc6ff">سؤال <b class="gold">1</b> من ${TOT} · المساحة ولا المحيط؟</p>
      <div class="panel" id="acard" style="text-align:center;padding:4px 4px 2px"><div id="at" style="font-size:14px;color:#cfc6ff;margin:2px 0 0">المساحة = ؟</div><div id="ad"></div></div>
      <div id="ao" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px"></div>
      <div class="panel" id="am" style="text-align:center;min-height:22px;padding:8px;margin-top:8px;font-size:14px">المساحة = الطول × العرض</div>`;
    const hearts=()=>{const h=$('#al',el);if(h)h.innerHTML=[0,1,2].map(i=>`<span style="width:12px;height:12px;border-radius:50%;display:inline-block;background:${i<lives?'#ef5350':'#ffffff22'};box-shadow:${i<lives?'0 0 8px #ef535088':'none'}"></span>`).join('')};
    const next=()=>{if(my!==gen2||over)return;
      cur=gen(q);cur.lock=false;cur.o=opts(cur);
      $('#aq',el).innerHTML=`سؤال <b class="gold">${q+1}</b> من ${TOT} · ${cur.per?'احسب المحيط':'احسب المساحة'}`;
      $('#at',el).textContent=cur.per?'المحيط = ؟':'المساحة = ؟';
      $('#ad',el).innerHTML=shapeSVG(cur);
      $('#am',el).textContent=cur.per?'المحيط = الطول + العرض + الطول + العرض':'المساحة = الطول × العرض';
      $('#ao',el).innerHTML=cur.o.map(v=>`<button class="ao" data-v="${v}" style="font-size:24px;font-weight:bold;padding:12px 0;border-radius:12px;cursor:pointer;color:#fff;background:#2a1b4d;border:2px solid #5b3fa0">${v}</button>`).join('');
      $$('.ao',el).forEach(b=>b.onclick=()=>pick(+b.dataset.v))};
    const pick=v=>{if(over||!cur||cur.lock)return;cur.lock=true;
      const ok=v===cur.ans;
      if(ok){sc++;streak++;if(streak>bestStreak)bestStreak=streak;beep(800,.08)}else{lives--;streak=0;beep(200,.12)}
      $('#as',el).textContent=sc;hearts();
      $$('.ao',el).forEach(b=>{const bv=+b.dataset.v;
        if(bv===cur.ans){b.style.borderColor='#69f0ae';b.style.background='#1b3a2a';b.style.boxShadow='0 0 0 3px #69f0ae66'}
        else if(bv===v){b.style.borderColor='#ef5350';b.style.background='#3a1b1b';b.style.boxShadow='0 0 0 3px #ef535066'}
        else b.style.opacity='.5';
        b.disabled=true});
      const f=formula(cur);
      $('#am',el).innerHTML=ok?`<b class="good">صح</b> · ${f}${streak>=3?` · متتالية ${streak}`:''}`:`<b class="bad">غلط</b> · ${f}`;
      q++;
      if(frz)return;
      if(lives<=0||q>=TOT)later(1500,end);else later(1500,next)};

    const recLine=()=>rec?'أحسن نتيجة ليك':(prevBest>0?'أحسن نتيجة قبل كده: '+prevBest:'لسه مفيش نتيجة مسجلة');
    const shareLine=()=>'مساحة ومحيط: جبت '+sc+' صح من '+Math.max(1,q)+' · الدقة '+Math.round(sc*100/Math.max(1,q))+' من 100 في الفحل جيمنج';
    const showCard=()=>{
      const c=$('#arEnd',el);
      if(!c)return;
      c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
        '<div class="big gold">خلصت الأسئلة</div>'+
        '<div class="big" style="margin-top:2px">'+verdict(sc)+'</div>'+
        '<div class="big gold" style="margin-top:2px">صح '+sc+' من '+Math.max(1,q)+'</div>'+
        '<div style="margin-top:4px;font-size:13px">الدقة: '+Math.round(sc*100/Math.max(1,q))+' من 100</div>'+
        '<div style="margin-top:4px;font-size:13px">أطول متتالية: '+bestStreak+' · '+(lives<=0?'خلصت الأرواح':'كمّلت الأسئلة')+'</div>'+
        '<div style="margin-top:4px;font-size:13px">'+recLine()+'</div>'+
        '<div class="row" style="gap:8px;margin-top:10px">'+
          '<button class="btn" id="arAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
          '<button class="btn alt" id="arSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
        '</div></div>';
      c.style.display='';
      const a=$('#arAg',el);if(a)a.onclick=()=>start();
      const s=$('#arSh',el);if(s)s.onclick=()=>shareResult('area',shareLine());
      try{window.scrollTo(0,0)}catch(x){}
    };

    const end=()=>{if(my!==gen2)return;
      over=true;
      if(sc>prevBest&&sc>0){rec=true;try{store.set('arbest',sc)}catch(e){}}
      const b=$('#ab',el);if(b)b.textContent=(sc>prevBest?sc:prevBest)>0?(sc>prevBest?sc:prevBest):'—';
      if(rec&&sc>0){try{SFX.play('win')}catch(e){}try{confetti()}catch(e){}}
      const played=Math.max(1,q);
      $('#ad',el).innerHTML='';$('#ao',el).innerHTML='';
      const ac=$('#acard',el);if(ac)ac.style.display='none';
      $('#aq',el).innerHTML=`<b class="gold">خلصت</b> · ${played===1?'سؤال واحد':played===2?'سؤالين':played+' أسئلة'}`;
      const m=$('#am',el);if(m)m.style.display='none';
      showCard();
    };

    hearts();
    window.__ac=()=>({cur:()=>cur,pick,sc:()=>sc,lives:()=>lives,gen,opts,streak:()=>streak,bestStreak:()=>bestStreak,
      over:()=>over,best:()=>+(store.get('arbest',0)||0),prevBest:()=>prevBest,rec:()=>rec,restart:start,freeze:v=>{frz=v!==false},
      adv:()=>{if(cur&&cur.lock)next()},
      endNow:()=>{end()},
      verdict:()=>verdict(sc),recLine,shareLine,
      card:()=>{const c=$('#arEnd',el);return !!c&&c.style.display!=='none'},
      cardText:()=>{const c=$('#arEnd',el);return c?c.textContent:''},
      cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='arEnd',
      hasShare:()=>!!$('#arSh',el),
      share:()=>{const b=$('#arSh',el);if(b){b.click();return true}return false},
      again:()=>{const b=$('#arAg',el);if(b){b.click();return true}return false},
      hud:()=>({s:$('#as',el)?$('#as',el).textContent:'',b:$('#ab',el)?$('#ab',el).textContent:'',hearts:$('#al',el)?$('#al',el).children.length:0}),
      qLine:()=>$('#aq',el)?$('#aq',el).textContent:'',
      msg:()=>$('#am',el)?$('#am',el).textContent:'',
      msgShown:()=>{const m=$('#am',el);return !!m&&m.style.display!=='none'},
      shape:()=>$('#ad',el)?$('#ad',el).innerHTML:'',
      optBtns:()=>$$('.ao',el).map(b=>({v:+b.dataset.v,disabled:b.disabled})),
      gridRect:()=>{const g=$('#ao',el);const r=g.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}},
      msgRect:()=>{const m=$('#am',el);const r=m.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}}});
    next();
  };
  start();
});
