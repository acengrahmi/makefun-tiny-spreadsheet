import fs from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',J=P.MAKEFUN_OUTPUT_DIR??'/output';
const U='#VALUE!',D='#DIV/0!',R='#REF!',N='#NUM!',A='#N/A',H='#NAME?',Y='#CIRC!';
const e=v=>typeof v=='string'&&v[0]=='#';
const t=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const TK=/"(?:[^"]|"")*"|\$?[A-Za-z]\$?[1-9]\d{0,2}(?![\w.(])|\d+(?:\.\d+)?|[A-Za-z_][\w.]*|<>|<=|>=|[&+\-*/^%()=,<>:]/g;
let T,K,D2;
function rf2(){
let u=(T[K]||'').replace(/\$/g,'');
if(!/^[A-Za-z][1-9]\d{0,2}$/.test(u)||T[K+1]=='(')return 0;
K++;
return[u.charCodeAt(0)-64,+u.slice(1)];
}
const PC={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function pr(){
let t=T[K];
if(t=='('){K++;let a=ex(0);if(T[K++]!=')')throw 0;return a}
if(t[0]=='"'){K++;return[0,t.slice(1,-1).replaceAll('""','"')]}
if(t[0]>='0'&&t[0]<='9'){K++;return[0,+t]}
let y0=K,a=rf2();
if(a){
let n2=[1,a[0],a[1]];
if(T[K]==':'){
K++;let b2=rf2();
if(b2){n2=[2,Math.min(a[0],b2[0]),Math.min(a[1],b2[1]),Math.max(a[0],b2[0]),Math.max(a[1],b2[1])];D2.push(n2);return n2}
K=y0;
}else{D2.push(n2);return n2}
}
let w=t.toUpperCase();K++;
if(T[K]=='('){
K++;let b=[];
if(T[K]!=')'){b.push(ex(0));while(T[K]==','){K++;b.push(ex(0))}}
if(T[K++]!=')')throw 0;
return[4,w,b];
}
if(w=='TRUE'||w=='FALSE')return[0,w=='TRUE'];
return[3,w];
}
function ex(m){
let a;
if(T[K]=='-'||T[K]=='+'){let s=T[K++];a=[6,s,ex(6)]}
else a=pr();
for(;;){
let o=T[K];
if(o=='%'){K++;a=[7,a];continue}
let p=PC[o];
if(p===undefined||p<m)break;
K++;
a=[5,o,a,ex(p+1)];
}
return a;
}
function S(s){T=s.match(TK)||[];K=0;return ex(0)}
let G;
function gr(f){
for(let x of f){
let o=new Set();
for(let s2 of x[5]){
if(s2[0]==1){let g2=G[s2[2]*32+s2[1]];if(g2&&g2[2])o.add(g2)}
else for(let g2 of f)if(g2[0]>=s2[1]&&g2[0]<=s2[3]&&g2[1]>=s2[2]&&g2[1]<=s2[4])o.add(g2);
}
x[5]=[...o];
}
for(let x of f){
let s2=[x],w=[...x[5]];
while(w.length){let z=w.pop();if(z===x){x[6]=1;break}if(!s2.includes(z)){s2.push(z);for(let y2 of z[5])w.push(y2)}}
}
}
function v(c,r){
let x=G[r*32+c];if(!x)return null;
if(!x[2])return x[3];if(x[6])return Y;
if(x[3]===null)x[3]=W(x[2])??0;
return x[3];
}
const n=v=>typeof v=='number'?v:v==null?0:e(v)?v:typeof v=='boolean'?+v:(m=>m==null?U:m[4]?+m[1]/100:+m[1])(/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v));
const s=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?['FALSE','TRUE'][+v]:''+ +v.toPrecision(15);
const b=v=>typeof v=='boolean'?v:e(v)?v:v==null?false:typeof v=='number'?!!v:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:U;
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(x,y)=>x==null?(typeof y=='number'?0:typeof y=='string'?'':false):x;
const o=(a,b)=>{
a=bl(a,b);b=bl(b,a);
let x=k(a),y=k(b);if(x!=y)return x<y?-1:1;
if(x==1){a=a.toLowerCase();b=b.toLowerCase()}else{a=+a;b=+b}
return a<b?-1:a>b?1:0;
};
const g=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const L=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(v(c,r));return o;};
const z=a=>{
let o=[];
for(let x of a){
let q=g(x);
if(q){for(let t of L(q)){if(e(t))return t;typeof t=='number'&&o.push(t)}}
else{let t=n(W(x));if(e(t))return t;o.push(t)}
}
return o;
};
const l=(v,q,t)=>{
let f=-1;
for(let j=0;j<q.length;j++){
let x=q[j];if(x==null||e(x)||k(x)!=k(v))continue;
let c=o(x,v);
if(t==0){if(c==0)return j}
else if(t==1?c<=0:c>=0)f=j;
else break;
}
return f;
};
const w=a=>(t=>e(t)?t:t|0)(n(W(a)));
const f=x=>Number.isFinite(x)?x:N;
const Rc=(a,f)=>{let x=z(a);return e(x)?x:f(x)};
const Z={
SUM:a=>Rc(a,x=>f(x.reduce((s,t)=>s+t,0))),
AVERAGE:a=>Rc(a,x=>x.length?f(x.reduce((s,t)=>s+t,0)/x.length):D),
MIN:a=>Rc(a,x=>x.length?Math.min(...x):0),
MAX:a=>Rc(a,x=>x.length?Math.max(...x):0),
COUNT(a){
let j=0,t;
for(let x of a){let q=g(x);if(q){for(t of L(q))j+=typeof t=='number';continue}t=W(x);j+=typeof t=='number'||typeof t=='boolean'||typeof t=='string'&&!e(n(t))}
return j;
},
IF(a){
let c=b(W(a[0]));if(e(c))return c;return c?W(a[1]):a.length==3?W(a[2]):false;
},
VLOOKUP(a){
let u=W(a[0]);if(e(u))return u;if(u==null)return A;
let q=g(a[1]);if(!q)return U;
let c=w(a[2]);if(e(c))return c;
let p=a.length==4?b(W(a[3])):true;if(e(p))return p;
if(c<1)return U;if(c>q[3]-q[1]+1)return R;
let k=l(u,L([2,q[1],q[2],q[1],q[4]]),p?1:0);
return k<0?A:v(q[1]+c-1,q[2]+k);
},
INDEX(a){
let q=g(a[0]);if(!q)return U;
let r=w(a[1]);if(e(r))return r;
let c=1;if(a.length==3){c=w(a[2]);if(e(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}
if(r<1||c<1)return U;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;
return v(q[1]+c-1,q[2]+r-1);
},
MATCH(a){
let u=W(a[0]);if(e(u))return u;if(u==null)return A;
let q=g(a[1]);if(!q)return U;
let t=1;if(a.length==3){t=w(a[2]);if(e(t))return t;t=Math.sign(t)}
if(q[2]!=q[4]&&q[1]!=q[3])return A;
let k=l(u,L(q),t);
return k<0?A:k+1;
},
CONCAT(a){
let o='';
for(let x of a){let q=g(x);for(let t of q?L(q):[W(x)]){let u=s(t);if(e(u))return u;o+=u}}
return o;
},
LEFT(a){return h(a,1)},
RIGHT(a){return h(a,0)},
LEN(a){let t=s(W(a[0]));return e(t)?t:t.length;},
DATE(a){
let[y,m,dd]=a.map(w);
for(let t of[y,m,dd])if(e(t)||t==undefined)return t??U;
if(y<1900||y>9999)return N;
let mo=y*12+m-1,yy=mo/12|0;
let s2=Date.UTC(yy,mo-yy*12,1)/864e5+dd-1+25569;
return s2<61||s2>2958465?N:s2;
},
YEAR(a){return q(a,0)},
MONTH(a){return q(a,1)},
DAY(a){return q(a,2)},
};
function h(a,left){
let t=s(W(a[0]));if(e(t))return t;
let n2=a.length==2?w(a[1]):1;if(e(n2))return n2;
if(n2<0)return U;return left?t.slice(0,n2):n2==0?'':t.slice(-n2);
}
function q(a,k){
let n2=n(W(a[0]));if(e(n2))return n2;
n2|=0;if(n2<61||n2>2958465)return N;
return +new Date((n2-25569)*864e5).toISOString().slice(0,10).split('-')[k];
}
function W(m){
switch(m[0]){
case 0:return m[1];
case 1:return v(m[1],m[2]);
case 2:return U;case 3:return H;
case 4:{let f=Z[m[1]];if(!f)return H;try{return f(m[2])}catch{return U}}
case 6:{let t=W(m[2]);if(m[1]=='+')return t;let x=n(t);return e(x)?x:-x||0}
case 7:{let x=n(W(m[1]));return e(x)?x:x/100}
case 5:{let p=m[1],a=W(m[2]),b=W(m[3]);
if(p=='&'){let x=s(a);if(e(x))return x;let y=s(b);return e(y)?y:x+y}
if(p[0]>='<'&&p[0]<='>'){if(e(a))return a;if(e(b))return b;let u=o(a,b);return p=='='?u==0:p=='<>'?u!=0:p=='<'?u<0:p=='>'?u>0:p=='<='?u<=0:u>=0}
let x=n(a);if(e(x))return x;let y=n(b);if(e(y))return y;
if(p=='/')return y==0?D:f(x/y);
if(p!='^')return f(p=='+'?x+y:p=='-'?x-y:x*y);
if(x==0)return y==0?N:y<0?D:0;
let z=x**y;return z!=z?N:f(z)}
}
}
const F=v=>e(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v==null?'0':''+v;
function V(text){
G=[];let f=[];
for(let line of text.trim().split('\n')){
let[ref,ct]=line.split('\t');
let c=ref.charCodeAt(0)-64,r=+ref.slice(1),fm=ct[0]=='=';
let cl=[c,r,fm?(D2=[],S(ct.slice(1))):0,fm?null:t(ct),ref,D2];
if(fm)f.push(cl);G[r*32+c]=cl;
}
gr(f);let o='';
for(let cl of f)o+=cl[4]+'\t'+F(v(cl[0],cl[1]))+'\n';
return o;
}
for(let id of fs.readdirSync(I)){fs.mkdirSync(J+'/'+id,{recursive:true});fs.writeFileSync(J+'/'+id+'/values.txt',V(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
