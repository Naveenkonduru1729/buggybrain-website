import { GAMES } from "./games.js";

const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const pick=a=>a[Math.floor(Math.random()*a.length)];

export function makeQuestion(gameId,difficulty="easy",level=1){
 const rank=({easy:1,medium:2,hard:3,expert:4})[difficulty]||1;
 const n=Math.max(1,rank+Math.floor((level-1)/5));
 if(["rapid-calculation","missing-number"].includes(gameId)){
  const a=Math.floor(Math.random()*(9*n))+2*n,b=Math.floor(Math.random()*(7*n))+1,op=pick(["+","−","×"]);
  const answer=op==="+"?a+b:op==="−"?a-b:a*b;
  return {prompt:a+" "+op+" "+b+" = ?",answer:String(answer),explanation:a+" "+op+" "+b+" = "+answer+". Apply the operation to the two values.",hints:["Identify the operation: "+op,op==="×"?"Think in equal groups.":"Start with the first number, then apply the second.","The result is "+answer+"." ]};
 }
 if(["number-sequence","logic-sequence"].includes(gameId)){
  const start=Math.floor(Math.random()*9)+2,step=(Math.floor(Math.random()*4)+1)*n,seq=[0,1,2,3].map(i=>start+step*i);
  return {prompt:"What comes next? "+seq.join(", ")+", …",answer:String(start+step*4),explanation:"Each term increases by "+step+". Add "+step+" to "+seq[3]+" to get "+(start+step*4)+".",hints:["Compare the difference between neighbouring numbers.","The sequence increases by a constant amount.","Add "+step+" to the last number."]};
 }
 if(gameId==="number-memory"){
  const length=clamp(4+rank+Math.floor(level/4),4,12),digits=Array.from({length},()=>Math.floor(Math.random()*10)).join("");
  return {prompt:"Memorise this number: "+digits,answer:digits,kind:"memory",explanation:"Recall the digits in exact order: "+digits+".",hints:["The sequence contains "+length+" digits.","Try grouping the digits into pairs or triples.","The first digit is "+digits[0]+" and the last is "+digits.at(-1)+"."],previewMs:Math.max(900,3500-rank*400)};
 }
 if(gameId==="sequence-recall"){
  const seq=Array.from({length:4+rank},()=>pick(["▲","●","◆","★"]));
  return {prompt:"Remember this sequence: "+seq.join(" "),answer:seq.join(""),kind:"memory",inputMode:"text",explanation:"The correct sequence was "+seq.join(" ")+".",hints:["There are "+seq.length+" symbols.","Recall the first and last symbols, then fill the middle.","The first symbol was "+seq[0]+"."],previewMs:2400};
 }
 if(gameId==="odd-one-out"){
  const sets=[{items:["Apple","Mango","Banana","Carrot"],answer:"Carrot",why:"Carrot is commonly classified as a vegetable; the others are fruits."},{items:["Square","Triangle","Circle","Blue"],answer:"Blue",why:"Blue is a colour; the others are geometric shapes."},{items:["2","3","5","9"],answer:"9",why:"9 is not prime; the other numbers are prime."}];
  const s=pick(sets);return {prompt:"Find the odd one out.",options:s.items,answer:s.answer,explanation:s.why,hints:["Look for a shared category.","Three items share a type; one does not.",s.why]};
 }
 if(["word-jumble","missing-letters"].includes(gameId)){
  const words=["PLANET","REASON","MEMORY","FOCUS","PUZZLE","LOGIC","BRIGHT","GARDEN"],word=pick(words),chars=word.split("");
  for(let i=chars.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[chars[i],chars[j]]=[chars[j],chars[i]];}
  const meaning={PLANET:"a large celestial body orbiting a star",REASON:"a cause or logical basis",MEMORY:"the ability to store and recall information",FOCUS:"concentrated attention",PUZZLE:"a problem designed to test ingenuity",LOGIC:"valid reasoning",BRIGHT:"giving out or reflecting much light",GARDEN:"a cultivated area for plants"};
  return {prompt:"Unscramble the letters: "+chars.join(""),answer:word,explanation:word+" is the correct arrangement. It means "+meaning[word]+".",hints:["The word has "+word.length+" letters.","Look for a familiar beginning or ending.","The word starts with "+word[0]+"." ]};
 }
 if(gameId==="number-hunt"){
  const target=String(Math.floor(Math.random()*9)+1),cells=Array.from({length:16},()=>String(Math.floor(Math.random()*9)+1)),at=Math.floor(Math.random()*cells.length);cells[at]=target;
  return {prompt:"Find the number "+target+" in the grid.",options:cells,answer:String(at),kind:"grid",explanation:"The target "+target+" is in position "+(at+1)+" (left to right, top to bottom).",hints:["Scan each row from left to right.","Check the third and fourth rows carefully.","Look at cell "+(at+1)+"." ]};
 }
 if(gameId==="reaction-tap")return {prompt:"Wait for the green signal, then tap the button.",answer:"tap",kind:"reaction",explanation:"Tap only after the signal changes to green.",hints:["Do not tap while the screen is waiting.","Watch for the green signal.","Tap immediately when green appears."]};
 if(gameId==="card-memory"){
  const pairs=Array.from({length:4},(_,i)=>String.fromCharCode(65+i));const cards=[...pairs,...pairs].sort(()=>Math.random()-.5);
  return {prompt:"Find matching pairs. Each symbol appears twice.",answer:cards.join(""),options:cards,kind:"cards",explanation:"Each pair contains two identical symbols.",hints:["Turn over two cards at a time.","Remember the positions of symbols you have already seen.","Every symbol appears exactly twice."]};
 }
 return makeQuestion("rapid-calculation",difficulty,level);
}

export class GameEngine{
 constructor({gameId,difficulty="easy",timeLimit=60,adaptive=false}={}){
  if(!GAMES.some(g=>g.id===gameId))throw new Error("Unknown game");
  this.gameId=gameId;this.difficulty=difficulty;this.timeLimit=timeLimit;this.adaptive=adaptive;
  this.level=1;this.score=0;this.streak=0;this.bestStreak=0;this.correct=0;this.total=0;this.recent=[];this.current=null;
 }
 next(){this.current=makeQuestion(this.gameId,this.difficulty,this.level);return this.current;}
 submit(value,responseMs=0){
  if(!this.current)throw new Error("Start a question first");
  const q=this.current,correct=String(value).trim().toLowerCase()===String(q.answer).trim().toLowerCase();
  this.total++;this.recent.push(correct?1:0);if(this.recent.length>8)this.recent.shift();
  if(correct){this.correct++;this.streak++;this.bestStreak=Math.max(this.streak,this.bestStreak);const bonus=responseMs>0?Math.floor(clamp((7000-responseMs)/1000,0,5)*2):0;this.score+=10+bonus+Math.min(this.streak,10);}else this.streak=0;
  if(this.adaptive&&this.total%5===0&&this.recent.length>=5){const accuracy=this.recent.reduce((a,b)=>a+b,0)/this.recent.length;if(accuracy>=.8)this.level++;else if(accuracy<.4)this.level=Math.max(1,this.level-1);}
  else if(correct&&this.streak>0&&this.streak%10===0)this.level++;
  this.current=null;return {correct,score:this.score,streak:this.streak,level:this.level,explanation:q.explanation,answer:q.answer};
 }
 get accuracy(){return this.total?Math.round(this.correct/this.total*100):0;}
}
