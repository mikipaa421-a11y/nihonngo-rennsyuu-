const {JSDOM}=require('jsdom');const fs=require('fs');
let html=fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.NOINTRO=1;window.X=c=>eval(c);window.TQOFF=1;window.REPS='+(+process.env.REPS||25)+';render();addFuri(document.body);\n}');
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/v2.html'});dom.window.scrollTo=()=>{};
setTimeout(()=>{const X=dom.window.X;
 const out=X(`(()=>{const A=W.filter(w=>!RETIRED.has(w.id));const res={};let bad=[],not4=0,dup=0,made=0;
  for(const k of ['pic','ja2vi','vi2ja','audio']){let n=0,b=0;for(const w of A){if(k==='pic'&&(!w.img||w.ph))continue;for(let i=0;i<(window.REPS||25);i++){const q=wQ(w,[k]);if(q.k!==k)continue;n++;made++;
    if(q.c.length!==4)not4++;if(new Set(q.c).size!==q.c.length)dup++;
    for(const x of q.c){if(x===q.r||(q.alt&&q.alt[x]))continue;const ys=(W_ALL||W).filter(y=>y.id!==w.id&&(k==='ja2vi'?y.vi===x:(kn(y)===x||noParen(kn(y))===x)));const m=ys.find(y=>sameMean(w,y));if(m){b++;if(bad.length<10)bad.push([w.id,k,q.r,x])}}}}res[k]={questions:n,sameMeanWrong:b}}
  const uq=[];const u=wd('r_uun');let ii=0,iya=0,picN=0;for(let i=0;i<100;i++){const q=wQ(u,['pic']);if(q.k==='pic')picN++;if(q.c.includes('いいえ'))ii++;if(q.c.includes('いや'))iya++}
  return JSON.stringify({res,not4,dup,made,bad,uun:{img:!!u.img,ph:!!u.ph,picN,iie:ii,iya}})})()`);
 console.log(out);process.exit(0)},1500);
