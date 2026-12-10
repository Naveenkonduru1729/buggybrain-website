import { GAMES } from "./games.js";

const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;};
const WORDS=[
 ["PLANET","a large celestial body orbiting a star"],["REASON","a cause or logical basis"],["MEMORY","the ability to store and recall information"],
 ["FOCUS","concentrated attention"],["PUZZLE","a problem designed to test ingenuity"],["LOGIC","valid reasoning"],
 ["BRIGHT","giving out or reflecting much light"],["GARDEN","a cultivated area for plants"],["ORANGE","a citrus fruit and a colour"],
 ["MARKET","a place where goods are bought and sold"],["SILVER","a precious metal"],["CASTLE","a fortified historic building"],
 ["POCKET","a small pouch in clothing"],["STREAM","a small flowing body of water"],["WINDOW","an opening fitted with glass"],
 ["JUNGLE","dense tropical vegetation"],["BOTTLE","a container for liquids"],["CAMERA","a device for taking photographs"],
 ["THUNDER","the sound associated with lightning"],["LIBRARY","a place containing books"]
];
const ODD_SETS=[
 {category:"Numbers",items:["2","3","5","9"],answer:"9",why:"9 is composite; the other numbers are prime."},
 {category:"Numbers",items:["8","27","64","81"],answer:"81",why:"81 is not a cube; the others are perfect cubes."},
 {category:"Numbers",items:["11","13","17","21"],answer:"21",why:"21 is not prime."},
 {category:"Shapes",items:["Square","Triangle","Circle","Cube"],answer:"Cube",why:"A cube is three-dimensional; the others are 2D shapes."},
 {category:"Shapes",items:["Pentagon","Hexagon","Octagon","Sphere"],answer:"Sphere",why:"A sphere is a 3D solid."},
 {category:"Colours",items:["Red","Blue","Green","Triangle"],answer:"Triangle",why:"Triangle is a shape, not a colour."},
 {category:"Letters",items:["A","E","I","B"],answer:"B",why:"B is a consonant; the others are vowels."},
 {category:"Letters",items:["C","F","I","K"],answer:"K",why:"K breaks the +3 alphabet-position pattern."},
 {category:"Words",items:["Run","Walk","Sprint","Blue"],answer:"Blue",why:"Blue is a colour; the others are movement verbs."},
 {category:"Words",items:["Rose","Lily","Tulip","Granite"],answer:"Granite",why:"Granite is a rock, not a flower."},
 {category:"Objects",items:["Chair","Table","Sofa","Banana"],answer:"Banana",why:"Banana is food; the others are furniture."},
 {category:"Objects",items:["Pen","Pencil","Marker","Plate"],answer:"Plate",why:"A plate is tableware; the others are writing tools."},
 {category:"Symbols",items:["+","−","×","?"],answer:"?",why:"The question mark is not an arithmetic operator."},
 {category:"Symbols",items:["★","☆","✦","A"],answer:"A",why:"A is a letter; the others are star symbols."},
 {category:"Classification",items:["Eagle","Sparrow","Penguin","Butterfly"],answer:"Butterfly",why:"Butterfly is an insect; the others are birds."},
 {category:"Classification",items:["Copper","Iron","Gold","Plastic"],answer:"Plastic",why:"Plastic is not a metal."},
 {category:"Logic",items:["Monday","Tuesday","March","Wednesday"],answer:"March",why:"March is a month; the others are weekdays."},
 {category:"Logic",items:["North","South","East","Up"],answer:"Up",why:"Up is vertical; the others are compass directions."},
 {category:"Math patterns",items:["4","9","16","20"],answer:"20",why:"20 is not a perfect square."},
 {category:"Math patterns",items:["1","8","27","36"],answer:"36",why:"36 is not a perfect cube."},
 {category:"Objects",items:["Mercury","Venus","Earth","Moon"],answer:"Moon",why:"The Moon is a natural satellite; the others are planets."},
 {category:"Colours",items:["Cyan","Magenta","Yellow","Circle"],answer:"Circle",why:"Circle is a shape, not a colour."},
 {category:"Classification",items:["Whale","Dolphin","Shark","Porpoise"],answer:"Shark",why:"Shark is a fish; the others are mammals."},
 {category:"Numbers",items:["12","18","24","29"],answer:"29",why:"29 is not divisible by 6."},
 {category:"Letters",items:["B","D","F","J"],answer:"J",why:"J breaks the +2 alphabet-position sequence."},
 {category:"Logical patterns",items:["AB","CD","EF","GI"],answer:"GI",why:"GI breaks the consecutive letter-pair pattern."},
 {category:"Objects",items:["January","April","July","Sunday"],answer:"Sunday",why:"Sunday is a weekday name; the others are months."},
 {category:"Classification",items:["Oak","Pine","Maple","Rose"],answer:"Rose",why:"Rose is commonly a shrub; the others are trees."},
 {category:"Symbols",items:["●","■","▲","7"],answer:"7",why:"7 is a digit; the others are geometric symbols."},
 {category:"Math patterns",items:["2","4","8","18"],answer:"18",why:"18 breaks the doubling pattern."},
 {category:"Logic",items:["Kilogram","Metre","Second","Apple"],answer:"Apple",why:"Apple is not an SI base measurement unit."}
];
const rankOf=d=>({easy:1,medium:2,hard:3,expert:4})[d]||1;
function mathQuestion(difficulty,level,missingOnly=false){
 const rank=rankOf(difficulty),scale=Math.max(1,rank+Math.floor((level-1)/4));
 const ops=rank===1?["+","−","×"]:rank===2?["+","−","×","÷"]:["+","−","×","÷"];
 const op=pick(ops);let a,b,result;
 if(op==="+"){a=2+Math.floor(Math.random()*20*scale);b=1+Math.floor(Math.random()*15*scale);result=a+b;}
 else if(op==="−"){a=5+Math.floor(Math.random()*25*scale);b=Math.floor(Math.random()*Math.min(a,15*scale));result=a-b;}
 else if(op==="×"){a=2+Math.floor(Math.random()*(8*scale));b=2+Math.floor(Math.random()*(7*scale));result=a*b;}
 else {b=2+Math.floor(Math.random()*(8*scale));result=2+Math.floor(Math.random()*(8*scale));a=b*result;}
 const missing=missingOnly?pick(["left","right","result"]):pick(["left","right","result"]);
 const left=missing==="left"?"?":String(a),right=missing==="right"?"?":String(b),out=missing==="result"?"?":String(result);
 const prompt=left+" "+op+" "+right+" = "+out;
 const answer=missing==="left"?a:missing==="right"?b:result;
 return {prompt,answer:String(answer),explanation:a+" "+op+" "+b+" = "+result+". The missing value is "+answer+".",hints:["Identify the operation "+op+".","Work backwards from the known result if a value is missing.","The missing value is "+answer+"."],answerMode:"numeric"};
}
function sequenceQuestion(difficulty,level){
 const rank=rankOf(difficulty),n=2+Math.floor(Math.random()*4),base=2+Math.floor(Math.random()*8),step=(1+Math.floor(Math.random()*(rank+level)))*(Math.random()<.25?-1:1);
 const type=pick(["arithmetic","geometric","squares","alternating"]);
 let seq,answer,why;
 if(type==="geometric"){const factor=2+Math.floor(Math.random()*Math.min(3,rank+1));seq=Array.from({length:4},(_,i)=>base*Math.pow(factor,i));answer=seq[3]*factor;why="Each term is multiplied by "+factor+".";}
 else if(type==="squares"){const start=1+Math.floor(Math.random()*3);seq=Array.from({length:4},(_,i)=>(start+i)**2);answer=(start+4)**2;why="These are consecutive square numbers.";}
 else if(type==="alternating"){const x=base,y=base+step;seq=[x,y,x+2*step,y+2*step];answer=x+4*step;why="Two interleaved sequences each increase by "+(2*step)+".";}
 else{seq=Array.from({length:4},(_,i)=>base+step*i);answer=base+step*4;why="Each term changes by "+step+".";}
 return {prompt:"What comes next? "+seq.join(", ")+", …",answer:String(answer),explanation:why+" The next value is "+answer+".",hints:["Compare neighbouring terms.","Check multiplication, equal differences or alternating positions.",""+why],answerMode:"numeric"};
}
function letterQuestion(id,difficulty,level){
 const rank=rankOf(difficulty),kind=id==="mission-letter"?pick(["word","alphabet","position","pattern"]):"word";
 if(kind==="alphabet"||kind==="pattern"){
  const step=kind==="alphabet"?2+Math.floor(Math.random()*Math.min(rank,3)):1+Math.floor(Math.random()*2);
  const start=Math.floor(Math.random()*(24-step*3)),letters=Array.from({length:3},(_,i)=>String.fromCharCode(65+start+i*step));
  const answer=String.fromCharCode(65+start+3*step);
  return {prompt:"Complete the letter pattern: "+letters.join(", ")+", _",answer,options:shuffle([answer,String.fromCharCode(65+start+3*step+1),String.fromCharCode(65+start+3*step-1),"Z"].filter((v,i,a)=>a.indexOf(v)===i)),explanation:"Move forward "+step+" letter position(s) each time. The answer is "+answer+".",hints:["Convert each letter to its alphabet position.","Look at the gap between letters.","The next letter is "+answer+"."],kind:"choice"};
 }
 if(kind==="position"){
  const word=pick(WORDS)[0],pos=rank===1?1:Math.floor(Math.random()*word.length),answer=String(word.charCodeAt(pos)-64);
  return {prompt:"What is the alphabet position of the letter "+word[pos]+" in "+word+"?",answer,answerMode:"numeric",explanation:word[pos]+" is letter number "+answer+" in the alphabet.",hints:["A is 1, B is 2, and so on.","Find the letter in the alphabet.","The position is "+answer+"." ]};
 }
 const candidates=WORDS.filter(([w])=>w.length>=(rank===1?4:rank===2?5:rank===3?6:7)),[word,meaning]=pick(candidates.length?candidates:WORDS),gap=Math.floor(Math.random()*word.length),masked=word.slice(0,gap)+"_ "+word.slice(gap+1);
 const answer=word[gap],options=shuffle([answer,...Array.from({length:3},()=>String.fromCharCode(65+Math.floor(Math.random()*26)))].filter((v,i,a)=>a.indexOf(v)===i));
 return {prompt:"Complete the word: "+masked.replace(" ",""),answer,options,explanation:"The completed word is "+word+": "+meaning+".",hints:["The word has "+word.length+" letters.","The missing position is "+(gap+1)+".","The missing letter is "+answer+"."],kind:"choice"};
}

const SEQUENCE_CATEGORIES=["numerical","alphabet","symbol","colour","shape","mixed","pattern","increasing-decreasing","alternating","complex-logical"];
const SEQUENCE_PALETTES={
 symbol:["▲","●","◆","★","■","♥","✚","⬟","☀","☂","♣","♫"],
 colour:["🔴","🔵","🟢","🟡","🟣","🟠","⚫","⚪"],
 shape:["△","□","○","◇","⬡","▽","▱","◈","⬟","✧"],
 pattern:["▲","●","◆","★","■","♥","✚","⬟","☀","☂","♣","♫"],
 mixed:["▲","●","◆","★","■","♥","✚","⬟","☀","☂","♣","♫"]
};
const sequenceSeed=(n)=>{let x=(n+1)*0x45d9f3b;return ()=>{x|=0;x=(x+0x6D2B79F5)|0;let t=Math.imul(x^(x>>>15),1|x);t^=t+Math.imul(t^(t>>>7),61|t);return ((t^(t>>>14))>>>0)/4294967296;};};
function buildSequenceRecallChallenge(index,difficulty="easy",level=1){
 const rank=rankOf(difficulty),random=sequenceSeed(index+rank*100003),baseLength=[3,4,5,7][rank-1],length=clamp(baseLength+Math.floor((level-1)/3),3,12),category=SEQUENCE_CATEGORIES[index%SEQUENCE_CATEGORIES.length],localIndex=Math.floor(index/SEQUENCE_CATEGORIES.length),sequence=[];
 const start=1+Math.floor(random()*25),step=1+Math.floor(random()*(rank+2)),descending=random()<.5;
 if(category==="numerical"){const first=1000+localIndex*20+Math.floor(random()*5),delta=(descending?-1:1)*step;for(let i=0;i<length;i++)sequence.push(String(first+delta*i));}
 else if(category==="alphabet"){const first=String.fromCharCode(65+Math.floor(localIndex/26)),second=String.fromCharCode(65+(localIndex%26)),gap=1+Math.floor(random()*3);sequence.push(first,second);for(let i=2;i<length;i++)sequence.push(String.fromCharCode(65+((localIndex+i*gap)%26)));}
 else if(category==="increasing-decreasing"){const first=2000+localIndex*20,delta=descending?-step:step;for(let i=0;i<length;i++)sequence.push(String(first+delta*i));}
 else if(category==="alternating"){const a=3000+localIndex*20,b=5000+localIndex*20,da=1+Math.floor(random()*3),db=1+Math.floor(random()*4);for(let i=0;i<length;i++)sequence.push(String(i%2===0?a+Math.floor(i/2)*da:b-Math.floor(i/2)*db));}
 else if(category==="complex-logical"){let a=1+localIndex*2,b=a+1+Math.floor(random()*5);sequence.push(String(a),String(b));while(sequence.length<length){const next=Number(sequence.at(-1))+Number(sequence.at(-2))+(index%3);sequence.push(String(next));}}
 else if(category==="mixed"){const palette=SEQUENCE_PALETTES.mixed;for(let i=0;i<length;i++)sequence.push(i%2===0?String(6000+localIndex*20+Math.floor(i/2)*step):palette[(localIndex+i*3)%palette.length]);}
 else{const palette=SEQUENCE_PALETTES[category],offset=index%palette.length,stride=1+(Math.floor(index/palette.length)%Math.max(1,palette.length-1));sequence.push(palette[Math.floor(localIndex/palette.length)%palette.length],palette[localIndex%palette.length]);for(let i=2;i<length;i++){const slot=category==="pattern"?Math.floor((i-2)/(1+index%3))%palette.length:(offset+i*stride)%palette.length;sequence.push(palette[slot]);}}
 const displayDurationMs=Math.max(700,[4200,3200,2300,1500][rank-1]-Math.max(0,level-1)*120);
 const uniqueSymbols=[...new Set(sequence)],pool=category==="colour"?SEQUENCE_PALETTES.colour:category==="shape"?SEQUENCE_PALETTES.shape:category==="symbol"||category==="mixed"?SEQUENCE_PALETTES.symbol:["1","2","3","4","5","6","7","8","9","0","A","B","C","D"];
 const distractors=pool.filter(v=>!uniqueSymbols.includes(v));
 const options=shuffle([...uniqueSymbols,...distractors].slice(0,Math.max(8,uniqueSymbols.length+2)));
 const correctRecallOrder=[...sequence],answer=sequence.join("");
 return {questionId:"sequence-"+String(index+1).padStart(4,"0"),category,difficulty,sequence,correctRecallOrder,displayDurationMs,sequenceLength:sequence.length,validationData:{expected:answer,tokenCount:sequence.length,distinctTokenCount:uniqueSymbols.length},prompt:"Memorise this "+category.replaceAll("-"," ")+" sequence: "+sequence.join(" "),answer,options,kind:"sequence",previewMs:displayDurationMs,answerPrompt:"Select the symbols in the original order.",explanation:"The original sequence contained "+sequence.join(" ")+".",hints:["There are "+sequence.length+" items in this sequence.","Focus on the order and group neighbouring items.","Recall the exact sequence from beginning to end."]};
}
export const SEQUENCE_RECALL_LIBRARY=Object.freeze(Array.from({length:500},(_,index)=>Object.freeze(buildSequenceRecallChallenge(index,["easy","medium","hard","expert"][Math.floor(index/10)%4]))));
export function createSequenceRecallChallenge(index,difficulty="easy",level=1){return buildSequenceRecallChallenge(index,difficulty,level);}
function nextSequenceRecallQuestion(engine){
 const rank=rankOf(engine.difficulty),pool=SEQUENCE_RECALL_LIBRARY.filter(q=>rankOf(q.difficulty)===rank);
 const available=pool.filter(q=>!engine.seenSequenceIds.has(q.questionId));
 let challenge;
 if(available.length){const selected=available[Math.floor(Math.random()*available.length)];challenge=buildSequenceRecallChallenge(Number(selected.questionId.split("-")[1])-1,engine.difficulty,engine.level);challenge.questionId=selected.questionId;}
 else{while(true){const index=engine.sequenceDynamicIndex++;challenge=buildSequenceRecallChallenge(index,engine.difficulty,engine.level);if(!engine.seenSequenceIds.has(challenge.questionId))break;}}
 const signature=challenge.category+"|"+challenge.sequence.join("|");
 if(engine.seenSequenceSignatures.has(signature))return nextSequenceRecallQuestion(engine);
 engine.seenSequenceIds.add(challenge.questionId);engine.seenSequenceSignatures.add(signature);
 challenge.options=shuffle(challenge.options);
 return challenge;
}

export function makeQuestion(gameId,difficulty="easy",level=1){
 const rank=rankOf(difficulty),scale=Math.max(1,rank+Math.floor((level-1)/5));
 if(["rapid-calculation","math"].includes(gameId))return mathQuestion(difficulty,level);
 if(gameId==="missing-number")return mathQuestion(difficulty,level,true);
 if(["number-sequence","numbers"].includes(gameId))return sequenceQuestion(difficulty,level);
 if(gameId==="logic-sequence"){
  const patterns=[
   {seq:["2","4","8","16"],answer:"32",why:"Each number doubles."},
   {seq:["1","4","9","16"],answer:"25",why:"These are consecutive square numbers."},
   {seq:["3","6","11","18"],answer:"27",why:"The increments are +3, +5, +7, then +9."},
   {seq:["1","2","6","24"],answer:"120",why:"Multiply by 2, then 3, then 4, then 5."},
   {seq:["2","5","10","17"],answer:"26",why:"Add consecutive odd numbers."},
   {seq:["100","90","72","46"],answer:"12",why:"Subtract 10, 18, 26, then 34."},
   {seq:["A","C","F","J"],answer:"O",why:"The letter gaps increase by one."}
  ];
  const p=pick(patterns.slice(0,Math.min(patterns.length,rank+Math.floor((level-1)/3))));return {prompt:"Choose what logically comes next: "+p.seq.join(", ")+", …",options:shuffle([p.answer,p.answer==="32"?"24":p.answer==="25"?"36":p.answer==="27"?"28":p.answer==="120"?"100":p.answer==="26"?"28":p.answer==="12"?"0":"P",p.answer==="32"?"30":p.answer==="25"?"24":p.answer==="27"?"26":p.answer==="120"?"60":p.answer==="26"?"24":p.answer==="12"?"10":"N","42"]),answer:p.answer,explanation:p.why+" The answer is "+p.answer+".",hints:["Look for a consistent rule.","Check multiplication, squares or changing differences.",""+p.why],kind:"choice"};
 }
 if(["number-memory","memory"].includes(gameId)){
  const length=clamp(3+rank+Math.floor(level/3),4,14),digits=Array.from({length},()=>Math.floor(Math.random()*10)).join("");
  return {prompt:"Memorise this number: "+digits,answer:digits,answerPrompt:"Enter the number you memorised.",kind:"memory",previewMs:Math.max(1100,4200-rank*650),explanation:"Recall the digits in exact order: "+digits+".",hints:["The sequence contains "+length+" digits.","Group the digits into pairs or triples.","The first digit is "+digits[0]+"."],answerMode:"numeric"};
 }
 if(gameId==="sequence-recall")return buildSequenceRecallChallenge(Math.floor(Math.random()*1000000),difficulty,level);
 if(gameId==="card-memory"){
  const pairCount=[3,4,5,6][rank-1],symbols=["🍀","⭐","🌙","🔥","🎈","🎵","🍎","⚽","🧩","🚀","🌻","🎲"],chosen=shuffle(symbols).slice(0,pairCount),cards=shuffle([...chosen,...chosen]);
  return {prompt:"Find every matching pair. Tap two hidden cards at a time.",answer:"complete",options:cards,kind:"cards",pairCount,explanation:"Every pair contains two identical symbols.",hints:["Find two cards with the same symbol.","Remember the positions of revealed cards.","Match all "+pairCount+" pairs." ]};
 }
 if(gameId==="odd-one-out"){
  const pool=ODD_SETS.slice(0,Math.min(ODD_SETS.length,rank*8+Math.floor((level-1)/3)*3)),s=pick(pool),items=shuffle(s.items);return {prompt:"Find the odd one out · "+s.category,options:items,answer:s.answer,explanation:s.why,hints:["Look for the category shared by most options.","Compare what three choices have in common.",""+s.why],kind:"odd"};
 }
 if(["word-jumble","words"].includes(gameId)){
  const [word,meaning]=pick(WORDS);let letters=shuffle(word.split(""));while(letters.join("")===word)letters=shuffle(word.split(""));
  return {prompt:"Unscramble the letters: "+letters.join(" "),answer:word,explanation:word+" is the correct arrangement. It means "+meaning+".",hints:["The word has "+word.length+" letters.","Look for a familiar beginning or ending.","The word starts with "+word[0]+"."],answerMode:"text"};
 }
 if(["missing-letters","mission-letter"].includes(gameId))return letterQuestion(gameId,difficulty,level);
 if(gameId==="number-hunt"){
  const target=String(Math.floor(Math.random()*9)+1),cells=Array.from({length:16},()=>String(Math.floor(Math.random()*9)+1)),at=Math.floor(Math.random()*cells.length);
  cells[at]=target;for(let i=0;i<cells.length;i++)if(i!==at&&cells[i]===target)cells[i]=String(Number(target)%9+1);
  return {prompt:"Find the number "+target+" in the grid.",options:cells,answer:String(at),kind:"grid",explanation:"The target "+target+" is in position "+(at+1)+".",hints:["Scan each row from left to right.","Check every cell carefully.","The target is in cell "+(at+1)+"."]};
 }
 if(gameId==="reaction-tap"||gameId==="reaction")return {prompt:"Wait for the green signal, then tap it.",answer:"tap",kind:"reaction",explanation:"Tap only after the signal changes to green.",hints:["Do not tap while waiting.","Watch for the green signal.","Tap as soon as green appears."]};
 if(gameId==="pattern-recognition"||gameId==="pattern"){
  const patterns=[
   {seq:["🔵","🟣","🔵","🟣"],answer:"🔵",rule:"The colours alternate blue, purple."},
   {seq:["▲","▲","●","▲","▲"],answer:"●",rule:"Two triangles are followed by one circle."},
   {seq:["⭐","🌙","☀️","⭐","🌙"],answer:"☀️",rule:"The three-symbol cycle repeats."},
   {seq:["🟢","🟡","🟡","🟢","🟡","🟡"],answer:"🟢",rule:"A green symbol is followed by two yellow symbols."}
  ];
  const p=pick(patterns);return {prompt:"Which symbol completes the pattern? "+p.seq.join(" ")+" …",options:shuffle([p.answer,"🔴","◆","🟠"]),answer:p.answer,explanation:p.rule+" The next symbol is "+p.answer+".",hints:["Look for a repeating group.","Check whether the pattern repeats every two or three symbols.",""+p.rule],kind:"choice"};
 }
 return makeQuestion("rapid-calculation",difficulty,level);
}
export class GameEngine{
 constructor({gameId,difficulty="easy",timeLimit=60,adaptive=false}={}){
  if(!GAMES.some(g=>g.id===gameId)&&!["math","memory","numbers","pattern","reaction","words"].includes(gameId))throw new Error("Unknown game");
  this.gameId=gameId;this.difficulty=difficulty;this.timeLimit=timeLimit;this.adaptive=adaptive;this.level=1;this.score=0;this.streak=0;this.bestStreak=0;this.correct=0;this.total=0;this.lives=3;this.recent=[];this.current=null;this.responseTimes=[];this.questionIds=[];this.seenSequenceIds=new Set();this.seenSequenceSignatures=new Set();this.sequenceDynamicIndex=500;
 }
 next(){if(this.gameId==="sequence-recall"){this.current=nextSequenceRecallQuestion(this);return this.current;}let q,signature;for(let attempt=0;attempt<12;attempt++){q=makeQuestion(this.gameId,this.difficulty,this.level);signature=q.prompt+"|"+(q.options||[]).slice().sort().join("|");if(!this.questionIds.includes(signature))break;}this.current=q;this.questionIds.push(signature);if(this.questionIds.length>8)this.questionIds.shift();return this.current;}
 submit(value,responseMs=0){
  if(!this.current)throw new Error("Start a question first");
  const q=this.current;let correct;
  if(q.kind==="cards"&&value==="complete")correct=true;
  else if(q.kind==="cards"){const pair=String(value).split(",").map(Number);correct=pair.length===2&&pair[0]!==pair[1]&&q.options[pair[0]]===q.options[pair[1]];}
  else if(q.kind==="sequence")correct=String(value).split("|").join("")===q.answer;
  else correct=String(value).trim().toLowerCase()===String(q.answer).trim().toLowerCase();
  this.total++;this.recent.push(correct?1:0);if(this.recent.length>12)this.recent.shift();
  const duration=clamp(Number(responseMs)||0,0,120000);this.responseTimes.push(duration);if(this.responseTimes.length>12)this.responseTimes.shift();
  if(correct){this.correct++;this.streak++;this.bestStreak=Math.max(this.streak,this.bestStreak);const bonus=duration>0?Math.floor(clamp((7000-duration)/1000,0,5)*2):0;this.score+=10+bonus+Math.min(this.streak,10);}
  else{this.streak=0;this.lives=Math.max(0,this.lives-1);}
  if(this.adaptive&&this.total%5===0&&this.recent.length>=5){const accuracy=this.recent.reduce((a,b)=>a+b,0)/this.recent.length;const avg=this.responseTimes.reduce((a,b)=>a+b,0)/this.responseTimes.length;if(accuracy>=.8&&avg<5000)this.level++;else if(accuracy<.4)this.level=Math.max(1,this.level-1);}
  else if(correct&&this.streak>0&&this.streak%10===0)this.level++;
  const advance=correct||q.kind==="odd";
  if(advance)this.current=null;
  return {correct,advance,score:this.score,streak:this.streak,level:this.level,lives:this.lives,explanation:q.explanation,answer:q.answer};
 }
 get accuracy(){return this.total?Math.round(this.correct/this.total*100):0;}
}
