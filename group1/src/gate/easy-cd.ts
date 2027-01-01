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
threeaddress: {
  parts: [
    { h: 'A language in the middle', p: ['A compiler could translate the checked tree directly into machine code. But for 10 languages and 10 processors that would need 10 × 10 = 100 compilers. With one common language in the middle, 10 front parts and 10 back parts are enough, so 20 pieces of work. Besides, improvements can be made on the middle language once for all.', 'This middle language is called intermediate code. It should be simple, close to a machine, but without the details of any real processor.'] },
    { h: 'Three-address code', p: ['Each line contains at most one operator and at most three names: two operands and one result. Larger expressions are divided, and the results in between get new names t1, t2 and so on. Loops and branches become labels and jumps.', 'For an expression, the number of lines is the number of operators that must be worked out. x = a + b * c - d has three operators, so three lines: t1 = b * c, t2 = a + t1, x = t2 - d.', 'The loop below adds the items of an array a, where each item takes 4 bytes. a[t1] means the item that lies t1 bytes after the start of a.'], lang: 'text', code: r`while (i < n) { s = s + a[i]; i = i + 1; }

L1: if i >= n goto L2
    t1 = i * 4
    t2 = a[t1]
    s  = s + t2
    i  = i + 1
    goto L1
L2:` },
    { h: 'How the lines are stored', p: ['A quadruple has four fields: operator, operand 1, operand 2 and result. A triple has no field for the result. Another line refers to it by the number of the line, such as (1).', 'Triples save space. But if the compiler moves a line, all numbers that refer to it become wrong. Indirect triples solve this with a separate list of pointers that gives the order. Then only the list is changed. Quadruples can be moved easily, because they refer to names.'], pic: r`   x = a + b * c

   quadruples             triples
   *  b  c   t1           (1)  *  b  c
   +  a  t1  x            (2)  +  a  (1)
                          (3)  =  x  (2)` },
    { h: 'The DAG: equal parts once', p: ['In the tree of an expression, every operator and every name is a node. If a part appears twice, it is there twice. In a DAG, a directed acyclic graph, equal parts share one node. So the DAG shows what has to be worked out only once.', 'Example: (a * b + c) * (a * b + c) - a * b. The leaves are a, b and c. Then there is one node each for a * b, for a * b + c, for the product and for the minus. That makes 7 nodes, while the tree has 15. The DAG has 4 inner nodes, so 4 lines of code are enough.', 'Two parts are equal only if no operand has been changed in between.'], code: r`import ast
nodes, tree = {}, 0
def visit(e):
    global tree
    tree += 1
    if isinstance(e, ast.Name):
        key = e.id
    else:
        key = (type(e.op).__name__, visit(e.left), visit(e.right))
    return nodes.setdefault(key, len(nodes))
visit(ast.parse('(a*b + c)*(a*b + c) - a*b').body[0].value)
print(tree, len(nodes))`, lang: 'py', out: '15 7\n' },
    { h: 'The address of an array item', p: ['Memory is one long row of bytes. A table with several rows and columns must be stored in this row. C stores it row by row. Let the table have cols columns, let counting begin at 0, and let an item take w bytes.', 'Before a[i][j] there are i full rows with cols items each, and then j items. So the address is base + (i × cols + j) × w. For int a[10][20] from address 1000 with w = 4, a[3][5] lies at 1000 + (60 + 5) × 4 = 1260.', 'If the table is stored column by column, exchange the roles: base + (j × rows + i) × w, here 1000 + (50 + 3) × 4 = 1212. If counting begins at 1, use i - 1 and j - 1 instead.'] },
    { h: 'Conditions and open jumps', p: ['In p && q, the second part is not tested if p is false, because the result is already certain. This is called short-circuit evaluation. The compiler translates it into jumps: if p is false, jump behind the body, and if q is false, jump there too.', 'While the compiler writes such a jump, it does not yet know the target line. It leaves the place empty and remembers it in a list. When the target is known, all places in the list are filled in. This is called backpatching, and it makes a second pass over the code unnecessary.'] },
    { h: 'SSA form', p: ['In static single assignment form, every name is written by only one line of the text. Each write gets a new number: x = 1; x = x + 2 becomes x₁ = 1; x₂ = x₁ + 2. Now each use shows exactly which write it belongs to, and many improvements become easy.', 'Where two branches meet, the value can come from either of them. There a φ function is placed. In the example x is written once before the branch and once inside. Behind it, x₃ = φ(x₁, x₂) takes the value of the way that was really used.'], lang: 'text', code: r`x = 1              x1 = 1
if p goto L        if p goto L
x = 2              x2 = 2
L: y = x + x       L: x3 = phi(x1, x2)
                   y1 = x3 + x3` },
  ],
  words: [['intermediate code', 'the language between tree and machine code'], ['quadruple', 'operator, two operands and a result'], ['triple', 'the same without a name for the result'], ['DAG', 'an expression tree in which equal parts are shared'], ['short circuit', 'the second condition is tested only if needed'], ['backpatching', 'filling in the targets of jumps later'], ['SSA', 'every name is written by only one line'], ['φ function', 'chooses a value where two ways meet']],
  ask: [['How many lines does x = (a + b) * (a + b) need if a + b is worked out once?', '2: t1 = a + b and x = t1 * t1.'], ['How many nodes has the DAG of a * b + a * b?', '4: a, b, a * b and the +.'], ['Why are triples hard to move?', 'Other lines refer to them by their number.']],
},
localopt: {
  parts: [
    { h: 'Better code with the same result', p: ['A direct translation often does unnecessary work. It computes the same value twice, or computes constants again in each round of a loop. An optimiser changes the intermediate code so that it runs faster or becomes shorter. The result of the program must stay the same for every input.', 'To change lines safely, the compiler must know which lines are always executed together. So it first divides the code into blocks.'] },
    { h: 'Basic blocks', p: ['A basic block is a row of lines that is entered only at the first line and left only at the last. If the first line runs, all the others run too.', 'The first line of a block is called its leader. There are three kinds of leaders: the first line of the code, every line that is the target of a jump, and every line directly after a jump. Each block goes from its leader to the line before the next leader. So the number of blocks is the number of leaders.', 'In the code below, the targets are 3, 7 and 9. The lines after jumps are 4, 6 and 9. With line 1 this gives the leaders 1, 3, 4, 6, 7 and 9, so 6 blocks.'], lang: 'text', code: r`1  s = 0
2  i = 1
3  if i > n goto 9
4  t = i * i
5  if t > 50 goto 7
6  s = s + t
7  i = i + 1
8  goto 3
9  return s` },
    { h: 'The flow graph', p: ['The blocks are the nodes of the flow graph. An arrow from X to Y means that Y can run directly after X. A block that ends with a conditional jump has two arrows out: to the target and to the next block. A block that ends with goto has one. A block without a jump at its end has one arrow to the next block.', 'Here the arrows are B1 → B2, B2 → B3, B2 → B6, B3 → B4, B3 → B5, B4 → B5 and B5 → B2, together 7. The arrow B5 → B2 goes back and closes the loop. It is called a back edge.'], pic: r`   B1 {1,2}
    |
    v
   B2 {3} ---------> B6 {9}
    |   ^
    v   |
   B3 {4,5} --+      B3 -> B5 if t > 50
    |   |     |
    v   |     |
   B4 {6}     |
    |   |     |
    v   |     |
   B5 {7,8} <-+      B5 -> B2: back edge` },
    { h: 'The usual improvements', p: ['Constant folding: 3 * 4 is replaced by 12 while compiling. Constant propagation: after a = 5, later uses of a become 5. Copy propagation: after x = y, use y instead of x.', 'Common subexpression elimination: if a + b has been computed and neither a nor b has changed, use the old result. Dead code elimination: remove a line whose result nobody uses. Strength reduction: replace an operation by a cheaper one, such as x * 8 by x << 3.', 'Loop-invariant code motion: if a line gives the same value in every round, move it in front of the loop.'] },
    { h: 'One improvement opens the next', p: ['Take the block below, and let only e be used later. Propagation and folding give b = 20. Then c and d are both x + 20, a common subexpression, so d can be replaced by c. Now a, b and d are not used any more, so they are dead. Two lines are left instead of five.', 'The program compares both versions for many values. This is a good test but not a proof. The proof is that each single step keeps all values that are still needed.'], code: r`def before(x):
    a = 5
    b = a * 4
    c = x + b
    d = x + 20
    return c * d

def after(x):
    c = x + 20
    return c * c

print(all(before(x) == after(x) for x in range(-500, 500)))`, lang: 'py', out: 'True\n' },
    { h: 'How many registers does an expression need?', p: ['Assume that every value must be in a register before it is used, and that nothing may be stored in memory in between. Work from the leaves upwards. A leaf needs 1 register. If the two sides of an operator need different numbers, do the harder side first. Its result then occupies one register, and the other side still has enough. So the node needs the larger number.', 'If both sides need k, one result must be kept while the other side is computed with k registers. So the node needs k + 1. This is the method of Sethi and Ullman.', 'Example: a + b needs 2, and c + d needs 2, so (a + b) * (c + d) needs 3. But (a + b) * c needs only 2.'] },
    { h: 'Local, global, peephole', p: ['Improvements inside one basic block are called local. Global ones look at the whole flow graph, and need the data flow analysis of the next lesson.', 'Peephole optimisation works on the finished machine code. It looks at a few neighbouring lines at a time and replaces them by better ones, for example a jump to the very next line by nothing at all.'] },
  ],
  words: [['basic block', 'lines that always run together'], ['leader', 'the first line of a basic block'], ['flow graph', 'blocks and the possible ways between them'], ['constant folding', 'computing with constants while compiling'], ['common subexpression', 'a value that has already been computed'], ['dead code', 'lines whose result nobody uses'], ['strength reduction', 'a cheaper operation with the same result'], ['loop-invariant', 'the same in every round of the loop']],
  ask: [['Is the line after a goto a leader, even if no jump leads to it?', 'Yes. Every line directly after a jump is a leader.'], ['x * 4 becomes x << 2. What is this called?', 'Strength reduction.'], ['How many registers does (a + b) * (c * d) + e need?', '3. The product needs 3 and e needs 1, so the larger number counts.']],
},
dataflow: {
  parts: [
    { h: 'Questions about all possible runs', p: ['May the compiler remove this line? Only if nobody reads its result later. May it replace x by 5? Only if no other write of x can come before. Such questions concern all ways through the flow graph, also those with loops.', 'Data flow analysis answers them without running the program. It computes a set for each place in the code, with one simple equation for each line, and joins the sets where ways meet.'] },
    { h: 'Live variables', p: ['A variable is live at a place if its present value may still be read later, before it is overwritten. Whether this is so depends only on what comes later. So we work backwards, from the end to the beginning.', 'For one line: live before = read ∪ (live after - written). The line destroys the old value of the variable that it writes, so this old value is not needed before. But everything that the line reads is needed. Therefore the variables that are read are added last. In x = x + 1, x is live before the line.'] },
    { h: 'Example without a jump', p: ['Start below the last line, where nothing is live. Line 4 reads c, so {c} is live before it. Line 3 writes c and reads b and a: {a, b}. Line 2 writes b and reads a and x: {a, x}. Line 1 writes a and reads x and y: {x, y}.', 'At no place are more than 2 variables live. Variables that are live at the same time need different registers. So we need at least 2 here, and 2 are enough, although there are 5 names. Here a can take the register of y, and b can take the register of x.'], pic: r`                       live before the line
   1  a = x + y        x y
   2  b = a * x        a x
   3  c = b + a        a b
   4  return c         c` },
    { h: 'Branches and loops', p: ['If several lines can come next, a value is needed if it is needed on at least one of these ways. So live after is the union of the sets of all next lines.', 'With a loop, line 2 depends on line 3, and line 3 depends in the end on line 2 again. We start with empty sets and apply the equations until nothing changes. This always ends, because the sets can only grow, and there are only finitely many variables.', 'Before line 1 only n and k are live, because i is written there.'], code: r`# 1 i = 0   2 if i >= n goto 5   3 i = i + k
# 4 goto 2   5 return i
read  = {1: set(), 2: {'i','n'}, 3: {'i','k'}, 4: set(), 5: {'i'}}
write = {1: {'i'}, 2: set(), 3: {'i'}, 4: set(), 5: set()}
after = {1: [2], 2: [3, 5], 3: [4], 4: [2], 5: []}
live = {line: set() for line in read}
changed = True
while changed:
    changed = False
    for x in [5, 4, 3, 2, 1]:
        out = set().union(*[live[y] for y in after[x]])
        new = read[x] | (out - write[x])
        if new != live[x]:
            live[x], changed = new, True
for x in live:
    print(x, sorted(live[x]))`, lang: 'py', out: "1 ['k', 'n']\n2 ['i', 'k', 'n']\n3 ['i', 'k', 'n']\n4 ['i', 'k', 'n']\n5 ['i']\n" },
    { h: 'Reaching definitions', p: ['A definition of x is a line that writes x. It reaches a place if there is a way from it to this place on which x is not written again. Here the past counts, so we go forwards. Where ways meet, we take the union, because one way is enough.', 'For one line: after = own definition ∪ (before - all other definitions of the same variable).', 'If exactly one definition reaches a use, and it is x = 5, then x can be replaced by 5. If no definition can reach it, x has no value there, and the compiler can warn you.'] },
    { h: 'Available expressions', p: ['An expression such as a + b is available at a place if it has been computed on every way to this place, and neither a nor b has been written since. Then it need not be computed again.', 'We go forwards, as with reaching definitions. But "on every way" needs the intersection where ways meet. If the left branch computes a + b and the right one does not, a + b is not available behind them.'] },
    { h: 'The pattern behind all of them', p: ['Two questions describe each analysis. Does the past or the future decide? This gives the direction. Is one way enough, or must it hold on every way? This gives union or intersection.', 'An expression is very busy if it will be computed on every way that follows, before its operands change. So this analysis goes backwards and takes the intersection.'], pic: r`                     some way      every way
                     (union)       (intersection)
   past, forwards    reaching      available
                     definitions   expressions
   future,           live          very busy
   backwards         variables     expressions` },
  ],
  words: [['live', 'the present value may still be read'], ['definition', 'a line that writes a variable'], ['reaches', 'can still be the last write here'], ['available', 'computed on every way and still valid'], ['union', 'for "on some way"'], ['intersection', 'for "on every way"'], ['fixed point', 'the state in which nothing changes any more']],
  ask: [['After a line a = b + 1, the live variables are a and c. What is live before it?', 'b and c.'], ['A line writes x, and x is not live after it. What may the compiler do?', 'Remove the line, if it does nothing else.'], ['Which analysis goes forwards and uses the intersection?', 'Available expressions.']],
},
};
