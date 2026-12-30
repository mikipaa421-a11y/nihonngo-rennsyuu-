const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');
const OUT='/tmp/c24/s36';fs.mkdirSync(OUT,{recursive:true});const W8=ms=>new Promise(r=>setTimeout(r,ms));
const hook=s=>s.replace('render();addFuri(document.body);\n}','window.NOINTRO=1;window.TQOFF=1;window.X=c=>eval(c);render();addFuri(document.body);\n}');
(async()=>{fs.writeFileSync('/home/user/nihongo/zz_lay.html',hook(fs.readFileSync('/home/user/nihongo/v2.html','utf8')));
 const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const res={};
 await p.setViewport({width:390,height:664,deviceScaleFactor:2});await p.goto('http://127.0.0.1:8765/zz_lay.html?test=1');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(1500);
 await p.evaluate(()=>X(`S.lang='ja';W.filter(w=>w.p==='v'||w.p==='ia'||w.p==='na').slice(0,80).forEach(w=>S.learned[w.id]=1);save();1`));
 /* the first day for each form */
 const keys=await p.evaluate(()=>X(`(()=>{const m={};for(let n=1;n<=R24N;n++){const k=c24key(n);if(k!=='M'&&!m[k])m[k]=n}return m})()`));
 res.forms=Object.keys(keys).length;
 await p.evaluate(()=>X(`window.M36=(k,base)=>{const isA=k.startsWith('a:');const nb=x=>n24(String(x).replace(/[？?↗]/g,''));if(isA){const fk=k.slice(2);for(const w of (W_ALL||W).filter(w=>w.p==='ia'||w.p==='na'))for(const pol of [false,true]){try{const f=a24(w.ja.replace(/（.*?）/g,''),w.p,fk,pol);if(!f)continue;if(nb(f)===n24(base)||fk==='noun'&&n24(base).startsWith(nb(f).split(' ')[0])||fk==='naru'&&n24(base)===nb(f))return true}catch(e){}}return false}for(const v of VB)for(const pol of [false,true]){try{const f=f24(k,v[0],v[2],pol);if(f&&nb(f)===n24(base))return true}catch(e){}}return false};1`));
 const show=async(k,n)=>p.evaluate((k,n)=>X(`(()=>{const s=c24st();s.n=${n}-1;s.cur=null;s.seen=1;const P=c24cur();P.i=P.sc.indexOf('intro');S.flow={d:today(),i:0,steps:['conj','stamp'],q:[],qi:0,st:{},words:[],conv:KWC[0].id,c24:1};FLX=null;FQ=null;REV=null;view='v2flow';render();return P.k})()`),k,n);
 res.one=[];let shot=0;
 for(const lang of ['ja','vi'])for(const w of [320,390]){await p.setViewport({width:w,height:664,deviceScaleFactor:2});await p.evaluate(l=>X(`S.lang='${l}';save();1`),lang);
  for(const [k,n] of Object.entries(keys)){const kk=await show(k,n);await W8(40);
   const r=await p.evaluate(k=>{const y=document.querySelector('.y36'),h=document.querySelector('.h36');const isA=k.startsWith('a:');const ex=X(`EX36['${k}']`);
    const orange=[...document.querySelectorAll('.y36j .o36')].map(x=>x.textContent).join('');const gs=[...document.querySelectorAll('.c .g b')].map(x=>x.textContent);
    const want=ex?ex[2].match(/\*\*(.+?)\*\*/)[1]:'';
    /* the orange part is today's form of a real word */
    const base=want.replace(/[？?！!]$/,'');const match=window.M36(k,base);
    const cut=[...document.querySelectorAll('.y36 *,.h36,.c .g,.c .w,.wa')].filter(e=>e.getBoundingClientRect().right>innerWidth+1||e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflow!=='visible').length;
    const yb=y?y.getBoundingClientRect():null;const g1=[...document.querySelectorAll('.c')].find(c=>/1グループ/.test(c.textContent));const g1b=g1?g1.getBoundingClientRect().bottom:null;
    return {k,box:!!y,boxEmpty:!y||!y.textContent.trim(),title:h?h.textContent:'',orange,want,match,groups:gs,cut,yTop:yb&&Math.round(yb.top),g1Bottom:g1b&&Math.round(g1b),wordsSame:isA?['おいしい','しずか'].every(x=>document.getElementById('app').textContent.includes(x)):['する','くる'].every(x=>document.getElementById('app').textContent.includes(x))}},k);
   res.one.push({lang,w,...r});if(lang==='ja'&&w===390&&['tai','te1','ta','a:nai','imp','masu'].includes(k)){await p.screenshot({path:`${OUT}/intro_${k.replace(':','_')}.png`});shot++}
   if(lang==='vi'&&w===320&&['tai','a:sou'].includes(k))await p.screenshot({path:`${OUT}/intro320vi_${k.replace(':','_')}.png`})}}
 /* 4. day 1 order, day 2 no group screen; the group screen */
 res.day1=await p.evaluate(()=>X(`(()=>{const s=c24st();s.n=0;s.cur=null;delete s.seen;const a=c24cur().sc.slice(0,3);s.n=1;s.cur=null;const b=c24cur().sc.slice(0,2);return {day1:a,day2:b}})()`));
 await p.setViewport({width:390,height:664,deviceScaleFactor:2});await p.evaluate(()=>X(`S.lang='ja';save();(()=>{const s=c24st();s.n=0;s.cur=null;delete s.seen;const P=c24cur();P.i=P.sc.indexOf('grp');S.flow={d:today(),i:0,steps:['conj','stamp'],q:[],qi:0,st:{},words:[],conv:KWC[0].id,c24:1};view='v2flow';render();return 1})()`));await W8(200);
 res.grp=await p.evaluate(()=>document.getElementById('app').innerText.replace(/\n+/g,' | ').slice(0,400));await p.screenshot({path:`${OUT}/grp.png`});
 /* the "？ グループって なに？" screen is the same */
 res.grpSame=await p.evaluate(()=>X('c24grpH()').includes('なんグループか'));
 /* 36-3: a wrong answer, the first line */
 res.wrong=await p.evaluate(()=>X(`(()=>{const out=[];for(const [k,d] of [['tai','いく'],['tai','たべる'],['nai','のむ'],['te1','まつ'],['a:nai','しずか'],['a:nai','いい']]){const q=k.startsWith('a:')?a24mk(k.slice(2),d,d==='しずか'?'na':'ia',false):c24mk(k,d,null,false);for(const o of q.c){if(n24(o)===n24(q.r))continue;q.ans=o;q.ok=false;const h=c24fb(q);const m=h.match(/<div class="w36">([\\s\\S]*?)<\\/div>/);out.push([k,d,o,m?m[1].replace(/<[^>]+>/g,''):null])}}return out})()`));
 /* the right answer moves */
 res.pos=await p.evaluate(()=>X(`(()=>{const a=[];for(let i=0;i<40;i++){const q=c24mk('tai',['いく','のむ','たべる','する'][i%4],null,false);a.push(q.c.findIndex(x=>n24(x)===n24(q.r)))}let same=0;for(let i=1;i<a.length;i++)if(a[i]===a[i-1])same++;return {sameInARow:same,spread:[0,1,2].map(j=>a.filter(x=>x===j).length)}})()`));
 res.errs=errs;console.log(JSON.stringify(res));await b.close()})();
