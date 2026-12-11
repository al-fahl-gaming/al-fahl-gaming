/* ===== إيقاع ===== */
add('beats','إيقاع','🥁','ألعاب سرعة','دوس على النوتة وهي بتعدي الخط — 4 مسارات، والنوتات بتيجي أسرع كل ما تلعب أحسن',el=>{
  const W=300,H=310,LANES=4,LW=W/LANES,HY=250;
  const COL=['#ef5350','#42a5f5','#66bb6a','#ffca28'];
  const best=()=>{const v=store.get('beatsbest',0);return typeof v==='number'?v:0};
  let notes=[],flashes=[],score=0,combo=0,maxc=0,lives=3,hits=0,miss=0,phase='play',tick=0,spawn=0,tickStop=null,jtxt='',jcol='#fff',jlife=0;
  const STYLE=`<style>
#beatroot{max-width:340px;margin:0 auto}
#beatroot *{box-sizing:border-box}
#beatroot .hud{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));text-align:center;font-size:12.5px;padding:8px 6px;border-radius:16px;background:#ffffff0d;border:1px solid #ffffff14;margin-bottom:6px}
#beatroot canvas{display:block;width:100%;max-width:300px;height:auto;margin:0 auto;border-radius:14px;background:#0b0620;box-shadow:0 8px 20px #0007}
#beatroot .lanes{display:flex;gap:6px;margin-top:8px}
#beatroot .lanes button{flex:1 1 0;min-width:0;height:58px;border-radius:14px;border:0;font-family:inherit;font-size:21px;font-weight:800;color:#12102a;cursor:pointer;touch-action:none;user-select:none;box-shadow:0 5px 0 #0006}
#beatroot .lanes button:active{transform:translateY(3px);box-shadow:0 2px 0 #0006}
#beatroot .tip{text-align:center;font-size:12px;opacity:.7;margin-top:6px}
</style>`;
  const hud=()=>{
    const s=$('#bsc',el);if(s)s.textContent=score;
    const c=$('#bcb',el);if(c)c.textContent=combo;
    const l=$('#blv',el);if(l)l.innerHTML=Array.from({length:3},(_,i)=>`<i style="display:inline-block;width:11px;height:11px;border-radius:50%;margin:0 2px;background:${i<lives?'#ff5252':'#ffffff22'}"></i>`).join('');
  };
  const judge=(t,c)=>{jtxt=t;jcol=c;jlife=1};
  const paint=()=>{
    const cv=$('#bcv',el);if(!cv)return;
    const g=cv.getContext('2d');
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#0b0620');bg.addColorStop(.7,'#170c33');bg.addColorStop(1,'#221046');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    for(let i=0;i<LANES;i++){
      g.fillStyle=i%2?'#ffffff08':'#ffffff04';g.fillRect(i*LW,0,LW,H);
      g.fillStyle=COL[i]+'22';g.fillRect(i*LW+2,HY-1,LW-4,4);
    }
    g.fillStyle='#ffffff1a';for(let i=1;i<LANES;i++)g.fillRect(i*LW-1,0,2,H);
    g.fillStyle='#ffd54a';g.fillRect(0,HY-2,W,4);
    g.fillStyle='#ffd54a55';g.fillRect(0,HY-8,W,16);
    for(const f of flashes){
      g.fillStyle=COL[f.l]+Math.round(f.a*110).toString(16).padStart(2,'0');
      g.fillRect(f.l*LW,0,LW,H);
    }
    for(const n of notes){
      const x=n.l*LW+5,w=LW-10,y=n.y;
      g.fillStyle=COL[n.l];g.beginPath();
      if(g.roundRect)g.roundRect(x,y,w,16,7);else g.rect(x,y,w,16);
      g.fill();
      g.fillStyle='#ffffff77';g.beginPath();
      if(g.roundRect)g.roundRect(x+3,y+3,w-6,4,2);else g.rect(x+3,y+3,w-6,4);
      g.fill();
    }
    for(let i=0;i<LANES;i++){
      g.fillStyle='#ffffff55';g.font='bold 15px sans-serif';g.textAlign='center';
      g.fillText(String(i+1),i*LW+LW/2,H-10);
    }
    if(jlife>0){
      g.globalAlpha=Math.min(1,jlife*1.6);
      g.fillStyle=jcol;g.font='bold 26px sans-serif';g.textAlign='center';
      g.fillText(jtxt,W/2,HY-34);
      g.globalAlpha=1;
    }
    hud();
  };
  const spawnNote=()=>{
    const l=Math.floor(Math.random()*LANES);
    notes.push({l,y:-18});
    if(Math.random()<.16)notes.push({l:(l+1+Math.floor(Math.random()*3))%LANES,y:-18});
  };
  const hit=l=>{
    if(phase!=='play')return;
    let bestN=null,bd=1e9;
    for(const n of notes){if(n.l!==l)continue;const d=Math.abs(n.y-HY);if(d<bd){bd=d;bestN=n}}
    if(bestN&&bd<34){
      notes.splice(notes.indexOf(bestN),1);
      hits++;combo++;maxc=Math.max(maxc,combo);
      const perfect=bd<12;
      score+=(perfect?30:15)*(1+Math.floor(combo/10));
      judge(perfect?'مظبوط':'كويس',perfect?'#ffd54a':'#4fc3f7');
      beep(perfect?760:560,.05);
      flashes.push({l,a:1});
    }else{
      combo=0;judge('بدري','#ff8a65');beep(140,.05);
    }
    paint();
  };
  const end=()=>{
    if(phase==='over')return;
    phase='over';
    if(tickStop){tickStop();tickStop=null}
    const prev=best(),rec=score>prev;
    if(rec)store.set('beatsbest',score);
    const acc=(hits+miss)?Math.round(hits*100/(hits+miss)):0;
    el.innerHTML=STYLE+`<div id="beatroot"><div class="panel pop" style="padding:18px">
      <div class="big gold">${score} نقطة</div>
      <div class="muted" style="margin-top:8px">دقة <b style="color:#fff">${acc}%</b> · أطول سلسلة <b style="color:#fff">${maxc}</b></div>
      <div class="muted" style="font-size:13px;margin-top:4px">${rec?'رقم قياسي جديد':'أحسن نتيجة ليك '+prev}</div>
      <div class="row" style="margin-top:14px;gap:8px"><button class="btn sm" id="bag" style="margin:0">العب تاني</button><button class="btn sm alt" id="bsh" style="margin:0">شارك نتيجتك</button></div>
    </div></div>`;
    $('#bag',el).onclick=()=>start();
    $('#bsh',el).onclick=()=>shareResult('beats',`جبت ${score} نقطة بدقة ${acc}% في «إيقاع» — العب على الفحل جيمنج`);
  };
  const step=()=>{
    if(phase!=='play')return;
    tick++;spawn--;
    if(spawn<=0){spawnNote();spawn=Math.max(15,44-Math.floor(score/300))}
    const sp=2.6+Math.min(1.9,score/1100);
    for(const n of notes)n.y+=sp;
    for(const f of flashes)f.a-=.08;
    flashes=flashes.filter(f=>f.a>0);
    if(jlife>0)jlife-=.03;
    const gone=[];
    for(const n of notes)if(n.y>HY+40)gone.push(n);
    if(gone.length){
      notes=notes.filter(n=>gone.indexOf(n)<0);
      miss+=gone.length;combo=0;lives-=1;
      judge('فاتت','#ff5252');beep(120,.12);
      if(lives<=0){end();return}
    }
    paint();
  };
  const start=()=>{
    if(tickStop){tickStop();tickStop=null}
    notes=[];flashes=[];score=0;combo=0;maxc=0;lives=3;hits=0;miss=0;phase='play';tick=0;spawn=20;jtxt='';jlife=0;
    el.innerHTML=STYLE+`<div id="beatroot">
      <div class="hud">
        <span>نقط <b class="gold" id="bsc" style="font-size:18px">0</b></span>
        <span>سلسلة <b class="gold" id="bcb" style="font-size:18px">0</b></span>
        <span>فرص <b id="blv" style="font-size:16px"></b></span>
      </div>
      <canvas id="bcv" width="${W}" height="${H}"></canvas>
      <div class="lanes" dir="ltr">${[0,1,2,3].map(i=>`<button data-l="${i}" style="background:${COL[i]}">${i+1}</button>`).join('')}</div>
      <div class="tip">دوس على الزرار اللي بلون النوتة وهي على الخط الذهبي · الكيبورد D F J K شغال كمان</div>
    </div>`;
    $$('[data-l]',el).forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();hit(+b.dataset.l)}));
    paint();
    tickStop=every(16,step);
  };
  const onKey=e=>{
    const m={ArrowLeft:0,ArrowDown:1,ArrowUp:2,ArrowRight:3,d:0,f:1,j:2,k:3,D:0,F:1,J:2,K:3}[e.key];
    if(m!==undefined){e.preventDefault();hit(m)}
  };
  window.addEventListener('keydown',onKey);
  onLeave(()=>window.removeEventListener('keydown',onKey));
  window.__beats=()=>({score:()=>score,combo:()=>combo,lives:()=>lives,hits:()=>hits,miss:()=>miss,maxc:()=>maxc,phase:()=>phase,
    notes:()=>notes.map(n=>({l:n.l,y:Math.round(n.y)})),hit:l=>hit(l),addNote:(l,y)=>notes.push({l,y}),
    step:()=>step(),end:()=>end(),start:()=>start(),again:()=>{const b=$('#bag',el);if(b)b.click()},
    best:best,hy:()=>HY,lanes:()=>$$('[data-l]',el),canvas:()=>$('#bcv',el),judgeTxt:()=>jtxt,
    freeze:()=>{if(tickStop){tickStop();tickStop=null}}});
  start();
});
