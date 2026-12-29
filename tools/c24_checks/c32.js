const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');const {execSync}=require('child_process');
const OUT='/tmp/c24/s32';fs.mkdirSync(OUT,{recursive:true});const W8=ms=>new Promise(r=>setTimeout(r,ms));
const hook=s=>s.replace('render();addFuri(document.body);\n}','window.X=c=>eval(c);render();addFuri(document.body);\n}');
(async()=>{fs.writeFileSync('/home/user/nihongo/zz_lay.html',hook(fs.readFileSync('/home/user/nihongo/v2.html','utf8')));
 fs.writeFileSync('/home/user/nihongo/zz_old.html',hook(execSync('git -C /home/claude/nihonngo-rennsyuu- show HEAD:v2.html',{maxBuffer:1e8}).toString()));
 const b=await pp.launch({executablePath:await c.executablePath(),args:[...c.args,'--autoplay-policy=no-user-gesture-required'],headless:true});
 const res={};const errs=[];
 /* 5. first load: same requests as before, mp4 0 */
 const load=async url=>{const p=await b.newPage();const reqs=[];p.on('response',async r=>{let n=0;try{n=(await r.buffer()).length}catch(e){}reqs.push([r.url().replace(/^.*8765\//,''),n])});
  await p.setViewport({width:390,height:844});await p.goto(url);await p.evaluate(()=>localStorage.clear());reqs.length=0;await p.reload();await W8(2500);await p.close();return reqs};
 const o=await load('http://127.0.0.1:8765/zz_old.html?test=1'),n=await load('http://127.0.0.1:8765/zz_lay.html?test=1');
 const other=a=>a.filter(x=>!/zz_(old|lay)\.html/.test(x[0])).map(x=>x[0]).sort().join('|');
 res.load={oldReq:o.length,newReq:n.length,oldBytes:o.filter(x=>!/zz_/.test(x[0])).reduce((s,x)=>s+x[1],0),newBytes:n.filter(x=>!/zz_/.test(x[0])).reduce((s,x)=>s+x[1],0),sameList:other(o)===other(n),mp4:n.filter(x=>/\.mp4/.test(x[0])).length,jpg:n.filter(x=>/video\/.*jpg/.test(x[0])).length};
 const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));const net=[];p.on('request',r=>{if(/video\//.test(r.url()))net.push(r.url().replace(/^.*video\//,''))});
 await p.setViewport({width:390,height:844,deviceScaleFactor:2});await p.goto('http://127.0.0.1:8765/zz_lay.html?test=1');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(2000);
 await p.evaluate(()=>X(`S.lang='ja';W.slice(0,60).forEach(w=>{S.learned[w.id]=1;S.words[w.id]=S.words[w.id]||{box:1,due:today()}});save();1`));
 /* 2. list: 7 rows, seconds; play 1 → つぎの どうが → 7 */
 await p.evaluate(()=>X("view='v2set';render()"));await W8(300);await p.evaluate(()=>document.querySelector('.gv-topc').click());await W8(500);
 res.list={rows:await p.$$eval('.gv-row',a=>a.length),secs:await p.$$eval('.gv-row .gv-po b',a=>a.map(x=>x.textContent)),titles:await p.$$eval('.gv-row .gv-tx>b',a=>a.map(x=>x.innerText.replace(/\n/g,''))),imgs:await p.$$eval('.gv-row img',a=>a.map(x=>x.getAttribute('src')))};
 await p.screenshot({path:`${OUT}/list.png`,fullPage:true});
 const play=[];await p.evaluate(()=>document.querySelector('.gv-row[data-gvo="1"]').click());
 for(let i=1;i<=7;i++){await p.waitForSelector('#gvp video');await W8(700);
  const st=await p.evaluate(()=>{const v=document.querySelector('#gvp video');return {src:v.getAttribute('src'),poster:v.getAttribute('poster')}});
  await p.evaluate(()=>{const v=document.querySelector('#gvp video');v.playbackRate=8;if(v.paused)v.play().catch(()=>{})});
  const t0=Date.now();await p.waitForFunction(()=>{const e=document.querySelector('#gvp .gvp-end');return e&&!e.hidden},{timeout:40000}).catch(()=>{});
  const end=await p.evaluate(()=>{const v=document.querySelector('#gvp video');return {ended:v.ended,dur:+v.duration.toFixed(1),endShown:!document.querySelector('#gvp .gvp-end').hidden,videos:document.querySelectorAll('video').length,next:!!document.querySelector('[data-gvnext]')}});
  play.push({i,...st,...end,ms:Date.now()-t0});if(i===7)await p.screenshot({path:`${OUT}/end7.png`});
  if(end.next)await p.evaluate(()=>document.querySelector('[data-gvnext]').click());}
 res.play=play;
 await p.evaluate(()=>document.querySelector('[data-gvx]').click());await W8(300);
 /* 4. intro step seconds */
 res.intro=await p.evaluate(()=>X(`(()=>{const h=opVid(opSteps(),0);const d=document.createElement('div');d.innerHTML=h;return d.querySelector('.op29po b').textContent})()`));
 /* 3. 7 entry on はいけいと どうぶつ */
 await p.evaluate(()=>X("if(!S.pr)prInit();PRTAB='bg';PRVIEW=null;view='v2pr';render();scrollTo(0,0);1"));await W8(800);
 const ent=async()=>p.evaluate(()=>{const b=document.querySelector('.topq .gv32 [data-gvo="7"]');if(!b)return null;const r=b.getBoundingClientRect(),t=document.querySelector('.topq').getBoundingClientRect();return {x:Math.round(r.left),right:Math.round(innerWidth-r.right),top:Math.round(r.top-t.top),h:Math.round(r.height),vis:getComputedStyle(b.closest('.gv32')).display!=='none',text:b.innerText}});
 res.entryTop=await ent();await p.screenshot({path:`${OUT}/pr_top.png`});
 /* switch tab: still there */
 await p.evaluate(()=>{const t=document.querySelector('[data-prtab="pet"]');t&&t.click()});await W8(500);res.entryPetTab=await ent();
 /* scroll so the preview becomes small: hidden */
 await p.evaluate(()=>scrollTo(0,900));await W8(700);res.miniState=await p.evaluate(()=>X('PRMINI'));res.entryMini=await ent();await p.screenshot({path:`${OUT}/pr_mini.png`});
 /* back to the top, open 7, close: same screen, same place */
 await p.evaluate(()=>scrollTo(0,0));await W8(600);
 await p.evaluate(()=>scrollTo(0,120));await W8(500);const before=await p.evaluate(()=>({y:scrollY,view:X('view'),tab:X('PRTAB'),mini:X('PRMINI')}));
 if(before.mini){await p.evaluate(()=>scrollTo(0,40));await W8(500)}
 const before2=await p.evaluate(()=>({y:scrollY,view:X('view'),tab:X('PRTAB')}));
 await p.evaluate(()=>document.querySelector('.topq .gv32 [data-gvo="7"]').click());await W8(800);
 res.open7=await p.evaluate(()=>({src:document.querySelector('#gvp video')&&document.querySelector('#gvp video').getAttribute('src')}));await p.screenshot({path:`${OUT}/open7.png`});
 await p.evaluate(()=>document.querySelector('[data-gvx]').click());await W8(600);
 res.back={before:before2,after:await p.evaluate(()=>({y:scrollY,view:X('view'),tab:X('PRTAB'),overlay:!!document.querySelector('#gvp'),videos:document.querySelectorAll('video').length}))};
 /* first present screen: no 7 entry */
 res.gift=await p.evaluate(()=>X(`(()=>{const g=document.querySelector('.pr-gift');return g?!!g.querySelector('[data-gvo]'):'no gift now'})()`));
 res.mp4Loaded=[...new Set(net.filter(x=>/mp4/.test(x)))];res.errs=errs;console.log(JSON.stringify(res,null,1));await b.close()})();
