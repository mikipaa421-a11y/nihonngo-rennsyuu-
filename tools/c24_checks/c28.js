const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');
const OUT='/tmp/c24/s28';fs.mkdirSync(OUT,{recursive:true});const W8=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{fs.writeFileSync('/home/user/nihongo/zz_lay.html',fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.X=c=>eval(c);render();addFuri(document.body);\n}'));
 const b=await pp.launch({executablePath:await c.executablePath(),args:[...c.args,'--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--autoplay-policy=no-user-gesture-required'],headless:true});
 const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const res={};
 await p.setViewport({width:390,height:844,deviceScaleFactor:2});await p.goto('http://127.0.0.1:8765/zz_lay.html');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(1800);
 /* a record with every kind: 20 learned only, 15 shaky (lf s), 10 wrong (x), 12 almost (box 2-4), 8 perfect (box 5) */
 const setup=lang=>p.evaluate(lang=>X(`S.lang='${lang}';S.learned={};S.words={};S.qlog={};const ws=W.filter(w=>w.sc==='kaiwa'||w.sc==='date'||w.sc==='reply').slice(0,65);
  ws.forEach((w,i)=>{S.learned[w.id]=1;if(i<20)return;if(i<35){S.words[w.id]={box:2,due:today()};S.qlog[w.id]={n:2,ok:2,t:0,tn:0,sh:1,lf:'s'};return}if(i<45){S.words[w.id]={box:0,due:today()};S.qlog[w.id]={n:2,ok:0,t:0,tn:0,sh:0};return}if(i<57){S.words[w.id]={box:2+i%3,due:today()};return}S.words[w.id]={box:5,due:today()}});save();WF={q:'',sc:'all',f:'learned',p:'all',l:'all'};WT='w';WD=null;view='v2words';render();1`),lang);
 await setup('ja');
 /* 1. the five buttons */
 const cnt=await p.evaluate(()=>{const o={};document.querySelectorAll('[data-wfn]').forEach(b=>o[b.dataset.wfn]=+b.textContent);return o});
 const truth=await p.evaluate(()=>X(`(()=>{const o={};WFM.forEach(([k])=>{o[k]=W.filter(w=>wfMem(w.id,k)).length});const st={};W.forEach(w=>{const s=wSt(w.id),b=S.words[w.id]?S.words[w.id].box||0:0;const k=s==='n'?'n':s==='k'?(b>=5?'perfect':'almost'):'shaky';st[k]=(st[k]||0)+1});return {o,st}})()`));
 await p.screenshot({path:`${OUT}/f_learned_ja.png`});
 const pick=async k=>{await p.click(`[data-wfm="${k}"]`);await W8(250);return p.evaluate(()=>({card:document.querySelector('[data-wcard]').textContent,ten:document.querySelector('[data-w10]').textContent,cd:document.querySelector('[data-wcard]').disabled,td:document.querySelector('[data-w10]').disabled}))};
 const sh=await pick('shaky');await p.screenshot({path:`${OUT}/f_shaky_ja.png`});
 /* start the cards from "shaky": every word in it must be shaky */
 await p.click('[data-wcard]');await W8(400);const cardsShaky=await p.evaluate(()=>X(`FLX.words.map(id=>wSt(id))`));
 await p.evaluate(()=>X("FLX=null;view='v2words';render();1"));await W8(200);
 await p.evaluate(()=>X("startPrac(wRows().map(w=>w.id).filter(id=>S.words[id]));1"));await W8(400);const tenShaky=await p.evaluate(()=>X(`FLX.q.map(q=>q.w?wSt(q.w):'?')`));
 await p.evaluate(()=>X("FLX=null;view='v2words';render();1"));await W8(200);
 /* a word pressed あやしい goes into まだ あやしい at once */
 await p.click('[data-wfm="almost"]');await W8(200);const almost=await pick('almost');
 const shakyNow=await p.evaluate(async()=>{const ids=X("wRows().map(w=>w.id).filter(id=>S.words[id])");X(`startPrac(${JSON.stringify(ids)})`);await new Promise(r=>setTimeout(r,300));const q=X('fl().q[fl().qi]');const id=q.w;const before=X(`wSt('${id}')`);document.querySelector(`[data-fa="${CSS.escape(q.r)}"]`).click();await new Promise(r=>setTimeout(r,300));const sb=document.querySelector('[data-fl="shaky"]');if(sb)sb.click();await new Promise(r=>setTimeout(r,300));return {id,before,after:X(`wSt('${id}')`),inShaky:X(`wfMem('${id}','shaky')`)}});
 await p.evaluate(()=>X("FLX=null;view='v2words';WT='w';render();1"));await W8(200);
 const perfect=await pick('perfect');const all=await pick('all');
 await p.evaluate(()=>X("WF.sc='train';v2words();1"));await W8(200);const perTrain=await pick('perfect');await p.screenshot({path:`${OUT}/f_zero_ja.png`});
 const why0=await p.evaluate(()=>document.getElementById('wfwhy').textContent);
 res.r1={cnt,truth,shaky:sh,cardsShaky:cardsShaky.filter(s=>s!=='s'&&s!=='x').length+' others of '+cardsShaky.length,tenShaky:tenShaky.filter(s=>s!=='s'&&s!=='x').length+' others of '+tenShaky.length,almost,shakyNow,perfect,all,perTrain,why0};
 /* 2. the card */
 await p.evaluate(()=>X("WF={q:'',sc:'all',f:'learned',p:'all',l:'all'};view='v2words';render();1"));await W8(200);await p.click('[data-wcard]');await W8(500);
 const pos=()=>p.evaluate(()=>['later','got'].map(k=>{const r=document.querySelector(`[data-fl="${k}"]`).getBoundingClientRect();return [Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)].join(',')}).join(' '));
 const p0=await pos();await p.screenshot({path:`${OUT}/c_front.png`});
 const fr=await p.evaluate(()=>{const c=document.querySelector('.card3');return {frontInert:c.children[0].hasAttribute('inert'),backInert:c.children[1].hasAttribute('inert'),backHidden:c.children[1].getAttribute('aria-hidden')}});
 await p.evaluate(()=>{const c=document.querySelector('.card3 > .f:not([inert]) .fch');c.click()});await W8(200);await p.screenshot({path:`${OUT}/c_mid.png`});const pMid=await pos();await W8(400);await p.screenshot({path:`${OUT}/c_back.png`});const p1=await pos();
 const bk=await p.evaluate(()=>{const c=document.querySelector('.card3');const r=c.getBoundingClientRect();const el=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return {frontInert:c.children[0].hasAttribute('inert'),backInert:c.children[1].hasAttribute('inert'),hitFace:el&&el.closest('.f')?el.closest('.f').classList.contains('k')?'back':'front':'?',sameNode:!!document.querySelector('.card3.fl')}});
 /* the front's voice button cannot be pressed while the back shows: find a card with an audio front */
 let au=null;for(let i=0;i<30&&!au;i++){const r=await p.evaluate(()=>X("FC.front"));if(r==='audio'){au=await p.evaluate(async()=>{const c=document.querySelector('.card3');if(!c.classList.contains('fl')){}const bt=c.children[0].querySelector('[data-v2say]');const r=bt.getBoundingClientRect();X("FC.flip=true;fcTurn();1");await new Promise(r=>setTimeout(r,500));const el=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);let said=0;const o=window.say;window.say=function(){said++;return o.apply(this,arguments)};X('const _s=say');el&&el.click();await new Promise(r=>setTimeout(r,200));window.say=o;return {hit:el?el.outerHTML.slice(0,60):null,frontInert:c.children[0].hasAttribute('inert'),btnUnder:!!(el&&el.closest('[data-v2say]'))}});break}
  await p.evaluate(()=>X("FC=null;fl().cq.push(fl().cq.shift());flCard();1"));await W8(80)}
 await p.evaluate(()=>X("FC.flip=false;fcTurn();1"));await W8(500);
 /* got flight frames, later flight frames */
 const pre=await p.evaluate(()=>X('fl().cq.length'));
 await p.click('[data-fl="got"]');await W8(140);await p.screenshot({path:`${OUT}/c_got_mid.png`});const pG=await pos();await W8(400);
 await p.click('[data-fl="later"]');const lat=[];for(const t of [120,300,420,600,780]){await W8(t-(lat.length?[120,300,420,600,780][lat.length-1]:0));await p.screenshot({path:`${OUT}/c_lat_${t}.png`});lat.push(t)}const pL=await pos();await W8(400);
 await p.screenshot({path:`${OUT}/c_after_lat.png`});
 const late=await p.evaluate(()=>({edgeYellow:!!document.querySelector('.dk.late'),left:X('fl().cq.length')}));
 res.r2={p0,pMid,p1,pG,pL,fr,bk,au,pre,late};
 /* 4. fast double press: one record */
 const dbl=await p.evaluate(async()=>{const f=X('fl()');const a=f.cdone.length,q=f.cq.length;const g=document.querySelector('[data-fl="got"]');g.click();await new Promise(r=>setTimeout(r,60));g.isConnected&&g.click();const g2=document.querySelector('[data-fl="got"]');await new Promise(r=>setTimeout(r,500));return {cdone:X('fl().cdone.length')-a,cq:q-X('fl().cq.length')}});
 await p.evaluate(()=>X("FLX=null;1"));
 const dblQ=await p.evaluate(async()=>{const ids=X("W.filter(w=>S.words[w.id]).slice(0,8).map(w=>w.id)");X(`startPrac(${JSON.stringify(ids)})`);await new Promise(r=>setTimeout(r,300));const q=X('fl().q[fl().qi]');const n0=(X(`S.qlog['${q.w}']`)||{n:0}).n;const bt=document.querySelector(`[data-fa="${CSS.escape(q.r)}"]`);bt.click();bt.click();await new Promise(r=>setTimeout(r,30));const b2=document.querySelector(`[data-fa="${CSS.escape(q.r)}"]`);b2&&b2.click();await new Promise(r=>setTimeout(r,400));
  const nx=document.querySelector('[data-fl="qnext"]');const qi=X('fl().qi');nx.click();nx.click();await new Promise(r=>setTimeout(r,300));return {qlogAdded:X(`S.qlog['${q.w}'].n`)-n0,qiMoved:X('fl().qi')-qi}});
 res.r4={cardGot:dbl,answer:dblQ};
 await p.evaluate(()=>X("FLX=null;1"));
 /* 3. recording */
 const toSpeak=()=>p.evaluate(()=>X(`FLX=null;REV=null;SNAPS.length=0;PEEK=null;SPK.url=null;SPK.err=null;S.flow={d:today(),i:0,steps:['speak','stamp'],conv:KWC[0].id,words:[],q:[],st:{},cq:[],qi:0};view='v2flow';render();scrollTo(0,1e6);1`));
 await toSpeak();await W8(400);await p.screenshot({path:`${OUT}/r_before.png`});
 const st=()=>p.evaluate(()=>{const bt=document.querySelector('.recb');const pn=document.querySelector('.panel');return {st:bt.dataset.st,bg:getComputedStyle(bt.querySelector('.rcir')).backgroundColor,txt:document.querySelector('.rst').innerText.replace(/\n/g,' / '),panelRed:pn.classList.contains('recing'),sq:getComputedStyle(bt.querySelector('.rsq')).opacity}});
 const s0=await st();
 await p.evaluate(()=>{const g=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);navigator.mediaDevices.getUserMedia=c=>new Promise(r=>setTimeout(()=>r(g(c)),900))});
 await p.click('.recb');await W8(450);const s1=await st();await p.screenshot({path:`${OUT}/r_prep.png`});
 await W8(900);const bub0=await p.evaluate(()=>{window._b=document.querySelector('.bub');return 1});const s2=await st();await W8(2300);const s2b=await st();await p.screenshot({path:`${OUT}/r_rec.png`});const same=await p.evaluate(()=>window._b===document.querySelector('.bub')&&window._b.isConnected);
 await p.click('.recb');await W8(500);const s3=await st();const bnc=await p.evaluate(()=>!!document.querySelector('[data-fl="mine"].bnc'));await p.screenshot({path:`${OUT}/r_done.png`});
 /* denied */
 await toSpeak();await p.evaluate(()=>{navigator.mediaDevices.getUserMedia=()=>Promise.reject(new DOMException('no','NotAllowedError'))});await W8(200);await p.click('.recb');await W8(700);const sD=await st();await p.screenshot({path:`${OUT}/r_denied.png`});
 /* said / back / other screen while recording */
 await p.evaluate(()=>{delete navigator.mediaDevices.getUserMedia});
 const stopBy=async how=>{await toSpeak();await W8(200);await p.click('.recb');await W8(1300);const a=await st();
  if(how==='said')await p.click('[data-fl="said"]');else if(how==='back')await p.click('[data-v2prev]');else await p.evaluate(()=>X("view='v2words';render();1"));await W8(700);
  return {how,was:a.st,recLeft:await p.evaluate(()=>X('!!SPK.rec||!!SPK.st')),redOnPage:await p.evaluate(()=>!!document.querySelector('.recb[data-st=rec],.panel.recing')),timer:await p.evaluate(()=>{const e=document.querySelector('.rtm');return e?e.textContent:null})}};
 const stops=[await stopBy('said'),await stopBy('back'),await stopBy('other')];
 res.r3={s0,s1,s2,s2b,sameBubbleNode:same,s3,bounce:bnc,denied:sD,stops};
 /* 5. reduced motion and sound off */
 await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
 await p.evaluate(()=>X("S.sfx=false;FLX=null;REV=null;WF={q:'',sc:'all',f:'learned',p:'all',l:'all'};view='v2words';WT='w';render();1"));await W8(200);await p.click('[data-wcard]');await W8(300);
 const rm=await p.evaluate(async()=>{const c=document.querySelector('.card3');const tr=getComputedStyle(c).transitionDuration;const n0=X('SFXNODES.length');const id0=X('FC.id');document.querySelector('[data-fl="got"]').click();await new Promise(r=>setTimeout(r,30));return {transition:tr,flyClass:!!document.querySelector('.fly.got'),nextAtOnce:X('FC&&FC.id')!==id0,sfxNodes:X('SFXNODES.length')-n0}});
 await toSpeak();await W8(200);await p.click('.recb');await W8(1500);const rmRec=await st();await p.screenshot({path:`${OUT}/r_rec_rm.png`});await p.click('.recb');await W8(500);
 res.r5={rm,rmRec};await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'no-preference'}]);await p.evaluate(()=>X("S.sfx=true;1"));
 /* 5b. widths and languages: cut text / overlap on the word filter, the card and the recording panel */
 const chk=()=>p.evaluate(()=>{const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0};
  const cut=[...document.querySelectorAll('.wfm button,.wfm button span,.wfb,.wfl,[data-wcard],[data-w10],.rst,.rst b,.recb,[data-fl=later],[data-fl=got],[data-fl=model],[data-fl=mine],[data-fl=said]')].filter(vis).filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.className+':'+e.textContent.trim().slice(0,20));
  const ov=(a,b)=>{const x=a.getBoundingClientRect(),y=b.getBoundingClientRect();return x.left<y.right-1&&y.left<x.right-1&&x.top<y.bottom-1&&y.top<x.bottom-1};let over=[];
  for(const g of ['.wfm > button','.wfg > .wfb','.panel .v2row > *']){const e=[...document.querySelectorAll(g)].filter(vis);for(let i=0;i<e.length;i++)for(let j=i+1;j<e.length;j++)if(ov(e[i],e[j]))over.push(g+i+'-'+j)}
  const offR=[...document.querySelectorAll('.wfm button,.wfb,.card3,.recb,.panel button')].filter(vis).filter(e=>e.getBoundingClientRect().right>innerWidth+1).map(e=>e.className);return {cut,over,offR}});
 const L=[];for(const lang of ['ja','vi'])for(const Wd of [320,390]){await p.setViewport({width:Wd,height:760,deviceScaleFactor:2});await setup(lang);await W8(250);const r={lang,Wd};r.words=await chk();await p.screenshot({path:`${OUT}/w_${Wd}_${lang}.png`});
  await p.click('[data-wcard]');await W8(400);r.card=await chk();await p.screenshot({path:`${OUT}/card_${Wd}_${lang}.png`});await p.evaluate(()=>X("FLX=null;1"));
  await toSpeak();await W8(300);await p.click('.recb');await W8(1400);r.rec=await chk();await p.screenshot({path:`${OUT}/rec_${Wd}_${lang}.png`});await p.click('.recb');await W8(500);r.done=await chk();L.push(r)}
 res.layout=L;res.errs=errs;console.log(JSON.stringify(res,null,1));await b.close()})();
