const test=require('node:test');
const assert=require('node:assert/strict');
const {words}=require('../curriculum-ela.js');
// Minimum reviewed pool sizes; expansion must not require changing this test.
const minimum=[196,180,131,122,111,121];
for(let grade=0;grade<6;grade++)test('ELA grade '+grade+' vocabulary sampling',()=>{const all=words(grade,10000);assert.ok(all.length>=minimum[grade]);assert.ok(all.every(w=>/^[a-z]+$/.test(w)));assert.equal(new Set(all).size,all.length);for(let i=0;i<100;i++){const sample=words(grade,12);assert.equal(sample.length,12);assert.equal(new Set(sample).size,12);assert.ok(sample.every(w=>all.includes(w)&&/^[a-z]+$/.test(w)));}});
test('ELA rejects invalid grades',()=>{for(const grade of [-1,6,1.5,NaN,'2'])assert.throws(()=>words(grade,10),RangeError);});
