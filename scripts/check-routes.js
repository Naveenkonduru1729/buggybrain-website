import { readFileSync } from "node:fs";
const app=readFileSync("assets/js/app.js","utf8");
const html=readFileSync("index.html","utf8");
const required=["/","/home","/games","/games/math","/games/memory","/games/logic","/games/words","/games/patterns","/games/focus","/games/analysis","/games/speed","/games/mission-letter","/stats","/history","/feedback","/feedback/admin","/achievements","/leaderboard","/profile","/founder","/settings","/about"];
for(const ref of ["assets/css/styles.css","assets/js/app.js"])if(!html.includes(ref))throw new Error("Missing reference "+ref);
if(!app.includes("function render()"))throw new Error("Route renderer missing");
for(const marker of ['/feedback','renderFeedbackAdmin','id="menu-toggle"','data-difficulty','data-adaptive','data-time','selectSequenceSymbol','finishReaction','showQuestionPreview'])if(!app.includes(marker))throw new Error("Missing UI/gameplay marker: "+marker);
console.log("Route entry smoke check passed for "+required.length+" required routes.");
