const {JSDOM}=require('jsdom');const fs=require('fs');
let html=fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.NOINTRO=1;window.X=c=>eval(c);window.TQOFF=1;render();addFuri(document.body);\n}');
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/v2.html'});dom.window.scrollTo=()=>{};
setTimeout(()=>{const X=dom.window.X;
 const r=X(`(()=>{const out={};const id='eki';const q0=Q.find(q=>q.w===id);const wrong=q0.c[2];
  const mkq=()=>({t:'w',k:'fill',w:id,r:q0.c[0],c:[...q0.c],tr:q0.tr||[],s:q0.s,svi:q0.vi});
  const run=(step,practice)=>{S.words[id]={box:5,due:today()};const res=[];for(let k=0;k<2;k++){S.flow={d:today(),i:0,steps:[step,'stamp'],q:[mkq()],qi:0,st:{},words:[id],conv:KWC[0].id,practice:practice?1:0,res:[]};FLX=null;FQ=null;view='v2flow';render();flAnswer(wrong);if(k===0){flAnswer(wrong)} const w=S.words[id];res.push(w.box+'/'+w.ng)}return res.join(' → ')};
  out.daily=run('quiz');out.review=run('rev');out.ten=run('quiz',1);
  /* surprise test */
  S.words[id]={box:5,due:today()};const pr=[];for(let k=0;k<2;k++){POP={qs:[mkq()],i:0,ans:[],t0:Date.now()};POPV=null;view='pop';render();popAnswer(wrong);if(k===0)popAnswer(wrong);pr.push(S.words[id].box+'/'+S.words[id].ng)}out.pop=pr.join(' → ');
  /* conjugation (flow question of kind c) */
  const key0='のる|te';const cq0={t:'c',...conjQ(key0,!S.tame)};const key=cq0.key;S.conj=S.conj||{};S.conj[key]={box:5,due:today()};const cr=[];for(let k=0;k<2;k++){const cq={t:'c',...conjQ(key0,!S.tame)};const bad=cq.c.find(x=>x!==cq.r);S.flow={d:today(),i:0,steps:['quiz','stamp'],q:[cq],qi:0,st:{},words:[],conv:KWC[0].id};FLX=null;FQ=null;view='v2flow';render();flAnswer(bad);if(k===0)flAnswer(bad);cr.push(S.conj[key].box+'/'+S.conj[key].ng)}out.conj=cr.join(' → ');
  /* conversation answer */
  const c=KWC.find(x=>x.id==='date1');const li=1,l=c.l[li];const kk=c.sc+'|'+l.c[0];KWS.t=KWS.t||{};KWS.t[kk]={lv:4,seen:1,due:today(),q:{c:l.c}};const kr=[];for(let k=0;k<2;k++){const q={t:'kt',conv:c.id,li,r:l.c[0],c:[...l.c],tr:[],alt:l.alt,why:l.why,ex:l.ex};S.flow={d:today(),i:0,steps:['quiz','stamp'],q:[q],qi:0,st:{},words:[],conv:c.id};FLX=null;FQ=null;view='v2flow';render();flAnswer(l.c[1]);if(k===0)flAnswer(l.c[1]);kr.push(KWS.t[kk].lv+'/'+KWS.t[kk].ng)}out.talk=kr.join(' → ');
  /* qlog counts every answer */
  out.qlog=S.qlog&&S.qlog[id]?S.qlog[id].n:null;
  /* the wrong screen line */
  S.words[id]={box:5,due:today()};S.flow={d:today(),i:0,steps:['quiz','stamp'],q:[mkq()],qi:0,st:{},words:[id],conv:KWC[0].id};FLX=null;FQ=null;view='v2flow';render();flAnswer(wrong);window.__L=[];setTimeout(()=>{window.__L.push((app.querySelector('.lv39')||{dataset:{}}).dataset.k,(app.querySelector('.lv39 .g39')||{}).textContent);S.flow={d:today(),i:0,steps:['quiz','stamp'],q:[mkq()],qi:0,st:{},words:[id],conv:KWC[0].id};FLX=null;FQ=null;render();flAnswer(wrong);setTimeout(()=>{window.__L.push((app.querySelector('.lv39')||{dataset:{}}).dataset.k,(app.querySelector('.lv39 .g39')||{}).textContent,!!app.querySelector('.lv39 i.dn'))},50)},50);
  
  out.g31=!!app.querySelector('.g31');
  return JSON.stringify(out,null,1)})()`);
 setTimeout(()=>{console.log(r);console.log(JSON.stringify(dom.window.__L));process.exit(0)},400)},1500);
