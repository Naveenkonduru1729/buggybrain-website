# How to write an easy guide for a GATE lesson

Every GATE lesson gets an easy guide at its top. The reader has finished 12th class with maths (sets, functions, powers, logarithms, simple proofs, basic probability), is new to this topic, and reads English as a second language. Naveen asked for this level on 1 January 2027, because the first guides, for 6th class, were too basic. The exam part of the lesson stays below and is not changed.

`src/gate/easy-toc.ts` and `src/gate/easy-cd.ts` are the models for this level. Read one of them before you write. The files for the other subjects up to Databases were written earlier, for 6th class. Do not copy their level. Put each subject in its own file, such as `easy-dm.ts`, and add it to `easy.ts`.

## What a guide has
- 5 to 7 parts, 450 to 700 words. The first part says which problem the topic solves. A comparison from daily life is welcome if it is short and exact, at most two or three sentences. No children's stories.
- One idea in each part. Each new idea stands on the one before. Explain why, not only what. Give the exact definition, and a short proof or reason for each important result.
- Do not explain what a 12th class student knows, such as remainders, powers or sets. Explain every term that belongs to the topic.
- At least one full example of the kind that GATE asks, with the steps written out.
- `pic`: a picture made of letters where it helps, at most 52 signs wide.
- `code` and `out`: a short real program where it fits. It must really print `out`. Use C, or Python with `lang: 'py'`. SQL, grammars and the like take `lang: 'text'`, and then work out the result very carefully by hand.
- `words`: 5 to 8 new words, each explained in one line.
- `ask`: 3 small questions with answers that the guide has taught.

## Language
- Short, whole sentences that lead on from each other. Ordinary words. Explain a technical word when it first appears.
- Give a formula in letters, say what each letter means, and then use it once with numbers.
- No jokes about people, no flattery, no "simply" or "obviously".

## Correctness comes first
- Read the whole lesson first. The guide must agree with it, with its signs, and with its way of counting.
- Work out every number again, with a program if you can. If a fact is not certain, look it up or leave it out.
- Simple is allowed, wrong is not. If you leave out an exception, write "usually" or "in this lesson".
- If the lesson itself has a mistake, correct it only when you are sure, and say so in the report.
- Do not copy from books, websites or past papers.

## Before publishing
`node scripts/easy-check.mjs` must report 0 problems. Then `npm run typecheck`, `npm run lint` and `npm run build`. Open two of the new pages at phone size and look at them.
