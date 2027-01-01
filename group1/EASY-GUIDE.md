# How to write an easy guide for a GATE lesson

Every GATE lesson gets an easy guide at its top. The reader is 11 years old (6th class), has never heard of the topic, and reads English as a second language. The exam part of the lesson stays below and is not changed.

`src/gate/easy-c.ts` and `src/gate/easy-ds.ts` are the models. Read one of them before you write. Put each subject in its own file, such as `easy-dm.ts`, and add it to `easy.ts`.

## What a guide has
- 5 to 7 parts, 400 to 600 words. The first part is something from daily life in India that works like the topic.
- One idea in each part. Each new idea stands on the one before. Explain why, not only what.
- A full example with small numbers, every step written out.
- `pic`: a picture made of letters where it helps, at most 52 signs wide.
- `code` and `out`: a short real program where it fits. It must really print `out`. Use C, or Python with `lang: 'py'`. SQL, grammars and the like take `lang: 'text'`, and then work out the result very carefully by hand.
- `words`: 5 to 8 new words, each explained in one line.
- `ask`: 3 small questions with answers that the guide has taught.

## Language
- Short, whole sentences that lead on from each other. Ordinary words. Explain a technical word when it first appears.
- A formula is first said in words, then with numbers, and only then with letters.
- No jokes about people, no flattery, no "simply" or "obviously".

## Correctness comes first
- Read the whole lesson first. The guide must agree with it, with its signs, and with its way of counting.
- Work out every number again, with a program if you can. If a fact is not certain, look it up or leave it out.
- Simple is allowed, wrong is not. If you leave out an exception, write "usually" or "in this lesson".
- If the lesson itself has a mistake, correct it only when you are sure, and say so in the report.
- Do not copy from books, websites or past papers.

## Before publishing
`node scripts/easy-check.mjs` must report 0 problems. Then `npm run typecheck`, `npm run lint` and `npm run build`. Open two of the new pages at phone size and look at them.
