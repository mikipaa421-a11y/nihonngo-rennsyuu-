const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const W8=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const p=await b.newPage();
 await p.setViewport({width:390,height:844});await p.goto('http://127.0.0.1:8765/zz_lay.html?test=1');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(1500);
 await p.mouse.click(200,400);await W8(1500);await p.evaluate(()=>{const t=Date.now();while(Date.now()-t<3500){}});await W8(1500);
 const log=await p.evaluate(()=>localStorage.getItem(X('PFX')+'-errlog'));console.log(JSON.stringify({log}));await b.close()})();
