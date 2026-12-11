import test from "node:test";
import assert from "node:assert/strict";
import { GAMES } from "../assets/js/games.js";
import { GameEngine, makeQuestion } from "../assets/js/engine.js";

test("catalog has unique modes and a separate Mission Letter game",()=>{assert.ok(GAMES.length>=13);assert.equal(new Set(GAMES.map(g=>g.id)).size,GAMES.length);assert.ok(GAMES.some(g=>g.id==="mission-letter"));assert.ok(GAMES.some(g=>g.id==="word-jumble"));});
test("unknown game is rejected",()=>assert.throws(()=>new GameEngine({gameId:"fake"})));
test("correct answers grow score and streak",()=>{const e=new GameEngine({gameId:"rapid-calculation"});const q=e.next();const result=e.submit(q.answer,500);assert.equal(result.correct,true);assert.equal(result.advance,true);assert.ok(result.score>0);assert.equal(result.streak,1);});
test("wrong answers keep ordinary question active for retry and deduct one life",()=>{const e=new GameEngine({gameId:"rapid-calculation"});const q=e.next();const result=e.submit("not-it",1000);assert.equal(result.correct,false);assert.equal(result.advance,false);assert.equal(e.current,q);assert.equal(e.lives,2);assert.equal(e.submit(q.answer,900).correct,true);});
test("odd one out advances after both correct and incorrect answers",()=>{for(const answer of [true,false]){const e=new GameEngine({gameId:"odd-one-out"});const q=e.next();const result=e.submit(answer?q.answer:"definitely-wrong");assert.equal(result.advance,true);assert.equal(e.current,null);}});
test("each catalog game generates a prompt, solution and three hints",()=>{for(const g of GAMES){const q=makeQuestion(g.id);assert.ok(q.prompt,g.id);assert.ok(q.answer!==undefined,g.id);assert.ok(q.explanation,g.id);assert.equal(q.hints.length,3,g.id);}});
test("legacy game ids remain supported",()=>{for(const id of ["math","memory","numbers","pattern","reaction","words"]){const q=makeQuestion(id);assert.ok(q.prompt);assert.ok(q.explanation);}});
test("score remains unbounded",()=>{const e=new GameEngine({gameId:"rapid-calculation"});for(let i=0;i<200;i++){const q=e.next();e.submit(q.answer,500);}assert.ok(e.score>1000);});
test("adaptive difficulty gradually raises the level for strong performance",()=>{const e=new GameEngine({gameId:"rapid-calculation",adaptive:true});for(let i=0;i<20;i++){const q=e.next();e.submit(q.answer,1500);}assert.ok(e.level>1);});
test("missing number produces valid equations with missing values in varied positions",()=>{const positions=new Set();for(let i=0;i<200;i++){const q=makeQuestion("missing-number","medium");const m=q.prompt.match(/^(\?|\d+) ([+−×÷]) (\?|\d+) = (\?|\d+)$/);assert.ok(m,q.prompt);const [left,op,right,out]=m.slice(1);const value=x=>x==="?"?null:Number(x);const a=value(left),b=value(right),c=value(out),ans=Number(q.answer);positions.add(left==="?"?"left":right==="?"?"right":"result");const aa=a??ans,bb=b??ans,cc=c??ans;const calc=op==="+"?aa+bb:op==="−"?aa-bb:op==="×"?aa*bb:aa/bb;assert.equal(calc,cc,q.prompt);assert.ok(Number.isInteger(ans));}assert.ok(positions.size>=2);});
test("number memory creates fresh numeric previews across twenty consecutive questions",()=>{const e=new GameEngine({gameId:"number-memory"});const seen=new Set();for(let i=0;i<20;i++){const q=e.next();assert.equal(q.kind,"memory");assert.ok(q.previewMs>0);assert.ok(q.answerPrompt);assert.match(q.answer,/^\d+$/);seen.add(q.answer);e.submit(q.answer);}assert.ok(seen.size>10);});
test("sequence recall uses symbol sequences with difficulty-scaled lengths",()=>{const lengths=["easy","medium","hard","expert"].map(d=>makeQuestion("sequence-recall",d).sequence.length);assert.deepEqual(lengths,[3,4,5,7]);const q=makeQuestion("sequence-recall");assert.equal(q.sequence.join(""),q.answer);assert.ok(q.options.length>=6);});
test("card memory creates randomized complete matching pairs",()=>{for(const difficulty of ["easy","medium","hard","expert"]){const q=makeQuestion("card-memory",difficulty);assert.equal(q.options.length,q.pairCount*2);for(const symbol of new Set(q.options))assert.equal(q.options.filter(x=>x===symbol).length,2);}});
test("odd one out library contains varied categories and one correct option",()=>{const seen=new Set();for(let i=0;i<300;i++){const q=makeQuestion("odd-one-out","expert");assert.equal(q.options.length,4);assert.ok(q.options.includes(q.answer));seen.add(q.prompt.split(" · ")[1]);}assert.ok(seen.size>=8);});
test("Mission Letter and Missing Letters are separate letter-completion games",()=>{for(const id of ["mission-letter","missing-letters"]){for(let i=0;i<20;i++){const q=makeQuestion(id);assert.ok(q.prompt);assert.ok(q.answer);assert.notEqual(q.prompt.startsWith("Unscramble"),true);}}});
test("reaction tap accepts the signal action and early tap does not",()=>{const e=new GameEngine({gameId:"reaction-tap"});e.next();const early=e.submit("early",100);assert.equal(early.correct,false);assert.equal(early.advance,false);assert.ok(e.current);const success=e.submit("tap",245);assert.equal(success.correct,true);});
test("question engine avoids recent repeats when the generator has alternatives",()=>{const e=new GameEngine({gameId:"odd-one-out",difficulty:"expert"});const recent=new Set();for(let i=0;i<8;i++){const q=e.next(),key=q.prompt+"|"+q.options.slice().sort().join("|");assert.equal(recent.has(key),false);recent.add(key);e.submit(q.answer);}});
test("number hunt has one unique correct cell",()=>{for(let i=0;i<30;i++){const q=makeQuestion("number-hunt");const count=q.options.filter(x=>x===q.options[Number(q.answer)]).length;assert.equal(count,1);}});


import { SEQUENCE_RECALL_LIBRARY, createSequenceRecallChallenge } from "../assets/js/engine.js";

test("Sequence Recall library contains at least 500 unique challenges across all ten categories",()=>{
 assert.ok(SEQUENCE_RECALL_LIBRARY.length>=500);
 assert.equal(new Set(SEQUENCE_RECALL_LIBRARY.map(q=>q.questionId)).size,SEQUENCE_RECALL_LIBRARY.length);
 const categories=new Set(SEQUENCE_RECALL_LIBRARY.map(q=>q.category));
 assert.equal(categories.size,10);
 const signatures=SEQUENCE_RECALL_LIBRARY.map(q=>q.category+"|"+q.sequence.join("|"));
 assert.equal(new Set(signatures).size,signatures.length);
 for(const q of SEQUENCE_RECALL_LIBRARY){
  assert.ok(q.sequenceLength>=3&&q.sequenceLength<=7,q.questionId);
  assert.deepEqual(q.correctRecallOrder,q.sequence);
  assert.equal(q.validationData.expected,q.sequence.join(""));
  assert.ok(q.displayDurationMs>0);
 }
});

test("Sequence Recall covers every requested sequence category",()=>{
 assert.deepEqual([...new Set(SEQUENCE_RECALL_LIBRARY.map(q=>q.category))].sort(),["alphabet","alternating","colour","complex-logical","increasing-decreasing","mixed","numerical","pattern","shape","symbol"].sort());
});

test("Sequence Recall runs 150 consecutive rounds without repeating a question or sequence",()=>{
 const engine=new GameEngine({gameId:"sequence-recall",difficulty:"medium"});
 const ids=new Set(),signatures=new Set();
 for(let i=0;i<150;i++){
  const q=engine.next(),signature=q.category+"|"+q.sequence.join("|");
  assert.equal(ids.has(q.questionId),false,"duplicate id at round "+i);
  assert.equal(signatures.has(signature),false,"duplicate sequence at round "+i);
  assert.equal(q.kind,"sequence");
  assert.equal(q.options.every(token=>typeof token==="string"),true);
  ids.add(q.questionId);signatures.add(signature);
  const result=engine.submit(q.sequence.join("|"),1000);
  assert.equal(result.correct,true);
  assert.equal(result.advance,true);
 }
 assert.equal(engine.total,150);
 assert.equal(engine.correct,150);
});

test("Sequence Recall answer validation requires the exact original order",()=>{
 const engine=new GameEngine({gameId:"sequence-recall"});
 const q=engine.next(),wrong=[...q.sequence].reverse();
 if(wrong.join("")===q.answer)wrong.reverse();
 const failed=engine.submit(wrong.join("|"),1000);
 assert.equal(failed.correct,false);
 assert.equal(failed.advance,false);
 assert.equal(engine.lives,2);
 assert.equal(engine.current,q);
 assert.equal(engine.submit(q.sequence.join("|"),1000).correct,true);
});

test("Sequence Recall difficulty controls length and display duration",()=>{
 const values=["easy","medium","hard","expert"].map(d=>createSequenceRecallChallenge(100+d.length,d,1));
 for(let i=1;i<values.length;i++){
  assert.ok(values[i].sequenceLength>=values[i-1].sequenceLength);
  assert.ok(values[i].displayDurationMs<values[i-1].displayDurationMs);
 }
 const progressed=createSequenceRecallChallenge(22,"easy",10);
 const baseline=createSequenceRecallChallenge(22,"easy",1);
 assert.ok(progressed.sequenceLength>baseline.sequenceLength);
 assert.ok(progressed.displayDurationMs<baseline.displayDurationMs);
});

test("Sequence Recall dynamic generation continues after the 500-question library is exhausted",()=>{
 const engine=new GameEngine({gameId:"sequence-recall",difficulty:"easy"});
 for(let i=0;i<140;i++){const q=engine.next();engine.submit(q.sequence.join("|"));}
 assert.ok([...engine.seenSequenceIds].some(id=>id.startsWith("sequence-05")));
 assert.equal(engine.seenSequenceIds.size,140);
});


test("Sequence Recall completes 100 unique rounds at every manual difficulty",()=>{
 for(const difficulty of ["easy","medium","hard","expert"]){
  const engine=new GameEngine({gameId:"sequence-recall",difficulty}),seen=new Set();
  for(let round=0;round<100;round++){
   const q=engine.next(),signature=q.category+"|"+q.sequence.join("|");
   assert.equal(seen.has(signature),false,difficulty+" repeated at round "+round);
   seen.add(signature);
   assert.equal(engine.submit(q.sequence.join("|"),900).correct,true);
  }
  assert.equal(engine.total,100);
  assert.equal(engine.correct,100);
 }
});


test("Sequence Recall integrates with adaptive difficulty progression",()=>{
 const engine=new GameEngine({gameId:"sequence-recall",difficulty:"easy",adaptive:true});
 for(let i=0;i<20;i++){const q=engine.next();engine.submit(q.sequence.join("|"),800);}
 assert.ok(engine.level>1);
 const next=engine.next();
 assert.ok(next.sequenceLength>=4);
 assert.ok(next.displayDurationMs<4200);
});

import { LOGICAL_SEQUENCE_LIBRARY, PATTERN_RECOGNITION_LIBRARY, ODD_ONE_OUT_LIBRARY } from "../assets/js/challenge-libraries.js";
test("logical sequence library contains 500 distinct question structures",()=>{assert.equal(LOGICAL_SEQUENCE_LIBRARY.length,500);assert.equal(new Set(LOGICAL_SEQUENCE_LIBRARY.map(q=>q.prompt)).size,500);for(const q of LOGICAL_SEQUENCE_LIBRARY){assert.ok(q.answer!==undefined);assert.ok(q.explanation);}});
test("pattern recognition library contains 500 unique prompts and four distinct options",()=>{assert.equal(PATTERN_RECOGNITION_LIBRARY.length,500);assert.equal(new Set(PATTERN_RECOGNITION_LIBRARY.map(q=>q.prompt)).size,500);for(const q of PATTERN_RECOGNITION_LIBRARY){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(q.options.includes(q.answer));}});
test("odd one out library contains 500 unique prompts and one answer among four options",()=>{assert.equal(ODD_ONE_OUT_LIBRARY.length,500);assert.equal(new Set(ODD_ONE_OUT_LIBRARY.map(q=>q.prompt)).size,500);for(const q of ODD_ONE_OUT_LIBRARY){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(q.options.includes(q.answer));}});
test("Missing Letters always returns four unique choices across 100 rounds per difficulty",()=>{for(const difficulty of ["easy","medium","hard","expert"]){for(let i=0;i<100;i++){const q=makeQuestion("missing-letters",difficulty);assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(q.options.includes(q.answer));}}});
test("logical sequence, pattern and odd one out rotate through diverse unseen challenges",()=>{for(const [id,library] of [["logic-sequence",LOGICAL_SEQUENCE_LIBRARY],["pattern-recognition",PATTERN_RECOGNITION_LIBRARY],["odd-one-out",ODD_ONE_OUT_LIBRARY]]){const engine=new GameEngine({gameId:id});const seen=new Set();for(let i=0;i<100;i++){const q=engine.next();assert.ok(!seen.has(q.prompt));seen.add(q.prompt);engine.submit(q.answer);}}});
