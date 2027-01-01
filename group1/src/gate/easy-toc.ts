import type { Easy } from './easy';
const r = String.raw;
export const EASY_TOC: Record<string, Easy> = {
automata: {
  parts: [
    { h: 'What is the question?', p: ['Theory of computation asks what a machine can work out, and how much memory it needs for that. To make this exact, every problem is written as a question about strings: does this string belong to a given set?', 'An alphabet Σ is a finite set of symbols, such as {a, b}. A string, or word, is a finite row of these symbols. The empty string is written ε. Σ* is the set of all strings over Σ. A language is any subset of Σ*, for example all strings that end in ab.', 'We begin with the weakest machine. It reads the string once, from left to right, and its memory is one value from a finite set.'] },
    { h: 'The deterministic finite automaton', p: ['A DFA has a finite set of states Q, a start state, a set of accepting states F, and a function δ: Q × Σ → Q. δ(q, a) is the state that comes after state q when the letter a is read. Since δ is a function, there is always exactly one next state.', 'The DFA accepts a string if it is in a state of F after the last letter. The language of the DFA is the set of all strings that it accepts.', 'Example: strings with an even number of a. The states are E (even) and O (odd). E is the start state, because 0 is even, and it is also accepting. The letter a switches the state, and b leaves it as it is.'], code: r`delta = {('E','a'): 'O', ('E','b'): 'E',
         ('O','a'): 'E', ('O','b'): 'O'}
for w in ['abba', 'ab', '']:
    q = 'E'
    for c in w:
        q = delta[q, c]
    print(repr(w), q == 'E')`, lang: 'py', out: "'abba' True\n'ab' False\n'' True\n" },
    { h: 'Designing a DFA: what must be remembered?', p: ['After a part of the input has been read, the state is all that the machine still knows. So design a DFA by asking which facts about the past can still change the answer. Each different fact is one state.', 'Example: binary numbers divisible by 3, read from the first digit. Only the remainder r matters. Reading a bit d changes the value n to 2n + d, so the remainder becomes (2r + d) mod 3. This gives 3 states, and r = 0 is accepting. For 110 the remainders are 0, 1, 0, 0, so 6 is accepted.', 'If two conditions must hold together, keep a pair of states. An even number of a and a number of b divisible by 3 needs 2 × 3 = 6 states.'], pic: r`   state    read 0   read 1
   -> 0*      0        1
      1       2        0
      2       1        2        (* = accepting)` },
    { h: 'The smallest DFA', p: ['Two strings x and y must lead to different states if some string z exists such that exactly one of xz and yz is in the language. Then x and y are called distinguishable. If no such z exists, one state is enough for both.', 'So the smallest DFA has exactly as many states as there are classes of strings that cannot be distinguished. This is the theorem of Myhill and Nerode.', 'Use it in both directions. To show that 3 states are needed, give 3 strings that can be distinguished pair by pair. And if you have a DFA, check whether two of its states behave alike for every continuation. If they do, merge them.'] },
    { h: 'NFA: more than one way', p: ['In a nondeterministic automaton, an NFA, a letter may lead to several states or to none. The string is accepted if at least one path ends in an accepting state.', 'An NFA is often shorter, but not stronger. A DFA can follow the set of all states in which the NFA could be now. An NFA with n states has 2ⁿ such sets, so the DFA needs at most 2ⁿ states. This is called the subset construction.', 'Example: the second letter from the end is a. An NFA guesses that the letter it reads now is this a, and then reads one more letter. It needs 3 states. A DFA cannot guess. It has to remember the last two letters, and needs 2² = 4 states.'] },
    { h: 'Regular expressions', p: ['A regular expression describes a language with three operations. R|S is the union. RS means a string of R followed by a string of S. R* means any number of strings of R joined together, also none. The star binds first, then joining, then |. So ab* is a(b*), and not (ab)*.', 'Example: (a|b)*ab is the set of all strings that end in ab. And b*(ab*ab*)* is the set of strings with an even number of a.', 'The theorem of Kleene says that DFAs, NFAs and regular expressions describe exactly the same languages. They are called regular. The union, intersection and complement of regular languages are regular again. For the complement, take a complete DFA and exchange accepting and other states.'] },
    { h: 'The limit', p: ['Take the strings aⁿbⁿ with n ≥ 0: ε, ab, aabb and so on. For i ≠ j, the strings aⁱ and aʲ are distinguishable, because aⁱbⁱ is in the language and aʲbⁱ is not. So a, aa, aaa and all others need states of their own. Infinitely many states are not allowed, so this language is not regular.', 'A finite automaton can count up to a fixed limit or work with a remainder, but it cannot count without a limit.'] },
  ],
  words: [['language', 'a set of strings'], ['δ', 'the function that gives the next state'], ['DFA', 'exactly one next state for each state and letter'], ['NFA', 'accepts if at least one path is successful'], ['distinguishable', 'some continuation gives different answers'], ['subset construction', 'turns an NFA into a DFA'], ['regular', 'described by a DFA, an NFA or a regular expression']],
  ask: [['How many states does the smallest DFA need for strings whose length is divisible by 5?', '5, one for each remainder of the length.'], ['An NFA has 5 states. What is the largest possible size of the smallest equivalent DFA?', '2⁵ = 32 states.'], ['Is ba in the language of a*b*?', 'No. Every a must come before every b.']],
},
grammars: {
  parts: [
    { h: 'Why finite automata are not enough', p: ['In an expression such as ((x + 1) * 2), brackets can be nested to any depth. To check them, a machine must count without a limit, and a finite automaton cannot do that.', 'But nested structures are easy to describe by recursion: an expression may contain a smaller expression. A grammar turns such a recursive definition into exact rules.'] },
    { h: 'What a grammar consists of', p: ['A context-free grammar has variables (such as S), terminals (the letters of the final string), a start variable, and rules of the form A → α. On the left stands one single variable. On the right stands any string of variables and terminals, also ε.', 'Because the left side is only A, the rule may be used wherever A appears, whatever stands around it. That is the meaning of context-free.', 'A derivation begins with the start variable, and each step replaces one variable with the help of a rule. The language of the grammar is the set of all terminal strings that can be derived.'] },
    { h: 'Example: S → aSb | ε', p: ['The sign | separates two rules for the same variable. One derivation is S ⇒ aSb ⇒ aaSbb ⇒ aabb.', 'After k uses of the first rule the string is aᵏSbᵏ. This follows by induction, because each step adds one a and one b. Then S → ε ends the derivation. So the language is {aⁿbⁿ | n ≥ 0}, which is not regular.', 'To read a grammar in the exam, derive its three or four shortest strings first, and then look for what each rule keeps unchanged.'], code: r`import re
rules = {'S': ['aSb', '']}
todo, words = ['S'], []
while todo and len(words) < 4:
    s = todo.pop(0)
    m = re.search('[A-Z]', s)
    if not m:
        words.append(s)
        continue
    for right in rules[m.group()]:
        todo.append(s[:m.start()] + right + s[m.end():])
print(words)`, lang: 'py', out: "['', 'ab', 'aabb', 'aaabbb']\n" },
    { h: 'Parse trees and ambiguity', p: ['A parse tree shows a derivation without the order of the steps. The root is the start variable, and the children of a node are the right side of the rule that was used there. The leaves from left to right give the string.', 'A grammar is ambiguous if some string has two different parse trees. Different orders of steps are not enough, because they can give the same tree.', 'With E → E - E | number, the string 8 - 3 - 2 has two trees. One means (8 - 3) - 2 = 3, and the other means 8 - (3 - 2) = 7. So ambiguity changes the meaning. The grammar E → E - T | T, T → number allows only the first tree.'], pic: r`     (8 - 3) - 2             8 - (3 - 2)

          E                       E
        / | \                   / | \
       E  -  E                 E  -  E
     / | \    \               /    / | \
    E  -  E    2             8    E  -  E
    |     |                       |     |
    8     3                       3     2` },
    { h: 'Counting parse trees', p: ['GATE often asks how many parse trees a string has. Choose the operator at the root, count the trees on its left and on its right, and multiply. Then add up over all choices of the root.', 'Take a - a - a - a with E → E - E | a. Let T(k) be the number of trees for k letters. T(1) = 1 and T(2) = 1. T(3) = T(1)T(2) + T(2)T(1) = 2. T(4) = T(1)T(3) + T(2)T(2) + T(3)T(1) = 2 + 1 + 2 = 5.', 'These are the Catalan numbers 1, 1, 2, 5, 14 and so on.'] },
    { h: 'Chomsky normal form', p: ['In this form every rule is A → BC or A → a. A string of length n ≥ 1 then always needs 2n - 1 steps. We start with 1 variable. Each rule A → BC adds one variable, so n - 1 such steps give n variables. Then n steps of the kind A → a turn them into letters.', 'For n = 4 this is 3 + 4 = 7 steps. Every context-free language without ε has such a grammar.'] },
    { h: 'What grammars can and cannot do', p: ['Every regular language is context-free, but aⁿbⁿ shows that the opposite is false. Context-free languages are closed under union: take a new start rule S → S₁ | S₂. They are also closed under joining and star.', 'They are not closed under intersection. aⁿbⁿcᵐ and aᵐbⁿcⁿ are both context-free, because each compares only two numbers. Their intersection is aⁿbⁿcⁿ, and no context-free grammar exists for it.'] },
  ],
  words: [['variable', 'a symbol that can still be replaced'], ['terminal', 'a letter of the final string'], ['derivation', 'the steps from the start variable to a string'], ['parse tree', 'a derivation drawn as a tree'], ['ambiguous', 'some string has two parse trees'], ['Chomsky normal form', 'only rules A → BC and A → a'], ['closed under', 'the operation never leads out of the class']],
  ask: [['Which language does S → aSbb | ε describe?', 'All aⁿb²ⁿ with n ≥ 0. Each step adds one a and two b.'], ['How many steps does a string of length 6 need in Chomsky normal form?', '2 × 6 - 1 = 11.'], ['A string has two derivations but only one parse tree. Does this show that the grammar is ambiguous?', 'No. Two different trees are needed.']],
},
pushdown: {
  parts: [
    { h: 'A finite automaton with a stack', p: ['A finite automaton fails on aⁿbⁿ because it cannot store an unlimited number. What is the smallest extension that helps? We add one stack: a memory of unlimited height, where only the top symbol can be seen. Push adds a symbol on top, and pop removes the top one.', 'This machine is the pushdown automaton, or PDA. Its next step depends on three things: the state, the next input letter, and the top of the stack. In one step it can change the state and replace the top symbol by a string of symbols. It may also make an ε-move, which reads no letter.'] },
    { h: 'Example: aⁿbⁿ', p: ['In state p, push one symbol X for each a. At the first b, change to state q and pop one X. In q, pop one X for each further b. An a in state q has no rule, so the PDA gets stuck and rejects.', 'Accept if the input is finished and no X is left. For aabb the stack heights are 1, 2, 1, 0: accepted. For aab they are 1, 2, 1, so one X remains: rejected. For abb the second b finds no X: rejected.', 'The state remembers the phase, and the stack remembers the number. This division of work is typical.'], pic: r`   input read    a    a    b    b
   state         p    p    q    q
   stack         X    XX   X    empty   accept` },
    { h: 'Nesting and reverse order', p: ['A stack returns things in reverse order. So it is suited to everything that is nested, where the last thing opened must be closed first. With several kinds of brackets, push each opening bracket, and at a closing one check that the top has the same kind.', 'For the same reason a PDA accepts w c wᴿ, where wᴿ is w written backwards. Push w, change the state at c, and then compare each letter with the top. It cannot do w c w, because the stack would return the first half in the wrong order.'], code: r`pair = {')': '(', ']': '['}
for w in ['([])', '([)]', '(()']:
    stack, ok = [], True
    for c in w:
        if c in '([':
            stack.append(c)
        elif not stack or stack.pop() != pair[c]:
            ok = False
            break
    print(w, ok and not stack)`, lang: 'py', out: '([]) True\n([)] False\n(() False\n' },
    { h: 'Guessing makes a difference', p: ['Now remove the marker c, and consider w wᴿ, such as abba. When should the PDA change from push to pop? In the middle, but nothing in the input shows where that is.', 'A nondeterministic PDA may try both choices at every position. It accepts if at least one sequence of choices succeeds. So it accepts w wᴿ. A deterministic PDA (DPDA) has at most one possible move at each moment, and it has been proved that no DPDA accepts this language.', 'So here is a real difference to finite automata. NFAs and DFAs are equally strong, but DPDAs are weaker than PDAs.'] },
    { h: 'PDA and grammar are the same class', p: ['A language is context-free exactly if some nondeterministic PDA accepts it. One direction is easy to see. Put the start variable on the stack. If the top is a variable A, replace it by the right side of some rule of A, and guess which. If the top is a terminal, compare it with the next input letter and pop it.', 'The machine accepts if stack and input end together. It carries out a leftmost derivation: a derivation in which always the leftmost variable is replaced.'] },
    { h: 'Closure and limits', p: ['If L is context-free and R is regular, L ∩ R is context-free. Run the PDA for L and the DFA for R at the same time. The pair of states is finite, and only one stack is needed. For two context-free languages this fails, because two stacks would be needed.', 'DPDA languages are closed under complement, but not under union or intersection. For general context-free languages it is different: closed under union, but not under complement or intersection.', 'aⁿbⁿcⁿ cannot be accepted. After a and b have been compared, the stack is empty, and n is lost. With two stacks a PDA would be as strong as a Turing machine.'] },
  ],
  words: [['stack', 'last in, first out'], ['PDA', 'a finite automaton with one stack, guessing allowed'], ['DPDA', 'a PDA with at most one possible move at a time'], ['ε-move', 'a step that reads no letter'], ['wᴿ', 'the string w backwards'], ['leftmost derivation', 'always replaces the leftmost variable']],
  ask: [['A PDA for a²ⁿbⁿ pushes one X for each a. What should it do for each b?', 'Pop two X.'], ['Is w c w, with w over {a, b}, suited to one stack?', 'No. The stack returns w in reverse order.'], ['L is context-free and R is regular. Is L ∩ R context-free?', 'Yes, always.']],
},
pumping: {
  parts: [
    { h: 'How do you prove that no machine exists?', p: ['To show that a language is regular, you give one DFA. To show that it is not regular, you would have to reject infinitely many DFAs. That works only with a property that every regular language has. If a language lacks this property, it is not regular.', 'The property comes from the pigeonhole principle: if p + 1 objects are put into p boxes, some box holds at least two.'] },
    { h: 'A long string forces a loop', p: ['Let a DFA have p states, and let w be an accepted string with |w| ≥ p. Here |w| is the length of w. While the DFA reads the first p letters, it visits p + 1 states, counting the start state. There are only p different ones, so some state q comes twice.', 'Cut w at these two visits. x leads from the start to q, y leads from q back to q, and z leads from q to an accepting state. The loop y can be left out or walked several times, and z still ends in the same accepting state. So xz, xyz, xyyz and so on are all accepted.'], pic: r`                  y
                +---+
                |   |
                v   |
   start --x-->  (q)  --z--> accept` },
    { h: 'The lemma', p: ['If L is regular, there is a number p ≥ 1 such that every string w in L with |w| ≥ p can be written as w = xyz with three properties. First, |y| ≥ 1, because the loop is not empty. Second, |xy| ≤ p, because the repetition happens within the first p letters. Third, xyⁱz is in L for every i ≥ 0.', 'The order of "for all" and "there is" matters. p is given by the language. Then you choose w. Then the cut is given, and it may be any cut that has the first two properties. Then you choose i. You win if xyⁱz is not in L.'] },
    { h: 'Example: aⁿbⁿ is not regular', p: ['Suppose it is regular, and let p be its number. Choose w = aᵖbᵖ. It is in L, and it is long enough.', 'Because |xy| ≤ p, both x and y lie in the block of a. So y = aᵏ with k ≥ 1. Choose i = 2. Then xy²z = aᵖ⁺ᵏbᵖ, which has more a than b and is not in L. This is a contradiction, so L is not regular.', 'The program checks the case p = 3: for every allowed cut of aaabbb it tests whether xyyz is still in L. It never is.'], code: r`def in_L(w):
    n = len(w) // 2
    return w == 'a' * n + 'b' * n

p = 3
w = 'a' * p + 'b' * p
for end in range(1, p + 1):       # |xy| = end
    for start in range(end):      # |x| = start
        x, y, z = w[:start], w[start:end], w[end:]
        print(x + y + y + z, in_L(x + y + y + z))`, lang: 'py', out: 'aaaabbb False\naaaaabbb False\naaaabbb False\naaaaaabbb False\naaaaabbb False\naaaabbb False\n' },
    { h: 'Example: lengths that are squares', p: ['Let L be all aᵐ where m is a square number. Choose w with length p². Then 1 ≤ |y| ≤ p, so the string xy²z has a length between p² + 1 and p² + p.', 'The next square after p² is (p + 1)² = p² + 2p + 1, which is larger than p² + p. So the new length is not a square, and L is not regular. The idea is general: pumping adds the same length again and again, but the gaps between squares grow.'] },
    { h: 'What the lemma does not say', p: ['The lemma says: regular implies pumpable. So "not pumpable" implies "not regular". But "pumpable" proves nothing, because some languages that are not regular can be pumped too.', 'Every finite language is regular, even {aⁿbⁿ | n ≤ 1000}. There, take p larger than the longest string, and no string has to be pumped.', 'Often closure is shorter. Let L be all strings with as many a as b. If L were regular, L ∩ a*b* = {aⁿbⁿ} would be regular too. It is not, so L is not regular.'] },
    { h: 'The version for context-free languages', p: ['If a parse tree is very high, some variable repeats on a path from the root to a leaf. The part between the two can be repeated. So two pieces are pumped together: w = uvxyz with |vy| ≥ 1, |vxy| ≤ p, and uvⁱxyⁱz in L for all i ≥ 0.', 'In aᵖbᵖcᵖ the part vxy has at most length p, so it cannot contain both a and c. Pumping changes at most two of the three numbers, and the equality is lost. So aⁿbⁿcⁿ is not context-free. The language ww is not context-free either, but w wᴿ is.'] },
  ],
  words: [['pigeonhole principle', 'p + 1 objects in p boxes: some box holds two'], ['|w|', 'the length of w'], ['p', 'the pumping length, for example the number of states'], ['y', 'the loop, which may be repeated'], ['yⁱ', 'y written i times'], ['contradiction', 'the assumption leads to something false']],
  ask: [['Who chooses the cut xyz in a proof, you or the opponent?', 'The opponent. Your argument must work for every allowed cut.'], ['x = ab, y = a, z = b. What is xy⁰z?', 'abb. The loop is left out.'], ['A language satisfies the lemma. Is it regular?', 'You cannot conclude that.']],
},
turing: {
  parts: [
    { h: 'An exact model of computation', p: ['Before we can prove that something cannot be computed, we need an exact definition of "compute". Alan Turing gave one in 1936. He reduced calculation with pencil and paper to its smallest steps: read one symbol, write one symbol, move to the next cell, and remember one of finitely many states.'] },
    { h: 'The Turing machine', p: ['A Turing machine (TM) has an unlimited tape of cells, a head on one cell, and a finite control. Empty cells hold the blank symbol. At the start the input stands on the tape, and the head is on its first letter.', 'The rules are a function δ(q, a) = (q′, b, D). In state q with symbol a under the head, the machine changes to state q′, writes b, and moves in direction D, left or right. It halts when it reaches the accepting or the rejecting state.', 'Compared with a finite automaton three things are new. It can write, it can move back, and its memory has no limit.'] },
    { h: 'Example: adding 1 in binary', p: ['The head stands on the last digit. On 1: write 0 and move left, because 1 + 1 gives 0 and a carry. On 0 or blank: write 1 and halt, because the carry has been used.', '10011 is 19. The two 1s at the end become 0, then the 0 becomes 1. The result is 10100, which is 20. In general, if the number ends in k ones, k + 1 cells are changed.'], code: r`tape = ['_'] + list('10011')
head = len(tape) - 1
changed = 0
while tape[head] == '1':
    tape[head] = '0'
    head -= 1
    changed += 1
tape[head] = '1'
changed += 1
print(''.join(tape), changed)`, lang: 'py', out: '_10100 3\n' },
    { h: 'How strong is it?', p: ['A TM can accept aⁿbⁿcⁿ. In each round it crosses out one a, one b and one c, and returns to the start. It accepts if all three letters run out in the same round. This needs about n rounds over 3n cells, so the time grows like n².', 'Several tapes, a tape without end in both directions, or nondeterminism do not add any language. One tape can store several tapes one after the other, and a deterministic TM can try all choices of a nondeterministic one step by step. Only the time changes.', 'The Church-Turing thesis says that everything that can be computed by clear rules can be computed by a TM. It is not a theorem, because "clear rules" is not a mathematical term. But no counterexample is known.'] },
    { h: 'Three possible results', p: ['A DFA always stops at the end of the input. A TM has three possible results: accept, reject, or run for ever. While it is running you usually cannot see whether it will ever stop.', 'This gives two classes. L is decidable (also: recursive) if some TM halts on every input, and accepts exactly the strings of L. L is recognisable (also: recursively enumerable, RE) if some TM accepts exactly the strings of L, but it may run for ever on other strings.', 'Every decidable language is recognisable. The opposite is false. The next lesson shows an example, the halting problem.'] },
    { h: 'An important theorem', p: ['L is decidable if and only if both L and its complement are recognisable.', 'From left to right: a TM that always halts can exchange its accepting and rejecting states. From right to left: let M₁ recognise L and M₂ recognise the complement. On input w, run both in turns, one step each. w is in exactly one of the two languages, so exactly one machine accepts after a finite time. This tells us the answer, and we always halt.', 'The turns are necessary. If we ran M₁ first and waited for it, it might never stop.'] },
    { h: 'Closure and the whole picture', p: ['Decidable languages are closed under union, intersection and complement. Recognisable languages are closed under union and intersection, but not under complement. If M runs for ever on w, exchanging accept and reject does not produce a yes.', 'The classes lie inside each other, and every step is strict. Context-sensitive languages belong to TMs that may use only the cells of the input, and aⁿbⁿcⁿ is one of them.'], pic: r`   regular             a*b*
     context-free        a^n b^n
       context-sensitive   a^n b^n c^n
         decidable
           recognisable      halting problem
             all languages` },
  ],
  words: [['tape', 'an unlimited row of cells'], ['δ(q, a)', 'gives new state, new symbol and direction'], ['halt', 'to stop in an accepting or rejecting state'], ['decidable', 'some TM always halts with the right answer'], ['recognisable', 'some TM accepts exactly these strings, but may not halt on others'], ['complement', 'all strings that are not in L'], ['Church-Turing thesis', 'clear rules can do no more than a TM']],
  ask: [['The machine from the example adds 1 to 1011. How many cells does it change?', '3. The number ends in two ones, and 2 + 1 = 3.'], ['L is recognisable but not decidable. Is its complement recognisable?', 'No. Otherwise L would be decidable.'], ['Does a second tape make more languages decidable?', 'No. It can only save time.']],
},
undecidable: {
  parts: [
    { h: 'Are there questions that no program can answer?', p: ['A decision problem is a yes/no question with an input, such as "is n prime?". It is decidable if one program halts on every input with the right answer. We know many decidable problems. Is every clearly stated problem decidable?', 'No. Programs are finite strings, so they can be numbered: program 1, program 2 and so on. But there are more languages than that, because the subsets of an infinite set cannot be numbered. So some languages have no program at all. Now we look at one that really matters.'] },
    { h: 'The halting problem', p: ['Input: a program M and an input w. Question: does M halt on w? A tool for this would find every endless loop before a program is used.', 'The problem is recognisable. Run M on w, and say yes when it halts. But if M has been running for an hour, we cannot tell whether it will stop later or never. So this method never gives a safe no. Could a cleverer method do it? Turing proved that none exists.'] },
    { h: 'The proof', p: ['Assume there is a program H(M, w) that always halts and correctly says whether M halts on w. We use H to write a new program D. Its input is a program M. D asks H whether M halts on its own text. Then D does the opposite.', 'Now run D on its own text. If H says that D(D) halts, D enters an endless loop, so H was wrong. If H says that D(D) does not halt, D halts at once, and H was wrong again.', 'Both cases contradict our assumption. So H does not exist, and the halting problem is undecidable. Note that the proof does not depend on how H works.'], lang: 'text', code: r`D(M):
  if H(M, M) says "halts":
      loop for ever
  else:
      halt

Question: does D(D) halt?` },
    { h: 'Consequences for the complement', p: ['A language is decidable exactly if the language and its complement are both recognisable. The halting problem is recognisable but not decidable. So its complement, "M does not halt on w", is not even recognisable.', 'Undecidable does not mean that we never know the answer. For many single programs it is easy. It means that no one algorithm is right for all inputs. And with a limit the problem becomes decidable: "does M halt on w within 1000 steps?" is answered by running 1000 steps.'] },
    { h: 'Reductions', p: ['We do not repeat this proof for each new problem. We connect problems instead. A ≤ B, read "A reduces to B", means that a computable function f turns each input x of A into an input f(x) of B with the same answer.', 'If B is decidable, A is decidable: compute f(x) and ask the program for B. The contrapositive is the useful form: if A is undecidable, B is undecidable. So reduce a known undecidable problem to the new one, not the other way round.', 'Example: B is "does M′ accept at least one string?". Given M and w, build a program M′ that ignores its own input, runs M on w, and accepts if M halts. Then M′ accepts some string exactly if M halts on w. So halting ≤ B, and B is undecidable.'] },
    { h: 'The theorem of Rice', p: ['This example can be generalised. Every non-trivial property of the language L(M) of a Turing machine is undecidable. Non-trivial means that some recognisable languages have the property and others do not. Examples: L(M) is empty, L(M) is finite, L(M) is regular, L(M) contains 101.', 'The theorem speaks about the language, not about the machine. "M has more than 10 states" can be read from the description. "M makes more than 100 steps on ε" can be tested by running 101 steps. Both are decidable.'] },
    { h: 'A table for the exam', p: ['Questions about DFAs are questions about finite graphs, so these are decidable. For emptiness, check whether an accepting state can be reached. For equality of two DFAs, build the DFA of the strings on which they differ, and test whether its language is empty.', 'For context-free grammars, membership, emptiness and finiteness are decidable. Equality, ambiguity and "generates all strings" are not.'], pic: r`                       DFA    CFG    TM
   w in L ?            yes    yes    no
   L empty ?           yes    yes    no
   L finite ?          yes    yes    no
   L = all strings ?   yes    no     no
   L1 = L2 ?           yes    no     no
   (yes = decidable)` },
  ],
  words: [['decision problem', 'a question with the answer yes or no'], ['halting problem', 'does M halt on w?'], ['undecidable', 'no program is right and halts on all inputs'], ['A ≤ B', 'inputs of A can be turned into inputs of B with the same answer'], ['contrapositive', 'instead of "if P then Q": "if not Q then not P"'], ['non-trivial', 'true for some languages and false for others'], ['CFG', 'context-free grammar']],
  ask: [['You want to show that a new problem X is undecidable. Do you show halting ≤ X or X ≤ halting?', 'halting ≤ X.'], ['Is "L(M) is infinite" decidable for a Turing machine M?', 'No, by the theorem of Rice. It is a non-trivial property of the language.'], ['Is "M halts on w within 50 steps" decidable?', 'Yes. Run M for 50 steps.']],
},
};
