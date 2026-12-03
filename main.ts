import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const E=c=>({e:c}),iE=v=>v!==null&&typeof v=='object'&&typeof v.e=='string',VD='#VALUE!',NU='#NUM!',NA='#N/A',NM='#NAME?',RF='#REF!',D0='#DIV/0!',CI='#CIRC!',fin=x=>Number.isFinite(x)?x:E(NU);
function tokens(s){const o=[];let i=0;while(i<s.length){const c=s[i];
if(c==' '||c=='\t'||c=='\n'||c=='\r'){i++;continue}
if(c>='0'&&c<='9'){let j=i;while(j<s.length&&s[j]>='0'&&s[j]<='9')j++;if(s[j]=='.'&&s[j+1]>='0'&&s[j+1]<='9'){j++;while(j<s.length&&s[j]>='0'&&s[j]<='9')j++}o.push(['n',+s.slice(i,j)]);i=j;continue}
if(c=='"'){let j=i+1,t='';for(;;){if(s[j]=='"'){if(s[j+1]=='"'){t+='"';j+=2}else{j++;break}}else{t+=s[j];j++}}o.push(['s',t]);i=j;continue}
const r=s.slice(i),m=/^\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?/.exec(r);
if(m&&!/[A-Za-z0-9_.(]/.test(r[m[0].length]||'')){o.push(['r',m[0].replaceAll('$','')]);i+=m[0].length;continue}
if(/[A-Za-z_]/.test(c)){const w=/^[A-Za-z_][A-Za-z0-9_.]*/.exec(r);o.push(['w',w[0].toUpperCase()]);i+=w[0].length;continue}
const u=s.slice(i,i+2);if(u=='<>'||u=='<='||u=='>='){o.push(['o',u]);i+=2;continue}
o.push(['o',c]);i++}return o}
const cellOf=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
function parse(src){const ts=tokens(src);let p=0;const isO=v=>p<ts.length&&ts[p][0]=='o'&&ts[p][1]==v;
function lvl(nx,ops){let a=nx();while(p<ts.length&&ts[p][0]=='o'&&ops.includes(ts[p][1])){const o=ts[p++][1];a=['b',o,a,nx()]}return a}
function prim(){const t=ts[p++];
if(t[0]=='n'||t[0]=='s')return['l',t[1]];
if(t[0]=='r'){const[a,b]=t[1].split(':');const A=cellOf(a);if(b===undefined)return['r',A.c,A.r];const B=cellOf(b);return['g',Math.min(A.c,B.c),Math.min(A.r,B.r),Math.max(A.c,B.c),Math.max(A.r,B.r)]}
if(t[0]=='w'){if(isO('(')){p++;const args=[];if(!isO(')')){args.push(cmp());while(isO(',')){p++;args.push(cmp())}}p++;return['f',t[1],args]}if(t[1]=='TRUE')return['l',true];if(t[1]=='FALSE')return['l',false];return['m',t[1]]}
const e=cmp();p++;return e}
function un(){if(isO('-')||isO('+')){const o=ts[p++][1];return['u',o,un()]}return prim()}
function pct(){let a=un();while(isO('%')){p++;a=['%',a]}return a}
const pow=()=>lvl(pct,['^']),mul=()=>lvl(pow,['*','/']),add=()=>lvl(mul,['+','-']),cat=()=>lvl(add,['&']),cmp=()=>lvl(cat,['=','<>','<','>','<=','>=']);
return cmp()}
const NUMRE=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function toNum(v){if(typeof v=='number')return v;if(v===null)return 0;if(iE(v))return v;if(typeof v=='boolean')return v?1:0;const m=NUMRE.exec(v);if(m===null)return E(VD);return m[2]=='%'?+m[1]/100:+m[1]}
function toText(v){if(typeof v=='string')return v;if(v===null)return'';if(iE(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';if(v===0)return'0';return String(Number(v.toPrecision(15)))}
function toBool(v){if(typeof v=='boolean')return v;if(iE(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();if(u=='TRUE')return true;if(u=='FALSE')return false;return E(VD)}
const rank=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function ord(a,b){if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;else b=typeof a=='number'?0:typeof a=='string'?'':false}
const ra=rank(a),rb=rank(b);if(ra!==rb)return ra<rb?-1:1;
if(ra==1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}
const x=+a,y=+b;return x<y?-1:x>y?1:0}
const sameT=(a,b)=>a!==null&&b!==null&&!iE(a)&&!iE(b)&&rank(a)==rank(b),whole=v=>iE(v)?v:Math.trunc(v);
function dfc(y,m,d){y-=m<=2?1:0;const e=Math.floor(y/400),o=y-e*400,dy=Math.floor((153*(m+(m>2?-3:9))+2)/5)+d-1;return e*146097+o*365+Math.floor(o/4)-Math.floor(o/100)+dy-719468}
function cfd(z){z+=719468;const e=Math.floor(z/146097),de=z-e*146097,yo=Math.floor((de-Math.floor(de/1460)+Math.floor(de/36524)-Math.floor(de/146096))/365),dy=de-(365*yo+Math.floor(yo/4)-Math.floor(yo/100)),mp=Math.floor((5*dy+2)/153),d=dy-Math.floor((153*mp+2)/5)+1,m=mp+(mp<10?3:-9);return[yo+e*400+(m<=2?1:0),m,d]}
const EP=dfc(1899,12,30);
function evaluate(text){const cells=new Map(),order=[];
for(const line of text.split('\n')){if(line==='')continue;const t=line.indexOf('\t'),ref=line.slice(0,t),content=line.slice(t+1),c=ref.charCodeAt(0)-64,r=+ref.slice(1),cell={c,r,ref,f:content.startsWith('='),ast:null,v:undefined};
if(cell.f)cell.ast=parse(content.slice(1));else cell.v=content.startsWith("'")?content.slice(1):content==='TRUE'?true:content==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(content)?+content:content;
cells.set(r*32+c,cell);order.push(cell)}
const forms=order.filter(x=>x.f),deps=new Map();
for(const f of forms){const out=new Set();const walk=n=>{if(n[0]=='r'){const g=cells.get(n[2]*32+n[1]);if(g!==undefined&&g.f)out.add(g)}else if(n[0]=='g'){for(const g of forms)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])out.add(g)}else if(n[0]=='b'){walk(n[2]);walk(n[3])}else if(n[0]=='u')walk(n[2]);else if(n[0]=='%')walk(n[1]);else if(n[0]=='f')for(const a of n[2])walk(a)};walk(f.ast);deps.set(f,out)}
const circ=new Set();
for(const f of forms){const seen=new Set(),stack=[...deps.get(f)];while(stack.length>0){const x=stack.pop();if(x===f){circ.add(f);break}if(seen.has(x))continue;seen.add(x);for(const y of deps.get(x))stack.push(y)}}
function cv(c,r){const x=cells.get(r*32+c);if(x===undefined)return null;if(!x.f)return x.v;if(circ.has(x))return E(CI);if(x.v===undefined){const v=ev(x.ast);x.v=v===null?0:v===undefined?E(VD):v}return x.v}
const rect=n=>n[0]=='g'?{c1:n[1],r1:n[2],c2:n[3],r2:n[4]}:n[0]=='r'?{c1:n[1],r1:n[2],c2:n[1],r2:n[2]}:null;
function cellsOf(q){const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(cv(c,r));return o}
function nums(args){const o=[];for(const a of args){const q=rect(a);if(q!==null){for(const v of cellsOf(q)){if(iE(v))return v;if(typeof v=='number')o.push(v)}}else{const v=toNum(ev(a));if(iE(v))return v;o.push(v)}}return o}
function look(v,list,t){let f=-1;for(let k=0;k<list.length;k++){const x=list[k];if(!sameT(x,v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f}
const cnt=(a,lo,hi)=>a.length>=lo&&a.length<=hi;
function side(a,left){if(!cnt(a,1,2))return E(VD);const t=toText(ev(a[0]));if(iE(t))return t;const n=a.length===2?whole(toNum(ev(a[1]))):1;if(iE(n))return n;if(n<0)return E(VD);return left?t.slice(0,n):n===0?'':t.slice(-n)}
function part(a,k){if(!cnt(a,1,1))return E(VD);let n=toNum(ev(a[0]));if(iE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(NU);return cfd(n+EP)[k]}
const FN={
SUM:a=>{const xs=nums(a);if(iE(xs))return xs;let s=0;for(const x of xs)s+=x;return fin(s)},
AVERAGE:a=>{const xs=nums(a);if(iE(xs))return xs;if(xs.length===0)return E(D0);let s=0;for(const x of xs)s+=x;return fin(s/xs.length)},
MIN:a=>{const xs=nums(a);if(iE(xs))return xs;let m=xs.length===0?0:xs[0];for(const x of xs)if(x<m)m=x;return m},
MAX:a=>{const xs=nums(a);if(iE(xs))return xs;let m=xs.length===0?0:xs[0];for(const x of xs)if(x>m)m=x;return m},
COUNT:a=>{let n=0;for(const x of a){const q=rect(x);if(q!==null){for(const v of cellsOf(q))if(typeof v=='number')n++;continue}const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!iE(toNum(v))))n++}return n},
IF:a=>{if(!cnt(a,2,3))return E(VD);const c=toBool(ev(a[0]));if(iE(c))return c;if(c)return ev(a[1]);return a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!cnt(a,3,4))return E(VD);const v=ev(a[0]);if(iE(v))return v;if(v===null)return E(NA);const q=rect(a[1]);if(q===null)return E(VD);const col=whole(toNum(ev(a[2])));if(iE(col))return col;const ap=a.length===4?toBool(ev(a[3])):true;if(iE(ap))return ap;if(col<1)return E(VD);if(col>q.c2-q.c1+1)return E(RF);const k=look(v,cellsOf({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),ap?1:0);if(k<0)return E(NA);return cv(q.c1+col-1,q.r1+k)},
INDEX:a=>{if(!cnt(a,2,3))return E(VD);const q=rect(a[0]);if(q===null)return E(VD);let row=whole(toNum(ev(a[1])));if(iE(row))return row;let col=1;if(a.length===3){col=whole(toNum(ev(a[2])));if(iE(col))return col}else if(q.r1===q.r2&&q.c2>q.c1){col=row;row=1}if(row<1||col<1)return E(VD);if(row>q.r2-q.r1+1||col>q.c2-q.c1+1)return E(RF);return cv(q.c1+col-1,q.r1+row-1)},
MATCH:a=>{if(!cnt(a,2,3))return E(VD);const v=ev(a[0]);if(iE(v))return v;if(v===null)return E(NA);const q=rect(a[1]);if(q===null)return E(VD);let t=1;if(a.length===3){t=whole(toNum(ev(a[2])));if(iE(t))return t;t=Math.sign(t)}if(q.r1!==q.r2&&q.c1!==q.c2)return E(NA);const k=look(v,cellsOf(q),t);return k<0?E(NA):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q!==null?cellsOf(q):[ev(x)]){const t=toText(v);if(iE(t))return t;s+=t}}return s},
LEFT:a=>side(a,true),
RIGHT:a=>side(a,false),
LEN:a=>{if(!cnt(a,1,1))return E(VD);const t=toText(ev(a[0]));return iE(t)?t:t.length},
DATE:a=>{if(!cnt(a,3,3))return E(VD);const p=[];for(const x of a){const v=whole(toNum(ev(x)));if(iE(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return E(NU);const ms=y*12+(m-1),yy=Math.floor(ms/12),s=dfc(yy,ms-yy*12+1,1)+(d-1)-EP;if(s<61||s>2958465)return E(NU);return s},
YEAR:a=>part(a,0),
MONTH:a=>part(a,1),
DAY:a=>part(a,2)};
function ev(n){switch(n[0]){
case'l':return n[1];
case'r':return cv(n[1],n[2]);
case'g':return E(VD);
case'm':return E(NM);
case'u':{const v=ev(n[2]);if(n[1]=='+')return v;const x=toNum(v);return iE(x)?x:x===0?0:-x}
case'%':{const x=toNum(ev(n[1]));return iE(x)?x:x/100}
case'f':return Object.hasOwn(FN,n[1])?FN[n[1]](n[2]):E(NM);
case'b':return binary(n[1],ev(n[2]),ev(n[3]))}}
function binary(op,a,b){if(op=='&'){const s=toText(a);if(iE(s))return s;const t=toText(b);return iE(t)?t:s+t}
if(op=='='||op=='<>'||op=='<'||op=='>'||op=='<='||op=='>='){if(iE(a))return a;if(iE(b))return b;const o=ord(a,b);return op=='='?o===0:op=='<>'?o!==0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=toNum(a);if(iE(x))return x;const y=toNum(b);if(iE(y))return y;
if(op=='+')return fin(x+y);if(op=='-')return fin(x-y);if(op=='*')return fin(x*y);
if(op=='/')return y===0?E(D0):fin(x/y);
if(x===0&&y===0)return E(NU);if(x===0&&y<0)return E(D0);
const w=Math.pow(x,y);return Number.isNaN(w)?E(NU):fin(w)}
return order.filter(x=>x.f).map(x=>[x.ref,fmt(cv(x.c,x.r))])}
function fmt(v){if(iE(v))return v.e;if(typeof v=='boolean')return v?'TRUE':'FALSE';if(typeof v=='string')return JSON.stringify(v);if(v===null)return'0';return String(v===0?0:v)}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of readdirSync(I).sort()){const rows=evaluate(readFileSync(join(I,id,'workbook.txt'),'utf8'));mkdirSync(join(O,id),{recursive:true});writeFileSync(join(O,id,'values.txt'),rows.map(([r,v])=>`${r}\t${v}\n`).join(''))}
