const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');
const OUT='/tmp/c24/s35';fs.mkdirSync(OUT,{recursive:true});const W8=ms=>new Promise(r=>setTimeout(r,ms));
const hook=s=>s.replace('render();addFuri(document.body);\n}','window.NOINTRO=1;window.TQOFF=1;window.X=c=>eval(c);render();addFuri(document.body);\n}');
(async()=>{fs.writeFileSync('/home/user/nihongo/zz_lay.html',hook(fs.readFileSync('/home/user/nihongo/v2.html','utf8')));
 const GIFT=()=>p.evaluate(()=>{document.querySelectorAll('.pr-gift button').forEach(b=>{if(/あとで/.test(b.innerText))b.click()});document.querySelectorAll('.pr-gift').forEach(z=>z.remove())});
 const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const res={};
 await p.setViewport({width:390,height:844,deviceScaleFactor:2});await p.goto('http://127.0.0.1:8765/zz_lay.html?test=1');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(1500);
 await p.evaluate(()=>X(`S.lang='ja';S.me={n:'グエン',h:'さん'};view='v2home';save();render();1`));
 /* drive one day by pressing (cards, quiz, speak...) */
 const day=async()=>p.evaluate(async()=>{const C=s=>{const b=document.querySelector(s);if(!b)return false;b.click();return true};const w=ms=>new Promise(r=>setTimeout(r,ms));C('[data-v2start]');let g=0,steps=[];
  while(g++<400){const s=X('S.flow&&S.flow.steps[S.flow.i]'),v=X('view');if(v==='v2home'||!s)break;if(steps[steps.length-1]!==s)steps.push(s);
   if(v==='pop'){if(C('[data-pq]'))C('[data-pqn]');else C('[data-fl=popdone]');await w(5);continue}
   if(s==='conj'&&X('!!(S.flow&&S.flow.c24)')){X('(()=>{const P=c24cur();P.i=P.sc.length-1;c24next()})()');continue}else if(s==='new'||s==='conj'){C('[data-fl=next]');await w(5);continue}
   if(s==='card'){C('[data-fl=flip]');await w(5);C('[data-fl=got]');await w(5);continue}
   if(s==='rev'||s==='quiz'){const r=X('S.flow.q[S.flow.qi].r');const bs=[...document.querySelectorAll('[data-fa]')];(bs.find(x=>x.dataset.fa===r)||bs[0]).click();await w(5);C('[data-fl=qnext]');await w(5);continue}
   if(s==='speak'){C('[data-fl=said]');await w(30);continue}
   if(s==='stamp'){C('[data-fl=stamp]');await w(5);C('[data-fl=end]');await w(5);continue}
   if(!C('[data-fl=next]')&&!C('[data-fl=qnext]')){X('S.flow.i++;flSave();v2flow()')}await w(5)}
  return {steps,view:X('view'),stamps:X('S.stamps.length'),snaps:X('SNAPS.length')}});
 res.day1=await day();
 /* day 1 is done; go back to the flow's end screen state: SNAPS are today's copies */
 const snapN=await p.evaluate(()=>X('SNAPS.length'));
 /* 1. sound part stuck in 3 ways, "つぎへ" 100 times fast in "はじめから みる" */
 res.audio={};
 for(const st of ['stopped','interrupted','suspended']){
  res.audio[st]=await p.evaluate(async st=>{window.MOCKN=0;window.ELN=0;
   class MA{constructor(){this.state=st==='stopped'?'running':st;this.currentTime=0;this.destination={};window.MOCKN++}resume(){return new Promise(()=>{})}close(){this.state='closed';return new Promise(r=>setTimeout(r,200))}
    createOscillator(){return {type:'',frequency:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},start(){},stop(){}}}createGain(){return {gain:{setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){},cancelScheduledValues(){}},connect(){}}}
    createBufferSource(){return {connect(){},start(){},stop(){}}}decodeAudioData(){return new Promise(()=>{})}}
   window.AudioContext=MA;window.webkitAudioContext=MA;X(`S.sfx=1;ACX=new AudioContext();AN.t=0;AN.fails=0;AN.el=0;AUDSTALE=false;AUDLAST={t:Date.now()-1000,ct:0};elPlay=()=>{window.ELN++};1`);window.MOCKN=0;
   X("FLX=null;REV=0;view='v2flow';revShow();1");const L=X('SNAPS.length');let adv=0,maxMs=0,miss=0,t0=performance.now();
   for(let i=0;i<100;i++){const before=X('REV');const bt=document.querySelector('[data-v2peeknext]');if(!bt){miss++;X("REV=0;view='v2flow';revShow();1");continue}
    const a=performance.now();bt.click();const d=performance.now()-a;maxMs=Math.max(maxMs,d);const after=X('REV');if(after!==before)adv++;if(after==null){X("REV=0;view='v2flow';revShow();1")}
    await new Promise(r=>setTimeout(r,8))}
   await new Promise(r=>setTimeout(r,400));const out={snaps:L,presses:100,advanced:adv,noButton:miss,remade:window.MOCKN,viaAudio:window.ELN,longestMs:Math.round(maxMs),totalMs:Math.round(performance.now()-t0),elMode:X('AN.el>Date.now()')};
   X("REV=null;view='v2home';render();1");return out},st);
  await W8(5500)}
 /* the same before the fix for comparison is in the note: 31 of 32 */
 /* 2. every looked-back screen: no blank card, never another screen; render() 20 times keeps it */
 res.rev=await p.evaluate(async()=>{const L=X('SNAPS.length');let blank=0,cards=0,changed=0,label=0,flipOk=0;const kinds={};
  for(let i=0;i<L;i++){X(`FLX=null;REV=${i};view='v2flow';revShow();1`);const sn=JSON.parse(X(`SNAPS[${i}].f`));const st=sn.steps[sn.i];kinds[st]=(kinds[st]||0)+1;
   const h0=document.getElementById('app').innerHTML;
   for(let k=0;k<20;k++)X('render()');X('v2flow()');window.dispatchEvent(new Event('resize'));await new Promise(r=>setTimeout(r,20));
   if(!document.getElementById('app').innerHTML.includes('まえの がめん'))changed++;else label++;
   if(st==='card'){cards++;const cd=document.querySelector('.card3');if(!cd||cd.getBoundingClientRect().height<80||!cd.innerText.trim())blank++;else{cd.click();if(!cd.classList.contains('fl')){cd.click();if(cd.classList.contains('fl'))flipOk++}else flipOk++}}}
  X("REV=null;view='v2home';render();1");return {screens:L,kinds,cards,blankCards:blank,cardsTurn:flipOk,otherScreen:changed,stayed:label}});
 /* picture of a card screen */
 const ci=await p.evaluate(()=>{const L=X('SNAPS.length');for(let i=0;i<L;i++){const sn=JSON.parse(X(`SNAPS[${i}].f`));if(sn.steps[sn.i]==='card')return i}return -1});
 if(ci>=0){await p.evaluate(i=>X(`FLX=null;REV=${i};view='v2flow';revShow();1`),ci);await W8(300);await GIFT();await W8(200);await p.screenshot({path:`${OUT}/revcard.png`});await p.evaluate(()=>X("REV=null;view='v2home';render();1"))}
 /* 3. records the same before and after looking */
 res.same=await p.evaluate(async()=>{const k=X('PFX');const keys=Object.keys(localStorage).filter(x=>x.startsWith(k)&&!/-screens|-errlog/.test(x));const a=keys.map(x=>localStorage.getItem(x)).join('|');const s0=X('JSON.stringify(S)');
  const L=X('SNAPS.length');X("FLX=null;REV=0;view='v2flow';revShow();1");for(let i=0;i<L+1;i++){const bt=document.querySelector('[data-v2peeknext]');if(!bt)break;bt.click();await new Promise(r=>setTimeout(r,10))}
  await new Promise(r=>setTimeout(r,3600));const b=keys.map(x=>localStorage.getItem(x)).join('|');return {storageSame:a===b,stateSame:s0===X('JSON.stringify(S)'),view:X('view')}});
 /* 5. scenes page */
 await p.evaluate(()=>{const b=document.querySelector('[data-v2go="scenes"]');if(b)b.click();else X("SCOPEN=null;view='v2scenes';render();1")});await W8(400);
 res.scenes=await p.evaluate(()=>{const P=X('scPlan()');const cards=[...document.querySelectorAll('.sc35')];const okDays=cards.every((c,i)=>{const o=P[i];return c.innerText.includes(o.days[0]+(o.days.length>1?'〜'+o.days[o.days.length-1]:'')+'にちめ')});
  return {view:X('view'),scenes:cards.length,pickButtons:document.querySelectorAll('[data-scpick]').length,daysMatch:okDays,first:cards.slice(0,3).map(c=>c.innerText.replace(/\n/g,' ')),note:document.body.innerText.includes('じゅんばんは、おぼえやすいように きめて あるよ'),train:!!document.querySelector('[data-v2go="train"]'),
   allDays:P.reduce((s,o)=>s+o.days.length,0),planRows:X('GPLAN.filter(r=>!gPrac(r)).length')}});
 await GIFT();await W8(200);await p.screenshot({path:`${OUT}/scenes.png`});
 const s0=await p.evaluate(()=>X('JSON.stringify(S)'));
 await p.evaluate(()=>document.querySelector('[data-scopen="shop"]').click());await W8(400);
 res.sceneOpen=await p.evaluate(()=>({words:document.querySelectorAll('.sc35w').length,talks:document.querySelectorAll('.sc35c').length,pick:document.querySelectorAll('[data-scpick]').length}));
 await p.evaluate(()=>{const d=document.querySelector('.sc35c');if(d)d.open=true;const s=document.querySelector('.sc35w [data-v2say]');s&&s.click()});await W8(300);await GIFT();await W8(200);await p.screenshot({path:`${OUT}/scene_shop.png`,fullPage:true});
 res.sceneOpen.recordSame=s0===await p.evaluate(()=>X('JSON.stringify(S)'));
 /* 4. three kinds of an earlier scene pick: back to the fixed order */
 res.mig=[];
 for(const kind of ['pick today','pick yesterday','other scene']){
  const r=await p.evaluate(k=>{const o=JSON.parse(localStorage.getItem(X('KEY')));const sc=X("GPLAN.slice(20).find(r=>!gPrac(r)).sc");
   if(k==='pick today')o.gpick={sc,d:X('today()')};if(k==='pick yesterday')o.gpick={sc,d:X('addDays(-1)')};if(k==='other scene'){o.curPicked=1;o.cur=sc}
   if(o.flow)o.flow.d=X('addDays(-1)');localStorage.setItem(X('KEY'),JSON.stringify(o));return {sc,learned:Object.keys(o.learned||{}).length,stamps:(o.stamps||[]).length,pts:JSON.stringify(o.pr&&o.pr.ps||null)}},kind);
  await p.reload();await W8(1500);
  const a=await p.evaluate(()=>{const t=X('gToday()');return {gpick:X('S.gpick===undefined?"none":JSON.stringify(S.gpick)'),dayRow:t&&t.n,firstUnfinished:X('GPLAN[gRowIdx(null)].n'),newIds:t&&t.ids,newLearned:t?t.ids.filter(id=>X(`isLearned('${id}')`)).length:-1,learned:Object.keys(X('S.learned')).length,stamps:X('S.stamps.length'),pts:JSON.stringify(X('S.pr&&S.pr.ps||null'))}});
  res.mig.push({kind,...r,after:a})}
 /* 6. days 2 and 3 to the end */
 for(const d of [2,3,4,5]){await p.evaluate(()=>X(`(()=>{const y=addDays(-1);if(S.flow)S.flow.d=y;Object.keys(S.words).forEach(id=>S.words[id].due=today());(S.stamps||[]).forEach(s=>s.d=y);S.sdays={[y]:1};save();view='v2home';render();return 1})()`));res['day'+d]=await day()}
 res.errlogStops=await p.evaluate(()=>(localStorage.getItem(X('PFX')+'-errlog')||'').match(/stop /g)?.length||0);
 res.errs=errs;console.log(JSON.stringify(res,null,1));await b.close()})();
