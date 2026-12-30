export type Word = { w: string; pos: string; ph: string; te: string; mean: string; syn: string; ant: string; ex: string };
const R = `
abolish|verb|uh-BOL-ish|రద్దు చేయు|to end a law or practice officially|end, scrap|establish|Article 17 abolished untouchability.
accountable|adjective|uh-KOWN-tuh-bul|జవాబుదారీ|expected to explain one’s actions|answerable, responsible|unaccountable|Ministers are accountable to the legislature.
adequate|adjective|AD-ih-kwit|తగినంత|enough for the purpose|sufficient, ample|inadequate|The tank held adequate water for one crop.
advocate|verb|AD-vuh-kate|సమర్థించు|to support publicly|champion, support|oppose|She advocated free education for girls.
allocate|verb|AL-uh-kate|కేటాయించు|to give for a particular purpose|assign, allot|withhold|The budget allocated more funds to health.
ambiguous|adjective|am-BIG-yoo-us|సందిగ్ధమైన|having more than one meaning|unclear, vague|clear|The rule was ambiguous, so the court interpreted it.
amend|verb|uh-MEND|సవరించు|to change a text formally|revise, alter|preserve|Parliament can amend the Constitution under Article 368.
arid|adjective|AR-id|శుష్కమైన|very dry, with little rain|dry, parched|humid|Farming in arid land needs careful use of water.
autonomy|noun|aw-TON-uh-mee|స్వయంప్రతిపత్తి|the right to govern oneself|self-rule, independence|dependence|Universities asked for greater autonomy.
candid|adjective|KAN-did|నిష్కపటమైన|honest and direct|frank, open|evasive|The report gave a candid account of the delay.
coherent|adjective|koh-HEER-unt|పొందికైన|logical and well connected|logical, consistent|confused|A coherent essay earns more marks.
comply|verb|kum-PLY|పాటించు|to act according to a rule|obey, follow|defy|Every office must comply with the order.
conserve|verb|kun-SURV|సంరక్షించు|to protect from loss or waste|protect, save|waste|Villages built tanks to conserve water.
consensus|noun|kun-SEN-sus|ఏకాభిప్రాయం|general agreement|agreement, accord|disagreement|The council reached a consensus on the plan.
contemporary|adjective|kun-TEM-puh-rer-ee|సమకాలీన|of the present time, or of the same time|modern, current|ancient|The essay discussed contemporary social issues.
curb|verb|kurb|అరికట్టు|to control or limit|restrain, check|encourage|The new rules aim to curb pollution.
deficit|noun|DEF-uh-sit|లోటు|the amount by which something falls short|shortfall, gap|surplus|The fiscal deficit fell this year.
deprive|verb|dih-PRYV|వంచితం చేయు|to take away something needed|deny, strip|provide|No person may be deprived of liberty without due procedure.
diligent|adjective|DIL-ih-junt|శ్రద్ధగల|careful and hard-working|industrious, careful|lazy|A diligent student revises every week.
disparity|noun|dih-SPAR-ih-tee|అసమానత|an unfair difference|inequality, gap|equality|Regional disparity was a major grievance.
eligible|adjective|EL-ih-juh-bul|అర్హత గల|meeting the conditions|qualified, entitled|ineligible|Graduates are eligible to apply.
eradicate|verb|ih-RAD-ih-kate|నిర్మూలించు|to remove completely|eliminate, wipe out|introduce|India worked for decades to eradicate polio.
equitable|adjective|EK-wih-tuh-bul|న్యాయసమ్మతమైన|fair to everyone|fair, just|unfair|The States asked for an equitable share of river water.
feasible|adjective|FEE-zuh-bul|సాధ్యమైన|possible to do|practicable, workable|impossible|Engineers said the canal was feasible.
frugal|adjective|FROO-gul|పొదుపైన|careful with money or resources|thrifty, economical|wasteful|India’s Mars mission was praised as frugal engineering.
grievance|noun|GREE-vuns|ఫిర్యాదు|a complaint about unfair treatment|complaint, objection|satisfaction|The office heard grievances every Monday.
heritage|noun|HER-ih-tij|వారసత్వం|what is passed down from the past|legacy, tradition|—|Ramappa temple is part of our heritage.
impartial|adjective|im-PAR-shul|నిష్పక్షపాతమైన|not favouring any side|fair, neutral|biased|An impartial judge hears both sides.
implement|verb|IM-pluh-ment|అమలు చేయు|to put into action|execute, apply|abandon|The scheme was implemented in all districts.
inevitable|adjective|in-EV-ih-tuh-bul|అనివార్యమైన|certain to happen|unavoidable, certain|avoidable|Without repair, a leak was inevitable.
integrity|noun|in-TEG-rih-tee|చిత్తశుద్ధి|honesty; the state of being whole|honesty, unity|dishonesty|Public service demands integrity.
lucid|adjective|LOO-sid|స్పష్టమైన|easy to understand|clear, plain|obscure|He gave a lucid account of the budget.
mandate|noun|MAN-date|ఆదేశం|authority given to act|authority, order|prohibition|The election gave the party a clear mandate.
mitigate|verb|MIT-ih-gate|తీవ్రత తగ్గించు|to make less severe|lessen, ease|aggravate|Trees help mitigate urban heat.
obsolete|adjective|OB-suh-leet|వాడుకలో లేని|no longer in use|outdated, old|current|Many obsolete laws were repealed.
perennial|adjective|puh-REN-ee-ul|శాశ్వతమైన|lasting through the year or many years|lasting, constant|seasonal|Himalayan rivers are perennial.
prudent|adjective|PROO-dunt|వివేకవంతమైన|acting with care for the future|wise, careful|reckless|It is prudent to check the official notification.
ratify|verb|RAT-ih-fy|ఆమోదించు|to approve formally|approve, confirm|reject|Half the States must ratify some amendments.
resilient|adjective|rih-ZIL-yunt|తట్టుకునే శక్తి గల|able to recover quickly|tough, hardy|fragile|Millets are resilient crops.
scarcity|noun|SKAIR-sih-tee|కొరత|not having enough of something|shortage, lack|abundance|Scarcity of water shaped village life.
sovereign|adjective|SOV-rin|సార్వభౌమ|having supreme power|independent, supreme|subject|India became a sovereign republic in 1950.
transparent|adjective|trans-PAIR-unt|పారదర్శకమైన|open and easy to check|open, clear|secretive|The RTI Act makes government more transparent.
`;
export const WORDS: Word[] = R.trim().split('\n').map((l) => { const [w, pos, ph, te, mean, syn, ant, ex] = l.split('|'); return { w, pos, ph, te, mean, syn, ant, ex }; });

export type Grammar = { slug: string; title: string; te: string; rule: string; rows: [string, string][]; mistake: [string, string]; tip: string };
export const GRAMMAR: Grammar[] = [
  { slug: 'sentences', title: 'Building a sentence', te: 'వాక్య నిర్మాణం', rule: 'English follows subject, verb, object. Telugu usually places the verb last, so check the order when you translate.',
    rows: [['Subject + verb', 'The river flows.'], ['Subject + verb + object', 'The council passed the budget.'], ['Subject + verb + object + place + time', 'The team surveyed the tank in Medak yesterday.']],
    mistake: ['She yesterday to office went.', 'She went to the office yesterday.'], tip: 'Find the verb first. Then ask who did it and to what.' },
  { slug: 'tenses', title: 'Tenses', te: 'కాలాలు', rule: 'The tense shows when an action happens and whether it is complete.',
    rows: [['Simple present', 'The court hears cases on weekdays.'], ['Present continuous', 'The court is hearing the case now.'], ['Present perfect', 'The court has heard the case.'], ['Simple past', 'The court heard the case in May.'], ['Past perfect', 'The court had heard the case before the holiday.'], ['Simple future', 'The court will hear the case next week.']],
    mistake: ['I have seen him yesterday.', 'I saw him yesterday.'], tip: 'With a finished time such as yesterday or in 1956, use the simple past.' },
  { slug: 'voice', title: 'Active and passive voice', te: 'కర్తరి, కర్మణి వాక్యాలు', rule: 'Active voice puts the doer first. Passive voice puts the receiver first: a form of “be” plus the past participle.',
    rows: [['Active: Parliament passed the Bill.', 'Passive: The Bill was passed by Parliament.'], ['Active: They are building a road.', 'Passive: A road is being built.'], ['Active: The officer will check the forms.', 'Passive: The forms will be checked by the officer.']],
    mistake: ['The letter was wrote by him.', 'The letter was written by him.'], tip: 'Keep the tense the same when you change the voice.' },
  { slug: 'speech', title: 'Direct and indirect speech', te: 'ప్రత్యక్ష, పరోక్ష కథనం', rule: 'When the reporting verb is in the past, the tense inside usually moves one step back, and pronouns and time words change.',
    rows: [['She said, “I am ready.”', 'She said that she was ready.'], ['He said, “I will come tomorrow.”', 'He said that he would come the next day.'], ['She asked, “Where do you live?”', 'She asked me where I lived.'], ['He said to me, “Sit down.”', 'He told me to sit down.']],
    mistake: ['He asked me where did I live.', 'He asked me where I lived.'], tip: 'A reported question uses statement order and no question mark. Universal truths may keep the present tense.' },
  { slug: 'mistakes', title: 'Common mistakes', te: 'సాధారణ తప్పులు', rule: 'These errors appear often in “spot the error” questions.',
    rows: [['One of my friend is a doctor.', 'One of my friends is a doctor.'], ['He is senior than me.', 'He is senior to me.'], ['The committee discussed about the plan.', 'The committee discussed the plan.'], ['She gave me many informations.', 'She gave me a lot of information.'], ['Neither of the boys were present.', 'Neither of the boys was present.']],
    mistake: ['I am having two brothers.', 'I have two brothers.'], tip: 'Read the subject and the verb together, leaving out the words between them.' },
];
