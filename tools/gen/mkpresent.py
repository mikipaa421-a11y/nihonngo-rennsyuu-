# builds v2/present.js and the pr- part of v2/style.css from the sample (Issue #1, note 18-5 sample 1/5-5/5) and our own files
import re,json
B='/tmp/e11/i18/'
def code(f):
  s=open(B+f).read();return re.search(r'```[a-z]*\n(.*?)\n```',s,re.S).group(1)
h=code('c8127727532.md');p2=code('c8128122062.md');p3=code('c8128419844.md');p4=code('c8128420075.md');p5=code('c8128614155.md')
h=h.replace('/*PART2*/',p2).replace('/*PART3*/',p3).replace('/*PART4*/',p4+'\n'+p5)
js=h[h.find('<script>')+8:h.find('</script>')]
css=h[h.find('<style>')+7:h.find('</style>')]
gfx=js[:js.find('let AC,SB={}')]
# sounds and cries
snd=js[js.find('const SND='):js.find('let AC,SB={}')]
gfx=gfx[:gfx.find('/* 画面 */')] if '/* 画面 */' in gfx else gfx
gfx=gfx.replace(snd,'')
jin=re.search(r'const tone=.*?\n',js).group(0)+re.search(r'function jin\(\)\{.*?\n',js).group(0)
jin=jin.replace('AC=','PRAC2=').replace('AC.','PRAC2.').replace('(AC','(PRAC2').replace(' AC',' PRAC2')
jin='let PRAC2;/* note 20-1: the same sound part as the effects */const ac=()=>{PRAC2=audCtx()||PRAC2;return PRAC2};\n'+jin.replace('try{ac();','try{ac();')
# prefixes: animation names, the "a" class, gradient ids
gfx=gfx.replace('class="a" style="animation:${n} ','class="pr-a" style="animation:pr-${n} ')
gfx=re.sub(r'animation:(jump|spin|on) ',r'animation:pr-\1 ',gfx)
gfx=gfx.replace("const i='s'+(++U)","const i='prs'+(++U)").replace("const i='w'+(++U)","const i='prw'+(++U)").replace("'u'+(++U)","'pru'+(++U)")
assert 'class="a"' not in gfx.replace('class="a" style="animation:${n}','')
gfx=gfx.replace("yoru:['いまの 色'","yoru:['いまの いろ'")  # kanji need furigana on the site; the same words in hiragana
scn=open('/home/user/nihongo/v2/gen/pr_scn.js').read().replace('const gnd=','const gnd=') 
site=open('/home/user/nihongo/v2/gen/pr_site.js').read()+'\n'+open('/home/user/nihongo/v2/gen/pr_site2.js').read()
out=('/* ===== note 18-5 (2026-12-28): presents. The part inside PR is the designer\'s sample (Issue #1, "指示18-5の見本 1/5〜5/5"),\n'
 '   used as it is; only names got a pr- prefix (classes, keyframes, ids) so nothing meets the site\'s own names. Sounds: cat/dog CC0,\n'
 '   sheep CC BY 3.0 reinsamba (freesound.org/s/119161, edited), squirrel made by calculation. See SOUNDS.md. ===== */\n'
 'const PR=(()=>{\n'+gfx+'\n'+scn+'\n'+snd+'\n'+jin+'\nreturn {SC:S,scene,P,pet,wearH,IT,IV,PV,VT,TN,T,GW,GD,GC,GM,GP,TH,BC,SND,CRY,jin,rnd,stars}})();\n'+site)
out=out.replace("function jin(){try{ac();","function jin(X){const KEEP=PRAC2;try{if(X)PRAC2=X;else ac();").replace("tone(t+1.08+i*.085,.5,'triangle',[[0,f],[1,f]],.16))}catch(e){}}","tone(t+1.08+i*.085,.5,'triangle',[[0,f],[1,f]],.16))}catch(e){}finally{if(X)PRAC2=KEEP}}")
assert 'finally{if(X)PRAC2=KEEP}' in out
# note 29-1: the note-26 lines live here, so building present.js again never loses them
import json as _j
for _a,_b in _j.load(open('/home/user/nihongo/v2/gen/pr26_patch.json')):
    _k=out.count(_a)
    if _k!=1: raise SystemExit('pr26 patch: line found %d times: %s'%(_k,_a[:80]))
    out=out.replace(_a,_b)
open('/home/user/nihongo/v2/present.js','w').write(out)
# CSS: the sample's rules with pr- names, page-level rules left out
ren=['pet','ht','cryb','joy','gift','box','lid','pop','card','cn','gs','gp','ga','vn','gb','gl','av','stg','hm','ct','ig','vo','wal','pt','sg','fl','pl','still','top','mini','full','fit','ph','sc','chip','st','me','you','er','neko','pan','pets','all','row','big','cl','sd','th','ths','got','a']
keep=[]
for rule in re.findall(r'(@keyframes[^{]+\{(?:[^{}]*\{[^}]*\})*\s*\}|@media[^{]+\{(?:[^{}]*\{[^}]*\})*\s*\}|[^{}@]+\{[^}]*\})',css):
  r=rule.strip()
  if r.startswith('@media(min-width:900px)') or r.startswith('@media(prefers-reduced-motion'):continue
  if re.match(r'^(:root|\*|html|body|button|\.wrap|h1|h2|p|\.g |\.g\{|\.g h3|\.g p|\.cards)',r):continue
  keep.append(r)
c='\n'.join(keep)
c=re.sub(r'@keyframes (\w+)',r'@keyframes pr-\1',c)
def an(m):
  return 'animation:'+','.join(re.sub(r'^(\s*)(\w+)',lambda z:z.group(1)+('pr-'+z.group(2) if not z.group(2).startswith('pr-') and not re.match(r'^\d',z.group(2)) and z.group(2) not in('none',) else z.group(2)),p) for p in m.group(1).split(','))
c=re.sub(r'animation:([^;}]+)',an,c)
for n in sorted(ren,key=len,reverse=True):
  c=re.sub(r'\.'+n+r'(?![\w-])','.pr-'+n,c)
c=c.replace('.pr-pr-','.pr-')
open('/home/user/nihongo/v2/gen/pr.css','w').write(c)
st=open('/home/user/nihongo/v2/style.css').read()
extra=open('/home/user/nihongo/v2/gen/pr_extra.css').read()
reset=':where(.pr-g,.pr-gift,.pr-top,.pr-ask,#prpets,.pr-stg) button,:where(button.pr-pet){font:inherit;color:inherit;cursor:pointer;border:0;-webkit-tap-highlight-color:transparent;touch-action:manipulation}'
blk='/*PR-START note 18-5*/\n'+reset+'\n'+c+'\n'+extra+'\n/*PR-END*/'
if '/*PR-START' in st: st=re.sub(r'/\*PR-START.*?/\*PR-END\*/',lambda m:blk,st,flags=re.S)
else: st+='\n'+blk+'\n'
open('/home/user/nihongo/v2/style.css','w').write(st)
print('present.js',len(out),'css',len(c))
