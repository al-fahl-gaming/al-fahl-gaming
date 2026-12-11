/* ===== صيد الأعداد الأولية ===== */
add('primes','صيد الأعداد الأولية','🔢','ألعاب سرعة','دوس على الأعداد الأولية بس (اللي بتقبل القسمة على نفسها وعلى ١ بس) في ٤٥ ثانية. الغلط بينقّص نقطة',el=>{
  const q=s=>el.querySelector(s);
  const R=n=>Math.floor(Math.random()*n);
  const isP=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
  const PR=[],CO=[];for(let i=2;i<100;i++)(isP(i)?PR:CO).push(i);
  const mk=()=>Math.random()<.4?PR[R(PR.length)]:CO[R(CO.length)];
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const why=n=>{if(n<2)return ar(n)+' مش أولي';for(let i=2;i*i<=n;i++)if(n%i===0)return ar(n)+' = '+ar(i)+' × '+ar(n/i);return ar(n)+' أولي'};
  const TMAX=45;
  let gid=0;
  const start=()=>{
    gid++;const g=gid;
    let sc=0,t=TMAX,over=false,combo=0,bestCombo=0,right=0,wrong=0,msg='',rec=false;
    const best0=store.get('prbest',0)||0;
    let best=best0,bestCb=store.get('prcombo',0),cardShown=false;
    const cells=[];for(let i=0;i<16;i++)cells.push(mk());
    const paintHud=()=>{
      const h=q('#prh');if(!h)return;
      h.innerHTML='<span>الوقت <b class="gold" id="prt">'+ar(Math.max(0,t))+'</b></span>'+
        '<span>نقاط <b class="good" id="prs">'+ar(sc)+'</b></span>'+
        ((combo>1&&!over)?('<span class="gold">متتالي ×'+ar(combo)+'</span>'):'')+
        '<span>أفضل <b class="gold">'+ar(best)+'</b></span>';
      const bar=q('#prbar');if(bar){bar.style.width=Math.max(0,Math.min(100,(t/TMAX)*100))+'%';bar.style.background=t<=10?'#ef5350':'#ffd54a'}
      const tl=q('#prt');if(tl)tl.style.color=t<=10?'#ef5350':'';
    };
    const pop=(i,txt,ok)=>{
      const gq=q('#prg');if(!gq)return;const cell=gq.querySelectorAll('.pc')[i];if(!cell)return;
      const r=cell.getBoundingClientRect(),pr=gq.getBoundingClientRect();
      const sp=document.createElement('div');
      sp.className='prpop';sp.textContent=txt;
      sp.style.cssText='position:absolute;left:'+(r.left-pr.left+r.width/2)+'px;top:'+(r.top-pr.top)+'px;transform:translate(-50%,0);font-weight:bold;font-size:20px;color:'+(ok?'#69f0ae':'#ef5350')+';pointer-events:none;animation:prrise .8s ease-out forwards;z-index:5';
      gq.appendChild(sp);
      setTimeout(()=>{try{sp.remove()}catch(e){}},900);
    };
    const drawGrid=()=>{
      const gq=q('#prg');if(!gq)return;
      gq.innerHTML=cells.map((n,i)=>'<button class="pc" data-i="'+i+'" style="background:#2a1b4d;color:#fff;border:2px solid #5b3fa0;border-radius:12px;font-size:26px;font-weight:bold;padding:16px 0;cursor:pointer">'+ar(n)+'</button>').join('');
      gq.querySelectorAll('.pc').forEach(b=>b.onclick=()=>tap(+b.dataset.i));
    };
    const setMsg=(s)=>{const m=q('#prm');if(m)m.textContent=s||'دوس على الأعداد الأولية بس'};
    const tap=i=>{
      if(over||g!==gid)return;
      const n=cells[i],ok=isP(n);
      if(ok){
        combo++;right++;sc++;
        if(combo>1&&combo%5===0){sc+=2;msg='٥ صح على التوالي — زودنا ٢'}
        else msg=combo>1?('صح · متتالي ×'+ar(combo)):'صح';
        beep(800,.05);
      }else{
        combo=0;wrong++;sc=Math.max(0,sc-1);msg='غلط: '+why(n);beep(200,.08);
      }
      if(combo>bestCombo){bestCombo=combo;if(combo>bestCb){bestCb=combo;store.set('prcombo',combo)}}
      cells[i]=mk();
      drawGrid();paintHud();setMsg(msg);
      pop(i,ok?'+'+ar(1):'−'+ar(1),ok);
      const b=q('#prg').querySelectorAll('.pc')[i];
      if(b){b.style.borderColor=ok?'#66bb6a':'#ef5350'}
    };
    const card=()=>{
      const c=q('#prcard');if(!c)return;
      rec=sc>best0;
      if(rec){best=sc;store.set('prbest',sc)}
      const recLine=rec?'🏆 رقم جديد':(best0>0?('لسه مش أحسن من '+ar(best0)):'لسه مفيش رقم');
      c.style.display='';
      c.innerHTML='<div class="big good">خلص الوقت</div>'+
        '<div style="margin-top:6px">نقاطك <b class="gold">'+ar(sc)+'</b></div>'+
        '<div class="muted" style="margin-top:4px">صح '+ar(right)+' · غلط '+ar(wrong)+'</div>'+
        '<div class="muted" style="margin-top:2px">أحسن متتالية '+ar(bestCombo)+'</div>'+
        '<div style="margin-top:4px;font-weight:800">'+recLine+'</div>'+
        '<button class="btn" id="prnw" style="margin-top:10px;width:100%">العب تاني</button>'+
        '<button class="btn alt" id="prsh" style="margin-top:8px;width:100%">شارك نتيجتك</button>';
      const b=q('#prnw');if(b)b.onclick=()=>start();
      const sh=q('#prsh');if(sh)sh.onclick=()=>{try{shareResult('primes','طلعت من «صيد الأعداد الأولية» 🔢 بـ '+sc+' نقطة')}catch(e){}};
      cardShown=true;
      paintHud();
    };
    const end=()=>{
      if(over)return;
      over=true;t=0;
      paintHud();setMsg('خلص الوقت');
      const bar=q('#prbar');if(bar)bar.style.width='0%';
      card();
      beep(320,.2);
    };
    el.innerHTML=
      '<div class="panel pop" id="prcard" style="display:none;text-align:center"></div>'+
      '<div class="panel" id="prh" style="display:flex;justify-content:space-around;gap:6px;font-size:13px;flex-wrap:wrap"></div>'+
      '<div style="height:8px;background:#2a1b4d;border-radius:4px;overflow:hidden;margin:6px 0"><div id="prbar" style="height:100%;width:100%;background:#ffd54a"></div></div>'+
      '<style>@keyframes prrise{to{opacity:0;transform:translate(-50%,-28px)}}</style>'+
      '<div id="prg" style="position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px"></div>'+
      '<div id="prm" style="text-align:center;font-size:13.5px;min-height:36px;padding:6px 0">دوس على الأعداد الأولية بس</div>'+
      '<div class="panel" style="text-align:center;font-size:12.5px;line-height:1.7">الأعداد الأولية: ٢ ٣ ٥ ٧ ١١ ١٣ ١٧ ١٩ ٢٣... (١ مش أولي)</div>';
    drawGrid();paintHud();
    every(1000,()=>{
      if(over||g!==gid||!el.isConnected)return;
      t--;paintHud();
      if(t<=0)end();
    });
    window.__prx={
      st:()=>({sc,right,wrong,combo,bestCombo,t,over,card:cardShown,best0,best,msg,
        cells:cells.slice(),primes:cells.map(isP),
        pops:q('#prg')?q('#prg').querySelectorAll('.prpop').length:0,
        bar:(()=>{const b=q('#prbar');return b?b.style.width:''})(),
        barColor:(()=>{const b=q('#prbar');return b?b.style.background:''})(),
        timeColor:(()=>{const e=q('#prt');return e?e.style.color:''})()}),
      tap:i=>{tap(i);return true},
      tapPrime:()=>{const i=cells.findIndex(n=>isP(n));if(i<0)return false;tap(i);return true},
      tapComposite:()=>{const i=cells.findIndex(n=>!isP(n));if(i<0)return false;tap(i);return true},
      end:()=>{end();return true},
      setTime:v=>{t=v;paintHud();return t},
      dismiss:()=>{const c=q('#prcard');if(c)c.style.display='none';cardShown=false;return true},
      cardText:()=>{const c=q('#prcard');return c?c.textContent:''},
      share:()=>{const b=q('#prsh');if(b){b.click();return true}return false},
      restart:()=>{start();return true}};
    window.__pr=()=>({cells,tap,isP,sc:()=>sc,end,over:()=>over,msg:()=>msg,combo:()=>combo,why,
      right:()=>right,wrong:()=>wrong,time:()=>t,best:()=>best,bestCombo:()=>bestCombo,
      card:()=>{const c=q('#prcard');return !!c&&c.style.display!=='none'},
      cardText:()=>{const c=q('#prcard');return c?c.textContent:''},
      bar:()=>{const b=q('#prbar');return b?b.style.width:''}});
  };
  start();
});
