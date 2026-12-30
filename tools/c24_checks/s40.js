const {JSDOM}=require('jsdom');const fs=require('fs');
let html=fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.NOINTRO=1;window.X=c=>eval(c);window.TQOFF=1;render();addFuri(document.body);\n}');
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/v2.html'});dom.window.scrollTo=()=>{};
setTimeout(()=>{const X=dom.window.X;
 console.log(X(`(()=>{let seed=40;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
  const rows=GPLAN.filter(r=>r.n<=30);const pool=[];
  rows.forEach(r=>{(r.ids||[]).forEach(id=>{const q=Q.find(q=>q.w===id);if(!q)return;q.c.slice(1).forEach(o=>{if(q.alt&&q.alt[o]||(q.tr||[]).includes(o))return;pool.push({d:r.n,t:'f',id,o})})});gConvIds(r).forEach(cid=>{const c=KWC.find(k=>k.id===cid);c.l.forEach((l,i)=>{if(l.w!=='n')return;l.c.slice(1).forEach(o=>{if(l.alt&&l.alt[o])return;pool.push({d:r.n,t:'k',cid,i,o})})})})});
  const pick=[];const used=new Set();while(pick.length<20){const x=pool[Math.floor(rnd()*pool.length)];const k=x.id||x.cid+x.i;if(used.has(k))continue;used.add(k);pick.push(x)}
  pick.sort((a,b)=>a.d-b.d);
  return pick.map((x,n)=>{if(x.t==='f'){const q0=Q.find(q=>q.w===x.id);const q={...q0,k:'fill',t:'w',r:q0.c[0],svi:q0.vi};const I=w38Info(q);const e=w38Reason(q,x.o,I);const M={K:'けいご',T:'タメぐち'}[I.m]||'';
     return (n+1)+'. '+x.d+'日目・穴うめ「'+q.s+'」（答え：'+q.r+'）えらんだ：'+x.o+'\\n   この ばめん'+(M?'［'+M+'］':'')+'：'+I.clue[1]+' ／ '+I.clue[0]+'\\n   '+x.o+'：'+e[1]+' ／ '+e[0]}
    const c=KWC.find(k=>k.id===x.cid),l=c.l[x.i],pv=c.l[x.i-1];const M={K:'けいご',T:'タメぐち'}[l.m]||'';const e=l.why[x.o];
    return (n+1)+'. '+x.d+'日目・会話「'+(pv&&pv.ja||'')+'」→（答え：'+l.c[0]+'）えらんだ：'+x.o+'\\n   この ばめん'+(M?'［'+M+'］':'')+'：'+l.clue[1]+' ／ '+l.clue[0]+'\\n   '+x.o+'：'+e[1]+' ／ '+e[0]}).join('\\n')})()`));process.exit(0)},1500);
