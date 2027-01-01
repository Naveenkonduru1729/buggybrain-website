import type { Easy } from './easy';
const r = String.raw;
export const EASY_CE: Record<string, Easy> = {
staticindet: {
  parts: [
    { h: 'Can we find the forces at all?', p: ['A stool with three legs stands firmly on every floor, and the three laws of balance tell us how much each leg carries. A chair with four legs is different. If one leg is a little short, it carries nothing. So its force depends on tiny lengths, and balance alone cannot give it.', 'A structure is statically determinate if the equations of balance are enough to find all forces. If there are more unknown forces than equations, it is indeterminate. The difference D is the degree of static indeterminacy. Before we calculate, we must know D.'] },
    { h: 'Counting for one beam', p: ['In a plane a body has three equations: forces to the side, forces up and down, and moments. Each support gives unknown forces. A roller gives 1, because it only holds up. A pin gives 2. A fixed end gives 3: two forces and a moment.', 'A beam on a pin and a roller has 2 + 1 - 3 = 0, so it is determinate. A beam fixed at both ends has 6 - 3 = 3.'] },
    { h: 'Trusses', p: ['A truss is made of straight bars that are joined by pins, with the loads at the joints. Then no bar is bent. Each bar only pulls or pushes along its own line, so it brings one unknown.', 'With m bars and r support forces there are m + r unknowns. At each pin the forces must balance in two directions. So j joints give 2j equations, and D = m + r - 2j. The truss in the picture has 9 bars, 6 joints and 3 support forces: D = 9 + 3 - 12 = 0.'], pic: r`   o--------o--------o
   | \      |      / |
   |   \    |    /   |
   |     \  |  /     |
   o--------o--------o
   ^                 ^
   pin               roller` },
    { h: 'D = 0 is not always safe', p: ['Take the same truss, but put both slanted bars into the left room, crossing each other, and none into the right room. The number of bars is still 9, so D is still 0. But the right room is an empty rectangle with pins, and it folds. The left room has one bar too many.', 'So D below 0 means that the structure moves. D = 0 means that it can be right, and we still look at the shape.'] },
    { h: 'Frames', p: ['In a frame the bars are joined stiffly. Each bar can carry a force along it, a shear force and a moment. These are 3 unknowns for each bar. Each joint now has 3 equations. So D = 3m + r - 3j. An inner hinge between two bars cannot carry a moment. This is one more equation, so D falls by 1.', 'A portal has 2 columns and 1 beam, both feet fixed: 9 + 6 - 12 = 3. The program counts some cases.'], code: r`def truss(m, r, j): return m + r - 2*j
def frame(m, r, j, hinges=0): return 3*m + r - 3*j - hinges
print("truss", truss(9, 3, 6))
print("portal, fixed feet", frame(3, 6, 4))
print("portal, pinned feet", frame(3, 4, 4))
print("fixed feet, one hinge", frame(3, 6, 4, 1))`, lang: 'py', out: 'truss 0\nportal, fixed feet 3\nportal, pinned feet 1\nfixed feet, one hinge 2\n' },
    { h: 'Counting movements', p: ['The kinematic indeterminacy counts how many ways the joints can move. In a plane a free joint has 3: to the side, up and down, and turning. A fixed foot has none. So the two upper joints of the portal have 6.', 'Bars hardly change their length when they are bent. If we say that they keep it, each of the 3 bars takes one movement away. Three are left: two turns and one common movement to the side, the sway.'] },
    { h: 'Finding bar forces', p: ['Look first for bars without force. If only two bars meet at a joint, not in one line, and no load acts there, both forces are zero, because neither can balance the other.', 'For one bar in the middle use a cut. Example: a truss girder spans 16 m and is 3 m high, with 60 kN in the middle. Each support carries 30 kN. Cut next to the middle and take moments about the joint at which the other two cut bars meet, in the middle of the span: 30 × 8 = 240 kN m. The cut chord has the arm 3 m, so its force is 240/3 = 80 kN. The lower chord pulls, the upper chord pushes.'] },
  ],
  words: [['determinate', 'balance alone gives all forces'], ['degree of indeterminacy D', 'unknown forces minus equations'], ['truss', 'bars with pins that only pull or push'], ['frame', 'bars that are joined stiffly'], ['kinematic indeterminacy', 'the number of free joint movements'], ['sway', 'the movement of a frame to the side'], ['chord', 'the long upper or lower bar of a truss']],
  ask: [['A plane truss has 13 bars, 8 joints and 3 support forces. What is D?', '13 + 3 - 16 = 0.'], ['A beam is fixed at one end and lies on a roller at the other. What is D?', '3 + 1 - 3 = 1.'], ['Three bars meet at a joint without load. Two of them lie in one line. What is the force in the third?', 'Zero. Nothing can balance it.']],
},
energymethods: {
  parts: [
    { h: 'How far does this one point move?', p: ['A bridge must not hang down too far, even if it is strong enough. Often we need the movement of only one point. It is long work to find the whole bent shape first. Energy gives the movement of this point directly.'] },
    { h: 'Energy in a bar and in a beam', p: ['Press a spring slowly. The force grows from 0 to P while the end moves by δ, so the work is ½Pδ. It is stored in the spring. A bar with the length L, the area A and the modulus E becomes longer by PL/(AE). So it stores U = P²L/(2AE).', 'A short piece dx of a beam with the bending moment M turns by M dx/(EI), where I is the second moment of area. So it stores M² dx/(2EI), and the whole beam stores U = ∫M²/(2EI) dx.'] },
    { h: 'Castigliano’s theorem', p: ['If the load P grows by a little, the energy grows by the work of this extra load on the movement: dU = δ dP. So δ = ∂U/∂P, the movement at P in the direction of P. This holds for elastic structures with small movements.', 'Example: a cantilever with P at its free end. At the distance x from the end M = Px. U = ∫P²x²/(2EI) dx = P²L³/(6EI). So δ = PL³/(3EI).'] },
    { h: 'The unit load', p: ['Now put a load of 1 at the place and in the direction that you want to know. It causes bar forces p or moments m. Then the real loads come. The point moves by δ, so the load 1 does the work 1 × δ. Inside, each p moves with the change of length PL/(AE) of its bar. Work outside equals work inside.', 'So for a truss δ = Σ P p L/(AE), and for bending δ = ∫ M m/(EI) dx. There is no ½, because the load 1 was there with its full size from the start. To find a turning angle use a moment of 1.'] },
    { h: 'A truss as an example', p: ['Two bars of 5 m form a roof with a height of 4 m. At the top hangs a load of 48 kN. Up and down: 2F × 4/5 = 48, so each bar is pushed with 30 kN, P = -30. For a load of 1 it is p = -0.625. AE = 75,000 kN. The program adds both bars.'], pic: r`             48 kN
               |
               v
               o
      5 m    /   \    5 m
           /       \
         /           \     4 m high
       o               o
       ^   3 m   3 m   ^`, code: r`AE = 75000                        # kN
bars = [(-30, -0.625, 5), (-30, -0.625, 5)]   # P, p, L
d = sum(P * p * L / AE for P, p, L in bars)
print(round(d * 1000, 2), "mm down")`, lang: 'py', out: '2.5 mm down\n' },
    { h: 'A frame: add all parts', p: ['A column of 4 m is fixed at its foot. From its top an arm of 1 m goes to the side and carries 12 kN at its end. EI = 16,000 kN m² everywhere. How far does the end go down?', 'The arm gives PL³/(3EI) = 12/48,000 m = 0.25 mm. In the column M is 12 kN m everywhere, and m from the load 1 is 1 m. So ∫Mm/(EI) dx = 12 × 1 × 4/16,000 m = 3 mm. Together 3.25 mm. Who forgets the column gets a completely wrong result.'] },
    { h: 'Maxwell, and extra supports', p: ['Put a load of 1 at A and look at B: δ = ∫ m_A m_B/(EI) dx. Put it at B and look at A: the same integral. So both movements are equal. This is the law of Maxwell.', 'Energy also finds the force X of an extra support. The support does not move, so ∂U/∂X = 0. Example: a cantilever with the load w per metre is propped at its end. Without the prop the end sinks by wL⁴/(8EI), and the prop lifts it by XL³/(3EI). Both are equal, so X = 3wL/8.'] },
  ],
  words: [['strain energy U', 'energy stored in a bent or stretched body'], ['Castigliano', 'δ = ∂U/∂P'], ['unit load', 'a load of 1 at the point you want to know'], ['law of Maxwell', 'A moves B as much as B moves A'], ['flexural rigidity EI', 'how hard a beam is to bend'], ['least work', '∂U/∂X = 0 for an extra support force']],
  ask: [['You want to know how much a point of a beam turns. What do you put there?', 'A moment of 1.'], ['15 kN at A move B by 4 mm. How much does 15 kN at B move A?', '4 mm.'], ['A bar has P = 20 kN, p = 1, L = 3 m and AE = 60,000 kN. What does it add to δ?', '60/60,000 m = 1 mm.']],
},
influencelines: {
  parts: [
    { h: 'The load moves, the question stays', p: ['A train rolls over a bridge. At one chosen place of the bridge the bending moment is small at first, then it grows, then it falls again. Where must the train stand so that this moment is the largest? And how large is it?', 'A bending moment diagram is like a photo: the load stands still, and we see all places. An influence line looks at one fixed place, and the load of 1 walks over the whole beam. Above each place of the load we draw the value at the fixed place.'] },
    { h: 'The line for a support force', p: ['A simple beam has the span L. A load of 1 stands at the distance x from the left support. Moments about the right support give R = (L - x)/L. So the line is straight: 1 if the load stands on the left support, and 0 if it stands on the right one.'] },
    { h: 'The line for a bending moment', p: ['Choose a section with the distance a from the left and b from the right support, a + b = L. If the load is to the right of the section, look at the left part: only the left support acts there, so M = R × a. This is a straight line that grows towards the section. From the other side it is the same. So the line is a triangle.', 'With the load on the section, R = b/L, and the height is ab/L. Its unit is the metre, because it is a moment for each unit of load.'], pic: r`   L = 8 m, section at a = 2 m, b = 6 m

          1.5 m
            *
          *       *
        *               *
      *                       *
    =================================
    ^       ^                       ^
   left   section               right` },
    { h: 'The line for a shear force', p: ['Take the same section. If the load is on the right, the shear there is R. If the load is on the left, it is R - 1. So both parts are pieces of parallel straight lines: from 0 to -a/L, then a jump of 1 to +b/L, then back to 0. For the largest shear an even load stands only on the long part, not on the whole beam.'] },
    { h: 'How to use the line', p: ['Each load is multiplied with the height of the line under it. All results are added. For an even load w, take w times the area under the line.', 'Example with the picture: a wheel of 30 kN stands on the section, and one of 20 kN stands 3 m to its right. There the height is 1.5 × 3/6 = 0.75 m. M = 30 × 1.5 + 20 × 0.75 = 60 kN m. An even load of 10 kN/m on the whole beam gives 10 × ½ × 8 × 1.5 = 60 kN m.'] },
    { h: 'The largest moment of all', p: ['Two wheels of 50 kN and 30 kN, 4 m apart, roll over 12 m. Where is the largest moment, and where do the wheels stand? It is under a wheel, because between the wheels the moment changes along a straight line.', 'The result of a short calculation is this rule: the middle of the beam lies halfway between this wheel and the resultant of all loads. Here the resultant of 80 kN is 30 × 4/80 = 1.5 m away from the heavy wheel. So the heavy wheel stands 0.75 m before the middle, at 5.25 m. The program tries all places.'], code: r`L = 12
def moment(x):            # under the 50 kN wheel at x
    left = (50 * (L - x) + 30 * (L - x - 4)) / L
    return left * x
best = max((moment(i / 100), i / 100) for i in range(801))
print("largest", round(best[0], 2), "kN m at", best[1], "m")
print("wheel in the middle:", moment(6), "kN m")`, lang: 'py', out: 'largest 183.75 kN m at 5.25 m\nwheel in the middle: 180.0 kN m\n' },
    { h: 'The line without calculation', p: ['Müller-Breslau found a short way. Take away the force that you look for, and move the structure there by 1. Its new shape is the influence line. Reason: the work of the force R on the way 1 and the work of the load 1 on its way y must balance, so R = y.', 'For a moment, put a hinge into the section and bend it by an angle of 1. In a determinate structure the parts stay straight. In an indeterminate one they bend, so the line is curved.'] },
  ],
  words: [['influence line', 'value at one fixed place for each place of the load 1'], ['ordinate', 'the height of the line at a place'], ['section', 'the place that we look at'], ['resultant', 'one force that replaces several forces'], ['Müller-Breslau', 'the shape after a movement of 1 is the influence line'], ['absolute largest moment', 'the largest for all places of load and section']],
  ask: [['L = 9 m, the section is 3 m from the left. How high is the moment line?', '3 × 6/9 = 2 m.'], ['10 kN/m cover this whole beam. What is the moment at the section?', '10 × ½ × 9 × 2 = 90 kN m.'], ['An influence line is curved. What do you know about the beam?', 'It is indeterminate.']],
},
momentdist: {
  parts: [
    { h: 'Stiff ends help to carry', p: ['A beam that lies freely on two walls carries the whole bending in its middle. If its ends are held tightly, they also take a part, and the beam hangs down 5 times less under an even load. Nearly all concrete buildings are built like this. But they are indeterminate, so balance alone does not give the moments. Moment distribution finds them by hand, step by step.'] },
    { h: 'First step: hold all joints', p: ['Imagine that every joint is held so that it cannot turn. Each loaded beam then has fixed end moments. For an even load w they are wL²/12, for a load P in the middle PL/8.', 'For the even load the middle has wL²/24. Together this is wL²/8, the same as in the simple beam. The fixed ends only move the bending from the middle to the ends.'] },
    { h: 'Second step: let one joint turn', p: ['At a joint the moments of the two sides are usually not equal. Let the joint go, and it turns by an angle θ. All bars at the joint turn with it. To turn the end of a bar by 1 needs the stiffness k = 4EI/L, if the far end is fixed. So a bar answers with kθ.', 'All answers together are Σk θ. So each bar takes the share k/Σk of the leftover moment. A short, thick bar takes more. The shares at a joint add up to 1.'] },
    { h: 'Third step: carry over', p: ['If one end of a bar turns and the far end is fixed, the far end gets a moment 2EIθ/L. This is half of 4EIθ/L. So half of each share is carried over to the far end.', 'If the far end is a pin, it can take no moment. Then nothing is carried over, and the stiffness is only 3EI/L. Reason: the far end turns back by θ/2, which takes 2EI/L × θ/2 = EIθ/L away.'] },
    { h: 'A full example', p: ['A beam runs over A, B and C. A and C are fixed, EI is equal. AB is 6 m long with 10 kN/m: 10 × 36/12 = 30 kN m. BC is 4 m long with 40 kN in its middle: 40 × 4/8 = 20 kN m. The stiffnesses are as 1/6 to 1/4, so the shares are 0.4 and 0.6.', 'We count a moment that turns the beam end clockwise as plus. At B there is +30 and -20, so +10 is left over. The joint takes -10: -4 to AB and -6 to BC. Half goes on to A and C. At B both sides now have 26 kN m, so the joint is in balance. Only B could turn, so one round is enough. With more free joints, repeat.'], pic: r`                A       B       B       C
   share                0.4     0.6
   held       -30.0   +30.0   -20.0   +20.0
   let go              -4.0    -6.0
   carry       -2.0                    -3.0
   ----------------------------------------
   sum        -32.0   +26.0   -26.0   +17.0` },
    { h: 'The same with equations', p: ['In the slope deflection method the turning θ of each joint is the unknown. Here 4EIθ/6 + 4EIθ/4 = -10 gives EIθ = -6. The program puts this in and finds the same moments. Methods with movements as unknowns are called displacement methods. In the force method the extra support forces are the unknowns.'], code: r`EIt = -10 / (4/6 + 4/4)
print("EI theta", round(EIt, 2))
print("A", round(-30 + 2/6 * EIt, 2), " B", round(30 + 4/6 * EIt, 2))
print("B", round(-20 + 4/4 * EIt, 2), " C", round(20 + 2/4 * EIt, 2))`, lang: 'py', out: 'EI theta -6.0\nA -32.0  B 26.0\nB -26.0  C 17.0\n' },
    { h: 'When a support sinks', p: ['If one end of a fixed beam sinks by δ, both ends get the moment 6EIδ/L², even without any load. Example: EI = 30,000 kN m², L = 6 m, δ = 5 mm. 6 × 30,000 × 0.005/36 = 25 kN m. A determinate beam would only lie a little slanted and feel nothing.', 'Frames with uneven loads also move to the side. This sway needs a second round.'] },
  ],
  words: [['fixed end moment', 'the moment at an end that cannot turn'], ['stiffness k', 'moment that turns a bar end by 1'], ['distribution factor', 'the share k/Σk of one bar'], ['carry over', 'half of the moment goes to a fixed far end'], ['slope deflection', 'method with turnings as unknowns'], ['sway', 'movement of a frame to the side']],
  ask: [['A beam of 6 m is fixed at both ends and carries 8 kN/m. What is the end moment?', '8 × 36/12 = 24 kN m.'], ['Two bars meet at a joint with the stiffnesses 300 and 100. What is the share of the first one?', '300/400 = 0.75.'], ['How much is carried over to a pin?', 'Nothing.']],
},
archescables: {
  parts: [
    { h: 'To carry without bending', p: ['A beam bends, and only its upper and lower sides work hard. The material in the middle is hardly used. For long distances this is too heavy. A cable only pulls, and an arch mostly pushes. Then the whole section works. So they reach much further than beams of the same weight.'] },
    { h: 'The force in a cable', p: ['A cable cannot hold against bending. So its bending moment is 0 at each point, and it takes the shape that makes this possible. Let an even load w, counted for each metre of the span L, hang on it. d is the dip, the distance from the supports down to the lowest point.', 'Cut the cable at the lowest point. There it is level, so only the horizontal force H acts. Take moments about one support for this half: H d = (wL/2) × (L/4). So H = wL²/(8d). A flat cable has a small d and therefore a very large force.'], pic: r`   |\                         /|
   | \                       / |
   |   \                   /   |  d
   |      \             /      |
   |         ` + '`-.___.-´' + r`         |
         | | | | | | | | |  w
         v v v v v v v v v` },
    { h: 'The largest pull', p: ['H is the same everywhere, because the load only acts downwards. At the tower the cable must also hold V = wL/2. So its pull there is T = √(H² + V²), the largest one. In the middle it is only H.', 'Example: w = 12 kN/m, L = 60 m, d = 6 m. H = 12 × 3600/48 = 900 kN, V = 360 kN, T = √(900² + 360²) = 969 kN. The cable is a little longer than the span: L + 8d²/(3L) = 60 + 1.6 = 61.6 m.'] },
    { h: 'Turn it over: the arch', p: ['Turn the cable over, and all pulls become pushes. Under its even load a parabolic arch has no bending. This is why stone, which is strong only against pushing, can make a bridge. But an arch also pushes its feet outwards with the thrust H.', 'In an arch with three hinges, two at the feet and one at the top, the moment at the top is 0. This one extra equation makes it determinate. For the even load we get the same formula, H = wL²/(8h), where h is the rise.'] },
    { h: 'The moment in an arch', p: ['At a place x the arch has the height y. The thrust H acts at the foot, so it has the arm y and works against the bending. So M = M_beam - Hy, where M_beam is the moment in a simple beam with the same load. For a parabola y = 4hx(L - x)/L².', 'Example: L = 24 m, h = 6 m, one load of 48 kN at 6 m from the left foot. The right foot carries 12 kN and the left one 36 kN. The right half has no load. Moments about the top hinge: H × 6 = 12 × 12, so H = 24 kN. Under the load y = 4.5 m, so M = 36 × 6 - 24 × 4.5 = 108 kN m. In a beam it would be 216.'], code: r`L, h, W, a = 24, 6, 48, 6
VB = W * a / L;  VA = W - VB
H = VB * (L/2) / h
print("VA", VA, " VB", VB, " H", H)
for x in (6, 12, 18):
    beam = VA*x - W*max(0, x - a)
    y = 4*h*x*(L - x) / L**2
    print(x, "m: beam", beam, " arch", beam - H*y)`, lang: 'py', out: 'VA 36.0  VB 12.0  H 24.0\n6 m: beam 216.0  arch 108.0\n12 m: beam 144.0  arch 0.0\n18 m: beam 72.0  arch -36.0\n' },
    { h: 'Arches with fewer hinges', p: ['Without the hinge at the top, the arch is indeterminate once. H then follows from the condition that the feet do not move apart. For a semicircle with the load W at the top the result is H = W/π. An arch without any hinge is indeterminate 3 times.', 'If it becomes warm, the three-hinged arch only rises a little, without stress from bending. The two-hinged arch cannot move freely, so it gets stress.'] },
    { h: 'Two shapes', p: ['The load of a bridge deck is even along the span, and the cable takes the shape of a parabola. The own weight of a cable is even along the cable itself. This gives another curve, the catenary. If the dip is small, both are nearly equal, and we use the parabola.'] },
  ],
  words: [['span L', 'distance between the supports'], ['dip d', 'how deep a cable hangs'], ['rise h', 'height of an arch'], ['thrust H', 'horizontal force at the feet of an arch'], ['three-hinged arch', 'determinate, with hinges at the feet and the top'], ['parabola', 'shape for a load that is even along the span'], ['catenary', 'shape of a cable under its own weight']],
  ask: [['A cable spans 40 m, the dip is 5 m, w = 6 kN/m. What is H?', '6 × 1600/40 = 240 kN.'], ['Where is the pull in a cable the smallest?', 'At its lowest point. There it is H.'], ['A parabolic three-hinged arch carries an even load over its whole span. What is the moment at a quarter of the span?', 'Zero.']],
},
matrixstiff: {
  parts: [
    { h: 'Thousands of bars', p: ['Moment distribution by hand works for a few joints. A tower has thousands. A computer needs a way that is always the same: describe each bar by a few numbers, add them at the right places, and solve one big system of linear equations. This is the stiffness method. The unknowns are the movements of the joints.'] },
    { h: 'Stiffness and flexibility', p: ['A spring obeys F = kD. The stiffness k is the force for a movement of 1. The flexibility f = 1/k is the movement for a force of 1. A bar is also a spring, with k = AE/L.', 'If two springs hold the same point, both move by the same D, and their forces add. So the stiffnesses add. If two springs hang in a row, both feel the same force, and their movements add. So the flexibilities add.'] },
    { h: 'Two movements need a matrix', p: ['In the picture the points 1 and 2 can move by D₁ and D₂. Move only point 1 by 1 and hold point 2. Spring a is longer and spring b is shorter, so point 1 needs the force k_a + k_b, and point 2 needs -k_b. These two numbers are the first column. Move only point 2, and the second column is -k_b and k_b.', 'In general k_ij is the force at i if only j moves by 1. Then F = KD. With k_a = 300 and k_b = 100 kN/m and a pull of 30 kN at point 2, the program finds D₁ = 0.1 m and D₂ = 0.4 m. Check: both springs feel 30 kN, so they become longer by 0.1 m and 0.3 m.'], pic: r`   wall          1           2
   ||---/\/\/\---o---/\/\/\---o---> 30 kN
   ||    k_a          k_b
   ||    300          100      kN/m`, code: r`ka, kb = 300, 100
K = [[ka + kb, -kb], [-kb, kb]]
F = [0, 30]
det = K[0][0]*K[1][1] - K[0][1]*K[1][0]
D1 = (K[1][1]*F[0] - K[0][1]*F[1]) / det
D2 = (K[0][0]*F[1] - K[1][0]*F[0]) / det
print(K, det)
print(D1, D2)`, lang: 'py', out: '[[400, -100], [-100, 100]] 30000\n0.1 0.4\n' },
    { h: 'The numbers of a beam', p: ['Each end of a beam piece can turn and can move sideways. Turn one end by 1 and hold all the rest: this end needs the moment 4EI/L, and the far end 2EI/L.', 'Move one end sideways by 1 without turning it. Then both ends need the moment 6EI/L². The two moments together are 12EI/L². They must be balanced by a pair of forces with the arm L, so each force is 12EI/L³. So the four numbers belong together and need not be learned one by one.'] },
    { h: 'A beam over three supports', p: ['A and C are fixed, and at the support B the beam can only turn. So there is one unknown, and K is one number. AB is 3 m and BC is 6 m long, EI = 1200 kN m². K = 4 × 1200/3 + 4 × 1200/6 = 1600 + 800 = 2400 kN m.', 'BC carries 20 kN/m. First hold B: the fixed end moment is 20 × 36/12 = 60 kN m. Then let B go: θ = 60/2400 = 0.025. AB gets 1600 × 0.025 = 40 kN m at B. BC has 60 - 800 × 0.025 = 40 kN m. The joint is in balance.'] },
    { h: 'What is always true for K', p: ['K is symmetric, k_ij = k_ji. This is the law of Maxwell. The numbers on its diagonal are above 0, because a point always resists when it is pushed.', 'Take one free spring without a wall. Its matrix has the rows k, -k and -k, k. The determinant is k² - k² = 0, so there is no unique solution. The spring can move as a whole without any force. So a determinant of 0 tells us that the structure is not held.'] },
    { h: 'Which method is shorter?', p: ['The size of K is the number of free movements. The flexibility method has the extra forces as unknowns, and its matrix has the size D, the degree of static indeterminacy. A beam that is fixed at both ends has D = 3, but no free joint at all. There the stiffness method has nothing to solve.'] },
  ],
  words: [['stiffness', 'force for a movement of 1'], ['flexibility', 'movement for a force of 1'], ['stiffness matrix K', 'connects all forces with all movements, F = KD'], ['k_ij', 'force at i if only j moves by 1'], ['fixed end moment', 'moment of a loaded beam while its ends are held'], ['symmetric', 'k_ij = k_ji']],
  ask: [['Springs of 40 and 60 kN/m hold the same point. What is the stiffness?', '100 kN/m.'], ['EI = 900 kN m², L = 3 m. What is 6EI/L²?', '5400/9 = 600 kN.'], ['The determinant of K is 0. What is wrong?', 'The structure is not held by its supports.']],
},
concretemix: {
  parts: [
    { h: 'Why does concrete become hard?', p: ['Concrete is made of cement, water, sand and stones. It does not become hard by drying. The cement reacts with the water, and new crystals grow between the grains and hold them together. This reaction is called hydration. It goes on for weeks. So new concrete is kept wet, which is called curing. If it dries early, the reaction stops and the concrete stays weak.'] },
    { h: 'What is in cement', p: ['Chemists write C for CaO, S for SiO₂, A for Al₂O₃ and F for Fe₂O₃. Cement has four main compounds. C₃S reacts quickly and gives the strength of the first weeks. C₂S reacts slowly and gives strength later. C₃A reacts first of all and makes the most heat. C₄AF adds little strength.', 'C₃A alone would make the cement stiff at once. A little gypsum slows this down, so that there is time to work. Ordinary cement must not begin to set before 30 minutes, and it must have set after 600 minutes.'] },
    { h: 'The ratio of water to cement', p: ['For the full reaction cement needs about 0.38 of its mass as water: about 0.23 is bound in the crystals, and 0.15 is held in their fine pores. All water beyond this leaves empty pores when it dries. More pores mean less strength. This is the law of Abrams: in concrete that is well compacted, less water for each kg of cement makes it stronger.', 'But dry concrete does not flow into the corners of the form. So mixes often have a ratio of 0.4 to 0.5. A superplasticiser makes the mix flow without more water.'], pic: r`   strength
   |\
   |  \
   |     \
   |         ` + '`-.__' + r`
   |                 ` + '`---.____' + r`
   +------------------------------
    0.4     0.5     0.6     0.7
         water / cement (by mass)` },
    { h: 'What M30 means', p: ['Cubes of 150 mm are pressed after 28 days. They never have exactly the same strength. Their values follow a normal curve with a mean and a standard deviation S. M30 means the characteristic strength f_ck = 30 N/mm²: not more than 5% of the cubes may be below it.', 'In a normal curve 5% of the values lie below the mean minus 1.65 S. So the mixer must aim at the mean f_ck + 1.65 S. With S = 4 N/mm² this is 30 + 6.6 = 36.6 N/mm².'] },
    { h: 'How much of each?', p: ['All parts together must fill 1 m³. Volume is mass divided by density. Example: 189 kg of water for 1 m³ and a ratio of 0.5. So we need 189/0.5 = 378 kg of cement. Cement has 3150 kg/m³, and sand and stones 2650 kg/m³. 2% of the volume is air that stays inside. The rest is for sand and stones.'], code: r`water, ratio, air = 189, 0.5, 0.02
cement = water / ratio
rest = 1 - cement/3150 - water/1000 - air
print("cement", cement, "kg")
print("sand and stones", round(rest, 3), "m3 =", round(rest * 2650), "kg")`, lang: 'py', out: 'cement 378.0 kg\nsand and stones 0.671 m3 = 1778 kg\n' },
    { h: 'Numbers from IS 456', p: ['The Indian code gives other values from f_ck, in N/mm². The modulus is E_c = 5000√f_ck, and the strength against pulling in bending is 0.7√f_ck. For M30 √30 = 5.48, so E_c = 27,400 and the second one is 3.8 N/mm². So concrete pulls only a small part of what it can push.', 'Under a load that stays for years concrete slowly becomes shorter. This is creep. We use a smaller modulus E_c/(1 + θ). If the load comes after 28 days, θ = 1.6, and M30 has 27,400/2.6 = 10,500 N/mm².'] },
    { h: 'Testing new concrete', p: ['For the slump test a cone is filled with concrete and lifted off. The slump is the height by which the concrete sinks. A large slump means an easy flow. Very dry mixes do not sink at all. For them the Vee-Bee test measures how many seconds of shaking they need.'] },
  ],
  words: [['hydration', 'the reaction of cement with water'], ['curing', 'keeping new concrete wet'], ['C₃S and C₂S', 'the compounds for early and for late strength'], ['water/cement ratio', 'mass of water divided by mass of cement'], ['characteristic strength f_ck', 'at most 5% of the cubes are below it'], ['target strength', 'f_ck + 1.65 S'], ['creep', 'slow shortening under a load that stays'], ['slump', 'how far fresh concrete sinks']],
  ask: [['M20 and S = 4 N/mm². What mean strength must the mixer aim at?', '20 + 6.6 = 26.6 N/mm².'], ['160 kg of water and a ratio of 0.4. How much cement?', '400 kg.'], ['Why is gypsum added to cement?', 'It slows the quick reaction of C₃A, so there is time to work.']],
},
rcbeams: {
  parts: [
    { h: 'Two materials, two tasks', p: ['A beam with a load is pushed together at its top and pulled apart at its bottom. Concrete is strong against pushing, but a small pull cracks it. So steel bars are placed near the bottom. They take the pull. We want to know which moment such a beam can carry, and how much steel it needs. This lesson follows the Indian code IS 456 with its limit state method.'] },
    { h: 'The force in the concrete', p: ['A plane section stays plane, so the strain grows evenly from the neutral axis, where it is 0, to the upper edge. Concrete breaks at a strain of 0.0035. The depth of the neutral axis is x_u. Concrete below it is cracked, and we do not count it.', 'With its safety factor the largest stress is 0.446 f_ck. The stress first follows a parabola and then stays constant. Its mean over x_u is 0.36 f_ck. So the push is C = 0.36 f_ck b x_u, where b is the width. It acts 0.42 x_u below the top.'], pic: r`    b       strain        stress
   +----+   0.0035|---   |####|  --+
   |    |         |--    |####| <-- C, 0.42 x_u
   |    |         |-     |##/        x_u
   |----| - - - - | - - -|/ - -   --+
   |    |        -|
   |    |       --|
   |oooo|     ----|      ---> T = 0.87 f_y A_st
   +----+` },
    { h: 'The force in the steel', p: ['Steel has the strength f_y and the safety factor 1.15. 1/1.15 = 0.87. If the steel yields, its pull is T = 0.87 f_y A_st, where A_st is the area of the bars.', 'The beam does not move to the side, so push equals pull: x_u = 0.87 f_y A_st/(0.36 f_ck b). Both forces make a pair. Their distance is the lever arm d - 0.42 x_u. The effective depth d goes from the top to the middle of the bars. So M_u = T(d - 0.42 x_u).'] },
    { h: 'The beam must warn', p: ['With little steel, the steel yields first. The beam hangs down and shows cracks, and people can leave. Such a beam is under-reinforced. With too much steel the concrete breaks first and without warning. So IS 456 gives a limit for x_u.', 'The limit comes from the strains. When the concrete reaches 0.0035, the steel must have at least 0.002 + 0.87 f_y/E_s. For Fe500 with E_s = 200,000 this is 0.0042. By similar triangles x_u/d = 0.0035/(0.0035 + 0.0042) = 0.46. For Fe415 it is 0.48, for Fe250 0.53.'] },
    { h: 'A full example', p: ['b = 250 mm, d = 450 mm, M25, Fe500, three bars of 20 mm, so A_st = 942 mm². Three steps: find x_u, test it, find M_u. The program follows them. 182 mm is below the limit of 207 mm, so the steel yields, and the formula may be used.'], code: r`fck, fy, b, d, Ast = 25, 500, 250, 450, 942
T = 0.87 * fy * Ast
xu = T / (0.36 * fck * b)
print("pull", round(T / 1000, 1), "kN")
print("xu", round(xu, 1), "mm, limit", round(0.46 * d), "mm")
print("Mu", round(T * (d - 0.42 * xu) / 1e6, 1), "kN m")`, lang: 'py', out: 'pull 409.8 kN\nxu 182.1 mm, limit 207 mm\nMu 153.1 kN m\n' },
    { h: 'The limit moment', p: ['Put the largest allowed x_u into the force of the concrete, and you get the largest moment of a section: 0.133 f_ck b d² for Fe500, 0.138 for Fe415, 0.148 for Fe250. Our beam has 0.133 × 25 × 250 × 450² = 168 kN m.', 'If more is needed, make the beam deeper. If this is not possible, put steel into the upper side too. It helps the concrete to push.'] },
    { h: 'T-beams', p: ['A floor slab and the beam under it are one piece of concrete. So a part of the slab helps to push. The section looks like a T. Its flange width b_f is l₀/6 + b_w + 6D_f, where l₀ is the distance between the points without moment, b_w the width of the web and D_f the thickness of the slab. If x_u lies inside the slab, calculate like a rectangle with the width b_f.', 'Loads are multiplied by 1.5 before they are compared with M_u.'] },
  ],
  words: [['neutral axis', 'the level without strain, x_u below the top'], ['effective depth d', 'from the top to the middle of the bars'], ['lever arm', 'distance between push and pull'], ['under-reinforced', 'the steel yields first and warns'], ['over-reinforced', 'the concrete breaks first, not allowed'], ['limit moment', 'largest moment with the allowed x_u'], ['flange', 'the part of the slab that helps a T-beam']],
  ask: [['d = 600 mm and Fe415. What is the largest allowed x_u?', '0.48 × 600 = 288 mm.'], ['The pull is 300 kN, d = 400 mm, x_u = 100 mm. What is M_u?', '300 × (400 - 42) = 107.4 kN m.'], ['Why is an over-reinforced beam dangerous?', 'The concrete breaks suddenly, without a warning.']],
},
rcshear: {
  parts: [
    { h: 'The slanted crack', p: ['Near its supports a beam hardly bends, but the shear force is large. Look at a small square there. Shear pushes it out of shape, so one diagonal becomes longer. This is a pull at 45°. Concrete is weak against pulling, so a slanted crack opens. Such a failure comes suddenly. So a beam is made safer against shear than against bending.'], pic: r`   +--------------------------------
   |   |   |   |/  |   |   |   |
   |   |   |  /|   |   |   |   |     stirrups,
   |   |   |/  |   |   |   |   |     distance s_v
   |   |  /|   |   |   |   |   |
   |===|/==|===|===|===|===|===|===  bars
   +--------------------------------
      ^ support` },
    { h: 'What concrete can do alone', p: ['IS 456 uses the mean shear stress τ_v = V_u/(bd), with the shear force V_u, the width b and the effective depth d. Concrete with its long bars can take τ_c, which the code gives in a table. If τ_v is larger, stirrups take the rest. These are closed loops of steel around the bars.', 'If τ_v is above a second value τ_c,max, the concrete would be crushed along the slant. Then stirrups do not help, and the beam must be larger.'] },
    { h: 'How many stirrups?', p: ['The crack runs at 45°, so it is as long to the side as it is high, about d. It crosses d/s_v stirrups, where s_v is their distance. Each one pulls with 0.87 f_y A_sv. A_sv is the area of both legs together. So V_us = 0.87 f_y A_sv d/s_v, and we solve for s_v.', 'Three limits hold as well. s_v is at most 0.75d and at most 300 mm, so that each crack meets a stirrup. And every beam has at least A_sv/(b s_v) = 0.4/(0.87 f_y).', 'Example: V_u = 120 kN, b = 250 mm, d = 400 mm, τ_c = 0.5 N/mm², stirrups of 8 mm with two legs, 100.5 mm², Fe415. The smallest number is 207 mm, so take 200 mm.'], code: r`V, b, d, tc, A, fy = 120000, 250, 400, 0.5, 100.5, 415
print("stress", V / (b * d), "N/mm2")
Vus = V - tc * b * d
print("for the stirrups", Vus / 1000, "kN")
print("strength:", round(0.87 * fy * A * d / Vus), "mm")
print("least steel:", round(0.87 * fy * A / (0.4 * b)), "mm")
print("0.75 d:", 0.75 * d, "mm, and 300 mm")`, lang: 'py', out: 'stress 1.2 N/mm2\nfor the stirrups 70.0 kN\nstrength: 207 mm\nleast steel: 363 mm\n0.75 d: 300.0 mm, and 300 mm\n' },
    { h: 'A bar must not slip', p: ['A bar can only pull if the concrete holds it on its surface. The stress there is the bond stress τ_bd. A bar with the diameter φ pulls with πφ²/4 × σ_s. Over the length L the concrete holds with πφL × τ_bd. Both are equal for the development length L_d = φσ_s/(4τ_bd), with σ_s = 0.87 f_y.', 'Ribbed bars hold better, so τ_bd is multiplied by 1.6. Example: a ribbed 12 mm bar of Fe500 in M20 with τ_bd = 1.2: L_d = 12 × 435/(4 × 1.92) = 680 mm. The bar must go on for this length beyond the place where it is fully used. A hook makes the straight part shorter.'] },
    { h: 'Slabs: one way or two ways?', p: ['A slab that lies on four walls can carry in two directions. Think of two crossing strips in the middle. They hang down equally. The deflection grows with load × length⁴. So w_x l_x⁴ = w_y l_y⁴, and the short strip carries more.', 'With r = l_y/l_x, long by short, the short direction carries r⁴/(1 + r⁴) of the load. For a square this is half. For r = 1.5 it is 84%. For r = 2 it is 94%. So above 2 we calculate only the short direction and call it a one-way slab. The other direction gets a little steel against cracks: 0.12% of the section for ribbed bars.'] },
    { h: 'Shear with twist', p: ['A beam at the edge of a balcony is also twisted. The twisting moment T_u adds to the shear on one side. IS 456 replaces both by one equivalent shear V_e = V_u + 1.6 T_u/b. Example: V_u = 80 kN, T_u = 10 kN m, b = 0.25 m: V_e = 80 + 64 = 144 kN.'] },
  ],
  words: [['stirrup', 'closed steel loop that holds slanted cracks'], ['nominal shear stress τ_v', 'V_u/(bd)'], ['A_sv', 'area of all legs of one stirrup'], ['bond stress τ_bd', 'grip between bar and concrete'], ['development length L_d', 'length that a bar needs so that it does not slip'], ['one-way slab', 'long side more than twice the short side'], ['equivalent shear V_e', 'shear and twist together']],
  ask: [['V_u = 90 kN, b = 300 mm, d = 400 mm. What is τ_v?', '90,000/120,000 = 0.75 N/mm².'], ['A slab is 3 m by 5 m and lies on four walls. One way or two ways?', 'Two ways, 5/3 is below 2.'], ['The diameter of a bar is doubled. What happens to L_d?', 'It doubles too.']],
},
rccolumns: {
  parts: [
    { h: 'From the roof into the ground', p: ['All loads of a house go through its columns into the soil. Concrete can carry 20 N/mm² and more, but soil often only 0.1 to 0.3 N/mm². So at its foot a column needs a wide plate, the footing. This lesson finds the load of a column and the size of its footing, after IS 456.'] },
    { h: 'The load of a short column', p: ['If a column is only pushed, its strain is the same everywhere, 0.002 at the limit. Then the concrete has the stress 0.446 f_ck, and the steel about 0.75 f_y. No load stands exactly in the centre, so IS 456 takes about 10% off: P_u = 0.4 f_ck A_c + 0.67 f_y A_sc. A_sc is the area of the long bars, and A_c the area of the concrete without them.', 'Example: 300 × 400 mm, M25, Fe500, six bars of 16 mm with 1206 mm². A_c = 120,000 - 1206 = 118,794 mm². P_u = 1188 + 404 = 1592 kN. One percent of steel carries a quarter of the load.'] },
    { h: 'Bars and ties', p: ['The long bars are 0.8% to 6% of the area. At least 4 bars of 12 mm are needed. Under pressure a thin bar wants to bend out and would break the concrete around it. So ties hold the bars. Their distance is at most the least side of the column, 16 times the diameter of the long bars, and 300 mm. In our column: 300, 256 and 300, so 256 mm.'] },
    { h: 'Short or slender', p: ['A long thin column bends to the side before the material is at its limit. IS 456 calls a column short if its effective length divided by the side is below 12, for both sides. For slender columns an extra moment is added.', 'Every column must be able to take a small distance of the load from the centre, the eccentricity: l/500 + D/30, but at least 20 mm. l is the free length and D the side. Example: l = 3.5 m, D = 450 mm: 7 + 15 = 22 mm.'] },
    { h: 'The size of the footing', p: ['The soil has its own safety inside its allowed pressure. So here we use the real loads, without the factor 1.5. About 10% is added for the weight of the footing. Example: 800 kN and 200 kN/m²: 880/200 = 4.4 m², so 2.1 m × 2.1 m.', 'If there is also a moment M, the pressure is not even: p = P/A ± M/Z, with Z = LB²/6 for the width B along which the moment acts. Write M = Pe. The smallest pressure is P/A × (1 - 6e/B). It is not below 0 if e is at most B/6. Soil cannot pull, so this is the limit for full contact.'] },
    { h: 'Three checks for the thickness', p: ['The soil pushes the plate up from below, and the column holds it. So the plate bends. The moment is checked at the face of the column. The one-way shear is checked at the distance d from the face. And the column could punch through the plate like a finger through paper. This punching is checked at d/2 all around the column, with the limit 0.25√f_ck for a square column.'], pic: r`   +-----------------------------+
   |                             |
   |        + - - - - - +        |
   |        :  +-----+  :        |
   |        :  |#####|  :        |
   |        :  |#####|  :        |
   |        :  +-----+  :        |
   |        + - - - - - +        |
   |        :<- a + d ->:        |
   +-----------------------------+` },
    { h: 'Punching with numbers', p: ['The footing of 2.1 m carries 1.5 × 800 = 1200 kN at the limit. The column has a = 300 mm, d = 400 mm, M25. The line of the check is a square with the side a + d = 0.7 m. The soil under this square pushes directly against the column, so it does not count. The program finds 0.95 N/mm². This is below 0.25 × 5 = 1.25, so the plate is thick enough.'], code: r`P, B, a, d = 1200, 2.1, 0.3, 0.4      # kN and m
p = P / B**2
V = P - p * (a + d)**2
stress = V / (4 * (a + d) * d) / 1000
print("soil pressure", round(p, 1), "kN/m2")
print("punching force", round(V, 1), "kN")
print("stress", round(stress, 2), "N/mm2, limit", 0.25 * 25**0.5)`, lang: 'py', out: 'soil pressure 272.1 kN/m2\npunching force 1066.7 kN\nstress 0.95 N/mm2, limit 1.25\n' },
  ],
  words: [['footing', 'the wide plate under a column'], ['tie', 'steel loop that keeps the long bars in place'], ['eccentricity e', 'distance of the load from the centre'], ['short column', 'effective length below 12 times the side'], ['soil capacity', 'the pressure that the soil may carry'], ['punching', 'the column breaks through the plate'], ['one-way shear', 'shear across the whole width, at d from the face']],
  ask: [['A column of 300 × 300 mm has bars of 12 mm. What is the largest distance of the ties?', '16 × 12 = 192 mm.'], ['Service load 500 kN, 10% for the footing, soil 110 kN/m². What area is needed?', '550/110 = 5 m².'], ['A footing is 3 m wide. How far from its centre may the load stand without a gap at the other side?', 'B/6 = 0.5 m.']],
},
steelmembers: {
  parts: [
    { h: 'Thin bars in tension and in compression', p: ['Steel is so strong that thin bars are enough. But a thin ruler shows the problem: pull it, and it holds well. Push it, and it bends out to the side at once. So a bar in tension fails because its material is at its limit, and a slender bar in compression fails because of its shape. This lesson follows the Indian code IS 800.'] },
    { h: 'Tension: two ways to fail', p: ['First, the whole bar can yield. It becomes much longer, and this already counts as failure. With the whole area A_g and the yield strength f_y the design strength is T = A_g f_y/1.10.', 'Second, the bar can tear at its bolt holes. There the area is smaller, the net area A_n. But tearing needs the higher ultimate strength f_u. So T = 0.9 A_n f_u/1.25. The factor is larger because tearing is sudden. The smaller T counts.', 'Example: a plate of 180 × 8 mm with two holes side by side for M16 bolts, f_y = 250 and f_u = 410 N/mm². A hole is 2 mm wider than such a bolt, so 18 mm. A_g = 1440 mm² gives 327 kN. A_n = (180 - 36) × 8 = 1152 mm² gives 340 kN. So the plate carries 327 kN.'] },
    { h: 'Holes that are not side by side', p: ['If the holes are staggered, the plate can tear straight through one hole or in a zigzag through both. The zigzag loses two holes, but its way is longer. Tests led to the rule: add s²/(4g) for each slanted step. s is the distance of the holes along the force, g the distance across it.', 'In the same plate s = 40 mm and g = 60 mm. Straight: 180 - 18 = 162 mm. Zigzag: 180 - 36 + 1600/240 = 150.7 mm. The smaller width counts.'], pic: r`   +--------------------------+
   |         o                |
   |          \               |
   |            \      g      | ---> force
   |              \           |
   |                o         |
   +--------------------------+
             |<- s ->|` },
    { h: 'Block shear', p: ['Near the end of a bar a whole piece of the plate can tear out together with the bolts. Along the force it is cut by shear, and across the force it is torn. This is block shear. It is the third number for a bar in tension. Again the smallest number counts.'] },
    { h: 'Compression: the slenderness', p: ['A straight, elastic bar bends out at the Euler stress f_cc = π²E/(KL/r)². KL is the effective length. Two pins give K = 1. Two fixed ends give 0.65 in IS 800, and a fixed and a free end give 2. r = √(I/A) is the radius of gyration. It tells how far the area lies from the axis.', 'KL/r is the slenderness. The bar bends out in its weakest direction, so take the smallest r. So a tube is better than a flat bar with the same area.'] },
    { h: 'Why real columns carry less', p: ['A real bar is never quite straight, and rolling leaves stresses in it. So IS 800 puts bars into the buckling classes a, b, c, d, each with a number α. A bar with many faults has a large α. The code then gives the design stress f_cd between yielding and Euler. The program uses the formula of the code for class c.', 'Short bars come near f_y/1.1 = 227 N/mm². Long bars come near the Euler stress. In between both matter.'], code: r`from math import pi, sqrt
fy, E, alpha = 250, 200000, 0.49
for s in (20, 50, 100, 150):
    euler = pi**2 * E / s**2
    lam = sqrt(fy / euler)
    phi = 0.5 * (1 + alpha * (lam - 0.2) + lam**2)
    fcd = fy / 1.1 / (phi + sqrt(phi**2 - lam**2))
    print(s, " Euler", round(euler), " fcd", round(fcd))`, lang: 'py', out: '20  Euler 4935  fcd 224\n50  Euler 790  fcd 183\n100  Euler 197  fcd 107\n150  Euler 88  fcd 59\n' },
    { h: 'A column of two parts', p: ['Two channels with a distance between them have a larger r than two that touch. Thin flat bars, the lacing, hold them together so that both bend as one. The lacing does not carry the main load. IS 800 designs it for a sideways force of 2.5% of this load.', 'Example: a column has A = 3000 mm² and KL/r = 100, class c. It carries 3000 × 107 N = 321 kN.'] },
  ],
  words: [['gross area A_g', 'the whole section'], ['net area A_n', 'the section without the holes'], ['block shear', 'a piece tears out at the end of the bar'], ['effective length KL', 'length between two points without bending moment'], ['radius of gyration r', '√(I/A)'], ['slenderness', 'KL/r'], ['f_cd', 'design stress in compression'], ['lacing', 'flat bars that join two parts of a column']],
  ask: [['A_g = 1100 mm² and f_y = 250 N/mm². What is the strength by yielding?', '275,000/1.1 N = 250 kN.'], ['A column is 3 m long with two pins, r = 25 mm. What is its slenderness?', '120.'], ['The slenderness is doubled. What happens to the Euler stress?', 'It falls to a quarter.']],
},
steeljoints: {
  parts: [
    { h: 'All force goes through the joint', p: ['A steel bar ends somewhere, and there its force must go into the next part. It passes through a few bolts or through thin lines of weld. So many failures begin at joints. We find the strength of one bolt or of 1 mm of weld, and then how many we need.'] },
    { h: 'A bolt can be cut', p: ['Two plates overlap, and a bolt holds them. The plates pull in opposite directions and cut the bolt at their border. The thread makes the bolt thinner, so we use its net area A_nb, about 78% of the full circle. Steel holds against shear with 1/√3 of its strength in tension. So V = A_nb f_ub/(√3 × 1.25).', 'If a plate lies between two others, the bolt must be cut at two places. Then it carries twice as much.', 'The class of a bolt tells its strength: 4.6 means f_ub = 400 N/mm² and a yield strength of 0.6 × 400 = 240.'], pic: r`      one cut                two cuts
           #                       #
   <--=====#===              ======#======-->
        ===#=====-->     <--=======#===
           #                 ======#======-->
                                   #` },
    { h: 'The plate can be crushed', p: ['The bolt also presses on the edge of its hole. This is called bearing. The strength is 2.5 k_b d t f_u/1.25, with the bolt diameter d and the plate thickness t. k_b is smaller than 1 if the hole is close to the end of the plate or to the next hole. It is the smallest of e/(3d₀), p/(3d₀) - 0.25, f_ub/f_u and 1. e is the end distance, p the pitch and d₀ the hole.', 'The value of a bolt is the smaller one of shear and bearing. Example: M16 bolts of class 4.6 with A_nb = 157 mm², a plate of 8 mm with f_u = 410, d₀ = 18, e = 30, p = 45 mm. The force is 130 kN.'], code: r`from math import sqrt, ceil
shear = 157 * 400 / (sqrt(3) * 1.25) / 1000
kb = min(30/54, 45/54 - 0.25, 400/410, 1)
bearing = 2.5 * kb * 16 * 8 * 410 / 1.25 / 1000
print("one cut", round(shear, 1), "kN")
print("kb", round(kb, 3), " bearing", round(bearing, 1), "kN")
print("bolts, one cut:", ceil(130 / min(shear, bearing)))
print("bolts, two cuts:", ceil(130 / min(2*shear, bearing)))`, lang: 'py', out: 'one cut 29.0 kN\nkb 0.556  bearing 58.3 kN\nbolts, one cut: 5\nbolts, two cuts: 3\n' },
    { h: 'Bolts that hold by friction', p: ['A very strong bolt can be tightened so much that it presses the plates together with a large force. Then friction between the plates carries the load, and the bolt does not even touch the side of its hole. Such joints do not slip. So they are good where the load changes its direction often, as in bridges.'] },
    { h: 'The fillet weld', p: ['A fillet weld fills the corner between two plates with a triangle of steel. Its size is the length of a leg. It breaks along its thinnest line, the throat. For a right angle the throat is 0.7 × size.', 'One mm of length carries throat × f_u/(√3 × 1.25), and on site 1.5 is used for 1.25. Example: size 5 mm in the workshop, f_u = 410. The throat is 3.5 mm, and 1 mm carries 663 N. For 150 kN we need 226 mm.'] },
    { h: 'When the load wants to turn the joint', p: ['A bracket carries 30 kN at 150 mm from the middle of its four bolts. The load pushes each bolt down with 30/4 = 7.5 kN. It also turns the plate about the middle, with M = 30 × 150 = 4500 kN mm.', 'When the plate turns, each bolt is pushed in proportion to its distance r: F = cr. The moments add up to M = cΣr². So F = Mr/Σr². The bolts stand 60 mm apart to the side and 80 mm in height, so r = 50 mm for each. F = 4500 × 50/10,000 = 22.5 kN, at a right angle to r.', 'For the bolts on the side of the load both forces point down in part. F has 22.5 × 30/50 = 13.5 kN down and 22.5 × 40/50 = 18 kN to the side. Together √(18² + (13.5 + 7.5)²) = 27.7 kN. Add the forces as vectors, never as plain numbers.'] },
  ],
  words: [['shear of a bolt', 'the plates cut the bolt'], ['bearing', 'the bolt crushes the plate at its hole'], ['pitch p', 'distance of bolts along the force'], ['end distance e', 'from the hole to the end of the plate'], ['bolt value', 'the smaller one of shear and bearing'], ['fillet weld', 'triangle of steel in a corner'], ['throat', 'the thinnest part of a weld, 0.7 × size'], ['friction bolt', 'holds by pressing the plates together']],
  ask: [['A force of 200 kN, a bolt value of 45 kN. How many bolts?', '4.4, so 5.'], ['What is the throat of a 10 mm fillet weld?', '7 mm.'], ['A bolt is twice as far from the middle as another. Which force does the turning give it?', 'Twice as much.']],
},
steelplastic: {
  parts: [
    { h: 'The reserve after the first yielding', p: ['When a steel beam is bent, the stress is largest at its upper and lower edge. If the edge yields, the beam does not fall. The inner part is still elastic and can take more. In an indeterminate beam other places can help too. Plastic analysis finds the load at which the beam really falls.'] },
    { h: 'The plastic moment', p: ['At first yield only the edge has the stress f_y. The moment is M_y = Z_e f_y, where Z_e is the elastic section modulus, bd²/6 for a rectangle.', 'Bend further, and the yielding grows inwards, until the whole section has f_y: one half pushes, the other half pulls. Each half of a rectangle has the force f_y bd/2, and their distance is d/2. So M_p = f_y bd²/4. Z_p = bd²/4 is the plastic modulus.', 'Push must equal pull, so the neutral axis now divides the area into two equal halves. In a T-section this is not at the centroid.'], pic: r`        first yield          fully plastic
           f_y                   f_y
         |-----                |-----
         |---                  |-----
         |-                    |-----
         +------               +------
        -|                -----|
      ---|                -----|
    -----|                -----|
     f_y                   f_y` },
    { h: 'The shape factor', p: ['M_p/M_y = Z_p/Z_e is the shape factor. For a rectangle it is (1/4)/(1/6) = 1.5, and for a circle 1.7. In an I-beam most of the steel is already at the edges, where the stress is high from the start. So only little is gained, about 1.12.'] },
    { h: 'Hinges and a mechanism', p: ['A section with M_p cannot take more moment. It turns like a rusty hinge, always with the moment M_p. This is a plastic hinge. If there are enough hinges, the beam becomes a mechanism and falls.', 'A determinate beam falls with one hinge. Each extra support force needs one hinge more. So usually D + 1 hinges are needed.'] },
    { h: 'The work method', p: ['Let the mechanism move a little. The work of the load equals the work in the hinges. A simple beam with the load W in the middle: each half turns by θ, and the middle sinks by θL/2. The hinge turns by 2θ. So WθL/2 = 2M_pθ, and W = 4M_p/L.', 'If both ends are fixed, they also become hinges and turn by θ each. Now the work in the hinges is 4M_pθ, so W = 8M_p/L. Example: M_p = 150 kN m and L = 5 m give 120 kN for the simple beam and 240 kN for the fixed one.'] },
    { h: 'Where is the hinge?', p: ['A beam is fixed at one end and lies on a support at the other, with an even load w. One hinge forms at the fixed end. The second one forms somewhere in the span. Each guess x gives a mechanism with a load, and this load is right or too large. So the smallest load is the true one.', 'Let the hinge at x from the free support sink by 1. The parts turn by 1/x and 1/(L - x). The work of the load is wL/2. The hinges take M_p(1/x + 2/(L - x)). The program tries all x for L = 1 and M_p = 1.'], code: r`def w(x): return 2 * (1/x + 2/(1 - x))
best = min((w(i / 1000), i / 1000) for i in range(1, 1000))
print("w =", round(best[0], 2), "Mp/L^2 at x =", best[1], "L")`, lang: 'py', out: 'w = 11.66 Mp/L^2 at x = 0.414 L\n' },
    { h: 'Frames and other checks', p: ['A frame can fall in several ways: the beam breaks down, the frame sways, or both together. Calculate each one and take the smallest load. For the sway of a portal with fixed feet four hinges turn by θ, and the top moves by hθ. So H = 4M_p/h.', 'The plastic moment is only reached if nothing fails before. A beam that is not held at its sides can tip over, which is called lateral buckling. And its web must carry the shear: V_d = A_v f_y/(1.1√3). A web of 300 × 8 mm with f_y = 250 takes 315 kN.'] },
  ],
  words: [['plastic moment M_p', 'moment when the whole section yields'], ['plastic modulus Z_p', 'M_p divided by f_y'], ['shape factor', 'M_p divided by M_y'], ['plastic hinge', 'a place that turns with the constant moment M_p'], ['mechanism', 'a structure with so many hinges that it moves'], ['upper bound', 'a guessed mechanism gives a load that is right or too large'], ['lateral buckling', 'a beam tips over to the side']],
  ask: [['What is Z_p of a rectangle with b = 50 mm and d = 100 mm?', '50 × 10,000/4 = 125,000 mm³.'], ['A beam with D = 1 falls with how many hinges?', 'Two.'], ['A fixed beam of 4 m has M_p = 80 kN m and a load in the middle. At which load does it fall?', '8 × 80/4 = 160 kN.']],
},
estimating: {
  parts: [
    { h: 'What will it cost?', p: ['Before a house or a road is built, somebody must know the price. An estimate lists every kind of work with its quantity, such as m³ of concrete. Each quantity is multiplied by its rate, the price for one unit with material, work, machines and profit. The sum is the estimate. A small reserve of 3 to 5% is added, the contingency.'] },
    { h: 'Earthwork for a road', p: ['The ground is measured at equal distances L, and at each place the area of the cross-section is found. Between two places take the mean of both areas times L. Add all pieces, and each inner area comes twice with a half, so it counts fully. So V = L[(A₁ + A_n)/2 + A₂ + A₃ + …]. This is the trapezoid rule.', 'The prismoid rule uses a parabola through three areas, as in the rule of Simpson: V = (L/3)[A₁ + A_n + 4(A₂ + A₄ + …) + 2(A₃ + A₅ + …)]. It needs an odd number of areas. The program takes five areas with L = 25 m.'], pic: r`     A1      A2      A3      A4      A5
     |       |       |       |       |
     |  25 m |  25 m |  25 m |  25 m |
     12      18      28      22      14  m2`, code: r`A, L = [12, 18, 28, 22, 14], 25
trap = L * ((A[0] + A[-1]) / 2 + sum(A[1:-1]))
simp = L / 3 * (A[0] + A[-1] + 4 * sum(A[1:-1:2]) + 2 * sum(A[2:-1:2]))
print("trapezoid", trap, "m3")
print("prismoid", round(simp, 1), "m3")`, lang: 'py', out: 'trapezoid 2025.0 m3\nprismoid 2016.7 m3\n' },
    { h: 'Bricks and steel', p: ['A modular brick with its mortar fills 200 × 100 × 100 mm = 0.002 m³. So 1 m³ of wall needs 500 bricks. A wall of 5 m × 3 m × 0.2 m has 3 m³. A door of 1 m × 2 m takes away 0.4 m³. So 2.6 × 500 = 1300 bricks.', 'Steel bars are bought by mass. One metre of a bar with the diameter d in mm has π/4 × d² × 10⁻⁶ m³, and steel has 7850 kg/m³. This gives d²/162 kg. A bar of 16 mm has 1.58 kg for each metre.'] },
    { h: 'Who carries the risk?', p: ['In a lump sum contract the builder gets one fixed price. If the work is harder than expected, he usually pays. In an item rate contract he is paid for each unit of work, so the owner carries the risk of larger quantities. In a cost plus contract the owner pays all real costs and a fee. Nearly all risk is with the owner.', 'In a turnkey contract one company plans and builds everything and hands over the key. BOT means build, operate, transfer: the company builds a road, collects the toll for some years, and then gives it to the state.'] },
    { h: 'Machines lose value', p: ['A machine costs 8,00,000 rupees. After 6 years it is sold for 80,000, its scrap value. With the straight line method it loses the same every year: (8,00,000 - 80,000)/6 = 1,20,000 rupees.', 'With the declining balance method it loses a fixed part of what is left. The double rate is 2/life, here 1/3. In the first year this is 2,66,667 rupees, later less.'] },
    { h: 'What a machine does in an hour', p: ['Output = bucket size × fill factor × trips per hour. Nobody works 60 minutes in each hour, so about 50 are counted. Example: a bucket of 1.5 m³ is filled to 80%, and one trip takes 25 s. 50 × 60/25 = 120 trips, so 120 × 1.5 × 0.8 = 144 m³ per hour.'] },
    { h: 'Is the project in time?', p: ['Three numbers are compared on the same day. PV is the value of the work that was planned until today. EV is the planned value of the work that is really done. AC is the money really spent.', 'SPI = EV/PV compares with the plan, and CPI = EV/AC with the cost. Below 1 is bad in both. Example: PV = 60, EV = 48, AC = 50 lakh. SPI = 0.8, so the work is late. CPI = 0.96, so it is a little too expensive. Comparing only AC with PV would look like saving money, and this would be wrong.'] },
  ],
  words: [['quantity', 'how much of one kind of work'], ['rate', 'price for one unit of work'], ['contingency', 'a reserve for surprises'], ['lump sum', 'one fixed price for all'], ['cost plus', 'real costs and a fee'], ['depreciation', 'loss of value with time'], ['earned value EV', 'planned value of the work that is done'], ['CPI and SPI', 'EV/AC for the cost and EV/PV for the time']],
  ask: [['Areas of 10, 14 and 18 m² lie 30 m apart. What is the volume by the trapezoid rule?', '30 × (14 + 14) = 840 m³.'], ['What does a bar of 20 mm weigh for each metre?', '400/162 = 2.47 kg.'], ['EV = 30, AC = 25, PV = 40 lakh. What is wrong in this project?', 'It is late, SPI = 0.75. The cost is fine, CPI = 1.2.']],
},
soilphases: {
  parts: [
    { h: 'Soil is not solid', p: ['Take a handful of earth. Between its solid grains there is empty space, and this space holds water and air. The same soil can be loose or dense, dry or wet, and each time it weighs something else and carries something else. So we need a few numbers that describe how much of each part is there.'], pic: r`      volume                     mass
   +-----------+
   |    air    |  \
   +-----------+   > voids       0
   |   water   |  /              m_water
   +-----------+
   |           |
   |   grains  |   solids        m_dry
   |           |
   +-----------+` },
    { h: 'Numbers for volume', p: ['The voids are all space that is not grain, so water and air together. The void ratio is e = V_voids/V_solids. The porosity is n = V_voids/V, a part of the whole. Put V_solids = 1, then the voids are e and the whole is 1 + e. So n = e/(1 + e). n is always below 1, but e can be larger than 1 in soft clay.', 'The degree of saturation S = V_water/V_voids tells which part of the voids is full of water. Dry soil has S = 0, and saturated soil has S = 1.'] },
    { h: 'Numbers for mass', p: ['The water content is w = m_water/m_dry. Note that we divide by the dry mass. The dry mass stays the same when it rains, so it is a good measure. w can be above 100%. To find it, weigh the soil, dry it in an oven at 105 to 110 °C and weigh it again.', 'G is the specific gravity of the grains: their density divided by that of water. It is usually between 2.65 and 2.75.'] },
    { h: 'The most useful equation', p: ['Take 1 m³ of solid grains. It weighs Gγ_w, where γ_w is the weight of 1 m³ of water. The voids have the volume e, and the water in them Se, so it weighs Seγ_w. Divide: w = Se/G, or Se = wG.', 'This connects the volumes with the masses. If three of the four numbers are known, the fourth follows.'] },
    { h: 'Unit weights', p: ['The unit weight γ is the weight of 1 m³. With V_solids = 1 the whole weight is (G + Se)γ_w in the volume 1 + e. So γ = (G + Se)γ_w/(1 + e). For dry soil S = 0: γ_d = Gγ_w/(1 + e). For saturated soil S = 1: γ_sat = (G + e)γ_w/(1 + e).', 'From wet to dry: γ = γ_d(1 + w), so γ_d = γ/(1 + w). Under water the soil is lifted by the water that it pushes aside. So γ′ = γ_sat - γ_w.'] },
    { h: 'A sample from the field', p: ['A tube of 1000 cm³ holds 1920 g of wet soil. After drying it weighs 1600 g, and G = 2.7. The program finds everything else. γ_w is 9.81 kN/m³.'], code: r`V, wet, dry, G = 1000, 1920, 1600, 2.7
w = (wet - dry) / dry
Vs = dry / G                 # water has 1 g/cm3
e = (V - Vs) / Vs
S = w * G / e
print("w", w, " e", round(e, 4), " S", round(S, 3))
print("dry", round(dry / V * 9.81, 1), "kN/m3")
print("saturated", round((G + e) / (1 + e) * 9.81, 1), "kN/m3")`, lang: 'py', out: 'w 0.2  e 0.6875  S 0.785\ndry 15.7 kN/m3\nsaturated 19.7 kN/m3\n' },
    { h: 'Moving earth, and dense sand', p: ['When soil is dug and filled in again, its volume changes, but its grains stay. The solids are V/(1 + e). So V₁/(1 + e₁) = V₂/(1 + e₂). Example: a bank of 600 m³ shall have e = 0.5, and the pit has e = 0.75. 600 × 1.75/1.5 = 700 m³ must be dug.', 'How dense a sand is, tells its relative density D_r = (e_max - e)/(e_max - e_min). The loosest state has 0, the densest 100%.'] },
  ],
  words: [['void ratio e', 'voids divided by solids'], ['porosity n', 'voids divided by the whole volume'], ['water content w', 'mass of water divided by dry mass'], ['saturation S', 'the part of the voids that is full of water'], ['specific gravity G', 'density of the grains compared with water'], ['unit weight γ', 'weight of 1 m³'], ['relative density', 'how close a sand is to its densest state']],
  ask: [['e = 0.5. What is the porosity?', '0.5/1.5 = 0.33.'], ['A saturated soil has w = 30% and G = 2.7. What is e?', '0.3 × 2.7 = 0.81.'], ['Wet soil has 19.8 kN/m³ and w = 10%. What is γ_d?', '18 kN/m³.']],
},
soilclass: {
  parts: [
    { h: 'One name for one kind of soil', p: ['An engineer in Hyderabad reads a report from Assam. He must know what the soil there is like, without seeing it. So soils get names by fixed rules. The rules use two things: the size of the grains, and how the soil behaves with water. This lesson follows the Indian system.'] },
    { h: 'The size of the grains', p: ['Gravel is larger than 4.75 mm. Sand goes down to 0.075 mm, silt down to 0.002 mm, and clay is smaller. Coarse soil is shaken through a set of sieves, and the mass on each sieve is weighed. Fine grains are too small for sieves. They are put into water, and we measure how fast they sink.', 'The result is a curve that shows how much of the mass is finer than each size. D₁₀ is the size for which 10% of the mass is finer. In the same way D₃₀ and D₆₀ are defined.'] },
    { h: 'Well graded or not', p: ['If a sand has grains of all sizes, the small ones fill the gaps between the large ones. It is well graded and can be packed densely. Two numbers test this: C_u = D₆₀/D₁₀, how wide the range is, and C_c = D₃₀²/(D₆₀D₁₀), whether the middle sizes are there.', 'Well graded means C_c from 1 to 3, and C_u above 4 for gravel or above 6 for sand. Example: D₁₀ = 0.15, D₃₀ = 0.45, D₆₀ = 1.2 mm. C_u = 8 and C_c = 0.2025/0.18 = 1.1. So this sand is well graded, SW.'] },
    { h: 'How clay behaves with water', p: ['Clay grains are tiny flat plates. Water films between them hold them together and let them slide. So moist clay can be formed, which is called plastic. With more and more water it flows at last. The water content at this border is the liquid limit LL. With less and less water a thread of 3 mm begins to crumble. This is the plastic limit PL.', 'The range between them is the plasticity index PI = LL - PL. Where the soil stands today, tells the liquidity index (w - PL)/PI: 0 at the plastic limit, 1 at the liquid limit.', 'Example: LL = 58, PL = 24, w = 41%. PI = 34, and the liquidity index is 17/34 = 0.5.'], pic: r`   crumbles  |     plastic      |   flows
   ----------+---------*--------+----------> w
             PL        w        LL
             24        41       58
             |<----- PI = 34 -->|` },
    { h: 'The plasticity chart', p: ['Clay and silt are both fine, so the sieve does not separate them. But clay stays plastic over a wider range. Casagrande drew PI over LL for many soils and found a border, the A-line: PI = 0.73(LL - 20). Above it lies clay, C. Below it lies silt, M.', 'The second letter tells about the liquid limit: below 35 low, L. From 35 to 50 middle, I. Above 50 high, H. The program names three soils.'], code: r`def name(LL, PL):
    PI, line = LL - PL, 0.73 * (LL - 20)
    first = "C" if PI > line else "M"
    second = "L" if LL < 35 else "I" if LL <= 50 else "H"
    return PI, round(line, 1), first + second
for LL, PL in ((58, 24), (40, 28), (30, 18)):
    print(LL, PL, *name(LL, PL))`, lang: 'py', out: '58 24 34 27.7 CH\n40 28 12 14.6 MI\n30 18 12 7.3 CL\n' },
    { h: 'Names for coarse soils', p: ['If more than half of the mass is larger than 0.075 mm, the soil is coarse: G for gravel, S for sand. With less than 5% of fine grains the second letter tells the grading: W well, P poor. With more than 12% the fine grains decide: M for silt, C for clay. In between the soil gets a double name such as SW-SM.'] },
    { h: 'Why some clays swell', p: ['Clays are made of different minerals. Kaolinite hardly changes with water. Montmorillonite takes water between its thin layers and swells much. It is found in the black cotton soil of the Deccan, which lifts floors in the rain and cracks in the summer.', 'The activity shows this: PI divided by the percentage of clay. Below 0.75 the clay is inactive, and above 1.25 it is active. Another number is the sensitivity: the strength of the undisturbed clay divided by its strength after kneading.'] },
  ],
  words: [['D₁₀', '10% of the mass is finer than this size'], ['well graded', 'has grains of all sizes'], ['liquid limit LL', 'water content at which the soil begins to flow'], ['plastic limit PL', 'water content at which a 3 mm thread crumbles'], ['plasticity index PI', 'LL - PL'], ['A-line', 'border between clay and silt in the chart'], ['activity', 'PI divided by percent of clay']],
  ask: [['LL = 50 and PL = 22. What is PI?', '28.'], ['LL = 60 and PI = 20. Clay or silt?', 'The A-line gives 29.2. 20 lies below it, so silt, MH.'], ['All grains of a sand have nearly the same size. Is it well graded?', 'No. C_u is near 1, so it is poorly graded, SP.']],
},
permeability: {
  parts: [
    { h: 'Water finds its way', p: ['Water flows through the ground into wells, under dams and into pits. An engineer must know how much will come. In gravel it runs, and in clay it hardly moves. The number for this is the permeability k. It is about 1 cm/s in gravel and below 10⁻⁷ cm/s in clay, so more than a million times smaller.'] },
    { h: 'Darcy’s law', p: ['Water flows from a high to a low total head. The total head of a point is its height z plus the pressure head, which is the height to which water would rise in a thin tube there. Pressure alone does not decide.', 'Darcy measured the flow through sand. The flow is proportional to the lost head h and the area A, and falls with the length L of the way. With the gradient i = h/L: Q = kiA. v = ki is the Darcy speed.', 'Water does not use the whole area, but only the voids, the part n. So it really moves faster, with v/n. But for Q we always use v.'] },
    { h: 'Measuring k', p: ['For sand the head is kept constant, and the water is collected: k = QL/(Aht), where Q is the volume in the time t.', 'For fine soil this would take too long. So water falls in a thin tube with the area a. In dt the level falls by dh, and the volume -a dh goes through the soil: -a dh = k(h/L)A dt. Sort and integrate from h₁ to h₂: k = (aL/(At)) ln(h₁/h₂). Only the ratio of the heads counts. So from 90 to 45 cm the water needs as long as from 45 to 22.5 cm.'], code: r`from math import log
a, L, A = 0.8, 12, 40          # cm2, cm, cm2
k = a * L / (A * 240) * log(90 / 45)
print("k =", round(k * 1e4, 2), "x 10^-4 cm/s")
t = a * L / (A * k) * log(45 / 22.5)
print("next half takes", round(t), "s")`, lang: 'py', out: 'k = 6.93 x 10^-4 cm/s\nnext half takes 240 s\n' },
    { h: 'Layers', p: ['The ground often has layers. If water flows along them, each layer has the same gradient, and the flows add: k = Σkh/Σh, with the thickness h of each layer. If it flows across them, the same water passes all layers, and the lost heads add: k = Σh/Σ(h/k).', 'Example: 1 m with k = 4 and 3 m with k = 1. Along: 7/4 = 1.75. Across: 4/(0.25 + 3) = 1.23. Along is always larger, because the water can use the best layer. Across it must pass the worst one.'] },
    { h: 'The flow net', p: ['Under a dam the water moves in curves. We draw lines along which it flows, and lines of equal head. They cross at right angles. The picture is drawn so that all fields are nearly square.', 'If there are N_d steps from the upper to the lower water, each step loses H/N_d. A field with the side a has the gradient H/(N_d a) and, 1 m deep, the area a. So each channel carries kH/N_d, and a cancels. With N_f channels q = kH N_f/N_d for each metre of the dam.'], pic: r`   H |~~~~~~|=========|
     |      |   dam   |~~~~~~
   ---------===========---------  ground
      |  |   |       |   |  |
      |  |    \_____/    |  |
      |   \             /   |   flow lines
       \   '-----------'   /
        '-----------------'
   /////////////////////////////  rock` },
    { h: 'An example with a flow net', p: ['H = 4 m, k = 10⁻⁵ m/s, 5 channels and 10 steps. q = 10⁻⁵ × 4 × 5/10 = 2 × 10⁻⁵ m³/s for each metre. Times 86,400 s this is 1.73 m³ per day.', 'How large is the water pressure under the dam, 2 m below the lower water level, after 4 of the 10 steps? Measured from the lower water level the head there is 4 - 4 × 0.4 = 2.4 m. The point lies at z = -2 m, so its pressure head is 2.4 + 2 = 4.4 m. The pressure is 4.4 × 9.81 = 43 kPa. It pushes the dam up, so it is called uplift.'] },
    { h: 'What k depends on', p: ['Not the mean grain but the small grains close the gaps. So Hazen found for clean sand k ≈ 100 D₁₀² in cm/s, with D₁₀ in cm. Warm water is thinner and flows faster, and a denser soil lets less water pass.'] },
  ],
  words: [['permeability k', 'how easily water passes, as a speed'], ['total head', 'height plus pressure head'], ['gradient i', 'lost head divided by the length of the way'], ['Darcy speed v', 'flow divided by the whole area'], ['flow net', 'lines of flow and lines of equal head'], ['uplift', 'water pressure from below'], ['D₁₀', '10% of the grains are finer than this']],
  ask: [['k = 2 × 10⁻⁴ m/s, i = 0.1, A = 10 m². What is Q?', '2 × 10⁻⁴ m³/s, or 0.2 litres per second.'], ['v = 0.003 cm/s and n = 0.3. How fast does the water really move?', '0.01 cm/s.'], ['D₁₀ is three times larger. What does Hazen say about k?', 'Nine times larger.']],
},
effectivestress: {
  parts: [
    { h: 'Grains and water share the load', p: ['Press on wet ground. A part of the load goes from grain to grain, and the other part is carried by the water in the pores. Only the grains give friction, and only their stress makes the soil denser. So we must separate the two parts. Terzaghi did this, and it is the most important idea of soil mechanics.'] },
    { h: 'Three stresses', p: ['The total stress σ at a depth is the weight of everything above for each m², soil and water: σ = Σγh. The pore pressure is u = γ_w h_w in still water, where h_w is the depth below the water table. The effective stress is the rest: σ′ = σ - u.', 'Example: 3 m of sand with 17 kN/m³ lie above the water table, and below it the sand has 20 kN/m³. With γ_w = 10 the program gives the three stresses.'], code: r`print("depth  total  pore  effective")
for z in (3, 5, 7):
    total = 17 * 3 + 20 * (z - 3)
    pore = 10 * (z - 3)
    print(z, "m  ", total, " ", pore, "  ", total - pore)`, lang: 'py', out: 'depth  total  pore  effective\n3 m   51   0    51\n5 m   91   20    71\n7 m   131   40    91\n' },
    { h: 'Water above and water below', p: ['Under the water table σ′ grows with γ_sat - γ_w = γ′ for each metre. So we can also add γ′h directly, but then we must not subtract u once more.', 'A river rises by 1 m. In its bed σ grows by 10 kN/m², and u grows by 10 as well. So σ′ stays the same, and the bed does not sink.', 'A city pumps its ground water away. The soil above still weighs nearly the same, but u becomes smaller. So σ′ grows, and the ground sinks.'] },
    { h: 'Water that flows', p: ['If water moves through the soil, it rubs on the grains and pushes them along its way. This force is iγ_w for each m³, where i is the gradient. If the water flows down, σ′ = γ′z + iγ_w z. If it flows up, it lifts the grains: σ′ = γ′z - iγ_w z.'], pic: r`     flow down          flow up
       |  |               ^  ^
   ....v..v....       ....|..|....
   o o o o o o o      o o o o o o o
   o o o o o o o      o o o o o o o
   o o o o o o o      o o o o o o o
     pressed            lifted
   γ′z + iγ_w z       γ′z - iγ_w z` },
    { h: 'Quicksand', p: ['If the water flows up strongly enough, σ′ becomes 0. The grains no longer press on each other, there is no friction, and the sand behaves like a liquid. This happens at i_c = γ′/γ_w = (G - 1)/(1 + e). With G = 2.7 and e = 0.7 it is exactly 1, and for most sands it is near 1.', 'Behind a dam water comes out of the ground. If the gradient there is close to i_c, grains are washed away, and a pipe grows back under the dam. This is piping. So the safety i_c/i_exit should be 3 to 5 or more.'] },
    { h: 'A pit in clay', p: ['Under a clay layer lies sand with water under pressure. We dig a pit into the clay. If the clay that is left becomes too light, the water lifts the floor of the pit. This is called heave.', 'Example: the clay is 10 m thick and has 19 kN/m³. In a tube the water would rise 7 m above the bottom of the clay, so it pushes with 70 kN/m². The clay below the pit needs 19t = 70, so t = 3.7 m. The pit may be at most 6.3 m deep, and with a safety factor less. Here we use the total weight, because the water pressure is counted in full.'] },
    { h: 'Why a sand castle stands', p: ['Above the water table fine soil sucks water up like a thin tube. This water is under tension, so u = -γ_w h is negative. Then σ′ = σ - u is larger than σ. The grains are pulled together, and moist sand can stand upright. When it dries, or when it is flooded, this help is gone.'] },
  ],
  words: [['total stress σ', 'weight of all above for each m²'], ['pore pressure u', 'pressure of the water between the grains'], ['effective stress σ′', 'σ - u, carried by the grains'], ['critical gradient i_c', 'flow upwards at which σ′ becomes 0'], ['piping', 'water washes out a channel under a dam'], ['heave', 'water pressure lifts the floor of a pit'], ['capillary water', 'water sucked up above the water table']],
  ask: [['Sand with 20 kN/m³ is under water up to the surface, γ_w = 10. What is σ′ at 6 m?', '120 - 60 = 60 kN/m².'], ['G = 2.6 and e = 1. What is i_c?', '1.6/2 = 0.8.'], ['A lake becomes 2 m deeper. How does σ′ change in its bed?', 'It does not change.']],
},
compaction: {
  parts: [
    { h: 'Loose earth sinks later', p: ['Earth for a road or a dam is brought by trucks and lies loose. If it stayed like this, it would sink under the traffic and let water pass. So it is spread in thin layers and rolled. Compaction presses the grains closer together, and air leaves the soil. The water stays. So compaction takes seconds, while consolidation, in which water must leave, takes years.'] },
    { h: 'The best water content', p: ['We measure success with the dry unit weight γ_d, because it tells how many grains are in 1 m³. In dry soil the grains rub on each other and do not slide. A little water helps them. So γ_d grows with the water content w.', 'But water also needs room. When nearly all air is gone, more water only pushes the grains apart, and γ_d falls. Between them lies the highest point: the optimum moisture content OMC with the maximum dry density MDD.'], pic: r`   dry unit weight
    |             \  no-air line
    |   MDD  _      \
    |      /   \      \
    |    /       \      \
    |  /           \      \
    | /              '-.    \
    +--------+-----------------> w
            OMC
     dry side    wet side` },
    { h: 'The Proctor test', p: ['In the laboratory soil with different water contents is hammered into a mould of 1000 cm³. The light test uses a hammer of 2.6 kg that falls 310 mm, 25 blows on each of 3 layers. The heavy test uses 4.9 kg, 450 mm and 5 layers.', 'Energy is mgh × blows. Light: 2.6 × 9.81 × 0.31 × 75 = 593 J. Heavy: 2704 J, so about 4.6 times more. With more energy the soil becomes denser and needs less water. So MDD grows, and OMC falls.'] },
    { h: 'The line that no soil can cross', p: ['Without any air S = 1, so e = wG. Put this into γ_d = Gγ_w/(1 + e), and γ_d = Gγ_w/(1 + wG). This is the zero air line. Every measured point must lie below it. If a point lies above, somebody made a mistake. In practice some air always stays, and at the OMC S is often 80 to 90%.'], code: r`G, gw = 2.7, 9.81
for w in (0.10, 0.15, 0.20):
    limit = G * gw / (1 + w * G)
    print("w", round(w * 100), "% : at most", round(limit, 1), "kN/m3")`, lang: 'py', out: 'w 10 % : at most 20.9 kN/m3\nw 15 % : at most 18.9 kN/m3\nw 20 % : at most 17.2 kN/m3\n' },
    { h: 'Testing the work on site', p: ['On site a small hole is dug, the soil from it is weighed, and the hole is filled with sand of known density to find its volume. Then w is measured, and γ_d = γ/(1 + w).', 'Example: γ = 20.5 kN/m³, w = 14%. γ_d = 20.5/1.14 = 18.0. The laboratory gave MDD = 18.6. The relative compaction is 18.0/18.6 = 96.7%. Often 95% is asked for, so this is good enough. Always compare dry with dry.'] },
    { h: 'How much water must be added?', p: ['2000 m³ of soil with a dry density of 1.7 t/m³ have 9% of water and need 14%. The dry mass is 3400 t. The water content is counted on the dry mass, so 3400 × 0.05 = 170 t of water are needed.'] },
    { h: 'Dry side, wet side, and rollers', p: ['On the dry side of the OMC the clay plates lie in disorder, like a house of cards. The soil is stronger there, but it lets more water pass and swells more. On the wet side the plates lie parallel, and the soil is tighter. So the clay core of a dam is compacted a little wet, and the ground under a road rather dry.', 'The machine must fit the soil. Sand needs shaking, so a vibrating roller. Clay must be kneaded, so a sheep foot roller with many feet. A smooth roller is for gravel and for finishing.'] },
  ],
  words: [['compaction', 'pressing air out of the soil by machines'], ['dry unit weight γ_d', 'weight of the grains in 1 m³'], ['OMC', 'water content with the largest γ_d'], ['MDD', 'the largest γ_d of the test'], ['zero air line', 'limit of γ_d if no air is left'], ['relative compaction', 'γ_d on site divided by MDD'], ['sheep foot roller', 'roller with feet that kneads clay']],
  ask: [['γ = 19.8 kN/m³ and w = 10%. MDD = 18.9. What is the relative compaction?', '18/18.9 = 95%.'], ['More energy is used. What happens to OMC?', 'It falls.'], ['What leaves the soil in compaction, and what in consolidation?', 'Air in compaction, water in consolidation.']],
},
consolidation: {
  parts: [
    { h: 'Why houses sink for years', p: ['A house stands on sand and sinks a little while it is built. Then it is finished. On clay the same house goes on sinking for years. The reason is water. A saturated clay can only become thinner if water leaves it, and water needs a long time to pass its tiny pores. This slow process is consolidation.', 'We ask two questions: how far does it sink in the end, and how long does it take?'] },
    { h: 'First the water, then the grains', p: ['Think of a spring in a pot full of water, with a lid that has a tiny hole. Put a load on the lid. At first the water carries all of it, and the spring feels nothing. As water escapes, the lid sinks, and the spring takes over more and more.', 'The spring is the skeleton of grains. So at the start the pore pressure grows by the whole load Δσ. In the end it is back to normal, and the effective stress has grown by Δσ.'] },
    { h: 'How far?', p: ['Solids do not become smaller, only the voids. With 1 m³ of solids the height 1 + e₀ falls by Δe. So a layer of the thickness H sinks by ΔH = H Δe/(1 + e₀).', 'Tests show that e falls in a straight line with the logarithm of the effective stress. The slope is the compression index C_c. So ΔH = C_c H/(1 + e₀) × log₁₀((σ₀′ + Δσ)/σ₀′). σ₀′ is taken in the middle of the layer.', 'Example: H = 5 m, C_c = 0.32, e₀ = 1, σ₀′ = 80, Δσ = 40 kN/m². ΔH = 0.8 × log 1.5 = 0.141 m.'] },
    { h: 'The clay remembers', p: ['If a clay once carried more than today, for example a glacier, it is already pressed together. Under a new load it hardly sinks until the old pressure is reached. The old one is the preconsolidation pressure σ_c′. OCR = σ_c′/σ₀′ is above 1 for such an over-consolidated clay.', 'Up to σ_c′ we use the small index C_r, and beyond it C_c. In our example let σ_c′ = 100 and C_r = 0.04. Then ΔH = 0.1 × log(100/80) + 0.8 × log(120/100) = 9.7 + 63.3 = 73 mm, only half.'] },
    { h: 'How long?', p: ['d is the longest way that water must go to leave the clay. If there is sand above and below, d = H/2. If it can leave on one side only, d = H.', 'If d is twice as long, twice as much water must leave, and the gradient that drives it is only half. So the time is four times longer: t grows with d². The time factor T_v = c_v t/d² holds this together. c_v is the coefficient of consolidation, in m² per year. The degree of consolidation U is the part of the final settlement that has happened. U = 50% needs T_v = 0.197, and U = 90% needs 0.848.'], pic: r`   two ways out            one way out
   . . sand . . .          . . sand . . .
   -------------           -------------
      ^  ^   }               ^  ^   }
      |  |   } d = H/2       |  |   }
   clay      }             clay     } d = H
      |  |                   |  |   }
      v  v                   |  |   }
   -------------           -------------
   . . sand . . .          //// rock ////` },
    { h: 'The whole example', p: ['Our clay of 5 m has c_v = 1.5 m² per year. The program finds the times for sand on both sides and for rock below.'], code: r`from math import log10
final = 0.32 * 5 / (1 + 1) * log10(120 / 80) * 1000
print("final", round(final), "mm")
for name, d in (("two ways", 2.5), ("one way", 5)):
    t50, t90 = 0.197 * d*d / 1.5, 0.848 * d*d / 1.5
    print(name, " 50% after", round(t50, 1), "years, 90% after", round(t90, 1))`, lang: 'py', out: 'final 141 mm\ntwo ways  50% after 0.8 years, 90% after 3.5\none way  50% after 3.3 years, 90% after 14.1\n' },
    { h: 'Making it faster', p: ['Engineers can shorten the way of the water with vertical drains of sand. The final settlement stays nearly the same, but it comes in months and not in years, before the house is built. Even after all extra pore pressure is gone, the clay goes on creeping a little. This is called secondary settlement.'] },
  ],
  words: [['consolidation', 'clay becomes thinner because water leaves it'], ['compression index C_c', 'how much e falls when the stress grows ten times'], ['preconsolidation pressure', 'the largest effective stress of the past'], ['OCR', 'σ_c′ divided by σ₀′'], ['drainage path d', 'the longest way of the water'], ['time factor T_v', 'c_v t/d²'], ['degree of consolidation U', 'part of the final settlement that is done']],
  ask: [['A clay layer of 6 m lies between two layers of sand. What is d?', '3 m.'], ['The final settlement is 150 mm, and U = 60%. How far has it sunk?', '90 mm.'], ['A sample 2 cm thick needs 5 minutes. How long does one of 4 cm need, with the same drainage?', 'Four times as long, 20 minutes.']],
},
shearstrength: {
  parts: [
    { h: 'Soil fails by sliding', p: ['Pour dry sand on the floor. It makes a hill, and its sides never become steeper than a certain angle. Then grains slide down. A slope, a wall and a foundation fail in the same way: one part of the soil slides along another. So we ask how large the shear stress on a plane may become. This limit is the shear strength τ_f.'] },
    { h: 'Friction and cohesion', p: ['Two things hold the soil on the plane. The first is friction. It grows with the stress σ that presses the two sides together, like a book on a table. The second is cohesion c, which acts without any pressure. Coulomb put both together: τ_f = c + σ tan φ. φ is the friction angle.', 'Only grains rub on each other, not water. So the law is right with the effective stress σ′ = σ - u, and with the values c′ and φ′. Clean sand has c = 0. Example: c′ = 15 kN/m², φ′ = 25°, σ′ = 80 kN/m²: τ_f = 15 + 80 × 0.466 = 52 kN/m².'] },
    { h: 'On which plane does it break?', p: ['In the ground the stress is different in each direction. σ₁ is the largest and σ₃ the smallest. All planes together form the circle of Mohr. The soil fails when the circle grows so large that it touches the line of Coulomb.', 'The triangle in the picture gives sin φ = radius/(distance of the centre + c cot φ). Sort this, and σ₁ = σ₃N + 2c√N, with N = tan²(45° + φ/2). The angle at the centre is 90° + φ, and angles in the circle are twice as large as in the soil. So the soil slides on a plane at 45° + φ/2 to the plane of σ₁.'], pic: r`   shear stress
    |
    |                               ......
    |                          .....
    |                    ......ooo
    |              ......         ooo
    |         .....  o               o
    |   ......      o                 o
    |...           o                   o
    +--------------o---------+---------o-------> σ
                   σ₃     centre       σ₁
   dots: c + σ tan φ,  o: the circle` },
    { h: 'The triaxial test', p: ['A cylinder of soil stands in water. The water presses on it from all sides with σ₃. Then a rod presses on its top until it breaks. The extra stress of the rod is the deviator stress, so σ₁ = σ₃ + deviator.', 'Two tests give two equations. Example: σ₃ = 50 gives σ₁ = 210, and σ₃ = 150 gives σ₁ = 510 kN/m². Subtract: 300 = 100N, so N = 3 and φ = 30°. Then 210 = 150 + 2c√3, so c = 17 kN/m².'] },
    { h: 'Does the water have time to leave?', p: ['If the cylinder is loaded slowly, water can leave, and no extra pore pressure appears. This is the drained test CD. In the test CU the sample first consolidates, and then it is loaded fast while u is measured. In the test UU the water can never leave.', 'In a saturated UU test more side pressure only raises u, and σ′ stays the same. So all circles have the same size, and φ_u = 0. The strength is one number, c_u. If the cylinder stands in the air, σ₃ = 0, and it breaks at q_u. The radius of the circle is half of it, so c_u = q_u/2.', 'Use the undrained strength for a fast load on clay. Use c′ and φ′ for sand and for the long time.'] },
    { h: 'A test with measured pore pressure', p: ['CU test on a clay with c′ = 0: σ₃ = 200, deviator 150, pore pressure 80 kN/m². Take u away from both stresses. The circle only moves to the left and keeps its size.'], code: r`from math import asin, degrees
s3, dev, u = 200, 150, 80
a3, a1 = s3 - u, s3 + dev - u
phi = degrees(asin((a1 - a3) / (a1 + a3)))
print("effective", a3, a1)
print("phi", round(phi, 1), "degrees")
print("plane at", round(45 + phi / 2, 1), "degrees")`, lang: 'py', out: 'effective 120 270\nphi 22.6 degrees\nplane at 56.3 degrees\n' },
    { h: 'Dense sand, loose sand, earthquakes', p: ['In dense sand the grains lock into each other. To slide, they must climb over each other. So the volume grows, and the strength has a peak. Loose sand falls closer together while it slides.', 'If loose, fine sand is full of water and an earthquake shakes it, it wants to become denser, but the water cannot leave so fast. u grows until σ′ = 0. Then the strength is gone, and houses sink into the ground. This is liquefaction.'] },
  ],
  words: [['shear strength τ_f', 'the largest shear stress on a plane'], ['cohesion c', 'strength without pressure on the plane'], ['friction angle φ', 'tan φ is the friction coefficient of the soil'], ['deviator stress', 'σ₁ - σ₃'], ['undrained', 'the water has no time to leave'], ['c_u', 'undrained strength of clay, q_u/2'], ['liquefaction', 'loose wet sand loses all strength when it is shaken']],
  ask: [['Sand has φ = 30°, so N = 3, and σ₃ = 60 kN/m². What is σ₁ at failure?', '180 kN/m².'], ['A clay cylinder breaks at q_u = 110 kN/m². What is c_u?', '55 kN/m².'], ['A bank is put on soft clay in one week. Drained or undrained?', 'Undrained. The water has no time to leave.']],
},
soilstress: {
  parts: [
    { h: 'The load spreads', p: ['A column presses on the ground. Directly below it the stress is large. Deeper down more and more soil helps to carry, so each m² gets less. For the settlement of a soft layer 5 m below, we must know how much of the load arrives there. This lesson finds the extra stress σ_z. The weight of the soil itself comes on top of it.'] },
    { h: 'The quick rule: 2 to 1', p: ['Assume that the load spreads to each side by 1 m for 2 m of depth. At the depth z a footing with the sides B and L has grown by z/2 on each of its four sides. So the area is (B + z)(L + z), and σ_z = Q/((B + z)(L + z)). The total force stays the same.', 'Example: 720 kN on 1.5 m × 1.5 m. Directly below the footing 320 kN/m². 1.5 m deeper 720/9 = 80 kN/m². This is a mean value. The rule is simple, and for a first check it is good enough.'], pic: r`             | Q
             v
         +-------+
   ------|   B   |------
        /         \
       /           \      z
      /             \
     /    B + z      \
    v v v v v v v v v v` },
    { h: 'Boussinesq', p: ['In 1885 Boussinesq solved the exact problem: one point load Q on an elastic ground that is the same everywhere and has no end. At the depth z and the sideways distance r: σ_z = (3Q/(2πz²)) × 1/(1 + (r/z)²)^(5/2).', 'Directly below the load r = 0, and 3/(2π) = 0.4775. So σ_z = 0.4775Q/z². Twice the depth means a quarter of the stress. The stiffness E does not appear in the formula.'] },
    { h: 'Loads add up', p: ['The ground is treated as elastic, so the stresses of several loads are added. This is superposition. Example: two columns with 800 kN each stand 3 m apart. What is σ_z 3 m below the first one? The program adds both. The neighbour brings less than a fifth of the other, because r = z.'], code: r`from math import pi
def point(Q, z, r):
    return 3*Q / (2*pi*z*z) / (1 + (r/z)**2)**2.5
own = point(800, 3, 0)
other = point(800, 3, 3)
print("own column  ", round(own, 1))
print("neighbour   ", round(other, 1))
print("together    ", round(own + other, 1), "kN/m2")`, lang: 'py', out: 'own column   42.4\nneighbour    7.5\ntogether     49.9 kN/m2\n' },
    { h: 'Round tanks and walls', p: ['A real footing is not a point. Cut it into small pieces and add them with an integral. For a round area with the radius R and the pressure q, below its middle: σ_z = q[1 - 1/(1 + (R/z)²)^(3/2)]. A tank with R = 2 m and q = 120 kN/m² gives at z = 2 m: 120 × (1 - 1/2.83) = 77.6 kN/m².', 'A long wall is a line load q in kN/m. Below it σ_z = 2q/(πz). It falls only with 1/z, not with 1/z², because the load can spread to two sides only.'] },
    { h: 'Any shape', p: ['Newmark drew rings and rays so that each field brings the same stress to the point below the centre. You draw the plan of the building on the chart, with its scale chosen so that the depth z fits. The point that you ask for lies on the centre. Then count the covered fields N: σ_z = I × N × q, with I often 0.005.', 'For rectangles there are tables for the point below a corner. For the middle of a rectangle cut it into four equal parts that meet there, and take four times the corner value of one part.'] },
    { h: 'How deep must we look?', p: ['The zone in which σ_z is more than 10% of q is called the pressure bulb. Under a square footing it reaches about 2B down, under a long strip about 6B. So a wide building feels soft layers that a small footing never feels. So the bore holes must be deeper for a wide building.'] },
  ],
  words: [['σ_z', 'extra vertical stress from the load'], ['2:1 rule', 'the load spreads 1 to the side for 2 down'], ['Boussinesq', 'exact stress under a point load on elastic ground'], ['superposition', 'stresses of several loads are added'], ['Newmark chart', 'count covered fields to find σ_z'], ['pressure bulb', 'the zone that still feels 10% of the load']],
  ask: [['A point load gives 90 kN/m² at 1 m directly below. What does it give at 3 m?', '90/9 = 10 kN/m².'], ['600 kN stand on 2 m × 2 m. What is σ_z at 3 m with the 2:1 rule?', '600/25 = 24 kN/m².'], ['A plan covers 50 fields, I = 0.005, q = 100 kN/m². What is σ_z?', '25 kN/m².']],
},
earthpressure: {
  parts: [
    { h: 'Why a wall falls', p: ['Earth behind a wall pushes sideways, because its grains want to slide down. The push grows with the depth, as in water, but it is weaker, because friction holds the grains. An engineer needs the whole force and the height at which it acts. With them he can test whether the wall tips over or slides away.'] },
    { h: 'Three cases', p: ['The sideways pressure is K times the vertical stress γz. K depends on what the wall does. If it does not move at all, the earth is at rest, and K₀ = 1 - sin φ. If it gives way a little, the soil follows and its friction starts to hold. The push falls to its smallest value, the active pressure. If the wall is pressed into the earth, the soil resists until it breaks. This is the largest value, the passive pressure.'] },
    { h: 'The numbers K', p: ['In the active case the vertical stress is σ₁ and the sideways stress is σ₃. Soil that fails has σ₁ = Nσ₃ with N = (1 + sin φ)/(1 - sin φ). So K_a = 1/N = (1 - sin φ)/(1 + sin φ). In the passive case the two change their places, and K_p = N = 1/K_a. This is the theory of Rankine, for a smooth, upright wall.', 'For φ = 30°: K_a = 1/3, K₀ = 0.5, K_p = 3. So the passive pressure is nine times the active one.'] },
    { h: 'The force on the wall', p: ['The pressure p = K_aγz grows along a straight line. Its picture is a triangle with the base K_aγH. The force for each metre of the wall is the area, P = ½K_aγH², and it acts at the centroid, H/3 above the bottom.', 'A load q on the ground behind the wall adds K_aq at every depth. This is a rectangle with the force K_aqH at H/2. Example: H = 6 m, γ = 18 kN/m³, φ = 30°, q = 12 kN/m². 108 kN at 2 m and 24 kN at 3 m. Together 132 kN at (216 + 72)/132 = 2.18 m.'], pic: r`      q = 12 kN/m2
      v v v v v v
   |#|----------------
   |#|->|      |\
   |#|->|      | \
   |#|->|   +  |  \
   |#|->|      |   \     H = 6 m
   |#|->|      |    \
   |#|->|      |     \
   -----+------+------+
         4      36  kN/m2` },
    { h: 'Water is worse than earth', p: ['If water stands behind the wall, the soil is lighter, and we use γ′. But the water itself pushes with its full pressure γ_w z. It has no friction, so its K is 1. The program compares a wall of 4 m, dry and full of water. So walls have drain holes.'], code: r`H, Ka, gw = 4, 1/3, 10
dry = 0.5 * Ka * 18 * H**2
soil = 0.5 * Ka * (20 - gw) * H**2
water = 0.5 * gw * H**2
print("dry", round(dry, 1), "kN")
print("wet", round(soil, 1), "+", round(water, 1), "=", round(soil + water, 1), "kN")`, lang: 'py', out: 'dry 48.0 kN\nwet 26.7 + 80.0 = 106.7 kN\n' },
    { h: 'Clay can stand alone for a while', p: ['Cohesion helps the soil to hold itself: p_a = K_aγz - 2c√K_a. Near the top this is negative. Soil and wall cannot pull each other for long, so a crack opens, down to z_c = 2c/(γ√K_a).', 'Below it the soil pushes. Down to twice this depth the pull above and the push below are equal. So a vertical cut can stand without a wall up to 2z_c. Example: c = 15 kN/m², γ = 18 kN/m³, φ = 0: z_c = 1.67 m, and the cut may be 3.3 m deep. When rain fills the crack, this is no longer safe.'] },
    { h: 'Testing the wall', p: ['The wall of 6 m without the load q gets 108 kN at 2 m. It weighs 300 kN for each metre, and its weight acts 1.8 m from the front edge, the toe. Turning over: 300 × 1.8 = 540 against 108 × 2 = 216. The safety is 2.5, which is good.', 'Sliding: with the friction 0.5 the ground holds 150 kN against 108 kN. This is only 1.39, below the wanted 1.5. So this wall needs to be heavier or must go deeper into the ground. All checks must be passed, not only one.'] },
  ],
  words: [['active pressure', 'the smallest push, when the wall gives way'], ['passive pressure', 'the largest resistance, when the wall is pushed in'], ['pressure at rest', 'when the wall does not move'], ['K_a', '(1 - sin φ)/(1 + sin φ)'], ['surcharge q', 'a load on the ground behind the wall'], ['tension crack', 'crack at the top of clay, 2c/(γ√K_a) deep'], ['toe', 'the front lower edge of a wall']],
  ask: [['K_a = 1/3, γ = 18 kN/m³, H = 4 m. What is the active force for each metre?', '½ × 1/3 × 18 × 16 = 48 kN.'], ['At which height does the force of a surcharge act?', 'At half of the height of the wall.'], ['K_a = 0.25. What is K_p?', '4.']],
},
slopes: {
  parts: [
    { h: 'What holds a hill?', p: ['Each piece of soil in a slope is pulled down by its weight. The strength of the soil along the sliding plane holds it. The safety factor is F = what holds/what drives. If F falls to 1, the slope comes down. Nothing needs to change on the surface. Often it is enough that rain raises the water pressure.'] },
    { h: 'A long slope of dry sand', p: ['Look at a block with the weight W on a plane with the angle β. Along the slope W sin β pulls, and W cos β presses on the plane. Friction holds with W cos β tan φ. So F = tan φ/tan β. W is gone, so the height of the slope and the thickness of the layer do not count.', 'Example: φ = 34° and β = 25°: F = 0.675/0.466 = 1.45.'], pic: r`                          _.-'
                     .-[W]
                 _.-'   |
             _.-'       |  weight
         _.-'           v
     _.-'  ) β
   -'-------------------------
   pulls W sin β,  holds W cos β tan φ` },
    { h: 'The same slope after rain', p: ['Now water flows along the slope, up to its surface. The saturated soil pulls with γ_sat. But the water carries a part of the pressure on the plane, so friction gets only γ′. So F = (γ′/γ_sat) × tan φ/tan β. γ′ is about half of γ_sat.', 'With 10 and 20 kN/m³ our slope falls from 1.45 to 0.72. It slides. So water must be led away from hill roads by drains.', 'If a slope lies completely under still water, both sides have γ′, and F is the same as for dry sand.'] },
    { h: 'A little cohesion', p: ['With cohesion F = (c + γz cos²β tan φ)/(γz sin β cos β) for a plane at the depth z. Near the surface c is large compared with the weight, so a thin layer stands well. Deeper down the weight wins. The program takes c = 10 kN/m², γ = 19 kN/m³, φ = 25°, β = 30°. In this soil a layer of more than 6.3 m slides, although β is larger than φ and dry sand could not stand at all.'], code: r`from math import radians, sin, cos, tan
c, g, phi, b = 10, 19, radians(25), radians(30)
for z in (1, 3, 6.32, 10):
    hold = c + g * z * cos(b)**2 * tan(phi)
    pull = g * z * sin(b) * cos(b)
    print(z, "m: F =", round(hold / pull, 2))`, lang: 'py', out: '1 m: F = 2.02\n3 m: F = 1.21\n6.32 m: F = 1.0\n10 m: F = 0.93\n' },
    { h: 'Clay slides on a circle', p: ['In clay the sliding plane is curved, nearly a part of a circle. Take moments about its centre. The weight W of the sliding part has the arm x. The cohesion c acts along the arc L with the arm R. So for φ = 0: F = cLR/(Wx).', 'Example: c = 35 kN/m², L = 22 m, R = 15 m, W = 1300 kN/m, x = 7 m. F = 11,550/9100 = 1.27. We must try many circles, because the smallest F is the true one. If there is friction too, the sliding part is cut into upright slices, and their forces are added.'] },
    { h: 'Taylor’s number', p: ['Taylor calculated many slopes and put the results into a table. His stability number is S_n = c/(FγH), and it depends only on φ and the angle of the slope. So we do not need to try circles. Example: S_n = 0.1, c = 24 kN/m², γ = 20 kN/m³, and F shall be 1.5. H = 24/(1.5 × 20 × 0.1) = 8 m.'] },
    { h: 'Sheet piles and dams', p: ['If there is no room for a slope, steel sheets are driven into the ground. Behind them acts the active pressure, and in front of their foot the passive one. A high sheet wall gets an anchor near its top. All sideways forces must balance, so anchor = active - passive. Example: 180 - 110 = 70 kN for each metre. With anchors every 3 m each one holds 210 kN.', 'An earth dam has its own danger. If the lake is emptied quickly, the water inside the soil is still there, but the water outside no longer presses on the slope. So then the side of the lake may slide.'] },
  ],
  words: [['safety factor F', 'holding divided by driving'], ['long slope', 'a slope that slides on a plane parallel to its surface'], ['seepage', 'water that flows through the soil'], ['slip circle', 'the curved plane on which clay slides'], ['stability number S_n', 'c/(FγH), from a table'], ['sheet pile', 'steel sheet driven into the ground as a wall'], ['quick lowering', 'emptying a lake faster than the soil can drain']],
  ask: [['tan φ = 0.7 and tan β = 0.5, dry sand. What is F?', '1.4.'], ['A dry sand slope of 5 m is safe. Is one of 50 m with the same angle safe too?', 'Yes, its height does not count.'], ['Why does a slope slide after heavy rain?', 'The pore pressure lowers the friction, and the wet soil is heavier.']],
},
shallowfound: {
  parts: [
    { h: 'How much can the ground carry?', p: ['Put your heel on soft ground. It sinks, and beside it the ground comes up. The soil has slid away to the side along a curved plane. A house on weak soil can fail in the same way. The pressure at which this happens is the ultimate bearing capacity q_u. From it we find how wide a footing must be.'], pic: r`                 | load
                 v
   ___        +-----+        ___
      ''--..__|#####|__..--''      ground lifts
       \       \   /       /
        \       \ /       /
         '-._    v    _.-'
             '-.___.-'      sliding plane` },
    { h: 'Terzaghi’s three parts', p: ['Three things work against the sliding. The cohesion along the plane gives cN_c. The soil beside the footing, down to its depth D, presses on the sliding part with γD, which gives γDN_q. The weight of the sliding soil itself gives ½γBN_γ, with the width B. So for a long strip q_u = cN_c + γDN_q + ½γBN_γ.', 'The numbers N_c, N_q and N_γ depend only on φ and grow quickly with it. For a square footing the formula is 1.3cN_c + γDN_q + 0.4γBN_γ.'] },
    { h: 'Gross, net and safe', p: ['Before the footing was built, the soil at the depth D already carried γD. This part is not new. So the net capacity is q_nu = q_u - γD. Only the net part is uncertain, so only it is divided by the safety factor, usually 3. Then γD is added again: q_safe = q_nu/F + γD.'] },
    { h: 'A full example, and water', p: ['A strip has B = 2 m, D = 1.5 m, c = 10 kN/m², γ = 18 kN/m³ and φ = 30°. Terzaghi’s numbers are N_c = 37.2, N_q = 22.5, N_γ = 19.7. In the second line the ground water has risen to the bottom of the footing. Then the soil below is lighter, and the last part uses γ′ = 9. If the water rises up to the surface, the middle part also uses γ′. Water deeper than B below the footing changes nothing.'], code: r`def strip(below):            # unit weight below the footing
    qu = 10 * 37.2 + 18 * 1.5 * 22.5 + 0.5 * below * 2 * 19.7
    net = qu - 18 * 1.5
    return round(qu), round(net / 3 + 18 * 1.5)
print("qu, safe:", *strip(18))
print("with water:", *strip(9))`, lang: 'py', out: 'qu, safe: 1334 463\nwith water: 1157 404\n' },
    { h: 'Clay under a fast load', p: ['The water in clay has no time to leave, so φ = 0. Then N_c = 5.7, N_q = 1 and N_γ = 0, and q_u = 5.7c + γD for a strip. B does not appear. So a wider footing on clay carries more load, but not more pressure. On sand it also carries more pressure.', 'Skempton found that deeper footings in clay carry more: N_c = 5(1 + 0.2D/B)(1 + 0.2B/L), with D/B not above 2.5. A square footing with D = B has N_c = 7.2.'] },
    { h: 'A load that is not in the middle', p: ['If the load stands e away from the middle, one edge is pressed more. Meyerhof’s rule is simple: use only the part of the footing that has the load in its middle. Its width is B′ = B - 2e. Example: B = 2.5 m, L = 3 m, e = 0.25 m. B′ = 2 m, so the footing counts as 2 m × 3 m.'] },
    { h: 'Dense and loose soil', p: ['Dense sand and stiff clay fail suddenly, and the ground lifts on the side. This is general shear failure. Loose soil first becomes denser under the footing and sinks a lot, and no clear plane forms. This is local failure. For it we use only ⅔ of c and ⅔ of tan φ.'] },
  ],
  words: [['ultimate bearing capacity q_u', 'pressure at which the soil slides away'], ['net capacity q_nu', 'q_u - γD'], ['safe capacity', 'net capacity/F + γD'], ['N_c, N_q, N_γ', 'numbers that depend on φ'], ['strip footing', 'a long footing under a wall'], ['effective width B′', 'B - 2e for a load off the middle'], ['local failure', 'loose soil sinks a lot before it slides']],
  ask: [['A strip on the surface of clay with c = 30 kN/m². What is q_u after Terzaghi?', '5.7 × 30 = 171 kN/m².'], ['q_nu = 360, γD = 20 kN/m², F = 3. What is the safe pressure?', '120 + 20 = 140 kN/m².'], ['Why is N_γ not important in clay under a fast load?', 'φ = 0, so N_γ = 0.']],
},
settlement: {
  parts: [
    { h: 'Strong enough, but too low', p: ['A footing can be far from sliding away and still sink too much. Then doors jam, and walls crack. If the whole house sinks evenly by 30 mm, little happens. If one column sinks by 30 mm and the next one not at all, the walls between them are bent and crack. So we look at the largest settlement and at the difference between the columns.'] },
    { h: 'Three parts', p: ['The settlement has three parts: S = S_i + S_c + S_s. S_i comes at once, because the soil changes its shape like rubber. S_c is the consolidation, which needs time, because water must leave the clay. S_s is a slow creeping that follows. In sand nearly all comes at once. In clay S_c is mostly the largest part.', 'For the first part S_i = qB(1 - ν²)I/E. q is the pressure, B the width, and I a number for the shape and the stiffness of the footing. ν tells how much a body becomes wider when it is pressed. For saturated clay under a fast load ν = 0.5. Example: q = 120 kN/m², B = 2.5 m, E = 20,000 kN/m², I = 0.8: 120 × 2.5 × 0.75 × 0.8/20,000 = 9 mm.'] },
    { h: 'The plate load test', p: ['We can also ask the soil itself. In the pit of the later footing a steel plate of 300 to 750 mm is loaded step by step, and its settlement is measured. Then we calculate from the small plate to the large footing, at the same pressure.'], pic: r`          load
           ||
           vv
   ----+   ||   +----       +---- footing B_f ----+
       |  ====  |           |#####################|
       +--------+           |                     |
         (    )             (                     )
          '--'               \                   /
      feels little            '-.             .-'
      soil                       '-._______.-'
                                feels much soil` },
    { h: 'From the plate to the footing in clay', p: ['The stressed zone under a footing is about 2B deep. If B is 5 times larger, the zone is 5 times deeper. We assume that the clay is equally stiff everywhere. So the settlement is also 5 times larger: S_f/S_p = B_f/B_p.'] },
    { h: 'From the plate to the footing in sand', p: ['Sand becomes stiffer with the depth, because the weight above presses its grains together. The large footing reaches this stiffer sand. So it sinks more than the plate, but not in proportion. Terzaghi and Peck found from tests S_f/S_p = [B_f(B_p + 0.3)/(B_p(B_f + 0.3))]², with the widths in metres.', 'For very wide footings this goes to [(B_p + 0.3)/B_p]². With a plate of 0.3 m it is 4. So by this formula no footing on sand sinks more than 4 times as much as this plate.'], code: r`def sand(Bf, Bp=0.3):
    return (Bf * (Bp + 0.3) / (Bp * (Bf + 0.3)))**2
for B in (1, 2, 4, 20):
    print(B, "m: clay", round(8 * B / 0.3, 1), "mm, sand", round(8 * sand(B), 1), "mm")`, lang: 'py', out: '1 m: clay 26.7 mm, sand 18.9 mm\n2 m: clay 53.3 mm, sand 24.2 mm\n4 m: clay 106.7 mm, sand 27.7 mm\n20 m: clay 533.3 mm, sand 31.1 mm\n' },
    { h: 'What the plate cannot see', p: ['In the program the plate sank 8 mm. But the plate only feels the soil about 2 × 0.3 = 0.6 m deep. If soft clay lies 3 m below, the plate does not notice it, and the building will. So a plate test never replaces a bore hole. And it is short, so it does not show the slow consolidation of clay.', 'The bearing capacity also changes with the size. On clay it is the same as for the plate. For sand on the surface it grows with B_f/B_p.'] },
    { h: 'Limits and help', p: ['Indian practice allows about 50 mm for a footing on sand and 75 mm on clay. Two columns 6 m apart may differ by about 6000/300 = 20 mm. The pressure that we finally allow is the smaller one of two: safe against sliding, and small enough for the settlement.', 'If the ground is soft and uneven, one thick plate under the whole house, a raft, bridges the weak places. Long buildings are cut by joints, or the soil is loaded with earth before the work starts.'] },
  ],
  words: [['immediate settlement', 'comes at once with the load'], ['differential settlement', 'difference between two points'], ['angular distortion', 'this difference divided by the distance'], ['plate load test', 'loading a small steel plate on the soil'], ['allowable pressure', 'safe against sliding and against too much settlement'], ['raft', 'one foundation plate under the whole house']],
  ask: [['Clay: a 0.3 m plate sinks 5 mm. How far does a 1.8 m footing sink at the same pressure?', '30 mm.'], ['Two columns stand 5 m apart. One sinks 10 mm more. What is the angular distortion?', '10/5000 = 1/500.'], ['How deep does a plate of 0.6 m feel the soil?', 'About 1.2 m.']],
},
piles: {
  parts: [
    { h: 'When the upper soil is too weak', p: ['A bridge stands in a river with 10 m of soft mud. No footing can rest on the mud. So long piles of concrete or steel go through it. A pile carries in two ways: with its tip, which stands on the soil below, and along its side, where the soil holds it by friction. If the tip stands on rock, we speak of an end bearing pile. If the side carries most of the load, it is a friction pile.'] },
    { h: 'One pile in clay', p: ['The load at failure is Q_u = q_b A_b + f_s A_s. A_b = πd²/4 is the area of the tip, and A_s = πdL the area of the side.', 'For a deep footing in clay N_c grows only up to 9, so the tip carries 9c_u. Along the side the clay sticks with αc_u. α is about 1 for soft clay. It is only 0.3 to 0.5 for stiff clay, because a gap forms while the pile goes in.', 'Example: d = 0.5 m, L = 12 m, c_u = 60 kN/m² along the side with α = 0.5, and 100 kN/m² at the tip. Side: 30 × 18.85 = 565 kN. Tip: 900 × 0.196 = 177 kN. Together 742 kN, and with a safety of 2.5 the pile may carry 297 kN.'], pic: r`        | Q
        v
      +---+
     ^|   |^     side: α c_u
     ^|   |^     on π d L
     ^|   |^
     ^|   |^
      +---+
       ^^^       tip: 9 c_u on π d²/4` },
    { h: 'Piles in sand', p: ['In sand the side holds by friction. The sand presses on the pile with Kσ_v′, so f_s = Kσ_v′ tan δ. δ is the friction angle between pile and sand. The tip carries σ_v′N_q. Both grow with the depth, but tests show that they stop growing at about 15 to 20 diameters. So calculate with a constant value below this depth.'] },
    { h: 'A group of piles', p: ['Several piles stand under one thick plate. If they stand close together, the clay between them moves down with them. Then the group acts like one large block with the outline of the group. Its side is outline × L × c_u, and its tip is 9c_u × area.', 'The group carries the smaller one of two values: n single piles, or the block. The efficiency is the group load divided by n single piles. The program takes 3 × 3 piles with d = 0.5 m and L = 12 m in soft clay, c_u = 30 kN/m² and α = 1.'], code: r`from math import pi
d, L, c, n = 0.5, 12, 30, 9
single = 9 * c * pi * d*d / 4 + c * pi * d * L
for s in (0.75, 1.0, 1.5):
    b = 2 * s + d                  # side of the block
    block = c * 4 * b * L + 9 * c * b*b
    group = min(n * single, block)
    print(s, "m:", round(group), "kN, efficiency", round(group / (n * single), 2))`, lang: 'py', out: '0.75 m: 3960 kN, efficiency 0.71\n1.0 m: 5288 kN, efficiency 0.95\n1.5 m: 5567 kN, efficiency 1.0\n' },
    { h: 'When friction pulls down', p: ['New earth is filled around a pile, or ground water is pumped away. Then the upper soil sinks for years, more than the pile. It rubs on the pile and pulls it down. This is negative skin friction. It is not a help but an extra load: αc_u times the side area in the sinking layer. Example: 3 m of sinking clay with αc_u = 20 kN/m² and d = 0.5 m bring 20 × π × 0.5 × 3 = 94 kN.'] },
    { h: 'What the hammer tells', p: ['A hammer with the weight W falls by H on the pile, and the pile goes down by S. In hard ground S is small, so the pile carries much. Work of the hammer = load × way, with a part C for losses and a safety of 6: Q = WH/(6(S + C)). C is 2.5 cm for a drop hammer. Example: 25 kN fall 120 cm, S = 0.8 cm: 3000/(6 × 3.3) = 152 kN.', 'The result is only rough, above all in clay. The best way is a load test on a real pile.'] },
    { h: 'Special piles', p: ['Driven piles press the soil aside. In loose sand they make it denser, so a group can carry more than n single piles. Bored piles are made in a hole, without shaking the houses nearby. In black cotton soil, which swells and shrinks, under-reamed piles have a wide bulb at their foot that holds them in the quiet soil below.'] },
  ],
  words: [['end bearing pile', 'carries mostly with its tip'], ['friction pile', 'carries mostly along its side'], ['α', 'the part of c_u that sticks to the pile'], ['block failure', 'the group sinks as one large pile'], ['group efficiency', 'group load divided by n single piles'], ['negative skin friction', 'sinking soil pulls the pile down'], ['under-reamed pile', 'bored pile with a wide foot']],
  ask: [['c_u at the tip is 80 kN/m², the tip has 0.2 m². What does the tip carry?', '9 × 80 × 0.2 = 144 kN.'], ['6 piles carry 300 kN each, the block 1500 kN. What does the group carry?', '1500 kN.'], ['Why can negative friction be dangerous?', 'It is an extra load, and the help of the friction in this layer is lost.']],
},
siteinvest: {
  parts: [
    { h: 'Look before you build', p: ['All other parts of a building are made by people who know their strength. The ground is not. Under one corner there may be rock, and under the next an old river bed with mud. So holes are drilled before the plan is finished, and samples go to a laboratory.', 'How deep? Until the extra stress from the building is small. This is about 1.5 to 2 times its width.'] },
    { h: 'A good sample', p: ['To measure the strength of clay we need a piece that is not disturbed. A steel tube is pressed into the soil. Its wall pushes some soil away, and this disturbs the sample. The area ratio compares the ring of the wall with the sample: A_r = (D₂² - D₁²)/D₁², with the outer diameter D₂ and the inner diameter D₁. For clay it should be below about 10%. So the tube must have a thin wall.'] },
    { h: 'The standard penetration test', p: ['Sand falls out of a tube, so it is tested in the hole. A hammer of 63.5 kg falls 750 mm on a rod with a thick tube at its end. We count the blows for three steps of 150 mm. The first step goes through soil that the drilling has disturbed. So it does not count. N is the number of blows for the last 300 mm.', 'Example: 8, 10 and 12 blows give N = 22. The thick tube has D₂ = 50.8 mm and D₁ = 35 mm, so A_r is 111%. Its sample shows the kind of soil, but not its strength.'], pic: r`      [####]  63.5 kg
        ||    falls 750 mm
     ===++===
   -----||-----  ground
       |||
       |||  hole
       |||
       +|+
        |   150 mm   8 blows, not counted
        |   150 mm  10 blows  \
        |   150 mm  12 blows  /  N = 22` },
    { h: 'Two corrections', p: ['Deep sand is pressed together by the weight above. So it gives a higher N than the same sand near the surface. The first correction is N′ = C_N × N with C_N = 0.77 log₁₀(2000/σ′), σ′ in kN/m².', 'Fine sand under water cannot drain so fast. If it is dense, each blow causes suction in the pores, and N becomes too high. So if N′ is above 15: N″ = 15 + ½(N′ - 15). Keep this order.'], code: r`from math import log10
N, s = 22, 150
N1 = 0.77 * log10(2000 / s) * N
N2 = 15 + (N1 - 15) / 2 if N1 > 15 else N1
print("weight correction", round(N1, 1))
print("water correction ", round(N2, 1))`, lang: 'py', out: 'weight correction 19.1\nwater correction  17.0\n' },
    { h: 'Rock, cone and sound waves', p: ['From rock a round core is drilled. RQD is the total length of all pieces longer than 100 mm, divided by the length drilled. Short pieces show cracks. Example: in 1.5 m there are 1.2 m of long pieces: RQD = 80%.', 'In the cone test CPT a steel cone is pressed slowly into the ground, and its resistance is measured all the time. It shows thin layers that other tests miss, but it gives no sample. In very soft clay a cross of four blades, the vane, is turned to find c_u.', 'Sound waves run faster in rock than in soil. At a large distance the wave that took the way through the rock arrives first. From this distance D the depth follows: (D/2)√((V₂ - V₁)/(V₂ + V₁)).'] },
    { h: 'Making the ground better', p: ['Loose sand is shaken until it is dense. Soft clay is loaded with a hill of earth before the house is built, so that it sinks now and not later. Vertical drains let its water out faster, because the way becomes short. They hardly change the final settlement.', 'Lime or cement makes clay stronger. Columns of stones carry a part of the load. Cement milk, pressed into gaps, makes the soil tight, which is called grouting. And sometimes it is cheapest to dig the bad soil out.'] },
  ],
  words: [['bore hole', 'a drilled hole that shows the layers'], ['undisturbed sample', 'soil that is taken out without a change'], ['area ratio A_r', 'ring of the tube wall divided by the sample'], ['SPT', 'test that counts hammer blows, gives N'], ['CPT', 'a cone is pressed into the ground'], ['RQD', 'share of core pieces longer than 100 mm'], ['grouting', 'pressing cement into the gaps of the soil']],
  ask: [['SPT: 4, 7 and 9 blows. What is N?', '16.'], ['N′ = 27 in fine sand under water. What is N″?', '15 + 6 = 21.'], ['Which method would you choose for loose sand, and which for soft clay?', 'Shaking for the sand, a load of earth with drains for the clay.']],
},
};
