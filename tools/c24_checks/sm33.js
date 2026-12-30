const {JSDOM}=require('jsdom');const fs=require('fs');
let html=fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.NOINTRO=1;window.X=c=>eval(c);window.TQOFF=1;render();addFuri(document.body);\n}');
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/v2.html'});dom.window.scrollTo=()=>{};
setTimeout(()=>{const X=dom.window.X;
 const out=X(`(()=>{const viCore=v=>String(v).replace(/\\([^)]*\\)/g,'').toLowerCase().split(/[,;\\/]/).map(x=>x.trim()).filter(Boolean);const sameMean=(a,b)=>{const y=viCore(b.vi);return viCore(a.vi).some(t=>y.includes(t))};
  const A=W_ALL||W;let pairs=0;A.forEach((a,i)=>A.slice(i+1).forEach(b=>{if(sameMean(a,b))pairs++}));
  const res=[];Q.forEach(q=>{const w=wd(q.w);if(!w)return;q.c.slice(1).forEach(x=>{const ys=A.filter(y=>y.id!==w.id&&(kn(y)===x||noParen(y.ja)===x||y.ja===x));const m=ys.find(y=>sameMean(w,y));if(m)res.push({w:w.id,r:q.c[0],x,mean:w.vi+' | '+m.vi,s:q.s,svi:q.vi,alt:q.alt?Object.keys(q.alt):null})})});return JSON.stringify({pairs,res})})()`);
 console.log(out);process.exit(0)},1500);
