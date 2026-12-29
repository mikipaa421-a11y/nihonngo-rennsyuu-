const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const W8=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const p=await b.newPage();const out=[];
 for(const [w,l] of [[320,'ja'],[320,'vi'],[360,'vi'],[375,'ja'],[375,'vi'],[390,'vi'],[414,'ja']]){await p.setViewport({width:w,height:700,deviceScaleFactor:2});await p.goto('http://127.0.0.1:8765/zz_lay.html?test=1');await W8(1200);
  await p.evaluate(l=>X(`S.lang='${l}';save();if(!S.pr)prInit();PRTAB='bg';PRVIEW=null;view='v2pr';render();scrollTo(0,0);1`),l);await W8(600);
  out.push(await p.evaluate(()=>{const t=document.querySelector('.topq'),ti=t.querySelector('b'),g=t.querySelector('.gv32');const a=ti.getBoundingClientRect(),c=g.getBoundingClientRect();return {w:innerWidth,overlap:a.right>c.left+1,titleH:Math.round(a.height),btnW:Math.round(c.width),out:c.right>innerWidth,txt:g.innerText}}));
  await p.screenshot({path:`/tmp/c24/s32/top_${w}_${l}.png`,clip:{x:0,y:0,width:w,height:120}})}
 console.log(JSON.stringify(out));await b.close()})();
