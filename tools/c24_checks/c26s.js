const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');const OUT='/tmp/c24/s26';
(async()=>{const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const p=await b.newPage();
 await p.setViewport({width:390,height:844,deviceScaleFactor:2});await p.goto('http://127.0.0.1:8765/zz_lay.html');await p.evaluate(()=>localStorage.clear());await p.reload();await new Promise(r=>setTimeout(r,1800));
 for(const lang of ['ja','vi'])for(const W of [320,390]){await p.setViewport({width:W,height:700,deviceScaleFactor:2});
  await p.evaluate(lang=>X(`S.lang='${lang}';prInit();['w30','m12','w50','p-naka','sc-reply'].forEach(id=>S.pr.got[id]=today());S.pr.use.pets=['neko'];S.pr.use.bg='sora';save();view='v2pr';PRTAB='bg';render();1`),lang);
  await p.evaluate(()=>scrollTo(0,900));await new Promise(r=>setTimeout(r,400));
  for(const t of ['bg','pet','col']){await p.evaluate(t=>X(`prTabGo('${t}')`),t);await new Promise(r=>setTimeout(r,400));await p.screenshot({path:`${OUT}/mini_${W}_${lang}_${t}.png`})}}
 await b.close()})();
