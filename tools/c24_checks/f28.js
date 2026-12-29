const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');const OUT='/tmp/c24/s28';const W8=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{fs.writeFileSync('/home/user/nihongo/zz_lay.html',fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.X=c=>eval(c);render();addFuri(document.body);\n}'));
 const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.setViewport({width:390,height:760,deviceScaleFactor:2});await p.goto('http://127.0.0.1:8765/zz_lay.html');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(1500);
 await p.evaluate(()=>X("S.lang='ja';W.filter(w=>w.img).slice(0,30).forEach(w=>{S.learned[w.id]=1});WF={q:'',sc:'all',f:'learned',p:'all',l:'all'};view='v2words';WT='w';render();1"));await W8(300);await p.click('[data-wcard]');await W8(500);
 await p.evaluate(()=>X("FC.front='ja';FCN.front='pic';flCard();1"));await W8(300);await p.screenshot({path:`${OUT}/k_front.png`});
 const frames=async(kind,ts,dur)=>{await p.evaluate(async k=>{document.querySelector(`[data-fl="${k}"]`).click();X('clearTimeout(FCA.t)');await new Promise(r=>requestAnimationFrame(r));window._an=document.getAnimations();window._an.forEach(a=>a.pause())},kind);
  const out=[];for(const t of ts){await p.evaluate(t=>{window._an.forEach(a=>{a.currentTime=t})},t*dur);await W8(120);const f=`${OUT}/k_${kind}_${Math.round(t*100)}.png`;await p.screenshot({path:f});out.push(f)}
  await p.evaluate(()=>{window._an.forEach(a=>a.finish());X("FCA=null;FCSINK="+(1)+";flCard();1")});await W8(400);return out};
 await frames('later',[.15,.36,.5,.7,.9],850);await p.screenshot({path:`${OUT}/k_after.png`});
 await p.evaluate(()=>X("FC.front='ja';FCN.front='pic';flCard();1"));await W8(300);
 await p.evaluate(async()=>{X("FC.flip=true;fcTurn();1");await new Promise(r=>requestAnimationFrame(r));window._an=document.getAnimations();window._an.forEach(a=>{a.pause();a.currentTime=150})});await W8(60);await p.screenshot({path:`${OUT}/k_flip35.png`});
 await p.evaluate(()=>{window._an.forEach(a=>a.currentTime=300)});await W8(60);await p.screenshot({path:`${OUT}/k_flip70.png`});await p.evaluate(()=>document.getAnimations().forEach(a=>a.finish()));await W8(100);
 await frames('got',[.4,.8],320);
 console.log(errs);await b.close()})();
