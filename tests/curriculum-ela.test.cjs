const test=require('node:test');
const assert=require('node:assert/strict');
const {words}=require('../curriculum-ela.js');
const expected=[80,71,61,57,51,55];
for(let grade=0;grade<6;grade++)test('ELA grade '+grade+' vocabulary sampling',()=>{const all=words(grade,10000);assert.equal(all.length,expected[grade]);assert.equal(new Set(all).size,all.length);for(let i=0;i<100;i++){const sample=words(grade,12);assert.equal(sample.length,12);assert.equal(new Set(sample).size,12);assert.ok(sample.every(w=>all.includes(w)&&/^[a-z]+$/.test(w)));}});
test('ELA rejects invalid grades',()=>{for(const grade of [-1,6,1.5,NaN,'2'])assert.throws(()=>words(grade,10),RangeError);});
