const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');const OUT='/tmp/c24/s28';const W8=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.setViewport({width:390,height:844,deviceScaleFactor:2});await p.goto('http://127.0.0.1:8765/zz_lay.html');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(1500);
 await p.evaluate(()=>X("S.lang='ja';W.slice(0,30).forEach(w=>{S.learned[w.id]=1;S.words[w.id]={box:4,due:today()}});save();1"));
 const r={};
 /* count animations that start */
 await p.evaluate(()=>{window._ev=[];document.addEventListener('animationstart',e=>window._ev.push(e.animationName+':'+(e.target.className||'').toString().slice(0,20)),true)});
 await p.evaluate(()=>X("startPrac(W.slice(0,30).map(w=>w.id));1"));await W8(400);
 r.rise=await p.evaluate(()=>window._ev.filter(x=>/fxup/.test(x)).length);
 const q=await p.evaluate(()=>X('fl().q[fl().qi]'));
 await p.evaluate(()=>window._ev=[]);await p.evaluate(r=>document.querySelector(`[data-fa="${CSS.escape(r)}"]`).click(),q.r);await W8(150);await p.screenshot({path:`${OUT}/a_ok.png`});await W8(500);
 r.ok=await p.evaluate(()=>({anims:window._ev.slice(),bits:0,lv:!!document.querySelector('.lvup'),crown:!!document.querySelector('.lvcr')}));
 /* draw the same answer screen again (as a voice press would): nothing runs again */
 await p.evaluate(()=>{window._ev=[];X('flQuestion()')});await W8(400);r.okAgain=await p.evaluate(()=>window._ev.slice());
 await p.evaluate(()=>{const v=document.querySelector('.fxr [data-v2say]');v&&v.click()});await W8(300);r.voiceWave=await p.evaluate(()=>!!document.querySelector('.spk-on'));
 await p.evaluate(()=>{window._ev=[];document.querySelector('[data-fl="qnext"]').click()});await W8(400);r.next=await p.evaluate(()=>window._ev.slice());
 const q2=await p.evaluate(()=>X('fl().q[fl().qi]'));const wrong=q2.c.find(x=>x!==q2.r);
 await p.evaluate(()=>window._ev=[]);await p.evaluate(v=>document.querySelector(`[data-fa="${CSS.escape(v)}"]`).click(),wrong);await W8(120);await p.screenshot({path:`${OUT}/a_ng.png`});await W8(900);
 r.ng=await p.evaluate(()=>window._ev.slice());
 /* conversation: "…" first, then the bubble */
 await p.evaluate(()=>X("FLX=null;REV=null;const c=KWC[0];const li=c.l.findIndex((l,i)=>l.w==='n'&&i>0&&c.l[i-1].w!=='n'&&c.l[i-1].w!=='s');S.flow={d:today(),i:0,steps:['quiz','stamp'],q:[{t:'kt',conv:c.id,li,c:shuffle([...c.l[li].c]),r:c.l[li].c[0]}],qi:0,st:{},words:[]};FQ=null;view='v2flow';render();1"));
 await W8(150);r.typing=await p.evaluate(()=>({dots:!!document.querySelector('.fxtyp'),hidden:!!document.querySelector('.fx-hide')}));await p.screenshot({path:`${OUT}/a_typing.png`});await W8(600);
 r.typed=await p.evaluate(()=>({dots:!!document.querySelector('.fxtyp'),hidden:!!document.querySelector('.fx-hide'),sfxEnd:X('SFXEND')>Date.now()-1500}));
 r.errs=errs;console.log(JSON.stringify(r));await b.close()})();
