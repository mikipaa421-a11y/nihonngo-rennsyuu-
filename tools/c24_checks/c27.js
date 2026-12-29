const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');const {execSync}=require('child_process');
const OUT='/tmp/c24/s27';fs.mkdirSync(OUT,{recursive:true});const W8=ms=>new Promise(r=>setTimeout(r,ms));
const hook=s=>s.replace('render();addFuri(document.body);\n}','window.X=c=>eval(c);render();addFuri(document.body);\n}');
(async()=>{fs.writeFileSync('/home/user/nihongo/zz_lay.html',hook(fs.readFileSync('/home/user/nihongo/v2.html','utf8')));
 fs.writeFileSync('/home/user/nihongo/zz_old.html',hook(execSync('git -C /home/claude/nihonngo-rennsyuu- show HEAD:v2.html',{maxBuffer:1e8}).toString()));
 const b=await pp.launch({executablePath:await c.executablePath(),args:[...c.args,'--autoplay-policy=no-user-gesture-required','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream'],headless:true});
 const res={};const errs=[];
 /* 1. first load: the same requests as before (no mp4, no jpg) */
 const load=async url=>{const p=await b.newPage();const reqs=[];p.on('response',async r=>{let n=0;try{n=(await r.buffer()).length}catch(e){}reqs.push([r.url().replace(/^.*8765\//,''),n])});
  await p.setViewport({width:390,height:844});await p.goto(url);await p.evaluate(()=>localStorage.clear());reqs.length=0;await p.reload();await W8(2500);await p.close();return reqs};
 const o=await load('http://127.0.0.1:8765/zz_old.html'),n=await load('http://127.0.0.1:8765/zz_lay.html');
 const other=a=>a.filter(x=>!/zz_(old|lay)\.html/.test(x[0])).map(x=>x[0]).sort().join('|');
 res.load={oldReq:o.length,newReq:n.length,oldBytesNoHtml:o.filter(x=>!/zz_/.test(x[0])).reduce((s,x)=>s+x[1],0),newBytesNoHtml:n.filter(x=>!/zz_/.test(x[0])).reduce((s,x)=>s+x[1],0),sameList:other(o)===other(n),mp4:n.filter(x=>/\.mp4/.test(x[0])).length,jpg:n.filter(x=>/video\/.*jpg/.test(x[0])).length,htmlOld:(o.find(x=>/zz_old/.test(x[0]))||[])[1],htmlNew:(n.find(x=>/zz_lay/.test(x[0]))||[])[1]};
 const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));const net=[];p.on('request',r=>{if(/video\//.test(r.url()))net.push(r.url().replace(/^.*video\//,''))});
 await p.setViewport({width:390,height:844,deviceScaleFactor:2});await p.goto('http://127.0.0.1:8765/zz_lay.html');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(2000);
 const setup=lang=>p.evaluate(lang=>X(`S.lang='${lang}';W.slice(0,60).forEach(w=>{S.learned[w.id]=1;S.words[w.id]=S.words[w.id]||{lv:1,due:today()}});save();1`),lang);
 await setup('ja');
 /* open settings → つかいかた by pressing the buttons */
 await p.evaluate(()=>X("view='v2set';render()"));await W8(300);
 res.setBtn=await p.evaluate(()=>{const g=document.querySelector('.gv-setb');if(!g)return null;const r=g.getBoundingClientRect();return {h:Math.round(r.height),w:Math.round(r.width),text:g.textContent.trim()}});
 await p.click('.gv-setb');await W8(500);
 res.list={rows:await p.$$eval('.gv-row',a=>a.length),mp4AfterList:net.filter(x=>/mp4/.test(x)).length,jpgAfterList:net.filter(x=>/jpg/.test(x)).length,rowH:await p.$$eval('.gv-row',a=>a.map(x=>Math.round(x.getBoundingClientRect().height))),firstIsVideo:await p.evaluate(()=>{const t=document.querySelector('.topq');return !!(t&&t.nextElementSibling&&t.nextElementSibling.classList.contains('gv-list'))}),qsStill:await p.$$eval('[data-gq]',a=>a.length)};
 await p.screenshot({path:`${OUT}/list_390_ja.png`});
 /* 2. play all 6 to the end: 1 from the list, then つぎの どうが ×5 */
 const play=[];await p.click('.gv-row[data-gvo="1"]');
 for(let i=1;i<=6;i++){await p.waitForSelector('#gvp video');await W8(600);
  const st=await p.evaluate(()=>{const v=document.querySelector('#gvp video');return {src:v.getAttribute('src'),muted:v.muted,paused:v.paused,pre:v.preload,pl:v.playsInline,mutedAttr:v.hasAttribute('muted')}});
  if(i===1){await p.screenshot({path:`${OUT}/player_390_ja.png`})}
  await p.evaluate(()=>{const v=document.querySelector('#gvp video');v.playbackRate=8});
  const t0=Date.now();await p.waitForFunction(()=>{const e=document.querySelector('#gvp .gvp-end');return e&&!e.hidden},{timeout:30000}).catch(()=>{});
  const end=await p.evaluate(()=>{const v=document.querySelector('#gvp video');return {ended:v.ended,dur:+v.duration.toFixed(1),endShown:!document.querySelector('#gvp .gvp-end').hidden,videos:document.querySelectorAll('video').length,next:!!document.querySelector('[data-gvnext]')}});
  play.push({i,...st,...end,ms:Date.now()-t0});
  if(i===1)await p.screenshot({path:`${OUT}/end_390_ja.png`});
  if(end.next)await p.click('[data-gvnext]');}
 res.play=play;res.mp4Loaded=net.filter(x=>/mp4/.test(x));
 await p.click('[data-gvx]');await W8(300);res.afterClose={videos:await p.$$eval('video',a=>a.length),overlay:!!(await p.$('#gvp')),view:await p.evaluate(()=>X('view'))};
 /* error screen: a file that is not there */
 await p.evaluate(()=>X("GVL[0].f='zz-none';1"));await p.click('.gv-row[data-gvo="1"]');await p.waitForFunction(()=>{const e=document.querySelector('#gvp .gvp-err');return e&&!e.hidden},{timeout:8000}).catch(()=>{});
 res.err=await p.evaluate(()=>{const e=document.querySelector('#gvp .gvp-err');return e?{shown:!e.hidden,text:e.innerText.replace(/\n/g,' ')}:null});await p.screenshot({path:`${OUT}/err_390_ja.png`});
 await p.evaluate(()=>X("GVL[0].f='1-ichinichi';1"));await p.click('[data-gvx]');await W8(200);
 /* 4. sound on/off is kept; effects after a video */
 await p.click('.gv-row[data-gvo="2"]');await W8(500);await p.click('[data-gvsnd]');const s1=await p.evaluate(()=>({muted:document.querySelector('#gvp video').muted,lab:document.querySelector('[data-gvsnd]').innerText}));
 await p.click('[data-gvx]');await W8(200);await p.click('.gv-row[data-gvo="3"]');await W8(500);const s2=await p.evaluate(()=>({muted:document.querySelector('#gvp video').muted,lab:document.querySelector('[data-gvsnd]').innerText}));await p.click('[data-gvx]');
 await p.reload();await W8(1500);await p.evaluate(()=>X("view='v2guide';render()"));await W8(300);await p.click('.gv-row[data-gvo="4"]');await W8(500);const s3=await p.evaluate(()=>({muted:document.querySelector('#gvp video').muted,lab:document.querySelector('[data-gvsnd]').innerText}));
 await p.click('[data-gvsnd]');const s4=await p.evaluate(()=>({muted:document.querySelector('#gvp video').muted}));await p.click('[data-gvx]');await W8(200);
 const fx=await p.evaluate(async()=>{X("S.sfx=true;1");const a=X('SFXEND');X("sfx('ok')");await new Promise(r=>setTimeout(r,50));return {sfxNodes:X('SFXNODES.length'),ctx:X('ACX&&ACX.state'),endMoved:X('SFXEND')>a}});
 const rec=await p.evaluate(async()=>{try{const s=await navigator.mediaDevices.getUserMedia({audio:true});const mr=new MediaRecorder(s);const ch=[];mr.ondataavailable=e=>ch.push(e.data);mr.start();await new Promise(r=>setTimeout(r,700));await new Promise(r=>{mr.onstop=r;mr.stop()});s.getTracks().forEach(t=>t.stop());return {bytes:ch.reduce((n,b)=>n+b.size,0)}}catch(e){return {err:String(e)}}});
 const sayOk=await p.evaluate(()=>{try{X("say('こんにちは')");return true}catch(e){return String(e)}});
 res.sound={offThenOther:[s1,s2],afterReload:s3,turnedOn:s4,fx,rec,sayOk};
 /* 3. the 6 entry points: open, close, same screen, same place */
 const sig=()=>p.evaluate(()=>({view:X('view'),scroll:Math.round(scrollY),html:(document.getElementById('app')||document.body).innerHTML.length,ov:!!document.getElementById('c24ov'),q:X('JSON.stringify([typeof WT!=="undefined"?WT:0,typeof POP!=="undefined"&&POP?POP.i:null])')}));
 const entry=async(name,prep,n,scrollTo)=>{await p.evaluate(prep);await W8(500);if(scrollTo)await p.evaluate(y=>window.scrollTo(0,y),scrollTo);await W8(150);
  const sel=`[data-gvo="${n}"]`;const h=await p.$(sel);if(!h)return {name,found:false};const a=await sig();await h.evaluate(e=>e.scrollIntoView({block:'nearest'}));const a2=await sig();await h.click();await W8(400);
  const op=await p.evaluate(()=>{const v=document.querySelector('#gvp video');return v?v.getAttribute('src'):null});await p.screenshot({path:`${OUT}/entry_${n}.png`});if(!op){const dbg=await p.evaluate(s=>{const e=document.querySelectorAll(s);return [...e].map(x=>x.outerHTML.slice(0,120)+' @'+JSON.stringify(x.getBoundingClientRect()))+' top:'+(document.querySelector('.topq-alert,.alertbox')||{}).textContent},sel);return {name,opened:null,dbg}}await p.click('[data-gvx]');await W8(300);const z=await sig();
  return {name,found:true,opened:op,sameScreen:JSON.stringify({...a2})===JSON.stringify({...z}),before:a2,after:z}};
 const ent=[];
 await p.evaluate(()=>X("view='v2home';render()"));
 ent.push(await entry('group',()=>X("view='v2words';WT='c';render();c24ov(true);1"),3));await p.evaluate(()=>X('c24ov(false)'));
 ent.push(await entry('conjtab',()=>X("WD=null;CJ.key=null;view='v2words';WT='c';render();1"),4));
 ent.push(await entry('wordlist',()=>X("WD=null;view='v2words';WT='w';render();1"),5));
 ent.push(await entry('train',()=>X("view='v2train';render();1"),6));
 ent.push(await entry('pop',()=>X("POP=makePop();POP.ans=POP.qs.map(q=>({ok:true,v:q.r,sec:3}));POP.i=POP.qs.length;view='pop';popEnd();1"),2,1e6));
 /* the intro: fresh page, press つぎへ until the last screen */
 await p.evaluate(()=>localStorage.clear());await p.reload();await W8(2000);
 for(let i=0;i<16&&!(await p.$('[data-opday1]'));i++){const nx=await p.$('.v2b[data-opn]')||await p.$('[data-opn]');if(!nx)break;await nx.click();await W8(450)}
 ent.push(await entry('intro',()=>1,1));
 res.entry=ent;res.intro={opday1:await p.evaluate(()=>[...document.querySelectorAll('[data-opday1],.v2b')].map(b=>b.className+':'+b.textContent.trim()))};

 /* 5. widths 320/390 × ja/vi: cut text and overlap */
 const L=[];await p.evaluate(()=>{localStorage.clear()});await p.reload();await W8(1500);
 const chk=()=>p.evaluate(()=>{const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0};
  const cut=[...document.querySelectorAll('.gv-row,.gv-row *,.gv-mini,.gv-setb,.gvp-top *,.gvp-bot *,.gvp-end .v2b,.gvp-err .v2b,.wfb,.wfl,.wfh *,[data-wcard],[data-w10]')].filter(vis).filter(e=>e.tagName!=='svg'&&e.tagName!=='path'&&!e.closest('svg')&&e.tagName!=='INPUT'&&e.tagName!=='SELECT'&&e.tagName!=='IMG'&&e.tagName!=='VIDEO'&&e.tagName!=='RT'&&e.tagName!=='RUBY').filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+2&&getComputedStyle(e).overflow!=='visible').map(e=>e.className+':'+e.textContent.trim().slice(0,30));
  const groups=[['.gv-row'],['.gvp-top > *'],['.gvp-bot > *'],['.wfg > .wfb'],['.gv-po','.gv-tx'],['.gvp-end .v2b'],['.wfh > *']];let over=[];
  const ov=(a,b)=>{const x=a.getBoundingClientRect(),y=b.getBoundingClientRect();return x.left<y.right-1&&y.left<x.right-1&&x.top<y.bottom-1&&y.top<x.bottom-1};
  for(const g of groups){const els=g.length>1?[...document.querySelectorAll('.gv-row')].flatMap(r=>[[r.querySelector(g[0]),r.querySelector(g[1])]]):null;
   if(els){els.forEach(([a,b])=>{if(a&&b&&ov(a,b))over.push(g.join('/'))})}else{const e=[...document.querySelectorAll(g[0])].filter(vis);for(let i=0;i<e.length;i++)for(let j=i+1;j<e.length;j++)if(ov(e[i],e[j]))over.push(g[0]+':'+i+'-'+j)}}
  const offR=[...document.querySelectorAll('.gv-row,.gvp-top *,.gvp-bot *,.wfb,.gv-mini,[data-wcard],[data-w10]')].filter(vis).filter(e=>e.getBoundingClientRect().right>innerWidth+1).map(e=>e.className);
  return {cut,over,offR}});
 for(const lang of ['ja','vi'])for(const Wd of [320,390]){await p.setViewport({width:Wd,height:740,deviceScaleFactor:2});await setup(lang);
  const r={lang,Wd};
  await p.evaluate(()=>X("view='v2set';render()"));await W8(300);await p.evaluate(()=>document.querySelector('.gv-setb').scrollIntoView({block:'center'}));await W8(100);r.set=await chk();await p.screenshot({path:`${OUT}/set_${Wd}_${lang}.png`});
  await p.evaluate(()=>X("view='v2guide';render();scrollTo(0,0)"));await W8(500);r.list=await chk();await p.screenshot({path:`${OUT}/list_${Wd}_${lang}.png`});
  await p.click('.gv-row[data-gvo="5"]');await W8(900);await p.evaluate(()=>document.querySelector('#gvp video').pause());await W8(100);r.player=await chk();await p.screenshot({path:`${OUT}/player_${Wd}_${lang}.png`});
  await p.evaluate(()=>{const v=document.querySelector('#gvp video');v.currentTime=v.duration-.2;v.play()});await p.waitForFunction(()=>!document.querySelector('#gvp .gvp-end').hidden,{timeout:8000}).catch(()=>{});r.end=await chk();await p.screenshot({path:`${OUT}/end_${Wd}_${lang}.png`});
  await p.evaluate(()=>X("gvErr();1"));await W8(100);r.err=await chk();await p.screenshot({path:`${OUT}/err_${Wd}_${lang}.png`});await p.click('[data-gvx]');await W8(200);
  await p.evaluate(()=>X("WD=null;WT='w';WF.sc='kaiwa';WF.f='all';view='v2words';render();scrollTo(0,0)"));await W8(400);r.words=await chk();await p.screenshot({path:`${OUT}/words_${Wd}_${lang}.png`});
  await p.evaluate(()=>X("WF.sc='all';WF.f='learned';WF.q='zzzz';v2words();scrollTo(0,0)"));await W8(300);r.words0=await p.evaluate(()=>({card:document.querySelector('[data-wcard]').disabled,ten:document.querySelector('[data-w10]').disabled,why:document.getElementById('wfwhy').textContent}));await p.evaluate(()=>{const e=document.getElementById('wfwhy');e.scrollIntoView({block:'center'})});await p.screenshot({path:`${OUT}/words0_${Wd}_${lang}.png`});await p.evaluate(()=>X("WF.q='';1"));
  L.push(r)}
 res.layout=L;
 res.errs=errs;console.log(JSON.stringify(res,null,1));await b.close()})();
