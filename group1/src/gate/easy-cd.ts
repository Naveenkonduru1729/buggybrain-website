import type { Easy } from './easy';
const r = String.raw;
export const EASY_CD: Record<string, Easy> = {
lexer: {
  parts: [
    { h: 'What a compiler does', p: ['A compiler translates a program from a source language, such as C, into another language, usually machine code. To the compiler, the source file is at first only a long string of characters.', 'The work is divided into phases, and each phase gives its result to the next one. The first three check the program at three levels: words, order, and meaning. The others produce the new program. All phases can use the symbol table, which stores each name with its type and other information.'], pic: r`   characters
     | lexical analysis       words
   tokens
     | syntax analysis        order
   parse tree
     | semantic analysis      meaning, types
   checked tree
     | intermediate code, optimisation
     | code generation
   machine code` },
    { h: 'Tokens, lexemes and patterns', p: ['The lexical analyser, or scanner, groups the characters into tokens. A token is a category, such as identifier, number or keyword. The actual characters in the program are the lexeme. The rule that says which lexemes belong to a token is its pattern.', 'In total = total + 15; there are 6 tokens: total, =, total, +, 15 and ;. The two lexemes total have the same category, identifier.', 'Spaces, line ends and comments separate tokens, but they are removed. A string literal such as "a + b" is one token.'] },
    { h: 'Patterns are regular expressions', p: ['An identifier in C begins with a letter or _, and then come letters, digits or _. As a regular expression this is [A-Za-z_][A-Za-z_0-9]*. An integer can be written as [0-9]+. The square brackets mean one character from this set.', 'Regular expressions can be turned into finite automata. So the scanner is a DFA that runs over the source text, and its time grows only linearly with the length of the text. Tools such as lex and flex build this DFA from the patterns.', 'Nested brackets are not regular. That is why a second phase with a stronger method is needed, the parser.'] },
    { h: 'Longest match, then first rule', p: ['Several tokens can begin at the same place. In count>=10, should the scanner give > or >=? Two rules decide. First, take the longest lexeme that matches any pattern. Second, if two patterns match the same longest lexeme, take the pattern that is listed first.', 'So >= is one token. int matches the keyword pattern and the identifier pattern with the same length. The keyword is listed first and wins. For integer, the identifier pattern matches 7 characters and the keyword pattern only 3, so it is an identifier.'] },
    { h: 'Example with a small scanner', p: ['The patterns are 1: a, 2: ab, 3: b+. The input is aabbb. At the first a only pattern 1 matches, because aa fits nothing. At the second a, pattern 2 matches ab, which is longer than a. Then bb is left for pattern 3. The output is 1, 2, 3.', 'The decision is made step by step from the left. The scanner does not search for the division with the fewest tokens.'], code: r`import re
patterns = ['a', 'ab', 'b+']
text, place, out = 'aabbb', 0, []
while place < len(text):
    best, number = 0, 0
    for i, p in enumerate(patterns, 1):
        m = re.compile(p).match(text, place)
        if m and len(m.group()) > best:
            best, number = len(m.group()), i
    out.append(number)
    place += best
print(out)`, lang: 'py', out: '[1, 2, 3]\n' },
    { h: 'Counting tokens in C', p: ['Separate the line from left to right with the longest match. In x = y--- z; the characters --- become -- and -. So the tokens are x, =, y, --, -, z and ;, which makes 7.', 'In printf("%d", i); there are 7 tokens: printf, (, "%d", the comma, i, ) and ;. The string counts once, and the comma counts too.'] },
    { h: 'Which phase finds which error?', p: ['The scanner knows only single tokens. It reports an illegal character, or a string literal without an end.', 'A missing bracket or semicolon is an error in the order of correct tokens. The parser finds it. An undeclared variable, or an operator used with the wrong type, is an error of meaning. The semantic analysis finds it with the help of the symbol table.', 'Be careful with whlie (x). The scanner sees no error. whlie is a correct identifier.'] },
  ],
  words: [['phase', 'one stage of the compiler'], ['token', 'a category, such as identifier or number'], ['lexeme', 'the characters of a token in the program'], ['pattern', 'the rule for the lexemes of a token'], ['longest match', 'take the longest lexeme that fits'], ['symbol table', 'stores the names and their types'], ['identifier', 'a name chosen by the programmer']],
  ask: [['How many tokens are in a[i] = b+++1; ?', '10: a, [, i, ], =, b, ++, +, 1 and ;.'], ['Both the pattern for if and the pattern for identifiers match if. Which one wins?', 'The one that is listed first, normally the keyword.'], ['Which phase reports an undeclared variable?', 'The semantic analysis.']],
},
parsing: {
  parts: [
    { h: 'From a row of tokens to a tree', p: ['The scanner gives a row of tokens. The parser decides whether this row can be derived from the grammar of the language, and builds the parse tree. The tree shows the structure: in 2 + 3 * 4 the product is a part of the sum.', 'There are two strategies. A top-down parser starts at the root and has to choose the right rule for each variable. A bottom-up parser starts at the leaves and has to recognise when a right side is complete. Both read from left to right, and usually look one token ahead.'] },
    { h: 'FIRST', p: ['A top-down parser has a variable A to replace, and sees the next token t. To choose a rule, it must know which tokens each right side can begin with.', 'FIRST(α) is the set of terminals with which a string derived from α can begin. If α can become empty, ε belongs to FIRST(α) too. For a right side XY: take FIRST(X) without ε, and if X can become ε, add FIRST(Y).', 'For the grammar below, F begins with id or (. T begins with F, and E begins with T. So FIRST(E) = FIRST(T) = FIRST(F) = {id, (}. Also FIRST(E′) = {+, ε} and FIRST(T′) = {*, ε}.'], lang: 'text', code: r`E  -> T E'
E' -> + T E' | ε
T  -> F T'
T' -> * F T' | ε
F  -> ( E ) | id` },
    { h: 'FOLLOW', p: ['When should the parser choose E′ → ε? Then E′ produces nothing, so the next token must be one that can stand directly after E′. FOLLOW(A) is the set of terminals that can come right after A. The end marker $ is always in FOLLOW of the start variable.', 'Look for A on the right sides. For B → αAβ, add FIRST(β) without ε to FOLLOW(A). If β is missing or can become ε, add FOLLOW(B) too.', 'Here FOLLOW(E) = { ), $ }: the bracket comes from F → ( E ). E′ stands at the end of a rule of E, so FOLLOW(E′) is the same. After T comes E′, so FOLLOW(T) = { +, ), $ }. After F comes T′, so FOLLOW(F) = { *, +, ), $ }. ε never belongs to a FOLLOW set.'] },
    { h: 'LL(1)', p: ['A grammar is LL(1) if the next token always decides the rule. For each pair of rules A → α | β two conditions must hold. FIRST(α) and FIRST(β) have nothing in common. And if one of them, say α, can become ε, then FIRST(β) and FOLLOW(A) have nothing in common.', 'For E′ we compare {+} with FOLLOW(E′) = { ), $ }: nothing in common. For T′ we compare {*} with { +, ), $ }: also fine. F has the separate sets { ( } and { id }. So this grammar is LL(1).', 'Left recursion, A → Aa | b, is never LL(1), because both rules can begin with b. Replace it by A → bA′ and A′ → aA′ | ε. Two rules with a common beginning, A → ab | ac, are also not LL(1). Take the common part out: A → aA′ and A′ → b | c.'] },
    { h: 'Bottom-up: shift and reduce', p: ['An LR parser has a stack and two main actions. Shift moves the next token onto the stack. Reduce replaces a right side on top of the stack by its left side. If you read the reductions backwards, you get a rightmost derivation.', 'The table shows id + id with E → E + id | id. The number of shifts is the number of tokens, here 3. The number of reductions is the number of rules used, here 2. This holds for every successful parse.'], pic: r`   stack       input       action
   $           id + id $   shift
   $ id        + id $      reduce E -> id
   $ E         + id $      shift
   $ E +       id $        shift
   $ E + id    $           reduce E -> E + id
   $ E         $           accept` },
    { h: 'When to reduce: four methods', p: ['The parser uses a DFA whose states contain items. An item is a rule with a dot that shows how much has been seen: E → E . + id. A dot at the end means that the right side is complete.', 'The methods differ in when they reduce a complete item A → α. LR(0) reduces whatever comes next. SLR(1) reduces only if the next token is in FOLLOW(A). LR(1) stores the exact allowed tokens in each item. LALR(1) merges those LR(1) states that differ only in these tokens, and so gets a table as small as that of SLR.', 'So LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ LR(1), if we compare the grammars that each can handle. Every LL(1) grammar is also LR(1).'] },
    { h: 'Conflicts', p: ['If a state allows both shift and reduce for the same token, it has a shift/reduce conflict. If two complete items allow a reduction for the same token, it has a reduce/reduce conflict.', 'A grammar belongs to a class if its table has no conflict. An ambiguous grammar always has one, whatever method is used, because a parser without conflicts finds exactly one tree. The opposite is not true: a grammar can have conflicts without being ambiguous.'] },
  ],
  words: [['FIRST(α)', 'terminals with which α can begin'], ['FOLLOW(A)', 'terminals that can come right after A'], ['$', 'the end of the input'], ['LL(1)', 'top-down, one token decides'], ['shift', 'move the next token onto the stack'], ['reduce', 'replace a right side by its left side'], ['item', 'a rule with a dot for the part already seen'], ['conflict', 'the table allows two actions']],
  ask: [['S → aSb | ε. What is FOLLOW(S)?', '{ b, $ }.'], ['Is that grammar LL(1)?', 'Yes. FIRST(aSb) = {a} and FOLLOW(S) = {b, $} have nothing in common.'], ['An input has 7 tokens. How many shifts does a successful LR parse make?', '7, one for each token.']],
},
sdt: {
  parts: [
    { h: 'The tree is not yet the result', p: ['The parse tree shows the structure of a program. But we want something from it: the value of an expression, its type, or machine instructions. Syntax-directed translation connects this work with the grammar. Each rule gets a small calculation, and the tree decides the order in which the calculations are done.'] },
    { h: 'Attributes and semantic rules', p: ['An attribute is a value attached to a node of the parse tree, for example E.val. A semantic rule belongs to a grammar rule, and says how an attribute is worked out from attributes of neighbouring nodes.', 'In E → E₁ + T the index only separates the two E. E is the parent, and E₁ is the child. For 6 + 2 * 5 the leaves give 6, 2 and 5. The node of the product gets 2 × 5 = 10, and the root gets 6 + 10 = 16.'], lang: 'text', code: r`E -> E1 + T    E.val = E1.val + T.val
E -> T         E.val = T.val
T -> T1 * F    T.val = T1.val * F.val
T -> F         T.val = F.val
F -> num       F.val = num` },
    { h: 'The grammar fixes the priority', p: ['Nothing in these rules says directly that * comes before +. It follows from the tree. T is below E, so a product is always complete before it is used in a sum. The left recursion E → E₁ + T makes + associate to the left: a + b + c means (a + b) + c.', 'GATE changes the meaning of the signs on purpose. Take E → E₁ # T with E.val = E₁.val * T.val, and T → T₁ @ F with T.val = T₁.val + F.val. The other rules stay the same. Now @ is an addition, and it binds more tightly.', 'So 2 # 3 @ 4 # 2 means (2 # (3 @ 4)) # 2 = (2 × 7) × 2 = 28. First put in the brackets according to the grammar, and then calculate.'], code: r`def T(s):
    return sum(int(x) for x in s.split('@'))
def E(s):
    value = 1
    for part in s.split('#'):
        value *= T(part)
    return value
print(E('2 # 3 @ 4 # 2'))`, lang: 'py', out: '28\n' },
    { h: 'Synthesised and inherited', p: ['An attribute is synthesised if it is worked out from the children. All the values above are of this kind. It is inherited if it is worked out from the parent or from siblings, that is, nodes with the same parent.', 'In the declaration int a, b; the type is known at the left, but the names stand in another part of the tree. So the type must be passed sideways and down: D → T L with L.type = T.type, and L → L₁ , id with L₁.type = L.type. L.type is inherited.'] },
    { h: 'In which order can we calculate?', p: ['Draw an arrow from each attribute to those that need it. This is the dependency graph. If it has no cycle, any topological order works: an order in which every arrow points forward. If it has a cycle, no order exists.', 'Two classes never have a cycle. In an S-attributed definition all attributes are synthesised. A bottom-up parser can work them out at each reduction. In an L-attributed definition, inherited attributes are also allowed, but only from the parent\'s inherited attributes and from siblings on the left. One walk from left to right is enough. Every S-attributed definition is also L-attributed.'] },
    { h: 'Actions that print', p: ['A translation scheme may contain actions inside the right sides, written in { }. They run when a walk through the tree, from left to right and into the depth, reaches their place.', 'Take E → E + T { print + }, T → T * F { print * } and F → num { print num }. For 6 + 2 * 5 the output is 6 2 5 * +. Each operator is printed after both of its parts. This is postfix notation.', 'The position of the action matters. An action in front, as in E → { print + } E + T, gives prefix notation: + 6 * 2 5.'] },
  ],
  words: [['attribute', 'a value attached to a node'], ['semantic rule', 'says how to work out an attribute'], ['synthesised', 'worked out from the children'], ['inherited', 'worked out from the parent or siblings'], ['dependency graph', 'shows which value needs which'], ['S-attributed', 'only synthesised attributes'], ['L-attributed', 'also inherited ones, from the parent and the left'], ['postfix', 'the operator stands after its two parts']],
  ask: [['Use the rules for # and @. What is 2 @ 1 # 4?', '(2 + 1) × 4 = 12.'], ['Is every S-attributed definition L-attributed?', 'Yes.'], ['What is (6 + 2) * 5 in postfix?', '6 2 + 5 *']],
},
runtime: {
  parts: [
    { h: 'What must exist while the program runs?', p: ['In the source text a variable is only a name. While the program runs, it needs a place in memory. For a recursive function one place is not enough, because several calls of the same function can be active at the same time. The compiler has to plan where each value will live, and how a call finds its way back. This plan is the runtime environment.'] },
    { h: 'Static area, stack and heap', p: ['Global and static variables exist during the whole run. Their addresses are fixed in the static area.', 'Local variables and parameters exist as long as their call is active. Calls end in reverse order, the last one first. So a stack fits exactly.', 'Memory from malloc exists until free is called, and this order is not known in advance. It is placed on the heap. This heap is a region of memory, and not the data structure with the same name.'] },
    { h: 'The activation record', p: ['Each call pushes an activation record, also called a stack frame. It contains the parameters, the local variables, the return address, and saved registers. It also holds the dynamic link, which is a pointer to the record of the caller. When the call returns, its record is popped.', 'The number of records on the stack is the number of calls that have started and not yet returned. This is the depth in the tree of calls, and not the total number of calls.', 'fib(4) makes 9 calls in total, but at most 4 records of fib are on the stack at once: fib(4), fib(3), fib(2), fib(1).'], code: r`#include <stdio.h>
int calls = 0, depth = 0, most = 0;
int fib(int n) {
  calls++; depth++;
  if (depth > most) most = depth;
  int f = n < 2 ? n : fib(n-1) + fib(n-2);
  depth--;
  return f;
}
int main(void) {
  fib(4);
  printf("%d calls, depth %d\n", calls, most);
}`, out: '9 calls, depth 4\n' },
    { h: 'Static and dynamic scoping', p: ['If a function uses a name that it does not declare, which variable is meant? With static scoping, look at the text: take the declaration in the nearest surrounding block. This can be decided before the program runs. C works like this.', 'With dynamic scoping, look at the calls: take the newest active declaration on the stack. Then the same function can use different variables, depending on who called it.', 'In the program, f uses x. In the text f is surrounded only by the global level, so static scoping gives 1, and C prints 1. With dynamic scoping, f would find the x of its caller g, and the result would be 5.'], code: r`#include <stdio.h>
int x = 1;
int f(void) { return x; }
int g(void) { int x = 5; return f(); }
int main(void) { printf("%d\n", g()); }`, out: '1\n' },
    { h: 'Passing parameters', p: ['Call by value: the parameter is a new variable that gets a copy of the value. Changes do not reach the caller. C always works like this. To change a variable of the caller, you pass its address, and the address itself is copied.', 'Call by reference: the parameter is another name for the caller\'s variable. Each change is seen at once.', 'Call by value-result: the value is copied in at the start, and the final value is copied back at the end.'] },
    { h: 'An example where all three differ', p: ['Reference and value-result differ when two parameters are the same variable. Let x = 4, let f(a, b) do a = a + 1 and then b = b + 10, and call f(x, x).', 'By value: only the copies change, so x = 4. By reference: a and b are both x. It becomes 5, and then 5 + 10 = 15. By value-result: the copies become a = 5 and b = 4 + 10 = 14. If they are copied back from left to right, x becomes 5 and then 14.', 'For such questions draw boxes for the variables. By reference there is only one box here, and by value-result there are three.'], pic: r`   method         a = a+1   b = b+10   x after
   value          a = 5     b = 14     4
   reference      x = 5     x = 15     15
   value-result   a = 5     b = 14     14` },
    { h: 'Functions inside functions', p: ['Some languages allow a function to be declared inside another one. The inner function may use the variables of the outer one. To find them, its record has a static link, which points to the record of the function that surrounds it in the text.', 'Do not mix up the two links. The dynamic link follows the calls and is used for returning. The static link follows the text and is used for finding variables with static scoping.'] },
  ],
  words: [['activation record', 'the memory of one call'], ['return address', 'where the caller continues'], ['dynamic link', 'points to the record of the caller'], ['static link', 'points to the record of the surrounding function'], ['static scoping', 'a name is resolved in the program text'], ['dynamic scoping', 'a name is resolved on the stack of calls'], ['value-result', 'copy in at the start, copy back at the end']],
  ask: [['f(n) calls only f(n - 1) and stops at f(0). How many records of f are on the stack at most for f(6)?', '7, for 6, 5, 4, 3, 2, 1 and 0.'], ['x = 2, and f(a, b) does a = a * 3, then b = b + a. What is x after f(x, x) by reference?', 'x = 6, and then 6 + 6 = 12.'], ['Where should data live that is created in a function and used after it returns?', 'On the heap.']],
},
};
