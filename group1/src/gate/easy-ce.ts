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
};
