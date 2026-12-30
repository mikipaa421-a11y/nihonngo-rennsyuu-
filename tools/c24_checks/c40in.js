(()=>{const out={};const JA=/[ぁ-んァ-ヶ一-龯]/;
  const rows=GPLAN.filter(r=>r.n<=30);const ids=rows.flatMap(r=>r.ids||[]).filter(id=>Q.find(q=>q.w===id));
  const cv=[];rows.forEach(r=>gConvIds(r).forEach(id=>cv.push(id)));
  const items=[];/* [where, text(ja), text(vi), pool] */
  let noClue=[],noWhy=[],empty=[],auto=0;
  ids.forEach(id=>{const q0=Q.find(q=>q.w===id);const q={...q0,k:'fill',t:'w',r:q0.c[0],svi:q0.vi};const I=w38Info(q);
   const pool=[q.s,q.vi,...q.c,...q.c.map(o=>fillS(q,o))];
   if(!I.clue)noClue.push(id);else items.push(['clue '+id,I.clue[1],I.clue[0],pool]);
   q.c.slice(1).forEach(o=>{if(q.alt&&q.alt[o])return;const e=w38Reason(q,o,I);if(!I.hand[o]){if((q.tr||[]).includes(o))auto++;else noWhy.push(id+':'+o)}
    if(!e||!e[0]||!e[1])empty.push(id+':'+o);items.push(['why '+id+':'+o,e[1],e[0],pool])})});
  cv.forEach(cid=>{const c=KWC.find(k=>k.id===cid);c.l.forEach((l,i)=>{if(l.w!=='n')return;const prev=c.l.slice(0,i).map(x=>x.ja||(x.c&&x.c[0])||'');const pool=[...prev,...l.c,l.vi||'',c.ja];
   if(!l.clue)noClue.push(cid+'|'+i);else items.push(['clue '+cid+'|'+i,l.clue[1],l.clue[0],pool]);
   l.c.slice(1).forEach(o=>{if(l.alt&&l.alt[o])return;const e=(l.why||{})[o];if(!e)noWhy.push(cid+'|'+i+':'+o);else{if(!e[0]||!e[1])empty.push(cid+'|'+i+':'+o);items.push(['why '+cid+'|'+i+':'+o,e[1],e[0],pool])}})})});
  const sent=t=>String(t).split(/[。.!！？?]\s*/).map(x=>x.trim()).filter(Boolean);const only=t=>{const ss=sent(t);if(!ss.length)return true;const rest=ss.filter(x=>!BAD38.test(x)&&!/^「[^」]*」(は|って)?[^。]{0,20}(の いみ|là\s.*)$/.test(x));return ss.some(x=>BAD38.test(x))&&rest.length===0};const badOnly=items.filter(([w,j,v])=>only(j)||only(v)).map(x=>x[0]);const endBad=items.filter(([w,j,v])=>BAD38.test(String(j).trim())||BAD38.test(String(v).trim())).length;
  const WL=new Set(['が','は','も','を','に','で','の','と','か','から','まで','ちがう','はい・いいえ','そうです','〜て','もの＋を','です・ます','でした','〜ました','ください','だから']);const nz=x=>String(x).replace(/\s+/g,'');const qmiss=[];items.forEach(([w,j,v,pool])=>{const all=nz(pool.join('|'));[j,v].forEach(t=>{(String(t).match(/「[^」]+」/g)||[]).forEach(m=>{const s=m.slice(1,-1);if(!JA.test(s)||WL.has(s))return;const s2=nz(s.replace(/^〜/,''));let ok=all.includes(s2);if(!ok&&/[＿〜]/.test(s2)){const re=new RegExp(s2.split(/＿+|〜/).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('.{0,20}'));ok=re.test(all)}if(!ok)qmiss.push(w+' '+m)})})});
  const cnt={};items.forEach(([w,j,v])=>{if(w.startsWith('why')){cnt[j]=(cnt[j]||0)+1;cnt[v]=(cnt[v]||0)+1}});const rep=Object.entries(cnt).filter(([k,n])=>n>=10);
  /* replaced choices */
  const all40=[...T40,...T40X];const repl=[];all40.forEach(([id,a,b])=>{const q=Q.find(q=>q.w===id);const w=wd(id);const dup=new Set(q.c).size!==q.c.length;const same=w&&smSet(w)&&[...smSet(w)].some(t=>t==='k:'+b||t==='v:'+b);if(dup||same||b===q.c[0]||!q.c.includes(b)||q.c.includes(a))repl.push([id,a,b,dup,same])});
  out.scope={fill:ids.length,turns:items.filter(x=>x[0].startsWith('clue ')).length,reasons:items.filter(x=>x[0].startsWith('why')).length,autoTr:auto};
  out.noClue=noClue;out.noWhy=noWhy;out.empty=empty;out.badOnly=badOnly;out.endBad=endBad;out.qmiss=qmiss;out.rep10=rep;out.replBad=repl;out.replDone=T40DONE.length;
  return JSON.stringify(out,null,0)})()