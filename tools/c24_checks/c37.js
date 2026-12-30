const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');
const OUT='/tmp/c24/s37';fs.mkdirSync(OUT,{recursive:true});const W8=ms=>new Promise(r=>setTimeout(r,ms));
const hook=s=>s.replace('render();addFuri(document.body);\n}','window.NOINTRO=1;window.TQOFF=1;window.X=c=>eval(c);render();addFuri(document.body);\n}');
(async()=>{fs.writeFileSync('/home/user/nihongo/zz_lay.html',hook(fs.readFileSync('/home/user/nihongo/v2.html','utf8')));
 const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const res={};
 await p.setViewport({width:390,height:844,deviceScaleFactor:2});await p.goto('http://127.0.0.1:8765/zz_lay.html?test=1');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(1500);
 /* 1. no "ばめんを かえる" / "Đổi chủ đề" on any screen, both languages */
 res.words=await p.evaluate(async()=>{const bad=[];const views=['v2home','v2scenes','v2words','v2mem','v2set','v2guide','v2cards','v2pts','v2pr'];
  for(const l of ['ja','vi']){X(`S.lang='${l}';save();1`);for(const v of views){try{X(`SCOPEN=null;view='${v}';render();1`)}catch(e){}await new Promise(r=>setTimeout(r,80));const t=document.body.innerText;['ばめんを かえる','Đổi chủ đề','ばめんを えらぶ','chọn chủ đề'].forEach(w=>{if(t.includes(w))bad.push(l+' '+v+' '+w)})}
   /* the opening steps */
   const st=X('opSteps()');for(const s of st){try{X(`OPN=opSteps().indexOf(${s});view='v2open';render();1`)}catch(e){}await new Promise(r=>setTimeout(r,40));const t=document.body.innerText;['ばめんを かえる','Đổi chủ đề','ばめんを えらぶ','chọn chủ đề'].forEach(w=>{if(t.includes(w))bad.push(l+' open'+s+' '+w)})}}
  const home=(X(`S.lang='ja';view='v2home';render();1`),document.querySelector('[data-v2go="scenes"]'));return {bad,homeBtn:home&&home.innerText}});
 /* 2. points the same on settings, points page and colours tab: 0, 110, 650 (settings opened first) */
 res.pts=[];
 for(const n of [0,110,650]){await p.evaluate(()=>localStorage.clear());await p.reload();await W8(1200);
  const r=await p.evaluate(n=>{X(`S.lang='ja';S.sdays={};${n>=10?`for(let i=0;i<${Math.floor(n/10)};i++)S.sdays['2026-11-'+String(i+1).padStart(2,'0')]=1;`:''}save();1`);
   X("view='v2set';render();1");const set=(document.querySelector('.p34set')||{}).innerText||'';
   X("view='v2pts';render();1");const pts=(document.querySelector('.pr-wal b')||{}).innerText||'';
   X("PRTAB='col';PRVIEW=null;view='v2pr';render();1");const t=document.querySelector('[data-prth].pr-no');let lock='';if(t){t.click();const m=(document.querySelector('.pr-lock')||{}).innerText||'';const mm=m.match(/いま (\d+)てん/);lock=mm?mm[1]:'';document.querySelectorAll('.pr-lock').forEach(z=>z.remove())}
   X("view='v2set';render();1");const set2=(document.querySelector('.p34set')||{}).innerText||'';
   return {set:(set.match(/(\d+)てん/)||[])[1],pts,lock,set2:(set2.match(/(\d+)てん/)||[])[1]}},n);res.pts.push({n,...r})}
 /* 3. 41 forms: a wrong answer never says the same thing twice; special words keep one reason line */
 res.c3=await p.evaluate(()=>X(`(()=>{const ks=[...Object.keys(F24),...Object.keys(A24).map(x=>'a:'+x)];let n=0,twice=0,long=0,special=0,specialKept=0;const ex=[];
  const vws=['のむ','たべる','する','くる','いく','かえる','はいる','ある','まつ','あう','みる'],aws=[['おいしい','ia'],['いい','ia'],['しずか','na'],['きれい','na']];
  for(const k of ks){const isA=k.startsWith('a:');for(const w of (isA?aws:vws.map(x=>[x]))){let q;try{q=isA?a24mk(k.slice(2),w[0],w[1],false):(c24ok(k,w[0])?c24mk(k,w[0],null,false):null)}catch(e){q=null}if(!q)continue;
   for(const o of q.c){if(n24(o)===n24(q.r))continue;q.ans=o;q.ok=false;const h=c24fb(q);n++;const sh=/class="w36"/.test(h);const lg=/font-size:16px;line-height:1\\.6/.test(h);if(sh&&lg)twice++;if(lg)long++;const r=c37Why(q);if(r){special++;if(h.includes('w37'))specialKept++}if(ex.length<4&&r)ex.push(h.replace(/<[^>]+>/g,' ').replace(/\\s+/g,' ').slice(0,160))}}}
  return {answers:n,twice,longLeft:long,special,specialKept,ex}})()`));
 /* look at one wrong answer and the screens of note 37-4 */
 await p.evaluate(()=>X(`(()=>{const s=c24st();s.n=1;s.cur=null;s.seen=1;const P=c24cur();const j=P.sc.indexOf('q0');P.i=j;S.flow={d:today(),i:0,steps:['conj','stamp'],q:[],qi:0,st:{},words:[],conv:KWC[0].id,c24:1};view='v2flow';render();return 1})()`));await W8(200);
 await p.evaluate(()=>{const r=X('c24cur().qs[0].r');const b=[...document.querySelectorAll('[data-c24="pick"]')].find(x=>X(`n24(${JSON.stringify(x.dataset.v)})`)!==X(`n24(${JSON.stringify(r)})`));b&&b.click()});await W8(300);await p.screenshot({path:`${OUT}/wrong.png`});
 res.c4={};await p.evaluate(()=>X("S.lang='vi';save();1"));res.c4.grp=await p.evaluate(()=>{const h=X('c24grpH()');return (h.match(/Chú ý/g)||[]).length});
 res.c4.dacbiet=await p.evaluate(()=>{const k=Object.keys(X('A24'))[1];const h=X(`c24introH({k:'a:nai',qs:[]})`);return {join:/Đặc biệtいい/.test(h),space:/Đặc biệt いい/.test(h)}});
 await p.evaluate(()=>X(`S.lang='ja';save();if(!S.pr)prInit();S.pr.pe['zz:t']=500;prAsk(PRGI['m5']);1`));await W8(200);
 res.c4.ask=await p.evaluate(()=>[...document.querySelectorAll('.pr-ask .pr-gb,.pr-ask .pr-gl')].map(b=>{const s=b.querySelector('small');return {txt:b.innerText.replace(/\n/g,'|'),block:s&&getComputedStyle(s).display}}));await p.screenshot({path:`${OUT}/ask.png`});
 await p.evaluate(()=>document.querySelectorAll('.pr-ask').forEach(z=>z.remove()));
 /* 5. video 3 */
 res.v3=await p.evaluate(()=>X(`(()=>{const v=GVL.find(x=>x.f==='3-katsuyou');return {s:v.s,ver:GVV}})()`));
 res.errs=errs;console.log(JSON.stringify(res));await b.close()})();
