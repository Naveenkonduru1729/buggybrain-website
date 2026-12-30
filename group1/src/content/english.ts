// The spoken and written English course. Each unit: a short idea, a few words, sentences to build, and gaps to fill.
// w = word|Telugu     s = sentence|Telugu     g = sentence with ___|answer|wrong|wrong|why (Telugu)|why (English)
import { WORDS, type Word } from './words';
export type Gap = { q: string; a: string; no: string[]; te: string; en: string };
export type Unit = { slug: string; title: string; te: string; tip: string; tipTe: string; words: [string, string][]; lines: [string, string][]; gaps: Gap[]; exam?: Word[] };
const R = `
# be|I am, you are, she is|am, is, are వాడకం|Use am with I, is with one person or thing, and are with you, we and they.|I తో am, ఒక్కరికి లేదా ఒక్క వస్తువుకు is, you, we, they తో are వాడాలి.
w student|విద్యార్థి
w teacher|ఉపాధ్యాయుడు
w ready|సిద్ధంగా
w late|ఆలస్యంగా
s I am a student.|నేను విద్యార్థిని.
s She is my teacher.|ఆమె నా ఉపాధ్యాయురాలు.
s We are ready.|మేము సిద్ధంగా ఉన్నాం.
g They ___ late today.|are|is|am|They అంటే చాలామంది, కాబట్టి are.|They means many people, so use are.
g I ___ from Warangal.|am|is|are|I తో ఎప్పుడూ am వస్తుంది.|I always takes am.
g The book ___ new.|is|are|am|ఒక్క పుస్తకం, కాబట్టి is.|One book, so use is.
# have|I have, he has|have, has వాడకం|Use has with he, she, it and one name. Use have with everyone else.|he, she, it, ఒక్క పేరుతో has. మిగతా అందరికీ have.
w brother|సోదరుడు
w question|ప్రశ్న
w time|సమయం
w ticket|టికెట్
s I have two brothers.|నాకు ఇద్దరు సోదరులు ఉన్నారు.
s He has a question.|అతనికి ఒక ప్రశ్న ఉంది.
s We have no time.|మాకు సమయం లేదు.
g She ___ a ticket.|has|have|is|She తో has వస్తుంది.|She takes has.
g I ___ two sisters.|have|has|am having|బంధుత్వాలకు am having అనకూడదు. I have అనాలి.|For family, say I have, never I am having.
g My friends ___ books.|have|has|is|Friends అంటే చాలామంది, కాబట్టి have.|Friends means many, so use have.
# daily|What I do every day|రోజూ చేసే పనులు|For habits use the plain verb. With he, she or it, add s.|అలవాట్లకు సాధారణ క్రియ వాడాలి. he, she, it తో క్రియకు s చేర్చాలి.
w wake up|నిద్ర లేవడం
w read|చదవడం
w walk|నడవడం
w evening|సాయంత్రం
s I wake up at five.|నేను ఐదు గంటలకు నిద్ర లేస్తాను.
s She reads the newspaper.|ఆమె వార్తాపత్రిక చదువుతుంది.
s They walk every evening.|వాళ్లు ప్రతి సాయంత్రం నడుస్తారు.
g He ___ in Hyderabad.|works|work|working|He తో క్రియకు s చేరుతుంది: works.|With he, add s: works.
g We ___ tea in the morning.|drink|drinks|drinking|We తో s చేరదు.|We does not take s.
g The bus ___ at nine.|comes|come|coming|Bus ఒక్కటే, కాబట్టి comes.|One bus, so comes.
# now|What is happening now|ఇప్పుడు జరుగుతున్నది|For something happening now, use am, is or are with the ing form.|ఇప్పుడు జరుగుతున్న పనికి am, is, are తో పాటు ing రూపం వాడాలి.
w write|రాయడం
w wait|వేచి ఉండడం
w rain|వర్షం
w outside|బయట
s I am writing a letter.|నేను ఉత్తరం రాస్తున్నాను.
s She is waiting outside.|ఆమె బయట వేచి ఉంది.
s It is raining now.|ఇప్పుడు వర్షం పడుతోంది.
g They are ___ cricket.|playing|play|plays|are తర్వాత ing రూపం వస్తుంది.|After are, use the ing form.
g He ___ sleeping.|is|are|am|He తో is.|He takes is.
g I ___ the answer.|know|am knowing|knows|know, like, want లాంటి క్రియలకు ing వాడరు.|Verbs such as know, like and want do not take ing here.
# past|What happened yesterday|నిన్న జరిగినది|For a finished time such as yesterday, use the past form. Many past forms must be learned: go, went.|yesterday లాంటి గడిచిన సమయానికి past రూపం వాడాలి. go, went లాంటివి గుర్తుంచుకోవాలి.
w yesterday|నిన్న
w office|కార్యాలయం
w bought|కొన్నారు
w finished|పూర్తి చేశారు
s I went to the office yesterday.|నేను నిన్న కార్యాలయానికి వెళ్లాను.
s She bought a new book.|ఆమె కొత్త పుస్తకం కొన్నది.
s We finished the work.|మేము పని పూర్తి చేశాం.
g He ___ me last week.|called|calls|has called|last week గడిచిపోయిన సమయం, కాబట్టి called.|Last week is finished, so use called.
g I ___ not see him.|did|do|was|గతంలో కాదు అని చెప్పడానికి did not.|For the past, say did not.
g Did you ___ the exam?|write|wrote|written|did తర్వాత మామూలు రూపం వస్తుంది.|After did, use the plain form.
# future|What will happen|జరగబోయేది|Use will with the plain verb for a promise or a decision.|హామీకి లేదా నిర్ణయానికి will తర్వాత మామూలు క్రియ వాడాలి.
w tomorrow|రేపు
w help|సహాయం
w start|మొదలుపెట్టడం
w soon|త్వరలో
s I will help you tomorrow.|నేను రేపు మీకు సహాయం చేస్తాను.
s The exam will start soon.|పరీక్ష త్వరలో మొదలవుతుంది.
s They will not come.|వాళ్లు రారు.
g She will ___ tomorrow.|come|comes|came|will తర్వాత మామూలు రూపం.|After will, use the plain form.
g We ___ meet at six.|will|are|did|జరగబోయే పనికి will.|For the future, use will.
g If it rains, we ___ stay home.|will|did|are|if తర్వాతి భాగంలో will వస్తుంది.|The result part takes will.
# articles|a, an, the|a, an, the ఎప్పుడు|Use a or an for any one thing, and the for the one we both know. Use an before a vowel sound.|ఏదో ఒకటి అంటే a లేదా an. ఇద్దరికీ తెలిసినదైతే the. అచ్చు శబ్దం ముందు an.
w hour|గంట
w umbrella|గొడుగు
w university|విశ్వవిద్యాలయం
w sun|సూర్యుడు
s Please bring an umbrella.|దయచేసి గొడుగు తీసుకురండి.
s The sun is very hot.|ఎండ చాలా ఎక్కువగా ఉంది.
s He studies at a university.|అతను ఒక విశ్వవిద్యాలయంలో చదువుతున్నాడు.
g Wait for ___ hour.|an|a|the|hour లో h పలకదు, కాబట్టి an.|The h in hour is silent, so use an.
g She is ___ honest officer.|an|a|no|honest లో h పలకదు, కాబట్టి an.|The h in honest is silent, so use an.
g He joined ___ university.|a|an|no|university లో మొదట యూ శబ్దం, కాబట్టి a.|University starts with a yoo sound, so use a.
# place|in, on, at|in, on, at తేడా|in for a month, a year or a city. on for a day or a date. at for a clock time.|నెల, సంవత్సరం, నగరానికి in. రోజు, తేదీకి on. గడియారపు సమయానికి at.
w Monday|సోమవారం
w table|బల్ల
w meeting|సమావేశం
w month|నెల
s The meeting is on Monday.|సమావేశం సోమవారం ఉంది.
s The book is on the table.|పుస్తకం బల్లపై ఉంది.
s She lives in Karimnagar.|ఆమె కరీంనగర్‌లో ఉంటుంది.
g The exam starts ___ ten.|at|in|on|గడియారపు సమయానికి at.|Use at for a clock time.
g He was born ___ 2001.|in|on|at|సంవత్సరానికి in.|Use in for a year.
g We met ___ 2 June.|on|in|at|తేదీకి on.|Use on for a date.
# ask|Asking questions|ప్రశ్నలు అడగడం|Put do, does, did, is or are before the person. Then use the plain verb.|do, does, did, is, are ను వ్యక్తికి ముందు పెట్టాలి. తర్వాత మామూలు క్రియ.
w where|ఎక్కడ
w when|ఎప్పుడు
w why|ఎందుకు
w how much|ఎంత
s Where do you live?|మీరు ఎక్కడ ఉంటారు?
s When does the train leave?|రైలు ఎప్పుడు బయలుదేరుతుంది?
s Why are you late?|మీరు ఎందుకు ఆలస్యంగా వచ్చారు?
g What ___ she want?|does|do|is|she తో does.|She takes does.
g ___ you speak Telugu?|Do|Does|Are|you తో Do.|You takes Do.
g How much ___ it cost?|does|do|is|it తో does.|It takes does.
# modals|can, must, should|can, must, should|can means able to. must means it is required. should means it is good advice.|can అంటే చేయగలగడం. must అంటే తప్పనిసరి. should అంటే మంచి సలహా.
w carry|తీసుకెళ్లడం
w rest|విశ్రాంతి
w swim|ఈదడం
w rule|నియమం
s You must carry your hall ticket.|మీరు హాల్ టికెట్ తప్పనిసరిగా తీసుకెళ్లాలి.
s I can speak English.|నేను ఇంగ్లీష్ మాట్లాడగలను.
s You should take some rest.|మీరు కొంచెం విశ్రాంతి తీసుకోవాలి.
g He can ___ fast.|swim|swims|swimming|can తర్వాత మామూలు రూపం.|After can, use the plain form.
g You ___ stop at a red light. It is the law.|must|can|may|చట్టం అంటే తప్పనిసరి, కాబట్టి must.|A law is required, so use must.
g You look tired. You ___ sleep early.|should|can|did|మంచి సలహాకు should.|Use should for advice.
# done|I have done it|పూర్తయిన పని|Use have or has with the third form when the result matters now. Do not use it with yesterday.|ఫలితం ఇప్పుడు ముఖ్యమైతే have లేదా has తో మూడో రూపం. yesterday తో వాడకూడదు.
w already|ఇప్పటికే
w never|ఎప్పుడూ లేదు
w seen|చూశారు
w lost|పోగొట్టుకున్నారు
s I have already eaten.|నేను ఇప్పటికే తిన్నాను.
s She has lost her phone.|ఆమె ఫోన్ పోగొట్టుకుంది.
s We have never seen snow.|మేము ఎప్పుడూ మంచు చూడలేదు.
g He has ___ the form.|filled|fill|filling|has తర్వాత మూడో రూపం.|After has, use the third form.
g I ___ him yesterday.|saw|have seen|see|yesterday ఉంది కాబట్టి saw.|Yesterday needs the simple past: saw.
g They ___ finished the work.|have|has|are|They తో have.|They takes have.
# interview|Speaking politely|మర్యాదగా మాట్లాడడం|Start with could, would or may. These words make a request soft.|could, would, may తో మొదలుపెడితే మాట మర్యాదగా ఉంటుంది.
w repeat|మళ్లీ చెప్పడం
w introduce|పరిచయం చేయడం
w sorry|క్షమించండి
w opportunity|అవకాశం
s May I come in?|నేను లోపలికి రావచ్చా?
s Could you repeat the question?|మీరు ప్రశ్న మళ్లీ చెప్పగలరా?
s Thank you for this opportunity.|ఈ అవకాశానికి ధన్యవాదాలు.
g ___ you please help me?|Could|Did|Are|మర్యాదగా అడగడానికి Could.|Use Could to ask politely.
g I would like ___ introduce myself.|to|for|at|would like తర్వాత to వస్తుంది.|Would like is followed by to.
g I look forward to ___ you.|meeting|meet|met|look forward to తర్వాత ing రూపం.|After look forward to, use the ing form.
`;
const BASIC: Unit[] = R.trim().split('\n# ').map((b) => { const [h, ...rows] = b.replace(/^# /, '').split('\n'); const [slug, title, te, tip, tipTe] = h.split('|'); const cut = (k: string) => rows.filter((r) => r.startsWith(k + ' ')).map((r) => r.slice(2).split('|'));
  return { slug, title, te, tip, tipTe, words: cut('w') as [string, string][], lines: cut('s') as [string, string][], gaps: cut('g').map(([q, a, x, y, why, en]) => ({ q, a, no: [x, y], te: why, en })) }; });
/* Exam words, five to a unit. The gap is the word's own example sentence with the word taken out. */
const EXAM: Unit[] = Array.from({ length: Math.ceil(WORDS.length / 5) }, (_, i) => WORDS.slice(i * 5, i * 5 + 5)).map((ws, i, all) => {
  const full = ws.length < 4 ? [...all[i - 1].slice(ws.length - 4), ...ws] : ws;
  return { slug: `exam-${i + 1}`, title: `Exam words ${i + 1}`, te: `పరీక్ష పదాలు ${i + 1}`, tip: full.map((w) => w.w).join(', '), tipTe: full.map((w) => w.w).join(', '), words: full.map((w) => [w.w, w.te] as [string, string]), lines: [], exam: full,
    gaps: full.filter((w) => new RegExp(`\\b${w.w}\\b`).test(w.ex)).map((w) => ({ q: w.ex.replace(new RegExp(`\\b${w.w}\\b`), '___'), a: w.w, no: full.filter((x) => x.pos === w.pos && x !== w).concat(full.filter((x) => x.pos !== w.pos)).slice(0, 2).map((x) => x.w), te: `${w.w} అంటే ${w.te}.`, en: `${w.w} means ${w.mean}.` })) }; });
export const SECTIONS: { title: string; te: string; units: Unit[] }[] = [{ title: 'Everyday sentences', te: 'రోజువారీ వాక్యాలు', units: BASIC }, { title: 'Exam words', te: 'పరీక్ష పదాలు', units: EXAM }];
export const UNITS = SECTIONS.flatMap((s) => s.units);

export type Step =
  | { k: 'word'; en: string; te: string; more?: string }
  | { k: 'pick'; ask: 'meaning' | 'listen' | 'similar'; q: string; a: string; o: string[] }
  | { k: 'gap'; q: string; a: string; o: string[]; te: string; en: string }
  | { k: 'build'; te: string; a: string; tiles: string[]; listen?: boolean }
  | { k: 'match'; pairs: [string, string][] }
  | { k: 'type'; te: string; a: string };
export const shuffle = <T,>(xs: T[]): T[] => { const a = [...xs]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const words = (s: string) => s.replace(/[.?,]/g, '').split(' ');
const others = (all: string[], a: string, n: number) => shuffle(all.filter((x) => x !== a)).slice(0, n);
/** Turns a unit into a lesson: meet a word, use it at once, then harder uses of the same words. */
export function lesson(u: Unit, sound: boolean): Step[] {
  const tes = [...new Set([...u.words, ...BASIC[1].words, ...BASIC[4].words].map((w) => w[1]))]; const ens = u.words.map((w) => w[0]); const s: Step[] = [];
  u.words.forEach(([en, te], i) => { const x = u.exam?.[i]; s.push({ k: 'word', en, te, more: x ? x.ex : undefined }); if (i % 2) { for (const j of [i - 1, i]) s.push({ k: 'pick', ask: 'meaning', q: u.words[j][0], a: u.words[j][1], o: shuffle([u.words[j][1], ...others(tes, u.words[j][1], 2)]) }); } });
  if (sound) s.push({ k: 'pick', ask: 'listen', q: ens[0], a: ens[0], o: shuffle([ens[0], ...others(ens, ens[0], 2)]) });
  s.push({ k: 'match', pairs: u.words.slice(0, 4) });
  u.lines.forEach(([en, te], i) => { const mine = words(en); const extra = others([...new Set(u.lines.flatMap((l) => words(l[0])))].filter((w) => !mine.some((m) => m.toLowerCase() === w.toLowerCase())), '', 2); s.push({ k: 'build', te, a: en, tiles: shuffle([...mine, ...extra]), listen: sound && i === 2 }); if (u.gaps[i]) s.push(gap(u.gaps[i])); });
  if (!u.lines.length) u.gaps.slice(0, 4).forEach((g) => s.push(gap(g)));
  if (u.exam) { const e = u.exam[1]; const first = (w: Word) => w.syn.split(',')[0].trim(); s.push({ k: 'pick', ask: 'similar', q: e.w, a: first(e), o: shuffle([first(e), ...others(u.exam.filter((w) => w !== e).map(first), first(e), 2)]) }); }
  const last = u.words[u.words.length - 1]; s.push({ k: 'type', te: last[1], a: last[0] });
  return s;
}
const gap = (g: Gap): Step => ({ k: 'gap', q: g.q, a: g.a, o: shuffle([g.a, ...g.no]), te: g.te, en: g.en });
/** A short mixed round from finished units, for spaced practice. */
export const practice = (us: Unit[], sound: boolean): Step[] => shuffle(us.flatMap((u) => shuffle(lesson(u, sound).filter((s) => s.k !== 'word' && s.k !== 'match')).slice(0, Math.max(3, Math.ceil(9 / us.length))))).slice(0, 10);
