const assert = require('node:assert/strict');
const {math,kinds}=require('../curriculum-math.js');
let seed=12345;
const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(let grade=0;grade<=5;grade++){
 for(const kind of kinds){
  for(let run=0;run<30;run++){
   const {items}=math(grade,kind,48,random);
   assert.equal(items.length,48);
   for(const {q,a} of items){
    assert.ok(q&&a&&!/NaN|undefined|Infinity/.test(a));
    if(kind==='Arithmetic'){
     const [,x,op,y]=q.match(/^(\d+) ([+−×÷]) (\d+) =/);
     const u=+x,v=+y;
     assert.equal(+a,({'+':u+v,'−':u-v,'×':u*v,'÷':u/v})[op]);
     assert.ok(Number.isInteger(+a)&&+a>=0);
     if(grade<3){assert.ok(['+','−'].includes(op));assert.ok(+a<=[5,10,100][grade]);}
    }
    if(kind==='Fractions'&&grade>=3){
     const [,x,d,y,e]=q.match(/^(\d+)\/(\d+) \+ (\d+)\/(\d+)/);
     const [p,t=1]=a.split('/').map(Number);
     assert.equal(p*(+d)*(+e),t*((+x)*(+e)+(+y)*(+d)));
     const gcd=(u,v)=>v?gcd(v,u%v):u;
     assert.equal(gcd(p,t),1);
    }
   }
  }
 }
}
assert.throws(()=>math(-1,'Arithmetic',1));
assert.throws(()=>math(5,'Arithmetic',49));
console.log('51,840 generated items checked; arithmetic and fraction answers independently verified.');
