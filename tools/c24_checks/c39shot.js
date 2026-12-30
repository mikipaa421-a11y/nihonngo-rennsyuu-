const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');
const OUT='/tmp/c24/s39';fs.mkdirSync(OUT,{recursive:true});const W8=ms=>new Promise(r=>setTimeout(r,ms));
const hook=s=>s.replace('render();addFuri(document.body);\n}','window.NOINTRO=1;window.TQOFF=1;window.X=c=>eval(c);render();addFuri(document.body);\n}');
(async()=>{fs.writeFileSync('/home/user/nihongo/zz_lay2.html',hook(fs.readFileSync('/home/user/nihongo/v2.html','utf8')));
 const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.setViewport({width:390,height:750,deviceScaleFactor:2});await p.goto('http://127.0.0.1:8765/zz_lay2.html?test=1');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(1500);
 const clean=()=>p.evaluate(()=>document.querySelectorAll('.pr-gift,.pr-ask').forEach(z=>z.remove()));
 const fillWrong=async(id,lang,box,o)=>{await p.evaluate((id,lang,box,o)=>X(`(()=>{S.lang='${lang}';const q0=Q.find(q=>q.w==='${id}');S.learned['${id}']=1;S.words['${id}']=${box};const q={t:'w',k:'fill',w:'${id}',r:q0.c[0],c:[...q0.c],tr:q0.tr||[],alt:q0.alt,s:q0.s,svi:q0.vi};
   S.flow={d:today(),i:0,steps:['quiz','stamp'],q:[q],qi:0,st:{},words:['${id}'],conv:KWC[0].id};FLX=null;FQ=null;PEEK=null;view='v2flow';render();setTimeout(()=>flAnswer('${o}'),50);return 1})()`),id,lang,box,o);await W8(900);await clean();await W8(100)};
 await fillWrong('eki','ja',"{box:5,due:today()}",'きっぷ');await p.screenshot({path:OUT+'/39_first_ja.png'});
 await fillWrong('eki','ja',"{box:5,due:today(),ng:1,nw:addDays(-1)}",'きっぷ');await W8(100);await p.screenshot({path:OUT+'/39_drop_ja.png'});
 await fillWrong('r_iie','vi',"{box:2,due:today()}",'ううん');await p.screenshot({path:OUT+'/38_iie_vi.png'});
 await fillWrong('k_nanji','ja',"{box:2,due:today()}",'なに');await p.screenshot({path:OUT+'/40_nanji_ja.png'});
 await fillWrong('t_hatsu','vi',"{box:2,due:today()}",'号車');await p.screenshot({path:OUT+'/40_hatsu_vi.png'});
 /* conversation */
 await p.evaluate(()=>X(`(()=>{S.lang='ja';const c=KWC.find(x=>x.id==='dd0b'),li=5,l=c.l[li];const q={t:'kt',conv:c.id,li,r:l.c[0],c:[...l.c],tr:[],alt:l.alt,why:l.why,ex:l.ex};S.flow={d:today(),i:0,steps:['quiz','stamp'],q:[q],qi:0,st:{},words:[],conv:c.id};FLX=null;FQ=null;view='v2flow';render();setTimeout(()=>flAnswer(l.c[3]),50);return 1})()`));await W8(900);await clean();await p.screenshot({path:OUT+'/40_kt_ja.png'});
 await p.evaluate(()=>{const b=document.querySelector('.why33');if(b)b.click()});await W8(700);await p.screenshot({path:OUT+'/40_kt_open_ja.png'});
 console.log(JSON.stringify({errs}));await b.close()})();
