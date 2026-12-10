import test from "node:test";
import assert from "node:assert/strict";
import { GAMES } from "../assets/js/games.js";
import { GameEngine, makeQuestion } from "../assets/js/engine.js";

test("catalog has at least twelve unique modes",()=>{assert.ok(GAMES.length>=12);assert.equal(new Set(GAMES.map(g=>g.id)).size,GAMES.length);});
test("unknown game is rejected",()=>assert.throws(()=>new GameEngine({gameId:"fake"})));
test("correct answers grow score and streak",()=>{const e=new GameEngine({gameId:"rapid-calculation"});const q=e.next();const result=e.submit(q.answer,500);assert.equal(result.correct,true);assert.ok(result.score>0);assert.equal(result.streak,1);});
test("incorrect answer resets streak",()=>{const e=new GameEngine({gameId:"rapid-calculation"});e.next();e.submit("not-it",1000);assert.equal(e.streak,0);});
test("each listed game generates prompt, solution, hints",()=>{for(const g of GAMES){const q=makeQuestion(g.id);assert.ok(q.prompt);assert.ok(q.answer!==undefined);assert.ok(q.explanation);assert.ok(Array.isArray(q.hints));assert.equal(q.hints.length,3);}});
test("legacy Supabase game ids are supported",()=>{for(const id of ["math","memory","numbers","pattern","reaction","words"]){const q=makeQuestion(id);assert.ok(q.prompt);assert.ok(q.explanation);}});
test("score is unbounded",()=>{const e=new GameEngine({gameId:"rapid-calculation"});for(let i=0;i<200;i++){const q=e.next();e.submit(q.answer,500);}assert.ok(e.score>1000);});
test("difficulty can adapt gradually",()=>{const e=new GameEngine({gameId:"rapid-calculation",adaptive:true});for(let i=0;i<10;i++){const q=e.next();e.submit(q.answer,1500);}assert.ok(e.level>=1);});
test("missing number, missing letters, logic and pattern have dedicated mechanics",()=>{for(const id of ["missing-number","missing-letters","logic-sequence","pattern-recognition"]){const q=makeQuestion(id);assert.ok(q.prompt);assert.ok(q.explanation);assert.notEqual(q.kind,"memory");}assert.ok(makeQuestion("missing-number").prompt.includes("?"));assert.ok(makeQuestion("missing-letters").prompt.includes("_"));});
test("card memory validates a matching pair of positions",()=>{const e=new GameEngine({gameId:"card-memory"});const q=e.next();const i=q.options.findIndex((v,n)=>q.options.indexOf(v)!==n),j=q.options.indexOf(q.options[i]);assert.equal(e.submit(i+","+j,1200).correct,true);});
test("reaction tap accepts the signal action",()=>{const e=new GameEngine({gameId:"reaction-tap"});e.next();assert.equal(e.submit("tap",900).correct,true);});
test("number hunt has a unique correct answer",()=>{for(let i=0;i<30;i++){const q=makeQuestion("number-hunt");const count=q.options.filter(x=>x===q.options[Number(q.answer)]).length;assert.equal(count,1);}});
