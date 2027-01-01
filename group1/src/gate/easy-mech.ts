import type { Easy } from './easy';
const r = String.raw;
export const EASY_MECH: Record<string, Easy> = {
equilibrium: {
  parts: [
    { h: 'Which forces act in a thing at rest?', p: ['Before an engineer can say whether a bridge holds, he must know the force in every part of it. Nothing moves, and exactly this helps. A body at rest has no acceleration, so the sum of all forces is zero. It does not begin to turn either, so the sum of all moments is zero.', 'The moment of a force about a point is force × shortest distance from the point to the line of the force. In a plane this gives three equations: ΣF_x = 0, ΣF_y = 0 and ΣM = 0. So at most three unknown forces can be found for one body.'] },
    { h: 'The free-body diagram', p: ['Cut the body free from everything that touches it, and draw at each cut the force that was there. A support pushes back only in the directions in which it prevents a movement. A roller prevents one movement and gives 1 force. A pin gives 2. A fixed end also prevents turning and gives 2 forces and a moment.', 'Example: a beam of 6 m rests on a pin at the left and a roller at the right. 90 N press on it 2 m from the left end. Moments about the left end: R × 6 = 90 × 2, so R = 30 N at the right. The left support carries 90 - 30 = 60 N. The nearer support carries more.', 'The point for the moments may be chosen freely. Choose one through which unknown forces pass, because they have no moment there.'], pic: r`            90 N
      2 m    |         4 m
   |---------v-------------------|
   =================================
   ^                             ^
   60 N (pin)                    30 N (roller)` },
    { h: 'Trusses', p: ['A truss is built of straight bars that are joined by pins, and it is loaded only at the joints. Each bar then has forces only at its two ends. For balance they must be equal, opposite and along the bar. So a bar is only pulled (tension) or only pressed (compression).', 'Each joint gives two equations. With j joints, m bars and r support forces there are 2j equations and m + r unknowns. So a truss that can just be solved has m + r = 2j.', 'Some bars carry nothing. If three bars meet at a joint without a load and two of them lie in one line, nothing can balance the third one. So its force is 0.'] },
    { h: 'Cutting a truss', p: ['If the force in one bar in the middle is asked, cut the whole truss into two pieces through at most three unknown bars. Then use the balance of one piece. This is the method of sections.', 'Example: the bridge has four fields of 3 m, is 4 m high, and carries 80 kN in the middle. Each support gives 40 kN. Cut the second field and keep the left piece.', 'Moments about U: the lower bar has the distance 4 m, and the support has 3 m. F_low × 4 = 40 × 3, so 30 kN, tension. Moments about the middle joint M: F_up × 4 = 40 × 6, so 60 kN, compression. The slanted bar UM has the length 5 m and carries the 40 kN alone in the vertical direction: F × 4/5 = 40, so 50 kN, tension.', 'Check in the horizontal direction: 30 + 50 × 3/5 = 60. Correct.'], pic: r`             U <======  F_up = 60 (pressed)
            /|\
           / | \
      4 m /  |  \
         /   |   \ F = 50 (pulled)
        /    |    \
       A-----+------> F_low = 30 (pulled)
       ^ 3 m | 3 m  . M
       |
     40 kN        all forces in kN` },
    { h: 'Virtual work', p: ['There is a second way. Imagine that the body moves by a tiny amount, in a way that its joints allow. In balance the total work of all forces is zero, because the sum of the forces and the sum of the moments are zero. Forces at fixed points do no work, so they do not appear at all.', 'Example: the beam from above again. Remove the right support, and lift this end by δ. The beam turns about the left pin, so the point of the load rises by 2/6 of δ. R × δ - 90 × δ/3 = 0, so R = 30 N.', 'This is useful for machines with many joints, where only one force is asked.'] },
    { h: 'Three forces, and a ladder', p: ['If exactly three forces that are not parallel hold a body in balance, their lines meet in one point. Otherwise one of them would have a moment about the meeting point of the other two.', 'Example: a ladder of 5 m and 160 N leans on a smooth wall, and its foot is 3 m from the wall. A smooth wall pushes only at a right angle, with N at the height 4 m. The weight acts in the middle, 1.5 m from the foot. Moments about the foot: N × 4 = 160 × 1.5, so N = 60 N. The friction at the floor must also be 60 N, because no other horizontal force is there.'] },
  ],
  words: [['moment', 'force times shortest distance to its line'], ['free-body diagram', 'the body alone with all forces that act on it'], ['pin, roller', 'supports with 2 forces and with 1 force'], ['truss', 'straight bars with pins, loaded at the joints'], ['tension, compression', 'a bar is pulled, or pressed'], ['method of sections', 'cut through at most three unknown bars'], ['virtual work', 'the work in a tiny imagined movement, zero in balance']],
  ask: [['A beam of 8 m carries 400 N at 2 m from the left end. What does the right support carry?', '400 × 2/8 = 100 N.'], ['A truss has 7 joints and 3 support forces. How many bars does it need?', '2 × 7 - 3 = 11.'], ['Why is the moment about a pin a good first equation?', 'The two unknown forces of the pin have no moment there.']],
},
dryfriction: {
  parts: [
    { h: 'A force that adapts', p: ['Push a heavy box lightly, and it stays. So the floor must push back with the same force. Push harder, and the floor pushes back harder, but only up to a limit. Then the box slips.', 'So friction at rest is not a fixed number. It has the value that balance needs, as long as F ≤ μ_s N. N is the force with which the surfaces press on each other, and μ_s is the coefficient of static friction. Only at the limit is F = μ_s N. After slipping starts, F = μ_k N, with μ_k a little smaller. Friction always acts against the slip. In this model the size of the surface does not matter.', 'Example: a box of 300 N, μ_s = 0.4. The limit is 120 N. If you push with 50 N, the friction is 50 N, and not 120 N.'] },
    { h: 'The angle of friction', p: ['N and F together form one force of the floor. Its angle to the normal direction is largest at the limit. This largest angle φ is the angle of friction: tan φ = μ_s N/N = μ_s.', 'On a slope of the angle θ the weight W has the parts W sin θ along the slope and W cos θ across it. The block slips if W sin θ > μ_s W cos θ, so if tan θ > μ_s. It begins to slip exactly at θ = φ, whatever its weight is.'] },
    { h: 'Slip or tip?', p: ['A high box may fall over before it slips. Work out the force for both, and the smaller one happens first. When the box is about to tip, the floor presses only at the front edge. So take moments about this edge.', 'Example: a box of 300 N is 0.5 m wide and is pushed at a height of 1 m, with μ_s = 0.4. Slipping needs 120 N. Tipping needs F × 1 = 300 × 0.25, so 75 N. It tips. If you push lower than 75/120 = 0.625 m, it slips instead.'], pic: r`             |<- 0.5 ->|
             +---------+
       F --> |         |   ---
             |    | W  |    |
             |    v    |    | h
             |         |    |
   ----------+---------*---------
                       tips about *` },
    { h: 'A rope round a post', p: ['Look at a tiny piece of rope that touches the post over the angle dθ. The pull T at both ends presses it on the post with N = T dθ. At the limit the friction lets the pull grow by dT = μT dθ. So dT/T = μ dθ. Integrate: ln(T₁/T₂) = μθ, or T₁/T₂ = e^(μθ).', 'θ is the whole angle of contact in radians, and T₁ is the larger pull. The radius of the post does not matter. The program shows how quickly the ratio grows with the number of turns for μ = 0.3.', 'A belt on a pulley follows the same law. The torque is (T₁ - T₂)r, and the power is (T₁ - T₂)v, where v is the speed of the belt.'], code: r`from math import exp, pi
for turns in (0.5, 1, 2, 3):
    ratio = exp(0.3 * 2 * pi * turns)
    print(turns, "turns:", round(ratio, 1))`, lang: 'py', out: '0.5 turns: 2.6\n1 turns: 6.6\n2 turns: 43.4\n3 turns: 285.7\n' },
    { h: 'The screw is a slope', p: ['Unroll one turn of a thread. It is a slope with the height l and the base 2πr. Here l is the lead, the way for one turn, and r is the mean radius. So tan α = l/(2πr).', 'To lift the load W, the block must be pushed up this slope against friction. The force of the slope then stands at the angle α + φ to the vertical. So the torque is M = Wr tan(α + φ). For lowering it is M = Wr tan(φ - α). If φ > α, this is positive: the screw does not run down by itself. It is self-locking.', 'Without friction M would be Wr tan α. So the efficiency is η = tan α/tan(α + φ).', 'Example: W = 10 kN, r = 15 mm, l = 6 mm, μ = 0.12. tan α = 0.0637, so α = 3.64°, and φ = 6.84°. M = 10,000 × 0.015 × tan 10.48° = 27.8 N m. η = 0.0637/0.1851 = 34%. It is self-locking.'] },
    { h: 'Clutches and the best pull', p: ['In a disc clutch a ring with the radii R₁ and R₂ is pressed on with W. A worn clutch carries T = nμW(R₁ + R₂)/2, where n is the number of pairs of faces. This is friction force × mean radius. For a new clutch with even pressure the value is a little larger.', 'To pull a block over the floor, pull slightly upwards, because this makes N smaller. The best angle is φ, and the force is W sin φ. Example: W = 100 N and μ = 0.75 give sin φ = 0.6, so 60 N instead of 75 N.'] },
  ],
  words: [['μ_s, μ_k', 'coefficients of friction at rest and in motion'], ['normal force N', 'the force that presses the surfaces together'], ['angle of friction φ', 'tan φ = μ'], ['angle of contact θ', 'the angle over which a belt touches, in radians'], ['lead', 'the way of a screw in one turn'], ['self-locking', 'the load cannot turn the screw back, φ > α'], ['efficiency η', 'useful work divided by the work put in']],
  ask: [['A box of 500 N, μ_s = 0.3, is pushed with 100 N. How large is the friction?', '100 N, because the limit is 150 N.'], ['A block begins to slip on a slope at 30°. What is μ_s?', 'tan 30° = 0.577.'], ['One turn of rope gives the ratio 5. What do two turns give?', '5² = 25, because the angle doubles in the power.']],
},
};
