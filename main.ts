import*as F from'node:fs';
const E=c=>({e:c}),iE=v=>v?.e!=null,VD='#VALUE!',NU='#NUM!',NA='#N/A',NM='#NAME?',RF='#REF!',D0='#DIV/0!',CI='#CIRC!',fin=x=>Number.isFinite(x)?x:E(NU),isN=v=>typeof v=='number',isS=v=>typeof v=='string',isB=v=>typeof v=='boolean';
function P(s){let i=0;const sp=()=>{while(s[i]<=' ')i++};
function lvl(nx,re){let a=nx();for(;;){sp();const m=re.exec(s.slice(i));if(!m)return a;i+=m[0].length;a=['b',m[0],a,nx()]}}
function prim(){const c=s[i],r=s.slice(i);
if(/\d/.test(c)){const m=/^\d+(\.\d+)?/.exec(r);i+=m[0].length;return['l',+m[0]]}
if(c=='"'){const m=/^"((?:[^"]|"")*)"/.exec(r);i+=m[0].length;return['l',m[1].replaceAll('""','"')]}
if(c=='('){i++;const e=cmp();i++;return e}
const w0=/^[A-Za-z0-9_.$:]+/.exec(r)[0];i+=w0.length;
const rm=/^\$?([A-Z])\$?([1-9]\d{0,2})(?::\$?([A-Z])\$?([1-9]\d{0,2}))?$/.exec(w0);if(rm&&s[i]!='('){let A=[rm[1].charCodeAt(0)-64,+rm[2]];if(!rm[3])return['r',...A];let B=[rm[3].charCodeAt(0)-64,+rm[4]];if(A[0]>B[0])[A[0],B[0]]=[B[0],A[0]];if(A[1]>B[1])[A[1],B[1]]=[B[1],A[1]];return['g',A[0],A[1],B[0],B[1]]}
const name=w0.toUpperCase();sp();
if(s[i]=='('){i++;const args=[];sp();if(s[i]!=')'){args.push(cmp());for(;;){sp();if(s[i]!=',')break;i++;args.push(cmp())}}sp();i++;return['f',name,args]}
return name=='TRUE'?['l',true]:name=='FALSE'?['l',false]:['m',name]}
function un(){sp();if('+-'.includes(s[i])){const o=s[i++];return['u',o,un()]}let a=prim();for(;;){sp();if(s[i]=='%'){i++;a=['%',a]}else return a}}
const cmp=()=>lvl(()=>lvl(()=>lvl(()=>lvl(()=>lvl(un,/^\^/),/^[*/]/),/^[+-]/),/^&/),/^(?:<>|<=|>=|=|<|>)/);
return cmp()}
const NUMRE=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function N(v){if(isN(v))return v;if(v===null)return 0;if(iE(v))return v;if(isB(v))return v?1:0;const m=NUMRE.exec(v);return m===null?E(VD):m[2]=='%'?+m[1]/100:+m[1]}
const T=v=>isS(v)?v:v===null?'':iE(v)?v:isB(v)?v?'TRUE':'FALSE':v===0?'0':''+Number(v.toPrecision(15));
const L=v=>isB(v)||iE(v)?v:v===null?false:isN(v)?v!==0:v.toUpperCase()=='TRUE'?true:v.toUpperCase()=='FALSE'?false:E(VD);
const ty=v=>isN(v)?0:isS(v)?1:2;
function ord(a,b){if(a===null)a=b===null?0:isN(b)?0:isS(b)?'':false;if(b===null)b=isN(a)?0:isS(a)?'':false;
const ra=ty(a),rb=ty(b);if(ra!==rb)return ra<rb?-1:1;
if(ra==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}
return +a<+b?-1:+a>+b?1:0}
function W(text){const cells=new Map();
for(const line of text.split('\n')){if(!line)continue;const[ref,content]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),cell={c,r,ref,f:content[0]=='='};
if(cell.f)cell.ast=P(content.slice(1));else cell.v=content[0]=="'"?content.slice(1):content==='TRUE'?true:content==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(content)?+content:content;
cells.set(r*32+c,cell)}
function cv(c,r){const x=cells.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.v!==undefined)return x.v;if(x.z)return E(CI);if(x.b)return E(CI);x.b=1;const v=ev(x.ast);x.v=v===null?0:v;return x.v}
const R=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
function C(q){const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o}
function K(v,list,t){let f=-1;for(let k=0;k<list.length;k++){const x=list[k];if(x===null||iE(x)||ty(x)!==ty(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k;continue}if(t===1?o<=0:o>=0)f=k;else break}return f}
const wi=x=>{const v=N(ev(x));return iE(v)?v:Math.trunc(v)};
const lk=a=>{const v=ev(a[0]),q=R(a[1]);return iE(v)?v:v===null?E(NA):!q?E(VD):[v,q]};
const S=(a,left)=>{const t=T(ev(a[0]));if(iE(t))return t;const n=a.length===2?wi(a[1]):1;return iE(n)?n:n<0?E(VD):left?t.slice(0,n):t.slice(-n||t.length)};
const Q=(a,k)=>{let n=N(ev(a[0]));if(iE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(NU);const d=new Date((n-25569)*864e5).toISOString();return[+d.slice(0,4),+d.slice(5,7),+d.slice(8,10)][k]};
const agg=(a,g)=>{const o=[];for(const x of a){const q=R(x);if(q){for(const v of C(q)){if(iE(v))return v;if(isN(v))o.push(v)}}else{const v=N(ev(x));if(iE(v))return v;o.push(v)}}return g(o)},mm=(a,f)=>agg(a,xs=>xs.length===0?0:f(...xs));
const FN={
SUM:[0,99,a=>agg(a,xs=>fin(xs.reduce((s,x)=>s+x,0)))],AVERAGE:[0,99,a=>agg(a,xs=>xs.length===0?E(D0):fin(xs.reduce((s,x)=>s+x,0)/xs.length))],MIN:[0,99,a=>mm(a,Math.min)],MAX:[0,99,a=>mm(a,Math.max)],
COUNT:[0,99,a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of C(q))if(isN(v))n++;continue}const v=ev(x);if(isN(v))n++;else if(v!==null&&!iE(N(v)))n++}return n}],
IF:[2,3,a=>{const c=L(ev(a[0]));return iE(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false}],
VLOOKUP:[3,4,a=>{const r=lk(a);if(iE(r))return r;const[v,q]=r,col=wi(a[2]);if(iE(col))return col;const ap=a.length===4?L(ev(a[3])):true;if(iE(ap))return ap;if(col<1)return E(VD);if(col>q[2]-q[0]+1)return E(RF);const k=K(v,C([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?E(NA):cv(q[0]+col-1,q[1]+k)}],
INDEX:[2,3,a=>{const q=R(a[0]);if(!q)return E(VD);let row=wi(a[1]);if(iE(row))return row;let col=1;if(a.length===3){col=wi(a[2]);if(iE(col))return col}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}return row<1||col<1?E(VD):row>q[3]-q[1]+1||col>q[2]-q[0]+1?E(RF):cv(q[0]+col-1,q[1]+row-1)}],
MATCH:[2,3,a=>{const r=lk(a);if(iE(r))return r;const[v,q]=r;let t=1;if(a.length===3){t=wi(a[2]);if(iE(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return E(NA);const k=K(v,C(q),t);return k<0?E(NA):k+1}],
CONCAT:[0,99,a=>{let s='';for(const x of a){const q=R(x);for(const v of q?C(q):[ev(x)]){const t=T(v);if(iE(t))return t;s+=t}}return s}],
LEFT:[1,2,a=>S(a,1)],RIGHT:[1,2,a=>S(a,0)],LEN:[1,1,a=>{const t=T(ev(a[0]));return iE(t)?t:t.length}],
DATE:[3,3,a=>{const p=a.map(wi),bad=p.find(iE);if(bad)return bad;const[y,m,d]=p;if(y<1900||y>9999)return E(NU);const s=(Date.UTC(y,m-1,d)+2209161600000)/864e5;return s<61||s>2958465?E(NU):s}],
YEAR:[1,1,a=>Q(a,0)],MONTH:[1,1,a=>Q(a,1)],DAY:[1,1,a=>Q(a,2)]};
function ev(n){switch(n[0]){
case'l':return n[1];case'r':return cv(n[1],n[2]);case'g':return E(VD);case'm':return E(NM);
case'u':{if(n[1]=='+')return ev(n[2]);const x=N(ev(n[2]));return iE(x)?x:x===0?0:-x}
case'%':{const x=N(ev(n[1]));return iE(x)?x:x/100}
case'f':{const d=FN[n[1]],a=n[2];return d===undefined?E(NM):a.length<d[0]|a.length>d[1]?E(VD):d[2](a)}
case'b':{const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op=='&'){const s=T(a);if(iE(s))return s;const t=T(b);return iE(t)?t:s+t}
if('=<>'.includes(op[0])){if(iE(a))return a;if(iE(b))return b;const o=ord(a,b);return[o===0,o!==0,o<0,o>0,o<=0,o>=0][['=','<>','<','>','<=','>='].indexOf(op)]}
const x=N(a);if(iE(x))return x;const y=N(b);if(iE(y))return y;
if(op=='/')return y===0?E(D0):fin(x/y);
if(op=='^'){const w=Math.pow(x,y);return x===0&&y===0||Number.isNaN(w)?E(NU):x===0&&y<0?E(D0):fin(w)}
return fin(op=='+'?x+y:op=='-'?x-y:x*y)}}}
const fc=[...cells.values()].filter(x=>x.f),dp=new Map();
for(const x of fc){const s=[],wk=n=>{if(Array.isArray(n)){const q=R(n);if(q)for(const y of fc)y.c>=q[0]&&y.r>=q[1]&&y.c<=q[2]&&y.r<=q[3]&&s.push(y);else n.forEach(wk)}};wk(x.ast);dp.set(x,s)}
for(const x of fc){const sn=new Set(),st=[...dp.get(x)];while(st.length){const y=st.pop();if(y==x){x.z=1;break}if(!sn.has(y)){sn.add(y);st.push(...dp.get(y))}}}
return[...cells.values()].filter(x=>x.f).map(x=>[x.ref,fmt(cv(x.c,x.r))])}
const fmt=v=>iE(v)?v.e:isB(v)?v?'TRUE':'FALSE':isS(v)?JSON.stringify(v):v===null?'0':''+v;
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of F.readdirSync(I)){F.mkdirSync(O+'/'+id,{recursive:true});F.writeFileSync(O+'/'+id+'/values.txt',W(F.readFileSync(I+'/'+id+'/workbook.txt','utf8')).map(([r,v])=>`${r}\t${v}\n`).join(''))}
