const shuffle=(items)=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const palettes=[
 ["▲","●","■","◆","★","⬟","✚","♥","⬢","◈"],
 ["🔴","🔵","🟢","🟡","🟣","🟠","⚫","⚪"],
 ["△","▽","□","◇","○","⬡","◯","▱","◈","✧"]
];
const nthPrime=(n)=>{let count=0,candidate=1;while(count<n){candidate++;let prime=true;for(let d=2;d*d<=candidate;d++)if(candidate%d===0){prime=false;break;}if(prime)count++;}return candidate;};
const logicalRules=[
 {name:"arithmetic",make:(n,s)=>({terms:[n,n+s,n+2*s,n+3*s],answer:n+4*s,rule:"Add "+s+" each time."})},
 {name:"geometric",make:(n,s)=>{const f=2+(s%3);return {terms:[n,n*f,n*f*f,n*f*f*f],answer:n*f*f*f*f,rule:"Multiply by "+f+" each time."};}},
 {name:"fibonacci",make:(n,s)=>{const a=n,b=n+s;return {terms:[a,b,a+b,a+2*b],answer:2*a+3*b,rule:"Each term is the sum of the previous two."};}},
 {name:"squares",make:(n,s)=>({terms:[n*n,(n+1)**2,(n+2)**2,(n+3)**2],answer:(n+4)**2,rule:"These are consecutive square numbers."})},
 {name:"cubes",make:(n,s)=>({terms:[n**3,(n+1)**3,(n+2)**3,(n+3)**3],answer:(n+4)**3,rule:"These are consecutive cube numbers."})},
 {name:"triangular",make:(n,s)=>({terms:[n*(n+1)/2,(n+1)*(n+2)/2,(n+2)*(n+3)/2,(n+3)*(n+4)/2],answer:(n+4)*(n+5)/2,rule:"These are triangular numbers."})},
 {name:"alternating",make:(n,s)=>({terms:[n,n+s,n+2,n+2*s,n+4,n+3*s],answer:n+6,rule:"Two interleaved sequences: one increases by 2, the other by "+s+"."})},
 {name:"prime-gaps",make:(n,s)=>{const k=Math.max(1,n);return {terms:[0,1,2,3].map(j=>nthPrime(k+j)),answer:nthPrime(k+4),rule:"The terms are consecutive prime numbers."};}},
 {name:"mixed",make:(n,s)=>({terms:[n,n+s,n+s+2,n+2*s+2],answer:n+2*s+6,rule:"Add "+s+", then 2, then "+s+", then 4."})},
 {name:"descending",make:(n,s)=>({terms:[n+4*s,n+3*s,n+2*s,n+s],answer:n,rule:"Subtract "+s+" each time."})}
];
const logicalPool=Array.from({length:500},(_,i)=>{
 const rule=logicalRules[i%logicalRules.length],n=2+Math.floor(i/10)+(i%logicalRules.length)*50,step=1+(Math.floor(i/10)%7),p=rule.make(n,step);
 const seq=p.terms.join(", ");
 return Object.freeze({id:"logic-"+i,prompt:"What comes next? "+seq+", …",answer:String(p.answer),explanation:p.rule+" The next value is "+p.answer+".",hints:["Compare the differences between neighbouring terms.","Check multiplication, powers, paired rules or familiar number families.",p.rule],answerMode:"numeric",kind:"choice"});
});
const shapeNames=["circle","triangle","square","diamond","star","hexagon","pentagon","cross","ring","arrow"];
const colourNames=["coral","azure","lime","amber","violet","teal","rose","indigo","gold","mint"];
const patternPool=Array.from({length:500},(_,i)=>{
 const shape=shapeNames[i%shapeNames.length],colour=colourNames[Math.floor(i/10)%colourNames.length],pal=palettes[Math.floor(i/100)%palettes.length];
 const stride=1+(i%4),cycle=2+(Math.floor(i/4)%4),start=Math.floor(i/16)%pal.length;
 const seq=Array.from({length:5+(i%3)},(_,j)=>pal[(start+Math.floor(j/cycle)*stride+j%cycle)%pal.length]);
 const answer=pal[(start+Math.floor(seq.length/cycle)*stride+seq.length%cycle)%pal.length];
 const options=shuffle([answer,...pal.filter(x=>x!==answer).slice(0,3)]);
 const mode=["repeat","rotate","alternate","group"][i%4];
 const prompt="Complete the "+colour+" "+shape+" pattern ("+mode+"): "+seq.join(" ")+" …";
 const rule=mode==="repeat"?"A repeating group of "+cycle+" symbols continues.":mode==="rotate"?"The symbol order advances through a fixed cycle.":mode==="alternate"?"The pattern alternates through two linked positions.":"The group structure repeats in the same order.";
 return Object.freeze({id:"pattern-"+i,prompt,answer,options,explanation:rule+" The next symbol is "+answer+".",hints:["Look at the length of the repeating group.","Track both the symbol and its position.",rule],kind:"choice"});
});
const oddPool=Array.from({length:500},(_,i)=>{
 const family=i%10,base=Math.floor(i/10)+2,step=1+(i%7);
 let items,answer,why,category;
 if(family===0){category="Number classification";items=[String(base*2),String(base*3),String(base*5),String(base*step*2+1)];answer=items[3];why="The first three are multiples of "+base+"; the last is not.";}
 else if(family===1){category="Squares";items=[String(base*base),String((base+1)**2),String((base+2)**2),String((base+2)**2+step)];answer=items[3];why="The first three are consecutive square numbers.";}
 else if(family===2){category="Alphabet";const a=65+(i%12);items=[0,1,2,4].map(n=>String.fromCharCode(a+n));answer=items[3];why="The first three letters have equal gaps of one; the final letter breaks the sequence.";}
 else if(family===3){category="Geometry";items=["Circle","Triangle","Square",""+(base)+"D solid"];answer=items[3];why="The first three are plane shapes; the last describes a solid dimension.";}
 else if(family===4){category="Colour";items=["Red","Blue","Green",""+base+"-sided polygon"];answer=items[3];why="The first three are colours; the final item is a geometric description.";}
 else if(family===5){category="Word classes";items=["Run"+base,"Walk"+base,"Sprint"+base,"Azure"+base];answer=items[3];why="The first three describe movement; the last is a colour word.";}
 else if(family===6){category="Science";items=["Copper "+base,"Iron "+base,"Gold "+base,"Polymer "+base];answer=items[3];why="The first three are elemental metals; polymer is not a metal.";}
 else if(family===7){category="Spatial";items=["North "+base,"South "+base,"East "+base,"Upward "+base];answer=items[3];why="The first three are compass directions; upward describes vertical movement.";}
 else if(family===8){category="Number operations";items=[String(base+2),String(base+4),String(base+6),String(base+7)];answer=items[3];why="The first three are even offsets from "+base+"; the final value is an odd offset.";}
 else{category="Classification";items=["Mammal "+base,"Bird "+base,"Reptile "+base,"Mineral "+base];answer=items[3];why="The first three are animal classes; a mineral is not an animal.";}
 const shuffled=shuffle(items);
 return Object.freeze({id:"odd-"+i,prompt:"Find the odd one out · "+category+" · Set "+(i+1),options:shuffled,answer,explanation:why,hints:["Find the property shared by three choices.","Compare category, structure or mathematical property.",why],kind:"odd"});
});
export const LOGICAL_SEQUENCE_LIBRARY=Object.freeze(logicalPool);
export const PATTERN_RECOGNITION_LIBRARY=Object.freeze(patternPool);
export const ODD_ONE_OUT_LIBRARY=Object.freeze(oddPool);
export function pickLibraryQuestion(library,seen,indexRef){
 const available=library.filter(q=>!seen.has(q.id));
 if(!available.length)seen.clear();
 const pool=available.length?available:library;
 const q=pool[Math.floor(Math.random()*pool.length)];
 seen.add(q.id);
 return {...q,options:q.options?[...q.options]:undefined};
}
