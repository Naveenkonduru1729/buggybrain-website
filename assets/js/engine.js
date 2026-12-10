import { GAMES } from "./games.js";

const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;};
const WORDS=[
 ["PLANET","a large celestial body orbiting a star"],
 ["REASON","a cause or logical basis"],
 ["MEMORY","the ability to store and recall information"],
 ["FOCUS","concentrated attention"],
 ["PUZZLE","a problem designed to test ingenuity"],
 ["LOGIC","valid reasoning"],
 ["BRIGHT","giving out or reflecting much light"],
 ["GARDEN","a cultivated area for plants"]
];

export function makeQuestion(gameId,difficulty="easy",level=1){
 const rank=({easy:1,medium:2,hard:3,expert:4})[difficulty]||1;
 const scale=Math.max(1,rank+Math.floor((level-1)/5));
 if(gameId==="rapid-calculation"||gameId==="math"){
  const a=Math.floor(Math.random()*(9*scale))+2*scale,b=Math.floor(Math.random()*(7*scale))+1,op=pick(["+","−","×"]);
  const answer=op==="+"?a+b:op==="−"?a-b:a*b;
  return {prompt:a+" "+op+" "+b+" = ?",answer:String(answer),explanation:a+" "+op+" "+b+" = "+answer+". Apply the operation to the two values.",hints:["Identify the operation: "+op,op==="×"?"Think in equal groups.":"Start with the first number, then apply the second.","The result is "+answer+"." ]};
 }
 if(gameId==="missing-number"){
  const start=Math.floor(Math.random()*8)+2,step=Math.floor(Math.random()*5)+2,missingAt=2+Math.floor(Math.random()*2);
  const seq=Array.from({length:5},(_,i)=>start+step*i),answer=seq[missingAt];seq[missingAt]="?";
  return {prompt:"Find the missing number: "+seq.join(", "),answer:String(answer),explanation:"The sequence increases by "+step+" each time. The missing value is "+answer+".",hints:["Compare the gaps between the visible numbers.","The sequence uses a constant increase.","Add "+step+" to the number before the gap."]};
 }
 if(gameId==="number-sequence"||gameId==="numbers"){
  const start=Math.floor(Math.random()*9)+2,step=(Math.floor(Math.random()*4)+1)*scale,seq=[0,1,2,3].map(i=>start+step*i);
  return {prompt:"What comes next? "+seq.join(", ")+", …",answer:String(start+step*4),explanation:"Each term increases by "+step+". Add "+step+" to "+seq[3]+" to get "+(start+step*4)+".",hints:["Compare the difference between neighbouring numbers.","The sequence increases by a constant amount.","Add "+step+" to the last number."]};
 }
 if(gameId==="logic-sequence"){
  const patterns=[
   {seq:["2","4","8","16"],answer:"32",why:"Each number doubles."},
   {seq:["1","4","9","16"],answer:"25",why:"These are consecutive square numbers."},
   {seq:["A","C","E","G"],answer:"I",why:"The sequence skips one letter each time."},
   {seq:["3","6","11","18"],answer:"27",why:"The increments are +3, +5, +7, then +9."}
  ];
  const p=pick(patterns);
  return {prompt:"Choose what logically comes next: "+p.seq.join(", ")+", …",options:[p.answer,p.answer==="32"?"24":p.answer==="25"?"36":p.answer==="I"?"H":"26",p.answer==="32"?"30":p.answer==="25"?"24":p.answer==="I"?"J":"28",p.answer==="32"?"64":p.answer==="25"?"49":p.answer==="I"?"K":"29"].sort(()=>Math.random()-.5),answer:p.answer,explanation:p.why+" The next answer is "+p.answer+".",hints:["Look for a consistent rule, not just the last two values.","Check multiplication, square numbers, letter gaps or changing differences.",""+p.why]};
 }
 if(gameId==="number-memory"||gameId==="memory"){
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
 if(gameId==="word-jumble"||gameId==="words"){
  const [word,meaning]=pick(WORDS);let letters=shuffle(word.split(""));while(letters.join("")===word)letters=shuffle(word.split(""));
  return {prompt:"Unscramble the letters: "+letters.join(""),answer:word,explanation:word+" is the correct arrangement. It means "+meaning+".",hints:["The word has "+word.length+" letters.","Look for a familiar beginning or ending.","The word starts with "+word[0]+"." ]};
 }
 if(gameId==="missing-letters"){
  const [word,meaning]=pick(WORDS),gap=Math.max(1,Math.floor(word.length/2)),masked=word.slice(0,gap)+"_"+word.slice(gap+1);
  return {prompt:"Complete the word: "+masked,answer:word[gap],explanation:"The completed word is "+word+": "+meaning+".",hints:["The word has "+word.length+" letters.","The missing letter is in position "+(gap+1)+".","The full word is "+word+"."]};
 }
 if(gameId==="number-hunt"){
  const target=String(Math.floor(Math.random()*9)+1),cells=Array.from({length:16},()=>String(Math.floor(Math.random()*9)+1)),at=Math.floor(Math.random()*cells.length);
  cells[at]=target;for(let i=0;i<cells.length;i++)if(i!==at&&cells[i]===target)cells[i]=String(Number(target)%9+1);
  return {prompt:"Find the number "+target+" in the grid.",options:cells,answer:String(at),kind:"grid",explanation:"The target "+target+" is in position "+(at+1)+" (left to right, top to bottom).",hints:["Scan each row from left to right.","Check the third and fourth rows carefully.","Look at cell "+(at+1)+"." ]};
 }
 if(gameId==="reaction-tap"||gameId==="reaction")return {prompt:"Wait for the green signal, then tap the button.",answer:"tap",kind:"reaction",explanation:"Tap only after the signal changes to green.",hints:["Do not tap while the screen is waiting.","Watch for the green signal.","Tap immediately when green appears."]};
 if(gameId==="card-memory"){
  const symbols=["🍀","⭐","🌙","🔥","🎈","🎵"],pair=pick(symbols),cards=shuffle([pair,pair,...symbols.filter(x=>x!==pair)]);
  return {prompt:"Find the two matching cards. Tap two cards to reveal them.",answer:"matching pair",options:cards,kind:"cards",explanation:"The two cards showing "+pair+" form the matching pair.",hints:["Two cards contain the same symbol.","Scan the symbols carefully before choosing.","Look for the pair "+pair+"."]};
 }
 if(gameId==="pattern"){
  const symbols=["🔵","🟣","🟢","🟠"],sequence=Array.from({length:5+rank},()=>pick(symbols));
  return {prompt:"Memorise this colour sequence: "+sequence.join(" "),answer:sequence.join(""),kind:"memory",inputMode:"text",explanation:"The correct sequence was "+sequence.join(" ")+".",hints:["There are "+sequence.length+" colours.","Try grouping the sequence into the first and last halves.","The first colour is "+sequence[0]+"."],previewMs:2200};
 }
 if(gameId==="pattern-recognition"||gameId==="pattern"){
  const patterns=[
   {seq:["🔵","🟣","🔵","🟣"],answer:"🔵",rule:"The colours alternate blue, purple."},
   {seq:["▲","▲","●","▲","▲"],answer:"●",rule:"Two triangles are followed by one circle."},
   {seq:["⭐","🌙","☀️","⭐","🌙"],answer:"☀️",rule:"The three-symbol cycle repeats."},
   {seq:["🟢","🟡","🟡","🟢","🟡","🟡"],answer:"🟢",rule:"A green symbol is followed by two yellow symbols."}
  ];
  const p=pick(patterns),options=[p.answer,"🔴","◆","🟠"].filter((v,i,a)=>a.indexOf(v)===i).sort(()=>Math.random()-.5);
  return {prompt:"Which symbol completes the pattern? "+p.seq.join(" ")+" …",options,answer:p.answer,explanation:p.rule+" The next symbol is "+p.answer+".",hints:["Look for a repeating group.","Check whether the pattern repeats every two or three symbols.",""+p.rule]};
 }
 return makeQuestion("math",difficulty,level);
}

export class GameEngine{
 constructor({gameId,difficulty="easy",timeLimit=60,adaptive=false}={}){
  if(!GAMES.some(g=>g.id===gameId))throw new Error("Unknown game");
  this.gameId=gameId;this.difficulty=difficulty;this.timeLimit=timeLimit;this.adaptive=adaptive;
  this.level=1;this.score=0;this.streak=0;this.bestStreak=0;this.correct=0;this.total=0;this.recent=[];this.current=null;this.responseTimes=[];
 }
 next(){this.current=makeQuestion(this.gameId,this.difficulty,this.level);return this.current;}
 submit(value,responseMs=0){
  if(!this.current)throw new Error("Start a question first");
  const q=this.current;
  let correct;
  if(q.kind==="cards"){const pair=String(value).split(",").map(Number);correct=pair.length===2&&pair[0]!==pair[1]&&q.options[pair[0]]===q.options[pair[1]];}
  else correct=String(value).trim().toLowerCase()===String(q.answer).trim().toLowerCase();
  this.total++;this.recent.push(correct?1:0);if(this.recent.length>8)this.recent.shift();
  const duration=clamp(Number(responseMs)||0,0,120000);this.responseTimes.push(duration);if(this.responseTimes.length>8)this.responseTimes.shift();
  if(correct){this.correct++;this.streak++;this.bestStreak=Math.max(this.streak,this.bestStreak);const bonus=duration>0?Math.floor(clamp((7000-duration)/1000,0,5)*2):0;this.score+=10+bonus+Math.min(this.streak,10);}else this.streak=0;
  if(this.adaptive&&this.total%5===0&&this.recent.length>=5){const accuracy=this.recent.reduce((a,b)=>a+b,0)/this.recent.length;const avg=this.responseTimes.reduce((a,b)=>a+b,0)/this.responseTimes.length;if(accuracy>=.8&&avg<5000)this.level++;else if(accuracy<.4)this.level=Math.max(1,this.level-1);}
  else if(correct&&this.streak>0&&this.streak%10===0)this.level++;
  this.current=null;return {correct,score:this.score,streak:this.streak,level:this.level,explanation:q.explanation,answer:q.answer};
 }
 get accuracy(){return this.total?Math.round(this.correct/this.total*100):0;}
}
