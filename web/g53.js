/* ===== عواصم الدول ===== */
add('capitals','عواصم الدول','🏛️','ألعاب معلومات','٢٠ سؤال عن عواصم الدول — علم الدولة بيتحرك فوق، وإنت تختار العاصمة الصح من أربع',el=>{
  const ok=alive();
  const W=640,H=420;
  const D=[['مصر','القاهرة'],['السعودية','الرياض'],['الإمارات','أبوظبي'],['الكويت','مدينة الكويت'],['قطر','الدوحة'],['البحرين','المنامة'],['عُمان','مسقط'],['الأردن','عمّان'],['لبنان','بيروت'],['سوريا','دمشق'],['العراق','بغداد'],['اليمن','صنعاء'],['ليبيا','طرابلس'],['تونس','تونس'],['الجزائر','الجزائر'],['المغرب','الرباط'],['السودان','الخرطوم'],['موريتانيا','نواكشوط'],['الصومال','مقديشو'],['فرنسا','باريس'],['ألمانيا','برلين'],['إيطاليا','روما'],['إسبانيا','مدريد'],['تركيا','أنقرة'],['اليابان','طوكيو'],['الصين','بكين'],['الهند','نيودلهي'],['البرازيل','برازيليا'],['كندا','أوتاوا'],['أستراليا','كانبرا'],['روسيا','موسكو'],['بريطانيا','لندن'],['أمريكا','واشنطن'],['الأرجنتين','بوينس آيرس'],['جنوب أفريقيا','بريتوريا'],['نيجيريا','أبوجا'],['كينيا','نيروبي'],['إثيوبيا','أديس أبابا']];
  const F={
    'مصر':{d:'h',c:['#ce1126','#f7f7f7','#111'],s:[['eagle','#c9a227']]},
    'السعودية':{d:'h',c:['#1a7a3c'],s:[['sword','#fff']]},
    'الإمارات':{d:'h',c:['#00843d','#fff','#111'],s:[['vbar','#ce1126']]},
    'الكويت':{d:'h',c:['#00843d','#fff','#ce1126'],s:[['trap','#111']]},
    'قطر':{d:'h',c:['#8a1538'],s:[['serr','#fff']]},
    'البحرين':{d:'h',c:['#ce1126'],s:[['serr','#fff']]},
    'عُمان':{d:'h',c:['#fff','#ce1126','#00843d'],s:[['vbar','#ce1126'],['eagle','#fff',0.14,0.5,0.05]]},
    'الأردن':{d:'h',c:['#111','#fff','#007a3d'],s:[['tri','#ce1126'],['star5','#fff',0.2,0.5,0.07]]},
    'لبنان':{d:'h',c:['#ce1126','#fff','#ce1126'],s:[['cedar','#007a3d']]},
    'سوريا':{d:'h',c:['#ce1126','#fff','#111'],s:[['star5','#007a3d',0.34,0.5,0.055],['star5','#007a3d',0.66,0.5,0.055]]},
    'العراق':{d:'h',c:['#ce1126','#fff','#111'],s:[['bar2','#007a3d']]},
    'اليمن':{d:'h',c:['#ce1126','#fff','#111']},
    'ليبيا':{d:'h',c:['#e70013','#111','#009e60'],s:[['cs','#fff']]},
    'تونس':{d:'h',c:['#e70013'],s:[['disc','#fff',0.5,0.5,0.27],['cs','#e70013',0.47,0.5,0.17]]},
    'الجزائر':{d:'v',c:['#006233','#fff'],s:[['cs','#d21034']]},
    'المغرب':{d:'h',c:['#c1272d'],s:[['star5','#006233',0.5,0.5,0.24]]},
    'السودان':{d:'h',c:['#d21034','#fff','#111'],s:[['tri','#007229']]},
    'موريتانيا':{d:'h',c:['#006233'],s:[['band','#d01c1f',0,0.15],['band','#d01c1f',0.85,0.15],['cs','#ffc400']]},
    'الصومال':{d:'h',c:['#4189dd'],s:[['star5','#fff',0.5,0.5,0.24]]},
    'فرنسا':{d:'v',c:['#0055a4','#fff','#ef4135']},
    'ألمانيا':{d:'h',c:['#111','#dd0000','#ffce00']},
    'إيطاليا':{d:'v',c:['#009246','#fff','#ce2b37']},
    'إسبانيا':{d:'h',c:['#aa151b','#f1bf00','#aa151b'],w:[1,2,1],s:[['eagle','#aa151b',0.32,0.5,0.1]]},
    'تركيا':{d:'h',c:['#e30a17'],s:[['cs','#fff']]},
    'اليابان':{d:'h',c:['#fff'],s:[['disc','#bc002d',0.5,0.5,0.3]]},
    'الصين':{d:'h',c:['#de2910'],s:[['star5','#ffde00',0.17,0.3,0.15],['star5','#ffde00',0.34,0.16,0.05],['star5','#ffde00',0.38,0.33,0.05],['star5','#ffde00',0.38,0.5,0.05],['star5','#ffde00',0.34,0.67,0.05]]},
    'الهند':{d:'h',c:['#ff9933','#fff','#138808'],s:[['chakra','#000080']]},
    'البرازيل':{d:'h',c:['#009c3b'],s:[['dia','#ffdf00'],['disc','#002776',0.5,0.5,0.15]]},
    'كندا':{d:'v',c:['#d80621','#fff','#d80621'],w:[1,2,1],s:[['leaf','#d80621']]},
    'أستراليا':{d:'h',c:['#00247d'],s:[['uj',0,0,0.5,0.5],['star5','#fff',0.22,0.72,0.075],['star5','#fff',0.72,0.3,0.05],['star5','#fff',0.82,0.62,0.05]]},
    'روسيا':{d:'h',c:['#fff','#0039a6','#d52b1e']},
    'بريطانيا':{d:'h',c:['#012169'],s:[['uj',0,0,1,1]]},
    'أمريكا':{d:'h',c:['#b22234','#fff'],n:13,s:[['canton','#3c3b6e']]},
    'الأرجنتين':{d:'h',c:['#74acdf','#fff','#74acdf'],s:[['sun','#f6b40e']]},
    'جنوب أفريقيا':{d:'h',c:['#e03c31','#002395'],s:[['za']]},
    'نيجيريا':{d:'v',c:['#008751','#fff','#008751']},
    'كينيا':{d:'h',c:['#111','#fff','#bb0000','#fff','#006600'],w:[1,0.35,1.2,0.35,1],s:[['shield']]},
    'إثيوبيا':{d:'h',c:['#078930','#fcdd09','#da121a'],s:[['disc','#0f47af',0.5,0.5,0.24],['star5','#fcdd09',0.5,0.5,0.1]]}
  };
  const star=(c,cx,cy,r,n,rot)=>{
    c.beginPath();
    for(let i=0;i<n*2;i++){
      const a=(rot==null?-Math.PI/2:rot)+i*Math.PI/n;
      const rr=i%2?r*0.42:r;
      const x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr;
      i?c.lineTo(x,y):c.moveTo(x,y);
    }
    c.closePath();c.fill();
  };
  const shape=(c,sh,fx,fy,fw,fh)=>{
    const k=sh[0],col=sh[1];
    const U=u=>fx+u*fw,V=v=>fy+v*fh;
    c.fillStyle=col;c.strokeStyle=col;
    if(k==='disc'){
      const r=(sh[4]==null?0.26:sh[4])*fh;
      c.beginPath();c.arc(U(sh[2]==null?0.5:sh[2]),V(sh[3]==null?0.5:sh[3]),r,0,7);c.fill();
    }else if(k==='cs'){
      const cx=U(sh[2]==null?0.42:sh[2]),cy=V(sh[3]==null?0.5:sh[3]),r=(sh[4]==null?0.2:sh[4])*fh;
      c.beginPath();
      c.arc(cx,cy,r,-Math.PI/2,Math.PI/2,false);
      c.arc(cx+r*0.5,cy,r*0.85,Math.PI/2,-Math.PI/2,true);
      c.closePath();c.fill();
      star(c,cx+r*1.42,cy,r*0.52,5);
    }else if(k==='star5'){
      star(c,U(sh[2]==null?0.5:sh[2]),V(sh[3]==null?0.5:sh[3]),(sh[4]==null?0.2:sh[4])*fh,5);
    }else if(k==='tri'){
      c.beginPath();c.moveTo(fx,fy);c.lineTo(fx+fw*0.42,fy+fh/2);c.lineTo(fx,fy+fh);c.closePath();c.fill();
    }else if(k==='vbar'){
      c.fillRect(fx,fy,fw*0.28,fh);
    }else if(k==='trap'){
      c.beginPath();c.moveTo(fx,fy);c.lineTo(fx+fw*0.3,fy+fh*0.32);c.lineTo(fx+fw*0.3,fy+fh*0.68);c.lineTo(fx,fy+fh);c.closePath();c.fill();
    }else if(k==='serr'){
      c.beginPath();c.moveTo(fx,fy);c.lineTo(fx+fw*0.3,fy);
      const n=9;
      for(let i=0;i<n;i++){
        c.lineTo(fx+fw*0.3-(i%2?0.12:0)*fw,fy+fh*(i+0.5)/n);
      }
      c.lineTo(fx+fw*0.3,fy+fh);c.lineTo(fx,fy+fh);c.closePath();c.fill();
    }else if(k==='band'){
      c.fillRect(fx,fy+fh*sh[2],fw,fh*sh[3]);
    }else if(k==='canton'){
      c.fillRect(fx,fy,fw*0.42,fh*7/13);
      c.fillStyle='#fff';
      for(let r=0;r<5;r++)for(let q=0;q<6;q++){
        c.beginPath();c.arc(fx+fw*0.045+q*fw*0.065,fy+fh*0.055+r*fh*0.105,fh*0.022,0,7);c.fill();
      }
    }else if(k==='dia'){
      c.beginPath();c.moveTo(U(0.5),V(0.12));c.lineTo(U(0.86),V(0.5));c.lineTo(U(0.5),V(0.88));c.lineTo(U(0.14),V(0.5));c.closePath();c.fill();
    }else if(k==='leaf'){
      const cx=U(0.5),cy=V(0.5),s=fh*0.36;
      c.beginPath();
      c.moveTo(cx,cy-s);
      c.lineTo(cx+s*0.22,cy-s*0.55);c.lineTo(cx+s*0.55,cy-s*0.62);c.lineTo(cx+s*0.45,cy-s*0.15);
      c.lineTo(cx+s*0.88,cy-s*0.05);c.lineTo(cx+s*0.42,cy+s*0.3);c.lineTo(cx+s*0.5,cy+s*0.62);
      c.lineTo(cx+s*0.14,cy+s*0.5);c.lineTo(cx+s*0.1,cy+s);
      c.lineTo(cx-s*0.1,cy+s);
      c.lineTo(cx-s*0.14,cy+s*0.5);c.lineTo(cx-s*0.5,cy+s*0.62);c.lineTo(cx-s*0.42,cy+s*0.3);
      c.lineTo(cx-s*0.88,cy-s*0.05);c.lineTo(cx-s*0.45,cy-s*0.15);c.lineTo(cx-s*0.55,cy-s*0.62);
      c.lineTo(cx-s*0.22,cy-s*0.55);
      c.closePath();c.fill();
    }else if(k==='sun'){
      const cx=U(0.5),cy=V(0.5),r=fh*0.13;
      c.beginPath();c.arc(cx,cy,r,0,7);c.fill();
      c.lineWidth=Math.max(1.5,fh*0.012);
      for(let i=0;i<16;i++){
        const a=i*Math.PI/8;
        c.beginPath();c.moveTo(cx+Math.cos(a)*r*1.3,cy+Math.sin(a)*r*1.3);
        c.lineTo(cx+Math.cos(a)*r*1.9,cy+Math.sin(a)*r*1.9);c.stroke();
      }
    }else if(k==='chakra'){
      const cx=U(0.5),cy=V(0.5),r=fh*0.15;
      c.beginPath();c.arc(cx,cy,r,0,7);c.stroke();
      c.lineWidth=Math.max(1.2,fh*0.01);
      c.beginPath();c.arc(cx,cy,r,0,7);c.stroke();
      for(let i=0;i<24;i++){
        const a=i*Math.PI/12;
        c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);c.stroke();
      }
      c.fillStyle=col;c.beginPath();c.arc(cx,cy,r*0.22,0,7);c.fill();
    }else if(k==='eagle'){
      const cx=U(sh[2]==null?0.5:sh[2]),cy=V(sh[3]==null?0.5:sh[3]),s=(sh[4]==null?0.22:sh[4])*fh;
      c.beginPath();
      c.moveTo(cx,cy-s*0.75);c.lineTo(cx+s*0.22,cy-s*0.25);c.lineTo(cx+s*0.95,cy-s*0.05);
      c.lineTo(cx+s*0.3,cy+s*0.15);c.lineTo(cx+s*0.12,cy+s*0.8);c.lineTo(cx,cy+s*0.35);
      c.lineTo(cx-s*0.12,cy+s*0.8);c.lineTo(cx-s*0.3,cy+s*0.15);c.lineTo(cx-s*0.95,cy-s*0.05);
      c.lineTo(cx-s*0.22,cy-s*0.25);
      c.closePath();c.fill();
    }else if(k==='sword'){
      const cy=V(0.62);
      c.fillRect(fx+fw*0.2,cy-fh*0.02,fw*0.6,fh*0.035);
      c.fillRect(fx+fw*0.2,cy-fh*0.06,fw*0.06,fh*0.11);
      c.fillRect(fx+fw*0.16,cy-fh*0.02,fw*0.02,fh*0.035);
      c.fillStyle='rgba(255,255,255,.9)';
      c.fillRect(fx+fw*0.2,cy-fh*0.2,fw*0.55,fh*0.055);
      c.fillRect(fx+fw*0.2,cy-fh*0.28,fw*0.4,fh*0.045);
    }else if(k==='bar2'){
      c.fillRect(fx+fw*0.3,fy+fh*0.42,fw*0.4,fh*0.06);
      c.fillRect(fx+fw*0.36,fy+fh*0.53,fw*0.28,fh*0.05);
    }else if(k==='cedar'){
      const cx=U(0.5),cy=V(0.5),s=fh*0.3;
      c.beginPath();
      c.moveTo(cx,cy-s);c.lineTo(cx+s*0.42,cy-s*0.1);c.lineTo(cx+s*0.2,cy-s*0.1);
      c.lineTo(cx+s*0.6,cy+s*0.45);c.lineTo(cx+s*0.1,cy+s*0.3);c.lineTo(cx+s*0.14,cy+s*0.95);
      c.lineTo(cx-s*0.14,cy+s*0.95);c.lineTo(cx-s*0.1,cy+s*0.3);c.lineTo(cx-s*0.6,cy+s*0.45);
      c.lineTo(cx-s*0.2,cy-s*0.1);c.lineTo(cx-s*0.42,cy-s*0.1);
      c.closePath();c.fill();
    }else if(k==='shield'){
      const cx=U(0.5),cy=V(0.5),s=fh*0.3;
      c.fillStyle='#fff';c.beginPath();
      c.moveTo(cx-s,cy-s);c.lineTo(cx+s,cy-s);c.lineTo(cx+s*0.72,cy+s*0.3);
      c.lineTo(cx,cy+s*1.05);c.lineTo(cx-s*0.72,cy+s*0.3);c.closePath();c.fill();
      c.fillStyle='#bb0000';c.beginPath();
      c.moveTo(cx-s*0.62,cy-s*0.72);c.lineTo(cx+s*0.62,cy-s*0.72);c.lineTo(cx+s*0.42,cy+s*0.22);
      c.lineTo(cx,cy+s*0.82);c.lineTo(cx-s*0.42,cy+s*0.22);c.closePath();c.fill();
      c.fillStyle='#111';c.fillRect(cx-s*0.62,cy-s*0.72,s*1.24,s*0.16);
      c.fillStyle='#fff';c.beginPath();c.ellipse(cx,cy-s*0.1,s*0.2,s*0.55,0,0,7);c.fill();
    }else if(k==='uj'){
      const x0=U(sh[1]==null?0:sh[1]),y0=V(sh[2]==null?0:sh[2]);
      const x1=U(sh[3]==null?1:sh[3]),y1=V(sh[4]==null?1:sh[4]);
      const w=x1-x0,h=y1-y0;
      c.save();c.beginPath();c.rect(x0,y0,w,h);c.clip();
      c.fillStyle='#012169';c.fillRect(x0,y0,w,h);
      c.strokeStyle='#fff';c.lineWidth=Math.max(3,h*0.16);
      c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.moveTo(x1,y0);c.lineTo(x0,y1);c.stroke();
      c.strokeStyle='#c8102e';c.lineWidth=Math.max(1.5,h*0.07);
      c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.moveTo(x1,y0);c.lineTo(x0,y1);c.stroke();
      c.fillStyle='#fff';c.fillRect(x0,y0+h*0.34,w,h*0.32);c.fillRect(x0+w*0.38,y0,w*0.24,h);
      c.fillStyle='#c8102e';c.fillRect(x0,y0+h*0.41,w,h*0.18);c.fillRect(x0+w*0.44,y0,w*0.12,h);
      c.restore();
    }else if(k==='za'){
      c.fillStyle='#e03c31';c.fillRect(fx,fy,fw,fh*0.5);
      c.fillStyle='#002395';c.fillRect(fx,fy+fh*0.5,fw,fh*0.5);
      c.strokeStyle='#fff';c.lineWidth=fh*0.3;c.lineCap='butt';
      c.beginPath();c.moveTo(fx,fy);c.lineTo(fx+fw*0.42,fy+fh*0.5);c.lineTo(fx,fy+fh);c.stroke();
      c.strokeStyle='#007a4d';c.lineWidth=fh*0.17;
      c.beginPath();c.moveTo(fx,fy);c.lineTo(fx+fw*0.42,fy+fh*0.5);c.lineTo(fx,fy+fh);c.stroke();
      c.fillStyle='#000';
      c.beginPath();c.moveTo(fx,fy);c.lineTo(fx+fw*0.3,fy+fh*0.5);c.lineTo(fx,fy+fh);c.closePath();c.fill();
      c.strokeStyle='#ffb612';c.lineWidth=fh*0.05;
      c.beginPath();c.moveTo(fx,fy);c.lineTo(fx+fw*0.3,fy+fh*0.5);c.lineTo(fx,fy+fh);c.stroke();
    }else if(k==='yband'){
      c.save();c.beginPath();c.rect(fx,fy,fw,fh);c.clip();
      c.fillStyle='#002395';
      c.beginPath();
      c.moveTo(fx,fy);c.lineTo(fx+fw*0.34,fy+fh*0.5);c.lineTo(fx,fy+fh);
      c.lineTo(fx+fw*0.16,fy+fh);c.lineTo(fx+fw*0.5,fy+fh*0.5);c.lineTo(fx+fw*0.16,fy);
      c.closePath();c.fill();
      c.strokeStyle='#007a4d';c.lineWidth=fh*0.14;
      c.beginPath();c.moveTo(fx,fy+fh*0.06);c.lineTo(fx+fw*0.5,fy+fh*0.5);c.lineTo(fx,fy+fh*0.94);c.stroke();
      c.strokeStyle='#ffb612';c.lineWidth=fh*0.05;
      c.beginPath();c.moveTo(fx,fy);c.lineTo(fx+fw*0.42,fy+fh*0.5);c.lineTo(fx,fy+fh);c.stroke();
      c.restore();
    }
  };
  const makeFlag=country=>{
    const spec=F[country]||{d:'h',c:['#556','#889']};
    const fw=330,fh=220;
    const fc=document.createElement('canvas');fc.width=fw;fc.height=fh;
    const c=fc.getContext('2d');
    c.fillStyle='#fff';c.fillRect(0,0,fw,fh);
    const cols=spec.c,ws=spec.w||cols.map(()=>1),tot=ws.reduce((a,b)=>a+b,0);
    if(spec.n===13){
      for(let i=0;i<13;i++){c.fillStyle=i%2?'#fff':'#b22234';c.fillRect(0,fh*i/13,fw,fh/13+0.6);}
    }else if(spec.d==='h'){
      let y=0;
      cols.forEach((col,i)=>{const hh=fh*ws[i]/tot;c.fillStyle=col;c.fillRect(0,y,fw,hh+0.6);y+=hh;});
    }else{
      let x=0;
      cols.forEach((col,i)=>{const ww=fw*ws[i]/tot;c.fillStyle=col;c.fillRect(x,0,ww+0.6,fh);x+=ww;});
    }
    (spec.s||[]).forEach(sh=>shape(c,sh,0,0,fw,fh));
    return fc;
  };
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">سؤال <b id="cq1" style="font-size:17px">1/20</b></span><span style="white-space:nowrap">صح <b class="gold" id="cq2" style="font-size:17px">0</b></span><span style="white-space:nowrap">سلسلة <b id="cq3" style="font-size:17px">0</b></span></div><canvas id="cc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066"></canvas><div class="panel" id="cqp" style="text-align:center;font-size:19px;margin-top:8px">إيه عاصمة <b class="gold" id="ccn">مصر</b>؟</div><div id="cans" style="display:grid;gap:8px;margin-top:8px"></div><div id="cend" style="display:none"></div>`;
  const cv=$('#cc'),g=cv.getContext('2d');
  /* atlas background */
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#0d2b33');gr.addColorStop(.55,'#12414a');gr.addColorStop(1,'#08222a');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    b.strokeStyle='rgba(120,220,220,.10)';b.lineWidth=1;
    for(let x=0;x<W;x+=40){b.beginPath();b.moveTo(x,0);b.lineTo(x,H);b.stroke();}
    for(let y=0;y<H;y+=40){b.beginPath();b.moveTo(0,y);b.lineTo(W,y);b.stroke();}
    b.strokeStyle='rgba(120,220,220,.22)';
    b.beginPath();b.ellipse(W*0.5,H*0.52,W*0.42,H*0.34,0,0,7);b.stroke();
    b.beginPath();b.ellipse(W*0.5,H*0.52,W*0.2,H*0.34,0,0,7);b.stroke();
    b.beginPath();b.moveTo(0,H*0.52);b.lineTo(W,H*0.52);b.stroke();
    /* compass */
    b.save();b.translate(W-64,H-64);b.strokeStyle='rgba(160,240,240,.55)';b.fillStyle='rgba(160,240,240,.45)';
    b.lineWidth=2;b.beginPath();b.arc(0,0,34,0,7);b.stroke();
    b.beginPath();b.moveTo(0,-26);b.lineTo(8,0);b.lineTo(0,26);b.lineTo(-8,0);b.closePath();b.fill();
    b.restore();
    const vg=b.createRadialGradient(W/2,H/2,60,W/2,H/2,W*0.72);
    vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.45)');
    b.fillStyle=vg;b.fillRect(0,0,W,H);
  })();
  let cur=null,nowT=0,fb=0,fbCol='#4caf50';
  const FX=180,FY=96,FW=330,FH=220;
  const paint=()=>{
    g.clearRect(0,0,W,H);
    g.drawImage(bg,0,0);
    /* pole */
    g.fillStyle='#b9c0c8';g.fillRect(FX-16,FY-34,9,FH+76);
    g.fillStyle='#e8edf2';g.fillRect(FX-16,FY-34,3.5,FH+76);
    g.fillStyle='#ffd54a';g.beginPath();g.arc(FX-11,FY-40,8,0,7);g.fill();
    g.fillStyle='rgba(255,213,74,.25)';g.beginPath();g.arc(FX-11,FY-40,16,0,7);g.fill();
    if(cur){
      g.save();
      g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=22;g.shadowOffsetY=12;
      g.fillStyle='#000';g.fillRect(FX,FY,FW,FH);
      g.restore();
      for(let x=0;x<FW;x+=5){
        const off=Math.sin((x/FW)*Math.PI*2.2+nowT*2.1)*6*(0.25+x/FW*0.75);
        g.drawImage(cur,x,0,5,FH,FX+x,FY+off,5,FH);
      }
      g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;g.strokeRect(FX,FY,FW,FH);
    }
    if(fb>0){
      g.globalAlpha=Math.min(1,fb/12);
      g.strokeStyle=fbCol;g.lineWidth=10;
      g.beginPath();
      g.moveTo(FX-8,FY-8);g.lineTo(FX+FW+8,FY-8);g.lineTo(FX+FW+8,FY+FH+8);g.lineTo(FX-8,FY+FH+8);g.closePath();
      g.stroke();
      g.globalAlpha=1;
    }
  };
  const hud=(i,n,sc,st)=>{
    const a=$('#cq1');if(a)a.textContent=(i+1)+'/'+n;
    const b=$('#cq2');if(b)b.textContent=sc;
    const c=$('#cq3');if(c)c.textContent=st;
  };
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};
  let Q=[],i=0,score=0,streak=0,best=0,locked=false,over=false;
  const start=()=>{
    Q=shuffle(D).slice(0,20);i=0;score=0;streak=0;best=0;locked=false;over=false;
    const e2=$('#cend');if(e2){e2.style.display='none';e2.innerHTML=''}
    const p2=$('#cqp');if(p2)p2.style.display='block';
    show();
  };
  const show=()=>{
    if(i>=Q.length)return finish();
    const c=Q[i][0],cap=Q[i][1];
    cur=makeFlag(c);fb=0;
    const n2=$('#ccn');if(n2)n2.textContent=c;
    hud(i,Q.length,score,streak);
    const opts=shuffle([cap].concat(shuffle(D.filter(d=>d[1]!==cap)).slice(0,3).map(d=>d[1])));
    const box=$('#cans');
    box.innerHTML=opts.map(o=>`<button class="btn alt" data-a="${o}">${o}</button>`).join('');
    $$('button[data-a]',box).forEach(b=>{
      b.onclick=()=>answer(b,cap);
    });
  };
  const answer=(btn,cap)=>{
    if(locked||over)return;
    locked=true;
    const okc=btn.dataset.a===cap;
    if(okc){
      score++;streak++;best=Math.max(best,streak);
      btn.style.background='linear-gradient(#43a047,#2e7d32)';btn.style.color='#fff';
      fb=22;fbCol='#4caf50';beep(820,.08);later(80,()=>beep(1040,.08));
    }else{
      streak=0;
      btn.style.background='linear-gradient(#e53935,#b71c1c)';btn.style.color='#fff';
      $$('button[data-a]').forEach(x=>{if(x.dataset.a===cap){x.style.background='linear-gradient(#43a047,#2e7d32)';x.style.color='#fff'}});
      fb=22;fbCol='#e53935';beep(200,.16);
    }
    hud(i,Q.length,score,streak);
    later(950,()=>{i++;locked=false;if(!over)show()});
  };
  const finish=()=>{
    over=true;
    const p=$('#cqp');if(p)p.style.display='none';
    const box=$('#cans');if(box)box.innerHTML='';
    const stars=score>=18?'★★★':score>=14?'★★☆':score>=9?'★☆☆':'☆☆☆';
    const e2=$('#cend');
    if(e2){
      e2.style.display='block';e2.className='panel';
      e2.innerHTML='<div style="text-align:center;font-size:18px;font-weight:800">خلصت الأسئلة</div><div style="text-align:center;font-size:36px;font-weight:900;color:#ffd54a">'+score+'/'+Q.length+'</div><div style="text-align:center;font-size:26px;color:#ffd54a;letter-spacing:3px">'+stars+'</div><div style="text-align:center;font-size:14px;opacity:.85;margin-bottom:8px">أطول سلسلة صح: '+best+'</div><button class="btn" id="cnw" style="margin-top:8px">العب تاني</button>';
      const b=$('#cnw');if(b)b.onclick=()=>start();
    }
    beep(620,.12);later(120,()=>beep(880,.14));
  };
  window.__cap=()=>({idx:()=>i,n:()=>Q.length,score:()=>score,streak:()=>streak,best:()=>best,keys:()=>Object.keys(F),flag:c=>makeFlag(c),force:(c,idx)=>{idx=idx||0;const row=D.filter(d=>d[0]===c)[0]||[c,''];const rest=shuffle(D.filter(d=>d[0]!==c)).slice(0,19);Q=rest.slice(0,idx).concat([row]).concat(rest.slice(idx));i=idx;show()},setScore:v=>{score=v;hud(i,Q.length,score,streak)},country:()=>Q[i]&&Q[i][0],answer:()=>Q[i]&&Q[i][1],opts:()=>$$('button[data-a]').map(b=>b.dataset.a),pick:a=>{const b=$$('button[data-a]').find(x=>x.dataset.a===a);if(b)b.onclick()},finish,start,over:()=>over});
  every(16,()=>{nowT+=0.016;if(fb>0)fb--;paint()});
  start();
});
