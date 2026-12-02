const test=require('node:test');
const assert=require('node:assert/strict');
const engines=require('../engine.js');
test('crossword clue answers are recoverable from printed key, with valid crossings',()=>{
 for(let i=0;i<200;i++){
  const {items,cells,placed}=engines.Crossword({});
  const [sheet]=items;
  assert.match(sheet.q,/Across\n\d+\./);
  assert.match(sheet.q,/Down\n\d+\./);
  const answerGrid=sheet.a.split('\n').slice(0,cells.length).map(row=>row.trim().split(/\s+/));
  assert.equal(answerGrid.length,cells.length);
  for(const entry of placed){
   assert.ok(entry.clue.length>4);
   assert.ok(sheet.q.includes(entry.number+'. '+entry.clue));
   for(let j=0;j<entry.word.length;j++){
    const y=entry.row+j*entry.dr,x=entry.col+j*entry.dc;
    assert.equal(cells[y][x],entry.word[j]);
    assert.equal(answerGrid[y][x],entry.word[j]);
    assert.ok(sheet.a.includes(entry.number+' '+(entry.dc?'Across':'Down')+': '+entry.word));
   }
  }
  const coords=p=>Array.from(p.word,(_,j)=>(p.row+j*p.dr)+','+(p.col+j*p.dc));
  const reached=new Set([0]);
  for(let pass=0;pass<placed.length;pass++) for(let j=0;j<placed.length;j++) if([...reached].some(k=>placed[k].dr!==placed[j].dr && coords(placed[k]).some(c=>coords(placed[j]).includes(c)))) reached.add(j);
  assert.equal(reached.size,placed.length);
 }
});
test('all generators reject undefined and NaN output across supported settings',()=>{
 const words=['apple','garden','river','school','friend'];
 for(const [kind,engine] of Object.entries(engines)){
  for(const n of [6,12,24])for(const max of [10,12,50]){
   const result=engine({n,max,op:'÷',words});
   for(const {q,a} of result.items){
    assert.ok(q.length&&a.length,kind);
    assert.ok(!/undefined|NaN|Infinity/.test(q+' '+a),kind);
   }
  }
 }
});
