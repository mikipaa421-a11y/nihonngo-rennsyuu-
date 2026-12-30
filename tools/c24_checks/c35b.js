const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const W8=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const GIFT=()=>p.evaluate(()=>{document.querySelectorAll('.pr-gift button').forEach(b=>{if(/あとで/.test(b.innerText))b.click()});document.querySelectorAll('.pr-gift').forEach(z=>z.remove())});
 const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const p=await b.newPage();
 await p.setViewport({width:390,height:844,deviceScaleFactor:2});await p.goto('http://127.0.0.1:8765/zz_lay.html?test=1');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(1500);
 await p.evaluate(()=>X(`S.lang='ja';view='v2home';save();render();1`));
 await p.evaluate(async()=>{const C=s=>{const b=document.querySelector(s);if(!b)return false;b.click();return true};const w=ms=>new Promise(r=>setTimeout(r,ms));C('[data-v2start]');let g=0;
  while(g++<400){const s=X('S.flow&&S.flow.steps[S.flow.i]'),v=X('view');if(v==='v2home'||!s)break;
   if(s==='new'){C('[data-fl=next]');await w(5);continue}if(s==='card'){C('[data-fl=flip]');await w(5);C('[data-fl=got]');await w(5);continue}
   if(s==='quiz'){const r=X('S.flow.q[S.flow.qi].r');const bs=[...document.querySelectorAll('[data-fa]')];(bs.find(x=>x.dataset.fa===r)||bs[0]).click();await w(5);C('[data-fl=qnext]');await w(5);continue}
   if(s==='speak'){C('[data-fl=said]');await w(30);continue}if(s==='stamp'){C('[data-fl=stamp]');await w(5);C('[data-fl=end]');await w(5);continue}break}});
 const r=await p.evaluate(()=>{const L=X('SNAPS.length'),out=[];for(let i=0;i<L;i++){const sn=JSON.parse(X(`SNAPS[${i}].f`));if(sn.steps[sn.i]!=='card')continue;X(`FLX=null;REV=${i};view='v2flow';revShow();1`);const cd=document.querySelector('.card3');out.push({i,fc:X(`SNAPS[${i}].fc`),has:!!cd,h:cd&&Math.round(cd.getBoundingClientRect().height),txt:cd&&cd.innerText.slice(0,40),app:document.getElementById('app').innerText.slice(0,200)})}return out});
 console.log(JSON.stringify(r,null,1));const last=r[r.length-1];await p.evaluate(i=>X(`FLX=null;REV=${i};view='v2flow';revShow();1`),last.i);await W8(300);await GIFT();await W8(200);await p.screenshot({path:'/tmp/c24/s35/lastcard.png'});await b.close()})();
